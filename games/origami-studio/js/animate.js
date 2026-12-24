// ANIMATE: pose, snap, onion skin, frame strip, magic in-between, sound. And playback.
import * as THREE from 'three';
import { materials } from './paper.js';
import { setFold, isFoldable, stockCreation, noTweak } from './models.js';
import { PALETTE } from './paper.js';
import { textSheet, BUBBLES, CAPTIONS } from './text.js';
import { button, row, slider, sheet, closeSheet, toast, creationThumb, brickButton, el, $ } from './ui.js';
import { clone, put, get } from './state.js';
import { prefs } from './prefs.js';
import { SOUNDS, SONGS, sound, music, silence, playVoice, recordVoice, voiceSeconds } from './audio.js';

const HOLD = { slow: 4, normal: 2, fast: 1 }; // 12-per-second ticks per picture

const mix = (a, b, t) => a + (b - a) * t;
const turn = (a, b, t) => a + (((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI) * t;

export function between(a, b, t) {
  const keys = new Set([...Object.keys(a.parts), ...Object.keys(b.parts)]);
  const parts = {};
  for (const k of keys) {
    const x = a.parts[k] || [0, 0, 0], y = b.parts[k] || [0, 0, 0];
    parts[k] = x.map((v, i) => turn(v, y[i], t));
  }
  const tweak = {};
  for (const k of new Set([...Object.keys(a.tweak || {}), ...Object.keys(b.tweak || {})])) {
    const x = a.tweak?.[k] || noTweak(), y = b.tweak?.[k] || noTweak();
    tweak[k] = {
      p: x.p.map((v, i) => mix(v, y.p[i], t)), r: x.r.map((v, i) => turn(v, y.r[i], t)), s: mix(x.s, y.s, t),
      c: t < 0.5 ? x.c : y.c, hide: t < 0.5 ? x.hide : y.hide,
    };
  }
  return {
    ...(Object.keys(tweak).length && { tweak }),
    ...((t < 0.5 ? a.say : b.say) && { say: { ...(t < 0.5 ? a.say : b.say) } }),
    p: a.p.map((v, i) => mix(v, b.p[i], t)),
    r: a.r.map((v, i) => turn(v, b.r[i], t)),
    s: mix(a.s, b.s, t),
    fold: mix(a.fold ?? 1, b.fold ?? 1, t),
    parts,
  };
}

const betweenCam = (a, b, t) => ({
  t: a.t.map((v, i) => mix(v, b.t[i], t)),
  theta: turn(a.theta, b.theta, t), phi: mix(a.phi, b.phi, t), dist: mix(a.dist, b.dist, t),
});

export class Player {
  constructor(app) {
    this.app = app;
    this.playing = false;
    this.t = 0;
  }

  // In ticks. A long voice recording holds the last picture until it ends.
  length(withVoice = this.playing) {
    const n = this.app.doc.frames.length;
    const pictures = n === 1 ? 12 : n * this.hold();
    return Math.max(pictures, withVoice ? this.voiceTicks || 0 : 0);
  }

  hold() { return HOLD[this.app.doc.speed]; }

  async start({ loop = false, onEnd } = {}) {
    const app = this.app;
    if (!app.doc.frames.length) { toast('Snap a picture first! 📸'); return false; }
    this.voice = app.doc.voice ? await get('asset:' + app.doc.voice) : null;
    this.voiceTicks = this.voice ? Math.ceil((await voiceSeconds(this.voice)) * 12) : 0;
    this.restore = app.engine.getCam();
    this.loop = loop;
    this.onEnd = onEnd;
    this.t = -1;
    this.shown = -1;
    this.playing = true;
    this.paused = false;
    app.ghosts.visible = false;
    // tapping the movie pauses it (during the first-run guide it just stops)
    app.engine.handler = { down: () => ({}), tap: () => (app.tutorial.running ? this.stop() : app.menus.pause()), locked: true };
    document.body.classList.add('playing');
    this.tick();
    return true;
  }

  pause() { if (this.playing) this.paused = true; }
  unpause() { this.paused = false; }
  rewind() { this.t = -1; this.shown = -1; this.paused = false; this.tick(); }

  sounds() {
    const d = this.app.doc;
    silence();
    if (d.music) music(d.music, this.length() / 12);
    playVoice(this.voice);
  }

  tick() {
    if (!this.playing || this.paused) return;
    const app = this.app, d = app.doc;
    this.t++;
    let t = this.t;
    if (t >= this.length()) {
      if (!this.loop) return this.stop(true);
      t = this.t = 0;
      this.shown = -1;
    }
    if (t === 0) this.sounds();
    const i = Math.min(d.frames.length - 1, Math.floor(t / HOLD[d.speed]));
    if (i === this.shown) return;
    this.shown = i;
    this.show(d.frames[i]);
    if (d.frames[i].sound) sound(d.frames[i].sound);
  }

  show(frame) {
    const app = this.app;
    for (const a of app.doc.actors) {
      const rec = app.actors.get(a.id);
      if (rec) app.applyPose(rec, frame.poses[a.id] || { ...a.pose, hide: true });
    }
    app.captionOverride = frame.text || null;
    app.engine.setCam(frame.cam);
  }

  stop(finished = false) {
    if (!this.playing) return;
    const app = this.app;
    this.playing = false;
    this.paused = false;
    app.captionOverride = undefined;
    silence();
    document.body.classList.remove('playing');
    app.syncActors();
    app.engine.setCam(this.restore);
    app.engine.handler = app.mode;
    app.mode.refresh();
    const done = this.onEnd;
    this.onEnd = null;
    done?.(finished);
    app.emit('played');
  }
}

export class Animate {
  constructor(app) {
    this.app = app;
    this.tool = null;
    this.thumbs = new Map();
    this.ghostCache = new Map();
    this.picked = false;
    this.part = null;
    $('#snap').addEventListener('click', () => this.snap());
    $('#play').addEventListener('click', () => this.app.player.start({ loop: prefs.repeat }));
  }

  get d() { return this.app.doc; }
  get actor() { return this.d.actors.find((a) => a.id === this.app.sel); }

  enter() { this.refresh(); }
  exit() { this.stopVoice(); this.app.ghosts.visible = false; this.tool = null; this.picked = false; }

  refresh() {
    if (this.d.cur >= this.d.frames.length) this.d.cur = this.d.frames.length - 1;
    this.tools();
    this.tray();
    this.strip();
    this.onion();
  }

  tools() {
    const t = (id, icon, word, fn) => button(icon, word, fn || (() => { this.tool = this.tool === id ? null : id; this.picked = false; this.refresh(); }), { id: 'anim-' + id, on: this.tool === id });
    const foldable = this.actor && isFoldable(this.actor.def);
    row('#tools', [
      t('add', '➕', 'Add', () => this.addFriend()),
      t('magic', '🪄', 'Magic', () => this.magic()),
      t('say', '💬', 'Talk', () => this.talk()),
      t('text', '🔤', 'Words', () => this.words()),
      t('parts', '🧩', 'Parts'),
      t('turn', '🔄', 'Turn', () => this.edit((p) => { p.r[1] += Math.PI / 8; })),
      foldable && t('fold', '📄', 'Fold'),
      t('big', '⬆️', 'Bigger', () => this.edit((p) => { p.s = Math.min(4, p.s * 1.2); })),
      t('small', '⬇️', 'Smaller', () => this.edit((p) => { p.s = Math.max(0.25, p.s / 1.2); })),
      t('up', '🎈', 'Up', () => this.edit((p) => { p.p[1] = Math.min(6, p.p[1] + 0.4); })),
      t('down', '🪨', 'Down', () => this.edit((p) => { p.p[1] = Math.max(0, p.p[1] - 0.4); })),
      t('speed', '🐢', 'Speed'),
      t('sound', '🔔', 'Sound'),
      t('music', '🎵', 'Music'),
      t('voice', '🎤', 'Voice'),
      t('shot', '🎥', 'Camera'),
      t('remove', '🗑️', 'Remove', () => this.remove()),
    ]);
  }

  tray() {
    const d = this.d;
    let items = [];
    const redo = () => { this.app.commit(); this.refresh(); };
    if (this.picked && d.frames[d.cur]) {
      items = [
        button('👯', 'Copy', () => this.copyFrame(), { id: 'frame-copy' }),
        button('🗑️', 'Delete', () => this.deleteFrame(), { id: 'frame-delete' }),
        button('✅', 'Done', () => { this.picked = false; this.tray(); }, { id: 'frame-done' }),
        el('div', 'hint', `Picture ${d.cur + 1}`),
      ];
    } else if (this.tool === 'speed') {
      items = [['slow', '🐢', 'Slow'], ['normal', '🚶', 'Normal'], ['fast', '🐇', 'Fast']].map(([k, i, w]) => button(i, w, () => { d.speed = k; redo(); }, { on: d.speed === k, id: 'speed-' + k }));
    } else if (this.tool === 'sound') {
      const f = d.frames[d.cur];
      items = Object.entries(SOUNDS).map(([k, [i, w]]) => button(i, w, () => {
        sound(k);
        if (!d.frames[d.cur]) return toast('Snap a picture first! 📸');
        d.frames[d.cur].sound = k;
        redo();
      }, { on: f?.sound === k, id: 'sound-' + k }));
      items.unshift(button('🚫', 'None', () => { if (f) { f.sound = null; redo(); } }, { id: 'sound-none' }));
    } else if (this.tool === 'music') {
      items = [button('🚫', 'None', () => { d.music = null; silence(); redo(); }, { on: !d.music, id: 'music-none' }),
        ...Object.entries(SONGS).map(([k, [i, w]]) => button(i, w, () => { d.music = k; silence(); music(k, 4); redo(); }, { on: d.music === k, id: 'music-' + k }))];
    } else if (this.tool === 'voice') {
      items = [this.recorder
        ? button('⏹️', 'Stop', () => this.stopVoice(), { id: 'voice-stop', cls: 'rec' })
        : button('🔴', 'Record', () => this.startVoice(), { id: 'voice-record' })];
      if (d.voice) {
        items.push(button('▶️', 'Hear', async () => { silence(); playVoice(await get('asset:' + d.voice)); }, { id: 'voice-hear' }),
          button('🗑️', 'Erase', () => { d.voice = null; redo(); }, { id: 'voice-erase' }));
      }
    } else if (this.tool === 'shot') {
      items = [button('📌', 'Keep', () => { d.shots = [...d.shots, this.app.engine.getCam()].slice(-8); sound('pop'); redo(); }, { id: 'shot-keep' }),
        ...d.shots.map((s, i) => button('🎥', String(i + 1), () => { this.app.engine.setCam(s); }, { id: 'shot-' + i }))];
    } else if (this.tool === 'fold' && this.actor && isFoldable(this.actor.def)) {
      const actor = this.actor;
      items = [slider('📄', actor.pose.fold ?? 1, 0, 1, (v) => {
        actor.pose.fold = Math.round(v * 100) / 100;
        this.app.applyPose(this.app.actors.get(actor.id), actor.pose);
        this.onion();
      }, () => this.app.commit())];
    }
    if (this.tool === 'parts' && !this.picked) items = this.partItems();
    row('#tray', items);
    this.markPart();
  }

  // ---------- words ----------
  talk() {
    const a = this.actor || (this.d.actors.length === 1 && this.d.actors[0]);
    if (!a) return toast(this.d.actors.length ? 'Tap a friend first! 👆' : 'Tap Add first! ➕');
    this.app.sel = a.id;
    textSheet({
      title: 'Say what?', current: a.pose.say?.t, styles: BUBBLES, style: a.pose.say?.k || 'talk',
      onDone: (t, k) => {
        if (t) a.pose.say = { t, k };
        else delete a.pose.say;
        this.app.syncActors();
        this.app.commit();
        this.refresh();
        sound('pop');
      },
    });
  }

  words() {
    textSheet({
      title: 'Words on screen', current: this.d.text?.t, styles: CAPTIONS, style: this.d.text?.at || 'top',
      onDone: (t, at) => {
        this.d.text = t ? { t, at } : null;
        this.app.commit();
        this.refresh();
        sound('pop');
      },
    });
  }

  // ---------- parts ----------
  partKeys() {
    const a = this.actor || (this.d.actors.length === 1 && this.d.actors[0]);
    const rec = a && this.app.actors.get(a.id);
    return rec ? [...rec.obj.userData.parts.keys()] : [];
  }

  selectedPart() {
    if (this.tool !== 'parts') return null;
    const a = this.actor || (this.d.actors.length === 1 && this.d.actors[0]);
    const group = a && this.app.actors.get(a.id)?.obj.userData.parts.get(this.part);
    return group ? { key: this.part, group, actor: a } : null;
  }

  tweak(actor, key) {
    actor.pose.tweak ||= {};
    return (actor.pose.tweak[key] ||= noTweak());
  }

  markPart() {
    const s = this.app.mode === this && this.selectedPart();
    this.app.partBox.visible = !!s && s.group.visible;
    if (s) {
      this.app.actors.get(s.actor.id).obj.updateMatrixWorld(true);
      this.app.partBox.setFromObject(s.group);
    }
  }

  changePart(fn) {
    const s = this.selectedPart();
    if (!s) return;
    this.app.sel = s.actor.id;
    fn(this.tweak(s.actor, s.key), s);
    this.app.applyPose(this.app.actors.get(s.actor.id), s.actor.pose);
    this.app.commit();
    this.onion();
    this.tray();
    sound('pop');
  }

  stepPart(by) {
    const keys = this.partKeys();
    if (!keys.length) return;
    const i = keys.indexOf(this.part);
    this.part = keys[(i + by + keys.length) % keys.length];
    this.tray();
  }

  partItems() {
    const keys = this.partKeys();
    if (!keys.length) return [el('div', 'hint', this.d.actors.length ? '👆 Tap a friend' : 'Tap Add ➕')];
    if (!keys.includes(this.part)) this.part = keys[0];
    const [piece, name] = this.part.split('/');
    const nice = name.replace(/\.(\d+)$/, (_, i) => ' ' + (Number(i) + 1)).replaceAll('_', ' ') + (Number(piece) ? ' ' + (Number(piece) + 1) : '');
    const spin = (axis) => () => this.changePart((t) => { t.r[axis] = Math.round((t.r[axis] + Math.PI / 8) * 1000) / 1000; });
    const hidden = this.selectedPart()?.actor.pose.tweak?.[this.part]?.hide;
    return [
      button('◀', 'Last', () => this.stepPart(-1), { id: 'part-prev' }),
      el('div', 'hint part-name', nice),
      button('▶', 'Next', () => this.stepPart(1), { id: 'part-next' }),
      button('🔄', 'Turn', spin(1), { id: 'part-turn' }),
      button('↕️', 'Tip', spin(0), { id: 'part-tip' }),
      button('🎡', 'Roll', spin(2), { id: 'part-roll' }),
      button('⬆️', 'Bigger', () => this.changePart((t) => { t.s = Math.min(3, t.s * 1.2); }), { id: 'part-big' }),
      button('⬇️', 'Smaller', () => this.changePart((t) => { t.s = Math.max(0.3, t.s / 1.2); }), { id: 'part-small' }),
      button('🙈', hidden ? 'Show' : 'Hide', () => this.changePart((t) => { t.hide = !t.hide; }), { id: 'part-hide' }),
      button('↩️', 'Reset', () => this.changePart((t, s) => { delete s.actor.pose.tweak[s.key]; delete s.actor.pose.parts[s.key]; }), { id: 'part-reset' }),
      ...PALETTE.map((c, i) => button('', '', () => this.changePart((t) => { t.c = c; }), { color: c, label: 'part color ' + (i + 1), cls: 'chip', id: 'part-color-' + i })),
    ];
  }

  edit(fn) {
    const a = this.actor || (this.d.actors.length === 1 && this.d.actors[0]);
    if (!a) return toast(this.d.actors.length ? 'Tap a friend first! 👆' : 'Tap Add first! ➕');
    this.app.sel = a.id;
    fn(a.pose);
    this.app.syncActors();
    this.app.commit();
    this.onion();
    this.app.emit('moved');
  }

  remove() {
    const a = this.actor;
    if (!a) return toast('Tap a friend first! 👆');
    this.d.actors = this.d.actors.filter((x) => x !== a);
    for (const f of this.d.frames) delete f.poses[a.id];
    this.app.syncActors();
    this.thumbs.clear();
    this.app.commit();
    sound('whoosh');
    this.refresh();
    this.app.undoable('Friend removed');
  }

  addFriend() {
    const app = this.app;
    const card = (name, def, id) => button('', name, () => {
      closeSheet();
      this.lately = [{ name, def, id }, ...(this.lately || []).filter((x) => x.id !== id)].slice(0, 4);
      app.addActor(def);
      sound('pop');
      this.refresh();
    }, { img: creationThumb(app, def), id });
    const sections = [];
    if (this.lately?.length) sections.push({ title: 'Used lately', items: this.lately.map((x) => card(x.name, x.def, 'lately-' + x.id)) });
    if (app.box.length) sections.push({ title: 'My Paper Box', items: app.box.map((b) => card(b.name, b.def, 'friend-' + b.id)) });
    sections.push({ items: [brickButton(app, (def) => { app.addActor(def); this.refresh(); })] });
    const order = ['Animals', 'People', 'Monsters', 'Vehicles', 'Food', 'Stuff', 'Trees', 'Houses'];
    for (const cat of order) {
      sections.push({ title: cat, items: app.library.list().filter((r) => r.cat === cat).map((r) => card(r.name, stockCreation(r), 'friend-' + r.id)) });
    }
    sheet('Friends', sections, { search: true });
  }

  // ---------- pictures ----------
  poses() {
    const out = {};
    for (const a of this.d.actors) if (!a.pose.hide) out[a.id] = clone(a.pose);
    return out;
  }

  grabThumb() {
    const g = this.app.ghosts.visible, r = this.app.ring.visible, b = this.app.partBox.visible;
    this.app.ghosts.visible = this.app.ring.visible = this.app.partBox.visible = false;
    const url = this.app.engine.grab(96);
    this.app.ghosts.visible = g;
    this.app.ring.visible = r;
    this.app.partBox.visible = b;
    return url;
  }

  snap() {
    const d = this.d;
    if (d.frames.length >= 600) return toast('Your movie is full! 🎬');
    const frame = { id: this.app.store.id(), poses: this.poses(), cam: this.app.engine.getCam(), sound: null, text: d.text ? { ...d.text } : null };
    d.cur = d.cur < 0 ? d.frames.length : d.cur + 1;
    d.frames.splice(d.cur, 0, frame);
    d.cam = frame.cam;
    this.thumbs.set(frame.id, this.grabThumb());
    this.picked = false;
    sound('pop');
    if (prefs.buzz) navigator.vibrate?.(25);
    const flash = $('#flash');
    flash.classList.remove('go');
    void flash.offsetWidth;
    flash.classList.add('go');
    this.app.commit();
    this.refresh();
    this.app.emit('snap');
  }

  select(i) {
    const d = this.d, frame = d.frames[i];
    d.cur = i;
    for (const a of d.actors) {
      a.pose = frame.poses[a.id] ? clone(frame.poses[a.id]) : { ...a.pose, hide: true };
    }
    this.app.engine.setCam(frame.cam);
    d.text = frame.text ? { ...frame.text } : null;
    this.app.syncActors();
    this.picked = true;
    this.app.commit();
    this.refresh();
  }

  copyFrame() {
    const d = this.d;
    const copy = clone(d.frames[d.cur]);
    copy.id = this.app.store.id();
    d.frames.splice(++d.cur, 0, copy);
    sound('pop');
    this.app.commit();
    this.refresh();
  }

  deleteFrame() {
    const d = this.d;
    d.frames.splice(d.cur, 1);
    d.cur = Math.min(d.cur, d.frames.length - 1);
    this.picked = d.cur >= 0;
    sound('whoosh');
    this.app.commit();
    this.refresh();
    this.app.undoable('Picture deleted');
  }

  move(from, to) {
    const d = this.d;
    if (from === to) return;
    const [f] = d.frames.splice(from, 1);
    d.frames.splice(to, 0, f);
    d.cur = to;
    this.app.commit();
    this.refresh();
  }

  magic(count = 3) {
    const d = this.d;
    if (d.frames.length < 2) return toast('Snap two pictures first! 📸📸');
    let i = d.cur < 0 ? d.frames.length - 1 : d.cur;
    if (i >= d.frames.length - 1) i = d.frames.length - 2;
    const a = d.frames[i], b = d.frames[i + 1];
    const extra = [];
    for (let k = 1; k <= count; k++) {
      const t = k / (count + 1), poses = {};
      for (const id of new Set([...Object.keys(a.poses), ...Object.keys(b.poses)])) {
        poses[id] = a.poses[id] && b.poses[id] ? between(a.poses[id], b.poses[id], t) : clone(a.poses[id] || b.poses[id]);
      }
      extra.push({ id: this.app.store.id(), poses, cam: betweenCam(a.cam, b.cam, t), sound: null, text: a.text ? { ...a.text } : null });
    }
    d.frames.splice(i + 1, 0, ...extra);
    d.cur = i + count + 1;
    sound('tada');
    this.app.commit();
    this.refresh();
    this.app.emit('magic');
  }

  // Draw missing little pictures (after loading a project or undo).
  fillThumbs() {
    const missing = this.d.frames.filter((f) => !this.thumbs.has(f.id));
    if (!missing.length || this.app.player.playing || this.app.exporting) return;
    const cam = this.app.engine.getCam();
    for (const f of missing.slice(0, 10)) {
      this.app.player.show(f);
      this.thumbs.set(f.id, this.grabThumb());
    }
    this.app.captionOverride = undefined;
    this.app.syncActors();
    this.app.engine.setCam(cam);
    // the rest a little later, so a long movie opens at once
    clearTimeout(this.thumbTimer);
    if (missing.length > 10) {
      this.thumbTimer = setTimeout(() => {
        if (this.app.mode !== this || this.app.flat.open) return;
        if (this.app.player.playing || this.app.exporting || this.app.engine.dragging) return this.fillThumbs();
        this.fillThumbs();
        for (const b of $('#strip').querySelectorAll('.frame')) {
          const url = this.thumbs.get(this.d.frames[b.dataset.i]?.id);
          if (url) b.firstChild.src = url;
        }
      }, 120);
    }
  }

  strip() {
    const strip = $('#strip'), x = strip.scrollLeft;
    this.fillThumbs();
    const items = this.d.frames.map((f, i) => {
      const b = el('button', 'frame' + (i === this.d.cur ? ' on' : ''));
      b.type = 'button';
      b.dataset.i = i;
      b.setAttribute('aria-label', 'picture ' + (i + 1));
      const img = el('img');
      img.src = this.thumbs.get(f.id) || '';
      img.draggable = false;
      b.append(img, el('span', '', (f.sound ? '🔔' : '') + (i + 1)));
      this.dragFrame(b, i);
      return b;
    });
    if (!items.length) items.push(el('div', 'hint', 'Tap the red camera'));
    const per = HOLD[this.d.speed] / 12;
    const n = this.d.frames.length;
    const info = el('div', 'strip-info');
    if (n) info.append(el('b', '', `${Math.max(0, this.d.cur) + 1}/${n}`), el('span', '', `${(n === 1 ? 1 : n * per).toFixed(1)} sec`));
    else info.append(el('b', '', 'No pictures'), el('span', '', 'Press 📸 or R'));
    strip.replaceChildren(info, ...items);
    $('#snap .count').textContent = n + 1;
    $('#play').classList.toggle('empty', !n);
    strip.scrollLeft = x;
    strip.querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  // Tap to choose. Hold, then slide, to reorder.
  dragFrame(b, i) {
    let timer = 0, held = false, to = i, start = null;
    b.addEventListener('pointerdown', (ev) => {
      start = { x: ev.clientX, y: ev.clientY };
      held = false;
      timer = setTimeout(() => {
        held = true;
        b.classList.add('lift');
        try { b.setPointerCapture(ev.pointerId); } catch { /* synthetic */ }
      }, 320);
    });
    b.addEventListener('pointermove', (ev) => {
      if (!start) return;
      if (!held) {
        if (Math.abs(ev.clientX - start.x) > 10) { clearTimeout(timer); start = null; } // just scrolling
        return;
      }
      b.style.transform = `translateX(${ev.clientX - start.x}px)`;
      // only pictures count: the counter at the start of the strip is not one
      const over = [...$('#strip').querySelectorAll('.frame')].find((o) => {
        if (o === b) return false;
        const r = o.getBoundingClientRect();
        return ev.clientX >= r.left && ev.clientX <= r.right;
      });
      if (over) to = Number(over.dataset.i);
    });
    b.addEventListener('touchmove', (ev) => { if (held) ev.preventDefault(); }, { passive: false });
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
    b.addEventListener('pointerup', () => {
      clearTimeout(timer);
      if (!start) return;
      start = null;
      if (held) this.move(i, to);
      else this.select(i);
    });
    b.addEventListener('pointercancel', () => { clearTimeout(timer); start = null; b.style.transform = ''; b.classList.remove('lift'); });
    b.addEventListener('click', (ev) => { if (ev.detail === 0) this.select(i); }); // keyboard
  }

  // A faint copy of the last picture, only for things that have moved since.
  onion() {
    if (prefs.onion === false) { this.app.ghosts.visible = false; return; }
    const app = this.app, frame = this.d.frames[this.d.cur];
    app.ghosts.clear();
    app.ghosts.visible = app.mode === this && !app.player.playing;
    if (!frame) return;
    for (const a of this.d.actors) {
      const pose = frame.poses[a.id];
      if (!pose || JSON.stringify(pose) === JSON.stringify(a.pose)) continue;
      let rec = this.ghostCache.get(a.id);
      const key = JSON.stringify(a.def);
      if (!rec || rec.key !== key) {
        rec = app.makeActor(a.def);
        this.ghostCache.set(a.id, rec);
      }
      app.applyPose(rec, pose);
      setFold(rec.obj, pose.fold ?? 1);
      rec.obj.traverse((o) => {
        if (o.isMesh) { o.material = materials().ghost; o.castShadow = o.receiveShadow = false; }
        if (o.isLineSegments) o.visible = false;
      });
      app.ghosts.add(rec.obj);
    }
  }

  async startVoice() {
    const rec = await recordVoice();
    if (!rec) return toast('We can’t hear you. Try a sound 🔔');
    this.recorder = rec;
    this.tray();
    this.voiceTimer = setTimeout(() => this.stopVoice(), 20000);
  }

  async stopVoice() {
    if (!this.recorder) return;
    clearTimeout(this.voiceTimer);
    const rec = this.recorder;
    this.recorder = null;
    const buf = await rec.stop();
    const id = this.app.store.id();
    await put('asset:' + id, buf);
    this.d.voice = id;
    this.app.commit();
    this.tray();
    sound('tada');
  }

  // ---------- touch ----------
  // In Parts mode: tap picks one part, dragging slides it.
  dragPart(p, hit, actor, rec) {
    const engine = this.app.engine;
    this.part = hit.object.userData.key;
    this.tray();
    const group = rec.obj.userData.parts.get(this.part);
    const normal = engine.camera.getWorldDirection(new THREE.Vector3()).negate();
    const grab = engine.onPlane(p, normal, hit.point);
    const before = JSON.stringify(actor.pose);
    let start = null;
    return {
      move: (q) => {
        const now = engine.onPlane(q, normal, hit.point);
        if (!grab || !now) return;
        start ||= [...this.tweak(actor, this.part).p];
        rec.obj.updateMatrixWorld(true);
        const turnBack = group.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
        const d = now.clone().sub(grab).applyQuaternion(turnBack).divide(group.parent.getWorldScale(new THREE.Vector3()));
        this.tweak(actor, this.part).p = start.map((v, i) => Math.round((v + d.getComponent(i)) * 1000) / 1000);
        this.app.applyPose(rec, actor.pose);
        this.markPart();
      },
      up: () => { if (start) { this.app.commit(); this.onion(); } },
      cancel: () => { actor.pose = JSON.parse(before); this.app.applyPose(rec, actor.pose); },
    };
  }

  down(p) {
    const app = this.app, engine = app.engine;
    const hit = engine.hit(p, [...app.actors.values()].map((r) => r.obj));
    if (!hit) return null;
    let o = hit.object;
    while (o && o.userData.actor === undefined) o = o.parent;
    const actor = this.d.actors.find((a) => a.id === o.userData.actor);
    const rec = app.actors.get(actor.id);
    const was = app.sel;
    app.sel = actor.id;
    this.picked = false;
    if (was !== actor.id) { this.tools(); this.tray(); }
    const start = clone(actor.pose);
    let changed = false;
    if (this.tool === 'parts') return this.dragPart(p, hit, actor, rec);
    const done = () => {
      if (!changed) return;
      app.commit();
      this.onion();
      app.emit('moved');
    };
    const cancel = () => { actor.pose = start; app.applyPose(rec, start); };
    // touching any brick of an arm or head swings the whole arm or head
    let swung = rec.obj.userData.parts.get(hit.object.userData.key);
    while (swung && !swung.userData.move) swung = swung.parent;
    const movable = !!swung, key = swung?.userData.key;

    if (movable) { // swing an arm, a head, a wing around its joint
      const part = swung;
      const base = actor.pose.tweak?.[key]?.r || [0, 0, 0];
      rec.obj.updateMatrixWorld(true);
      const pivot = engine.toScreen(part.getWorldPosition(new THREE.Vector3()));
      const angle = (q) => Math.atan2(-(q.y - pivot.y), q.x - pivot.x);
      const a0 = angle(p);
      const parentQ = part.parent.getWorldQuaternion(new THREE.Quaternion());
      const startQ = part.quaternion.clone();
      const axis = engine.camera.getWorldDirection(new THREE.Vector3()).negate();
      return {
        move: (q) => {
          changed = true;
          const spin = new THREE.Quaternion().setFromAxisAngle(axis, angle(q) - a0);
          const world = spin.multiply(parentQ.clone().multiply(startQ));
          part.quaternion.copy(parentQ.clone().invert().multiply(world));
          actor.pose.parts[key] = [part.rotation.x, part.rotation.y, part.rotation.z].map((v, i) => Math.round((v - base[i]) * 1000) / 1000);
        },
        up: done, cancel,
      };
    }
    const normal = new THREE.Vector3(0, 1, 0), level = hit.point.clone();
    const grab = engine.onPlane(p, normal, level);
    return {
      move: (q) => {
        const now = engine.onPlane(q, normal, level);
        if (!grab || !now) return;
        changed = true;
        const c = (v) => Math.round(Math.max(-12, Math.min(12, v)) * 100) / 100;
        actor.pose.p = [c(start.p[0] + now.x - grab.x), start.p[1], c(start.p[2] + now.z - grab.z)];
        app.applyPose(rec, actor.pose);
      },
      up: done, cancel,
    };
  }
}
