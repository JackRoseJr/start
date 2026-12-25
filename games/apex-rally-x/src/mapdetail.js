// Apex Rally X: what really stands and runs beside a real road. Buildings, creeks, rivers, side roads, railways, power
// lines and place names, carried over from Rally!! and Wild & Wonderful! (OpenStreetMap data), at their true places.
// The land is shaped to them: water lies in a bed, side roads and rails lie on level ground, and where a river passes
// under the stage the road becomes a bridge with a parapet you can lean on.
// World axes: x runs west, z runs north, metres from the start of the road. Produced by Jack Orville Rose Jr
import * as THREE from 'three/webgpu';
import { positionWorld, time, vec3, sin } from 'three/tsl';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const undelta = (l, from) => { const o = []; let x = 0, z = 0; for (let i = from; i + 1 < l.length; i += 2) { x += l[i]; z += l[i + 1]; o.push([x / 10, z / 10]); } return o; };
// points every `st` metres along a line
function even(L, st) {
  const o = [L[0]]; let acc = 0;
  for (let k = 0; k + 1 < L.length; k++) { let [ax, az] = L[k]; const [bx, bz] = L[k + 1]; let d = Math.hypot(bx - ax, bz - az); while (acc + d >= st && d > 1e-6) { const t = (st - acc) / d; ax += (bx - ax) * t; az += (bz - az) * t; o.push([ax, az]); d = Math.hypot(bx - ax, bz - az); acc = 0; } acc += d; }
  const e = L[L.length - 1], q = o[o.length - 1]; if (Math.hypot(e[0] - q[0], e[1] - q[1]) > st * 0.3) o.push(e); return o;
}
function blur(A, w, passes = 1) { let a = A; for (let p = 0; p < passes; p++) { const n = a.length, b = new Float32Array(n), c = new Float64Array(n + 1); for (let i = 0; i < n; i++) c[i + 1] = c[i] + a[i]; for (let i = 0; i < n; i++) { const l = Math.max(0, i - w), r = Math.min(n, i + w + 1); b[i] = (c[r] - c[l]) / (r - l); } a = b; } return a; }
// how far from the middle of the road the stage's own ground reaches (an interstate has a second carriageway)
const edge = (W) => W.loc.dual ? 3 * W.hw + W.loc.dual : W.hw;
const side = (P, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [-dz / l, dx / l]; };

export function readDetail(det) {
  if (!det) return null;
  const D = { water: [], side: [], rail: [], power: [], bld: det.b || [], open: null, towns: det.t || [], bridges: det.k || [] };
  for (const l of det.c || []) { const P = even(undelta(l, 1), 4); if (P.length > 2) D.water.push({ half: l[0] / 10, P, big: l[0] >= 40 }); }
  for (const l of det.s || []) { const P = even(undelta(l, 2), 3); if (P.length > 2) D.side.push({ half: clamp(l[0] / 10, 1.4, 5), paved: !!l[1], P }); }
  for (const l of det.r || []) { const P = even(undelta(l, 1), 4); if (P.length > 2) D.rail.push({ old: !!l[0], P }); }
  for (const l of det.p || []) { const P = undelta(l, 0); if (P.length > 1) D.power.push(even(P, 42)); }
  if (det.w) { const w = det.w, m = new Uint8Array(w.w * w.h); for (let i = 0; i < w.r.length; i += 3) m.fill(1, w.r[i] * w.w + w.r[i + 1], w.r[i] * w.w + w.r[i + 1] + w.r[i + 2]); D.open = { x: w.x, z: w.z, s: w.s, w: w.w, h: w.h, m }; }
  return D;
}

// How high the water lies, worked out from the land before the road is laid on it
export function levelWater(D, f) {
  for (const l of D.water) {
    const n = l.P.length, y = new Float32Array(n);
    for (let i = 0; i < n; i++) { const [x, z] = l.P[i], [sx, sz] = side(l.P, i); y[i] = Math.min(f(x, z), f(x + sx * l.half, z + sz * l.half), f(x - sx * l.half, z - sz * l.half)); }
    const s = blur(y, l.big ? 26 : 4, 3); l.y = s.map((v, i) => Math.min(v, y[i] + (l.big ? 0.6 : 0.1)) - (l.big ? 0.9 : 0.55));
    if (l.big) l.y = blur(l.y, 10, 2);
  }
  const O = D.open; if (!O) return;
  const n = O.w * O.h, lv = new Float32Array(n), t = new Float32Array(n);
  for (let i = 0; i < n; i++) if (O.m[i]) lv[i] = f(O.x + (i % O.w) * O.s, O.z + Math.floor(i / O.w) * O.s);
  const nb = (i) => { const x = i % O.w, l = []; if (x) l.push(i - 1); if (x < O.w - 1) l.push(i + 1); if (i >= O.w) l.push(i - O.w); if (i + O.w < n) l.push(i + O.w); return l; };
  for (let p = 0; p < 30; p++) { for (let i = 0; i < n; i++) { if (!O.m[i]) continue; let s = lv[i], c = 1, lo = lv[i]; for (const j of nb(i)) if (O.m[j]) { s += lv[j]; c++; lo = Math.min(lo, lv[j]); } t[i] = s / c * 0.75 + lo * 0.25; } for (let i = 0; i < n; i++) if (O.m[i]) lv[i] = t[i]; }
  for (let i = 0; i < n; i++) lv[i] -= 0.8; O.lv = lv;
  // the banks: land beside the water is never lower than it, falling away over the next few cells
  const sh = O.sh = new Float32Array(n).fill(-1e6); for (let i = 0; i < n; i++) if (O.m[i]) sh[i] = lv[i] + 1.1; const up = O.up = new Float32Array(n).fill(1e6); for (let i = 0; i < n; i++) if (O.m[i]) up[i] = lv[i] + 2;
  let front = []; for (let i = 0; i < n; i++) if (O.m[i]) front.push(i);
  for (let p = 0; p < 10 && front.length; p++) { const next = new Map(); for (const i of front) for (const j of nb(i)) if (sh[j] < -1e5) { const q = next.get(j) || [0, 0]; q[0] += sh[i]; q[1]++; next.set(j, q); } front = []; for (const [j, q] of next) { const v = q[0] / q[1]; sh[j] = v - (p ? 3.2 : 0.4); let u = 0, c = 0; for (const k of nb(j)) if (up[k] < 1e5) { u += up[k]; c++; } up[j] = (c ? u / c : v) + 10 + p * 3; front.push(j); } }
}
// keeps the land beside open water above it, and stops it standing over the water as a cliff
export function shore(D, x, z, h) {
  const O = D.open; if (!O || !O.sh) return h; const fx = (x - O.x) / O.s, fz = (z - O.z) / O.s, i = Math.floor(fx), j = Math.floor(fz); if (i < 0 || j < 0 || i >= O.w - 1 || j >= O.h - 1) return h;
  const tx = fx - i, tz = fz - j; let s = 0, w = 0, u = 0; for (const [k, q] of [[j * O.w + i, (1 - tx) * (1 - tz)], [j * O.w + i + 1, tx * (1 - tz)], [(j + 1) * O.w + i, (1 - tx) * tz], [(j + 1) * O.w + i + 1, tx * tz]]) if (O.sh[k] > -1e5) { s += q * O.sh[k]; u += q * O.up[k]; w += q; }
  if (w < 0.02) return h; const lo = s / w - (1 - w) * 25, hi = u / w; return h < lo ? lo : h > hi ? hi + (h - hi) * (1 - w) : h;
}
// open water at a place: [share of water here, its level] or null
function openAt(O, x, z) {
  if (!O || !O.lv) return null; const fx = (x - O.x) / O.s, fz = (z - O.z) / O.s, i = Math.floor(fx), j = Math.floor(fz); if (i < 0 || j < 0 || i >= O.w - 1 || j >= O.h - 1) return null;
  const tx = fx - i, tz = fz - j; let s = 0, l = 0; for (const [k, q] of [[j * O.w + i, (1 - tx) * (1 - tz)], [j * O.w + i + 1, tx * (1 - tz)], [(j + 1) * O.w + i, (1 - tx) * tz], [(j + 1) * O.w + i + 1, tx * tz]]) if (O.m[k]) { s += q; l += q * O.lv[k]; }
  return s > 0.02 ? [s, l / s] : null;
}
// the wide water under a point of the road, for bridges: its level, or null
function wideUnder(D, x, z) {
  const o = openAt(D.open, x, z); let best = o && o[0] > 0.45 ? o[1] : null;
  for (const l of D.water) { if (!l.big) continue; const P = l.P, r2 = (l.half + 2) ** 2; for (let i = 0; i < P.length; i++) { const dx = P[i][0] - x, dz = P[i][1] - z; if (dx * dx + dz * dz < r2) { best = best == null ? l.y[i] : Math.max(best, l.y[i]); break; } } }
  return best;
}
// lifts the road clear of wide water and marks which samples are bridge. Y is changed in place.
export function bridgeRoad(D, X, Z, Y) {
  const n = X.length, br = new Uint8Array(n), need = new Float32Array(n).fill(-1e9); let any = false;
  if (!D.water.some((l) => l.big) && !D.open && !D.bridges.length) return null;
  const known = new Uint8Array(n); for (const [a, b] of D.bridges) for (let i = Math.max(0, a >> 1); i <= Math.min(n - 1, b >> 1); i++) known[i] = 1;
  for (let i = 0; i < n; i++) { const w = wideUnder(D, X[i], Z[i]); if (w != null) { br[i] = 1; need[i] = w + 2.3; any = true; } }
  // the short bridges over creeks, where the map marks one and there is a creek to cross
  for (const [a, b] of D.bridges) {
    const i0 = clamp(a >> 1, 2, n - 3), i1 = clamp(b >> 1, i0, n - 3); let best = 1e9, wy = 0, at = 0;
    for (const l of D.water) for (let k = 0; k + 1 < l.P.length; k++) { const [ax, az] = l.P[k], ux = l.P[k + 1][0] - ax, uz = l.P[k + 1][1] - az, L2 = ux * ux + uz * uz || 1; for (let i = Math.max(2, i0 - 6); i <= Math.min(n - 3, i1 + 6); i++) { const t = clamp(((X[i] - ax) * ux + (Z[i] - az) * uz) / L2, 0, 1), q = Math.hypot(ax + ux * t - X[i], az + uz * t - Z[i]) - l.half; if (q < best) { best = q; wy = l.y[k] + (l.y[k + 1] - l.y[k]) * t; at = i; } } }
    if (best > 3) continue; const half = Math.max(4, (i1 - i0) >> 1);
    for (let i = Math.max(2, Math.min(i0, at - half)); i <= Math.min(n - 3, Math.max(i1, at + half)); i++) { br[i] = 1; known[i] = 1; need[i] = Math.max(need[i], wy + 2); any = true; }
  }
  if (!any) return null;
  // a road that runs along in the "water" for a long way is a riverside road on a coarse map, not a half-kilometre bridge
  for (let i = 0; i < n;) { if (!br[i]) { i++; continue; } let j = i; while (j < n && br[j]) j++; let on = 0; for (let k = i; k < j; k++) on += known[k]; if (j - i < 3 || (j - i > 130 && on < (j - i) * 0.4)) for (let k = i; k < j; k++) { br[k] = 0; need[k] = Math.max(-1e9, need[k] - 0.9); } i = j; }
  const up = new Float32Array(n); for (let i = 0; i < n; i++) up[i] = Math.max(0, need[i] - Y[i]);
  // the approaches climb to it at one in twelve
  for (let i = 1; i < n; i++) up[i] = Math.max(up[i], up[i - 1] - 0.16); for (let i = n - 2; i >= 0; i--) up[i] = Math.max(up[i], up[i + 1] - 0.16);
  const s = blur(up, 8, 2); for (let i = 0; i < n; i++) Y[i] += Math.max(s[i], br[i] ? up[i] : 0);
  const y2 = blur(Y, 4, 2); for (let i = 0; i < n; i++) if (up[i] > 0) Y[i] = y2[i];
  return br;
}

// Shapes the terrain grid. Runs after the road has been laid into it and before its mesh is made.
export function carve(W) {
  const D = W.detail, T = W.T, { x0, z0, cs, nx, nz, H } = T, RD = T.D, hw = edge(W), n = nx * nz, blk = W.blk = new Uint8Array(n);
  const idx = (x, z) => [(x - x0) / cs, (z - z0) / cs];
  // paint a line into two grids: how far each cell is outside it, and the height it wants
  const paint = (P, y, half, reach, d, lv) => {
    const R = half + reach, rc = Math.ceil(R / cs) + 1;
    for (let k = 0; k + 1 < P.length; k++) {
      const [ax, az] = P[k], [bx, bz] = P[k + 1], ux = bx - ax, uz = bz - az, L2 = ux * ux + uz * uz || 1, [gi, gj] = idx((ax + bx) / 2, (az + bz) / 2);
      for (let j = Math.max(0, Math.floor(gj) - rc); j <= Math.min(nz - 1, Math.ceil(gj) + rc); j++) for (let i = Math.max(0, Math.floor(gi) - rc); i <= Math.min(nx - 1, Math.ceil(gi) + rc); i++) {
        const x = x0 + i * cs, z = z0 + j * cs, t = clamp(((x - ax) * ux + (z - az) * uz) / L2, 0, 1), q = Math.hypot(ax + ux * t - x, az + uz * t - z) - half, c = j * nx + i;
        if (q < reach && q < d[c]) { d[c] = q; lv[c] = y[k] + (y[k + 1] - y[k]) * t; }
      }
    }
  };
  const grid = () => [new Float32Array(n).fill(1e9), new Float32Array(n)];
  // is this cell under a bridge? the nearest sample of the road says
  const bridge = (c, x, z) => { if (!W.bridge) return false; const q = W.roadNearest(x, z); return !!(q && W.bridge[q.i]); };
  // water
  if (D.water.length || D.open) {
    const [d, lv] = grid();
    for (const l of D.water) paint(l.P, l.y, l.half, l.big ? 46 : 16, d, lv);
    for (let c = 0; c < n; c++) {
      const x = x0 + (c % nx) * cs, z = z0 + ((c / nx) | 0) * cs, o = openAt(D.open, x, z); let q = d[c], y = lv[c];
      if (o) { const e = (0.5 - o[0]) * 14; if (e < q) { q = e; y = o[1]; } }
      if (q > 46) continue;
      const under = RD[c] < hw + 4.5 && bridge(c, x, z); if (RD[c] < hw + 4.5 && !under) continue; // a small creek goes through a pipe
      const keep = under ? 1 : sstep(hw + 4.5, hw + 9, RD[c]), bed = y - (q < -3 ? 2.2 : 0.75), bank = Math.min(H[c], q < cs * 0.35 ? bed : Math.min(lerp(bed, y + 0.8, sstep(cs * 0.35, 4 + cs, q)) + Math.max(0, q - cs * 0.5) * 0.55, 1e6));
      H[c] = lerp(H[c], bank, keep); if (q < cs * 0.8 + 0.8) blk[c] = 1;
    }
  }
  // level ground under side roads and rails
  const flat = (list, half, over) => {
    if (!list.length) return; const [d, lv] = grid();
    for (const l of list) { const y = new Float32Array(l.P.length); for (let i = 0; i < y.length; i++) y[i] = W.height(l.P[i][0], l.P[i][1]); l.y = blur(y, over, 2); for (let i = 0; i < y.length; i++) if (W.roadDist(l.P[i][0], l.P[i][1]) < hw + 3) l.y[i] = y[i]; paint(l.P, l.y, half(l), 6 + cs, d, lv); }
    for (let c = 0; c < n; c++) { if (d[c] > 6 + cs || blk[c] === 1) continue; const keep = sstep(hw + 1.8, hw + 6, RD[c]); H[c] = lerp(H[c], lerp(lv[c], H[c], sstep(cs * 0.9, 6 + cs, d[c])), keep); if (d[c] < 1.8 + cs * 0.4) blk[c] = 2; }
  };
  flat(D.side, (l) => l.half, 3); flat(D.rail, () => 2.1, 24);
}
export const blockedAt = (W, x, z) => { if (!W.blk) return false; const T = W.T, i = clamp(Math.round((x - T.x0) / T.cs), 0, T.nx - 1), j = clamp(Math.round((z - T.z0) / T.cs), 0, T.nz - 1); return W.blk[j * T.nx + i]; };

// What the map calls each building, as the engine's own building kinds: [kind, style, wall height, roof height]
const KIND = [['house', null, 2.9, 2.3], ['house', 'white', 4.2, 3.4], ['shed', 'stone', 5.2, 0.9], ['shed', 'white', 2.5, 0.8], ['barn', 'barn', 4.4, 2.8], ['shed', 'barn', 2.3, 0.9], ['house', 'stone', 5.8, 0.7]];
export function realBuildings(W, r, styleHere) {
  const list = [], hw = edge(W), T = W.T;
  for (const [bx, bz, l, w, yaw, k] of W.detail.bld) {
    const x = bx / 10, z = bz / 10, L = clamp(l / 10, 3, 60), B = clamp(w / 10, 2.6, 34), a = yaw * Math.PI / 180, sx = Math.sin(a), sz = Math.cos(a);
    if (x < T.x0 + 12 || x > T.x1 - 12 || z < T.z0 + 12 || z > T.z1 - 12) continue;
    let near = 1e9, lo = 1e9; for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const px = x + sx * L * u + sz * B * v, pz = z + sz * L * u - sx * B * v; near = Math.min(near, W.roadDist(px, pz)); lo = Math.min(lo, W.height(px, pz)); }
    if (near < hw + 1.6 || (W.blk && blockedAt(W, x, z))) continue; // never lets a building reach the road
    const K = KIND[k] || KIND[0], small = Math.min(L, B), tall = K[2] * (k === 1 ? 1 : clamp(small / 7, 0.8, 1.35));
    // the long side runs along yaw: the engine's buildings are deep along z, which is the way yaw points
    list.push({ x, y: lerp(lo, W.height(x, z), 0.5) + 0.05, z, yaw: a, kind: K[0], style: K[1] || (styleHere === 'barn' ? (r() < 0.62 ? 'white' : r() < 0.6 ? 'cabin' : 'stone') : styleHere), clear: Math.hypot(L, B) / 2 + 1.2, dim: [B, L, tall, Math.min(K[3] * clamp(small / 7, 0.6, 1.8), small * 0.55), Math.min(-1.6, lo - lerp(lo, W.height(x, z), 0.5) - 1.2)], real: true, chapel: k === 1 });
  }
  return list;
}

// ---------- the meshes ----------
export function buildDetail(W) {
  const D = W.detail, G = new THREE.Group(), hw = edge(W), snow = W.loc.surface === 'snow' || !!W.loc.trees.snowy; W.group.add(G);
  const col = (h) => new THREE.Color(h), stat = { water: 0, side: 0, rail: 0, poles: 0, bridges: 0 };
  // a strip along a line. lats: [offset, height above the ground, colour]
  const strips = (list, lats, yOf, skip) => {
    const p = [], c = [], ix = []; const m = lats(list[0]).length;
    for (const l of list) { const A = lats(l), P = l.P; let last = -9;
      for (let i = 0; i < P.length; i++) { const [x, z] = P[i]; if (skip(l, i)) continue; const [sx, sz] = side(P, i), b = p.length / 3, j = 0.9 + 0.2 * Math.abs(Math.sin(i * 12.9898 + x) * 43758.5453 % 1); for (const [o, h, k] of A) { const px = x + sx * o, pz = z + sz * o; p.push(px, yOf(l, i, px, pz) + h, pz); c.push(k.r * j, k.g * j, k.b * j); } if (last === i - 1) for (let q = 0; q < m - 1; q++) { const a = b - m + q; ix.push(a, a + 1, b + q, a + 1, b + q + 1, b + q); } last = i; } }
    if (!ix.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
    const N = g.attributes.normal; for (let i = 0; i < N.count; i++) if (N.getY(i) < 0) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); return g;
  };
  const ground = (l, i, x, z) => W.height(x, z), put = (g, m, o = {}) => { if (!g) return null; const q = new THREE.Mesh(g, m); q.receiveShadow = true; Object.assign(q, o); G.add(q); return q; };
  // ---- water: dark, shining, and always moving a little
  const wet = () => { const m = new THREE.MeshStandardNodeMaterial({ color: snow ? '#9fb6c2' : '#2c4644', roughness: snow ? 0.35 : 0.1, metalness: 0.05, transparent: true, opacity: snow ? 0.96 : 0.9, side: THREE.DoubleSide, envMapIntensity: 0.9 });
    if (!snow) { const q = positionWorld, t = time, a = sin(q.x.mul(1.7).add(t.mul(1.3)).add(q.z.mul(0.6))), b = sin(q.z.mul(2.3).sub(t.mul(1.1)).add(q.x.mul(0.9))); const deep = a.add(b).mul(0.035).add(1); m.colorNode = vec3(0.025, 0.06, 0.056).mul(deep); }
    return m; };
  if (D.water.length) {
    const cs = W.T.cs, c1 = col('#ffffff'), g = strips(D.water, (l) => { const w = l.half + (l.big ? cs * 0.6 + 1 : cs * 0.45 + 0.4); return [[-w, 0, c1], [0, 0.01, c1], [w, 0, c1]]; }, (l, i) => l.y[i], (l, i) => { const [x, z] = l.P[i]; return W.roadDist(x, z) < hw + 1 && !(l.big && W.bridge); });
    put(g, wet(), { renderOrder: -1 }); stat.water = D.water.length;
  }
  if (D.open && D.open.lv) { const O = D.open, p = [], ix = [], c = []; for (let j = 0; j < O.h - 1; j++) for (let i = 0; i < O.w - 1; i++) { const k = j * O.w + i, q = [k, k + 1, k + O.w, k + O.w + 1], on = q.filter((a) => O.m[a]); if (!on.length) continue; const y = on.reduce((s, a) => s + O.lv[a], 0) / on.length, b = p.length / 3; for (const a of q) { p.push(O.x + (a % O.w) * O.s, O.m[a] ? O.lv[a] : y, O.z + Math.floor(a / O.w) * O.s); c.push(1, 1, 1); } ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    if (ix.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); put(g, wet(), { renderOrder: -1 }); stat.water++; } }
  // ---- side roads
  if (D.side.length) {
    const tar = ['#4a4b4e', '#3d3e41'].map(col), dirt = snow ? ['#e6ecf1', '#cfd6dc'].map(col) : ['#9a876b', '#7d6a52'].map(col);
    const g = strips(D.side, (l) => { const k = l.paved ? tar : dirt, w = l.half; return [[-w, 0.06, k[1]], [-w * 0.55, 0.1, k[0]], [0, 0.11, k[0]], [w * 0.55, 0.1, k[0]], [w, 0.06, k[1]]]; }, (l, i, x, z) => W.roadDist(x, z) < hw + 0.25 ? W.height(x, z) - 0.6 : Math.max(W.height(x, z), W.height(l.P[i][0], l.P[i][1]) - 0.35), (l, i) => /* a corner that reaches the main road goes under it */ W.roadDist(l.P[i][0], l.P[i][1]) < hw - 0.6);
    put(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })); stat.side = D.side.length;
  }
  // ---- railways: ballast, sleepers and two rails
  if (D.rail.length) {
    const near = (l, i) => W.roadDist(l.P[i][0], l.P[i][1]) < hw + 0.4 || Math.abs(W.height(...l.P[Math.min(l.P.length - 1, i + 1)]) - W.height(...l.P[Math.max(0, i - 1)])) > 1.3 || blockedAt(W, ...l.P[i]) === 1, b0 = col(snow ? '#c9d1d8' : '#6e6a63'), b1 = col(snow ? '#b7bfc6' : '#57534c');
    put(strips(D.rail, () => [[-2, 0.02, b1], [-1.35, 0.3, b0], [1.35, 0.3, b0], [2, 0.02, b1]], (l, i, x, z) => W.height(l.P[i][0], l.P[i][1]), near), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }));
    const st = col('#8d8f92'), rust = col('#6a4632'), rm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.6, side: THREE.DoubleSide }), base = (l, i) => W.height(l.P[i][0], l.P[i][1]);
    for (const s of [-0.72, 0.72]) put(strips(D.rail, (l) => { const k = l.old ? rust : st; return [[s - 0.05, 0.36, k], [s - 0.04, 0.5, k], [s + 0.04, 0.5, k], [s + 0.05, 0.36, k]]; }, base, near), rm);
    const ties = []; for (const l of D.rail) for (let i = 0; i + 1 < l.P.length; i++) { if (near(l, i) || W.roadDist(l.P[i][0], l.P[i][1]) > 150) continue; const [ax, az] = l.P[i], [bx, bz] = l.P[i + 1], ya = base(l, i), yb = base(l, i + 1), a = Math.atan2(bx - ax, bz - az); for (let k = 0; k < 6; k++) ties.push([lerp(ax, bx, k / 6), lerp(ya, yb, k / 6) + 0.32, lerp(az, bz, k / 6), a]); if (ties.length > 9000) break; }
    if (ties.length) { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: snow ? '#8f8a84' : '#4a3b2e', roughness: 0.95 }), ties.length), o = new THREE.Object3D(); ties.forEach((t, i) => { o.position.set(t[0], t[1], t[2]); o.rotation.y = t[3]; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.computeBoundingSphere(); im.receiveShadow = true; G.add(im); }
    stat.rail = D.rail.length;
  }
  // ---- power lines: poles with a crossarm, and three sagging wires
  if (D.power.length) {
    const poles = [], wire = [];
    for (const P of D.power) { let q = null; for (let i = 0; i < P.length; i++) { const [x, z] = P[i]; if (W.roadDist(x, z) < hw + 2.2 || blockedAt(W, x, z)) continue; const [sx, sz] = side(P, i), y = W.height(x, z), a = Math.atan2(sx, sz); poles.push([x, y, z, a]); W.solid(x, z, 0.22); if (q && Math.hypot(q.x - x, q.z - z) < 95) for (const o of [-1.05, 0, 1.05]) { let px = q.x + q.sx * o, py = q.y + 9.1, pz = q.z + q.sz * o; for (let k = 1; k <= 6; k++) { const t = k / 6, nx = lerp(q.x + q.sx * o, x + sx * o, t), ny = lerp(q.y + 9.1, y + 9.1, t) - 1.3 * 4 * t * (1 - t), nz = lerp(q.z + q.sz * o, z + sz * o, t); wire.push(px, py, pz, nx, ny, nz); px = nx; py = ny; pz = nz; } } q = { x, y, z, sx, sz }; } }
    if (poles.length) { const o = new THREE.Object3D(), wood = new THREE.MeshStandardMaterial({ color: '#5a4636', roughness: 0.95 }), a = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.16, 9.6, 7).translate(0, 4.4, 0), wood, poles.length), b = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.12, 2.3).translate(0, 9.02, 0), wood, poles.length); poles.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.y = p[3]; o.updateMatrix(); a.setMatrixAt(i, o.matrix); b.setMatrixAt(i, o.matrix); }); for (const m of [a, b]) { m.castShadow = true; m.computeBoundingSphere(); G.add(m); } }
    if (wire.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3)); G.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#15171a', transparent: true, opacity: 0.65 }))); } stat.poles = poles.length;
  }
  // ---- bridges: a deck edge, a parapet that holds the car, and piers down to the bed
  if (W.bridge) {
    const p = [], c = [], ix = [], conc = [0.56, 0.55, 0.52], quad = (a, b, d, e, k) => { const o = p.length / 3; for (const v of [a, b, d, e]) { p.push(...v); c.push(conc[0] * k, conc[1] * k, conc[2] * k); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }, n = W.n, at = (i, lat, h) => { const a = W.HD[i]; return [W.X[i] - Math.cos(a) * lat, W.Y[i] + h + lat * W.B[i], W.Z[i] + Math.sin(a) * lat]; };
    for (let i = 0; i < n - 1; i++) { if (!W.bridge[i] || !W.bridge[i + 1]) continue; if (!i || !W.bridge[i - 1]) stat.bridges++; for (const s of [-1, 1]) { const o = s * (hw + 0.35), q = s * (hw + 0.7); quad(at(i, o, 0.85), at(i + 1, o, 0.85), at(i + 1, o, -0.1), at(i, o, -0.1), 0.95); quad(at(i, q, 0.85), at(i + 1, q, 0.85), at(i + 1, q, -0.9), at(i, q, -0.9), 0.7); quad(at(i, o, 0.85), at(i + 1, o, 0.85), at(i + 1, q, 0.85), at(i, q, 0.85), 1.12); const e = at(i, s * (hw + 0.75), 0); W.solid(e[0], e[2], 0.3); const e2 = at(i + 1, s * (hw + 0.75), 0); W.solid((e[0] + e2[0]) / 2, (e[2] + e2[2]) / 2, 0.3); } quad(at(i, -hw - 0.7, -0.9), at(i + 1, -hw - 0.7, -0.9), at(i + 1, hw + 0.7, -0.9), at(i, hw + 0.7, -0.9), 0.45);
      if (i % 9 === 4) for (const s of [-0.6, 0.6]) { const a = at(i, s * hw, -0.9), g = W.height(a[0], a[2]) - 1; if (a[1] - g > 1.2) for (let k = 0; k < 4; k++) { const f = (t) => [a[0] + Math.cos(t) * 0.55, a[2] + Math.sin(t) * 0.55], A = f(k * Math.PI / 2 + 0.78), B = f((k + 1) * Math.PI / 2 + 0.78); quad([A[0], a[1], A[1]], [B[0], a[1], B[1]], [B[0], g, B[1]], [A[0], g, A[1]], 0.62); } } }
    if (ix.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); put(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), { castShadow: true }); }
  }
  // ---- place names, on a board as you come into town
  let last = -400; for (const [name, m] of D.towns.slice(0, 6)) { const s = clamp(m, W.startS + 60, W.finishS - 60); if (Math.abs(s - last) < 180) continue; last = s; const i = Math.round(s / 2), lat = -(hw + 2.4), a = W.HD[i], x = W.X[i] - Math.cos(a) * lat, z = W.Z[i] + Math.sin(a) * lat; if (blockedAt(W, x, z)) continue;
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const t = cv.getContext('2d'); t.fillStyle = '#1f6b3f'; t.fillRect(0, 0, 512, 128); t.strokeStyle = '#fff'; t.lineWidth = 6; t.strokeRect(8, 8, 496, 112); t.fillStyle = '#fff'; t.font = '700 64px "Barlow Condensed", "Arial Narrow", sans-serif'; t.textAlign = 'center'; t.textBaseline = 'middle'; t.fillText(name, 256, 68, 460);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; const g = new THREE.Group(), y = W.height(x, z), b = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide })), pm = new THREE.MeshStandardMaterial({ color: '#8d9094', roughness: 0.5 }); b.position.y = 1.9; g.add(b); for (const o of [-1, 1]) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.06), pm); q.position.set(o, 1.1, -0.05); g.add(q); } g.position.set(x, y, z); g.rotation.y = a + Math.PI; G.add(g); }
  G.traverse((o) => { o.matrixAutoUpdate = false; o.updateMatrix(); }); W.detailStat = stat; return stat;
}
