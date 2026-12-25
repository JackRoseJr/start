// Stock models: recipe -> stand-in clay model, or the Blender GLB when the manifest lists one.
// Also: model <-> JSON (for saving), GLB import conversion.
import { THREE, GLTFLoader } from './three-loader.js';
import { clayMaterial, plasticMaterial } from './clay.js';
import { shapeGeometry, weld } from './shapes.js';
import { brickLibrary } from './bricks.js';

export const lib = { recipes: [], byId: {}, manifest: { models: [], maps: [] }, glbParts: {}, groundGeo: {} };
const loader = new GLTFLoader();

export async function loadLibrary() {
  const r = await fetch('models/recipes.json').then((x) => x.json());
  lib.recipes = r.models;
  for (const m of r.models) lib.byId[m.id] = m;
  lib.bricks = brickLibrary();
  for (const m of lib.bricks) lib.byId[m.id] = m;
  try {
    const man = await fetch('assets/manifest.json', { cache: 'no-cache' });
    if (man.ok) lib.manifest = await man.json();
  } catch (e) { /* no Blender assets yet: stand-ins are used */ }
  lib.manifest.models = lib.manifest.models || [];
  lib.manifest.maps = lib.manifest.maps || [];
}

const pending = {};
/** Load the Blender GLB for a stock model if the manifest has it. Never throws. */
export function ensureStock(id) {
  if (!id || lib.glbParts[id] !== undefined) return Promise.resolve();
  if (id.startsWith('brick-')) { lib.glbParts[id] = null; return Promise.resolve(); }
  if (pending[id]) return pending[id];
  const entry = lib.manifest.models.find((m) => m.id === id);
  if (!entry) { lib.glbParts[id] = null; return Promise.resolve(); }
  pending[id] = new Promise((res) => {
    loader.load(entry.file, (gltf) => {
      const parts = {};
      gltf.scene.traverse((o) => { if (o.isMesh) parts[o.name.replace(/_\d+$/, '')] = prepGeo(o.geometry); });
      lib.glbParts[id] = parts;
      res();
    }, undefined, () => { lib.glbParts[id] = null; res(); });
  });
  return pending[id];
}

export function ensureMany(ids) { return Promise.all([...new Set(ids)].map(ensureStock)); }

function prepGeo(g) {
  const has = !!g.attributes.color;
  let w = g;
  if (!has) { w = weld(g.clone()); }
  else { w.computeVertexNormals(); w.computeBoundingSphere(); }
  w.userData.shared = true; w.userData.vc = has;
  return w;
}

let uidN = 0;
export const uid = (p = 'u') => p + Date.now().toString(36) + (uidN++).toString(36);

/** Model definition for a stock model. */
export function stockDef(id) {
  const r = lib.byId[id];
  const tag = (lst) => lst.map((p) => ({ ...p, stock: id, k: p.k ? tag(p.k) : undefined }));
  return { name: r.name, emoji: r.emoji, stock: id, brick: !!r.brick, parts: tag(JSON.parse(JSON.stringify(r.parts))) };
}

// ---------- geometry <-> base64
function b64(arr) {
  const u8 = new Uint8Array(arr.buffer, arr.byteOffset, arr.byteLength);
  let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return btoa(s);
}
function unb64(s, T) {
  const bin = atob(s), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new T(u8.buffer);
}
export function encodeGeo(g) {
  const out = { p: b64(new Float32Array(g.attributes.position.array)) };
  if (g.index) out.i = b64(new Uint32Array(g.index.array));
  return out;
}
export function decodeGeo(d) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(unb64(d.p, Float32Array), 3));
  if (d.i) g.setIndex(new THREE.BufferAttribute(unb64(d.i, Uint32Array), 1));
  g.computeVertexNormals(); g.computeBoundingSphere();
  return g;
}
export { b64, unb64 };

// ---------- build
function partGeometry(rec) {
  if (rec.g) return decodeGeo(rec.g);
  if (rec.stock && lib.glbParts[rec.stock] && lib.glbParts[rec.stock][rec.n]) return lib.glbParts[rec.stock][rec.n];
  return shapeGeometry(rec);
}

export function buildPart(rec) {
  let o;
  if (rec.s === 'none') o = new THREE.Group();
  else {
    const g = partGeometry(rec);
    o = new THREE.Mesh(g, rec.pl ? plasticMaterial(rec.c || '#cccccc') : clayMaterial(rec.c || '#cccccc', !!(g.userData && g.userData.vc)));
    o.castShadow = true; o.receiveShadow = true;
  }
  o.name = rec.n;
  o.position.fromArray(rec.p || [0, 0, 0]);
  if (rec.q) o.quaternion.fromArray(rec.q);
  if (rec.sc) o.scale.fromArray(rec.sc);
  o.userData.part = true;
  o.userData.rec = { n: rec.n, s: rec.s, z: rec.z, o: rec.o, r: rec.r, stock: rec.stock, pl: rec.pl };
  o.userData.rest = { p: o.position.toArray(), q: o.quaternion.toArray(), s: o.scale.toArray() };
  o.userData.color = rec.c;
  o.userData.sculpted = !!rec.g;
  for (const k of rec.k || []) o.add(buildPart(k));
  return o;
}

/** A whole model: root group (the "actor") holding its parts. */
export function buildModel(def) {
  const root = new THREE.Group();
  root.name = def.name || 'Clay';
  root.userData.model = true;
  root.userData.def = { name: def.name, emoji: def.emoji, stock: def.stock };
  for (const p of def.parts) root.add(buildPart(p));
  return root;
}

export function serializeModel(root) {
  const ser = (o) => {
    const u = o.userData.rec || {};
    const rec = { n: o.name, s: u.s || 'none', p: o.position.toArray().map(r4), c: o.userData.color };
    if (u.z) { rec.z = u.z; rec.o = u.o; rec.r = u.r; }
    if (u.stock) rec.stock = u.stock;
    if (u.pl) rec.pl = 1;
    const q = o.quaternion; if (Math.abs(q.w) < 0.99999) rec.q = q.toArray().map(r4);
    if (o.scale.x !== 1 || o.scale.y !== 1 || o.scale.z !== 1) rec.sc = o.scale.toArray().map(r4);
    if (o.isMesh && (o.userData.sculpted || (!u.z && !(u.stock && lib.glbParts[u.stock] && lib.glbParts[u.stock][o.name]))))
      rec.g = encodeGeo(o.geometry);
    const kids = o.children.filter((c) => c.userData.part).map(ser);
    if (kids.length) rec.k = kids;
    return rec;
  };
  return { ...root.userData.def, parts: root.children.filter((c) => c.userData.part).map(ser) };
}
const r4 = (v) => Math.round(v * 10000) / 10000;

export function partsOf(root) {
  const out = []; root.traverse((o) => { if (o !== root && o.userData.part) out.push(o); });
  return out;
}

// ---------- poses (ANIMATE)
export function getPose(root) {
  return { t: [...root.position.toArray(), ...root.quaternion.toArray(), ...root.scale.toArray()].map(r4),
    q: partsOf(root).map((p) => p.quaternion.toArray().map(r4)),
    p: partsOf(root).map((p) => p.position.toArray().map(r4)),
    s: partsOf(root).map((p) => p.scale.toArray().map(r4)) };
}
export function setPose(root, pose) {
  if (!pose) return;
  const t = pose.t;
  root.position.set(t[0], t[1], t[2]); root.quaternion.set(t[3], t[4], t[5], t[6]); root.scale.set(t[7], t[8], t[9]);
  const parts = partsOf(root);
  pose.q.forEach((q, i) => { if (parts[i]) parts[i].quaternion.fromArray(q); });
  if (pose.p) pose.p.forEach((p, i) => { if (parts[i]) parts[i].position.fromArray(p); });
  if (pose.s) pose.s.forEach((v, i) => { if (parts[i]) parts[i].scale.fromArray(v); });
}
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
export function lerpPose(a, b, f) {
  const t = a.t.map((v, i) => v + (b.t[i] - v) * f);
  qa.fromArray(a.t, 3); qb.fromArray(b.t, 3); qa.slerp(qb, f); t.splice(3, 4, ...qa.toArray());
  const q = a.q.map((qq, i) => { qa.fromArray(qq); qb.fromArray(b.q[i] || qq); return qa.slerp(qb, f).toArray().map(r4); });
  const L = (A, B) => A && B ? A.map((v, i) => v.map((x, k) => r4(x + ((B[i] || v)[k] - x) * f))) : A;
  return { t: t.map(r4), q, p: L(a.p, b.p), s: L(a.s, b.s) };
}

// ---------- import any GLB (from Blender or elsewhere) as a model definition
export function importGLB(arrayBuffer) {
  return new Promise((res, rej) => {
    loader.parse(arrayBuffer, '', (gltf) => {
      const sceneRoot = gltf.scene;
      sceneRoot.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(sceneRoot);
      const size = box.getSize(new THREE.Vector3());
      const k = 1.2 / Math.max(size.x, size.y, size.z, 0.001);
      let n = 0;
      const conv = (o) => {
        const rec = { n: (o.name || 'part').replace(/[^\w-]/g, '').slice(0, 24) + '_' + (n++), s: 'none',
          p: o.position.toArray(), q: o.quaternion.toArray(), sc: o.scale.toArray(), c: '#d8a070' };
        if (o.isMesh) {
          rec.s = 'mesh';
          const g = weld(o.geometry.clone());
          rec.g = encodeGeo(g);
          const m = Array.isArray(o.material) ? o.material[0] : o.material;
          if (m && m.color) rec.c = '#' + m.color.getHexString();
        }
        const kids = o.children.map(conv).filter(Boolean);
        if (kids.length) rec.k = kids;
        if (rec.s === 'none' && !kids.length) return null;
        return rec;
      };
      const top = conv(sceneRoot);
      // scale + sit on the ground
      top.sc = [k, k, k];
      top.p = [-(box.min.x + size.x / 2) * k, -box.min.y * k, -(box.min.z + size.z / 2) * k];
      top.n = 'body';
      res({ name: 'My import', emoji: '📥', parts: [top] });
    }, rej);
  });
}

export async function loadGroundGLB(mapId) {
  if (lib.groundGeo[mapId] !== undefined) return lib.groundGeo[mapId];
  const entry = lib.manifest.maps.find((m) => m.id === mapId);
  if (!entry || !entry.ground) { lib.groundGeo[mapId] = null; return null; }
  return new Promise((res) => loader.load(entry.ground, (gltf) => {
    let geo = null; gltf.scene.traverse((o) => { if (o.isMesh && !geo) geo = o.geometry; });
    lib.groundGeo[mapId] = geo; res(geo);
  }, undefined, () => { lib.groundGeo[mapId] = null; res(null); }));
}
