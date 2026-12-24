// Model library (stand-ins and Blender GLBs) and building a "creation".
//
// A creation: { name, pieces:[piece], stickers:[sticker] }
// A piece:    { kind:'stock'|'shape'|'fold'|'file', ref, p, r, s, color, colors, dents, twist, folds }
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { brickModels, brickRecipe } from './bricks.js';
import { materials, shapesGeometry, subdivide, finish, geometry, rng } from './paper.js';
import { pose as foldPose } from './fold.js';

export const SHAPES = {
  sheet: { name: 'Paper', icon: '🟥' },
  box: { name: 'Box', icon: '📦', s: ['box', '#68c3ef', [0, 0, 0], [0.9, 0.9, 0.9], [0, 0, 0]] },
  cone: { name: 'Cone', icon: '🔺', s: ['prism', '#f58a2e', [0, 0, 0], [0.9, 1.1, 0.9], [0, 0, 0], { n: 6, t: 0 }] },
  ball: { name: 'Ball', icon: '💎', s: ['gem', '#e8483f', [0, 0, 0], [1, 1, 1], [0, 0, 0], { d: 1 }] },
  tube: { name: 'Roll', icon: '🥢', s: ['prism', '#9ccc45', [0, 0, 0], [0.34, 1.6, 0.34], [0, 0, 0], { n: 7 }] },
  slab: { name: 'Card', icon: '🟦', s: ['box', '#f9d13c', [0, 0, 0], [1.3, 0.1, 0.9], [0, 0, 0]] },
  wing: { name: 'Wing', icon: '📐', s: ['tri', '#8a5cc7', [0, 0, 0], [1, 1.1, 0.08], [0, 0, 0]] },
  ring: { name: 'Ring', icon: '⭕' },
};

function ringShapes() {
  const out = [];
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2;
    out.push(['box', '#f58bb4', [Math.sin(a) * 0.55, Math.cos(a) * 0.55, 0], [0.36, 0.22, 0.22], [0, 0, -a * 180 / Math.PI]]);
  }
  return out;
}

// Templates that are only built the first time something needs them.
class LazyMap extends Map {
  constructor() { super(); this.lazy = new Map(); }
  get(key) {
    if (!super.has(key) && this.lazy.has(key)) super.set(key, this.lazy.get(key)());
    return super.get(key);
  }
  has(key) { return super.has(key) || this.lazy.has(key); }
}

export class Library {
  constructor() {
    this.recipes = new Map();
    this.templates = new LazyMap();
    this.bricks = [];
    this.manifest = { models: {}, pieces: {}, terrain: {} };
    this.loader = new GLTFLoader();
    this.fromBlender = 0;
  }

  async load() {
    const [models, pieces] = await Promise.all(['data/models.json', 'data/pieces.json']
      .map((u) => fetch(u).then((r) => r.json())));
    this.addBricks();
    for (const r of [...models, ...pieces]) {
      this.recipes.set(r.id, r);
      this.templates.set(r.id, standIn(r));
    }
    try {
      const m = await fetch('assets/manifest.json').then((r) => r.json());
      Object.assign(this.manifest, m);
    } catch { /* stand-ins are enough */ }
    const wanted = { ...this.manifest.models, ...this.manifest.pieces };
    await Promise.all(Object.entries(wanted).map(async ([id, file]) => {
      try {
        const gltf = await this.loader.loadAsync('assets/' + file);
        const t = templateFrom(gltf.scene);
        if (!t.parts.length) return;
        const stand = this.templates.get(id);
        if (stand) t.parts.forEach((p) => { p.move = stand.parts.some((q) => q.name === p.name && q.parent); });
        this.templates.set(id, t);
        this.fromBlender++;
      } catch (e) { console.warn('using stand-in for', id, e); }
    }));
  }

  addBricks() {
    for (const model of brickModels()) {
      const info = { id: model.id, name: model.name, cat: 'Bricks', family: model.family };
      this.bricks.push(info);
      this.templates.lazy.set(model.id, () => standIn(brickRecipe(model), 'brick'));
    }
  }

  nameOf(id) { return this.recipes.get(id)?.name || this.bricks.find((b) => b.id === id)?.name; }

  list() { return [...this.recipes.values()]; }

  // Register a GLB the child imported.
  async addFile(id, buffer) {
    const gltf = await this.loader.parseAsync(buffer.slice(0), '');
    const t = templateFrom(gltf.scene);
    if (!t.parts.length) throw new Error('empty model');
    normalise(t);
    this.templates.set(id, t);
    return t;
  }
}

// Template: { parts:[{ name, parent, pos:[x,y,z] (local), geos:[{geo, mat}], move }] } parents first.
function standIn(recipe, look) {
  const joints = {};
  const parts = recipe.parts.map((p, i) => {
    joints[p.n] = p.j;
    const geo = shapesGeometry(p.s, recipe.id.length * 31 + i);
    geo.translate(-p.j[0], -p.j[1], -p.j[2]);
    const base = p.p ? joints[p.p] : [0, 0, 0];
    return { name: p.n, parent: p.p, pos: p.j.map((v, k) => v - base[k]), geos: [{ geo, mat: null, look }], move: p.move ?? !!p.p };
  });
  return { parts };
}

function templateFrom(root) {
  root.updateMatrixWorld(true);
  const tagged = [];
  root.traverse((o) => { if (o.userData.part) tagged.push(o); });
  if (!tagged.length) root.traverse((o) => { if (o.isMesh) tagged.push(o); });
  const names = new Map(), used = new Set(), origins = new Map();
  for (const node of tagged) {
    let name = node.userData.part || node.name || 'part';
    while (used.has(name)) name += '_';
    used.add(name); names.set(node, name);
    origins.set(name, new THREE.Vector3().setFromMatrixPosition(node.matrixWorld));
  }
  const owner = (o) => { for (; o; o = o.parent) if (names.has(o)) return o; return null; };
  const parts = [...names.keys()].map((node) => {
    const name = names.get(node), up = owner(node.parent), parent = up ? names.get(up) : null;
    const pos = origins.get(name).clone();
    if (parent) pos.sub(origins.get(parent));
    return { name, parent, pos: pos.toArray(), geos: [], move: !!parent, node };
  });
  root.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const node = owner(mesh);
    if (!node) return;
    const part = parts.find((p) => p.node === node);
    const origin = origins.get(part.name);
    const geo = bakeGeometry(mesh, origin);
    part.geos.push(geo);
  });
  parts.forEach((p) => delete p.node);
  parts.sort((a, b) => depth(parts, a) - depth(parts, b));
  return { parts };
}

const depth = (parts, p) => (p.parent ? 1 + depth(parts, parts.find((q) => q.name === p.parent)) : 0);

function bakeGeometry(mesh, origin) {
  let src = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
  const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  const count = src.attributes.position.count;
  const v = new THREE.Vector3();
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const colorAttr = src.attributes.color;
  const base = mat?.color || new THREE.Color(1, 1, 1);
  for (let i = 0; i < count; i++) {
    v.fromBufferAttribute(src.attributes.position, i).applyMatrix4(mesh.matrixWorld).sub(origin);
    pos.set([v.x, v.y, v.z], i * 3);
    col[i * 3] = (colorAttr ? colorAttr.getX(i) : 1) * base.r;
    col[i * 3 + 1] = (colorAttr ? colorAttr.getY(i) : 1) * base.g;
    col[i * 3 + 2] = (colorAttr ? colorAttr.getZ(i) : 1) * base.b;
  }
  const geo = geometry(Array.from(pos), Array.from(col));
  if (mat?.map && src.attributes.uv && !mat.bumpMap) { // keep a picture the child's model came with
    geo.setAttribute('uv', src.attributes.uv.clone());
    return { geo, mat };
  }
  return { geo, mat: null };
}

// Imported models can be any size: make them about as big as our friends, feet on the floor.
function normalise(t) {
  const box = new THREE.Box3(), world = new Map();
  for (const p of t.parts) {
    const at = new THREE.Vector3(...p.pos);
    if (p.parent) at.add(world.get(p.parent));
    world.set(p.name, at);
    for (const { geo } of p.geos) {
      geo.computeBoundingBox();
      box.union(geo.boundingBox.clone().translate(at));
    }
  }
  if (box.isEmpty()) return;
  const size = box.getSize(new THREE.Vector3());
  const k = 2 / (Math.max(size.x, size.y, size.z) || 1);
  const c = box.getCenter(new THREE.Vector3());
  for (const p of t.parts) {
    for (const { geo } of p.geos) geo.scale(k, k, k);
    p.pos = p.parent ? p.pos.map((v) => v * k) : [(p.pos[0] - c.x) * k, (p.pos[1] - box.min.y) * k, (p.pos[2] - c.z) * k];
  }
}

// ---------- building a creation ----------
export function newPiece(kind, ref, extra = {}) {
  return { kind, ref, p: [0, 0, 0], r: [0, 0, 0], s: [1, 1, 1], ...extra };
}
export const stockCreation = (recipe) => ({ name: recipe.name, pieces: [newPiece('stock', recipe.id)], stickers: [] });

export const vkey = (x, y, z) => `${Math.round(x * 200)},${Math.round(y * 200)},${Math.round(z * 200)}`;

function recolor(geo, color) {
  const c = new THREE.Color(color), a = geo.attributes.color, r = rng(11);
  let k = 1;
  for (let i = 0; i < a.count; i++) {
    if (i % 3 === 0) k = 0.92 + r() * 0.13;
    const lum = a.getX(i) + a.getY(i) + a.getZ(i);
    if (lum < 0.1) continue; // eyes and other near-black details stay
    a.setXYZ(i, c.r * k, c.g * k, c.b * k);
  }
}

function deform(geo, dents, twist) {
  const a = geo.attributes.position;
  const box = geo.boundingBox, h = Math.max(0.2, box.max.y - box.min.y);
  for (let i = 0; i < a.count; i++) {
    let x = a.getX(i), y = a.getY(i), z = a.getZ(i);
    const d = dents?.[vkey(x, y, z)];
    if (d) { x += d[0]; y += d[1]; z += d[2]; }
    if (twist) {
      const t = twist * ((y - box.min.y) / h - 0.5), c = Math.cos(t), s = Math.sin(t);
      [x, z] = [x * c - z * s, x * s + z * c];
    }
    a.setXYZ(i, x, y, z);
  }
  finish(geo);
}

export function sheetMesh(piece, progress) {
  const folds = piece.folds || [];
  const faces = foldPose(folds, progress ?? folds.length);
  const front = new THREE.Color(piece.color || '#e8483f'), back = new THREE.Color('#f7f4ec');
  const pos = [], col = [], line = [], r = rng(5);
  const push = (p, c, k, dz) => { pos.push(p[0], p[1], p[2] + dz); col.push(c.r * k, c.g * k, c.b * k); };
  for (const f of faces) {
    const k = 0.86 + r() * 0.18;
    const top = f.up ? front : back, bottom = f.up ? back : front;
    for (let i = 1; i + 1 < f.pts.length; i++) {
      for (const p of [f.pts[0], f.pts[i], f.pts[i + 1]]) push(p, top, k, 0.0015);
      for (const p of [f.pts[0], f.pts[i + 1], f.pts[i]]) push(p, bottom, k, -0.0015);
    }
    f.pts.forEach((p, i) => {
      const q = f.pts[(i + 1) % f.pts.length];
      line.push(p[0], p[1], p[2] + 0.003, q[0], q[1], q[2] + 0.003);
    });
  }
  const mesh = new THREE.Mesh(geometry(pos, col), materials().paper);
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(line, 3));
  const lines = new THREE.LineSegments(lg, materials().line);
  lines.raycast = () => {};
  mesh.add(lines);
  return mesh;
}

export function stickerMesh(kind) {
  const disc = (color, x, y, z, sx, sy) => ['prism', color, [x, y, z], [sx, 0.025, sy], [90, 0, 0], { n: 10 }];
  const bar = (color, x, y, w, h, rz) => ['box', color, [x, y, 0.025], [w, h, 0.02], [0, 0, rz]];
  const art = {
    eye: [disc('#f7f4ec', 0, 0, 0.01, 0.26, 0.26), disc('#2b2a30', 0.01, -0.01, 0.03, 0.13, 0.13)],
    sleepy: [disc('#f7f4ec', 0, 0, 0.01, 0.26, 0.26), disc('#2b2a30', 0, -0.04, 0.03, 0.12, 0.12), bar('#a9adb5', 0, 0.06, 0.26, 0.12, 0)],
    dot: [disc('#2b2a30', 0, 0, 0.02, 0.15, 0.19)],
    smile: [bar('#2b2a30', 0, -0.04, 0.2, 0.045, 0), bar('#2b2a30', -0.13, 0.005, 0.12, 0.045, -40), bar('#2b2a30', 0.13, 0.005, 0.12, 0.045, 40)],
    open: [disc('#2b2a30', 0, 0, 0.02, 0.26, 0.2), disc('#d6456f', 0, -0.04, 0.035, 0.15, 0.08)],
    teeth: [disc('#2b2a30', 0, 0, 0.02, 0.4, 0.22), bar('#f7f4ec', -0.07, 0.05, 0.09, 0.08, 0), bar('#f7f4ec', 0.07, 0.05, 0.09, 0.08, 0)],
  }[kind] || [];
  const m = new THREE.Mesh(shapesGeometry(art, 3), materials().paper);
  m.userData.sticker = true;
  return m;
}

function pieceTemplate(lib, piece) {
  if (piece.kind === 'shape') {
    const shapes = piece.ref === 'ring' ? ringShapes() : [SHAPES[piece.ref]?.s || SHAPES.box.s];
    return { parts: [{ name: 'body', parent: null, pos: [0, 0, 0], geos: [{ geo: shapesGeometry(shapes, 9), mat: null }] }] };
  }
  return lib.templates.get(piece.ref);
}

export function buildCreation(lib, def) {
  const root = new THREE.Group();
  const parts = new Map();
  root.userData = { parts, def, folds: [] };
  def.pieces.forEach((piece, i) => {
    const holder = new THREE.Group();
    holder.position.set(...piece.p);
    holder.rotation.set(...piece.r);
    holder.scale.set(...piece.s);
    holder.userData.piece = i;
    root.add(holder);
    const add = (name, parentGroup, pos, meshes, move) => {
      const g = new THREE.Group();
      g.position.set(...pos);
      const key = `${i}/${name}`;
      g.userData = { key, piece: i, part: name, move, home: [...pos] };
      for (const m of meshes) {
        m.castShadow = m.receiveShadow = true;
        m.userData = { key, piece: i, part: name, move };
        g.add(m);
      }
      parentGroup.add(g);
      parts.set(key, g);
      return g;
    };
    if (piece.kind === 'fold') {
      const g = add('body', holder, [0, 0, 0], [sheetMesh(piece)], false);
      root.userData.folds.push({ piece, group: g, shown: (piece.folds || []).length });
      return;
    }
    const t = pieceTemplate(lib, piece);
    if (!t) { // a missing import still shows something to hold
      add('body', holder, [0, 0.5, 0], [new THREE.Mesh(shapesGeometry([SHAPES.box.s]), materials().paper)], false);
      return;
    }
    const made = {};
    for (const p of t.parts) {
      const meshes = p.geos.map(({ geo, mat, look }) => {
        const dents = piece.dents?.[p.name];
        let g = geo;
        const bend = dents || piece.twist || piece.bendable;
        if (bend) {
          g = mat ? geo.clone() : subdivide(geo);
          const a = g.attributes.position;
          g.userData.keys = Array.from({ length: a.count }, (_, k) => vkey(a.getX(k), a.getY(k), a.getZ(k)));
        } else if (piece.color || piece.colors?.[p.name]) g = geo.clone();
        const color = piece.colors?.[p.name] || piece.color;
        if (color && !mat) recolor(g, color);
        if (dents || piece.twist) deform(g, dents, piece.twist);
        return new THREE.Mesh(g, mat || materials()[look || 'paper']);
      });
      made[p.name] = add(p.name, p.parent ? made[p.parent] : holder, p.pos, meshes, !!p.move);
    }
  });
  for (const [n, s] of (def.stickers || []).entries()) {
    const target = parts.get(`${s.piece}/${s.part}`);
    if (!target) continue;
    const m = stickerMesh(s.kind);
    m.position.set(...s.p);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(...s.n).normalize());
    m.scale.setScalar(s.size || 1);
    m.userData = { key: `${s.piece}/${s.part}`, piece: s.piece, part: s.part, sticker: n, move: target.userData.move };
    target.add(m);
  }
  return root;
}

// Per-part changes saved with each picture: move, turn, size, colour, hide.
export const noTweak = () => ({ p: [0, 0, 0], r: [0, 0, 0], s: 1, c: null, hide: false });

export function poseParts(obj, pose) {
  for (const [key, g] of obj.userData.parts) {
    const t = pose.tweak?.[key];
    const swing = (g.userData.move && pose.parts[key]) || [0, 0, 0];
    const home = g.userData.home;
    g.position.set(home[0] + (t?.p[0] || 0), home[1] + (t?.p[1] || 0), home[2] + (t?.p[2] || 0));
    g.rotation.set(swing[0] + (t?.r[0] || 0), swing[1] + (t?.r[1] || 0), swing[2] + (t?.r[2] || 0));
    g.scale.setScalar(t?.s || 1);
    for (const mesh of g.children) {
      if (!mesh.isMesh || mesh.userData.sticker !== undefined) continue;
      mesh.visible = !t?.hide;
      tint(mesh, t?.c || null);
    }
  }
}

function tint(mesh, color) {
  if ((mesh.userData.tint || null) === color) return;
  if (mesh.userData.plain) { mesh.geometry.dispose(); mesh.geometry = mesh.userData.plain; }
  mesh.userData.plain = null;
  if (color) {
    mesh.userData.plain = mesh.geometry;
    mesh.geometry = mesh.geometry.clone();
    recolor(mesh.geometry, color);
  }
  mesh.userData.tint = color;
}

export const isFoldable = (def) => def.pieces.some((p) => p.kind === 'fold' && p.folds?.length);

// Show every fold sheet in the object at a fraction (0 = flat square, 1 = finished).
export function setFold(obj, amount = 1) {
  for (const f of obj.userData.folds) {
    const target = Math.round((f.piece.folds || []).length * amount * 20) / 20;
    if (f.shown === target) continue;
    f.shown = target;
    const old = f.group.children.find((c) => c.isMesh && !c.userData.sticker);
    const mesh = sheetMesh(f.piece, target);
    mesh.userData = old.userData;
    mesh.castShadow = mesh.receiveShadow = true;
    old.geometry.dispose();
    f.group.remove(old);
    f.group.add(mesh);
  }
}

export function lowestY(obj) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  return box.isEmpty() ? 0 : box.min.y;
}
