/* The course: the same closed curves, gates, grid and scattered desert as Desert Drift. Positions are in its pixels.
   Produced by Jack Orville Rose Jr. */
import { Rng } from './rng.js';
const TAU = Math.PI * 2, mod = (a, n) => ((a % n) + n) % n;
export const wrapA = a => mod(a + Math.PI, TAU) - Math.PI;
const TYPES = { cactus: [13, .8, 1.3], rock: [24, .7, 1.5], bush: [0, .7, 1.3], skull: [0, .8, 1.1], palm: [11, .9, 1.2] };

export function curveOf(points, step = 14) {
  const n = points.length, fine = []; 
  for (let i = 0; i < n; i++) {
    const p = points[i], q = points[(i + 1) % n], a = points[(i - 1 + n) % n], b = points[(i + 2) % n];
    const c1 = [p[0] + (q[0] - a[0]) / 6, p[1] + (q[1] - a[1]) / 6], c2 = [q[0] - (b[0] - p[0]) / 6, q[1] - (b[1] - p[1]) / 6];
    for (let k = 0; k < 96; k++) { const t = k / 96, u = 1 - t; fine.push([u * u * u * p[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * q[0], u * u * u * p[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * q[1]]); }
  }
  fine.push(fine[0]); const L = [0]; for (let i = 1; i < fine.length; i++) L.push(L[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  const len = L[L.length - 1], N = Math.round(len / step), xs = new Float64Array(N), ys = new Float64Array(N); let j = 0;
  for (let i = 0; i < N; i++) { const s = len * i / N; while (L[j + 1] < s) j++; const f = (s - L[j]) / (L[j + 1] - L[j] || 1); xs[i] = fine[j][0] + (fine[j + 1][0] - fine[j][0]) * f; ys[i] = fine[j][1] + (fine[j + 1][1] - fine[j][1]) * f; }
  return { xs, ys, N, len, ds: len / N };
}

export class Track {
  constructor(d) {
    this.data = d; this.width = d.width; this.half = d.width / 2; const c = curveOf(d.points); Object.assign(this, { xs: c.xs, ys: c.ys, N: c.N, length: c.len, ds: c.ds });
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < c.N; i++) { x0 = Math.min(x0, c.xs[i]); x1 = Math.max(x1, c.xs[i]); y0 = Math.min(y0, c.ys[i]); y1 = Math.max(y1, c.ys[i]); }
    const h = this.half; this.bounds = [x0 - h, y0 - h, x1 + h, y1 + h];
    const count = Math.max(8, Math.floor(this.length / 1100)); this.gates = Array.from({ length: count }, (_, i) => this.length * i / count);
  }
  at(o, out = [0, 0]) { const f = mod(o, this.length) / this.ds, i = Math.floor(f) % this.N, j = (i + 1) % this.N, t = f - Math.floor(f); out[0] = this.xs[i] + (this.xs[j] - this.xs[i]) * t; out[1] = this.ys[i] + (this.ys[j] - this.ys[i]) * t; return out; }
  tan(o) { const a = this.at(o + 10), b = this.at(o - 10), x = a[0] - b[0], y = a[1] - b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; }
  nor(o) { const t = this.tan(o); return [t[1], -t[0]]; }   // Godot's orthogonal()
  /* nearest place on the course; hint makes it quick for something that moves */
  near(x, y, hint = -1) {
    const { xs, ys, N, ds } = this; let best = 1e18, bo = 0; const test = i => { const j = (i + 1) % N, ax = xs[i], ay = ys[i], bx = xs[j] - ax, by = ys[j] - ay, t = Math.max(0, Math.min(1, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by))), dx = ax + bx * t - x, dy = ay + by * t - y, d = dx * dx + dy * dy; if (d < best) { best = d; bo = (i + t) * ds; } };
    if (hint >= 0) { const c = Math.floor(hint / ds); for (let k = -24; k <= 24; k++) test(mod(c + k, N)); if (best < (this.width * 1.2) ** 2) return [bo, Math.sqrt(best)]; best = 1e18; }
    for (let i = 0; i < N; i++) test(i); return [bo, Math.sqrt(best)];
  }
  slot(i) { const off = this.length - 70 - Math.floor(i / 2) * 95, p = this.at(off), n = this.nor(off), s = this.half * .42 * (i % 2 === 0 ? -1 : 1), t = this.tan(off); return [p[0] + n[0] * s, p[1] + n[1] * s, Math.atan2(t[1], t[0])]; }
}

/* Dune ridges: sums of sharp waves, bent by two long slow ones */
export function duneWaves(cfg) {
  const r = new Rng(cfg.seed), wind = cfg.wind_angle, amp = cfg.amplitude, w = [], p = [];
  for (const [a, len, h] of [[0, 900, 40], [.55, 620, 22], [-.7, 1500, 52], [1.45, 380, 8]]) { const ang = wind + a + r.r(-.15, .15), k = TAU / (len * r.r(.9, 1.1)); w.push([Math.cos(ang) * k, Math.sin(ang) * k, r.f() * TAU, h * amp]); }
  for (const [len, s] of [[3100, 1.4], [2300, 1]]) { const a = r.f() * TAU, k = TAU / len; p.push([Math.cos(a) * k, Math.sin(a) * k, r.f() * TAU, s]); }
  return { w, p, total: w.reduce((s, v) => s + v[3], 0) };
}
export function duneHeight(D, x, y) {
  const { w, p } = D, warp = p[0][3] * Math.sin(x * p[0][0] + y * p[0][1] + p[0][2]) + p[1][3] * Math.sin(x * p[1][0] + y * p[1][1] + p[1][2]); let h = 0;
  for (let i = 0; i < 4; i++) { const v = w[i]; h += v[3] * (1 - Math.abs(Math.sin(x * v[0] + y * v[1] + v[2] + warp * (i === 3 ? .5 : 1)))); } return h;
}

/* Cacti, rocks, bushes, skulls and palms, and what a car can hit */
export function scatter(track) {
  const d = track.data, r = new Rng(d.seed * 7919 + 13), items = [], hits = [], pools = (d.pools || []).map(p => ({ x: p[0], y: p[1], rx: p[2], ry: p[3] }));
  const clear = (x, y, m) => track.near(x, y)[1] > track.half + 17 + m, inPool = (x, y, m = 0) => pools.some(p => ((x - p.x) / (p.rx + m)) ** 2 + ((y - p.y) / (p.ry + m)) ** 2 < 1);
  const add = (type, x, y) => { const s = TYPES[type], k = r.r(s[1], s[2]), it = { type, x, y, rot: r.f() * TAU, scale: k, radius: s[0] * k, seed: r.u32() }; items.push(it); if (s[0] > 0) hits.push({ x, y, r: s[0] * k, item: it }); };
  for (const p of pools) { const n = Math.floor(p.rx / 40); for (let i = 0; i < n; i++) { const a = TAU * i / n + r.r(-.15, .15), x = p.x + Math.cos(a) * (p.rx + 40), y = p.y + Math.sin(a) * (p.ry + 40); if (clear(x, y, 40)) add('palm', x, y); } }
  const b = track.bounds, g = 1100;
  for (const [type, n] of Object.entries(d.props)) for (let i = 0; i < n; i++) for (let k = 0; k < 14; k++) { const x = r.r(b[0] - g, b[2] + g), y = r.r(b[1] - g, b[3] + g); if (clear(x, y, 55 + TYPES[type][0]) && !inPool(x, y, 60)) { add(type, x, y); break; } }
  return { items, hits, pools, inPool, clear };
}
