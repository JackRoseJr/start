/* The ground under a course: Desert Drift's dunes as a real height field, with the road graded into it, a beach round
   each pool, and shade worked out for where the sun stands. All in metres. Produced by Jack Orville Rose Jr. */
import * as THREE from '../vendor/three.bundle.min.js';
import { duneWaves, duneHeight } from './track.js';
import { quick } from './rng.js';
const PX = 11, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, lerp = (a, b, t) => a + (b - a) * t;

/* smooth value noise */
const G = (() => { const r = quick(77), a = new Float32Array(65536); for (let i = 0; i < 65536; i++) a[i] = r() * 2 - 1; return a; })();
export function vnoise(x, y) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = (i & 255) + ((j & 255) << 8), b = ((i + 1) & 255) + ((j & 255) << 8), c = (i & 255) + (((j + 1) & 255) << 8), d = ((i + 1) & 255) + (((j + 1) & 255) << 8); return lerp(lerp(G[a], G[b], u), lerp(G[c], G[d], u), v); }
export function fbm(x, y, o = 4) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); x = x * 2.03 + 17.3; y = y * 2.03 + 5.1; a *= .5; } return s; }
const ridged = (x, y, o = 5) => { let s = 0, a = .5, p = 1; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(vnoise(x, y)) * 1.7; const v = n * n * p; s += a * v; p = clamp(v * 1.6, 0, 1); x = x * 2.07 + 11.3; y = y * 2.07 + 3.7; a *= .5; } return s; };

export class Ground {
  constructor(track, scatter, look, sun) { this.track = track; this.scatter = scatter; this.look = look; this.sun = sun; this.D = duneWaves(track.data.dunes); this.mean = this.D.total * .38 / PX; this.rnd = quick(track.data.seed * 31 + 5); }
  /* open desert: the game's own dunes near the course, rising into great ones further out */
  base(x, z) {
    const b = this.track.bounds, L = this.look.far, dx = Math.max(b[0] / PX - x, x - b[2] / PX, 0), dz = Math.max(b[1] / PX - z, z - b[3] / PX, 0), out = Math.hypot(dx, dz), k = ss(150, 1300, out);
    let h = (duneHeight(this.D, x * PX, z * PX) / PX - this.mean) * (1 + k * L.near);
    if (k > 0) {
      const w = fbm(x * .0011 + 3, z * .0011) * 420, c = Math.cos(this.D.w[0][2]), s = Math.sin(this.D.w[0][2]);
      if (L.dunes) { const a = 1 - Math.abs(Math.sin((x * c + z * s + w) * Math.PI / 640)), q = 1 - Math.abs(Math.sin((x * -s * .8 + z * c + w * 1.3 + 90) * Math.PI / 1010)); h += k * L.dunes * (Math.pow(a, 1.35) * .62 + Math.pow(q, 1.3) * .5) * (.55 + .8 * clamp(fbm(x * .0009, z * .0009 + 7) + .5, 0, 1)); }
      if (L.hills) { const f = ss(1100, 2900, out); if (f > 0) h += f * L.hills * Math.max(0, ridged(x * .00055 + 1.7, z * .00055 + 4.2) - .18) * 1.5; }
    }
    return h;
  }
  build(say = () => { }) {
    const T = this.track, b = T.bounds, m = 2350, x0 = (b[0] - m) / PX, z0 = (b[1] - m) / PX, W = (b[2] - b[0] + 2 * m) / PX, H = (b[3] - b[1] + 2 * m) / PX, cell = Math.max(.5, Math.max(W, H) / 2046), nx = Math.ceil(W / cell), nz = Math.ceil(H / cell), n = nx * nz;
    Object.assign(this, { x0, z0, cell, nx, nz }); const h = this.H = new Float32Array(n), hw = T.half / PX, reach = hw + 34;
    // the course, sampled: raw dune height, then smoothed into a road
    const N = T.N, cx = Float64Array.from(T.xs, v => v / PX), cz = Float64Array.from(T.ys, v => v / PX), raw = new Float64Array(N), ds = T.ds / PX; for (let i = 0; i < N; i++) raw[i] = duneHeight(this.D, T.xs[i], T.ys[i]) / PX - this.mean;
    let prof = raw; const box = (a, r) => { const o = new Float64Array(N); let s = 0; for (let k = -r; k <= r; k++) s += a[(k + N) % N]; for (let i = 0; i < N; i++) { o[i] = s / (2 * r + 1); s += a[(i + r + 1) % N] - a[(i - r + N) % N]; } return o; }; const r = Math.round(this.look.smooth / ds); for (let k = 0; k < 3; k++) prof = box(prof, r);
    let mx = 0; for (let i = 0; i < N; i++) mx = Math.max(mx, Math.abs(prof[(i + 1) % N] - prof[i]) / ds); const avg = prof.reduce((a, v) => a + v, 0) / N, k = Math.min(1, this.look.grade / mx); prof = prof.map(v => avg * .6 + (v - avg) * k); this.prof = prof; this.roadAvg = avg * .6;
    const near = new Float32Array(n).fill(1e9), idx = new Int32Array(n).fill(-1), sw = new Float32Array(n), sh = new Float32Array(n), R2 = reach * reach;
    for (let i = 0; i < N; i++) { const px = cx[i], pz = cz[i], i0 = Math.max(0, Math.ceil((px - reach - x0) / cell)), i1 = Math.min(nx - 1, Math.floor((px + reach - x0) / cell)), j0 = Math.max(0, Math.ceil((pz - reach - z0) / cell)), j1 = Math.min(nz - 1, Math.floor((pz + reach - z0) / cell)), acc = i % 3 === 0;
      for (let j = j0; j <= j1; j++) { const dz = z0 + j * cell - pz, dz2 = dz * dz; let q = j * nx + i0; for (let c = i0; c <= i1; c++, q++) { const dx = x0 + c * cell - px, d2 = dx * dx + dz2; if (d2 > R2) continue; if (d2 < near[q]) { near[q] = d2; idx[q] = i; } if (acc) { const w = 1 / ((d2 + 3) * (d2 + 3)); sw[q] += w; sh[q] += w * prof[i]; } } } }
    say(.25);
    const pools = this.scatter.pools.map(p => { const o = { x: p.x / PX, z: p.y / PX, rx: p.rx / PX, rz: p.ry / PX }; let lo = 1e9, s = 0; for (let a = 0; a < 48; a++) { const t = a / 48 * 6.2832, v = this.base(o.x + Math.cos(t) * o.rx * 1.1, o.z + Math.sin(t) * o.rz * 1.1); lo = Math.min(lo, v); s += v; } o.y = Math.min(this.roadAvg - .2, lo * .5 + s / 48 * .5 - .6); return o; }); this.pools = pools;
    const lat = this.lat = new Float32Array(n).fill(99), bump = this.look.bump;
    for (let j = 0, q = 0; j < nz; j++) { const z = z0 + j * cell; for (let i = 0; i < nx; i++, q++) {
      const x = x0 + i * cell; let y = this.base(x, z), off = 1;
      if (idx[q] >= 0) {
        const c = idx[q]; let bd = 1e9, side = 1; for (let e = -1; e <= 0; e++) { const a = (c + e + N) % N, d = (a + 1) % N, ex = cx[d] - cx[a], ez = cz[d] - cz[a], t = clamp(((x - cx[a]) * ex + (z - cz[a]) * ez) / (ex * ex + ez * ez), 0, 1), ux = x - cx[a] - ex * t, uz = z - cz[a] - ez * t, dd = Math.hypot(ux, uz); if (dd < bd) { bd = dd; side = ex * uz - ez * ux > 0 ? 1 : -1; } }
        lat[q] = bd * side; const road = sw[q] ? sh[q] / sw[q] : y, fall = clamp(7 + 2.0 * Math.abs(y - road), 9, 27), w = ss(hw + 1.4, hw + 1.4 + fall, bd), nz1 = vnoise(x * .31, z * .31);
        const berm = this.look.berm * (.65 + .5 * nz1) * Math.exp(-(((bd - hw - 1.1) / .75) ** 2)); off = ss(hw - .5, hw + 6, bd); y = lerp(road - .05 * (bd / hw) ** 2 * (bd < hw ? 1 : (hw / bd) ** 2), y, w) + berm;
      }
      if (off > 0) y += off * bump * (vnoise(x * .115 + 3, z * .115) * .55 + vnoise(x * .29, z * .29 + 9) * .22 + vnoise(x * .8, z * .8) * .05);
      for (const p of pools) { const e = Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz); if (e < 2.4) { const rr = Math.min(p.rx, p.rz), shore = e < 1 ? -1.7 * (1 - e * e) - .02 : (e - 1) * rr * .085, t = ss(1.12, 2.3, e); y = lerp(p.y + shore + vnoise(x * .4, z * .4) * .08 * ss(1, 1.2, e), y, t); } }
      h[q] = y;
    } }
    say(.5); this.shade(); say(.7); this.farField(); say(.85); return this;
  }
  /* sun shadow by one sweep away from the sun, twice, for a soft edge; and how much sky each spot sees */
  sweep(tan) {
    const { nx, nz, cell, H } = this, S = new Float32Array(H.length).fill(-1e9), dx = -this.sun.x, dz = -this.sun.z, alongX = Math.abs(dx) > Math.abs(dz), sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1, l = Math.hypot(dx, dz) || 1;
    const drop = cell * tan * l / Math.max(Math.abs(dx), Math.abs(dz));
    if (alongX) { const k = dz / Math.abs(dx); for (let a = 0, i = sx > 0 ? 0 : nx - 1; a < nx; a++, i += sx) { const pi = i - sx, ok = pi >= 0 && pi < nx; for (let j = 0; j < nz; j++) { const q = j * nx + i; let s = -1e9; if (ok) { const f = j - k, j0 = Math.floor(f), t = f - j0; if (j0 >= 0 && j0 + 1 < nz) s = S[j0 * nx + pi] * (1 - t) + S[(j0 + 1) * nx + pi] * t - drop; } S[q] = s > H[q] ? s : H[q]; } } }
    else { const k = dx / Math.abs(dz); for (let a = 0, j = sz > 0 ? 0 : nz - 1; a < nz; a++, j += sz) { const pj = j - sz, ok = pj >= 0 && pj < nz; for (let i = 0; i < nx; i++) { const q = j * nx + i; let s = -1e9; if (ok) { const f = i - k, i0 = Math.floor(f), t = f - i0; if (i0 >= 0 && i0 + 1 < nx) s = S[pj * nx + i0] * (1 - t) + S[pj * nx + i0 + 1] * t - drop; } S[q] = s > H[q] ? s : H[q]; } } }
    return S;
  }
  blur(r) { const { nx, nz, H } = this, a = new Float32Array(H.length), b = new Float32Array(H.length); for (let j = 0; j < nz; j++) { let s = 0; const o = j * nx, at = i => H[o + clamp(i, 0, nx - 1)]; for (let k = -r; k <= r; k++) s += at(k); for (let i = 0; i < nx; i++) { a[o + i] = s / (2 * r + 1); s += at(i + r + 1) - at(i - r); } } for (let i = 0; i < nx; i++) { let s = 0; const at = j => a[clamp(j, 0, nz - 1) * nx + i]; for (let k = -r; k <= r; k++) s += at(k); for (let j = 0; j < nz; j++) { b[j * nx + i] = s / (2 * r + 1); s += at(j + r + 1) - at(j - r); } } return b; }
  shade() {
    const { nx, nz, cell, H, lat } = this, half = THREE.DataUtils.toHalfFloat, el = Math.asin(this.sun.y), lo = this.sweep(Math.tan(Math.max(.012, el - .012))), hi = this.sweep(Math.tan(el + .012)), b1 = this.blur(Math.round(5 / cell)), b2 = this.blur(Math.round(18 / cell)), out = new Uint16Array(nx * nz * 4), rd = new Uint16Array(nx * nz * 2);
    this.lit = new Uint8Array(nx * nz);
    for (let j = 0, q = 0; j < nz; j++) for (let i = 0; i < nx; i++, q++) {
      const l = H[i ? q - 1 : q], r = H[i < nx - 1 ? q + 1 : q], u = H[j ? q - nx : q], d = H[j < nz - 1 ? q + nx : q]; let gx = (l - r) / (2 * cell), gz = (u - d) / (2 * cell); const s = 1 / Math.sqrt(1 + gx * gx + gz * gz);
      const above = lo[q] - H[q], hard = hi[q] - H[q], sun = above < .015 ? 1 : hard > .015 ? 1 - clamp((above) / (above - 0 + .0001), 0, 1) * 1 : clamp(1 - above / (above - hard + .06), 0, 1);
      const ao = clamp(1 - Math.max(0, b1[q] - H[q]) * .20 - Math.max(0, b2[q] - H[q]) * .065, .3, 1); out[q * 4] = half(gx * s); out[q * 4 + 1] = half(gz * s); out[q * 4 + 2] = half(sun); out[q * 4 + 3] = half(ao); this.lit[q] = sun * 255; let e = 9; for (const p of this.pools) e = Math.min(e, Math.hypot((this.x0 + i * cell - p.x) / p.rx, (this.z0 + j * cell - p.z) / p.rz)); rd[q * 2] = half(clamp(lat[q], -60, 60)); rd[q * 2 + 1] = half(e);
    }
    const tex = (a, f, t, fl) => { const x = new THREE.DataTexture(a, nx, nz, f, t); x.magFilter = x.minFilter = fl; x.needsUpdate = true; return x; };
    this.tH = tex(H, THREE.RedFormat, THREE.FloatType, THREE.NearestFilter); this.tN = tex(out, THREE.RGBAFormat, THREE.HalfFloatType, THREE.LinearFilter); this.tR = tex(rd, THREE.RGFormat, THREE.HalfFloatType, THREE.LinearFilter);
  }
  /* darker sand where something stands on it. list: [x, z, radius, amount] */
  contact(list) { const d = this.tN.image.data, half = THREE.DataUtils.toHalfFloat, un = THREE.DataUtils.fromHalfFloat, { x0, z0, cell, nx, nz } = this; for (const [x, z, r, k = .6] of list) { const R = r * 1.5 + 1.1, i0 = Math.max(0, Math.ceil((x - R - x0) / cell)), i1 = Math.min(nx - 1, Math.floor((x + R - x0) / cell)), j0 = Math.max(0, Math.ceil((z - R - z0) / cell)), j1 = Math.min(nz - 1, Math.floor((z + R - z0) / cell)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const e = Math.max(0, Math.hypot(x0 + i * cell - x, z0 + j * cell - z) - r * .75) / (r * .35 + .55), q = (j * nx + i) * 4 + 3; if (e < 2.4) d[q] = half(un(d[q]) * (1 - k * Math.exp(-e * e))); } } this.tN.needsUpdate = true; }
  farField() {
    const n = 1024, size = 9400, c = size / n, b = this.track.bounds, mx = (b[0] + b[2]) / 2 / PX, mz = (b[1] + b[3]) / 2 / PX, x0 = mx - size / 2, z0 = mz - size / 2, h = new Float32Array(n * n), half = THREE.DataUtils.toHalfFloat, o = new Uint16Array(n * n * 4); this.far = { x0, z0, cell: c, n };
    for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q++) h[q] = this.base(x0 + i * c, z0 + j * c);
    const keep = [this.H, this.nx, this.nz, this.cell]; this.H = h; this.nx = this.nz = n; this.cell = c; const el = Math.asin(this.sun.y), lo = this.sweep(Math.tan(Math.max(.012, el - .01))), hi = this.sweep(Math.tan(el + .01)), bl = this.blur(6); [this.H, this.nx, this.nz, this.cell] = keep;
    for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q++) { const gx = (h[i ? q - 1 : q] - h[i < n - 1 ? q + 1 : q]) / (2 * c), gz = (h[j ? q - n : q] - h[j < n - 1 ? q + n : q]) / (2 * c), s = 1 / Math.sqrt(1 + gx * gx + gz * gz), a = lo[q] - h[q], d = hi[q] - h[q]; o[q * 4] = half(gx * s); o[q * 4 + 1] = half(gz * s); o[q * 4 + 2] = half(a < .1 ? 1 : d > .1 ? 0 : clamp(1 - a / (a - d + .1), 0, 1)); o[q * 4 + 3] = half(clamp(1 - Math.max(0, bl[q] - h[q]) * .018, .4, 1)); }
    const T = (a, f, t, l) => { const x = new THREE.DataTexture(a, n, n, f, t); x.magFilter = x.minFilter = l; x.needsUpdate = true; return x; }; this.tFH = T(h, THREE.RedFormat, THREE.FloatType, THREE.NearestFilter); this.tFN = T(o, THREE.RGBAFormat, THREE.HalfFloatType, THREE.LinearFilter); this.farH = h;
  }
  h(x, z) { const fx = (x - this.x0) / this.cell, fz = (z - this.z0) / this.cell, i = Math.floor(fx), j = Math.floor(fz); if (i < 0 || j < 0 || i >= this.nx - 1 || j >= this.nz - 1) return this.base(x, z); const u = fx - i, v = fz - j, q = j * this.nx + i, H = this.H; return (H[q] * (1 - u) + H[q + 1] * u) * (1 - v) + (H[q + this.nx] * (1 - u) + H[q + this.nx + 1] * u) * v; }
  slope(x, z, e = 1) { return [(this.h(x + e, z) - this.h(x - e, z)) / (2 * e), (this.h(x, z + e) - this.h(x, z - e)) / (2 * e)]; }
  road(x, z) { const i = Math.round((x - this.x0) / this.cell), j = Math.round((z - this.z0) / this.cell); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 99 : Math.abs(this.lat[j * this.nx + i]); }
  sunAt(x, z) { const i = Math.round((x - this.x0) / this.cell), j = Math.round((z - this.z0) / this.cell); return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? 1 : this.lit[j * this.nx + i] / 255; }
  dispose() { for (const k of ['tH', 'tN', 'tR', 'tFH', 'tFN']) this[k] && this[k].dispose(); }
}
