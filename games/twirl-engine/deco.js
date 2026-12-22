// How scenery grows along a path. Themes pick one of these and feed it lists of props.
import { V } from './core.js';
import { DIR } from './world.js';

const north = f => (f.d === 'E' ? -1 : 1); // which side of a side-view path faces away from the camera
const frameAt = (p, d, len) => { const [dx, dz, rx, rz] = DIR[d]; return { len, d, dir: V(dx, 0, dz), right: V(rx, 0, rz), at: (s, u = 0, h = 0) => V(p.x + dx * s + rx * u, p.y + h, p.z + dz * s + rz * u) }; };
const RIGHT = { N: 'E', E: 'S', S: 'W', W: 'N' };

/** Banks full of plants either side, open towards a side-on camera.
 *  P: {bank, back, floor, sideBank?, post} lists of [prop, per-metre, min, max, scale min, scale max] */
export const nature = P => (b, f, o) => {
  const w = o.w, side = o.cam === 'side';
  if (o.corner) {
    const out = RIGHT[f.d] === o.corner ? -1 : 1; if (f.d === 'N' || f.d === 'S') { const hf = b.bank(f, out, w); b.plant(f, hf, P.bank); } const far = frameAt(f.at(f.len, -w / 2), RIGHT[f.d], w); if (f.d !== 'S') { const hg = b.bank(far, -1, 0); b.plant(far, hg, P.bank); b.plant(far, hg, P.back); }
    b.spots(f, w, P.floor); return;
  }
  if (side) { const n = north(f), hf = b.bank(f, n, w + (o.pit ? .1 : 1.2), { h: o.bankH ?? 4.2, W: 20 }); b.plant(f, hf, P.sideBank ?? P.bank); b.plant(f, hf, P.back, 1.3); if (!o.pit) b.spots(f, w, P.floor); return; }
  const m = o.bank ?? 3; for (const [bit, sd] of [[1, -1], [2, 1]]) if (m & bit) { const hf = b.bank(f, sd, w); b.plant(f, hf, P.bank); b.plant(f, hf, P.back); if (o.arches) { for (let s = 2; s < f.len; s += o.arches) { const p = hf(s, .9); b.inst(P.post, p.x, p.y - .3, p.z, .9 + b.R() * .2); } } }
  if (!o.pit) b.spots(f, w, P.floor);
};
/** Floating rooftops over a deep drop: rows of buildings, and street lamps that light the path.
 *  c: {far:[[building, windows, per-metre]], back, side, lamp:[post, glow]} */
export const skyline = C => (b, f, o) => {
  const w = o.w, side = o.cam === 'side';
  const row = (sd, u0, u1, n) => { for (const [k, win, d] of C.far) for (let i = 0, N = Math.max(0, Math.round(d * f.len * n + b.R() - .5)); i < N; i++) { const p = f.at(b.R() * f.len, sd * (w / 2 + b.r(u1, u0))), y = p.y - b.r(18, 9), s = b.r(1.25, .8), ry = Math.floor(b.R() * 4) * Math.PI / 2; b.inst(k, p.x, y, p.z, s, ry); if (win) b.inst(win, p.x, y, p.z, s, ry); } };
  if (side) { const n = north(f); row(n, 9, 34, 2.2); for (let s = 3; s < f.len; s += 11) { const p = f.at(s + b.R() * 3, n * (w / 2 + 3.4)); if (C.back) b.inst(C.back, p.x, p.y + b.r(3.5, .5), p.z, b.r(1.3, .7), 0, { rz: b.R() * 6 }); if (C.side && b.R() < .6) { const q = f.at(s + 5, n * (w / 2 + 2)); b.inst(C.side, q.x, q.y + .2, q.z, 1.1, 0); } } }
  else if (o.corner) { if (f.d === 'N') row(-1, 7, 30, 2); } else { const m = o.bank ?? 3; if (m & 1) row(-1, 7, 32, 2); if (m & 2) row(1, 7, 32, 2); }
  if (o.pit || o.nolamp) return; const sides = side ? [north(f)] : [-1, 1]; let i = 0;
  for (let s = 1.2; s < f.len; s += 8.5) { const p = f.at(s, sides[i++ % sides.length] * (w / 2 - .35)); b.inst(C.lamp[0], p.x, p.y - .03, p.z, .95, 0); b.inst(C.lamp[1], p.x, p.y - .03, p.z, .95, 0); (b.lamps ??= []).push(V(p.x, p.y + (C.lampH ?? 3.2), p.z)); }
};
/** Wrap a decorator for use over gaps. */
export const pit = d => (b, f, o) => d(b, f, { ...o, pit: true });
export { frameAt };
