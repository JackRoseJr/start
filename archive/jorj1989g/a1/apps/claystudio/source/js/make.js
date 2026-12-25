// MAKE: build with clay pieces, squish / stretch / twist / stick, sculpt with a finger,
// paint, stick-on faces, stock model library, My Clay Box.
import { THREE } from './three-loader.js';
import { btn, setTools, setOptions, radio, swatches, slider, tile, grid, label, openSheet, closeSheet, toast, rowOf, optLabel, jumpChips } from './ui.js';
import { wantThumb } from './thumbs.js';
import { lib, stockDef, buildPart, serializeModel, buildModel, partsOf, uid, ensureStock } from './models.js';
import { clayMaterial, applyTime } from './clay.js';
import { glowOne } from './stage.js';
import { BRUSHES, dab, finishStroke, refreshNormals } from './sculpt.js';
import * as store from './store.js';
import { BRICK_CATS } from './bricks.js';

const ADD = [
  { s: 'ball', icon: '🟠', word: 'Ball', z: [0.3, 0.3, 0.3] },
  { s: 'sausage', icon: '🌭', word: 'Sausage', z: [0.14, 0.45, 0.14] },
  { s: 'slab', icon: '🟫', word: 'Slab', z: [0.42, 0.12, 0.32] },
  { s: 'cone', icon: '🔺', word: 'Cone', z: [0.26, 0.36, 0.26] },
  { s: 'ring', icon: '⭕', word: 'Ring', z: [0.34, 0.09, 0.34] },
];
const FACES = [
  { id: 'eyes', icon: '👀', word: 'Eyes' },
  { id: 'dots', icon: '⚫', word: 'Dot eyes' },
  { id: 'sleepy', icon: '😌', word: 'Sleepy' },
  { id: 'smile', icon: '🙂', word: 'Smile' },
  { id: 'open', icon: '😮', word: 'Open' },
  { id: 'teeth', icon: '😁', word: 'Teeth' },
];
export const CATS = [['people', '🧑', 'People'], ['animals', '🐾', 'Animals'], ['monsters', '👾', 'Monsters'], ['vehicles', '🚗', 'Vehicles'],
  ['food', '🍰', 'Food'], ['plants', '🌳', 'Trees'], ['houses', '🏠', 'Houses'], ['props', '🧸', 'Things']];

const st = { tool: 'move', sel: null, brush: 'pull', size: 0.35, mirror: true, color: '#ff7b54', face: null, stickFrom: null, n: 0 };
let app;

function meshes() { const out = []; if (app.bench) app.bench.traverse((o) => { if (o.isMesh) out.push(o); }); return out; }
function pick(info) { return app.bench ? app.stage.pick(info.x, info.y, [app.bench]) : null; }
function select(m) { if (st.sel) glowOne(st.sel, false); st.sel = m; if (m) glowOne(m, true); app.stage.dirty = true; app.showPad(!!m); }
function nudge(a, dx, dz, dy, turn) {
  const m = st.sel; if (!m) { toast('👆 Tap a piece first'); return; }
  const { f, r } = a.camDirs(), step = 0.03;
  const w = m.getWorldPosition(new THREE.Vector3());
  const t = w.clone().addScaledVector(r, dx * step).addScaledVector(f, dz * step); t.y += dy * step;
  const A = m.parent.worldToLocal(w.clone()), B = m.parent.worldToLocal(t);
  m.position.add(B.sub(A));
  if (turn) rotWorld(m, new THREE.Vector3(0, 1, 0), turn * 0.2);
  a.stage.dirty = true; a.commitSoon();
}
function name(base) { const used = new Set(app.bench ? partsOf(app.bench).map((p) => p.name) : []); let i = 1; while (used.has(base + i)) i++; return base + i; }

function ensureBench() {
  if (app.bench) return;
  app.project.bench = { name: 'My clay', emoji: '🟠', parts: [] };
  app.bench = buildModel(app.project.bench);
  app.benchRoot.add(app.bench);
  app.lastBench = JSON.stringify(app.project.bench);
}

function paint(mesh, color) {
  const was = st.sel === mesh; if (was) glowOne(mesh, false);
  mesh.material = clayMaterial(color, !!mesh.geometry.attributes.color && mesh.material.vertexColors);
  mesh.userData.color = color;
  if (was) glowOne(mesh, true);
}

// ---------- adding
function addPiece(a) {
  ensureBench();
  const count = app.bench.children.length;
  const ang = count * 2.4, r = count ? 0.35 : 0;
  const rec = { n: name(a.s), s: a.s, p: [Math.cos(ang) * r, a.z[1] / 2 + 0.05, Math.sin(ang) * r], z: a.z, o: [0, 0, 0], r: [0, 0, 0], c: st.color };
  const part = buildPart(rec);
  app.bench.add(part);
  select(part);
  setTool('move');
  app.commit(); app.emit('added');
  toast(a.icon + ' Drag it!');
}

function addFace(kind, hit) {
  const host = hit.object;
  const nW = hit.face.normal.clone().transformDirection(host.matrixWorld);
  const local = host.worldToLocal(hit.point.clone());
  const nL = nW.clone().transformDirection(new THREE.Matrix4().copy(host.matrixWorld).invert()).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), nL);
  const s = host.getWorldScale(new THREE.Vector3());
  const inv = [1 / s.x, 1 / s.y, 1 / s.z].map((v) => Math.round(v * 1000) / 1000);
  const side = new THREE.Vector3(1, 0, 0).applyQuaternion(q);
  const mk = (rec, off) => {
    const p = buildPart({ ...rec, n: name(rec.n), p: local.clone().addScaledVector(side, off / Math.max(s.x, 0.01)).toArray() });
    p.quaternion.copy(q); p.scale.fromArray(inv);
    host.add(p);
  };
  const eye = (pupil, lid) => ({ n: 'eye', s: 'ball', z: [0.09, 0.1, 0.05], o: [0, 0, 0], r: [0, 0, 0], c: '#ffffff',
    k: [pupil && { n: 'pupil' + (st.n++), s: 'ball', p: [0, -0.005, 0.02], z: [0.05, 0.055, 0.03], o: [0, 0, 0], r: [0, 0, 0], c: '#222222' },
      lid && { n: 'lid' + (st.n++), s: 'ball', p: [0, 0.02, 0.006], z: [0.1, 0.06, 0.055], o: [0, 0, 0], r: [0, 0, 0], c: lid }].filter(Boolean) });
  if (kind === 'eyes') { mk(eye(true), -0.06); mk(eye(true), 0.06); }
  else if (kind === 'sleepy') { mk(eye(true, host.userData.color || '#f2c59b'), -0.06); mk(eye(true, host.userData.color || '#f2c59b'), 0.06); }
  else if (kind === 'dots') { const d = { n: 'eye', s: 'ball', z: [0.05, 0.06, 0.03], o: [0, 0, 0], r: [0, 0, 0], c: '#222222' }; mk(d, -0.05); mk(d, 0.05); }
  else if (kind === 'smile') mk({ n: 'mouth', s: 'smile', z: [0.16, 0.03, 0.16], o: [0, 0, 0], r: [-90, 0, 0], c: '#7a2b2b' }, 0);
  else if (kind === 'open') mk({ n: 'mouth', s: 'ball', z: [0.1, 0.08, 0.04], o: [0, 0, 0], r: [0, 0, 0], c: '#5a1f1f' }, 0);
  else if (kind === 'teeth') mk({ n: 'mouth', s: 'slab', z: [0.15, 0.05, 0.03], o: [0, 0, 0], r: [0, 0, 0], c: '#ffffff' }, 0);
  app.commit();
}

// ---------- sheets
function addSheet() {
  openSheet('Add clay', [
    label('Clay'),
    grid(ADD.map((a) => tile(a.icon, a.word, () => { closeSheet(); addPiece(a); }))),
    label('Faces'),
    grid(FACES.map((f) => tile(f.icon, f.word, () => { closeSheet(); st.face = f.id; setTool('face'); toast(f.icon + ' Tap your clay!'); }))),
  ]);
}

export function brickSheet(onPick, cat = 'figures') {
  const tabs = BRICK_CATS.map(([id, icon, word]) => btn(icon, word, null, { id, on: id === cat }));
  const body = document.createElement('div');
  const show = (c) => {
    const items = lib.bricks.filter((m) => m.cat === 'brick-' + c);
    body.innerHTML = '';
    body.appendChild(grid(items.map((m) => { const t = tile(m.emoji, m.name, () => onPick(m), { cls: 'brick', bar: m.color }); wantThumb(t, m.id); return t; })));
  };
  radio(tabs, show, cat);
  show(cat);
  openSheet('🧱 Brick models', [rowOf(tabs), body], null, { search: true });
}

export function stockGrid(onPick) {
  const out = [jumpChips([['🧱 Bricks', '🧱 Brick models (500) — every piece moves'], ...CATS.map(([, icon, word]) => [icon + ' ' + word, icon + ' ' + word])]),
    label('🧱 Brick models (500) — every piece moves'), grid([tile('🧱', 'Open bricks', () => brickSheet(onPick), { cls: 'big', badge: '500' })])];
  for (const [cat, icon, word] of CATS) {
    out.push(label(icon + ' ' + word));
    out.push(grid(lib.recipes.filter((m) => m.cat === cat).map((m) => { const t = tile(m.emoji, m.name, () => onPick(m)); wantThumb(t, m.id); return t; })));
  }
  return out;
}

function librarySheet() {
  openSheet('Models', stockGrid(async (m) => {
    closeSheet();
    await ensureStock(m.id);
    app.project.bench = stockDef(m.id);
    await app.sync(); app.commit();
    toast(m.emoji + ' ' + m.name + '!');
  }), null, { search: true });
}

export async function boxTiles(onPick, removable) {
  const items = (await store.all('box')).sort((a, b) => b.value.t - a.value.t);
  if (!items.length) return [label('Your Clay Box is empty. Make something and tap 💾 Save!')];
  let removing = false;
  const tiles = items.map((it) => tile('🟠', it.value.def.name, async (t) => {
    if (removing) { await store.del('box', it.key); t.remove(); return; }
    onPick(it.value.def);
  }, { img: it.value.thumb }));
  const out = [grid(tiles)];
  if (removable) out.unshift(rowOf([btn('🗑️', 'Remove', (b) => { removing = !removing; b.classList.toggle('on', removing); })]));
  return out;
}

async function boxSheet() {
  const save = tile('💾', 'Save', async () => {
    if (!app.bench || !partsOf(app.bench).length) { toast('🟠 Add some clay first!'); return; }
    select(null);
    const view = app.stage.getView();
    app.stage.setView({ t: [0, 0.45, 0], d: 2.6, y: 0.5, p: 0.3 });
    const thumb = app.stage.thumb(96, 96);
    app.stage.setView(view);
    const n = (await store.all('box')).length + 1;
    const def = serializeModel(app.bench); def.name = 'Clay ' + n; def.emoji = '🟠';
    await store.put('box', uid('b'), { def, thumb, t: Date.now() });
    closeSheet(); toast('📦 Saved in your Clay Box!');
  }, { cls: 'big' });
  const count = (await store.all('box')).length;
  openSheet('My Clay Box (' + count + ')', [rowOf([save]), label('Tap to make more'), ...(await boxTiles(async (def) => {
    closeSheet(); app.project.bench = JSON.parse(JSON.stringify(def)); await app.sync(); app.commit(); toast('🟠 Ready!');
  }, true))]);
}

// ---------- tools
function setTool(t) {
  st.tool = t; st.stickFrom = null;
  document.querySelectorAll('#tools .btn').forEach((b) => b.classList.toggle('on', b.dataset.id === t));
  if (t === 'sculpt') {
    setOptions([
      optLabel('Sculpt'),
      ...radio(BRUSHES.map((b) => btn(b.icon, b.word, null, { id: b.id })), (id) => { st.brush = id; }, st.brush),
      slider('●', st.size, (v) => { st.size = v; }),
      btn('🪞', 'Mirror', (b) => { st.mirror = !st.mirror; b.classList.toggle('on', st.mirror); }, { on: st.mirror }),
    ]);
  } else if (t === 'paint') {
    setOptions([optLabel('Paint'), ...swatches((c) => { st.color = c; if (st.sel) { paint(st.sel, c); app.commit(); } }, st.color)]);
  } else setOptions([]);
}

function tools() {
  const T = (id, icon, word) => btn(icon, word, () => setTool(id), { id });
  setTools([
    btn('📚', 'Models', librarySheet),
    btn('➕', 'Add', addSheet),
    T('move', '✋', 'Move'), T('squish', '🫓', 'Squish'), T('stretch', '📏', 'Stretch'), T('twist', '🌀', 'Twist'),
    T('stick', '🧲', 'Stick'), T('sculpt', '👆', 'Sculpt'), T('paint', '🎨', 'Paint'), T('copy', '📋', 'Copy'), T('delete', '🗑️', 'Delete'),
    btn('📦', 'Box', boxSheet),
    btn('🆕', 'New', () => { select(null); app.project.bench = { name: 'My clay', emoji: '🟠', parts: [] }; app.sync().then(() => app.commit()); toast('🆕 Fresh clay!'); }),
  ]);
  setTool(st.tool === 'face' ? 'move' : st.tool);
}

// ---------- touch
const drag = { mesh: null, plane: new THREE.Plane(), last: null };
function stroke(info) {
  const hit = pick(info); if (!hit) return;
  const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
  const ms = meshes(), r = 0.04 + st.size * 0.3;
  dab(ms, st.brush, hit.point, n, r, 0.5);
  if (st.mirror && Math.abs(hit.point.x) > r * 0.3) dab(ms, st.brush, new THREE.Vector3(-hit.point.x, hit.point.y, hit.point.z), new THREE.Vector3(-n.x, n.y, n.z), r, 0.5);
  refreshNormals(ms);
}

const handler = {
  onDown(info) {
    if (!['move', 'squish', 'stretch', 'twist', 'sculpt'].includes(st.tool)) return false;
    const hit = pick(info); if (!hit) return false;
    drag.mesh = hit.object;
    if (st.tool === 'move') {
      const camDir = app.stage.camera.getWorldDirection(new THREE.Vector3());
      drag.plane.setFromNormalAndCoplanarPoint(camDir, hit.point);
      drag.last = hit.point.clone();
    }
    return true;
  },
  onDragStart() { if (st.tool !== 'sculpt') select(drag.mesh); },
  onDrag(info) {
    const m = drag.mesh; if (!m) return;
    if (st.tool === 'sculpt') return stroke(info);
    if (st.tool === 'move') {
      const p = app.stage.rayPlane(info.x, info.y, drag.plane); if (!p) return;
      const a = m.parent.worldToLocal(drag.last.clone()), b = m.parent.worldToLocal(p.clone());
      m.position.add(b.sub(a)); drag.last = p;
    } else if (st.tool === 'squish') {
      const k = Math.exp(info.dy * 0.006);
      m.scale.y = THREE.MathUtils.clamp(m.scale.y / k, 0.15, 6); m.scale.x = THREE.MathUtils.clamp(m.scale.x * Math.sqrt(k), 0.15, 6); m.scale.z = THREE.MathUtils.clamp(m.scale.z * Math.sqrt(k), 0.15, 6);
    } else if (st.tool === 'stretch') {
      m.scale.y = THREE.MathUtils.clamp(m.scale.y * Math.exp(-info.dy * 0.006), 0.15, 6);
      m.scale.x = THREE.MathUtils.clamp(m.scale.x * Math.exp(info.dx * 0.006), 0.15, 6);
    } else if (st.tool === 'twist') {
      const up = new THREE.Vector3(0, 1, 0), right = new THREE.Vector3().setFromMatrixColumn(app.stage.camera.matrixWorld, 0);
      rotWorld(m, up, info.dx * 0.012); rotWorld(m, right, info.dy * 0.012);
    }
  },
  onDragEnd() {
    if (st.tool === 'sculpt') finishStroke(meshes());
    drag.mesh = null; app.commit();
  },
  onTap(info) {
    const hit = pick(info);
    const m = hit && hit.object;
    if (st.tool === 'face') { if (m) { addFace(st.face, hit); } else toast('👆 Tap on your clay'); return; }
    if (st.tool === 'sculpt') { if (m) { stroke(info); finishStroke(meshes()); app.commit(); } return; }
    if (!m) {
      if (st.tool === 'stick' && st.stickFrom) { app.bench.attach(st.stickFrom); st.stickFrom = null; select(null); app.commit(); toast('✂️ Unstuck!'); return; }
      return select(null);
    }
    if (st.tool === 'paint') { paint(m, st.color); select(m); app.commit(); return; }
    if (st.tool === 'delete') { select(null); m.parent.remove(m); app.commit(); toast('🗑️'); return; }
    if (st.tool === 'copy') {
      const rec = serializeModel({ userData: { def: {} }, children: [m] }).parts[0];
      const rename = (r) => { r.n = name(r.n.replace(/\d+$/, '')) + (st.n++); (r.k || []).forEach(rename); };
      rename(rec);
      const c = buildPart(rec); c.position.x += 0.2; m.parent.add(c); select(c); app.commit(); toast('📋 Copied!'); return;
    }
    if (st.tool === 'stick') {
      if (!st.stickFrom) { st.stickFrom = m; select(m); toast('🧲 Now tap where to stick it'); return; }
      if (m === st.stickFrom || isInside(m, st.stickFrom)) { toast('🧲 Tap a different piece'); return; }
      m.attach(st.stickFrom); st.stickFrom = null; select(null); app.commit(); toast('🧲 Stuck together!'); return;
    }
    select(m);
  },
};
function isInside(a, b) { let p = a.parent; while (p) { if (p === b) return true; p = p.parent; } return false; }
const qtmp = new THREE.Quaternion();
function rotWorld(obj, axisW, ang) {
  const pq = obj.parent.getWorldQuaternion(new THREE.Quaternion());
  const axisL = axisW.clone().applyQuaternion(pq.invert()).normalize();
  obj.quaternion.premultiply(qtmp.setFromAxisAngle(axisL, ang));
}

export default {
  id: 'make', title: '🖐️ Make',
  async enter(a) {
    app = a;
    a.world.root.visible = false; a.world.sky.visible = false; if (a.world.weather) a.world.weather.visible = false;
    a.actorsRoot.visible = false; a.benchRoot.visible = true; a.board.visible = true;
    a.stage.scene.background = new THREE.Color('#f3dcc0'); a.stage.scene.fog = null;
    applyTime(a.stage.lights, 'day', '#ffffff');
    a.stage.setView({ t: [0, 0.45, 0], d: 3.2, y: 0.5, p: 0.35 });
    a.stage.handler = handler;
    tools();
  },
  exit(a) {
    select(null);
    a.world.root.visible = true; a.world.sky.visible = true; if (a.world.weather) a.world.weather.visible = true;
    a.actorsRoot.visible = true; a.benchRoot.visible = false; a.board.visible = false;
    a.stage.scene.background = null; a.world.applyLook();
    setOptions([]);
  },
  refresh() { st.sel = null; st.stickFrom = null; },
  nudge,
};
