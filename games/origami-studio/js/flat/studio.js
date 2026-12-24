// The 2D studio: pose flat characters, snap pictures, play and export them.
import { catalog, item, build, KINDS, OPTIONS, COLORS, WIDTH, HEIGHT } from './library.js';
import { drawItem, drawBackground, hitItem, matrices, bounds, thumb, newPose, ordered, isDark } from './draw.js';
import { demoDoc, demoName, storyInfo, STORY_COUNT } from './demos.js';
import { $, el, button, row, sheet, closeSheet, ask, toast, dialog, sheetHead, foldable } from '../ui.js';
import { Store, put, get, clone } from '../state.js';
import { prefs } from '../prefs.js';
import { SOUNDS, SONGS, sound, music, silence, playVoice, recordVoice, voiceSeconds, holdSound, resumeSound } from '../audio.js';
import { bubbleCanvas, textSheet, BUBBLES, CAPTIONS } from '../text.js';
import { drawnSource } from '../export.js';
import { saveFile, fileName, makeMovie } from '../share.js';

const HOLD = { slow: 4, normal: 2, fast: 1 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r2 = (v) => Math.round(v * 100) / 100;
const nice = (name) => name.replace(/(\d+)$/, ' $1').replaceAll('_', ' ').trim();

export const emptyFlat = () => ({ v: 1, mode: '2d', bg: { id: 'backs-0', cfg: {}, hide: {} }, actors: [], frames: [], cur: -1, speed: 'normal', music: null, voice: null, text: null, next: 1 });

const turnTo = (a, b, t) => a + (((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI) * t;
const mix = (a, b, t) => a + (b - a) * t;

export function between(a, b, t) {
  const parts = {};
  for (const k of new Set([...Object.keys(a.parts), ...Object.keys(b.parts)])) {
    const x = a.parts[k] || {}, y = b.parts[k] || {};
    const half = t < 0.5 ? x : y;
    parts[k] = {
      a: turnTo(x.a || 0, y.a || 0, t), dx: mix(x.dx || 0, y.dx || 0, t), dy: mix(x.dy || 0, y.dy || 0, t),
      s: mix(x.s || 1, y.s || 1, t), w: mix(x.w || 0, y.w || 0, t), ...(half.c && { c: half.c }), ...(half.hide && { hide: true }),
    };
  }
  const half = t < 0.5 ? a : b;
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), s: mix(a.s, b.s, t), a: turnTo(a.a, b.a, t), flip: half.flip, z: half.z, parts, ...(half.hide && { hide: true }), ...(half.say && { say: { ...half.say } }) };
}

export class Flat {
  constructor(app) {
    this.app = app;
    this.open = false;
    this.playing = false;
    this.paused = false;
    this.exporting = false;
    this.sel = null;
    this.tool = null;
    this.part = null;
    this.thumbs = new Map();
    this.cache = new Map();
    this.pointers = new Map();
    this.watched = new Set();
    this.kind = 'people';
    this.root = $('#flat');
    this.build();
  }

  get doc() { return this.store.doc; }
  get actor() { return this.doc.actors.find((a) => a.id === this.sel); }

  // ---------- screen ----------
  build() {
    const q = (s) => this.root.querySelector(s);
    this.canvas = q('.f-view');
    this.g = this.canvas.getContext('2d');
    this.top = q('.f-top');
    this.stage = q('.f-stage');
    this.strip = q('.f-strip');
    this.tray = q('.f-tray');
    this.tools = q('.f-tools');
    this.top.append(
      button('↩️', 'Undo', () => this.history('undo'), { id: 'f-undo' }),
      button('↪️', 'Redo', () => this.history('redo'), { id: 'f-redo' }),
      el('h1', 'f-title', '2D'),
      button('🍿', 'Demos', () => this.demos(), { id: 'f-demos' }),
      button('🧊', '3D', () => this.hide(), { id: 'f-3d' }),
      button('☰', 'Menu', () => this.menu(), { id: 'f-menu' }));
    q('.f-snap').addEventListener('click', () => this.snap());
    q('.f-play').addEventListener('click', () => this.start({ loop: prefs.repeat }));
    q('.f-pause').addEventListener('click', () => this.menu());
    const pad = q('.f-pad');
    const arrow = (face, label, dx, dy) => {
      const b = el('button', '', face);
      b.type = 'button';
      b.dataset.id = 'f-move-' + label;
      b.setAttribute('aria-label', label);
      let timer = 0;
      const stop = () => { clearTimeout(timer); this.moved(); };
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const again = (wait) => { this.nudge(dx, dy); timer = setTimeout(() => again(110), wait); };
        again(380);
      });
      for (const end of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(end, stop);
      b.addEventListener('click', (e) => { if (e.detail === 0) { this.nudge(dx, dy); this.moved(); } });
      return b;
    };
    pad.append(el('span'), arrow('▲', 'up', 0, -1), el('span'), arrow('◀', 'left', -1, 0), arrow('▼', 'down', 0, 1), arrow('▶', 'right', 1, 0));
    this.pad = pad;
    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => this.down(e));
    c.addEventListener('pointermove', (e) => this.move(e));
    for (const end of ['pointerup', 'pointercancel']) c.addEventListener(end, (e) => this.up(e));
    new ResizeObserver(() => this.resize()).observe(this.stage);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.open) { this.store.flush(); if (this.playing) this.menu(); }
    });
  }

  async load() {
    if (this.store) return;
    let doc = null;
    try { const saved = await get('flat'); if (saved) doc = JSON.parse(saved); } catch { doc = null; }
    this.store = new Store(doc?.v === 1 ? doc : emptyFlat(), 'flat');
    this.store.onChange = () => this.history_buttons();
    for (const k of (await get('watched2d')) || []) this.watched.add(k);
  }

  async show() {
    const app = this.app;
    if (app.tutorial.running) app.tutorial.end();
    app.player.stop();
    closeSheet();
    app.menus.close();
    await this.load();
    this.open = true;
    this.root.hidden = false;
    $('#app').hidden = true;
    this.refresh();
    this.resize();
    let last = performance.now(), acc = 0;
    const loop = (now) => {
      if (!this.open) return;
      acc += Math.min(0.25, (now - last) / 1000);
      last = now;
      while (acc >= 1 / 12) { acc -= 1 / 12; this.tick(); }
      if (!this.exporting) this.render();
      this.frame = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(loop);
  }

  hide() {
    if (!this.open) return;
    this.stop();
    this.stopVoice();
    closeSheet();
    this.store.flush();
    this.open = false;
    cancelAnimationFrame(this.frame);
    this.root.hidden = true;
    $('#app').hidden = false;
    this.app.engine.resize();
  }

  refresh() {
    const d = this.doc;
    if (d.cur >= d.frames.length) d.cur = d.frames.length - 1;
    if (!this.actor) this.sel = null;
    this.toolbar();
    this.drawTray();
    this.drawStrip();
    this.history_buttons();
  }

  history_buttons() {
    this.top.querySelector('[data-id="f-undo"]').disabled = !this.store.past.length;
    this.top.querySelector('[data-id="f-redo"]').disabled = !this.store.future.length;
  }

  history(dir) {
    this.stop();
    if (this.store[dir]()) { this.thumbs.clear(); this.refresh(); }
  }

  commit() { this.store.commit(); }

  // ---------- drawing ----------
  resize() {
    if (!this.open) return;
    const { clientWidth: w, clientHeight: h } = this.stage;
    if (!w || !h) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(w * ratio);
    this.canvas.height = Math.round(h * ratio);
    const k = Math.min(this.canvas.width / WIDTH, this.canvas.height / HEIGHT);
    this.view = new DOMMatrix().translate((this.canvas.width - WIDTH * k) / 2, (this.canvas.height - HEIGHT * k) / 2).scale(k);
    this.ratio = ratio;
  }

  parts(actor) {
    const key = actor.item + JSON.stringify(actor.cfg);
    let b = this.cache.get(key);
    if (!b) {
      if (this.cache.size > 300) this.cache.clear();
      this.cache.set(key, (b = build(actor.item, actor.cfg)));
    }
    return b;
  }

  scene() {
    const key = 'bg' + this.doc.bg.id + JSON.stringify(this.doc.bg.cfg);
    let b = this.cache.get(key);
    if (!b) this.cache.set(key, (b = build(this.doc.bg.id, this.doc.bg.cfg)));
    return b;
  }

  // One whole picture. poses: { actorId: pose }
  paint(g, view, poses, text, { tick = null, ghost = null, marks = false } = {}) {
    drawBackground(g, this.scene().scene, this.doc.bg.hide, view);
    const list = this.doc.actors.map((a, i) => ({ a, i, pose: poses ? poses[a.id] : a.pose })).filter((x) => x.pose && !x.pose.hide)
      .sort((x, y) => x.pose.z - y.pose.z || x.i - y.i);
    const halo = isDark(this.scene().scene) ? 'rgba(255,255,255,.8)' : null;
    g.save();
    const clip = () => { g.setTransform(view); g.beginPath(); g.rect(0, 0, WIDTH, HEIGHT); g.clip(); };
    clip();
    if (ghost) {
      for (const a of this.doc.actors) {
        const was = ghost[a.id];
        if (was && JSON.stringify(was) !== JSON.stringify(a.pose)) drawItem(g, this.parts(a), was, { view, alpha: 0.25 });
      }
    }
    for (const { a, pose } of list) drawItem(g, this.parts(a), pose, { view, tick, halo });
    for (const { a, pose } of list) {
      if (!pose.say?.t) continue;
      const [x1, y1, x2] = bounds(this.parts(a), pose);
      this.bubble(g, view, pose.say.t, pose.say.k, (x1 + x2) / 2, y1 - 6);
    }
    if (text?.t) this.bubble(g, view, text.t, 'caption', WIDTH / 2, null, text.at);
    if (marks) this.marks(g, view);
    g.restore();
  }

  bubble(g, view, words, kind, x, y, at) {
    this.bubbles ||= new Map();
    const key = kind + words;
    let c = this.bubbles.get(key);
    if (!c) {
      if (this.bubbles.size > 80) this.bubbles.clear();
      this.bubbles.set(key, (c = bubbleCanvas(words, kind)));
    }
    const k = Math.min(1.15, (WIDTH - 20) / c.width);
    const w = c.width * k, h = c.height * k;
    const left = clamp(x - w / 2, 8, WIDTH - w - 8);
    const top = y === null ? (at === 'bottom' ? HEIGHT - h - 20 : 20) : clamp(y - h, 8, HEIGHT - h - 8);
    g.setTransform(view);
    g.drawImage(c, left, top, w, h);
  }

  // A box around the chosen thing (and chosen part).
  marks(g, view) {
    const a = this.actor;
    if (!a || a.pose.hide) return;
    const built = this.parts(a);
    g.setTransform(view);
    g.lineWidth = 6;
    g.setLineDash([18, 12]);
    const box = (b, color) => { g.strokeStyle = color; g.strokeRect(b[0] - 10, b[1] - 10, b[2] - b[0] + 20, b[3] - b[1] + 20); };
    if (this.tool === 'parts' && this.part) box(bounds(built, a.pose, this.part), '#007aff');
    else box(bounds(built, a.pose), '#f9c80e');
    g.setLineDash([]);
  }

  render() {
    const g = this.g;
    if (!this.view) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#101014';
    g.fillRect(0, 0, this.canvas.width, this.canvas.height);
    const d = this.doc;
    if (this.playing) {
      const f = d.frames[Math.max(0, this.shown)];
      if (f) this.paint(g, this.view, f.poses, f.text, { tick: this.t });
    } else {
      this.paint(g, this.view, null, d.text, { ghost: prefs.onion && !document.body.classList.contains('clean') ? d.frames[d.cur]?.poses : null, marks: !document.body.classList.contains('clean') });
    }
    const has = !this.playing && !!this.actor;
    this.pad.hidden = !has || !prefs.arrows;
    const hint = this.root.querySelector('.f-hint');
    hint.hidden = this.playing || d.actors.length > 0;
  }

  // ---------- touch ----------
  at(e) {
    const r = this.canvas.getBoundingClientRect();
    const p = this.view.inverse().transformPoint(new DOMPoint((e.clientX - r.left) * this.ratio, (e.clientY - r.top) * this.ratio));
    return { x: p.x, y: p.y };
  }

  hit(p) {
    const list = this.doc.actors.map((a, i) => ({ a, i })).sort((x, y) => y.a.pose.z - x.a.pose.z || y.i - x.i);
    for (const { a } of list) {
      const part = hitItem(this.parts(a), a.pose, p.x, p.y);
      if (part) return { a, part };
    }
    return null;
  }

  down(e) {
    if (this.playing) return this.menu();
    e.preventDefault();
    try { this.canvas.setPointerCapture(e.pointerId); } catch { /* synthetic */ }
    const p = this.at(e);
    this.pointers.set(e.pointerId, p);
    if (this.pointers.size === 2 && this.actor) { // pinch: size and turn the chosen thing
      this.cancelDrag();
      const [a, b] = [...this.pointers.values()];
      this.pinch = { gap: Math.hypot(a.x - b.x, a.y - b.y) || 1, angle: Math.atan2(b.y - a.y, b.x - a.x), s: this.actor.pose.s, a: this.actor.pose.a };
      return;
    }
    if (this.pointers.size > 1) return;
    const found = this.hit(p);
    if (!found) {
      if (this.sel) { this.sel = null; this.refresh(); }
      return;
    }
    const { a, part } = found;
    const first = this.sel !== a.id;
    this.sel = a.id;
    const before = JSON.stringify(a.pose);
    const built = this.parts(a);
    this.drag = { a, before, start: p, moved: false };
    if (this.tool === 'parts') {
      this.part = part.n;
      const t = a.pose.parts[part.n] || {};
      const parent = part.p ? matrices(built, a.pose).get(part.p) : new DOMMatrix().translate(a.pose.x, a.pose.y).rotate(a.pose.a * 180 / Math.PI).scale(a.pose.s * a.pose.flip, a.pose.s);
      Object.assign(this.drag, { type: 'part', part: part.n, inverse: parent.inverse(), dx: t.dx || 0, dy: t.dy || 0 });
    } else {
      let swing = part;
      while (swing && !swing.swing) swing = built.parts.find((x) => x.n === swing.p);
      if (swing) {
        const j = matrices(built, a.pose).get(swing.n).transformPoint(new DOMPoint(0, 0));
        Object.assign(this.drag, { type: 'swing', part: swing.n, joint: { x: j.x, y: j.y }, from: Math.atan2(p.y - j.y, p.x - j.x), was: a.pose.parts[swing.n]?.a || 0 });
      } else Object.assign(this.drag, { type: 'whole', x: a.pose.x, y: a.pose.y });
    }
    if (first || this.tool === 'parts') this.refresh();
  }

  move(e) {
    if (!this.pointers.has(e.pointerId)) return;
    const p = this.at(e);
    this.pointers.set(e.pointerId, p);
    if (this.pinch && this.pointers.size === 2 && this.actor) {
      const [a, b] = [...this.pointers.values()];
      this.actor.pose.s = r2(clamp(this.pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / this.pinch.gap, 0.2, 6));
      this.actor.pose.a = r2(this.pinch.a + Math.atan2(b.y - a.y, b.x - a.x) - this.pinch.angle);
      return;
    }
    const d = this.drag;
    if (!d) return;
    if (!d.moved && Math.hypot(p.x - d.start.x, p.y - d.start.y) < 8) return;
    d.moved = true;
    const pose = d.a.pose;
    if (d.type === 'whole') {
      pose.x = r2(clamp(d.x + p.x - d.start.x, -100, WIDTH + 100));
      pose.y = r2(clamp(d.y + p.y - d.start.y, 0, HEIGHT + 200));
    } else if (d.type === 'swing') {
      let turn = Math.atan2(p.y - d.joint.y, p.x - d.joint.x) - d.from;
      if (pose.flip < 0) turn = -turn;
      (pose.parts[d.part] ||= {}).a = r2(d.was + turn);
    } else {
      const a = d.inverse.transformPoint(new DOMPoint(d.start.x, d.start.y)), b = d.inverse.transformPoint(new DOMPoint(p.x, p.y));
      const t = (pose.parts[d.part] ||= {});
      t.dx = r2(d.dx + b.x - a.x);
      t.dy = r2(d.dy + b.y - a.y);
    }
  }

  up(e) {
    this.pointers.delete(e.pointerId);
    if (this.pinch && this.pointers.size < 2) { this.pinch = null; this.drag = null; this.moved(); return; }
    const d = this.drag;
    this.drag = null;
    if (d?.moved) this.moved();
  }

  cancelDrag() {
    if (this.drag) this.drag.a.pose = JSON.parse(this.drag.before);
    this.drag = null;
  }

  moved() {
    this.commit();
    this.drawTray();
  }

  nudge(dx, dy) {
    const a = this.actor || (this.doc.actors.length === 1 && this.doc.actors[0]);
    if (!a || this.playing) return;
    this.sel = a.id;
    const step = prefs.bigstep ? 45 : 14;
    if (this.tool === 'parts' && this.part) {
      const t = (a.pose.parts[this.part] ||= {});
      t.dx = r2((t.dx || 0) + dx * step / 3 * a.pose.flip);
      t.dy = r2((t.dy || 0) + dy * step / 3);
    } else {
      a.pose.x = r2(clamp(a.pose.x + dx * step, -100, WIDTH + 100));
      a.pose.y = r2(clamp(a.pose.y + dy * step, 0, HEIGHT + 200));
    }
  }

  // ---------- tools ----------
  toolbar() {
    const t = (id, icon, word, fn) => button(icon, word, fn || (() => { this.tool = this.tool === id ? null : id; this.picked = false; this.refresh(); }), { id: 'f-' + id, on: this.tool === id });
    row('#flat .f-tools', [
      t('add', '➕', 'Add', () => this.library()),
      t('place', '🏞️', 'Place', () => this.library('backs')),
      t('magic', '🪄', 'Magic', () => this.magic()),
      t('share', '🎁', 'Share'),
      t('say', '💬', 'Talk', () => this.talk()),
      t('text', '🔤', 'Words', () => this.words()),
      t('style', '👕', 'Style'),
      t('parts', '🧩', 'Parts'),
      t('big', '⬆️', 'Bigger', () => this.edit((p) => { p.s = r2(Math.min(6, p.s * 1.15)); })),
      t('small', '⬇️', 'Smaller', () => this.edit((p) => { p.s = r2(Math.max(0.2, p.s / 1.15)); })),
      t('turn', '🔄', 'Turn', () => this.edit((p) => { p.a = r2(p.a + Math.PI / 12); })),
      t('flip', '↔️', 'Flip', () => this.edit((p) => { p.flip *= -1; })),
      t('front', '🔼', 'Front', () => this.edit((p) => { p.z = Math.max(0, ...this.doc.actors.map((a) => a.pose.z)) + 1; })),
      t('back', '🔽', 'Behind', () => this.edit((p) => { p.z = Math.min(0, ...this.doc.actors.map((a) => a.pose.z)) - 1; })),
      t('copy', '👯', 'Copy', () => this.duplicate()),
      t('speed', '🐢', 'Speed'),
      t('sound', '🔔', 'Sound'),
      t('music', '🎵', 'Music'),
      t('voice', '🎤', 'Voice'),
      t('remove', '🗑️', 'Remove', () => this.remove()),
    ]);
  }

  need() {
    const a = this.actor || (this.doc.actors.length === 1 && this.doc.actors[0]);
    if (!a) { toast(this.doc.actors.length ? 'Tap a thing first! 👆' : 'Tap Add first! ➕'); return null; }
    this.sel = a.id;
    return a;
  }

  edit(fn) {
    const a = this.need();
    if (!a) return;
    fn(a.pose);
    sound('pop');
    this.commit();
    this.drawTray();
  }

  drawTray() {
    const d = this.doc;
    const redo = () => { this.commit(); this.refresh(); };
    let items = [];
    if (this.picked && d.frames[d.cur]) {
      items = [
        button('👯', 'Copy', () => { d.frames.splice(d.cur + 1, 0, { ...clone(d.frames[d.cur]), id: this.store.id() }); d.cur++; redo(); }, { id: 'f-frame-copy' }),
        button('🗑️', 'Delete', () => { d.frames.splice(d.cur, 1); d.cur = Math.min(d.cur, d.frames.length - 1); this.picked = d.cur >= 0; redo(); toast('Picture deleted', ['Undo', () => this.history('undo')]); }, { id: 'f-frame-delete' }),
        button('◀', 'Earlier', () => this.shift(-1), { id: 'f-frame-left' }),
        button('▶', 'Later', () => this.shift(1), { id: 'f-frame-right' }),
        button('✅', 'Done', () => { this.picked = false; this.drawTray(); }, { id: 'f-frame-done' }),
      ];
    } else if (this.tool === 'share') {
      const movie = (format) => () => this.movie(format);
      items = [
        button('▶️', 'Play', () => this.start({ loop: prefs.repeat }), { id: 'f-share-play' }),
        button('🎞️', 'MP4', movie('mp4'), { id: 'f-mp4' }),
        button('📼', 'AVI', movie('avi'), { id: 'f-avi' }),
        button('⚡', 'FLV', movie('flv'), { id: 'f-flv' }),
        button('🖼️', 'Picture', () => this.picture(), { id: 'f-picture' }),
        button('💾', 'Save', () => this.save(), { id: 'f-save' }),
        button('📂', 'Open', () => this.openFile(), { id: 'f-open' }),
        button('✨', 'New', () => ask('✨', 'Start a new movie?', () => this.swap(emptyFlat())), { id: 'f-new' }),
      ];
    } else if (this.tool === 'style') items = this.styleItems();
    else if (this.tool === 'parts') items = this.partItems();
    else if (this.tool === 'speed') {
      items = [['slow', '🐢', 'Slow'], ['normal', '🚶', 'Normal'], ['fast', '🐇', 'Fast']].map(([k, i, w]) => button(i, w, () => { d.speed = k; redo(); }, { on: d.speed === k, id: 'f-speed-' + k }));
    } else if (this.tool === 'sound') {
      const f = d.frames[d.cur];
      items = [button('🚫', 'None', () => { if (f) { f.sound = null; redo(); } }, { id: 'f-sound-none' }),
        ...Object.entries(SOUNDS).map(([k, [i, w]]) => button(i, w, () => {
          sound(k);
          if (!f) return toast('Snap a picture first! 📸');
          f.sound = k;
          redo();
        }, { on: f?.sound === k, id: 'f-sound-' + k }))];
    } else if (this.tool === 'music') {
      items = [button('🚫', 'None', () => { d.music = null; silence(); redo(); }, { on: !d.music, id: 'f-music-none' }),
        ...Object.entries(SONGS).map(([k, [i, w]]) => button(i, w, () => { d.music = k; silence(); music(k, 4); redo(); }, { on: d.music === k, id: 'f-music-' + k }))];
    } else if (this.tool === 'voice') {
      items = [this.recorder ? button('⏹️', 'Stop', () => this.stopVoice(), { id: 'f-voice-stop', cls: 'rec' }) : button('🔴', 'Record', () => this.startVoice(), { id: 'f-voice-record' })];
      if (d.voice) items.push(button('▶️', 'Hear', async () => { silence(); playVoice(await get('asset:' + d.voice)); }, { id: 'f-voice-hear' }), button('🗑️', 'Erase', () => { d.voice = null; redo(); }, { id: 'f-voice-erase' }));
    }
    row('#flat .f-tray', items);
  }

  // ---------- style: change what a thing is made of ----------
  styleTarget() {
    const a = this.actor;
    return a ? { def: item(a.item), cfg: a.cfg, id: a.item } : { def: item(this.doc.bg.id), cfg: this.doc.bg.cfg, id: this.doc.bg.id, back: true };
  }

  restyle(key, value) {
    const t = this.styleTarget();
    t.cfg[key] = value;
    sound('pop');
    this.commit();
    this.thumbs.clear();
    this.refresh();
  }

  styleItems() {
    const t = this.styleTarget();
    const cfg = { ...t.def.cfg, ...t.cfg };
    const items = [el('div', 'hint', t.back ? 'Place' : t.def.group)];
    for (const [key, word, choices] of OPTIONS[t.def.kind]) {
      items.push(button('▾', `${word}`, () => sheet(word, [{ items: choices.map((c, i) => button('', c, () => { closeSheet(); this.restyle(key, i); }, { label: c, on: cfg[key] === i, id: `f-choice-${i}` })) }]), { id: 'f-opt-' + key }));
    }
    if (t.back) {
      for (const layer of ['far', 'middle', 'ground', 'details']) {
        const off = this.doc.bg.hide[layer];
        items.push(button(off ? '🙈' : '👁️', layer[0].toUpperCase() + layer.slice(1), () => { this.doc.bg.hide[layer] = !off; this.commit(); this.drawTray(); }, { id: 'f-layer-' + layer }));
      }
      return items;
    }
    const swatches = (key, name) => COLORS.map((c, i) => button('', '', () => this.restyle(key, c), { color: c, label: `${name} ${i + 1}`, cls: 'chip', id: `f-${key}-${i}`, on: cfg[key] === c }));
    items.push(
      button('➕', 'Thicker', () => this.restyle('line', Math.min(16, cfg.line + 2)), { id: 'f-thicker' }),
      button('➖', 'Thinner', () => this.restyle('line', Math.max(1, cfg.line - 2)), { id: 'f-thinner' }),
      button('🎬', 'Its demo', () => this.playDemo(t.id), { id: 'f-item-demo' }),
      el('div', 'hint', 'Color'), ...swatches('color', 'color'),
      el('div', 'hint', 'Second'), ...swatches('accent', 'second color'),
      el('div', 'hint', 'Lines'), ...swatches('ink', 'line color'));
    return items;
  }

  // ---------- parts ----------
  partItems() {
    const a = this.actor || (this.doc.actors.length === 1 && this.doc.actors[0]);
    if (!a) return [el('div', 'hint', this.doc.actors.length ? '👆 Tap a thing' : 'Tap Add ➕')];
    this.sel = a.id;
    const names = ordered(this.parts(a)).filter((p) => p.s.length || p.n === 'body').map((p) => p.n);
    if (!names.includes(this.part)) this.part = names[0];
    const step = (by) => { this.part = names[(names.indexOf(this.part) + by + names.length) % names.length]; this.drawTray(); };
    const change = (fn) => () => { fn((a.pose.parts[this.part] ||= {})); sound('pop'); this.commit(); this.drawTray(); };
    const hidden = a.pose.parts[this.part]?.hide;
    return [
      button('◀', 'Last', () => step(-1), { id: 'f-part-prev' }),
      el('div', 'hint part-name', nice(this.part)),
      button('▶', 'Next', () => step(1), { id: 'f-part-next' }),
      button('↻', 'Turn', change((t) => { t.a = r2((t.a || 0) + Math.PI / 12); }), { id: 'f-part-turn' }),
      button('↺', 'Back', change((t) => { t.a = r2((t.a || 0) - Math.PI / 12); }), { id: 'f-part-unturn' }),
      button('⬆️', 'Bigger', change((t) => { t.s = r2(Math.min(4, (t.s || 1) * 1.15)); }), { id: 'f-part-big' }),
      button('⬇️', 'Smaller', change((t) => { t.s = r2(Math.max(0.2, (t.s || 1) / 1.15)); }), { id: 'f-part-small' }),
      button('➕', 'Thicker', change((t) => { t.w = Math.min(14, (t.w || 0) + 2); }), { id: 'f-part-thick' }),
      button('➖', 'Thinner', change((t) => { t.w = Math.max(-8, (t.w || 0) - 2); }), { id: 'f-part-thin' }),
      button('🙈', hidden ? 'Show' : 'Hide', change((t) => { t.hide = !t.hide; }), { id: 'f-part-hide' }),
      button('↩️', 'Reset', () => { delete a.pose.parts[this.part]; this.commit(); this.drawTray(); }, { id: 'f-part-reset' }),
      ...COLORS.map((c, i) => button('', '', change((t) => { t.c = c; }), { color: c, label: 'part color ' + (i + 1), cls: 'chip', id: 'f-part-color-' + i })),
    ];
  }

  // ---------- library ----------
  add(id) {
    const d = this.doc, def = item(id);
    if (def.kind === 'backs') {
      d.bg = { id, cfg: {}, hide: {} };
    } else {
      const spots = [450, 220, 680, 330, 570];
      const air = def.kind === 'sprites';
      const pose = newPose(spots[d.actors.length % spots.length], air ? 620 : 1040 - Math.floor(d.actors.length / spots.length) * 90);
      pose.s = def.kind === 'people' ? 1.4 : 1.3;
      const actor = { id: this.store.id(), item: id, cfg: {}, pose };
      d.actors.push(actor);
      this.sel = actor.id;
    }
    sound('pop');
    this.commit();
    this.thumbs.clear();
    this.refresh();
  }

  // Pick from the 1000. demos: tapping plays the item's own demo instead.
  library(kind = this.kind === 'backs' ? 'people' : this.kind, demos = false) {
    this.kind = kind;
    const choose = (id) => () => { closeSheet(); if (demos) this.playDemo(id); else this.add(id); };
    const card = (d) => {
      const b = button('⏳', d.name, choose(d.id), { id: (demos ? 'demo-' : 'item-') + d.id, cls: demos && this.watched.has(d.id) ? 'seen' : '' });
      b.dataset.item = d.id;
      return b;
    };
    const chips = Object.entries(KINDS).map(([k, [icon, word, n]]) => button(icon, `${word} ${n}`, () => this.library(k, demos), { on: k === kind, id: 'f-kind-' + k }));
    const mine = catalog().filter((d) => d.kind === kind);
    const body = el('div', 'sheet-body');
    const strip = el('section', 'pinned');
    const chipRow = el('div', 'strip-pick');
    chipRow.append(...chips);
    const find = el('input', 'type search');
    Object.assign(find, { type: 'search', placeholder: '🔍 Find in all 1000' });
    find.setAttribute('aria-label', 'Find');
    strip.append(chipRow, find);
    const results = el('div');
    // little pictures are drawn only when they scroll into view
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        seen.unobserve(e.target);
        const id = e.target.dataset.item;
        const img = el('img');
        img.alt = '';
        img.src = thumb(build(id), id);
        e.target.querySelector('.ico')?.replaceWith(img);
      }
    }, { root: body, rootMargin: '200px' });
    const grid = (list) => {
      const g = el('div', 'grid');
      const cards = list.map(card);
      g.append(...cards);
      for (const c of cards) seen.observe(c);
      return g;
    };
    const fill = () => {
      const words = find.value.trim().toLowerCase();
      seen.disconnect();
      results.replaceChildren();
      if (words) {
        const found = catalog().filter((d) => `${d.name} ${d.group} ${KINDS[d.kind][1]}`.toLowerCase().includes(words));
        const h = el('h3', '', found.length > 60 ? `First 60 of ${found.length}` : `${found.length} found`);
        results.append(h, grid(found.slice(0, 60)));
        return;
      }
      for (const group of [...new Set(mine.map((d) => d.group))]) {
        const list = mine.filter((d) => d.group === group);
        const h = el('h3', '', group);
        h.append(el('span', 'count', String(list.length)));
        const box = el('section');
        box.append(h, grid(list));
        foldable(h, kind + '/' + group);
        results.append(box);
      }
    };
    find.addEventListener('input', fill);
    const random = button('🎲', 'Surprise me', () => choose(mine[Math.floor(Math.random() * mine.length)].id)(), { id: 'f-random', cls: 'demo' });
    body.append(strip, random, results);
    dialog(demos ? 'Item demos' : 'Add', sheetHead(demos ? '1000 item demos' : kind === 'backs' ? 'Pick a place' : 'Add'), body);
    fill();
    body.querySelector('.strip-pick .on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  // ---------- words, copies ----------
  talk() {
    const a = this.need();
    if (!a) return;
    textSheet({
      title: 'Say what?', current: a.pose.say?.t, styles: BUBBLES, style: a.pose.say?.k || 'talk',
      onDone: (t, k) => { if (t) a.pose.say = { t, k }; else delete a.pose.say; this.commit(); this.refresh(); },
    });
  }

  words() {
    textSheet({
      title: 'Words on screen', current: this.doc.text?.t, styles: CAPTIONS, style: this.doc.text?.at || 'top',
      onDone: (t, at) => { this.doc.text = t ? { t, at } : null; this.commit(); this.refresh(); },
    });
  }

  duplicate() {
    const a = this.need();
    if (!a) return;
    const copy = { ...clone(a), id: this.store.id() };
    copy.pose.x = r2(clamp(copy.pose.x + 120, 0, WIDTH));
    this.doc.actors.push(copy);
    this.sel = copy.id;
    sound('pop');
    this.commit();
    this.refresh();
  }

  remove() {
    const a = this.need();
    if (!a) return;
    this.doc.actors = this.doc.actors.filter((x) => x !== a);
    for (const f of this.doc.frames) delete f.poses[a.id];
    this.sel = null;
    this.thumbs.clear();
    sound('whoosh');
    this.commit();
    this.refresh();
    toast('Removed', ['Undo', () => this.history('undo')]);
  }

  // ---------- pictures ----------
  snap() {
    const d = this.doc;
    if (this.playing) return;
    if (!d.actors.length) return toast('Tap Add first! ➕');
    if (d.frames.length >= 600) return toast('Your movie is full! 🎬');
    const poses = Object.fromEntries(d.actors.map((a) => [a.id, clone(a.pose)]));
    d.frames.splice(d.cur + 1, 0, { id: this.store.id(), poses, sound: null, text: d.text ? { ...d.text } : null });
    d.cur++;
    this.picked = false;
    if (prefs.buzz) navigator.vibrate?.(25);
    const flash = this.root.querySelector('.f-flash');
    flash.classList.remove('go');
    void flash.offsetWidth;
    flash.classList.add('go');
    sound('rustle');
    this.commit();
    this.refresh();
  }

  select(i) {
    const d = this.doc, frame = d.frames[i];
    if (!frame) return;
    d.cur = i;
    for (const a of d.actors) a.pose = frame.poses[a.id] ? clone(frame.poses[a.id]) : { ...a.pose, hide: true };
    d.text = frame.text ? { ...frame.text } : null;
    this.picked = true;
    this.commit();
    this.refresh();
  }

  shift(by) {
    const d = this.doc, to = d.cur + by;
    if (to < 0 || to >= d.frames.length) return;
    const [f] = d.frames.splice(d.cur, 1);
    d.frames.splice(to, 0, f);
    d.cur = to;
    this.commit();
    this.refresh();
  }

  magic(count = 3) {
    const d = this.doc;
    if (d.frames.length < 2) return toast('Snap two pictures first! 📸📸');
    let i = d.cur < 0 ? d.frames.length - 1 : d.cur;
    if (i >= d.frames.length - 1) i = d.frames.length - 2;
    const a = d.frames[i], b = d.frames[i + 1];
    const extra = Array.from({ length: count }, (_, k) => {
      const t = (k + 1) / (count + 1), poses = {};
      for (const id of new Set([...Object.keys(a.poses), ...Object.keys(b.poses)])) {
        poses[id] = a.poses[id] && b.poses[id] ? between(a.poses[id], b.poses[id], t) : clone(a.poses[id] || b.poses[id]);
      }
      return { id: this.store.id(), poses, sound: null, text: a.text ? { ...a.text } : null };
    });
    d.frames.splice(i + 1, 0, ...extra);
    d.cur = i + count + 1;
    sound('tada');
    this.commit();
    this.refresh();
  }

  small(frame) {
    this.mini ||= Object.assign(document.createElement('canvas'), { width: 60, height: 80 });
    const g = this.mini.getContext('2d');
    this.paint(g, new DOMMatrix().scale(60 / WIDTH), frame.poses, frame.text);
    return this.mini.toDataURL('image/jpeg', 0.7);
  }

  drawStrip() {
    const d = this.doc, x = this.strip.scrollLeft;
    const n = d.frames.length;
    const info = el('div', 'strip-info');
    if (n) info.append(el('b', '', `${Math.max(0, d.cur) + 1}/${n}`), el('span', '', `${(n === 1 ? 1 : n * HOLD[d.speed] / 12).toFixed(1)} sec`));
    else info.append(el('b', '', 'No pictures'), el('span', '', 'Press 📸 or R'));
    const waiting = [];
    const frames = d.frames.map((f, i) => {
      const b = el('button', 'frame' + (i === d.cur ? ' on' : ''));
      b.type = 'button';
      b.dataset.i = i;
      b.setAttribute('aria-label', 'picture ' + (i + 1));
      const img = el('img');
      if (this.thumbs.has(f.id)) img.src = this.thumbs.get(f.id);
      else waiting.push([f, img]);
      b.append(img, el('span', '', (f.sound ? '🔔' : '') + (i + 1)));
      b.addEventListener('click', () => this.select(i));
      return b;
    });
    this.strip.replaceChildren(info, ...frames);
    this.strip.scrollLeft = x;
    this.strip.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    // a few little pictures at a time, so long movies open at once
    const job = (this.job = (this.job || 0) + 1);
    const draw = () => {
      if (job !== this.job || !this.open) return;
      for (const [f, img] of waiting.splice(0, 6)) {
        const url = this.thumbs.get(f.id) || this.small(f);
        this.thumbs.set(f.id, url);
        img.src = url;
      }
      if (waiting.length) setTimeout(draw, 20);
    };
    draw();
    this.root.querySelector('.f-snap .count').textContent = n + 1;
    this.root.querySelector('.f-play').classList.toggle('empty', !n);
  }

  // ---------- playing ----------
  length() {
    const n = this.doc.frames.length;
    return Math.max(n === 1 ? 12 : n * HOLD[this.doc.speed], this.voiceTicks || 0);
  }

  async start({ loop = false, onEnd } = {}) {
    if (!this.doc.frames.length) { toast('Snap a picture first! 📸'); return false; }
    closeSheet();
    const voice = this.doc.voice ? await get('asset:' + this.doc.voice) : null;
    this.voice = voice;
    this.voiceTicks = voice ? Math.ceil((await voiceSeconds(voice)) * 12) : 0;
    Object.assign(this, { loop, onEnd, t: -1, shown: -1, playing: true, paused: false, sel: null });
    this.root.classList.add('playing');
    resumeSound();
    this.tick();
    return true;
  }

  tick() {
    if (!this.playing || this.paused) return;
    const d = this.doc;
    this.t++;
    if (this.t >= this.length()) {
      if (!this.loop) return this.stop(true);
      this.t = 0;
      this.shown = -1;
    }
    if (this.t === 0) { silence(); if (d.music) music(d.music, this.length() / 12); playVoice(this.voice); }
    const i = Math.min(d.frames.length - 1, Math.floor(this.t / HOLD[d.speed]));
    if (i === this.shown) return;
    this.shown = i;
    if (d.frames[i].sound) sound(d.frames[i].sound);
  }

  stop(finished = false) {
    if (!this.playing) return;
    this.playing = this.paused = false;
    silence();
    this.root.classList.remove('playing');
    this.refresh();
    const done = this.onEnd;
    this.onEnd = null;
    done?.(finished);
  }

  menu() {
    const m = this.app.menus;
    closeSheet();
    const playing = this.playing;
    if (playing) this.paused = true;
    holdSound();
    const close = () => { m.close(); resumeSound(); };
    const demo = this.doc.demo;
    m.show(m.menu, [
      el('h1', '', playing ? 'Paused' : '2D menu'),
      playing ? el('p', 'sub', `Picture ${this.shown + 1} of ${this.doc.frames.length}`) : null,
      m.item('▶️', playing ? 'Resume' : 'Back to my work', () => { close(); this.paused = false; }, 'menu-resume', 'main'),
      playing ? m.item('⏮️', 'Start over', () => { close(); this.t = -1; this.shown = -1; this.paused = false; this.tick(); }, 'menu-restart') : null,
      playing ? m.item('⏹️', 'Stop movie', () => { close(); this.stop(); }, 'menu-stop') : null,
      !playing && this.doc.frames.length ? m.item('🎬', 'Play my movie', () => { close(); this.start({ loop: prefs.repeat }); }, 'menu-play') : null,
      m.item('🍿', demo ? 'Pick another demo' : 'Pick a demo', () => { close(); this.stop(); this.demos(); }, 'menu-pick'),
      m.switchRow('repeat', '🔁', 'Play again and again', () => { this.loop = prefs.repeat; }),
      m.switchRow('sfx', '🔔', 'Sound effects'),
      m.switchRow('music', '🎵', 'Music'),
      m.item('⚙️', 'Settings', () => m.settings(() => this.menu()), 'menu-settings'),
      m.item('▾', 'Show or hide menus', () => { close(); this.stop(); this.app.foldPanel(); }, 'menu-folds'),
      m.item('🧊', 'Go to 3D', () => { close(); this.hide(); }, 'menu-3d'),
      m.item('🏠', 'Start page', () => { close(); this.hide(); m.start(); }, 'menu-home'),
    ], 'Pause menu');
  }

  // ---------- demos ----------
  async swap(doc) {
    this.stop();
    this.store.doc = doc; // Undo goes back
    this.commit();
    this.sel = null;
    this.tool = null;
    this.picked = false;
    this.thumbs.clear();
    this.cache.clear();
    this.refresh();
  }

  async playDemo(key) {
    if (!this.open) await this.show();
    closeSheet();
    this.app.menus.close();
    const old = this.doc;
    if (old.demo === undefined && (old.actors.length || old.frames.length)) await put('flatmine', JSON.stringify(old));
    await this.swap(demoDoc(key));
    this.watched.add(key);
    put('watched2d', [...this.watched]);
    this.start({ loop: false, onEnd: (finished) => { if (finished) this.ended(key); } });
  }

  next(key) {
    if (key.startsWith('story-')) return 'story-' + ((Number(key.slice(6)) + 1) % STORY_COUNT);
    const all = catalog();
    return all[(all.findIndex((d) => d.id === key) + 1) % all.length].id;
  }

  ended(key) {
    this.app.menus.endCard({
      title: demoName(key),
      again: () => this.playDemo(key),
      next: () => this.playDemo(this.next(key)),
      pick: () => this.demos(),
      keep: () => {},
      opening: '2d:' + key,
      home: () => { this.hide(); this.app.menus.start(); },
    });
  }

  async demos() {
    if (!this.open) await this.show();
    this.stop();
    const mine = await get('flatmine');
    const stories = Array.from({ length: STORY_COUNT }, (_, n) => {
      const { icon, title } = storyInfo(n);
      return button(icon, title, () => this.playDemo('story-' + n), { id: 'demo-story-' + n, cls: 'demo' + (this.watched.has('story-' + n) ? ' seen' : '') });
    });
    const top = [
      button('🎲', 'Surprise me', () => this.playDemo(Math.random() < 0.5 ? 'story-' + Math.floor(Math.random() * STORY_COUNT) : catalog()[Math.floor(Math.random() * 1000)].id), { id: 'f-demo-random', cls: 'demo' }),
      button('🧍', 'Item demos (1000)', () => this.library('people', true), { id: 'f-item-demos', cls: 'demo' }),
    ];
    if (mine && this.doc.demo !== undefined) top.unshift(button('🎬', 'My movie', async () => { closeSheet(); await this.swap(JSON.parse(mine)); }, { id: 'f-my-movie', cls: 'demo' }));
    sheet('2D Demos', [{ items: top }, { title: 'Stories', items: stories }], { search: true });
  }

  // ---------- files ----------
  source() {
    const doc = this.doc;
    return drawnSource(this, {
      doc, hold: HOLD[doc.speed],
      draw: (g, w, h, i, t) => this.paint(g, new DOMMatrix().scale(w / WIDTH, h / HEIGHT), doc.frames[i].poses, doc.frames[i].text, { tick: t }),
    });
  }

  async movie(format) {
    if (!this.doc.frames.length) return toast('Snap a picture first! 📸');
    await makeMovie(this.source(), format);
  }

  picture() {
    const c = document.createElement('canvas');
    c.width = WIDTH;
    c.height = HEIGHT;
    this.paint(c.getContext('2d'), new DOMMatrix(), null, this.doc.text);
    c.toBlob((blob) => { if (blob) saveFile(blob, fileName('2d-picture', 'png')); }, 'image/png');
  }

  async save() {
    const assets = {};
    const voice = this.doc.voice && (await get('asset:' + this.doc.voice));
    if (voice) assets[this.doc.voice] = btoa(String.fromCharCode(...new Uint8Array(voice)));
    saveFile(new Blob([JSON.stringify({ app: 'origami-studio-2d', doc: this.doc, assets })], { type: 'application/json' }), 'my-movie-2d.origami.json');
  }

  openFile() { $('#file').click(); }

  async receive(data) {
    if (data.doc?.v !== 1 || !Array.isArray(data.doc.actors)) throw new Error('not ours');
    for (const [id, b64] of Object.entries(data.assets || {})) await put('asset:' + id, Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer);
    await this.swap(data.doc);
  }

  async startVoice() {
    const rec = await recordVoice();
    if (!rec) return toast('We can’t hear you. Try a sound 🔔');
    this.recorder = rec;
    this.drawTray();
    this.voiceTimer = setTimeout(() => this.stopVoice(), 20000);
  }

  async stopVoice() {
    if (!this.recorder) return;
    clearTimeout(this.voiceTimer);
    const rec = this.recorder;
    this.recorder = null;
    const buf = await rec.stop();
    const id = this.store.id();
    await put('asset:' + id, buf);
    this.doc.voice = id;
    this.commit();
    this.drawTray();
    sound('tada');
  }

  // ---------- keyboard ----------
  key(e) {
    const k = e.key.toLowerCase();
    const step = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k];
    if (step) { this.nudge(...step); clearTimeout(this.keyTimer); this.keyTimer = setTimeout(() => this.moved(), 250); return true; }
    const frame = (by) => { const n = this.doc.frames.length; if (n) this.select((this.doc.cur + by + n) % n); };
    const act = {
      r: () => { if (!e.repeat) this.snap(); }, z: () => this.history('undo'), y: () => this.history('redo'), delete: () => this.remove(), backspace: () => this.remove(),
      ',': () => frame(-1), '.': () => frame(1), d: () => this.demos(), h: () => this.app.toggleClean(),
    }[k];
    act?.();
    return !!act;
  }
}
