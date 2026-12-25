// Finds the best place in a land to stand and look out from, for the start screen. Produced by Jack Orville Rose Jr.
import { sin, cos, abs, min, max, PI, TAU, hypot, atan2, floor } from './env.js';
import * as TR from './terrain.js';
import * as BU from './build.js';
import { g } from './game.js';
const N = 200, OFF = [-30, -20, -12, -6, 0, 6, 12, 20].map(d => d * PI / 180), WT = [.3, .6, 1, 1, 1.2, 1, 1, .7];
export function vista(sunX, sunZ, lms, loose = 0) {
  const H = new Float32Array(N * N), T = new Uint8Array(N * N), D = new Uint8Array(N * N), A = new Uint8Array(N * N), W = new Uint8Array(N * N), s = g.spawn || { x: 100, y: 100 }, sa = atan2(sunX, sunZ);
  for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const h = H[z * N + x] = TR.hAt(x + .5, z + .5); if (BU.solidAt(x + .5, z + .5, h + 1.6)) W[z * N + x] = 1; }
  for (const o of g.objs) if (o && !o.dead) { const x = floor(o.x), z = floor(o.y); A[z * N + x] = 1; if (o.k === 'tree') { T[z * N + x] = 1; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const X = x + i, Z = z + j; if (X >= 0 && Z >= 0 && X < N && Z < N) D[Z * N + X] = max(D[Z * N + X], 5 - floor(hypot(i, j))); } } }
  const near = (x, z) => D[z * N + x], solid = (x, z, y) => BU.solidAt(x + .5, z + .5, y); let best = null, bs = -1e9;
  const camps = g.structs.filter(q => q && q.x > 0);
  for (let pz = 10; pz < 190; pz += 3) for (let px = 10; px < 190; px += 3) {
    const h = H[pz * N + px]; if (h < .12 || near(px, pz) > 1 + loose || abs(H[pz * N + px + 2] - h) > .7 + loose || abs(H[(pz + 2) * N + px] - h) > .7 + loose || solid(px, pz, h + .6)) continue; let by = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) by += A[(pz + j) * N + px + i]; if (A[pz * N + px] || by > 2 + loose * 2) continue; const home = -hypot(px - s.x, pz - s.y) * .006;
    for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, r = 8.5, cx = px + .5 + sin(a) * r, cz = pz + .5 + cos(a) * r, ix = floor(cx), iz = floor(cz); if (ix < 3 || iz < 3 || ix > 196 || iz > 196 || near(ix, iz) > loose) continue; const ch = max(H[iz * N + ix], 0); if (abs(ch - h) > 2.6 + loose || solid(ix, iz, ch + 2.6)) continue;
      const mx = floor((px + cx) / 2), mz = floor((pz + cz) / 2); if (near(mx, mz) > 2 + loose || solid(mx, mz, h + 1.5) || H[mz * N + mx] > max(h, ch) + 1) continue;
      const cy = max(ch + 2.5, h + 2.2); let block = 0; for (const q of [1.2, 2.2, 3.2, 4.4, 5.6]) for (const w of [-.55, -.25, 0, .25, .5]) { const X = floor(cx - sin(a + w) * q), Z = floor(cz - cos(a + w) * q); if (X >= 0 && Z >= 0 && X < N && Z < N && A[Z * N + X]) block += .9 / (q + .6); } let k = home - min(3, block) - by * .7 - (A[floor(pz + .5 + cos(a) * 2) * N + floor(px + .5 + sin(a) * 2)] + A[mz * N + mx]) * .4, wet = 0, seen = 0, el = 0, op = 0, far = []; for (let j = 0; j < 8; j++) { const b = a + PI - OFF[j], vx = sin(b), vz = cos(b); let q = 3, e = -.4, wall = 0; for (; q < 84; q += 2.2) { const x = floor(cx + vx * q), z = floor(cz + vz * q); if (x < 0 || z < 0 || x >= N || z >= N) break; const c = z * N + x, hh = H[c]; seen++; if (hh < 0) wet++; const t = (max(hh, 0) - cy) / q; if (t > e) e = t; if (t > .03) { wall = q; q += 6; for (let w = 0; w < 14; w++) { const X = floor(cx + vx * (q + w * 2)), Z = floor(cz + vz * (q + w * 2)); if (X < 0 || Z < 0 || X >= N || Z >= N) break; e = max(e, (H[Z * N + X] - cy) / (q + w * 2)); } break; } if (T[c] || D[c] > 2 || W[c]) break; } if (wall) q = wall; far[j] = q; op += min(q, 56) / 56 * WT[j]; if (e > el) el = e; }
      if (min(far[2], far[3], far[4], far[5]) < 17) k -= 4; if (min(far[1], far[6]) < 9) k -= 1.5; k += op * .95 + min(2.4, wet / seen * 5) + min(.24, el) * 9 * min(1, op / 4.2) + (far[0] < 40 || far[7] < 40 ? .5 : 0);
      const cs = cos(a + PI - sa); k += cs > .75 ? -.9 : cs < .35 ? .6 : 0; let L = 0; for (const l of lms || []) { const dx = l[0] + .5 - cx, dz = l[1] + .5 - cz, d = hypot(dx, dz); if (d < 16 || d > 62) continue; let w = a + PI - atan2(dx, dz); w = atan2(sin(w), cos(w)); if (w < -.42 || w > .33) continue; let ok = 0; for (let j = 0; j < 8; j++) if (abs(OFF[j] - w) < .08) ok = max(ok, far[j]); if (ok > d - 7) L += 1.5; } k += min(2.4, L);
      let M = 0; for (const c of camps) { const dx = c.x - cx, dz = c.y - cz, d = hypot(dx, dz); if (d < 12 || d > 44) continue; let w = a + PI - atan2(dx, dz); w = atan2(sin(w), cos(w)); if (w > -.35 && w < .3) M += .14; } k += min(1.1, M);
      if (k > bs) { bs = k; best = { x: px + .5, y: pz + .5, a, r, k }; } } }
  return best || (loose < 2 ? vista(sunX, sunZ, lms, loose + 1) : null);
}
