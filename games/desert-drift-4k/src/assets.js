/* Fetches pictures and models once and keeps them. Produced by Jack Orville Rose Jr. */
import * as THREE from '../vendor/three.bundle.min.js';
const base = new URL('../', import.meta.url).href, texs = new Map(), mods = new Map(); let maxA = 8, small = false;
export const setup = (r, lite) => { maxA = Math.min(16, r.capabilities.getMaxAnisotropy()); small = lite; };
const bl = new THREE.ImageBitmapLoader(); bl.setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
export function tex(name, o = {}) { // o: srgb, wrap, mips, flip
  const k = name + JSON.stringify(o); if (texs.has(k)) return texs.get(k);
  const p = (async () => { const img = await fetch(base + 'tex/' + name + '.webp').then(r => { if (!r.ok) throw new Error('Could not load ' + name); return r.blob(); }).then(async b => { const opt = { premultiplyAlpha: 'none', colorSpaceConversion: 'none', imageOrientation: o.flip === false ? 'none' : 'flipY' }; let im = await createImageBitmap(b, opt); const cap = small ? (o.big ? 3072 : 1024) : 8192; if (im.width > cap) { const w = cap, h = Math.round(im.height * cap / im.width); const q = await createImageBitmap(b, { ...opt, resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }); im.close(); im = q; } return im; });
    const t = new THREE.Texture(img); t.flipY = false; if (o.srgb) t.colorSpace = THREE.SRGBColorSpace; if (o.wrap !== false) t.wrapS = t.wrapT = THREE.RepeatWrapping; if (o.wrap === 'x') t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = o.mips === false ? 1 : maxA; t.generateMipmaps = o.mips !== false; t.minFilter = o.mips === false ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; t.needsUpdate = true; return t; })(); texs.set(k, p); p.catch(() => texs.delete(k)); return p;
}
export const drop = (name, o = {}) => { const k = name + JSON.stringify(o), p = texs.get(k); if (p) { texs.delete(k); p.then(t => { t.dispose(); t.image && t.image.close && t.image.close(); }).catch(() => { }); } };
const gl = new THREE.GLTFLoader(); gl.setMeshoptDecoder(THREE.MeshoptDecoder);
/* a model as { name: [ {geometry, material name, material} ] } with each node's own placing already applied */
export function model(name) { if (!mods.has(name)) mods.set(name, new Promise((ok, no) => gl.load(base + 'models/' + name + '.glb', g => { g.scene.updateMatrixWorld(true); const out = {}; g.scene.traverse(m => { if (!m.isMesh) return; let top = m; while (top.parent && top.parent !== g.scene) top = top.parent; const geo = m.geometry; plain(geo, m.matrixWorld); (out[top.name] ||= []).push({ geometry: geo, mat: m.material.name, material: m.material }); }); ok(out); }, undefined, no))); return mods.get(name); }
/* unpack small integers to floats in the model's own size, so parts can be moved and merged freely */
function plain(g, M) {
  for (const k of ['position', 'normal', 'uv', 'color']) { const a = g.attributes[k]; if (!a) continue; const n = k === 'color' ? 3 : a.itemSize, f = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) { f[i * n] = a.getX(i); if (n > 1) f[i * n + 1] = a.getY(i); if (n > 2) f[i * n + 2] = a.getZ(i); } g.setAttribute(k, new THREE.BufferAttribute(f, n)); }
  const c = g.attributes.color, ao = new Float32Array(g.attributes.position.count).fill(1); if (c) for (let i = 0; i < ao.length; i++) ao[i] = c.getX(i); g.setAttribute('aoc', new THREE.BufferAttribute(ao, 1)); g.deleteAttribute('color');
  for (const k of Object.keys(g.attributes)) if (!['aoc', 'position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); g.applyMatrix4(M); g.computeBoundingSphere();
}
