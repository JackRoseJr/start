// SHARE: play, video, picture, GLB in and out, project files.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { prefs } from './prefs.js';
import { button, row, sheet, closeSheet, dialog, ask, toast, creationThumb, el, $ } from './ui.js';
import { get, put, clone } from './state.js';
import { newPiece } from './models.js';
import { audioTrack, sound } from './audio.js';
import { exportMovie, stageSource, canH264 } from './export.js';

const two = (n) => String(n).padStart(2, '0');
export function fileName(what, ext) {
  const d = new Date();
  return `origami-${what}-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.${ext}`;
}

export async function saveFile(blob, name) {
  const file = new File([blob], name, { type: blob.type });
  const touch = matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = el('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  toast('Saved! Look in Downloads 📁');
}

const toB64 = (buf) => {
  let s = '';
  const b = new Uint8Array(buf);
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return btoa(s);
};
const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;

// A copy holding only shapes, colours and part names: easy for Blender and for bringing back.
const plain = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, side: THREE.DoubleSide });
export function cleanCopy(o) {
  const copy = o.isMesh ? new THREE.Mesh(o.geometry, o.material.map && !o.material.bumpMap ? o.material : plain) : new THREE.Group();
  copy.position.copy(o.position);
  copy.quaternion.copy(o.quaternion);
  copy.scale.copy(o.scale);
  if (!o.isMesh && o.userData.part !== undefined) copy.userData.part = o.userData.part;
  for (const child of o.children) if (!child.isLineSegments && child.visible) copy.add(cleanCopy(child));
  return copy;
}

export function exportGlb(object) {
  return new Promise((ok, no) => {
    new GLTFExporter().parse(object, (buf) => ok(new Blob([buf], { type: 'model/gltf-binary' })), no, { binary: true, onlyVisible: true });
  });
}

let making = false;

export function offerMovie(blob, ext) {
  const size = (blob.size / 1048576).toFixed(1) + ' MB';
  const name = fileName('movie', ext);
  const items = [button('⬇️', 'Save', () => { closeSheet(); saveFile(blob, name); }, { id: 'video-save' })];
  const file = new File([blob], name, { type: blob.type });
  if (navigator.canShare?.({ files: [file] })) items.push(button('📤', 'Send', () => navigator.share({ files: [file] }).catch(() => {}), { id: 'video-send' }));
  const sections = [{ items }];
  if (ext === 'mp4') { // watch it before saving
    const video = el('video', 'preview');
    Object.assign(video, { src: URL.createObjectURL(blob), controls: true, playsInline: true, loop: true });
    sections.unshift({ items: [video], list: true });
  }
  sheet(`Your ${ext.toUpperCase()} movie (${size})`, sections);
}

// Shared by the 3D and 2D studios.
export async function makeMovie(source, format) {
  if (making) return;
  making = true;
  const progress = { stopped: false };
  const bar = el('progress');
  bar.max = 1;
  const percent = el('b', 'percent', '0%');
  const eta = el('span', 'eta', 'Starting…');
  const box = el('div', 'ask');
  box.append(el('div', 'big', '🎞️'), el('h2', '', `Making your ${format.toUpperCase()}…`), bar, percent, eta, button('✖️', 'Stop', () => { progress.stopped = true; }, { id: 'export-stop' }));
  dialog('Making your movie', box);
  const began = performance.now();
  progress.set = (v) => {
    bar.value = v;
    percent.textContent = Math.round(v * 100) + '%';
    const left = (performance.now() - began) / 1000 * (1 - v) / Math.max(v, 0.01);
    eta.textContent = v > 0.08 ? `About ${Math.max(1, Math.round(left))} seconds left` : 'Starting…';
  };
  const leaving = (e) => e.preventDefault(); // closing now would lose the file
  window.addEventListener('beforeunload', leaving);
  const lock = await navigator.wakeLock?.request('screen').catch(() => null); // keep the screen on
  try {
    const blob = await exportMovie(source, format, progress);
    closeSheet();
    if (blob) offerMovie(blob, format);
    else toast('This phone can’t make that. Try AVI 📼');
  } catch (e) {
    closeSheet();
    if (e.message !== 'stopped') { console.warn(e); toast('That didn’t work. Try AVI 📼'); }
  } finally {
    making = false;
    window.removeEventListener('beforeunload', leaving);
    lock?.release().catch(() => {});
  }
}

export class Share {
  constructor(app) {
    this.app = app;
    this.panel = $('#panel');
    const b = (icon, word, fn, id) => button(icon, word, fn, { id: 'share-' + id });
    const group = (title, ...buttons) => {
      const g = el('div', 'group');
      g.append(el('h3', '', title), ...buttons);
      return g;
    };
    this.info = el('p', 'movie-info');
    this.panel.append(
      this.info,
      group('Watch', b('▶️', 'Play', () => this.app.player.start({ loop: prefs.repeat }), 'play'), b('🖼️', 'Picture', () => this.picture(), 'picture')),
      group('Movie file', b('🎞️', 'MP4', () => this.movie('mp4'), 'mp4'), b('📼', 'AVI', () => this.movie('avi'), 'avi'), b('⚡', 'FLV', () => this.movie('flv'), 'flv')),
      group('My project', b('💾', 'Save', () => this.save(), 'save'), b('📂', 'Open', () => this.open(), 'open'), b('✨', 'New', () => this.fresh(), 'new')),
      group('3D', b('🧸', 'Friend out', () => this.pickModel(), 'model'), b('🌍', 'World out', () => this.scene(), 'scene'), b('📥', 'Bring in', () => this.open(), 'import')));
    const input = $('#file');
    input.addEventListener('change', () => {
      const f = input.files[0];
      input.value = '';
      if (f) this.receive(f);
    });
  }

  enter() {
    row('#tools', []);
    row('#tray', []);
    const n = this.app.doc.frames.length;
    const secs = n ? this.app.player.length(false) / 12 : 0;
    this.info.textContent = n ? `Your movie: ${n} pictures, ${secs.toFixed(1)} seconds` : 'No pictures yet. Go to Animate and snap!';
    for (const id of ['play', 'mp4', 'avi', 'flv']) this.panel.querySelector(`[data-id="share-${id}"]`).classList.toggle('empty', !n);
  }
  refresh() { this.enter(); }
  down() { return null; }

  picture() {
    this.app.ring.visible = this.app.ghosts.visible = false;
    this.app.engine.render();
    this.app.engine.canvas.toBlob((blob) => {
      if (blob) saveFile(blob, fileName('picture', 'png'));
      else toast('Try the picture again 🖼️');
    }, 'image/png');
    sound('pop');
  }

  offer(blob, ext) { offerMovie(blob, ext); }

  // Make a movie file picture by picture, with a progress bar.
  async movie(format) {
    const app = this.app;
    if (!app.doc.frames.length) return toast('Snap a picture first! 📸');
    if (app.exporting) return;
    // without a built-in H.264 maker, record the screen instead
    if (format === 'mp4' && !(await canH264())) return this.record();
    await makeMovie(stageSource(app), format);
  }

  async record() {
    const app = this.app, canvas = app.engine.canvas;
    const types = ['video/mp4;codecs=avc1,mp4a', 'video/mp4'];
    const type = window.MediaRecorder && types.find((t) => MediaRecorder.isTypeSupported(t));
    if (!type || !canvas.captureStream) return toast('This phone can’t make MP4. Try AVI 📼');
    if (!app.doc.frames.length) return toast('Snap a picture first! 📸');
    // go full screen first, so the picture size does not change while recording
    document.body.classList.add('playing');
    app.engine.resize();
    const stream = canvas.captureStream(24);
    const track = audioTrack();
    if (track) stream.addTrack(track.clone());
    const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4e6 });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      this.offer(new Blob(chunks, { type: 'video/mp4' }), 'mp4');
    };
    const started = await app.player.start({ onEnd: () => setTimeout(() => rec.stop(), 150) });
    if (started) rec.start(200);
    else document.body.classList.remove('playing');
  }

  async projectData() {
    const app = this.app, assets = {};
    const doc = clone(app.doc);
    const wanted = new Set();
    for (const def of [...doc.actors.map((a) => a.def), doc.draft, ...app.box.map((b) => b.def)]) {
      for (const p of def.pieces) if (p.kind === 'file') wanted.add(p.ref);
    }
    if (doc.voice) wanted.add(doc.voice);
    for (const id of wanted) {
      const buf = await get('asset:' + id);
      if (buf) assets[id] = toB64(buf);
    }
    return { app: 'origami-studio', doc, box: app.box, assets };
  }

  async save() {
    const data = await this.projectData();
    saveFile(new Blob([JSON.stringify(data)], { type: 'application/json' }), 'my-movie.origami.json');
    sound('tada');
  }

  // No file-type filter: many phones grey out .glb files when one is set.
  open() { $('#file').click(); }

  async receive(file) {
    try {
      if (/\.glb$/i.test(file.name)) return await this.importModel(file);
      const data = JSON.parse(await file.text());
      if (data.app === 'origami-studio-2d') {
        if (!this.app.flat.open) await this.app.flat.show();
        return await this.app.flat.receive(data);
      }
      if (data.app !== 'origami-studio' || data.doc?.v !== 1) throw new Error('not ours');
      await this.load(data);
    } catch (e) {
      console.warn(e);
      toast('That file won’t open. Pick another 📂');
    }
  }

  async load(data) {
    const app = this.app;
    for (const [id, b64] of Object.entries(data.assets || {})) await put('asset:' + id, fromB64(b64));
    const have = new Set(app.box.map((b) => b.id));
    app.box.push(...(data.box || []).filter((b) => !have.has(b.id)));
    put('box', app.box);
    app.store.doc = data.doc; // Undo brings the old movie back
    app.commit();
    app.modes.animate.thumbs.clear();
    app.sel = null;
    await app.refresh();
    app.setMode('animate');
    sound('tada');
  }

  async importModel(file) {
    const app = this.app;
    const buf = await file.arrayBuffer();
    const id = app.store.id();
    await app.library.addFile(id, buf);
    await put('asset:' + id, buf);
    const def = { name: file.name.replace(/\.glb$/i, '').slice(0, 14), pieces: [newPiece('file', id)], stickers: [] };
    app.box.push({ id, name: def.name, def });
    put('box', app.box);
    app.setMode('animate');
    app.addActor(def);
    app.mode.refresh();
    sound('tada');
  }

  fresh() {
    ask('✨', 'Start a new movie?', () => {
      const d = this.app.doc;
      Object.assign(d, { actors: [], frames: [], cur: -1, shots: [], music: null, voice: null, text: null });
      delete d.demo;
      this.app.sel = null;
      this.app.syncActors();
      this.app.commit();
      this.app.setMode('animate');
      this.app.undoable('New movie started');
    });
  }

  pickModel() {
    const app = this.app;
    const mine = [
      ...app.doc.actors.map((a, i) => ({ name: a.def.name || 'Friend ' + (i + 1), def: a.def })),
      ...app.box.map((b) => ({ name: b.name, def: b.def })),
    ];
    if (!mine.length) return toast('Add a friend first! ➕');
    sheet('Which one?', [{
      items: mine.map((m, i) => button('', m.name, async () => {
        closeSheet();
        const rec = app.makeActor(m.def);
        saveFile(await exportGlb(cleanCopy(rec.obj)), 'friend.glb');
      }, { img: creationThumb(app, m.def), id: 'export-' + i })),
    }]);
  }

  async scene() {
    const app = this.app, root = new THREE.Group();
    const things = [app.world.ground, ...app.world.propMeshes, ...[...app.actors.values()].map((r) => r.obj).filter((o) => o.visible)];
    root.add(...things.map(cleanCopy));
    saveFile(await exportGlb(root), 'my-world.glb');
  }
}
