// Apex Rally X: the scenery TurfWarRally, OffCourseRally and Street Illegal Rally share, standing in Apex's world.
// Their trees grow through Apex's own forest (so they get its distant versions, wind, light and shadows, and can be hit);
// their rocks, plants, tents, parked cars and hay come from the kit's own dresser; their houses and people stand where
// Apex would put its own. Produced by Jack Orville Rose Jr
import * as THREE from 'three/webgpu';
import { attribute, float, vec3, vec4, positionLocal, positionWorld, sin, cos, uv, texture, varying, mix, smoothstep, clamp as tclamp, uniform, time } from 'three/tsl';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { lerp, clamp, mulberry32 } from './util.js';

let RICH = null;
export const rich = () => RICH || (RICH = window.RallyKit.makeRich(THREE));
let SCENES = null;
export async function kitScenes() { if (!SCENES) try { SCENES = await (await fetch('data/scenes.json')).json(); } catch (e) { SCENES = {}; } return SCENES; }

// ---------- what a stage's own scenery changes about the rally it is in ----------
const hsl = (hex, dh, ds, dl) => '#' + new THREE.Color(hex).offsetHSL(dh, ds, dl).getHexString();
const DRY = new Set(['desert', 'savanna', 'med', 'volcanic']);
export function sceneLoc(loc, K) {
  const snow = loc.surface === 'snow' || K.bio === 'snow', types = [];
  const sum = Object.values(K.trees).reduce((a, b) => a + b, 0) || 0;
  for (const [t, d] of Object.entries(K.trees)) for (let k = 0; k < Math.max(1, Math.round(d / sum * 6)); k++) types.push('k:' + t);
  const out = { ...loc, kitScene: K, trees: { ...loc.trees, types, density: clamp(sum * 0.62, 0.08, 1.15), far: DRY.has(K.bio) ? 0.45 : 0.65, snowy: snow } };
  if (loc.surface !== 'snow' || K.fx) {
    const [g1, g2, rock, verge] = K.col, white = K.bio === 'snow';
    out.col = { ...loc.col, g1, g2, rock, verge, bed: verge };
    if (K.fx) { // the made-up realms bring their own ground cover and dust too
      out.grass = { ...loc.grass, density: { 'fx-mush': 0.9, 'fx-crystal': 0.12, 'fx-ember': 0.2, 'fx-frost': 0, 'fx-gold': 1 }[K.fx], base: hsl(g1, 0, 0, -0.1), tip: { 'fx-mush': '#6fe0b0', 'fx-crystal': '#e6d0ff', 'fx-ember': '#e0622a', 'fx-frost': '#ffffff', 'fx-gold': '#c8d850' }[K.fx] };
      out.road = { ...loc.road, base: hsl(verge, 0, 0, 0.04), dark: hsl(verge, 0, 0, -0.1), light: hsl(verge, 0, 0, 0.16), lines: undefined }; out.dust = hsl(verge, 0, 0, 0.16);
      if (loc.surface === 'tarmac') out.road = { base: '#5a5650', dark: '#3c3934', light: '#7c776e' };
      if (white) { out.surface = 'snow'; out.snowBank = 0.5; out.snowLine = undefined; }
    } else out.grass = { ...loc.grass, density: white ? 0 : loc.grass.density };
  }
  return out;
}

// ---------- trees, in the form Apex's forest plants ----------
// a coarse copy for the distance: corners that share a cell become one corner
function coarse(g, cells, trunk = 0) {
  const P = g.attributes.position, C = g.attributes.color, bb = g.boundingBox || (g.computeBoundingBox(), g.boundingBox), s = Math.max(bb.max.x - bb.min.x, (bb.max.y - bb.min.y) * 0.8, bb.max.z - bb.min.z) / cells;
  const map = new Map(), pos = [], col = [], cnt = [], at = new Int32Array(P.count);
  for (let i = 0; i < P.count; i++) { const k = Math.round(P.getX(i) / s) + ',' + Math.round(P.getY(i) / s) + ',' + Math.round(P.getZ(i) / s); let j = map.get(k); if (j == null) { map.set(k, j = cnt.length); pos.push(0, 0, 0); col.push(0, 0, 0); cnt.push(0); } pos[j * 3] += P.getX(i); pos[j * 3 + 1] += P.getY(i); pos[j * 3 + 2] += P.getZ(i); col[j * 3] += C.getX(i); col[j * 3 + 1] += C.getY(i); col[j * 3 + 2] += C.getZ(i); cnt[j]++; at[i] = j; }
  for (let j = 0; j < cnt.length; j++) for (let q = 0; q < 3; q++) { pos[j * 3 + q] /= cnt[j]; col[j * 3 + q] /= cnt[j]; }
  const idx = [], seen = new Set(); for (let i = 0; i < P.count; i += 3) { const a = at[i], b = at[i + 1], c = at[i + 2]; if (a === b || b === c || a === c) continue; const k = [a, b, c].sort((x, y) => x - y).join(); if (seen.has(k)) continue; seen.add(k); idx.push(a, b, c); }
  if (trunk) { // the trunk is thinner than a cell, so it is put back as a three-sided post
    let r = 0, g2 = 0, b = 0, n = 0, rad = 0; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y > 0.1 && y < trunk * 0.45) { r += C.getX(i); g2 += C.getY(i); b += C.getZ(i); rad += Math.hypot(P.getX(i), P.getZ(i)); n++; } }
    if (n) { rad = clamp(rad / n, 0.1, 0.5) * 1.15; const k = cnt.length; for (let q = 0; q < 6; q++) { const a = (q % 3) * 2.094, t = q > 2; pos.push(Math.cos(a) * rad * (t ? 0.6 : 1), t ? trunk : -0.3, Math.sin(a) * rad * (t ? 0.6 : 1)); col.push(r / n, g2 / n, b / n); cnt.push(1); } for (let q = 0; q < 3; q++) { const a = k + q, c = k + (q + 1) % 3; idx.push(a, a + 3, c, c, a + 3, c + 3); } }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); o.setIndex(idx); return o;
}
// soft normals (out from the middle of the crown), and how much each corner moves in the wind and takes the tint
function finish(g, hard, soft) {
  g.computeBoundingBox(); const bb = g.boundingBox, H = bb.max.y, P = g.attributes.position, n = P.count, fx = new Float32Array(n * 2), N = soft ? new Float32Array(n * 3) : null, my = H * 0.55;
  for (let i = 0; i < n; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), h = clamp(y / H, 0, 1); fx[i * 2] = hard ? 0 : h * h * 0.12; fx[i * 2 + 1] = hard ? 0.4 : h > 0.25 ? 1 : 0.2; if (N) { const l = Math.hypot(x, (y - my) * 0.6 + H * 0.12, z) || 1; N[i * 3] = x / l; N[i * 3 + 1] = ((y - my) * 0.6 + H * 0.12) / l; N[i * 3 + 2] = z / l; } }
  if (N) g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setAttribute('aFx', new THREE.BufferAttribute(fx, 2)); if (!g.index) g.setIndex([...Array(n).keys()]); g.computeBoundingSphere(); return g;
}
// the finest coarse copy that stays under 120 triangles: thousands of these are drawn at once
function slim(base, trunk) { let g = null; for (let c = 14; c >= 3; c -= 0.75) { g = coarse(base, c, trunk); if (g.index.count / 3 <= 120) break; } return g; }
const HARD = new Set(['toadstool', 'crystal', 'saguaro', 'deadtree']), RAD = { oak: 0.4, broadleaf: 0.4, toadstool: 0.55, crystal: 0.7, saguaro: 0.35, bamboo: 0.45, goldleaf: 0.42 }, SIZE = { pine: 1.25, spruce: 1.25, cedar: 1.3, larch: 1.25, snowpine: 1.2, birch: 1.3, oak: 1.35, broadleaf: 1.4, gum: 1.35, toadstool: 1.15, crystal: 1.1, glowleaf: 1.25, goldleaf: 1.25, frostleaf: 1.25, emberleaf: 1.2 };
const trees = new Map();
// name: 'k:pine:1'. Returns the same shape as scenery.js treeModels().
export function kitTree(name, snowy) {
  const key = name + (snowy ? '*' : ''); if (trees.has(key)) return trees.get(key);
  const [, kind, v] = name.split(':'), src = rich().tree(kind, +v || 0, !!snowy) || rich().tree('oak', 0), hard = HARD.has(kind);
  const base = src.clone(); base.deleteAttribute('uv'); const k = SIZE[kind] || 1.15; base.scale(k, k, k);
  // the kit's pictures assume its own brighter lamps
  { const c = base.attributes.color; for (let i = 0; i < c.array.length; i++) c.array[i] = Math.min(1.5, c.array[i]);
    if (!hard) for (let i = 0; i < c.count; i++) { const x = c.getX(i), y = c.getY(i), z = c.getZ(i), g = (x * 0.3 + y * 0.59 + z * 0.11), q = 0.84; c.setXYZ(i, lerp(g, x, q), lerp(g, y, q), lerp(g, z, q)); } } // and a shade less paint in the leaves
  const near = finish(mergeVertices(base.clone(), 1e-3), hard, false), far = finish(slim(base, hard || kind === 'bamboo' || kind === 'cypress' ? 0 : (base.boundingBox || (base.computeBoundingBox(), base.boundingBox)).max.y * 0.55), hard, !hard);
  if (hard) far.computeVertexNormals();
  const M = { near, far, r: RAD[kind] || 0.3, plain: true, tint(rng, out) { const q = 0.84 + rng() * 0.32; out[0] = q * (0.93 + rng() * 0.14); out[1] = q; out[2] = q * (0.9 + rng() * 0.2); return out; } };
  trees.set(key, M); return M;
}

// ---------- the kit's materials, made again for this engine ----------
// p.wind: how far it moves. Fog, sun, sky and shadows are Apex's.
export function kitMaterial(W, p = {}) {
  const m = new THREE.MeshLambertNodeMaterial({ vertexColors: !!p.vertexColors, side: p.side ?? THREE.FrontSide, reflectivity: 0 });
  if (p.map) { m.map = p.map; m.alphaTest = p.alphaTest || 0; }
  if (p.wind) { const t = W.timeN, w = positionLocal.y.max(0).mul(p.wind * 3); m.positionNode = positionLocal.add(vec3(sin(t.mul(1.7).add(positionWorld.x.mul(0.3))).mul(w), 0, cos(t.mul(1.3).add(positionWorld.z.mul(0.3))).mul(w))); }
  if (p.vertexColors) m.emissiveNode = attribute('color', 'vec3').mul(W.fillNode()).mul(0.5);
  return m;
}

// ---------- houses ----------
export const kitHouse = (style) => { const o = rich().HOUSE[style] || rich().HOUSE.farmhouse; return { w: o.w, d: o.d, h: o.h + o.d * 0.45, clear: Math.hypot(o.w, o.d) / 2 + 1.5 }; };
export function kitHouses(W, list) {
  const by = new Map(); for (const b of list) { if (!by.has(b.kit)) by.set(b.kit, []); by.get(b.kit).push(b); }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1);
  for (const [style, L] of by) { const g = rich().building(style); if (!g) continue; const im = new THREE.InstancedMesh(g, kitMaterial(W, { vertexColors: true }), L.length); L.forEach((b, k) => { m4.compose(v.set(b.x, b.y, b.z), q.setFromAxisAngle(Y, b.yaw + Math.PI / 2), s); im.setMatrixAt(k, m4); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); im.userData.keepGeo = true; W.group.add(im); }
}

// ---------- people ----------
const JACKET = ['#b62f2c', '#2a5f9e', '#e8b23a', '#3b7a4c', '#f2f0ea', '#d8641e', '#6a4a8a', '#1f8a8a', '#30343c', '#c84a7a'];
export function kitPeople(W, people) {
  const cells = new Map(); for (const p of people) { const k = Math.floor(p[0] / 110) + ',' + Math.floor(p[2] / 110); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(p); }
  const out = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color(), r = mulberry32(77), mat = kitMaterial(W, { vertexColors: true });
  for (const L of cells.values()) for (const part of ['body', 'rest']) {
    const im = new THREE.InstancedMesh(rich().person(part), mat, L.length);
    L.forEach((p, k) => { m4.compose(v.set(p[0], p[1] - 0.02, p[2]), q.setFromAxisAngle(Y, p[3]), s.setScalar(p[4])); im.setMatrixAt(k, m4); im.setColorAt(k, part === 'body' ? c.set(JACKET[(r() * JACKET.length) | 0]) : c.setScalar(0.85 + r() * 0.3)); });
    im.castShadow = W.Q.treeShadow !== false; im.receiveShadow = true; im.computeBoundingSphere(); im.userData.keepGeo = true; out.push(im);
  }
  return out;
}

// ---------- things only one or two of the games have ----------
const extras = {};
function extra(kind) {
  if (extras[kind]) return extras[kind]; const B = new (rich().Bld)(), TAU = Math.PI * 2;
  if (kind === 'torii') { const c = 0xc8371f, k = 0x23201e; for (const s of [-1, 1]) { B.cyl(0.2, 0.24, 5, 14, c, s * 2.2, 2.5, 0, 0, 0, s * 0.04); B.cyl(0.27, 0.3, 0.5, 14, k, s * 2.3, 0.2, 0); } B.box(5.6, 0.3, 0.26, c, 0, 3.9, 0); B.box(6.4, 0.34, 0.4, c, 0, 4.95, 0); B.box(7.0, 0.24, 0.62, k, 0, 5.24, 0); for (const s of [-1, 1]) B.box(1.2, 0.24, 0.62, k, s * 3.5, 5.34, 0, 0, 0, s * 0.2); B.box(0.34, 0.8, 0.1, k, 0, 4.42, 0.1); }
  else if (kind === 'lantern') { const c = 0x9a978c; B.cyl(0.34, 0.42, 0.24, 8, c, 0, 0.1, 0); B.cyl(0.14, 0.2, 0.9, 8, c, 0, 0.65, 0); B.cyl(0.36, 0.22, 0.2, 8, c, 0, 1.18, 0); B.box(0.42, 0.4, 0.42, 0xffd890, 0, 1.46, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) B.box(0.09, 0.42, 0.09, c, x * 0.2, 1.46, z * 0.2); B.cyl(0.06, 0.52, 0.32, 6, c, 0, 1.82, 0); B.cyl(0.02, 0.1, 0.2, 6, c, 0, 2.06, 0); }
  else if (kind === 'flag') { B.cyl(0.02, 0.025, 2.4, 6, 0xf4f4f0, 0, 1.2, 0); for (let i = 0; i < 4; i++) { const x = 0.03 + i * 0.13, a = 0.3 * (1 - i / 4), b = 0.3 * (1 - (i + 1) / 4); B.tri([x, 2.1 + a * 0.5, 0], [x, 2.1 - a * 0.5, 0], [x + 0.13, 2.1 + b * 0.5, 0.02], new THREE.Color(0xd83a2a), null, null, true); B.tri([x + 0.13, 2.1 + b * 0.5, 0.02], [x, 2.1 - a * 0.5, 0], [x + 0.13, 2.1 - b * 0.5, 0.02], new THREE.Color(0xd83a2a), null, null, true); } B.add(new THREE.CylinderGeometry(3.4, 3.4, 0.04, 22), 0x7fce5a, 0, 0.02, 0); B.cyl(0.07, 0.07, 0.05, 10, 0x1c1c1c, 0, 0.03, 0); }
  else if (kind === 'bunker') { B.add(new THREE.CylinderGeometry(1, 1.06, 0.12, 24), 0xeadcae, 0, 0.0, 0, 0, 0, 0, 3.6, 1, 2.3); B.add(new THREE.TorusGeometry(1, 0.05, 5, 26), 0x5f9a40, 0, 0.05, 0, Math.PI / 2, 0, 0, 3.7, 2.4, 1.6); }
  else { const R = rich().rand(9); for (let i = 0; i < 7; i++) { const h = 1.1 + R() * 1.7, a = i * 2.4, d = i ? 0.35 : 0; B.add(new THREE.ConeGeometry(0.42, h, 9), i % 2 ? 0xa4502c : 0xb8602f, Math.cos(a) * d, h / 2 - 0.1, Math.sin(a) * d, (R() - 0.5) * 0.3, 0, (R() - 0.5) * 0.3, 1, 1, 1, (x, y) => 0.8 + 0.3 * R()); } }
  return extras[kind] = B.geo();
}
function putExtras(W, K, r, taken) {
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s = new THREE.Vector3();
  const km = W.length / 1000; for (const e of K.ex || []) {
    const [per, near, far, rad] = { torii: [0.9, 4.2, 14, 0], lantern: [7, 2.6, 9, 0.4], flag: [2.6, 9, 30, 0], bunker: [2.2, 8, 30, 0], termite: [5, 5, 40, 0.7] }[e] || [1, 6, 20, 0.5], list = [], want = Math.max(1, Math.round(per * km));
    for (let a = 0; a < want * 12 && list.length < want; a++) { const i = (W.startIdx + r() * (W.finishIdx - W.startIdx)) | 0, sd = r() < 0.5 ? -1 : 1, lat = sd * (W.hw + near + r() * (far - near)), h = W.HD[i], x = W.X[i] - Math.cos(h) * lat, z = W.Z[i] + Math.sin(h) * lat, R = e === 'bunker' || e === 'flag' ? 3.4 : e === 'torii' ? 3.2 : 1; if (W.roadDist(x, z) < W.hw + near - 0.3 || taken(x, z, R)) continue; let lo = 1e9, hi = -1e9; for (const [p, w] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) { const y = W.height(x + p, z + w); lo = Math.min(lo, y); hi = Math.max(hi, y); } if (hi - lo > 0.35 + R * 0.12 || lo < W.wl + 0.6) continue; list.push([x, e === 'bunker' || e === 'flag' ? (lo + hi) / 2 + 0.05 : lo, z, h + (e === 'torii' ? 0 : r() * 6.28)]); if (rad) W.solid(x, z, rad); }
    if (!list.length) continue; const im = new THREE.InstancedMesh(extra(e), kitMaterial(W, { vertexColors: true, side: THREE.DoubleSide }), list.length); list.forEach((p, k) => { m4.compose(v.set(p[0], p[1], p[2]), q.setFromAxisAngle(Y, p[3]), s.setScalar(1)); im.setMatrixAt(k, m4); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); im.userData.keepGeo = true; W.group.add(im);
  }
}

// ---------- the roadside ----------
export function kitDress(W, K) {
  const Q = W.Q, q = Q.ground === 0 ? 0 : Q.trees > 9000 ? 2 : 1, snow = W.loc.surface === 'snow' || K.bio === 'snow', r = mulberry32(W.seed * 41 + 7), nv = new THREE.Vector3(), H = (x, z) => W.normal(x, z, nv).y < 0.8 ? null : W.height(x, z); // nothing lies on a cliff face
  const big = W.buildings.map((b) => [b.x, b.z, b.clear || 6]), pp = (W.crowdData ? W.crowdData.people : []).map((p) => [p[0], p[2], 0.7]), all = big.concat(pp), taken = (x, z, R) => all.some((b) => (b[0] - x) ** 2 + (b[1] - z) ** 2 < (b[2] + R) ** 2);
  const D = rich().dress({ n: W.n, ds: 2, x: (i) => W.X[i], y: (i) => W.Y[i], z: (i) => W.Z[i], tx: (i) => Math.sin(W.HD[i]), tz: (i) => Math.cos(W.HD[i]), hw: () => W.hw + 0.4, height: H, dist: (x, z) => W.roadDist(x, z), water: W.wl > -1e8 ? W.wl : null, biome: K.bio, surf: () => W.loc.surface, start: W.startIdx, finish: W.finishIdx, seed: W.seed + 77, q, night: false, snow, grassCol: K.col[0], dryCol: '#b0a050', rockCol: K.col[2], soilCol: K.col[3], edgeCol: K.col[3], trees: [], petals: !!K.trees.cherry, noGrass: true, noEdges: true, mat: (p) => kitMaterial(W, p), collide: (x, z, rad, soft) => { if (!soft) W.solid(x, z, rad); }, free: (x, z, R) => !taken(x, z, R) });
  D.group.traverse((o) => { if (o.isMesh) { o.userData.keepGeo = true; o.matrixAutoUpdate = false; } });
  W.group.add(D.group); W.kitDress = D; putExtras(W, K, r, taken); W.kitStat = { name: K.name, ...D.stat };
}

// ---------- northern lights, for the frost realm ----------
export function aurora() {
  const g = new THREE.BufferGeometry(), p = [], u = [], id = [], N = 160; for (let b = 0; b < 3; b++) for (let i = 0; i <= N; i++) { const t = i / N, a = -2.7 + t * 5.4 + b * 0.35, R = 5200 + b * 700 + Math.sin(t * 9 + b * 2) * 420, y0 = 560 + b * 240 + Math.sin(t * 7 + b) * 160, k = p.length / 3; p.push(Math.sin(a) * R, y0, Math.cos(a) * R, Math.sin(a) * R * 1.04, y0 + 1500 + 300 * Math.sin(t * 5 + b), Math.cos(a) * R * 1.04); u.push(t + b, 0, t + b, 1); if (i < N) id.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(id);
  const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }), x = uv().x, y = uv().y, t = time.mul(0.12);
  const ray = sin(x.mul(70).add(t.mul(9))).mul(0.5).add(0.5).mul(sin(x.mul(23).sub(t.mul(5))).mul(0.5).add(0.5)).mul(0.7).add(0.3), fade = smoothstep(0, 0.12, y).mul(float(1).sub(y).pow(1.6)), ends = sin(x.fract().mul(Math.PI)).max(0);
  m.colorNode = vec4(mix(vec3(0.1, 1.0, 0.55), vec3(0.45, 0.25, 0.95), smoothstep(0.25, 0.9, y)).mul(ray).mul(fade).mul(ends).mul(0.5), 1);
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = -5; o.name = 'aurora'; return o;
}
