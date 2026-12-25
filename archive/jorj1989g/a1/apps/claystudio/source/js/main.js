// Clay Studio: boot, project state, modes, undo/redo, autosave.
import { THREE } from './three-loader.js';
import { Stage } from './stage.js';
import { World, loadMapIndex, loadMap } from './world.js';
import { loadLibrary, ensureMany, buildModel, setPose, getPose, serializeModel, stockDef, ensureStock, lib } from './models.js';
import { clayMaterial } from './clay.js';
import { History } from './history.js';
import * as store from './store.js';
import { $, toast, closeSheet, enhanceRow } from './ui.js';
import make from './make.js';
import set from './set.js';
import animate from './animate.js';
import share from './share.js';
import d2 from './mode2d.js';
import { startTutorial } from './tutorial.js';
import { newProject } from './project.js';
import { TextLayer } from './text.js';
import { initShell, showPause, hidePause, pauseOpen, settings } from './shell.js';

const MODES = { make, set, animate, share, d2 };


class App {
  constructor() {
    this.listeners = {};
    this.mode = null;
    this.history = new History(60);
    this.views = {};
  }

  on(ev, f) { (this.listeners[ev] = this.listeners[ev] || []).push(f); }
  off(ev, f) { this.listeners[ev] = (this.listeners[ev] || []).filter((x) => x !== f); }
  emit(ev, d) { for (const f of this.listeners[ev] || []) f(d); }

  async boot() {
    this.stage = new Stage($('#view'));
    await loadLibrary();
    this.mapIndex = await loadMapIndex();
    this.world = new World(this.stage);
    this.actorsRoot = new THREE.Group(); this.actorsRoot.name = 'actors'; this.stage.scene.add(this.actorsRoot);
    this.benchRoot = new THREE.Group(); this.benchRoot.name = 'bench'; this.stage.scene.add(this.benchRoot);
    this.board = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.7, 0.12, 48), clayMaterial('#e9d3b4'));
    this.board.position.y = -0.06; this.board.receiveShadow = true; this.board.userData.noPick = true; this.board.visible = false;
    this.stage.scene.add(this.board);
    this.actors = new Map();
    this.bench = null;
    this.texts = new TextLayer(this);
    this.$ready = true;
    this.bindKeys();

    let saved = await store.get('kv', 'autosave');
    let project = null;
    try { project = saved ? JSON.parse(saved) : null; } catch (e) { project = null; }
    if (!project || !project.map) project = newProject(await loadMap('farm'));
    try { await this.load(project, true); } catch (e) {
      console.warn('autosave unreadable, starting fresh', e);
      await this.load(newProject(await loadMap('farm')), true);
    }

    document.querySelectorAll('.tab[data-mode]').forEach((t) => t.addEventListener('click', () => this.setMode(t.dataset.mode)));
    $('#undo').addEventListener('click', () => this.undo());
    $('#redo').addEventListener('click', () => this.redo());
    $('#sheetClose').addEventListener('click', closeSheet);
    $('#sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet') closeSheet(); });
    store.persist();
    $('#foldBtn').addEventListener('click', () => this.setFolded(!document.body.classList.contains('folded')));
    $('#hideBtn').addEventListener('click', () => this.setHidden(true));
    $('#showUI').addEventListener('click', () => this.setHidden(false));
    if (localStorage.getItem('clay-folded')) this.setFolded(true);
    $('#snap').addEventListener('click', () => this.mode && this.mode.snap && this.mode.snap());
    const place = () => { const b = $('#bottom').getBoundingClientRect(), y = (window.innerHeight - b.top + 12) + 'px'; $('#snap').style.bottom = y; $('#dpad').style.bottom = y; };
    new ResizeObserver(place).observe($('#bottom')); window.addEventListener('resize', place); place();

    window.__clayBooted = true;
    $('#boot').classList.add('hidden');
    const first = !localStorage.getItem('clay-tutorial-done');
    await this.setMode(first ? 'animate' : (localStorage.getItem('clay-mode') || 'animate'));
    enhanceRow($('#tools')); enhanceRow($('#options')); enhanceRow($('#frames'));
    this.on('change', () => this.updateTitle());
    this.updateTitle();
    initShell(this);
  }

  // ---------- project
  async load(project, resetHistory) {
    this.project = project;
    this.project.voices = this.project.voices || {};
    this.project.texts = this.project.texts || [];
    this.lastMap = null; this.lastBench = null; this.actorJSON = new Map();
    await this.sync();
    const json = JSON.stringify(this.project);
    if (resetHistory) this.history.reset(json); else this.history.push(json);
    this.updateUndo();
    this.save(json);
    if (this.$ready) this.updateTitle();
  }

  /** Make the 3D scene match this.project. */
  async sync() {
    const p = this.project;
    const mapJSON = JSON.stringify(p.map);
    if (mapJSON !== this.lastMap) { this.lastMap = mapJSON; await this.world.setMap(p.map); }
    else { // same map, new object (after undo): keep the world pointing at the live recipe
      this.world.recipe = p.map;
      this.world.props.children.forEach((m, i) => { m.userData.prop = p.map.props[i]; });
    }
    // actors
    await ensureMany(p.actors.map((a) => a.def.stock).filter(Boolean));
    const keep = new Set();
    for (const a of p.actors) {
      keep.add(a.uid);
      const dj = JSON.stringify(a.def);
      let g = this.actors.get(a.uid);
      if (!g || this.actorJSON.get(a.uid) !== dj) {
        if (g) this.actorsRoot.remove(g);
        g = buildModel(a.def); g.userData.uid = a.uid;
        this.actors.set(a.uid, g); this.actorsRoot.add(g); this.actorJSON.set(a.uid, dj);
      }
      setPose(g, a.pose);
    }
    for (const [id, g] of this.actors) if (!keep.has(id)) { this.actorsRoot.remove(g); this.actors.delete(id); this.actorJSON.delete(id); }
    p.texts = p.texts || [];
    this.texts.sync(this.mode && this.mode.id === 'make' ? [] : p.texts);
    // bench
    const bj = JSON.stringify(p.bench);
    if (bj !== this.lastBench) {
      this.lastBench = bj;
      if (this.bench) this.benchRoot.remove(this.bench);
      this.bench = null;
      if (p.bench) { await ensureMany([p.bench.stock].filter(Boolean)); this.bench = buildModel(p.bench); this.benchRoot.add(this.bench); }
    }
    this.stage.dirty = true;
  }

  /** Read live 3D state back into the project (poses, bench). */
  capture() {
    for (const a of this.project.actors) { const g = this.actors.get(a.uid); if (g) a.pose = getPose(g); }
    if (this.bench) { this.project.bench = serializeModel(this.bench); this.lastBench = JSON.stringify(this.project.bench); }
    this.lastMap = JSON.stringify(this.project.map);
    for (const a of this.project.actors) this.actorJSON.set(a.uid, JSON.stringify(a.def));
  }

  /** Call after every change: one undo step + autosave. */
  commit() {
    this.capture();
    const json = JSON.stringify(this.project);
    if (this.history.push(json)) this.save(json);
    this.updateUndo();
    this.emit('change');
  }

  updateTitle() {
    const two = this.mode && this.mode.id === 'd2' && this.project.d2;
    const p = two ? this.project.d2 : this.project, fps = { slow: 6, normal: 12, fast: 18 }[p.speed] || 12, secs = (p.frames.length / fps).toFixed(1);
    $('#projName').textContent = `${two ? '2D cartoon' : (p.name || 'My movie')} · ${p.frames.length} frames · ${secs}s`;
    const c = document.querySelector('#snap .count'); if (c) c.textContent = p.frames.length;
  }

  save(json) {
    if (this.noSave) return; // demo preview on the start page
    clearTimeout(this.saveT);
    this.saveT = setTimeout(() => store.put('kv', 'autosave', json || JSON.stringify(this.project)), 300);
  }

  async restore(json) {
    if (!json) return;
    this.project = JSON.parse(json);
    await this.sync();
    this.save(json);
    this.updateUndo();
    if (this.mode && this.mode.refresh) this.mode.refresh(this);
    this.emit('change');
  }
  async setModeForce(id) { const b = this.busy; this.busy = false; await this.setMode(id); this.busy = b; }
  /** Replace the project without adding an extra undo step (used after loading a demo). */
  async restoreSilently(p) {
    this.project = p; await this.sync(); this.capture();
    const j = JSON.stringify(p); this.history.cur = j; this.save(j); this.updateUndo(); this.emit('change');
  }
  undo() { if (this.onStart) return; const j = this.history.undo(); if (j) { this.restore(j); toast('↩️'); } }
  redo() { const j = this.history.redo(); if (j) { this.restore(j); toast('↪️'); } }
  updateUndo() { $('#undo').disabled = !this.history.canUndo; $('#redo').disabled = !this.history.canRedo; }

  commitSoon() { clearTimeout(this.commitT); this.commitT = setTimeout(() => this.commit(), 350); }

  /** Camera-relative directions on the ground: right and forward. */
  camDirs() {
    const f = this.stage.camera.getWorldDirection(new THREE.Vector3()); f.y = 0;
    if (f.lengthSq() < 1e-6) f.set(0, 0, -1);
    f.normalize();
    return { f, r: new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize() };
  }

  /** Arrow keys / on-screen pad move the selected thing; R snaps a frame. */
  bindKeys() {
    const nudge = (dx, dz, dy, turn) => { if (this.mode && this.mode.nudge && !this.busy) this.mode.nudge(this, dx, dz, dy, turn); };
    window.addEventListener('keydown', (e) => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { if (e.key === 'Escape') { e.target.blur(); closeSheet(); } return; }
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        if (!$('#sheet').classList.contains('hidden')) closeSheet();
        else if (pauseOpen()) hidePause(); else showPause(this);
        return;
      }
      if (this.onStart || pauseOpen()) return;
      if (e.key === 'h' || e.key === 'H') { this.setHidden(!document.body.classList.contains('ui-hidden')); return; }
      if (e.key === 'c' || e.key === 'C') { this.setFolded(!document.body.classList.contains('folded')); return; }
      if (/^[1-5]$/.test(e.key) && !e.ctrlKey && !e.metaKey) { this.setMode(['make', 'set', 'animate', 'share', 'd2'][+e.key - 1]); return; }
      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? this.redo() : this.undo(); }
        if (e.key.toLowerCase() === 'y') { e.preventDefault(); this.redo(); }
        return;
      }
      const k = e.key, up = e.shiftKey;
      const map = { ArrowLeft: [-1, 0, 0, 0], ArrowRight: [1, 0, 0, 0], ArrowUp: up ? [0, 0, 1, 0] : [0, 1, 0, 0], ArrowDown: up ? [0, 0, -1, 0] : [0, -1, 0, 0],
        PageUp: [0, 0, 1, 0], PageDown: [0, 0, -1, 0], q: [0, 0, 0, 1], Q: [0, 0, 0, 1], e: [0, 0, 0, -1], E: [0, 0, 0, -1] };
      if (map[k]) { e.preventDefault(); nudge(...map[k]); return; }
      if (k === 'r' || k === 'R') {
        e.preventDefault();
        if (this.mode && this.mode.snap) this.mode.snap(); else toast('🎬 Go to Animate to snap!');
      }
      if (k === ' ' && this.mode && this.mode.previewPlay) { e.preventDefault(); this.mode.previewPlay(); }
      if (this.mode && this.mode.addSheet) {
        if (k === 'a' || k === 'A') this.mode.addSheet();
        if (k === 'm' || k === 'M') this.mode.magic();
        if (k === 't' || k === 'T') { e.preventDefault(); this.mode.textSheet(); }
      }
    });
    // on-screen pad: hold a button to keep moving
    document.querySelectorAll('#dpad button').forEach((b) => {
      const v = b.dataset.v.split(',').map(Number);
      let t = 0;
      const stop = () => { clearInterval(t); t = 0; };
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); nudge(...v); stop(); t = setInterval(() => nudge(...v), 110); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => b.addEventListener(ev, stop));
    });
  }
  /** Fold the tool bars away, or hide every menu so the whole animation shows. */
  setFolded(on) {
    document.body.classList.toggle('folded', on); localStorage.setItem('clay-folded', on ? '1' : '');
    const b = $('#foldBtn'); b.innerHTML = on ? '<i>⌃</i><b>More</b><span class="key">C</span>' : '<i>⌄</i><b>Less</b><span class="key">C</span>';
    b.title = on ? 'Show the tool bars (C)' : 'Fold the tool bars away (C)';
    window.dispatchEvent(new Event('resize'));
  }
  setHidden(on) {
    document.body.classList.toggle('ui-hidden', on); $('#showUI').classList.toggle('hidden', !on);
    if (on) toast('🙈 Menus hidden — tap 👁️ or press H to bring them back', 2500);
    window.dispatchEvent(new Event('resize'));
  }
  showPad(on) { this.padWanted = on; $('#dpad').classList.toggle('hidden', !(on && settings.pad)); }

  // ---------- modes
  async setMode(id) {
    if (this.busy) return;
    if (this.mode && this.mode.id === id) return;
    closeSheet();
    if (this.mode) { this.views[this.mode.id] = this.stage.getView(); this.mode.exit(this); }
    this.mode = MODES[id] || MODES.animate;
    localStorage.setItem('clay-mode', this.mode.id);
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t.dataset.mode === this.mode.id));
    $('#modeName').textContent = this.mode.title;
    $('#options').innerHTML = '';
    this.stage.handler = null;
    this.showPad(false);
    this.texts.sync(id === 'make' ? [] : (this.project.texts || []));
    document.body.className = document.body.className.replace(/\bmode-\S+/g, '').trim() + ' mode-' + this.mode.id;
    await this.mode.enter(this);
    this.updateTitle();
    if (this.views[this.mode.id]) this.stage.setView(this.views[this.mode.id]);
    this.emit('mode', this.mode.id);
  }
}

const app = new App();
window.clayApp = app;
// used by the art tools (3D cover pictures, world thumbnails) and handy for testing
window.clayKit = { THREE, buildModel, stockDef, ensureStock, lib, loadMap };
app.boot().catch((e) => {
  console.error(e);
  const b = $('#boot');
  b.classList.remove('hidden');
  b.innerHTML = '<div class="boot-blob">🫠</div><b>Oops, the clay got stuck!</b><button class="btn big" onclick="location.reload()"><i>🔄</i><b>Try again</b></button>';
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
