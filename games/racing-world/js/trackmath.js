// Track geometry in (s, d) space. s = metres along the yellow line, d = metres toward the outside wall.
// World: y up. Heading h points along (sin h, cos h) in (x, z). Left turns increase h.
const PI = Math.PI;
export class TrackPath {
  constructor(def) {
    this.def = def; this.W = def.width; this.A = def.apron; this.I = def.inner;
    if (def.corners) this.general(def); else this.symmetric(def);
    const N = this.N; // light smoothing of curvature and bank
    for (let pass = 0; pass < 6; pass++) for (const Q of [this.K, this.B]) { const c0 = Q.slice(); for (let i = 0; i < N; i++) Q[i] = (c0[(i + N - 1) % N] + 2 * c0[i] + c0[(i + 1) % N]) / 4; }
    const Q = def.apron, L = this.L, sm = def.cls === 'short' || def.id === 'bowl'; if (sm) { const f = Math.min(1, L / 900); this.pit = { a: -72 * f, b: 78 * f, lane: -(Q + 8.4), stall: -(Q + 11.9), wall: -(Q + 5.2), gap: 7.1 * f, ramp: 42 * f, app: 66, v: 16 }; }
    else { const m = def.id === 'mesa', f = def.corners ? Math.min(1, L / 2300) : 1, cp = def.corners && L < 2700; this.pit = { a: m || cp ? -175 * f : -215, b: m || cp ? 165 * f : 185, lane: -(Q + 24.5), stall: -(Q + 28.6), wall: -(Q + 20.4), gap: m || cp ? 14 * f : 15, ramp: 110 * f, app: 260 * f, v: 25 }; }
  }
  general(def) { // any closed circuit of left-hand corners. Straight lengths are nudged (least squares) so the lap closes.
    const deg = PI / 180, bs = def.straightBank * deg, st = .5, n = def.corners.length, L0 = def.straights; const cor = def.corners.map(c => { const k = 1 / c.r, a = c.a * deg, T = Math.min(c.ramp ?? def.ramp, a / k * .46); return { k, T, arc: a / k - T, b: c.b * deg }; });
    const walk = (Ls, rec) => { let x = 0, z = 0, h = -PI; const put = (len, k0, k1, top, kt) => { const m = Math.max(1, Math.round(len / st)), ds = len / m; for (let i = 0; i < m; i++) { const kk = k0 + (k1 - k0) * (i + .5) / m; let f = kt ? kk / kt : 0; f = f * f * (3 - 2 * f); if (rec) rec.push([x, z, h, kk, bs + (top - bs) * f, ds]); h += kk * ds / 2; x += Math.sin(h) * ds; z += Math.cos(h) * ds; h += kk * ds / 2; } }; const dirs = []; dirs.push(h); if (Ls[0]) put(Ls[0] / 2, 0, 0, bs, 0); cor.forEach((c, i) => { put(c.T, 0, c.k, c.b, c.k); put(c.arc, c.k, c.k, c.b, c.k); put(c.T, c.k, 0, c.b, c.k); if (i < n - 1) { dirs.push(h); if (Ls[i + 1]) put(Ls[i + 1], 0, 0, bs, 0); } }); if (Ls[0]) put(Ls[0] / 2, 0, 0, bs, 0); return [x, z, dirs]; };
    const [ex, ez, dirs] = walk(L0.map(() => 0)); let a = 0, b = 0, c = 0; const S = dirs.map(Math.sin), K = dirs.map(Math.cos), w = L0.map(l => l * l + 100); let r0 = ex, r1 = ez; for (let i = 0; i < n; i++) { r0 += S[i] * L0[i]; r1 += K[i] * L0[i]; a += w[i] * S[i] * S[i]; b += w[i] * S[i] * K[i]; c += w[i] * K[i] * K[i]; } const det = a * c - b * b || 1e-9, l0 = -(c * r0 - b * r1) / det, l1 = -(a * r1 - b * r0) / det, Ls = Math.abs(det) < 1e-3 * a * c + 1e-6 ? L0.map((l, i) => l - (S[i] * r0 + K[i] * r1) / n) : L0.map((l, i) => l + w[i] * (S[i] * l0 + K[i] * l1)); this.straights = Ls; if (Ls.some(l => l < 8)) throw new Error(def.id + ' straights ' + Ls.map(l => l.toFixed(0)));
    const P = []; const [gx, gz] = walk(Ls, P); this.gap = Math.hypot(gx, gz); let tot = 0; const cum = P.map(p => { const c0 = tot; tot += p[5]; return c0; }); this.L = tot; const N = this.N = Math.round(tot / 2), sp = this.sp = tot / N; for (const q of ['X', 'Z', 'H', 'K', 'B']) this[q] = new Float64Array(N); let j = 0, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < N; i++) { const s = i * sp; while (j < P.length - 1 && cum[j + 1] <= s) j++; const p = P[j], e = s - cum[j], hh = p[2] + p[3] * e / 2, u = s / tot; this.X[i] = p[0] + Math.sin(hh) * e - gx * u; this.Z[i] = p[1] + Math.cos(hh) * e - gz * u; this.H[i] = p[2] + p[3] * e; this.K[i] = p[3]; this.B[i] = p[4]; x0 = Math.min(x0, this.X[i]); x1 = Math.max(x1, this.X[i]); z0 = Math.min(z0, this.Z[i]); z1 = Math.max(z1, this.Z[i]); } for (let i = 0; i < N; i++) { this.X[i] -= (x0 + x1) / 2; this.Z[i] -= (z0 + z1) / 2; }
    this.kMax = Math.max(...cor.map(c => c.k)); this.bMax = Math.max(...cor.map(c => c.b)); this.cx = 0; }
  symmetric(def) { // the original four: mirrored front to back
    const deg = PI / 180, k = 1 / def.turnR, D = def.dog, kd = D ? 1 / D.r : 0;
    // half lap: middle of backstretch -> start/finish. Total turn must be PI.
    const dogTurn = D ? (D.mid > 0 ? kd * (D.ramp + D.len) : kd * (D.ramp / 2 + D.len / 2)) : 0;
    const arc = (PI - dogTurn) / k - def.ramp;
    const segs = [['r', def.ramp, 0, k], ['c', arc, k], ['r', def.ramp, k, 0], ['c', def.frontStraight, 0]];
    if (D) {
      segs.push(['r', D.ramp, 0, kd], ['c', D.mid > 0 ? D.len : D.len / 2, kd]);
      if (D.mid > 0) segs.push(['r', D.ramp, kd, 0], ['c', D.mid, 0]);
    }
    const bt = def.bank * deg, bs = def.straightBank * deg, bd = D ? D.bank * deg : bs;
    const st = .25; const pts = []; let x = 0, z = 0, h = 0;
    for (const g of segs) {
      const n = Math.max(1, Math.round(g[1] / st)), ds = g[1] / n;
      for (let i = 0; i < n; i++) {
        const u = (i + .5) / n, kk = g[0] === 'c' ? g[2] : g[2] + (g[3] - g[2]) * u;
        const kTop = Math.max(g[2], g[0] === 'r' ? g[3] : 0);
        const isTurn = kTop > (k + kd) / 2 || !D, top = isTurn ? bt : bd, kt = isTurn ? k : kd;
        let f = kt ? kk / kt : 0; f = f * f * (3 - 2 * f);
        pts.push([x, z, h, kk, bs + (top - bs) * f, ds]);
        h += kk * ds / 2; x += Math.sin(h) * ds; z += Math.cos(h) * ds; h += kk * ds / 2;
      }
    }
    const Lb = -z; if (Lb < 20) throw new Error('back straight too short ' + Lb + ' ' + def.id);
    this.backHalf = Lb;
    const half = [];
    const nb = Math.round(Lb / st), dsb = Lb / nb;
    for (let i = 0; i < nb; i++) half.push([0, i * dsb, 0, 0, bs, dsb]);
    for (const p of pts) half.push([p[0], p[1] + Lb, p[2], p[3], p[4], p[5]]);
    const xe = x; let hl = 0; for (const p of half) hl += p[5];
    this.L = hl * 2;
    // resample
    const N = this.N = Math.round(this.L / 2), sp = this.sp = this.L / N;
    this.X = new Float64Array(N); this.Z = new Float64Array(N); this.H = new Float64Array(N); this.K = new Float64Array(N); this.B = new Float64Array(N);
    const at = q => { // q measured from back middle, 0..hl
      let i = Math.min(half.length - 1, at.i); while (i > 0 && at.c[i] > q) i--; while (i < half.length - 1 && at.c[i + 1] <= q) i++; at.i = i;
      const p = half[i], e = q - at.c[i], hh = p[2] + p[3] * e / 2;
      return [p[0] + Math.sin(hh) * e, p[1] + Math.cos(hh) * e, p[2] + p[3] * e, p[3], p[4]];
    };
    at.c = []; at.i = 0; let c = 0; for (const p of half) { at.c.push(c); c += p[5]; }
    const cx = xe / 2;
    for (let i = 0; i < N; i++) {
      const s = i * sp;
      if (s >= hl) { const p = at(s - hl); this.X[i] = p[0] - cx; this.Z[i] = p[1]; this.H[i] = p[2]; this.K[i] = p[3]; this.B[i] = p[4]; }
      else { const p = at(hl - s); this.X[i] = p[0] - cx; this.Z[i] = -p[1]; this.H[i] = -p[2]; this.K[i] = p[3]; this.B[i] = p[4]; }
    }
    this.kMax = k; this.bMax = bt; this.cx = cx;
  }
  wrap(s) { s %= this.L; return s < 0 ? s + this.L : s; }
  ds(a, b) { let e = a - b; const L = this.L; e -= Math.round(e / L) * L; return e; }
  _i(s) { s = this.wrap(s) / this.sp; const i = Math.floor(s) % this.N; this._f = s - Math.floor(s); this._j = (i + 1) % this.N; return i; }
  curv(s) { const i = this._i(s); return this.K[i] + (this.K[this._j] - this.K[i]) * this._f; }
  bank(s) { const i = this._i(s); return this.B[i] + (this.B[this._j] - this.B[i]) * this._f; }
  head(s) { const i = this._i(s); let e = this.H[this._j] - this.H[i]; if (e < -PI) e += 2 * PI; return this.H[i] + e * this._f; }
  center(s, o) { const i = this._i(s), j = this._j, f = this._f; o[0] = this.X[i] + (this.X[j] - this.X[i]) * f; o[1] = this.Z[i] + (this.Z[j] - this.Z[i]) * f; return o; }
  apronBank(b) { return Math.min(b, .045 + b * .13); }
  height(s, d) {
    const b = this.bank(s);
    if (d >= 0) return d * Math.tan(b);
    const ta = Math.tan(this.apronBank(b));
    if (d > -this.A) return d * ta;
    const y0 = -this.A * ta, u = Math.min(1, (-this.A - d) / 14); return y0 + (-1.15 - y0) * u * u * (3 - 2 * u);
  }
  slope(s, d) { // dy/dd
    const b = this.bank(s); if (d >= 0) return Math.tan(b); const ta = Math.tan(this.apronBank(b));
    if (d > -this.A) return ta; const y0 = -this.A * ta, u = (-this.A - d) / 14; if (u >= 1) return 0; return -(-1.15 - y0) * 6 * u * (1 - u) / 14;
  }
  // world position on the surface
  pos(s, d, o = [0, 0, 0]) { const c = this.center(s, _c), h = this.head(s); o[0] = c[0] - Math.cos(h) * d; o[2] = c[1] + Math.sin(h) * d; o[1] = this.height(s, d); return o; }
  // project plan point; s0 = last known s. returns [s,d]
  project(x, z, s0, o = [0, 0]) {
    let s = s0, d = 0;
    for (let i = 0; i < 3; i++) {
      const c = this.center(s, _c), h = this.head(s), dx = x - c[0], dz = z - c[1], al = dx * Math.sin(h) + dz * Math.cos(h);
      d = -dx * Math.cos(h) + dz * Math.sin(h); const g = 1 + this.curv(s) * d; s = this.wrap(s + al / Math.max(.25, g)); if (Math.abs(al) < .01) break;
    }
    o[0] = s; o[1] = d; return o;
  }
  projectFull(x, z) { let best = 1e9, bi = 0; for (let i = 0; i < this.N; i += 4) { const e = (x - this.X[i]) ** 2 + (z - this.Z[i]) ** 2; if (e < best) { best = e; bi = i; } } return this.project(x, z, bi * this.sp); }
  // max corner speed for a lane with grip mu
  cornerSpeed(s, d, mu) {
    const k0 = this.curv(s), k = k0 / (1 + k0 * d); if (k < 1e-5) return 200; const b = d >= 0 ? this.bank(s) : this.apronBank(this.bank(s)); const c = Math.cos(b), q = Math.sin(b), den = c - mu * q;
    if (den < .02) return 200; return Math.min(200, Math.sqrt(9.81 * (mu * c + q) / (k * den)));
  }
}
const _c = [0, 0];
