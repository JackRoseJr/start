// Apex Rally X: real hills. A road that knows where it is on the map gets the real shape of the land under it, from
// public elevation tiles (Terrain Tiles on AWS: USGS 3DEP, SRTM and others). Tiles are kept after the first visit, so a
// road driven once has its hills offline. A road with hills baked into its file uses those when the tiles cannot be had,
// and a road that only knows its own heights keeps them and lets the land around it be made up.
// World axes: x runs west, z runs north, metres, measured from the start of the road.
// Produced by Jack Orville Rose Jr

const TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/', CACHE = 'apex-rally-x-hills-1';
const bank = new Map();
let offNet = 0;
const late = (p, ms) => Promise.race([p, new Promise((ok, no) => setTimeout(() => no(new Error('slow')), ms))]);
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export const reliefState = { last: 'none', retry() { offNet = 0; bank.clear(); } }; // what the last stage was built from, for the settings page

// test hook: window.__reliefTile = (z, x, y) => Float32Array(65536) of metres stands in for the network
async function tile(zm, x, y) {
  const key = zm + '/' + x + '/' + y;
  if (bank.has(key)) return bank.get(key);
  const p = (async () => {
    if (typeof window !== 'undefined' && window.__reliefTile) return window.__reliefTile(zm, x, y);
    const u = `${TILES}${key}.png`; let c = null, r = null;
    try { c = await caches.open(CACHE); r = await c.match(u); } catch (e) { /* private window: no cache */ }
    if (!r) { r = await late(fetch(u, { mode: 'cors' }), 7000); if (!r.ok) throw new Error('tile ' + r.status); if (c) c.put(u, r.clone()).catch(() => {}); }
    const im = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
    const k = document.createElement('canvas'); k.width = k.height = 256;
    const g = k.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, 256, 256).data, h = new Float32Array(65536);
    for (let i = 0; i < 65536; i++) h[i] = d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
    return h;
  })();
  bank.set(key, p); p.catch(() => bank.delete(key));
  if (bank.size > 40) bank.delete(bank.keys().next().value);
  return p;
}

// box: { x0, x1, z0, z1 } in world metres from the start of the road. -> { x0, z0, cell, w, h, d } or null
export async function liveGrid(rec, box) {
  if (!rec || !rec.lonlat || performance.now() < offNet) return null;
  const [lo, la] = rec.lonlat, a = rec.rot || 0, ca = Math.cos(a), sa = Math.sin(a);
  if (Math.abs(la) > 84) return null; // off the edge of the tile grid
  const kx = 111320 * Math.cos(la * Math.PI / 180), ky = 110574;
  const s = 16, w = Math.ceil((box.x1 - box.x0) / s) + 1, h = Math.ceil((box.z1 - box.z0) / s) + 1;
  for (let zm = 13; zm >= 10; zm--) {
    const N = 256 * 2 ** zm;
    const px = (x, z) => { const u = -x, v = z, e = u * ca - v * sa, n = u * sa + v * ca, lon = lo + e / kx, f = clamp(la + n / ky, -85, 85) * Math.PI / 180; return [(lon + 180) / 360 * N, (1 - Math.log(Math.tan(f) + 1 / Math.cos(f)) / Math.PI) / 2 * N]; };
    const need = new Set(), P = new Float64Array(w * h * 2);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = px(box.x0 + i * s, box.z0 + j * s); P[(j * w + i) * 2] = q[0] - 0.5; P[(j * w + i) * 2 + 1] = q[1] - 0.5;
      for (const ox of [0, 1]) for (const oy of [0, 1]) need.add((Math.floor(q[0] - 0.5 + ox) >> 8) + '/' + (Math.floor(q[1] - 0.5 + oy) >> 8));
    }
    if (need.size > 20 && zm > 10) continue; // a long road or a far northern one: step back to coarser tiles
    const got = {};
    try { await Promise.all([...need].map(async (k) => { const [x, y] = k.split('/'); got[k] = await tile(zm, +x, +y); })); }
    catch (e) { offNet = performance.now() + 60000; return null; }
    const at = (x, y) => got[(x >> 8) + '/' + (y >> 8)][(y & 255) * 256 + (x & 255)];
    const d = new Float32Array(w * h); let lo0 = 1e9, hi0 = -1e9;
    for (let i = 0; i < w * h; i++) {
      const x = P[i * 2], y = P[i * 2 + 1], ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
      const v = lerp(lerp(at(ix, iy), at(ix + 1, iy), fx), lerp(at(ix, iy + 1), at(ix + 1, iy + 1), fx), fy);
      d[i] = v; if (v < lo0) lo0 = v; if (v > hi0) hi0 = v;
    }
    if (!Number.isFinite(lo0) || !Number.isFinite(hi0) || hi0 - lo0 > 3500 || lo0 < -500) return null;
    for (let i = 0; i < w * h; i++) if (d[i] < 0) d[i] = 0; // the sea floor is not part of the stage
    return { x0: box.x0, z0: box.z0, cell: s, w, h, d, live: true };
  }
  return null;
}

// the hills a road's file carries: one byte a point, between lo and hi metres
export function bakedGrid(dem) {
  if (!dem || !dem.b) return null;
  const b = atob(dem.b); if (b.length !== dem.w * dem.h) return null;
  const d = new Float32Array(b.length), k = (dem.hi - dem.lo) / 255;
  for (let i = 0; i < b.length; i++) d[i] = dem.lo + b.charCodeAt(i) * k;
  // one byte a point leaves steps a few metres apart: two gentle passes take them out
  const w = dem.w, h = dem.h, t = new Float32Array(d.length);
  for (let p = 0; p < 2; p++) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let s = 0, n = 0; for (let b2 = Math.max(0, j - 1); b2 <= Math.min(h - 1, j + 1); b2++) for (let a = Math.max(0, i - 1); a <= Math.min(w - 1, i + 1); a++) { s += d[b2 * w + a]; n++; } t[j * w + i] = s / n; }
    d.set(t);
  }
  return { x0: dem.x0, z0: dem.z0, cell: dem.cell, w, h, d, live: false };
}

// a smooth height anywhere on a grid (Catmull-Rom across the cells, so 60 m data does not show as flat facets)
export function fieldOf(g, zero = 0) {
  const { x0, z0, cell, w, h, d } = g;
  const cr = (p0, p1, p2, p3, t) => 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
  const row = (j, i, t) => { const k = clamp(j, 0, h - 1) * w; return cr(d[k + clamp(i - 1, 0, w - 1)], d[k + clamp(i, 0, w - 1)], d[k + clamp(i + 1, 0, w - 1)], d[k + clamp(i + 2, 0, w - 1)], t); };
  return (x, z) => {
    const u = clamp((x - x0) / cell, 0, w - 1), v = clamp((z - z0) / cell, 0, h - 1), i = Math.floor(u), j = Math.floor(v), fx = u - i, fy = v - j;
    return cr(row(j - 1, i, fx), row(j, i, fx), row(j + 1, i, fx), row(j + 2, i, fx), fy) - zero;
  };
}

// the road's own heights, one for each point of its file
export function profileOf(rec) {
  if (!rec || !rec.yd) return null;
  const y = new Float32Array(rec.yd.length); let v = 0;
  for (let i = 0; i < y.length; i++) { v += rec.yd[i]; y[i] = v / 10; }
  return y;
}

// Everything a stage needs to know about the land: { field, profile, kind }
export async function reliefFor(rec, pts, { live = true, onText = () => {} } = {}) {
  if (!rec || !pts || !pts.length) { reliefState.last = 'none'; return null; }
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < z0) z0 = p[1]; if (p[1] > z1) z1 = p[1]; }
  const M = 420, box = { x0: x0 - M, x1: x1 + M, z0: z0 - M, z1: z1 + M };
  let grid = null;
  if (live && rec.lonlat) { onText('Fetching the real hills'); grid = await liveGrid(rec, box).catch(() => null); }
  if (!grid && rec.dem) grid = bakedGrid(rec.dem);
  const soft = !!(grid && !grid.live && rec.dem && rec.dem.soft); // hills that were worked out rather than surveyed
  const profile = profileOf(rec);
  if (!grid && !profile) { reliefState.last = 'none'; return null; }
  reliefState.last = grid ? (grid.live ? 'live' : 'baked') : 'profile';
  if (!grid) return { field: null, profile, kind: 'profile' };
  // heights are measured from the start of the road, so the numbers stay small
  const f0 = fieldOf(grid), zero = f0(pts[0][0], pts[0][1]);
  let prof = null;
  // a road that carries its own heights keeps them only when the land under it is its own too (the baked grid): against live
  // tiles the road is laid on the tiles, so the two always agree
  if (profile && !grid.live) { prof = new Float32Array(profile.length); const p0 = profile[0]; for (let i = 0; i < prof.length; i++) prof[i] = profile[i] - p0; }
  return { field: fieldOf(grid, zero), profile: prof, kind: grid.live ? 'live' : 'baked', soft, grid };
}
