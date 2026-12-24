/* Pew!-Pew! 4K - reflections. A real photographed workshop (Poly Haven "Autoshop 01", CC0) lights every metal surface.
   The picture is stored as a PNG: colour on top, brightness exponent below. */
import * as THREE from 'three';
export async function loadEquirect(url) {
  const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Could not load ' + url)); i.src = url; });
  const w = im.width, h = im.height / 2, c = document.createElement('canvas'); c.width = w; c.height = h * 2; const g = c.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, w, h * 2).data, out = new Uint16Array(w * h * 4), H = THREE.DataUtils.toHalfFloat;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = (y * w + x) * 4, e = ((y + h) * w + x) * 4, k = Math.pow(2, d[e] - 128) / 255, o = ((h - 1 - y) * w + x) * 4; for (let j = 0; j < 3; j++) out[o + j] = H(Math.min(60, d[s + j] * k)); out[o + 3] = 15360; }
  const t = new THREE.DataTexture(out, w, h, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export async function loadEnv(renderer, url) { const eq = await loadEquirect(url), p = new THREE.PMREMGenerator(renderer), rt = p.fromEquirectangular(eq); eq.dispose(); p.dispose(); return rt.texture; }
