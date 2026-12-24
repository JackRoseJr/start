// MAKE: stock friends, paper shapes, real folding, finger bending, paint, faces.
import * as THREE from 'three';
import { PALETTE, materials, shapesGeometry, finish } from './paper.js';
import { SHAPES, buildCreation, newPiece, stockCreation, sheetMesh, vkey } from './models.js';
import { corners, isUsefulFold } from './fold.js';
import { button, row, slider, sheet, closeSheet, toast, creationThumb, brickButton, el } from './ui.js';
import { put, clone } from './state.js';
import { sound } from './audio.js';

const FOLD_CAM = { t: [0, 1.2, 0], theta: 0, phi: Math.PI / 2, dist: 5.6 };
const CATS = ['People', 'Animals', 'Monsters', 'Vehicles', 'Food', 'Trees', 'Houses', 'Stuff', 'Scenery'];
const FACES = { eye: ['👁️', 'Eye'], sleepy: ['😌', 'Sleepy'], dot: ['⚫', 'Dot'], smile: ['🙂', 'Smile'], open: ['😮', 'Wow'], teeth: ['😁', 'Teeth'] };
const BENDS = { push: ['👇', 'Push'], pull: ['👆', 'Pull'], smooth: ['🫳', 'Smooth'], pinch: ['🤏', 'Pinch'], flatten: ['⬇️', 'Flat'] };

export class Make {
  constructor(app) {
    this.app = app;
    this.tool = 'move';
    this.sel = 0;
    this.color = PALETTE[0];
    this.face = 'eye';
    this.bend = 'pull';
    this.size = 0.45;
    this.mirror = true;
    this.cam = { t: [0, 1.2, 0], theta: 0.45, phi: 1.2, dist: 6.5 };
    this.group = new THREE.Group();
    const table = new THREE.Mesh(shapesGeometry([['prism', '#cbb894', [0, -0.12, 0], [5, 0.2, 5], [0, 0, 0], { n: 24 }]]), materials().paper);
    table.receiveShadow = true;
    this.table = table;
    this.group.add(table);
    this.group.visible = false;
    app.engine.scene.add(this.group);
    this.outline = new THREE.BoxHelper(table, 0xff8a00);
    this.outline.raycast = () => {};
    this.group.add(this.outline);
  }

  get draft() { return this.app.doc.draft; }
  get piece() { return this.draft.pieces[this.sel]; }
  get folding() { return this.tool === 'fold' && this.piece?.kind === 'fold'; }

  enter() {
    this.group.visible = true;
    this.app.engine.setCam(this.folding ? FOLD_CAM : this.cam);
    this.refresh();
  }

  exit() {
    if (!this.folding) this.cam = this.app.engine.getCam();
    this.group.visible = false;
  }

  refresh() {
    this.sel = Math.max(0, Math.min(this.sel, this.draft.pieces.length - 1));
    this.rebuild();
    this.tools();
    this.tray();
  }

  rebuild() {
    if (this.obj) this.group.remove(this.obj);
    this.preview = null;
    let def = this.draft;
    if (this.folding) {
      def = { pieces: [{ ...this.piece, p: [0, 1.2, 0], r: [0, 0, 0], s: [1, 1, 1], twist: 0 }], stickers: [] };
    } else if (this.tool === 'bend' && this.piece) {
      def = { ...def, pieces: def.pieces.map((p, i) => (i === this.sel ? { ...p, bendable: true } : p)) };
    }
    this.obj = buildCreation(this.app.library, def);
    this.group.add(this.obj);
    this.table.visible = !this.folding;
    this.mark();
  }

  holder() { return this.obj.children.find((c) => c.userData.piece === (this.folding ? 0 : this.sel)); }

  mark() {
    const h = !this.folding && this.draft.pieces.length > 1 && !['bend', 'face'].includes(this.tool) && this.holder();
    this.outline.visible = !!h;
    if (h) { this.obj.updateMatrixWorld(true); this.outline.setFromObject(h); }
  }

  pick(tool) {
    const was = this.folding;
    if (tool === 'fold') {
      if (this.piece?.kind !== 'fold') {
        const found = this.draft.pieces.findIndex((p) => p.kind === 'fold');
        if (found >= 0) this.sel = found;
        else this.addPiece('sheet');
      }
    }
    if (!was && tool === 'fold') this.cam = this.app.engine.getCam();
    this.tool = tool;
    if (this.folding) this.app.engine.setCam(FOLD_CAM);
    else if (was) this.app.engine.setCam(this.cam);
    this.refresh();
  }

  tools() {
    const t = (id, icon, word, fn) => button(icon, word, fn || (() => this.pick(id)), { id: 'make-' + id, on: this.tool === id });
    row('#tools', [
      t('add', '➕', 'Add', () => this.library()),
      t('go', '🎬', 'Use', () => this.use()),
      t('move', '✋', 'Move'),
      t('fold', '📄', 'Fold'),
      t('paint', '🎨', 'Paint'),
      t('face', '👀', 'Face'),
      t('turn', '🔄', 'Turn'),
      t('big', '🔍', 'Big'),
      t('squish', '🥞', 'Squish'),
      t('stretch', '↔️', 'Stretch'),
      t('twist', '🌀', 'Twist'),
      t('bend', '👇', 'Bend'),
      t('stick', '🧷', 'Stick', () => this.stick()),
      t('copy', '👯', 'Copy', () => this.copy()),
      t('trash', '🗑️', 'Trash', () => this.trash()),
      t('keep', '💾', 'Keep', () => this.keep()),
      t('new', '✨', 'New', () => this.clear()),
    ]);
  }

  tray() {
    let items = [];
    if (!this.draft.pieces.length) {
      items = [el('div', 'hint', 'Tap Add or Fold 👇')];
    } else if (this.tool === 'paint') {
      items = PALETTE.map((c, i) => button('', '', () => this.paint(c), { color: c, label: 'color ' + (i + 1), on: c === this.color, cls: 'chip', id: 'color-' + i }));
    } else if (this.tool === 'face') {
      items = Object.entries(FACES).map(([k, [icon, word]]) => button(icon, word, () => { this.face = k; this.tray(); }, { on: this.face === k, id: 'face-' + k }));
    } else if (this.tool === 'bend') {
      items = Object.entries(BENDS).map(([k, [icon, word]]) => button(icon, word, () => { this.bend = k; this.tray(); }, { on: this.bend === k, id: 'bend-' + k }));
      items.push(slider('🔘', this.size, 0.15, 1, (v) => { this.size = v; }),
        button('🪞', 'Mirror', () => { this.mirror = !this.mirror; this.tray(); }, { on: this.mirror, id: 'bend-mirror' }));
    } else if (this.folding) {
      items = [
        el('div', 'hint', '👆 Drag a corner'),
        button('⛺', 'Pop up', () => this.popUp(), { id: 'fold-pop', on: this.piece.folds.at(-1)?.deg < 180 }),
        button('⬜', 'Flat', () => this.flatten(), { id: 'fold-flat' }),
        button('✅', 'Done', () => this.pick('move'), { id: 'fold-done' }),
      ];
    }
    row('#tray', items);
  }

  addPiece(ref, from) {
    const d = this.draft;
    if (from) {
      const base = d.pieces.length;
      d.pieces.push(...clone(from.pieces));
      d.stickers.push(...(from.stickers || []).map((s) => ({ ...clone(s), piece: s.piece + base })));
      this.sel = base;
    } else {
      const piece = ref === 'sheet'
        ? newPiece('fold', 'sheet', { color: this.color, folds: [], p: [0, 1.1, 0] })
        : newPiece('shape', ref, { p: [0, 0.8, 0] });
      // new pieces land beside what is already there
      const n = d.pieces.length;
      if (n) piece.p = [((n % 2) * 2 - 1) * 1.2, piece.p[1], 0.15 * n];
      d.pieces.push(piece);
      this.sel = d.pieces.length - 1;
    }
  }

  library() {
    const app = this.app;
    const choose = (fn) => () => { closeSheet(); fn(); sound('pop'); this.tool = 'move'; this.app.engine.setCam(this.cam); this.refresh(); this.frame(); app.commit(); };
    const shapes = Object.entries(SHAPES).map(([k, s]) => button(s.icon, s.name, choose(() => this.addPiece(k)), { id: 'shape-' + k }));
    const sections = [{ title: 'Paper', items: shapes }];
    if (app.box.length) {
      sections.push({ title: 'My Paper Box', items: app.box.map((b) => button('', b.name, choose(() => this.addPiece(null, b.def)), { img: creationThumb(app, b.def), id: 'box-' + b.id })) });
    }
    sections.push({ items: [brickButton(app, (def) => choose(() => this.addPiece(null, def))())] });
    for (const cat of CATS) {
      sections.push({
        title: cat,
        items: app.library.list().filter((r) => r.cat === cat).map((r) => button('', r.name,
          choose(() => this.addPiece(null, stockCreation(r))), { img: creationThumb(app, stockCreation(r)), id: 'model-' + r.id })),
      });
    }
    sheet('Add', sections, { search: true });
  }

  // Step the camera back far enough to see the whole creation.
  frame() {
    const box = new THREE.Box3().setFromObject(this.obj);
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
    this.cam = { ...this.app.engine.getCam(), t: [c.x, c.y, c.z], dist: Math.max(5.5, Math.max(size.x * 1.8, size.y * 1.3) + size.z) };
    this.app.engine.setCam(this.cam);
  }

  need() {
    if (this.piece) return true;
    toast('Tap Add first! ➕');
    return false;
  }

  use() {
    if (!this.need()) return;
    const def = clone(this.draft);
    // centre it so it turns around its own middle on stage
    const mid = def.pieces.reduce((a, p) => [a[0] + p.p[0] / def.pieces.length, a[1] + p.p[2] / def.pieces.length], [0, 0]);
    for (const p of def.pieces) { p.p[0] -= mid[0]; p.p[2] -= mid[1]; }
    this.tool = 'move';
    this.app.setMode('animate');
    this.app.addActor(def);
    this.app.mode.refresh();
    sound('tada');
  }

  keep() {
    if (!this.need()) return;
    const def = clone(this.draft);
    this.app.box.push({ id: this.app.store.id(), name: def.pieces.length === 1 && def.pieces[0].kind === 'stock' ? def.name : `Fold ${this.app.box.length + 1}`, def });
    if (def.pieces.length === 1 && def.pieces[0].kind === 'stock') {
      this.app.box.at(-1).name = this.app.library.nameOf(def.pieces[0].ref) || 'Friend';
    }
    put('box', this.app.box);
    this.app.commit();
    sound('tada');
    toast('Saved in My Paper Box! 📦');
  }

  clear() {
    this.draft.pieces = [];
    this.draft.stickers = [];
    this.tool = 'move';
    this.app.engine.setCam(this.cam);
    this.refresh();
    this.app.commit();
  }

  copy() {
    if (!this.need()) return;
    const p = clone(this.piece);
    p.p[0] += 0.7;
    const from = this.sel;
    this.draft.pieces.push(p);
    this.sel = this.draft.pieces.length - 1;
    this.draft.stickers.push(...this.draft.stickers.filter((s) => s.piece === from).map((s) => ({ ...clone(s), piece: this.sel })));
    this.rebuild();
    this.app.commit();
    sound('pop');
  }

  trash() {
    if (!this.need()) return;
    const i = this.sel;
    this.draft.pieces.splice(i, 1);
    this.draft.stickers = this.draft.stickers.filter((s) => s.piece !== i).map((s) => ({ ...s, piece: s.piece > i ? s.piece - 1 : s.piece }));
    this.sel = Math.max(0, i - 1);
    if (this.folding === false && this.tool === 'fold') this.tool = 'move';
    this.refresh();
    this.app.commit();
    sound('whoosh');
    this.app.undoable('Piece thrown away');
  }

  // Slide the chosen piece over until it touches its nearest neighbour.
  stick() {
    if (this.draft.pieces.length < 2) return toast('Add another piece first! ➕');
    this.obj.updateMatrixWorld(true);
    const centre = (g) => new THREE.Box3().setFromObject(g).getCenter(new THREE.Vector3());
    const mine = this.holder(), from = centre(mine);
    const others = this.obj.children.filter((c) => c !== mine && c.userData.piece !== undefined);
    others.sort((a, b) => centre(a).distanceTo(from) - centre(b).distanceTo(from));
    const target = centre(others[0]);
    const dir = target.clone().sub(from).normalize();
    const surface = (origin, direction, object) => new THREE.Raycaster(origin, direction).intersectObject(object, true).find((h) => h.object.isMesh);
    const theirs = surface(from, dir, others[0]);
    const back = surface(from.clone().addScaledVector(dir, 20), dir.clone().negate(), mine);
    const gap = theirs ? theirs.distance : from.distanceTo(target);
    const half = back ? back.point.distanceTo(from) : 0.2;
    const move = dir.multiplyScalar(gap - half * 0.8);
    this.piece.p = this.piece.p.map((v, k) => v + move.getComponent(k));
    this.rebuild();
    this.app.commit();
    sound('pop');
  }

  paint(color, part) {
    this.color = color;
    const p = this.piece;
    if (p) {
      if (part && p.kind !== 'fold') p.colors = { ...p.colors, [part]: color };
      else { p.color = color; p.colors = {}; }
      this.rebuild();
      this.app.commit();
    }
    this.tray();
  }

  popUp() {
    const last = this.piece.folds.at(-1);
    if (!last) return toast('Make a fold first! 👆');
    last.deg = (last.deg ?? 180) < 180 ? 180 : 100;
    this.rebuild();
    this.tray();
    this.app.commit();
    sound('rustle');
  }

  flatten() {
    this.piece.folds = [];
    this.rebuild();
    this.tray();
    this.app.commit();
    sound('rustle');
  }

  // ---------- touch ----------
  sheetPoint(p) {
    const hit = this.app.engine.onPlane(p, new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1.2, 0));
    return hit && [hit.x, hit.y - 1.2];
  }

  snap(pt) {
    let best = pt, d = 0.17;
    for (const c of [...corners(this.piece.folds), [0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const k = Math.hypot(c[0] - pt[0], c[1] - pt[1]);
      if (k < d) { d = k; best = [c[0], c[1]]; }
    }
    return best.map((v) => Math.round(v * 1000) / 1000);
  }

  foldDrag(p) {
    const start = this.sheetPoint(p);
    if (!start || Math.max(Math.abs(start[0]), Math.abs(start[1])) > 1.35) return null;
    const a = this.snap(start);
    let fold = null;
    const clear = () => {
      if (this.preview) this.group.remove(this.preview);
      this.preview = null;
      this.obj.visible = true;
    };
    return {
      move: (q) => {
        const pt = this.sheetPoint(q);
        if (!pt) return;
        clear();
        const b = this.snap(pt);
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.2 || !isUsefulFold(this.piece.folds, { a, b })) { fold = null; return; }
        fold = { a, b };
        const folds = [...this.piece.folds.map((f) => ({ ...f, deg: 180 })), fold];
        this.preview = sheetMesh({ ...this.piece, folds }, folds.length - 0.25);
        this.preview.position.set(0, 1.2, 0);
        this.group.add(this.preview);
        this.obj.visible = false;
      },
      up: () => {
        clear();
        if (!fold) return;
        for (const f of this.piece.folds) delete f.deg;
        this.piece.folds.push(fold);
        this.rebuild();
        this.tray();
        this.app.commit();
        sound('rustle');
        this.app.emit('folded');
      },
      cancel: clear,
    };
  }

  down(p) {
    if (this.folding) return this.foldDrag(p);
    const hit = this.app.engine.hit(p, [this.obj]);
    if (!hit) return null;
    const { piece: i, sticker } = hit.object.userData;
    if (this.tool === 'face') return this.faceDrag(hit, sticker);
    if (this.tool === 'paint') return { up: (q, moved) => { if (!moved) { this.sel = i; this.paint(this.color, hit.object.userData.part); } } };
    if (this.tool === 'bend') {
      if (i !== this.sel) { this.sel = i; this.rebuild(); return { move: () => {} }; }
      return this.bendDrag(p, hit);
    }
    this.sel = i;
    this.mark();
    const piece = this.piece, engine = this.app.engine;
    const holder = this.holder();
    const start = clone(piece);
    const normal = engine.camera.getWorldDirection(new THREE.Vector3()).negate();
    const grab = engine.onPlane(p, normal, hit.point);
    let changed = false;
    return {
      move: (q) => {
        changed = true;
        const dx = (q.x - p.x) / 120, dy = (p.y - q.y) / 120;
        const k = (v) => Math.max(0.2, Math.min(4, v));
        if (this.tool === 'turn') { piece.r[1] = start.r[1] + dx * 1.6; piece.r[0] = start.r[0] - dy * 1.6; }
        else if (this.tool === 'big') piece.s = start.s.map((v) => k(v * Math.exp((dx + dy) * 0.6)));
        else if (this.tool === 'squish') {
          const f = Math.exp(dy * 0.8);
          piece.s = [k(start.s[0] / Math.sqrt(f)), k(start.s[1] * f), k(start.s[2] / Math.sqrt(f))];
        } else if (this.tool === 'stretch') {
          piece.s = [k(start.s[0] * Math.exp(dx * 0.8)), k(start.s[1] * Math.exp(dy * 0.8)), start.s[2]];
        } else if (this.tool === 'twist') piece.twist = Math.max(-4, Math.min(4, (start.twist || 0) + dx * 2));
        else {
          const now = engine.onPlane(q, normal, hit.point);
          if (!grab || !now) return;
          piece.p = [start.p[0] + now.x - grab.x, Math.max(-0.3, start.p[1] + now.y - grab.y), start.p[2] + now.z - grab.z];
        }
        if (this.tool === 'twist') this.rebuild();
        else {
          const h = this.holder() || holder;
          h.position.set(...piece.p);
          h.rotation.set(...piece.r);
          h.scale.set(...piece.s);
          this.mark();
        }
      },
      up: () => { if (changed) this.app.commit(); else this.mark(); },
      cancel: () => { Object.assign(piece, start); this.rebuild(); },
    };
  }

  faceDrag(hit, sticker) {
    return {
      up: (q, moved) => {
        if (moved) return;
        if (sticker !== undefined) this.draft.stickers.splice(sticker, 1); // tap a face to peel it off
        else {
          const target = hit.object.parent;
          const local = target.worldToLocal(hit.point.clone());
          const n = hit.face.normal.clone();
          local.addScaledVector(n, 0.012);
          const r = (v) => Math.round(v * 1000) / 1000;
          this.draft.stickers.push({ kind: this.face, piece: hit.object.userData.piece, part: hit.object.userData.part, p: local.toArray().map(r), n: n.toArray().map(r), size: 1 });
        }
        this.rebuild();
        this.app.commit();
        sound('pop');
      },
    };
  }

  bendDrag(p, hit) {
    const piece = this.piece, holder = this.holder();
    let changed = false;
    const apply = (h) => {
      holder.updateMatrixWorld(true);
      const at = holder.worldToLocal(h.point.clone());
      const n = h.face.normal.clone().transformDirection(h.object.matrixWorld)
        .transformDirection(holder.matrixWorld.clone().invert());
      const radius = this.size / Math.max(0.2, (piece.s[0] + piece.s[1] + piece.s[2]) / 3);
      const spots = [[at, n]];
      if (this.mirror) spots.push([at.clone().setX(-at.x), n.clone().setX(-n.x)]);
      holder.traverse((mesh) => {
        const keys = mesh.isMesh && mesh.geometry.userData.keys;
        if (!keys || mesh.userData.sticker !== undefined) return;
        const offset = holder.worldToLocal(mesh.getWorldPosition(new THREE.Vector3()));
        const a = mesh.geometry.attributes.position;
        const near = new Map();
        if (this.bend === 'smooth') { // average of the neighbours of every shared corner
          for (let t = 0; t < a.count; t += 3) {
            for (let c = 0; c < 3; c++) {
              const e = near.get(keys[t + c]) || [0, 0, 0, 0];
              for (const o of [(c + 1) % 3, (c + 2) % 3]) {
                e[0] += a.getX(t + o); e[1] += a.getY(t + o); e[2] += a.getZ(t + o); e[3]++;
              }
              near.set(keys[t + c], e);
            }
          }
        }
        const moves = new Map();
        for (let i = 0; i < a.count; i++) {
          if (moves.has(keys[i])) continue;
          const v = new THREE.Vector3().fromBufferAttribute(a, i);
          const inPiece = v.clone().add(offset);
          const d = new THREE.Vector3();
          for (const [c, dir] of spots) {
            const dist = inPiece.distanceTo(c);
            if (dist >= radius) continue;
            const w = (1 - dist / radius) ** 2;
            if (this.bend === 'push') d.addScaledVector(dir, -0.045 * w);
            if (this.bend === 'pull') d.addScaledVector(dir, 0.045 * w);
            if (this.bend === 'pinch') d.addScaledVector(c.clone().sub(inPiece), 0.14 * w);
            if (this.bend === 'flatten') d.addScaledVector(dir, -inPiece.clone().sub(c).dot(dir) * 0.35 * w);
            if (this.bend === 'smooth') {
              const e = near.get(keys[i]);
              d.addScaledVector(new THREE.Vector3(e[0], e[1], e[2]).divideScalar(e[3]).sub(v), Math.min(0.5, w * 2));
            }
          }
          moves.set(keys[i], d);
        }
        let touched = false;
        for (let i = 0; i < a.count; i++) {
          const d = moves.get(keys[i]);
          if (d.lengthSq() < 1e-8) continue;
          a.setXYZ(i, a.getX(i) + d.x, a.getY(i) + d.y, a.getZ(i) + d.z);
          touched = true;
        }
        if (!touched) return;
        changed = true;
        piece.dents ||= {};
        const store = (piece.dents[mesh.userData.part] ||= {});
        for (const [key, d] of moves) {
          if (d.lengthSq() < 1e-8) continue;
          const old = store[key] || [0, 0, 0];
          store[key] = old.map((v, k) => Math.round((v + d.getComponent(k)) * 1000) / 1000);
        }
        a.needsUpdate = true;
        finish(mesh.geometry);
      });
    };
    apply(hit);
    let lastAt = 0;
    return {
      move: (q) => {
        const now = performance.now();
        if (now - lastAt < 40) return;
        lastAt = now;
        const h = this.app.engine.hit(q, [holder]);
        if (h && h.object.userData.sticker === undefined) apply(h);
      },
      up: () => { if (changed) this.app.commit(); },
      cancel: () => { if (changed) this.app.commit(); },
    };
  }

  tap() {}
}
