/* Pew!-Pew! 4K racing - the shape of a course. A closed line through a few points, with a width, a slope to the side and two edges.
   Everything that drives, flies or rolls finds its place on this line, so bridges and tunnels can cross over each other. No graphics here. */
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export const wrapA = a => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; };
export const rngOf = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const smooth = t => t * t * (3 - 2 * t);
/* centripetal Catmull-Rom between b and c */
function cr(a, b, c, d, t) {
  const D = (p, q) => Math.max(1e-3, Math.pow((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2, 0.25)), t0 = 0, t1 = t0 + D(a, b), t2 = t1 + D(b, c), t3 = t2 + D(c, d), u = t1 + (t2 - t1) * t, L = (p, q, x, y) => (y - x) < 1e-6 ? p : [0, 1].map(i => p[i] * (y - u) / (y - x) + q[i] * (u - x) / (y - x));
  const A1 = L(a, b, t0, t1), A2 = L(b, c, t1, t2), A3 = L(c, d, t2, t3), B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3); return L(B1, B2, t1, t2);
}
export class Track {
  constructor(def) {
    this.def = def; const P = def.pts, n = P.length, raw = [], step = 24, O = P.map(p => p[3] || {});
    const val = (k, d) => { let last = d; for (const o of O) if (o[k] !== undefined) last = o[k]; return O.map(o => (last = o[k] !== undefined ? o[k] : last)); };
    const HW = O.map(o => o.w || def.w || 6), VL = O.map(o => o.v ? o.v[0] : def.v ? def.v[0] : 3), VR = O.map(o => o.v ? o.v[1] : def.v ? def.v[1] : 3), BK = O.map(o => o.bank);
    for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n], y = q => q[2] || 0; const m1 = (y(c) - y(a)) / 2, m2 = (y(d) - y(b)) / 2; for (let k = 0; k < step; k++) { const t = k / step, q = cr(a, b, c, d, t), t2 = t * t, t3 = t2 * t, st = smooth(t), j = (i + 1) % n; const lin = def.liney ? 1 : 0, h = (2 * t3 - 3 * t2 + 1) * y(b) + (t3 - 2 * t2 + t) * m1 * 0.8 + (-2 * t3 + 3 * t2) * y(c) + (t3 - t2) * m2 * 0.8; raw.push([q[0], h, q[1], lerp(HW[i], HW[j], st), lerp(VL[i], VL[j], st), lerp(VR[i], VR[j], st), i, BK[i] === undefined ? NaN : BK[i]]); } }
    /* even steps of about one metre */
    let L = 0; const acc = [0]; for (let i = 1; i <= raw.length; i++) { const a = raw[i - 1], b = raw[i % raw.length]; L += Math.hypot(b[0] - a[0], b[2] - a[2]); acc.push(L); } const N = this.n = Math.round(L); this.len = L; this.ds = L / N;
    const F = () => new Float32Array(N); Object.assign(this, { x: F(), y: F(), z: F(), tx: F(), tz: F(), ty: F(), rx: F(), rz: F(), hw: F(), vl: F(), vr: F(), k: F(), slope: F(), seg: new Uint8Array(N), line: F(), ang: F() });
    let j = 0; for (let i = 0; i < N; i++) { const s = i * this.ds; while (acc[j + 1] < s) j++; const a = raw[j], b = raw[(j + 1) % raw.length], t = (s - acc[j]) / Math.max(1e-6, acc[j + 1] - acc[j]); this.x[i] = lerp(a[0], b[0], t); this.y[i] = lerp(a[1], b[1], t); this.z[i] = lerp(a[2], b[2], t); this.hw[i] = lerp(a[3], b[3], t); this.vl[i] = lerp(a[4], b[4], t); this.vr[i] = lerp(a[5], b[5], t); this.seg[i] = a[6]; }
    this.blur(this.y, 5);
    for (let i = 0; i < N; i++) { const a = (i + N - 1) % N, b = (i + 1) % N, dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a], l = Math.hypot(dx, dz); this.tx[i] = dx / l; this.tz[i] = dz / l; this.ty[i] = (this.y[b] - this.y[a]) / l; this.rx[i] = -dz / l; this.rz[i] = dx / l; this.ang[i] = Math.atan2(dz, dx); }
    for (let i = 0; i < N; i++) this.k[i] = wrapA(this.ang[(i + 2) % N] - this.ang[(i + N - 2) % N]) / (4 * this.ds); this.blur(this.k, 4);
    const bk = def.bank === undefined ? 0.8 : def.bank; for (let i = 0; i < N; i++) { const b = BK[this.seg[i]]; this.slope[i] = b === undefined ? clamp(-this.k[i] * bk * 2.4, -0.30, 0.30) : b; } this.blur(this.slope, 10); this.blur(this.slope, 10);
    /* edges and surface of each stretch, from the point it starts at */
    const E = O.map(o => o.e || def.e || ['wall', 'wall']); this.edge = [new Array(N), new Array(N)]; this.surf = new Array(N); this.tun = new Uint8Array(N); this.bridge = new Uint8Array(N); this.gap = new Uint8Array(N);
    for (let i = 0; i < N; i++) { const g = this.seg[i], o = O[g]; this.edge[0][i] = E[g][0]; this.edge[1][i] = E[g][1]; this.surf[i] = o.surf || 'road'; this.tun[i] = o.tun ? 1 : 0; this.bridge[i] = o.bridge ? 1 : 0; }
    this.ramps = (def.ramps || []).map(r => Object.assign({ d: 0, w: 0, len: 7, h: 1.6 }, r, { s: this.at(r.s) })); this.gaps = (def.gaps || []).map(g => ({ s: this.at(g.s), len: g.len })); for (const g of this.gaps) for (let q = 0; q < g.len; q++) this.gap[Math.floor(this.mod(g.s + q) / this.ds) % N] = 1;
    this.pads = (def.pads || []).map(p => Object.assign({ d: 0, w: 2.2, len: 3.4 }, p, { s: this.at(p.s) })); this.boxes = (def.boxes || []).map(p => Object.assign({ n: 5 }, p, { s: this.at(p.s) })); this.haz = (def.haz || []).map(p => Object.assign({ d: 0 }, p, { s: this.at(p.s) }));
    this.belts = (def.belts || []).map(p => Object.assign({ d: 0, w: 3, len: 20, v: 6 }, p, { s: this.at(p.s) })); this.raceLine();
  }
  /* a place on the course: metres when above 1, a share of the lap when not; or [point, metres after it] */
  at(s) { if (Array.isArray(s)) { let i = 0; while (this.seg[i] !== s[0]) i++; return this.mod(i * this.ds + (s[1] || 0)); } return Math.abs(s) <= 1 ? this.mod(s * this.len) : this.mod(s); }
  mod(s) { s %= this.len; return s < 0 ? s + this.len : s; }
  idx(s) { return Math.floor(this.mod(s) / this.ds) % this.n; }
  blur(a, r) { const n = a.length, b = Float32Array.from(a); for (let i = 0; i < n; i++) { let t = 0; for (let q = -r; q <= r; q++) t += b[(i + q + n) % n]; a[i] = t / (2 * r + 1); } }
  /* the quick way round: pull the line tight inside the road */
  raceLine() { const st = 4, n = Math.floor(this.n / st), o = new Float32Array(n), I = i => (i * st) % this.n, m = i => { const j = I(i); let q = this.hw[j] - 1.5; return Math.max(0.5, q); }; for (let it = 0; it < 500; it++) for (let i = 0; i < n; i++) { const a = I((i + n - 1) % n), b = I(i), c = I((i + 1) % n), oa = o[(i + n - 1) % n], oc = o[(i + 1) % n]; const mx = (this.x[a] + this.rx[a] * oa + this.x[c] + this.rx[c] * oc) / 2, mz = (this.z[a] + this.rz[a] * oa + this.z[c] + this.rz[c] * oc) / 2; const t = (mx - this.x[b]) * this.rx[b] + (mz - this.z[b]) * this.rz[b]; o[i] = clamp(o[i] + (t - o[i]) * 0.9, -m(i), m(i)); } for (let i = 0; i < this.n; i++) { const f = i / st, a = Math.floor(f) % n, b = (a + 1) % n; this.line[i] = lerp(o[a], o[b], f - Math.floor(f)); } this.blur(this.line, 6);
    /* how hard the line turns */ this.lk = new Float32Array(this.n); const X = i => this.x[i] + this.rx[i] * this.line[i], Z = i => this.z[i] + this.rz[i] * this.line[i], N = this.n; for (let i = 0; i < N; i++) { const a = (i + N - 6) % N, c = (i + 6) % N; const a1 = Math.atan2(Z(i) - Z(a), X(i) - X(a)), a2 = Math.atan2(Z(c) - Z(i), X(c) - X(i)); this.lk[i] = wrapA(a2 - a1) / (6 * this.ds); } this.blur(this.lk, 3); }
  /* nearest place on the line, looking only near the last one. o gets i, f, s, d */
  find(x, z, o, wide = 14) { const N = this.n; let bi = o.i || 0, bd = 1e9; for (let q = -wide; q <= wide; q++) { const i = (o.i + q + N * 2) % N, dx = x - this.x[i], dz = z - this.z[i], d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = i; } } const dx = x - this.x[bi], dz = z - this.z[bi], al = dx * this.tx[bi] + dz * this.tz[bi]; o.d = dx * this.rx[bi] + dz * this.rz[bi]; o.s = this.mod(bi * this.ds + al); o.i = bi; o.al = al; return o; }
  findAll(x, z, o) { let bd = 1e9; for (let i = 0; i < this.n; i++) { const d = (x - this.x[i]) ** 2 + (z - this.z[i]) ** 2; if (d < bd) { bd = d; o.i = i; } } return this.find(x, z, o, 3); }
  /* height of the ground at s, d; -1000 over a gap */
  ground(s, d) { const f = this.mod(s) / this.ds, a = Math.floor(f) % this.n, b = (a + 1) % this.n, t = f - Math.floor(f); if (this.gap[a]) return -1000; const hw = this.hw[a], e = clamp(d, -hw - 1, hw + 1); let y = lerp(this.y[a], this.y[b], t) + e * lerp(this.slope[a], this.slope[b], t); for (const r of this.ramps) { let q = this.mod(s - r.s); if (q < r.len && (!r.w || Math.abs(d - r.d) < r.w / 2)) y += r.h * smooth(q / r.len) * (0.35 + 0.65 * q / r.len); } return y; }
  pos(s, d, o = {}) { const f = this.mod(s) / this.ds, a = Math.floor(f) % this.n, b = (a + 1) % this.n, t = f - Math.floor(f); o.x = lerp(this.x[a], this.x[b], t) + this.rx[a] * d; o.z = lerp(this.z[a], this.z[b], t) + this.rz[a] * d; const g = this.ground(s, d); o.y = g < -500 ? lerp(this.y[a], this.y[b], t) + d * this.slope[a] : g; o.a = this.ang[a]; o.i = a; return o; }
  lim(i, side) { return this.hw[i] + (side < 0 ? this.vl[i] : this.vr[i]); }
}
