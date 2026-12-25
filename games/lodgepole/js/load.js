// File loading: textures as ImageBitmaps, texture arrays, model data.
import * as THREE from 'three';
export async function loadAll(maxAniso, onP) {
  let done = 0; const jobs = []; const q = (p) => { jobs.push(p); p.then(() => onP(++done / jobs.length)); return p; };
  const blob = async n => { const r = await fetch(n); if (!r.ok) throw new Error('Could not load ' + n); return r.blob(); };
  const bmp = async (n, flip) => createImageBitmap(await blob('tex/' + n), { imageOrientation: flip ? 'flipY' : 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const T = {}; const tex = (k, n, srgb, wrap = true) => q(bmp(n, true).then(b => { const t = new THREE.Texture(b); t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.premultiplyAlpha = false; t.needsUpdate = true; T[k] = t; }));
  for (const b of ['pine', 'spruce', 'aspen']) { tex(`bark_${b}_c`, `bark_${b}_c.webp`, true); tex(`bark_${b}_n`, `bark_${b}_n.jpg`, false); }
  for (const b of ['log', 'floor', 'wool']) { tex(b + '_c', b + '_c.webp', true); tex(b + '_n', b + '_n.jpg', false); }
  tex('logend_c', 'logend_c.webp', true); for (const b of ['bough', 'pine', 'aspen', 'shrub', 'fern', 'flowers']) tex(b, b + '.webp', true, false); tex('waterN', 'water_n.jpg', false); tex('noise', 'noise.png', false);
  const arr = async (suffix, srgb) => { const S = 1024, d = new Uint8Array(S * S * 4 * 7); const cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d', { willReadFrequently: true }); const bs = await Promise.all([0, 1, 2, 3, 4, 5, 6].map(i => q(bmp(`g${i}_${suffix}`, false)))); bs.forEach((b, i) => { c.clearRect(0, 0, S, S); c.drawImage(b, 0, 0); d.set(c.getImageData(0, 0, S, S).data, i * S * S * 4); b.close(); }); const t = new THREE.DataArrayTexture(d, S, S, 7); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = maxAniso; t.needsUpdate = true; return t; };
  const a = arr('c.webp', true).then(t => T.gC = t), b = arr('n.jpg', false).then(t => T.gN = t); const M = {}; const b64 = async n => { const t = JSON.parse(await (await blob(n)).text()).data, b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }; const buf = n => q(b64('mdl/' + n + '.json').then(u => M[n] = u.buffer));
  const meta = q(blob('mdl/models.json').then(b => b.text()).then(t => M.meta = JSON.parse(t))); for (const n of ['dog', 'wolf', 'deer', 'bear', 'hare', 'fist', 'open', 'rocks']) buf(n); const cl = q(b64('mdl/clouds.json').then(u => T.cloud = u));
  await Promise.all([...jobs, a, b, meta, cl]); return { T, M };
}
export function skinGeo(buf, m) { // decode a sculpted model
  const g = new THREE.BufferGeometry(), n = m.nv; let o = 0; const A = (T, c) => { const a = new T(buf, o, n * c); o += a.byteLength; return a; };
  const p = A(Uint16Array, 4), nr = A(Int8Array, 4), c = A(Uint8Array, 4), cg = A(Int8Array, 4), si = A(Uint8Array, 4), sw = A(Uint8Array, 4), ix = new Uint16Array(buf, o, m.ni); const P = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) P[i * 3 + k] = m.lo[k] + p[i * 4 + k] / 65535 * m.size;
  const col = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) col[i] = i % 4 === 3 ? c[i] / 255 * m.fur : Math.pow(c[i] / 255, 2.2);
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(nr), 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(col, 4)); g.setAttribute('aG', new THREE.BufferAttribute(new Int8Array(cg), 4, true)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(si), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(sw), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1)); return g;
}
