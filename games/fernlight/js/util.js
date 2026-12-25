// Fernlight - Produced by Jack Orville Rose Jr
import * as T from '../lib/three.js';
export { T };
export const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const wrapA = a => { a = (a + Math.PI) % (2 * Math.PI); return a < 0 ? a + Math.PI : a - Math.PI; };
export function rng(seed) { let s = seed >>> 0 || 1; const f = () => { s = Math.imul(s ^ (s >>> 15), 2246822507) + 0x9e3779b9 | 0; let t = Math.imul(s ^ (s >>> 13), 3266489909); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; }; f.r = (a, b) => a + (b - a) * f(); f.pick = a => a[f() * a.length | 0]; f.g = () => (f() + f() + f() + f() - 2); return f; }
const H = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
export function vn(x, y) { const X = Math.floor(x), Y = Math.floor(y); let a = x - X, b = y - Y; a = a * a * a * (a * (a * 6 - 15) + 10); b = b * b * b * (b * (b * 6 - 15) + 10); return lerp(lerp(H(X, Y), H(X + 1, Y), a), lerp(H(X, Y + 1), H(X + 1, Y + 1), a), b) * 2 - 1; }
export function fbm(x, y, o = 4) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vn(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5; } return s; }
export const b64 = s => { const b = atob(s), n = b.length, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = b.charCodeAt(i); return a.buffer; };
const TL = new T.TextureLoader(); export const loading = { n: 0, d: 0 };
export const TEX = { cap: 0 }; // phones keep pictures at half size, to stay inside their memory
const fit = m => { const k = TEX.cap / Math.max(m.width, m.height); if (!TEX.cap || k >= 1) return m; const c = document.createElement('canvas'); c.width = Math.round(m.width * k); c.height = Math.round(m.height * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, c.width, c.height); return c; };
export function tex(url, o = {}) { loading.n++; return new Promise((ok, no) => TL.load(url, t => { if (!o.full) t.image = fit(t.image); t.wrapS = t.wrapT = o.clamp ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.colorSpace = o.srgb ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = o.an ?? 8; if (o.nomip) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; } if (o.flip === false) t.flipY = false; t.needsUpdate = true; loading.d++; ok(t); }, undefined, () => no(new Error('Could not load ' + url)))); }
export async function json(url) { loading.n++; const r = await fetch(url); if (!r.ok) throw new Error('Could not load ' + url); const j = await r.json(); loading.d++; return j; }
export const isTouch = () => matchMedia('(pointer: coarse)').matches;
