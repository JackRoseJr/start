/* Pew!-Pew! 4K - geometry kit: chamfered, machined-looking parts that are merged into a few meshes.
   Each vertex carries its own material (colour, metal, roughness, edge wear, glow), so a whole robot draws in a handful of calls. */
import * as THREE from 'three';
export const PI = Math.PI, TAU = PI * 2;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* normals that stay smooth on curves and hard on corners */
export function crease(g, deg = 32) {
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position.array, n = p.length / 9, fn = new Float32Array(n * 3), map = new Map(), out = new Float32Array(p.length), c = Math.cos(deg * PI / 180);
  const a = V(), b = V(), d = V();
  for (let i = 0; i < n; i++) { const k = i * 9; a.set(p[k + 3] - p[k], p[k + 4] - p[k + 1], p[k + 5] - p[k + 2]); b.set(p[k + 6] - p[k], p[k + 7] - p[k + 1], p[k + 8] - p[k + 2]); d.crossVectors(a, b); const l = d.length() || 1; fn[i * 3] = d.x / l; fn[i * 3 + 1] = d.y / l; fn[i * 3 + 2] = d.z / l;
    for (let v = 0; v < 3; v++) { const q = k + v * 3, key = Math.round(p[q] * 5e3) + ',' + Math.round(p[q + 1] * 5e3) + ',' + Math.round(p[q + 2] * 5e3); (map.get(key) || map.set(key, []).get(key)).push(i, l); } }
  for (let i = 0; i < n; i++) for (let v = 0; v < 3; v++) { const q = i * 9 + v * 3, L = map.get(Math.round(p[q] * 5e3) + ',' + Math.round(p[q + 1] * 5e3) + ',' + Math.round(p[q + 2] * 5e3)); let x = 0, y = 0, z = 0; const fx = fn[i * 3], fy = fn[i * 3 + 1], fz = fn[i * 3 + 2];
    for (let j = 0; j < L.length; j += 2) { const f = L[j] * 3; if (fn[f] * fx + fn[f + 1] * fy + fn[f + 2] * fz >= c) { x += fn[f] * L[j + 1]; y += fn[f + 1] * L[j + 1]; z += fn[f + 2] * L[j + 1]; } } const l = Math.hypot(x, y, z) || 1; out[q] = x / l; out[q + 1] = y / l; out[q + 2] = z / l; }
  g.setAttribute('normal', new THREE.BufferAttribute(out, 3)); return g;
}
/* rounded box */
export function rbox(w, h, d, r = 0.05, s = 3) {
  if (Detail.k < 1 && r <= 0.013) { const g = new THREE.BoxGeometry(w, h, d); g.setAttribute('wear', new THREE.BufferAttribute(new Float32Array(24).fill(0.3), 1)); return g; } s = Math.max(1, Math.round(s * Detail.k));
  r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4); const g = new THREE.BoxGeometry(1, 1, 1, s * 2 + 1, s * 2 + 1, s * 2 + 1), p = g.attributes.position, n = g.attributes.normal, wear = new Float32Array(p.count), N = s * 2 + 1;
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r, v = V(), q = V();
  const rem = (t, half) => { const k = Math.round((t + 0.5) * N); return k <= s ? [-half, -1 + k / s] : [half, (k - s - 1) / s]; };
  for (let i = 0; i < p.count; i++) { const X = rem(p.getX(i), hx), Y = rem(p.getY(i), hy), Z = rem(p.getZ(i), hz); v.set(X[1], Y[1], Z[1]);
    q.set(Math.tan(v.x * PI / 4), Math.tan(v.y * PI / 4), Math.tan(v.z * PI / 4)).normalize(); p.setXYZ(i, X[0] + q.x * r, Y[0] + q.y * r, Z[0] + q.z * r); n.setXYZ(i, q.x, q.y, q.z); const m = Math.max(Math.abs(q.x), Math.abs(q.y), Math.abs(q.z)); wear[i] = Math.min(1, (1 - m) * 3.4); }
  g.setAttribute('wear', new THREE.BufferAttribute(wear, 1)); return g;
}
/* races show many things at once: fewer facets on everything built while k is below 1 */
export const Detail = { k: 1 }; const SG = (n, m = 6) => n <= 8 ? n : Math.max(m, Math.round(n * Detail.k));
/* lathe around +y from [[radius, y, hard?], ...]; short segments count as chamfers */
export function lathe(pts, seg = 32, arc = TAU, start = 0) {
  seg = SG(seg);
  const pos = [], nor = [], wear = [], idx = [], n = pts.length; const sn = []; for (let i = 0; i < n - 1; i++) { const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dy) || 1; sn.push([dy / l, -dx / l, l]); }
  const cosA = Math.cos(40 * PI / 180);
  for (let i = 0; i < n - 1; i++) { let a = sn[i], b = sn[i]; const pr = sn[i - 1], nx = sn[i + 1]; if (pr && pr[0] * a[0] + pr[1] * a[1] > cosA) { const x = pr[0] + a[0], y = pr[1] + a[1], l = Math.hypot(x, y); a = [x / l, y / l]; } if (nx && nx[0] * b[0] + nx[1] * b[1] > cosA) { const x = nx[0] + sn[i][0], y = nx[1] + sn[i][1], l = Math.hypot(x, y); b = [x / l, y / l]; }
    const w = sn[i][2] < 0.075 ? 1 : 0, base = pos.length / 3; for (let j = 0; j <= seg; j++) { const t = start + j / seg * arc, c = Math.cos(t), s = Math.sin(t); pos.push(pts[i][0] * c, pts[i][1], pts[i][0] * s, pts[i + 1][0] * c, pts[i + 1][1], pts[i + 1][0] * s); nor.push(a[0] * c, a[1], a[0] * s, b[0] * c, b[1], b[0] * s); wear.push(w, w); if (j < seg) { const q = base + j * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('wear', new THREE.Float32BufferAttribute(wear, 1)); g.setIndex(idx); return g;
}
/* solid cylinder with chamfered ends, along y */
export function cyl(r0, r1, h, seg = 28, ch = 0.02) { const c = Math.min(ch, h * 0.4, Math.max(r0, r1) * 0.6), a = -h / 2, b = h / 2; return lathe([[0.0001, a], [Math.max(0.0001, r0 - c), a], [r0, a + c], [r1, b - c], [Math.max(0.0001, r1 - c), b], [0.0001, b]], seg); }
/* hollow tube along y */
export function pipe(ro, ri, h, seg = 28, ch = 0.015) { const a = -h / 2, b = h / 2; return lathe([[ri, a + 0.001], [ri + ch, a], [ro - ch, a], [ro, a + ch], [ro, b - ch], [ro - ch, b], [ri + ch, b], [ri, b - ch], [ri, a + 0.001]], seg); }
export function ball(r, seg = 40, t0 = 0, t1 = PI, p0 = 0, p1 = TAU) { seg = SG(seg, 8); return new THREE.SphereGeometry(r, seg, Math.max(5, Math.round(seg * 0.6)), p0, p1, t0, t1 - t0); }
export function torus(r, t, seg = 40, arc = TAU, ts = 12) { const g = new THREE.TorusGeometry(r, t, SG(ts, 5), SG(seg, 8), arc); g.rotateX(PI / 2); return g; }
export function capsule(r, len, seg = 28) { return new THREE.CapsuleGeometry(r, len, 12, seg); }
/* extrude [x,y] outline along z, centred, with a rounded bevel */
export function ext(pts, depth, bevel = 0.06, o = {}) {
  const sh = pts instanceof THREE.Shape ? pts : new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); const g0 = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, depth - bevel * 2), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel * (o.keep ? 0 : 1), bevelSegments: Math.max(1, Math.round((o.seg || 4) * Detail.k)), curveSegments: SG(o.curve || 10, 4) });
  g0.translate(0, 0, -Math.max(0.001, depth - bevel * 2) / 2); const g = crease(g0, o.crease || 32), n = g.attributes.normal, w = new Float32Array(n.count); for (let i = 0; i < n.count; i++) { const z = Math.abs(n.getZ(i)); w[i] = z > 0.12 && z < 0.97 ? 1 - Math.abs(z - 0.6) : 0; } g.setAttribute('wear', new THREE.BufferAttribute(w, 1)); return g;
}
export function rrShape(w, h, r) { const s = new THREE.Shape(), x = w / 2, y = h / 2; r = Math.min(r, x, y); s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); return s; }
/* rounded-rectangle frame with an open middle: w x h outside, bar t wide, d deep, bevel b; outline in x,y */
export function frame(w, h, r, t, d, b) {
  const S = SG(9, 4), pf = [[0, -d / 2], [0, d / 2 - b], [b * 0.3, d / 2 - b * 0.3], [b, d / 2], [t - b, d / 2], [t - b * 0.3, d / 2 - b * 0.3], [t, d / 2 - b], [t, -d / 2]], N = (S + 1) * 4, P = [], W = [], g = new THREE.BufferGeometry();
  const at = (i, k) => { const c = Math.floor(k / (S + 1)) % 4, a = (c + (k % (S + 1)) / S) * PI / 2, sx = c === 0 || c === 3 ? 1 : -1, sy = c < 2 ? 1 : -1, rr = Math.max(0.012, r - i), X = w / 2 - i - rr, Y = h / 2 - i - rr; return [sx * X + Math.cos(a) * rr, sy * Y + Math.sin(a) * rr]; };
  for (let j = 0; j < pf.length - 1; j++) for (let k = 0; k < N; k++) { const n = (k + 1) % N, a = [...at(pf[j][0], k), pf[j][1]], c = [...at(pf[j][0], n), pf[j][1]], e = [...at(pf[j + 1][0], k), pf[j + 1][1]], f = [...at(pf[j + 1][0], n), pf[j + 1][1]], q = j === 1 || j === 2 || j === 4 || j === 5 ? 0.9 : 0; P.push(...a, ...c, ...e, ...c, ...f, ...e); W.push(q, q, q, q, q, q); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); crease(g, 50); g.setAttribute('wear', new THREE.Float32BufferAttribute(W, 1)); return g;
}
export function tube(pts, r, seg = 20, rs = 8) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), SG(seg, 5), r, SG(rs, 5), false); }
export const ngon = (n, r, rot = 0) => Array.from({ length: n }, (_, i) => [Math.cos(rot + i / n * TAU) * r, Math.sin(rot + i / n * TAU) * r]);
export const star = (n, a, b, rot = PI / 2) => Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? b : a, t = rot + i / (n * 2) * TAU; return [Math.cos(t) * r, Math.sin(t) * r]; });

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
export function xf(o) { if (!o) return null; if (o.isMatrix4) return o; const s = o.s === undefined ? [1, 1, 1] : Array.isArray(o.s) ? o.s : [o.s, o.s, o.s]; return new THREE.Matrix4().compose(V(...(o.p || [0, 0, 0])), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r || [0, 0, 0]), o.o || 'XYZ')), V(...s)); }
export const lin = h => { _c.set(h); return [_c.r, _c.g, _c.b]; };

/* collects parts; m = { c: hex, t: paint slot, me, ro, em, w (edge wear multiplier) } */
export class Kit {
  constructor() { this.P = []; this.N = []; this.C = []; this.M = []; this.I = []; this.n = 0; this.stack = [new THREE.Matrix4()]; }
  push(o) { this.stack.push(this.stack[this.stack.length - 1].clone().multiply(xf(o))); return this; }
  pop() { this.stack.pop(); return this; }
  add(g, m, o) {
    const M = this.stack[this.stack.length - 1].clone(); if (o) M.multiply(xf(o)); const nm = new THREE.Matrix3().getNormalMatrix(M), flip = M.determinant() < 0, p = g.attributes.position, n = g.attributes.normal, w = g.attributes.wear, v = V(), c = m.c ? (Array.isArray(m.c) ? m.c : lin(m.c)) : [0.5, 0.5, 0.5], wk = m.w === undefined ? 1 : m.w;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (m.loc) { c[0] = v.x; c[1] = v.y; c[2] = v.z; } v.applyMatrix4(M); this.P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); this.N.push(v.x, v.y, v.z); this.C.push(c[0], c[1], c[2], m.t || 0); this.M.push(m.me === undefined ? 1 : m.me, m.ro === undefined ? 0.35 : m.ro, (w ? w.getX(i) : 0) * wk, m.em || 0); }
    const id = g.index, cnt = id ? id.count : p.count; for (let i = 0; i < cnt; i += 3) { const a = id ? id.getX(i) : i, b = id ? id.getX(i + 1) : i + 1, d = id ? id.getX(i + 2) : i + 2; if (flip) this.I.push(this.n + a, this.n + d, this.n + b); else this.I.push(this.n + a, this.n + b, this.n + d); }
    this.n += p.count; return this;
  }
  /* add mirrored left and right */
  both(g, m, o) { this.add(g, m, o); this.stack.push(this.stack[this.stack.length - 1].clone().multiply(new THREE.Matrix4().makeScale(1, 1, -1))); this.add(g, m, o); this.stack.pop(); return this; }
  build() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(this.C, 4)); g.setAttribute('aM', new THREE.Float32BufferAttribute(this.M, 4)); g.setIndex(this.n > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1)); g.computeBoundingSphere(); this.P = this.N = this.C = this.M = this.I = null; return g; }
}
