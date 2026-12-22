// The level kit: collision, the path-following camera rail, terrain, scenery and the Builder that level scripts drive.
import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { M, makeWater } from './gfx.js';
import { V, G, clamp, lerp, smooth, noise, fbm, rng, TAU } from './core.js';
import { once, tint, mesh, colr, sound } from './rig.js';
import { GAME } from './game.js';

// ---------- collision ----------
const CS = 8;
export class World {
  constructor() { this.grid = new Map(); this.dyn = []; this.stamp = 0; }
  add(s) { s.st = 0; for (let x = Math.floor(s.x0 / CS); x <= Math.floor(s.x1 / CS); x++) for (let z = Math.floor(s.z0 / CS); z <= Math.floor(s.z1 / CS); z++) { const k = x + ',' + z; let a = this.grid.get(k); if (!a) this.grid.set(k, a = []); a.push(s); } return s; }
  addDyn(s) { s.dx = s.dy = s.dz = 0; this.dyn.push(s); return s; }
  near(x0, x1, z0, z1) {
    const o = [], st = ++this.stamp; for (let x = Math.floor(x0 / CS); x <= Math.floor(x1 / CS); x++) for (let z = Math.floor(z0 / CS); z <= Math.floor(z1 / CS); z++) for (const s of this.grid.get(x + ',' + z) || []) if (s.st !== st) { s.st = st; if (!s.off) o.push(s); }
    for (const s of this.dyn) if (!s.off && s.x1 > x0 && s.x0 < x1 && s.z1 > z0 && s.z0 < z1) o.push(s); return o;
  }
  top(s, x, z) { const r = s.ramp; return r ? lerp(r.a, r.b, clamp(((r.ax === 'x' ? x : z) - r.p0) / (r.p1 - r.p0))) : s.y1; }
  /** Move body b {pos, vel, hw, h, grounded, ground}. Returns head-bump solid if any. */
  move(b, dt) {
    const p = b.pos, v = b.vel, hw = b.hw, g = b.ground; let bump = null; b.wall = null;
    if (g && !g.off) { p.x += g.dx || 0; p.y += g.dy || 0; p.z += g.dz || 0; if (g.conv) { p.x += g.conv.x * dt; p.z += g.conv.z * dt; } }
    const near = this.near(p.x - 3, p.x + 3, p.z - 3, p.z + 3), step = b.grounded ? .38 : .5;
    for (const ax of ['x', 'z']) {
      p[ax] += v[ax] * dt; const lo = ax + '0', hi = ax + '1';
      for (const s of near) {
        if (s.thin || p.x + hw <= s.x0 || p.x - hw >= s.x1 || p.z + hw <= s.z0 || p.z - hw >= s.z1 || p.y + b.h <= s.y0) continue;
        if (p.y >= this.top(s, p.x, p.z) - step) continue;
        const a = p[ax] + hw - s[lo], c = s[hi] - (p[ax] - hw); if (Math.min(a, c) > .8) continue; if (a < c) p[ax] -= a; else p[ax] += c; v[ax] = 0; b.wall = s;
      }
    }
    const was = b.grounded, py = p.y; p.y += v.y * dt; b.grounded = false; b.ground = null; let best = -1e9, bs = null; const fw = hw * .92;
    for (const s of near) {
      if (p.x + fw <= s.x0 || p.x - fw >= s.x1 || p.z + fw <= s.z0 || p.z - fw >= s.z1) continue; const t = this.top(s, p.x, p.z);
      if (v.y <= 0.01 && py >= t - .52 && p.y <= t + (was ? .32 : 0) && t > best) { best = t; bs = s; }
      else if (v.y > 0 && !s.thin && p.y + b.h > s.y0 && py + b.h <= s.y0 + .15) { p.y = s.y0 - b.h; v.y = 0; bump = s; }
    }
    if (bs) { p.y = best; b.grounded = true; b.ground = bs; b.fallV = v.y; v.y = 0; } return bump;
  }
  /** Highest walkable surface under a point. */
  floor(x, y, z, r = .1) { let b = -1e9; for (const s of this.near(x - r, x + r, z - r, z + r)) { if (x + r < s.x0 || x - r > s.x1 || z + r < s.z0 || z - r > s.z1) continue; const t = this.top(s, x, z); if (t <= y + .4 && t > b) b = t; } return b; }
}

// ---------- geometry helpers ----------
const attrs = g => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv'].includes(k)) g.deleteAttribute(k); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); return g; };
export const merge = a => mergeGeometries(a.map(attrs));
/** A chunky slab: rounded lip, rocky sides, painted top. */
export function slab(w, h, d, o = {}) {
  const sg = o.seg ?? .85, g0 = new THREE.BoxGeometry(w, h, d, Math.max(2, Math.ceil(w / sg)), Math.max(2, Math.ceil(h / (sg * .9))), Math.max(2, Math.ceil(d / sg))); g0.deleteAttribute('normal'); g0.deleteAttribute('uv'); const g = mergeVertices(g0, 1e-3), p = g.attributes.position, c = new Float32Array(p.count * 3), q = colr(0), ox = o.x ?? 0, oy = o.y ?? 0, oz = o.z ?? 0, r = o.rough ?? .3, tp = o.taper ?? .1, side = colr(o.side), side2 = colr(o.side2 ?? o.side), lip = o.lip ? colr(o.lip) : null;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = (h / 2 - y) / h, dy = h / 2 - y, X = x + ox, Y = y + oy, Z = z + oz, ex = w / 2 - Math.abs(x), ez = d / 2 - Math.abs(z), ed = Math.min(ex, ez), n = fbm(X * .45, Y * .5, Z * .45, 3) - .5;
    if (dy > .01) { const k = smooth(0, .8, dy); x *= 1 - tp * t; z *= 1 - tp * t; if (ex < .01) x += Math.sign(x) * (n * r * 2.4 * k + (dy < .5 ? .1 : 0)); if (ez < .01) z += Math.sign(z) * (n * r * 2.4 * k + (dy < .5 ? .1 : 0)); if (t > .99) y += n * h * .5 * (1 - ed / Math.min(w, d)); q.copy(side).lerp(side2, smooth(-.12, .12, Math.sin(Y * 2.1 + n * 5) * .16 + n)); q.multiplyScalar(lerp(1.05, .35, smooth(0, 1, t))); if (lip && dy < .55 + n * .7) q.copy(lip).multiplyScalar(.8); }
    else { y += (noise(X * .8, 0, Z * .8) - .5) * .07 * smooth(0, .6, ed) - .06 * smooth(.25, 0, ed); if (o.paint) o.paint(q, X, Z, x, z, ed); else q.set(o.top ?? 0xffffff); }
    p.setXYZ(i, x, y, z); q.toArray(c, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}

// ---------- plants and props, each one geometry with vertex colours; uv.y = sway ----------
class Geo { // tiny triangle buffer
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  v(x, y, z, nx, ny, nz, c, s) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c.r, c.g, c.b); this.u.push(0, s); return this.p.length / 3 - 1; }
  /** curved blade: base point, direction angle, length, width, lift, droop */
  blade(b, a, len, w, up, dr, c0, c1, { seg = 5, sway = 1, fold = .15, shape = t => Math.sin(Math.PI * Math.pow(t, .7)) * .9 + .1 * (1 - t) } = {}) {
    const cx = Math.cos(a), sz = Math.sin(a), q = colr(0); let last = null;
    for (let i = 0; i <= seg; i++) { const t = i / seg, r = len * t * (1 - .25 * dr * t), y = up * t - dr * len * t * t * .75, W = w * shape(t) * .5, x = b[0] + cx * r, z = b[2] + sz * r, yy = b[1] + y; q.copy(c0).lerp(c1, t); const e = q.clone().multiplyScalar(1.18), ny = .8; const l = this.v(x - sz * W, yy + W * fold, z + cx * W, cx * .2 - sz * .4, ny, sz * .2 + cx * .4, e, t * sway), m = this.v(x, yy, z, cx * .2, ny, sz * .2, q.clone().multiplyScalar(.78), t * sway), k = this.v(x + sz * W, yy + W * fold, z - cx * W, cx * .2 + sz * .4, ny, sz * .2 - cx * .4, e, t * sway); if (last) { const [a1, b1, c2] = last; this.i.push(a1, l, b1, l, m, b1, b1, m, c2, m, k, c2); } last = [l, m, k]; }
    return this;
  }
  /** fluffy ball of leaves with rounded shading */
  puff(x, y, z, r, n, sz, c0, c1, R, sway = .5, flat = 1) {
    const q = colr(0); for (let i = 0; i < n; i++) { const a = R() * TAU, h = R() * 2 - 1, s = Math.sqrt(1 - h * h), nx = Math.cos(a) * s, ny = h, nz = Math.sin(a) * s, k = r * (.78 + .3 * R()), px = x + nx * k, py = y + ny * k * flat, pz = z + nz * k, L = sz * (.7 + .6 * R()), t = R() * TAU, ux = Math.cos(t) * .8 - nx * .2, uy = -.35 + .5 * Math.sin(t), uz = Math.sin(t) * .8 - nz * .2, vx = ny * uz - nz * uy, vy = nz * ux - nx * uz, vz = nx * uy - ny * ux; q.copy(c0).lerp(c1, clamp(ny * .5 + .5 + (R() - .5) * .5)).multiplyScalar(.7 + .3 * smooth(-1, .3, ny)); const N = [nx * .8, ny * .8 + .25, nz * .8]; const A = this.v(px, py, pz, ...N, q, sway), B = this.v(px + (ux + vx * .45) * L * .5, py + (uy + vy * .45) * L * .5, pz + (uz + vz * .45) * L * .5, ...N, q, sway), D = this.v(px + ux * L, py + uy * L, pz + uz * L, ...N, q.clone().multiplyScalar(1.2), sway * 1.1), E = this.v(px + (ux - vx * .45) * L * .5, py + (uy - vy * .45) * L * .5, pz + (uz - vz * .45) * L * .5, ...N, q, sway); this.i.push(A, B, D, A, D, E); } return this;
  }
  end() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i); g.computeBoundingSphere(); return g; }
}
const lathe = (pts, c, n = 14) => tint(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), n), c);
const trunk = (pts, r0, r1, c, c2) => { const k = new THREE.CatmullRomCurve3(pts.map(p => V(...p))), g = new THREE.TubeGeometry(k, 14, 1, 10), p = g.attributes.position, cc = new Float32Array(p.count * 3), a = colr(c), b = colr(c2), q = colr(0), n = 11; for (let i = 0; i < p.count; i++) { const s = Math.floor(i / n), t = s / 14, o = k.getPointAt(t), r = lerp(r0, r1, t) * (1 + (s % 2 ? .06 : 0)) * (1 + .55 * Math.pow(1 - t, 9)); p.setXYZ(i, o.x + (p.getX(i) - o.x) * r, o.y + (p.getY(i) - o.y) * r, o.z + (p.getZ(i) - o.z) * r); q.copy(a).lerp(b, s % 2 ? .6 : t * .5).toArray(cc, i * 3); } g.setAttribute('color', new THREE.BufferAttribute(cc, 3)); g.computeVertexNormals(); return g; };
const rock = (s, c, c2) => { const g0 = new THREE.IcosahedronGeometry(1, 4); g0.deleteAttribute('uv'); g0.deleteAttribute('normal'); const g = mergeVertices(g0), p = g.attributes.position, cc = new Float32Array(p.count * 3), a = colr(c), b = colr(c2), q = colr(0); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = fbm(x * 1.3 + s, y * 1.3, z * 1.3, 4), k = .62 + Math.round(n * 5) / 5 * .55 + n * .15; p.setXYZ(i, x * k, Math.max(-.3, y * k * .8), z * k); q.copy(a).lerp(b, smooth(.1, .7, y + (n - .5) * .8)).multiplyScalar(lerp(.45, 1, smooth(-.4, .4, y))); q.toArray(cc, i * 3); } g.setAttribute('color', new THREE.BufferAttribute(cc, 3)); g.computeVertexNormals(); return g; };
const crystal = (c, seed) => { const R = rng(seed), a = []; for (let i = 0; i < 6; i++) { const h = (1.2 + R() * 1.6) * (i ? .6 : 1.25), r = .16 + R() * .14, g = new THREE.CylinderGeometry(r * .75, r, h, 6).translate(0, h / 2, 0), t = new THREE.ConeGeometry(r * .75, r * 1.8, 6).translate(0, h + r * .9, 0); const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(i ? (R() - .5) * 1.3 : 0, R() * 6, i ? (R() - .5) * 1.3 : 0)); g.applyMatrix4(m); t.applyMatrix4(m); a.push(g, t); } return tint(merge(a), c); };
const gearShape = (r, n, th) => { const s = new THREE.Shape(); for (let i = 0; i < n; i++) { const a = i / n * TAU, w = TAU / n; for (const [f, R] of [[0, r * .86], [.22, r * .86], [.32, r], [.68, r], [.78, r * .86]]) s.lineTo(Math.cos(a + f * w) * R, Math.sin(a + f * w) * R); } for (let i = 0; i < 5; i++) { const h = new THREE.Path(), a = i / 5 * TAU; h.absarc(Math.cos(a) * r * .5, Math.sin(a) * r * .5, r * .17, 0, TAU, true); s.holes.push(h); } return new THREE.ExtrudeGeometry(s, { depth: th, bevelSize: .04, bevelThickness: .04, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -th / 2); };
export { gearShape, lathe, rock, crystal, trunk, Geo };

// Props come from the game: name: [material, build(), {soft: thin out on low quality, nosh: no shadow, pair: prop placed with it, face: turn towards the camera}]
const MATS = { leaf: () => M.leaf(), grass: () => M.grass(), snowleaf: () => M.leaf(), stone: () => M.terrain('grass', 'rock', { ts: 1.2, ss: .8, bump: .9 }), snowstone: () => M.terrain('snow', 'rock', { ts: 1, ss: .8 }), brick: () => M.terrain('brick', 'brick', { ts: .22, ss: .22, bump: .9 }), toy: () => M.toy(), metal: () => M.metal(), metalP: () => M.metal(), wood: () => M.wood(), cry: () => M.crystal(0x7fd8ff), cryp: () => M.crystal(0xb48cff), bulb: () => once('bulbm', () => { const m = M.window(); m.color = new THREE.Color(2.2, 2.2, 2.2); m.side = THREE.DoubleSide; return m; }), house: () => M.terrain('plate', 'brick', { ts: .3, ss: .16, bump: .7 }) };
const mat = m => (GAME.mats?.[m] ?? MATS[m])();
export const prop = k => { const [m, f, o] = GAME.props[k]; return mesh(once('prop' + k, f), mat(m), !o?.nosh); };

// ---------- the Builder ----------
const DIR = { N: [0, -1, 1, 0], S: [0, 1, -1, 0], E: [1, 0, 0, 1], W: [-1, 0, 0, -1] };
export const CAM = { into: { off: V(0, 4.3, 8.4), look: V(0, 1.1, -4.5), fov: 54 }, side: { off: V(0, 2.7, 12.2), look: V(0, 1.5, 0), fov: 48 }, chase: { off: V(0, 4.6, 10), look: V(0, .6, -1.5), fov: 56 }, ride: { off: V(0, 5, 10.5), look: V(0, 1, -9), fov: 60 }, fly: { off: V(0, 1.6, 10.5), look: V(0, .4, -14), fov: 62 }, arena: { off: V(0, 8.5, 15), look: V(0, .8, -2.5), fov: 48 } };
export class Builder {
  constructor(theme, seed = 1) { this.th = theme; this.R = rng(seed); this.w = G.world = new World(); if (G.level) G.level.b = this; this.p = V(); this.d = 'N'; this.segs = []; this.s = 0; this.buck = {}; this.ins = {}; this.jars = 0; this.dens = G.gfx.pre.fol; this.root = new THREE.Group(); G.scene.add(this.root); if (theme.water) { this.water = makeWater(theme.water, theme.waterY ?? -5); this.root.add(this.water); } this.killY = (theme.waterY ?? -7); }
  r(a = 1, b = 0) { return b + this.R() * (a - b); }
  add(geo, matKey, mat, x, z) { const k = matKey + '|' + Math.floor(x / 56) + ',' + Math.floor(z / 56); (this.buck[k] ??= { mat, g: [], ns: matKey[0] === '!' }).g.push(geo); }
  inst(k, x, y, z, s = 1, ry = null, o = {}) { const def = GAME.props[k][2]; if (def?.soft && this.R() > this.dens) return; const m = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx ?? 0, ry ?? (def?.face ? (this.R() - .5) * 1.1 : this.R() * TAU), o.rz ?? 0)), typeof s === 'number' ? V(s, s, s) : V(...s)); const c = k + '|' + Math.floor(x / 52) + ',' + Math.floor(z / 52); (this.ins[c] ??= { k, m: [] }).m.push(m); if (def?.pair) { const d = def.pair + '|' + c; (this.ins[d] ??= { k: def.pair, m: [] }).m.push(m); } }
  frame(len, y0 = this.p.y, y1 = y0) { const [dx, dz, rx, rz] = DIR[this.d], p = this.p.clone(), d = this.d; return { len, d, dir: V(dx, 0, dz), right: V(rx, 0, rz), y0, y1, at: (s, u = 0, h = 0) => V(p.x + dx * s + rx * u, lerp(y0, y1, clamp(s / len)) + h, p.z + dz * s + rz * u), b: this }; }
  rail(f, len, cam, lock, w, y1) { const m = CAM[cam]; this.segs.push({ p0: f.at(0), p1: V(f.at(len).x, y1, f.at(len).z), dir: f.dir, right: f.right, len, s0: this.s, off: m.off, look: m.look, fov: m.fov, cam, lock, w, d: f.d }); this.s += len; }
  /** Solid ground. o: w width, rise, cam, bank(0-3 bitmask left/right), top/side colours, ice */
  ground(len, o = {}, fn) {
    const t = this.th, w = this.lw = o.w ?? 6, cam = o.cam ?? this.cam ?? 'into', rise = o.rise ?? 0, f = this.frame(len, this.p.y, this.p.y + rise), a = f.at(0), b = f.at(len), ns = f.dir.z !== 0, h = o.h ?? 6, side = cam === 'side';
    const cx = (a.x + b.x) / 2, cz = (a.z + b.z) / 2, W = ns ? w : len, D = ns ? len : w, y = this.p.y;
    const sol = { x0: cx - W / 2, x1: cx + W / 2, z0: cz - D / 2, z1: cz + D / 2, y0: y - h, y1: Math.max(y, y + rise), ice: o.ice }; if (rise) { const ax = ns ? 'z' : 'x'; sol.ramp = { ax, a: y, b: y + rise, p0: a[ax], p1: b[ax] }; } if (o.conv) sol.conv = f.dir.clone().multiplyScalar(o.conv); this.w.add(sol);
    const T = o.look ? { ...t.ground, ...t.looks[o.look] } : t.ground, W1 = W + (ns ? 0 : .5), D1 = D + (ns ? .5 : 0);
    const g = slab(W1, h, D1, { x: cx, y: y - h / 2, z: cz, side: T.side, side2: T.side2, lip: T.lip, taper: T.taper ?? .06, rough: T.rough ?? .3, paint: (q, X, Z, x, z, ed) => { const u = ns ? x : z, n = fbm(X * .35, 3, Z * .35, 3); q.set(T.a).lerp(colr(T.b), smooth(.35, .65, n)); if (T.path && !o.nopath) { const k = smooth(T.pw ?? .34, .12, Math.abs(u) / w + (n - .5) * .35); q.lerp(colr(T.path), k); } q.multiplyScalar(.93 + .14 * noise(X * 3, 1, Z * 3)); } }).translate(cx, y - h / 2, cz);
    if (rise) { const p = g.attributes.position, r = sol.ramp; for (let i = 0; i < p.count; i++) { const k = clamp(((ns ? p.getZ(i) : p.getX(i)) - r.p0) / (r.p1 - r.p0)); p.setY(i, p.getY(i) + rise * k); } g.computeVertexNormals(); }
    const mk = T.mat; this.add(g, 't' + mk.join() + JSON.stringify(T.mo), M.terrain(mk[0], mk[1], T.mo), cx, cz); if (!o.norail) this.rail(f, len, cam, side, w, y + rise);
    if (t.deco && !o.bare) t.deco(this, f, { ...o, w, cam, ns, len }); this.p.copy(b); fn?.(f); return f;
  }
  /** Empty space to cross. */
  gap(len, o = {}, fn) { const cam = o.cam ?? this.cam ?? 'into', w = o.w ?? this.lw ?? 6, rise = o.rise ?? 0, f = this.frame(len, this.p.y, this.p.y + rise); if (!o.norail) this.rail(f, len, cam, cam === 'side', w, this.p.y + rise); if (this.th.gapDeco && !o.bare) this.th.gapDeco(this, f, { ...o, w, cam, len, ns: f.dir.z !== 0 }); this.p.copy(f.at(len)); fn?.(f); return f; }
  /** Square corner pad, then head a new way. */
  turn(d, o = {}, fn) { const z = o.size ?? 7; this.ground(z, { ...o, w: z, cam: o.cam ?? 'into', corner: d, nopath: true }, fn); const [dx, dz] = DIR[this.d]; this.p.x -= dx * z / 2; this.p.z -= dz * z / 2; this.s -= z / 2; const g = this.segs[this.segs.length - 1]; g.len = z / 2; g.p1.set(this.p.x, g.p1.y, this.p.z); this.d = d; const [ex, ez] = DIR[d]; const f = this.frame(z / 2); this.rail(f, z / 2, o.cam ?? 'into', false, z, this.p.y); this.p.x += ex * z / 2; this.p.z += ez * z / 2; }
  step(h) { this.p.y += h; }
  wall(f, s0, s1, u0, u1, h0, h1, o = {}) { const a = f.at(s0, u0), b = f.at(s1, u1), y = Math.min(a.y, b.y); const s = { x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z), y0: y + h0, y1: y + h1, ...o }; this.w.add(s); return s; }
  /** Raised block or static platform, u centred. */
  block(f, s, u, sx, w, h0, h1, o = {}) { const T = { ...this.th.block, ...(o.look && this.th.looks[o.look]) }, p = f.at(s, u), ns = f.dir.z !== 0, W = ns ? w : sx, D = ns ? sx : w, H = h1 - h0; this.w.add({ x0: p.x - W / 2, x1: p.x + W / 2, z0: p.z - D / 2, z1: p.z + D / 2, y0: p.y + h0, y1: p.y + h1, ice: o.ice, thin: o.thin }); const g = slab(W, H, D, { x: p.x, y: p.y + h0, z: p.z, side: T.side, side2: T.side2, lip: T.lip, taper: o.taper ?? T.taper ?? .03, rough: T.rough ?? .06, seg: .6, paint: (q, X, Z) => { q.set(T.a).lerp(colr(T.b), smooth(.35, .65, fbm(X * .7, 2, Z * .7, 3))); } }).translate(p.x, p.y + (h0 + h1) / 2, p.z); this.add(g, 't' + T.mat.join() + JSON.stringify(T.mo), M.terrain(T.mat[0], T.mat[1], T.mo), p.x, p.z); return p; }
  /** Sloping bank of scenery beside the path. */
  bank(f, side, w, o = {}) {
    const t = this.th.bank, W = o.W ?? 15, L = f.len, nu = 16, nv = Math.max(2, Math.ceil(L / .95)), pos = [], c = [], ix = [], q = colr(0), H = o.h ?? 3.2; const hf = (v, u) => { const p = f.at(v, side * (w / 2 + u)); const n = fbm(p.x * .16, 5, p.z * .16, 3); return smooth(0, 5, u) * H * (.55 + n * 1.0) + (noise(p.x * .6, 8, p.z * .6) - .5) * .5 * smooth(0, 1.2, u) + u * .1 - .05; };
    for (let j = 0; j <= nv; j++) for (let i = -1; i <= nu; i++) { const u = i < 0 ? -.05 : W * Math.pow(i / nu, 1.5), v = -.45 + j / nv * (L + .9), p = f.at(v, side * (w / 2 + u)), h = i < 0 ? -(o.drop ?? 8) : hf(v, u); const n = fbm(p.x * .3, 2, p.z * .3, 3); pos.push(p.x, p.y + h, p.z); q.set(t.a).lerp(colr(t.b), smooth(.3, .7, n)).multiplyScalar(lerp(.62, 1, smooth(0, 1.6, u))); if (i < 0) q.set(t.side).multiplyScalar(.45); q.toArray(c, c.length); }
    const m = nu + 2, fl = (side > 0) === (f.d === 'N' || f.d === 'W' || true) ? 1 : 0; for (let j = 0; j < nv; j++) for (let i = 0; i < nu + 1; i++) { const a = j * m + i, b = a + 1, d = a + m, e = d + 1; if (fl) ix.push(a, b, d, b, e, d); else ix.push(a, d, b, b, d, e); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const p = f.at(L / 2); this.add(g, 't' + t.mat.join() + JSON.stringify(t.mo), M.terrain(t.mat[0], t.mat[1], t.mo), p.x, p.z);
    if (!o.open) this.wall(f, -.3, L + .3, side * (w / 2 + .02), side * (w / 2 + 3), -8, 16); return (v, u) => { const p = f.at(v, side * (w / 2 + u)); p.y += hf(v, u); return p; };
  }
  /** Plant scenery on a bank. list: [prop, per-metre, minU, maxU, scale0, scale1] */
  plant(f, hf, list, dens = 1) { for (const [k, n, a, b, s0, s1, sink = .08] of list) { const N = n * f.len * dens * (this.dens < .6 ? .65 : 1); for (let i = 0; i < N; i++) { if (i + 1 > N && this.R() > N - i) break; const p = hf(this.R() * f.len, a + (b - a) * Math.pow(this.R(), 1.3)), s = this.r(s1, s0); this.inst(k, p.x, p.y - sink * s, p.z, s); } } }
  spots(f, w, list, dens = 1) { for (const [k, n, e0, e1, s0, s1] of list) { const N = n * f.len * dens; for (let i = 0; i < N; i++) { if (i + 1 > N && this.R() > N - i) break; const sd = this.R() < .5 ? -1 : 1, u = sd * (w / 2 - this.r(e1, e0)), p = f.at(this.R() * f.len, u); this.inst(k, p.x, p.y - .02, p.z, this.r(s1, s0)); } } }
  finish() {
    for (const k in this.buck) { const b = this.buck[k], g = mergeGeometries(b.g.map(attrs)); g.deleteAttribute('uv'); const m = mesh(g, b.mat); this.root.add(m); b.g = null; }
    for (const k in this.ins) { const { k: n, m } = this.ins[k], [mt, fn, o] = GAME.props[n], I = new THREE.InstancedMesh(sound(once('prop' + n, fn)), mat(mt), m.length); m.forEach((x, i) => I.setMatrixAt(i, x)); I.castShadow = !o?.nosh; I.receiveShadow = true; I.computeBoundingSphere(); this.root.add(I); }
    this.buck = {}; this.ins = {}; this.length = this.s;
  }
  /** Nearest rail distance for a point; hint keeps it local. */
  locate(p, hint = null) { let best = 1e9, s = 0; for (let i = 0; i < this.segs.length; i++) { const g = this.segs[i]; if (hint !== null && (g.s0 > hint + 26 || g.s0 + g.len < hint - 26)) continue; const dx = g.p1.x - g.p0.x, dz = g.p1.z - g.p0.z, t = clamp(((p.x - g.p0.x) * dx + (p.z - g.p0.z) * dz) / (dx * dx + dz * dz || 1)), qx = g.p0.x + dx * t - p.x, qz = g.p0.z + dz * t - p.z, qy = (lerp(g.p0.y, g.p1.y, t) - p.y) * .25, d = qx * qx + qz * qz + qy * qy; if (d < best - 1e-6) { best = d; s = g.s0 + t * g.len; } } return s; }
  seg(s) { for (const g of this.segs) if (s <= g.s0 + g.len + 1e-6) return g; return this.segs[this.segs.length - 1]; }
  point(s) { const g = this.seg(s), t = clamp((s - g.s0) / g.len); return V().lerpVectors(g.p0, g.p1, t); }
  camAt(s) { const off = V(), look = V(); let fov = 0, w = 0; const k = 5.5; for (const g of this.segs) { const d = Math.max(0, g.s0 - s, s - g.s0 - g.len), inside = Math.min(s - g.s0, g.s0 + g.len - s), q = inside >= 0 ? 1 : clamp(1 - d / k) ** 2; if (q > 0) { off.addScaledVector(g.off, q); look.addScaledVector(g.look, q); fov += g.fov * q; w += q; } } return { off: off.divideScalar(w), look: look.divideScalar(w), fov: fov / w }; }
}
export { DIR };
