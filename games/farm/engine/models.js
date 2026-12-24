'use strict';
/* Everything on screen is assembled from small coloured shapes.
   A part is [shape, colour, x,y,z, width,height,depth, rotX,rotY,rotZ].
   A moving group is {n:name, p:[x,y,z], k:[parts]}. Models face +z. */
const SH = {};
{
  const rbox = (seg = 3, r = .16) => { const g = new T3.BoxGeometry(1, 1, 1, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal, v = new T3.Vector3(), c = new T3.Vector3(), h = .5 - r; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.set(clamp(v.x, -h, h), clamp(v.y, -h, h), clamp(v.z, -h, h)); const d = v.clone().sub(c); if (d.lengthSq() > 1e-6) { d.normalize(); n.setXYZ(i, d.x, d.y, d.z); v.copy(c).addScaledVector(d, r); p.setXYZ(i, v.x, v.y, v.z); } } return g; };
  SH.b = rbox(4, .2); SH.B = rbox(2, .035);
  SH.s = new T3.SphereGeometry(.5, 22, 16); SH.S = new T3.SphereGeometry(.5, 12, 9); SH.E = SH.S;
  SH.c = new T3.CylinderGeometry(.5, .5, 1, 22); SH.C = new T3.CylinderGeometry(.5, .5, 1, 10);
  SH.k = new T3.ConeGeometry(.5, 1, 20); SH.K = new T3.ConeGeometry(.5, 1, 9);
  SH.d = new T3.CylinderGeometry(.33, .5, 1, 22); SH.D = new T3.CylinderGeometry(.33, .5, 1, 10);
  SH.u = new T3.CylinderGeometry(.5, .33, 1, 20);
  SH.h = new T3.SphereGeometry(.5, 22, 10, 0, TAU, 0, Math.PI / 2);
  SH.t = new T3.TorusGeometry(.42, .08, 10, 26); SH.T = new T3.TorusGeometry(.4, .16, 10, 22);
  SH.m = new T3.TorusGeometry(.5, .11, 6, 12, Math.PI); SH.m.rotateZ(Math.PI);
  SH.o = new T3.OctahedronGeometry(.5, 0); SH.i = new T3.IcosahedronGeometry(.5, 0);
  // a coat body: rounded shoulders, slightly flared hem
  SH.w = new T3.LatheGeometry([[0, -.5], [.47, -.5], [.5, -.46], [.485, -.36], [.43, -.1], [.38, .16], [.345, .32], [.29, .42], [.2, .48], [0, .5]].map(q => new T3.Vector2(...q)), 24);
  SH.y = new T3.LatheGeometry([[0, -.5], [.4, -.5], [.43, -.47], [.48, -.2], [.5, 0], [.48, .2], [.43, .47], [.4, .5], [.36, .5], [.35, .44], [0, .44]].map(q => new T3.Vector2(...q)), 18);
  const weld = g => { const p = g.attributes.position, m = new Map(), out = [], ix = []; for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join(); if (!m.has(k)) { m.set(k, out.length / 3); out.push(p.getX(i), p.getY(i), p.getZ(i)); } ix.push(m.get(k)); } const q = new T3.BufferGeometry(); q.setAttribute('position', new T3.Float32BufferAttribute(out, 3)); q.setIndex(ix); return q; };
  // boulders: a ball cut by random planes, so facets have soft edges
  const rock = (sd, n = 13, det = 7) => { const g = weld(new T3.IcosahedronGeometry(1, det)), p = g.attributes.position, r = rng(sd), pl = [], v = new T3.Vector3(), ao = [], N = []; for (let i = 0; i < n; i++) { const a = r() * TAU, y = r() * 1.7 - .7; const q = Math.sqrt(Math.max(0, 1 - y * y)); pl.push([Math.cos(a) * q, y, Math.sin(a) * q, .30 + r() * .17]); } pl.push([.1, .98, .1, .36]); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const D = pl.map(q => { const c = v.x * q[0] + v.y * q[1] + v.z * q[2]; return c > .05 ? q[3] / c : 9; }); const d = Math.min(.56, ...D); let x = 0, y = 0, z = 0; D.forEach((e, k) => { const w = Math.exp(-(e - d) / .011); x += pl[k][0] * w; y += pl[k][1] * w; z += pl[k][2] * w; }); { const w = Math.exp(-(.56 - d) / .02); x += v.x * w; y += v.y * w; z += v.z * w; } const l = Math.hypot(x, y, z) || 1; N.push(x / l, y / l, z / l); p.setXYZ(i, v.x * d, v.y * d, v.z * d); ao.push(.62 + .42 * clamp(v.y * .6 + .5, 0, 1) + (y / l > .6 ? .14 : 0)); } g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('ao', new T3.Float32BufferAttribute(ao, 1)); return g; };
  SH.R = rock(3); SH.Q = rock(17, 10); SH.Z = rock(29, 16); SH.r1 = rock(3, 13, 4); SH.r2 = rock(17, 10, 4); SH.r3 = rock(29, 16, 4);
  // leafy clump: lumpy ball wrapped in small leaves
  const leafy = (sd, leaves, sz) => { const g = weld(new T3.IcosahedronGeometry(1, 2)), P = [], Nn = [], A = [], I = [], r = rng(sd), v = new T3.Vector3(), p = g.attributes.position; const lump = w => .40 + .075 * Math.sin(w.x * 5.1 + sd) * Math.sin(w.y * 4.3 + 1) + .06 * Math.sin(w.z * 6.2 + sd * 2) * Math.cos(w.x * 3.7); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const d = lump(v); P.push(v.x * d, v.y * d, v.z * d); Nn.push(v.x, v.y, v.z); A.push(.42 + .4 * clamp(v.y * .5 + .5, 0, 1)); } for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i));
    const t = new T3.Vector3(), b = new T3.Vector3(), q = new T3.Vector3(); for (let i = 0; i < leaves; i++) { const y = 1 - 2 * (i + .5) / leaves, a = i * 2.39996, s = Math.sqrt(1 - y * y); v.set(Math.cos(a) * s, y, Math.sin(a) * s); const d = lump(v) * (1 + r() * .16); t.set(r() - .5, r() - .5, r() - .5).cross(v).normalize(); b.copy(v).cross(t); const k = sz * (.7 + r() * .6), o = P.length / 3, lift = .55 + r() * .5; q.copy(v).multiplyScalar(d);
      for (const [x, y2] of [[0, -.5], [-.42, .1], [.42, .1], [0, 1]]) { P.push(q.x + t.x * x * k + (b.x * .8 + v.x * lift) * y2 * k, q.y + t.y * x * k + (b.y * .8 + v.y * lift) * y2 * k, q.z + t.z * x * k + (b.z * .8 + v.z * lift) * y2 * k); Nn.push(v.x, v.y, v.z); A.push((.62 + .5 * clamp(v.y * .5 + .5, 0, 1)) * (.86 + r() * .26) * (y2 > .5 ? 1.12 : .92)); } I.push(o, o + 2, o + 1, o + 1, o + 2, o + 3, o, o + 1, o + 2, o + 1, o + 3, o + 2); }
    const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T3.Float32BufferAttribute(Nn, 3)); G.setAttribute('ao', new T3.Float32BufferAttribute(A, 1)); G.setIndex(I); return G; };
  { const phone = matchMedia('(pointer:coarse)').matches; SH.F = phone ? leafy(1, 84, .15) : leafy(1, 150, .115); SH.f = leafy(5, phone ? 44 : 70, phone ? .2 : .17); }
  // cloth that catches the wind: V a flag flying along +x, H a sheet hanging down, J a pennant
  { const cloth = (nx, ny, at, sway) => { const P = [], N = [], W = [], I = [], w = nx + 1; for (const f of [1, -1]) { const o = P.length / 3; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny, q = at(u, v); P.push(...q); N.push(0, .25, f); W.push(sway(u, v)); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = o + j * w + i; if (f > 0) I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); else I.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); } } const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('sw', new T3.Float32BufferAttribute(W, 1)); g.setIndex(I); return g; };
    SH.V = cloth(7, 2, (u, v) => [u, .5 - v, Math.sin(u * 7) * .05 * u], u => u * .13); SH.H = cloth(3, 5, (u, v) => [u - .5, -v, Math.sin(u * 9) * .03 * v], (u, v) => v * .11); SH.J = cloth(2, 3, (u, v) => [(u - .5) * (1 - v * .96), -v, 0], (u, v) => v * .1); }
  // one tier of a pine, with a ragged drooping hem
  { const g = new T3.ConeGeometry(.5, 1, 26, 4, true), p = g.attributes.position, ao = [], r = rng(8); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), d = .5 - y, k = 1 + (.2 * Math.sin(a * 13) + .1 * Math.sin(a * 7 + 2)) * d; p.setXYZ(i, x * k, y - d * d * (.1 + .16 * Math.sin(a * 13 + .4)), z * k); ao.push(.55 + d * .62 + .14 * Math.sin(a * 13) * d); } g.computeVertexNormals(); g.setAttribute('ao', new T3.Float32BufferAttribute(ao, 1)); const I = [...g.index.array], n = I.length; for (let i = 0; i < n; i += 3) I.push(I[i], I[i + 2], I[i + 1]); g.setIndex(I); SH.P = g; }
  // a palm frond along +x, arching down, with leaflets both sides
  { const P = [], N = [], A = [], I = [], n = 13, y = t => .16 * Math.sin(t * 2.2) - t * t * .5; for (let i = 0; i < n; i++) { const t = i / n, u = t + .085, L = .3 * Math.sin(Math.PI * Math.min(1, t * .93 + .1)) + .03; for (const s of [-1, 1]) { const o = P.length / 3; P.push(t, y(t), 0, u, y(u), 0, u + .1, y(u + .1) - L * .45, s * L); for (let k = 0; k < 3; k++) { N.push(-.1, .95, s * .3); A.push(k === 2 ? 1.15 : .72); } if (s > 0) I.push(o, o + 2, o + 1); else I.push(o, o + 1, o + 2); I.push(...I.slice(-3).reverse()); } } const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); g.setAttribute('ao', new T3.Float32BufferAttribute(A, 1)); g.setIndex(I); SH.L = g; }
}
const COL = {}; const col = c => COL[c] || (COL[c] = lin(c));
const shade = (c, k) => { const a = new T3.Color(c); if (k < 1) a.multiplyScalar(k); else a.lerp(new T3.Color('#ffffff'), k - 1); return '#' + a.getHexString(); };
/* surface feel by colour: [wind, metal, glow, roughness] */
const FEEL = { '#ffc845': [0, .34, .16, .24], '#e0a22c': [0, .34, .1, .3], '#ffd98a': [0, .5, .1, .3], '#c3ccd4': [0, .8, 0, .3], '#dfe7ea': [0, .8, 0, .26], '#8d98a3': [0, .75, 0, .36], '#cfe6e6': [0, .5, .1, .3], '#5d6a79': [0, .6, 0, .42], '#7d8a99': [0, .6, 0, .4], '#59606f': [0, .5, 0, .45], '#241820': [0, 0, 0, .12], '#ffe9a0': [0, 0, .95, .5], '#fff2b0': [0, 0, .9, .5], '#8ff0e0': [0, 0, .75, .3], '#ff7a2f': [0, 0, .85, .6], '#ff8a2f': [.03, 0, 1, .6], '#ff6a2a': [0, 0, .9, .6], '#ffb03a': [0, 0, .9, .6], '#ffe2a0': [0, 0, .5, .3], '#ffe08a': [0, 0, .28, .5], '#ffd05a': [0, 0, .15, .25], '#f0b03a': [0, 0, .05, .25], '#dff3f3': [0, .1, .08, .2] };
const SWAY = { F: .035, f: .03, P: .025, L: .06 }, DULL = { F: .82, f: .82, P: .85, L: .7, R: .9, Q: .9, Z: .9, r1: .9, r2: .9, r3: .9, B: .78 };
class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; this.f = []; this.i = []; }
  add(part, base) {
    const [sh, color, x = 0, y = 0, z = 0, w = 1, h = w, d = w, rx = 0, ry = 0, rz = 0, blow] = part, g = SH[sh], k = col(color), m = Batch.m.compose(Batch.v.set(x, y, z), Batch.q.setFromEuler(Batch.e.set(rx, ry, rz)), Batch.s.set(w, h, d));
    if (base) m.premultiply(base); const fe = FEEL[color], sw = blow || SWAY[sh] || 0, SW = g.attributes.sw, ro = fe ? fe[3] : DULL[sh] || .56;
    const nm = Batch.nm.getNormalMatrix(m), P = g.attributes.position, N = g.attributes.normal, A = g.attributes.ao, o = this.p.length / 3, v = Batch.w;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z); const q = A ? A.getX(i) : 1; v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(k.r * q, k.g * q, k.b * q); this.f.push(SW ? SW.getX(i) : sw, fe ? fe[1] : 0, fe ? fe[2] : 0, ro); }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(o + g.index.getX(i)); else for (let i = 0; i < P.count; i++) this.i.push(o + i);
  }
  geo() { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(this.c, 3)); g.setAttribute('fx', new T3.Float32BufferAttribute(this.f, 4)); g.setIndex(new T3.Uint32BufferAttribute(this.i, 1)); return g; }
}
Batch.m = new T3.Matrix4(); Batch.v = new T3.Vector3(); Batch.w = new T3.Vector3(); Batch.q = new T3.Quaternion(); Batch.e = new T3.Euler(); Batch.s = new T3.Vector3(); Batch.nm = new T3.Matrix3();

const MODELS = {}, cache = {};
function compile(parts) {
  const out = [], grp = (o, list) => { const b = new Batch(), ey = list.filter(q => q[0] === 'E'); list.forEach(q => { if (q[0] !== 'E') b.add(q); }); const e = { n: o.n || '', p: o.p || [0, 0, 0], r: o.r, glow: o.glow, g: b.geo() }; if (ey.length) { const y = ey.reduce((s, q) => s + q[3], 0) / ey.length, B = new Batch(); ey.forEach(q => { const k = [...q]; k[3] -= y; B.add(k); }); e.eye = { y, g: B.geo() }; } if (b.p.length || ey.length) out.push(e); };
  grp({}, parts.filter(Array.isArray)); for (const q of parts) if (!Array.isArray(q)) grp(q, q.k); return out;
}
function model(id, v) {
  const key = id + (v ? JSON.stringify(v) : ''); if (!cache[key]) { if (!MODELS[id]) throw Error('No model ' + id); cache[key] = compile(MODELS[id](v || {})); }
  const g = new T3.Group(), P = {}; g.userData = { id, parts: P, meshes: [] };
  for (const c of cache[key]) {
    const m = new T3.Mesh(c.g, c.glow ? MatG : MatC); m.castShadow = true; m.receiveShadow = !c.glow; m.position.set(...c.p); if (c.r) m.rotation.set(...c.r); if (!c.glow) m.add(new T3.Mesh(c.g, MatO)); m.userData = { p: m.position.clone(), r: m.rotation.clone(), mat: m.material }; if (c.n) P[c.n] = m; g.userData.meshes.push(m); g.add(m);
    if (c.eye) { const e = new T3.Mesh(c.eye.g, MatC); e.position.y = c.eye.y; e.userData = { mat: MatC }; (g.userData.eyes = g.userData.eyes || []).push(e); m.add(e); }
  }
  g.userData.bl = Math.random() * 4; return g;
}
function tint(g, mat) { g.userData.meshes.forEach(m => m.material = mat || m.userData.mat); }
/* Little life in everything: walking, breathing, blinking, flapping. */
let pose = pose0; function pose0(g, t, w = 0, air = 0) {
  const P = g.userData.parts, ph = t * 11, S = Math.sin, set = (n, x, y, z) => { const m = P[n]; if (m) m.rotation.set(m.userData.r.x + x, m.userData.r.y + y, m.userData.r.z + z); }, idle = 1 - Math.min(1, w);
  const br = S(t * 2.6) * .012, hop = Math.abs(S(ph)) * .065 * w, tk = g.userData.talk > t ? 1 : 0, nod = tk * Math.abs(S(t * 13)) * .05;
  for (const n of ['body', 'head', 'armL', 'armR', 'hold']) if (P[n]) P[n].position.y = P[n].userData.p.y + hop + (n === 'body' ? br * .5 : br) + (n === 'head' ? nod : 0);
  set('body', w * .1, S(ph) * .1 * w, S(t * 1.3) * .015 * idle);
  if (air) { set('legL', -.6, 0, 0); set('legR', .5, 0, 0); set('armL', -.5, 0, -1.3); set('armR', -.5, 0, 1.3); }
  else { set('legL', S(ph) * .95 * w, 0, 0); set('legR', -S(ph) * .95 * w, 0, 0); set('armL', -S(ph) * .85 * w - tk * .3 * Math.abs(S(t * 7)), 0, -.12 - br * 3 - tk * .25); set('armR', S(ph) * .85 * w, 0, .12 + br * 3); }
  if (g.userData.sw != null) { set('armR', g.userData.sw, 0, .1); if (g.userData.sw2) set('armL', g.userData.sw, 0, -.1); set('body', g.userData.sw * -.09, g.userData.sw * .14, 0); }
  const lk = g.userData.look; set('head', S(t * 1.3) * .03 + (lk === 'up' ? -.25 : 0) + tk * S(t * 9) * .05, S(t * .7) * .1 * idle + (g.userData.turn || 0), S(t * .9) * .03 * idle);
  const f = S(t * 20); set('wingL', 0, f * .6, 0); set('wingR', 0, -f * .6, 0);
  set('tail', 0, S(t * 4) * .35, 0); set('jaw', .12 + S(t * 3) * .12, 0, 0);
  if (P.spin) P.spin.rotation.z = t * 2.2; if (P.roll) P.roll.rotation.x = t * 4 * (w || .2); if (P.top) P.top.position.y = P.top.userData.p.y + S(t * 3) * .05;
  for (let i = 0; P['w' + i]; i++) { P['w' + i].rotation.z = P['w' + i].userData.r.z + S(t * 2.4 + i * .8) * .22; }
  for (let i = 0; P['f' + i]; i++) { const m = P['f' + i]; m.position.y = m.userData.p.y + S(t * 2.2 + i * 1.7) * .08; }
  if (g.userData.eyes) { const q = (((t + g.userData.bl) % 3.7) + 3.7) % 3.7, k = g.userData.shut ? .12 : q < .14 ? Math.abs(q / .07 - 1) * .9 + .1 : 1; for (const e of g.userData.eyes) e.scale.y = k; }
}

/* ---------- people ---------- */
const eyes = (z = .3, y = .28, dx = .125, s = 1, c = '#241820') => [-1, 1].flatMap(k => [['E', c, k * dx, y, z, .096 * s, .145 * s, .055], ['E', '#ffffff', k * dx + .017 * s, y + .034 * s, z + .026, .036 * s, .042 * s, .02], ['E', '#ffffff', k * dx - .02 * s, y - .036 * s, z + .025, .018 * s, .02 * s, .016]]);
const smile = (z, y, w = .1, c = '#5b2a2a') => [['m', c, 0, y, z, w, w * .62, .1]];
const brow = (z, y, dx, c, tiltd = .2) => [-1, 1].map(k => ['b', c, k * dx, y, z, .13, .035, .04, 0, 0, -k * tiltd]);
const HEAD = {
  human: o => [['s', o.skin, 0, .26, 0, .6, .56, .54], ...eyes(.255, .255, .125, 1.14), ...(o.beard ? [] : smile(.262, .125, .095)), ...(o.hair ? brow(.262, .37, .125, shade(o.hair, .8), -.12).map(q => { q = [...q]; q[5] = .1; q[6] = .026; return q; }) : []), ['S', shade(o.skin, .9), 0, .185, .278, .06, .05, .05], ...(o.blush === 0 ? [] : [['S', '#f08d7c', -.19, .16, .215, .09, .06, .04], ['S', '#f08d7c', .19, .16, .215, .09, .06, .04]]),
    ...(o.hair ? HAIR[o.cut || 'short'](o.hair) : []), ...(o.hat ? HAT[o.hat](o.hatc || o.coat) : []), ...(o.beard ? [['s', o.beard, 0, .08, .17, .36, .3, .24], ['b', o.beard, 0, .17, .28, .26, .06, .05]] : []), ...(o.specs ? [['t', '#ffd98a', -.125, .25, .3, .21, .21, .12], ['t', '#ffd98a', .125, .25, .3, .21, .21, .12]] : [])],
  badger: o => [['s', '#f1ece4', 0, .27, 0, .64, .56, .56], ['s', '#f1ece4', 0, .17, .27, .28, .22, .28], ['s', '#2d2730', -.17, .3, .06, .2, .54, .53], ['s', '#2d2730', .17, .3, .06, .2, .54, .53], ['S', '#231a22', 0, .2, .42, .11, .08, .08], ['s', '#2d2730', -.26, .52, -.04, .17, .17, .1], ['s', '#2d2730', .26, .52, -.04, .17, .17, .1], ...eyes(.315, .3, .155, .9, '#ffd15a')],
  goose: o => [['c', '#f6f2ea', 0, .16, 0, .2, .5, .2], ['s', '#f6f2ea', 0, .5, .03, .38, .36, .4], ['b', '#ef8b2c', 0, .45, .27, .19, .1, .28], ...eyes(.16, .53, .15, .8), ...(o.hat ? [['c', '#2a2230', 0, .69, 0, .46, .03, .46], ['c', '#2a2230', 0, .83, 0, .3, .28, .3], ['c', '#ee4a2f', 0, .73, 0, .31, .06, .31]] : [])],
  heron: o => [['c', '#9fb4c0', 0, .2, 0, .15, .62, .15], ['s', '#c9d6dc', 0, .58, .03, .32, .3, .36], ['k', '#e9b03a', 0, .55, .4, .11, .5, .11, Math.PI / 2], ['s', '#27354a', 0, .68, -.06, .28, .12, .42, .3], ['k', '#27354a', 0, .62, -.34, .09, .4, .09, -2], ...eyes(.16, .6, .12, .75), ...(o.hat ? [['b', '#26304a', 0, .74, 0, .62, .1, .3], ['b', '#26304a', 0, .82, 0, .34, .16, .24], ['S', '#ffc845', 0, .8, .13, .1, .1, .05]] : [])],
  ferret: o => [['s', '#c89465', 0, .25, 0, .5, .46, .52], ['s', '#f3e0c8', 0, .17, .24, .27, .2, .28], ['s', '#5a3c33', 0, .3, .13, .5, .16, .34], ['S', '#e0697a', 0, .21, .39, .08, .06, .06], ['s', '#c89465', -.18, .48, -.03, .15, .16, .08], ['s', '#c89465', .18, .48, -.03, .15, .16, .08], ...eyes(.29, .29, .115, .85)],
  bee: o => [['s', '#f4c13d', 0, .26, 0, .54, .5, .5], ...eyes(.24, .27, .14, 1.35), ...smile(.255, .13, .1), ['S', '#f08d7c', -.2, .17, .19, .08, .05, .04], ['S', '#f08d7c', .2, .17, .19, .08, .05, .04], ['C', '#3a2a22', -.1, .58, .02, .03, .26, .03, .2, 0, .3], ['C', '#3a2a22', .1, .58, .02, .03, .26, .03, .2, 0, -.3], ['S', '#3a2a22', -.14, .71, .05, .08], ['S', '#3a2a22', .14, .71, .05, .08], ...(o.old ? [['s', '#fff4e0', 0, .47, -.04, .5, .22, .46], ['t', '#2a2230', -.14, .27, .27, .22, .22, .1], ['t', '#2a2230', .14, .27, .27, .22, .22, .1]] : [])],
  moth: o => [['s', o.fur || '#f2e7d2', 0, .27, 0, .62, .56, .56], ...eyes(.27, .27, .14, 1.4, '#3a2340'), ...smile(.285, .13, .1), ['S', '#e88f86', -.22, .17, .2, .1, .06, .04], ['S', '#e88f86', .22, .17, .2, .1, .06, .04], ...[-1, 1].flatMap(k => [['b', '#b98a5e', k * .16, .66, .03, .045, .34, .03, .2, 0, -k * .5], ['b', '#b98a5e', k * .2, .68, .04, .2, .035, .02, .2, 0, -k * .5], ['b', '#b98a5e', k * .24, .76, .06, .17, .035, .02, .2, 0, -k * .5], ['b', '#b98a5e', k * .16, .6, .02, .16, .035, .02, .2, 0, -k * .5]]), ...(o.crown ? [['T', '#ffc845', 0, .56, 0, .42, .42, .3, Math.PI / 2], ['K', '#ffc845', 0, .67, .14, .1, .16, .1], ['K', '#ffc845', -.15, .67, .02, .1, .16, .1], ['K', '#ffc845', .15, .67, .02, .1, .16, .1]] : [])],
  mantis: o => [['s', '#a7c957', 0, .3, 0, .4, .36, .34], ['s', '#a7c957', 0, .16, .06, .2, .3, .2], ['s', '#5b3b73', -.2, .38, .05, .22, .28, .22], ['s', '#5b3b73', .2, .38, .05, .22, .28, .22], ['S', '#fff', -.18, .43, .15, .06], ['S', '#fff', .2, .43, .15, .06], ['C', '#5b7a2c', -.08, .62, .05, .025, .4, .025, .3, 0, .2], ['C', '#5b7a2c', .08, .62, .05, .025, .4, .025, .3, 0, -.2], ['s', '#d94f70', 0, .5, -.08, .5, .2, .3], ['o', '#ffc845', 0, .6, .04, .14, .18, .1]],
  boar: o => [['s', '#8d5f4b', 0, .26, 0, .66, .56, .56], ['c', '#d99a86', 0, .16, .3, .26, .16, .2, Math.PI / 2], ['S', '#5b3930', -.06, .16, .405, .05, .07, .03], ['S', '#5b3930', .06, .16, .405, .05, .07, .03], ['K', '#fff4e0', -.19, .12, .3, .08, .2, .08, -.4, 0, .2], ['K', '#fff4e0', .19, .12, .3, .08, .2, .08, -.4, 0, -.2], ...eyes(.25, .33, .15, .8), ['h', '#7d8a99', 0, .36, -.02, .7, .5, .62], ['c', '#5d6a79', 0, .38, -.02, .74, .06, .66], ['K', '#ee4a2f', 0, .72, -.02, .16, .34, .16]],
  hog: o => [['s', '#d8a878', 0, .24, .06, .46, .42, .46], ['k', '#d8a878', 0, .2, .32, .2, .26, .2, Math.PI / 2], ['S', '#2a1b22', 0, .2, .45, .08], ...eyes(.25, .28, .11, .8), ...[[-.2, .42, -.05], [0, .5, -.02], [.2, .42, -.05], [-.12, .5, -.18], [.12, .5, -.18], [-.25, .3, -.16], [.25, .3, -.16], [0, .42, -.26]].map(([x, y, z]) => ['K', '#6b4a3d', x, y, z, .15, .3, .15, z * 3 - .3, 0, -x * 2.6])],
  mole: o => [['s', '#6d5a63', 0, .24, 0, .56, .48, .5], ['s', '#f0a7a0', 0, .2, .26, .16, .13, .14], ...eyes(.22, .3, .12, .6), ['h', '#ffc845', 0, .39, -.03, .58, .4, .54], ['c', '#e0a22c', 0, .4, 0, .62, .05, .6], ['c', '#fff', 0, .5, .2, .15, .08, .15, 1.2]],
  straw: o => [['s', '#d9b98c', 0, .26, 0, .52, .52, .48], ['S', '#1c1420', -.12, .3, .22, .11, .11, .05], ['S', '#8ff0e0', .12, .3, .22, .13, .13, .06], ['b', '#6b4a30', 0, .15, .23, .24, .025, .03], ['b', '#6b4a30', -.07, .15, .235, .02, .07, .03], ['b', '#6b4a30', .05, .15, .235, .02, .07, .03], ['c', '#c79a3e', 0, .43, 0, .98, .045, .98, -.06], ['d', '#c79a3e', 0, .58, -.01, .5, .32, .5, -.06], ['c', '#7a2f3a', 0, .48, 0, .5, .07, .5, -.06], ['K', '#e8cf7a', -.24, .1, .05, .09, .26, .09, 0, 0, 2.2], ['K', '#e8cf7a', .24, .1, .05, .09, .26, .09, 0, 0, -2.2]]
};
const HAIR = {
  short: c => [['h', c, 0, .31, -.07, .65, .56, .55], ['s', c, 0, .26, -.16, .62, .42, .34], ['b', c, 0, .47, .16, .42, .1, .14, .4]],
  bob: c => [['h', c, 0, .31, -.07, .67, .56, .56], ['s', c, -.29, .2, -.07, .15, .42, .36], ['s', c, .29, .2, -.07, .15, .42, .36], ['s', c, 0, .2, -.18, .6, .46, .3], ['b', c, -.1, .46, .19, .3, .1, .1, .35, 0, .16]],
  bun: c => [['h', c, 0, .32, -.07, .65, .54, .55], ['s', c, 0, .26, -.16, .62, .4, .32], ['s', c, 0, .62, -.1, .28, .24, .28], ['b', c, .1, .47, .18, .3, .08, .1, .3, 0, -.2], ['b', c, -.14, .47, .18, .2, .08, .1, .3, 0, .25]],
  long: c => [['h', c, 0, .31, -.07, .67, .56, .56], ['s', c, 0, .08, -.2, .62, .78, .3], ['b', c, 0, .47, .17, .42, .1, .13, .35]],
  bald: c => [['s', c, -.26, .22, -.06, .14, .22, .34], ['s', c, .26, .22, -.06, .14, .22, .34]]
};
const HAT = {
  post: c => [['c', c, 0, .58, -.04, .52, .2, .52], ['c', shade(c, .75), 0, .5, -.04, .55, .06, .55], ['b', shade(c, .75), 0, .49, .25, .36, .04, .2, .1], ['c', '#ee4a2f', 0, .59, .22, .14, .04, .14, Math.PI / 2]],
  cap: c => [['h', c, 0, .4, -.05, .68, .42, .62], ['b', shade(c, .8), 0, .43, .27, .36, .05, .2, .12]], top: c => [['c', c, 0, .47, 0, .68, .04, .68], ['c', c, 0, .68, 0, .44, .4, .44], ['c', '#ee4a2f', 0, .53, 0, .46, .08, .46]],
  chef: c => [['c', '#fff', 0, .5, 0, .46, .2, .46], ['s', '#fff', 0, .68, 0, .62, .32, .62]], straw: c => [['c', '#dcb65a', 0, .45, 0, .94, .04, .94], ['h', '#dcb65a', 0, .45, 0, .52, .5, .52], ['c', c, 0, .5, 0, .54, .06, .54]],
  scarf: c => [['h', c, 0, .32, -.06, .69, .56, .58], ['s', c, 0, .22, -.16, .66, .5, .36]], wizard: c => [['c', c, 0, .43, 0, .86, .04, .86], ['k', c, .04, .78, -.04, .5, .74, .5, -.12, 0, -.1]]
};
/* folk(): coat, leg, skin, head type and trimmings make every townsperson. */
function folk(o) {
  o = { skin: '#eab58f', coat: '#4d7c8a', leg: '#4a3a44', head: 'human', ...o }; const s = o.wide || 1, sl = o.sleeve || o.coat, hand = o.hand || ({ human: o.skin, moth: '#f2e7d2', badger: '#2d2730', goose: '#f6f2ea', heron: '#c9d6dc', ferret: '#c89465', bee: '#3a2a22', mantis: '#a7c957', boar: '#8d5f4b', hog: '#d8a878', mole: '#6d5a63', straw: '#e8cf7a' }[o.head]) || o.skin;
  const P = [], leg = k => ({ n: k < 0 ? 'legL' : 'legR', p: [k * .14 * s, .34, 0], k: [['b', o.leg, 0, -.13, 0, .17, .32, .19], ['b', o.boot || shade(o.leg, .65), 0, -.28, .045, .21, .13, .32]] });
  if (!o.robe) P.push(leg(-1), leg(1));
  const b = [['w', o.coat, 0, o.robe ? .08 : .22, 0, .7 * s, o.robe ? .86 : .62, .58 * s]];
  if (o.robe) b.push(['c', shade(o.coat, .75), 0, -.31, 0, .66 * s, .06, .54 * s]); else b.push(['c', shade(o.coat, .8), 0, -.04, 0, .66 * s, .07, .54 * s]);
  if (o.belt) b.push(['c', o.belt, 0, .12, 0, .645 * s, .075, .535 * s], ['b', '#ffc845', 0, .12, .265 * s, .13, .11, .05]);
  if (o.collar) b.push(['T', o.collar, 0, .47, 0, .46, .46, .3, Math.PI / 2]); if (o.apron) b.push(['b', o.apron, 0, .15, .2 * s, .4 * s, .48, .2]);
  if (o.stripe) b.push(['c', o.stripe, 0, .08, 0, .665 * s, .09, .55 * s], ['c', o.stripe, 0, .27, 0, .6 * s, .09, .5 * s]);
  if (o.bag) b.push(['b', o.bag, .3, .02, .08, .16, .26, .34], ['b', shade(o.bag, .75), .31, .1, .08, .17, .1, .35], ['b', o.bag, 0, .24, .02, .74, .05, .5, 0, 0, .75]);
  if (o.epau) b.push(['s', o.epau, -.3 * s, .44, 0, .24, .11, .26], ['s', o.epau, .3 * s, .44, 0, .24, .11, .26]); if (o.sash) b.push(['b', o.sash, 0, .22, 0, .72, .1, .54, 0, 0, -.7]);
  if (o.buttons) for (let i = 0; i < 3; i++) b.push(['S', o.buttons, 0, .06 + i * .14, (.275 - i * .024) * s, .085, .085, .06]);
  if (o.cape) b.push(['b', o.cape, 0, .1, -.27, .66 * s, .8, .08, .12]); if (o.tail) b.push(['s', o.tail, 0, -.02, -.32, .2, .2, .46, .5]);
  P.push({ n: 'body', p: [0, .36, 0], k: b });
  for (const k of [-1, 1]) P.push({ n: k < 0 ? 'armL' : 'armR', p: [k * .27 * s, .76, 0], k: [['b', sl, k * .03, -.14, 0, .16, .34, .18], ['s', hand, k * .035, -.34, 0, .16, .16, .16], ...(k > 0 && o.tool ? o.tool : []), ...(k < 0 && o.toolL ? o.toolL : [])] });
  P.push({ n: 'head', p: [0, .82, 0], k: HEAD[o.head](o) });
  if (o.wings) for (const k of [-1, 1]) P.push({ n: k < 0 ? 'wingL' : 'wingR', p: [k * .06, .66, -.24], r: [0, 0, 0], k: [['s', o.wings, k * .42, .16, -.05, .74, .56, .05, 0, 0, k * .3], ['s', shade(o.wings, .84), k * .34, -.22, -.05, .5, .42, .05, 0, 0, -k * .35], ['S', o.eye || '#8c5b86', k * .5, .2, -.02, .2, .2, .05], ['S', '#fff', k * .5, .2, .005, .08, .08, .04]] });
  return P;
}
const pole = (c = '#8a5a34', cap = '#ffc845') => [['c', c, .12, -.3, .08, .06, 1.5, .06, .06, 0, -.08], ['b', '#c98d57', .18, .48, .12, .24, .2, .24, .06, 0, -.08], ['b', cap, .18, .48, .12, .26, .05, .26, .06, 0, -.08]];
const CASTM = {
  posy: () => folk({ coat: '#ffc23a', leg: '#23424d', boot: '#8b3a2e', skin: '#e9b48c', hair: '#3d2430', cut: 'bob', hat: 'post', hatc: '#17595a', bag: '#8b4a35', buttons: '#17595a', tool: pole() }),
  dimmet: () => folk({ head: 'moth', coat: '#f2e7d2', leg: '#b98a5e', wings: '#c9b6dc', stripe: '#3a2a22', collar: '#ffc23a', sleeve: '#f2e7d2' }),
  dimmet2: () => folk({ head: 'moth', coat: '#fff3dc', leg: '#b98a5e', wings: '#ffd98a', eye: '#ee4a2f', stripe: '#3a2a22', collar: '#ffc23a', sleeve: '#fff3dc' }),
  low: () => folk({ head: 'straw', coat: '#4c6b3c', leg: '#6b5138', boot: '#4a3524', sleeve: '#7a5b3a', belt: '#c79a3e', cape: '#39522f', collar: '#a8502f', tool: [['t', '#cfe6e6', .05, -.5, .12, .34, .42, .34], ['c', '#cfe6e6', .05, -.72, .12, .05, .22, .05]] }),
  thrum: () => folk({ head: 'badger', coat: '#7d2436', leg: '#33262f', wide: 1.25, epau: '#ffc845', belt: '#2d2026', buttons: '#ffc845', cape: '#4d1523', tail: '#8d8790', tool: [['c', '#6b4a30', .05, -.5, .1, .09, .7, .09, 1.4], ['i', '#8d93a0', .05, -.42, .52, .42]] }),
  iola: () => folk({ coat: '#5c2f5e', robe: 1, skin: '#8a5638', hair: '#c9c3cf', cut: 'bun', collar: '#fff3e8', specs: 1, sash: '#ee4a2f', tool: [['c', '#8a5a34', .05, -.4, .16, .06, .5, .06, 1.4], ['c', '#6b3f22', .05, -.36, .42, .2, .34, .2, 0, 0, Math.PI / 2]] }),
  nib: () => [...folk({ head: 'ferret', coat: '#33586e', leg: '#c89465', boot: '#5a3c33', collar: '#ee4a2f', bag: '#d9b06a', tail: '#c89465' }), ['b', '#ee4a2f', .14, .03, .06, .22, .05, .4], ['C', '#ffc845', .14, .02, .2, .1, .24, .1, 0, 0, Math.PI / 2], ['C', '#ffc845', .14, .02, -.06, .1, .24, .1, 0, 0, Math.PI / 2]],
  tarry: () => folk({ coat: '#17595a', hair: '#e8e0d8', cut: 'bald', beard: '#e8e0d8', hat: 'post', hatc: '#17595a', wide: 1.12, buttons: '#ffc845' }),
  junior: () => folk({ coat: '#17595a', hair: '#c4622d', hat: 'post', hatc: '#17595a', skin: '#f3c9a8', bag: '#8b4a35' }),
  clerk: () => folk({ coat: '#6d4a7a', robe: 1, hair: '#8c8791', cut: 'bald', specs: 1, collar: '#fff3e8' }),
  sorrel: () => folk({ head: 'bee', old: 1, coat: '#f4c13d', robe: 1, stripe: '#3a2a22', collar: '#fff4e0', wings: '#dff3f3', eye: '#dff3f3', tool: [['c', '#6b4a30', .05, -.2, .1, .05, .9, .05]] }),
  bee: () => folk({ head: 'bee', coat: '#f4c13d', leg: '#3a2a22', stripe: '#3a2a22', wings: '#dff3f3', eye: '#dff3f3' }),
  badger: () => folk({ head: 'badger', coat: '#51606e', leg: '#33262f', belt: '#2d2026', tail: '#8d8790', tool: [['c', '#6b4a30', .05, -.1, .1, .05, 1.3, .05], ['K', '#c3ccd4', .05, .62, .1, .16, .3, .08]] }),
  wick: () => folk({ coat: '#c25a6b', hair: '#6b3f22', cut: 'bun', apron: '#fff3e8', skin: '#f0c3a0' }), tilly: () => folk({ coat: '#7fae5a', hair: '#e0913a', cut: 'bob', skin: '#f3c9a8' }),
  mole: () => folk({ head: 'mole', coat: '#a5552e', leg: '#4a3a34', apron: '#d9b06a' }), mole2: () => folk({ head: 'mole', coat: '#417a78', leg: '#4a3a34' }),
  brack: () => folk({ head: 'goose', hat: 1, coat: '#8c2f4e', cape: '#2a2230', leg: '#ef8b2c', boot: '#ef8b2c', collar: '#fff3e8', sleeve: '#f6f2ea', wide: 1.1, tool: [['c', '#2a2230', .05, -.4, .12, .045, .8, .045, .2], ['S', '#ffc845', .05, 0, .2, .12]] }),
  hand: () => folk({ coat: '#2a2834', leg: '#2a2834', hair: '#2a2834', hat: 'scarf', hatc: '#2a2834', skin: '#d9a27c', blush: 0 }),
  mayor: () => folk({ coat: '#3f6d8c', hair: '#f3efe6', cut: 'bald', beard: '#f3efe6', hat: 'top', hatc: '#26304a', sash: '#ffc845', wide: 1.1 }), sailor: () => folk({ coat: '#e9e4d8', leg: '#2f4a68', stripe: '#2f6c8c', hat: 'cap', hatc: '#2f4a68', hair: '#7a4a2a' }),
  crane: () => folk({ head: 'heron', hat: 1, coat: '#26304a', leg: '#e9b03a', boot: '#b8862a', epau: '#ffc845', buttons: '#ffc845', collar: '#fff3e8', tool: [['b', '#dfe7ea', .05, -.4, .5, .05, .1, .9], ['T', '#ffc845', .05, -.37, .1, .22]] }),
  haggle: () => folk({ coat: '#7b4b8c', robe: 1, skin: '#9cc48a', hair: '#e4ded6', cut: 'bun', apron: '#e9d9b8', collar: '#ffc845', wide: 1.2 }), goose: () => folk({ head: 'goose', coat: '#f6f2ea', leg: '#ef8b2c', boot: '#ef8b2c', sleeve: '#f6f2ea', collar: '#3f6d8c' }),
  master: () => folk({ head: 'heron', coat: '#8a3b32', robe: 1, belt: '#2a2230', collar: '#f1ece4' }), snips: () => folk({ coat: '#5a8a4a', hat: 'straw', hatc: '#ee4a2f', hair: '#a0673c', apron: '#4a3a2c', skin: '#f0b68e', wide: 1.08 }),
  wickman: () => folk({ head: 'moth', fur: '#d8cfe4', coat: '#5b5077', wings: '#a99cc6', stripe: '#ffc845', robe: 1 }), mothA: () => folk({ head: 'moth', fur: '#efd9e3', coat: '#c77d9b', wings: '#f3c6d8', robe: 1 }), mothB: () => folk({ head: 'moth', fur: '#dfe9ef', coat: '#5c8fa8', wings: '#bfe0ea', robe: 1 }),
  king: () => folk({ head: 'moth', crown: 1, fur: '#fbeed6', coat: '#b8434f', robe: 1, wings: '#ffd98a', cape: '#7a2736', wide: 1.15 }), queen: () => folk({ head: 'moth', crown: 1, fur: '#fbeed6', coat: '#3f8a86', robe: 1, wings: '#ffe7b0' }),
  vesper: () => folk({ head: 'mantis', coat: '#8c3f73', robe: 1, collar: '#ffd9e6', sleeve: '#a7c957', wings: '#c7e08a', tool: [['k', '#7fa63a', .06, -.5, .2, .12, .6, .1, 1.9]], toolL: [['k', '#7fa63a', -.06, -.5, .2, .12, .6, .1, 1.9]] }),
  steward: () => folk({ head: 'badger', coat: '#2f3a48', leg: '#2f3a48', collar: '#fff3e8', apron: '#e9e4d8', tail: '#8d8790' }), bristle: () => folk({ head: 'boar', coat: '#7d8a99', leg: '#5b4038', wide: 1.3, belt: '#4a2d24', epau: '#5d6a79', cape: '#ee4a2f', tool: [['c', '#6b4a30', .05, 0, .1, .07, 1.8, .07], ['K', '#dfe7ea', .05, 1.05, .1, .2, .5, .1]] }),
  smith: () => folk({ coat: '#8a4b30', hair: '#33262f', beard: '#33262f', apron: '#5b4038', wide: 1.2, skin: '#c98d66' }), gambler: () => folk({ coat: '#ad3f3a', hat: 'top', hatc: '#2a2230', hair: '#d9c9b8', beard: '#d9c9b8', skin: '#f0b68e' }),
  toll: () => folk({ coat: '#20262e', robe: 1, skin: '#cfd6d2', hair: '#e7e2da', cut: 'bald', specs: 1, collar: '#ee4a2f', blush: 0, wide: 1.15, tool: [['K', '#fff', .05, -.2, .12, .12, .7, .04], ['c', '#2a1b22', .05, -.58, .12, .03, .2, .03]] }),
  ghost: o => [['s', o.c || '#dfeef0', 0, .72, 0, .62, .66, .58], ['d', o.c || '#dfeef0', 0, .42, 0, .72, .56, .64], ...eyes(.27, .74, .13, 1.2), ['S', '#241820', 0, .58, .28, .14, .1, .05], ['b', '#33262f', 0, .94, 0, .8, .05, .5], ['b', '#33262f', 0, 1.02, 0, .44, .16, .36]]
};
{ // assorted townspeople
  const skins = ['#f3c9a8', '#e0a27a', '#8a5638', '#c98d66', '#6d4330', '#f0b68e'], hairs = ['#3d2430', '#a0673c', '#d9a441', '#2a2230', '#c9c3cf', '#7a3b2a'], coats = ['#c25a6b', '#4d8a7a', '#c98a3a', '#5a6fa0', '#8a5a8c', '#7a9a4a', '#b8553a', '#3f7d95'], cuts = ['short', 'bob', 'bun', 'long', 'bald'];
  for (let i = 0; i < 12; i++) CASTM['folk' + i] = () => folk({ skin: skins[i % 6], hair: hairs[(i * 5 + 1) % 6], cut: cuts[i % 5], coat: coats[(i * 3) % 8], robe: i % 3 === 0 ? 1 : 0, apron: i % 4 === 1 ? '#fff3e8' : 0, hat: i % 5 === 3 ? 'cap' : 0, collar: i % 2 ? '#fff3e8' : 0 });
}
Object.assign(MODELS, CASTM);
/* who a speaker's face belongs to */
const FACE = { Posy: 'posy', Dimmet: 'dimmet', Low: 'low', 'Baroness Thrum': 'thrum', 'Iola Fenn': 'iola', Nib: 'nib', 'Postmaster Tarry': 'tarry', Junior: 'junior', 'Council clerk': 'clerk', 'Grandmother Sorrel': 'sorrel', 'Mrs Wick': 'wick', Tilly: 'tilly', 'Forewoman Dell': 'mole', Pip: 'mole2', Cinder: 'mole', 'Ludlow Brack': 'brack', Stagehand: 'hand', Mayor: 'mayor', 'Captain Crane': 'crane', 'Mother Haggle': 'haggle', 'Sergeant Goose': 'goose', 'Duelling master': 'master', 'Gardener Snips': 'snips', 'Lamp maker': 'wickman', 'King Tallow': 'king', 'Queen Tallow': 'queen', 'Duchess Vesper': 'vesper', Steward: 'steward', 'Colonel Bristle': 'bristle', 'The Tollmaster': 'toll', Gambler: 'gambler', Ghost: 'ghost', Shopkeeper: 'smith', Guard: 'badger', Bee: 'bee', Moth: 'mothA', 'Bramwell Tock': 'tock', 'Marla Flint': 'marla', Pom: 'pom', 'Sir Prickle': 'prickle', 'Wren Hollow': 'wren', 'Captain Saltash': 'saltash', Fizz: 'fizz', 'Juniper Moss': 'juniper', Rook: 'rook', Tumble: 'tumble' };
