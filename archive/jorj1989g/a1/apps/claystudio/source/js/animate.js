// ANIMATE: pose things, tap the big red camera to snap a frame. Onion skin, frame strip,
// camera shots, speed, magic in-between, sounds, music and voice.
import { THREE } from './three-loader.js';
import { $, btn, setTools, setOptions, radio, tile, grid, label, openSheet, closeSheet, toast, rowOf, buzz, optLabel } from './ui.js';
import { stockDef, getPose, setPose, lerpPose, partsOf, uid, ensureStock } from './models.js';
import { ghostMaterial } from './clay.js';
import { glowOne, setGlow } from './stage.js';
import { stockGrid, boxTiles } from './make.js';
import { SOUNDS, MUSIC, startVoice, stopVoice, audio } from './audio.js';
import { play, stopPlayback, showFrame, SPEEDS, isPlaying } from './player.js';
import * as store from './store.js';
import { TEXT_STYLES, QUICK, TEXT_COLORS } from './text.js';
import { demoSheet } from './demos.js';

const st = { tool: 'move', actor: null, part: null, frame: -1, onion: true, ghosts: null, recording: false, text: null };
let app;

function actorOf(o) { while (o && !o.userData.uid) o = o.parent; return o; }
function pickActor(info) {
  const h = app.stage.pick(info.x, info.y, [app.actorsRoot]);
  return h ? { hit: h, actor: actorOf(h.object) } : null;
}
function selectActor(a) {
  if (st.actor) setGlow(st.actor, false); st.actor = a; if (a) { setGlow(a, true); st.text = null; }
  app.stage.dirty = true; app.showPad(!!(a || st.text)); if (a || !st.text) textOptions();
}
function groundPoint(x, y) {
  app.stage.setRay(x, y);
  const h = app.stage.ray.intersectObject(app.world.ground, false)[0];
  if (h) return h.point;
  return app.stage.rayPlane(x, y, new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));
}

// ---------- adding things
async function addActor(def) {
  closeSheet();
  if (def.stock) await ensureStock(def.stock);
  const r = app.stage.canvas.getBoundingClientRect();
  const p = groundPoint(r.left + r.width / 2, r.top + r.height * 0.55) || new THREE.Vector3();
  p.x = THREE.MathUtils.clamp(p.x, -9, 9); p.z = THREE.MathUtils.clamp(p.z, -9, 9);
  // spread out if something is already here
  for (const g of app.actors.values()) if (g.position.distanceTo(p) < 0.6) p.x += 0.8;
  p.y = app.world.heightAt(p.x, p.z);
  const cam = app.stage.camera.position;
  const yaw = Math.atan2(cam.x - p.x, cam.z - p.z);
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
  const a = { uid: uid('a'), def: JSON.parse(JSON.stringify(def)), pose: { t: [p.x, p.y, p.z, q.x, q.y, q.z, q.w, 1, 1, 1], q: [] } };
  app.project.actors.push(a);
  await app.sync();
  const g = app.actors.get(a.uid);
  a.pose = getPose(g);
  selectActor(g); setTool('move');
  app.commit(); app.emit('added', a);
  toast((def.emoji || '🟠') + ' Drag to move!');
}

async function addSheet() {
  const nodes = [];
  if (app.project.bench && app.project.bench.parts.length) {
    nodes.push(label('🖐️ What you made'), grid([tile('🖐️', 'My clay', () => addActor({ ...app.project.bench, name: 'My clay', emoji: '🖐️' }))]));
  }
  nodes.push(label('📦 My Clay Box'), ...(await boxTiles((def) => addActor(def))));
  nodes.push(...stockGrid((m) => addActor(stockDef(m.id))));
  openSheet('Add', nodes, null, { search: true });
}

// ---------- frames
function snap() {
  if (isPlaying()) return;
  if (!app.project.actors.length) { toast('➕ Add a friend first!'); pointAt('[data-id="add"]'); return; }
  selectActor(null);
  const f = { id: uid('f'), poses: {}, view: app.stage.getView(), texts: JSON.parse(JSON.stringify(app.project.texts || [])) };
  for (const [id, g] of app.actors) if (g.visible) f.poses[id] = getPose(g);
  if (!app.project.shots.length) app.project.shots.push({ view: f.view });
  if (st.ghosts) st.ghosts.visible = false;
  f.thumb = app.stage.thumb();
  const at = st.frame >= 0 ? st.frame + 1 : app.project.frames.length;
  app.project.frames.splice(at, 0, f);
  st.frame = at;
  $('#snap').classList.remove('flash'); void $('#snap').offsetWidth; $('#snap').classList.add('flash');
  const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  buzz(20);
  try { audio(); SOUNDS.pop.play(); } catch (e) { /* sound is optional */ }
  app.commit(); app.emit('snap', f);
  renderFrames(); updateGhosts();
}

function selectFrame(i) {
  st.frame = i;
  const f = app.project.frames[i];
  if (f) {
    for (const [id, g] of app.actors) { if (f.poses[id]) setPose(g, f.poses[id]); }
    if (f.view) app.stage.setView(f.view);
    if (f.texts) { app.project.texts = JSON.parse(JSON.stringify(f.texts)); app.texts.sync(app.project.texts); }
  }
  renderFrames(); updateGhosts(); frameOptions();
}

function frameOptions() {
  const fs = app.project.frames, i = st.frame;
  if (i < 0 || !fs[i]) return setOptions([]);
  setOptions([
    optLabel('Frame ' + (i + 1)),
    btn('⬅️', 'Left', () => moveFrame(i, i - 1)),
    btn('➡️', 'Right', () => moveFrame(i, i + 1)),
    btn('📋', 'Copy', () => { const c = JSON.parse(JSON.stringify(fs[i])); c.id = uid('f'); fs.splice(i + 1, 0, c); st.frame = i + 1; app.commit(); renderFrames(); toast('📋 Copied!'); }),
    btn('🗑️', 'Delete', () => { const [gone] = fs.splice(i, 1); delete app.project.voices[gone.id]; st.frame = Math.min(i, fs.length - 1); app.commit(); renderFrames(); updateGhosts(); frameOptions(); toast('🗑️'); }),
  ]);
}

function moveFrame(from, to) {
  const fs = app.project.frames;
  if (to < 0 || to >= fs.length || from === to) return;
  const [f] = fs.splice(from, 1); fs.splice(to, 0, f); st.frame = to;
  app.commit(); renderFrames(); frameOptions();
}

function renderFrames() {
  const row = $('#frames'), fs = app.project.frames;
  if (st.frame >= fs.length) st.frame = fs.length - 1;
  row.innerHTML = '';
  if (!fs.length) { row.innerHTML = '<div class="frames-empty">📷 Pose, then tap Snap!</div>'; return; }
  const fps = (SPEEDS[app.project.speed] || SPEEDS.normal).fps;
  const cnt = document.createElement('div'); cnt.className = 'fcount';
  cnt.innerHTML = `<b>${st.frame + 1}/${fs.length}</b>${(fs.length / fps).toFixed(1)}s`;
  row.appendChild(cnt);
  fs.forEach((f, i) => {
    const d = document.createElement('div');
    d.className = 'frame' + (i === st.frame ? ' on' : '');
    d.style.backgroundImage = `url(${f.thumb || ''})`;
    d.innerHTML = `<span class="n">${i + 1}</span>${f.sound ? `<span class="snd">${SOUNDS[f.sound] ? SOUNDS[f.sound].icon : ''}</span>` : ''}${app.project.voices[f.id] ? '<span class="snd" style="left:0;right:auto">🎤</span>' : ''}`;
    d.dataset.i = i; d.setAttribute('role', 'button'); d.setAttribute('aria-label', 'Frame ' + (i + 1)); d.title = 'Frame ' + (i + 1);
    row.appendChild(d);
  });
  const sel = row.querySelector(`.frame[data-i="${st.frame}"]`);
  if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
}

// strip touch: tap selects, swipe scrolls, press-and-hold then drag reorders
function bindStrip() {
  const row = $('#frames');
  row.style.touchAction = 'none';
  let s = null;
  const mine = () => app && app.mode && app.mode.id === 'animate';
  row.addEventListener('pointerdown', (e) => {
    if (!mine()) return;
    const el = e.target.closest('.frame');
    s = { x: e.clientX, x0: e.clientX, el, i: el ? +el.dataset.i : -1, mode: 'wait' };
    row.setPointerCapture(e.pointerId);
    if (el) s.timer = setTimeout(() => { if (s && s.mode === 'wait') { s.mode = 'drag'; el.classList.add('drag'); } }, 380);
  });
  row.addEventListener('pointermove', (e) => {
    if (!s || !mine()) return;
    const dx = e.clientX - s.x; s.x = e.clientX;
    if (s.mode === 'wait' && Math.abs(e.clientX - s.x0) > 8) { s.mode = 'scroll'; clearTimeout(s.timer); }
    if (s.mode === 'scroll') row.scrollLeft -= dx;
    if (s.mode === 'drag' && s.el) s.el.style.transform = `translateX(${e.clientX - s.x0}px) scale(1.15)`;
  });
  const end = (e) => {
    if (!s || !mine()) return;
    clearTimeout(s.timer);
    if (s.mode === 'wait' && s.i >= 0) selectFrame(s.i);
    else if (s.mode === 'drag') {
      const w = s.el.offsetWidth + 8, to = THREE.MathUtils.clamp(s.i + Math.round((e.clientX - s.x0) / w), 0, app.project.frames.length - 1);
      s.el.style.transform = ''; s.el.classList.remove('drag');
      if (to !== s.i) moveFrame(s.i, to); else selectFrame(s.i);
    }
    s = null;
  };
  row.addEventListener('pointerup', end);
  row.addEventListener('pointercancel', end);
}

// ---------- onion skin
function updateGhosts() {
  if (st.ghosts) { app.stage.scene.remove(st.ghosts); st.ghosts = null; }
  const f = app.project.frames[st.frame];
  if (!st.onion || !f) { app.stage.dirty = true; return; }
  const grp = new THREE.Group(); grp.name = 'ghosts';
  for (const [id, g] of app.actors) {
    if (!f.poses[id]) continue;
    const c = g.clone(true);
    c.traverse((o) => { if (o.isMesh) { o.material = ghostMaterial; o.castShadow = false; o.receiveShadow = false; o.userData.noPick = true; o.raycast = () => {}; } });
    setPose(c, f.poses[id]);
    grp.add(c);
  }
  st.ghosts = grp; app.stage.scene.add(grp); app.stage.dirty = true;
}

// ---------- magic in-between
export function magic(count) {
  const fs = app.project.frames, i = st.frame;
  if (i < 0 || i >= fs.length - 1) { toast('📷 Snap 2 poses, pick the first, then ✨'); return false; }
  const a = fs[i], b = fs[i + 1];
  let move = 0;
  for (const id in a.poses) if (b.poses[id]) move = Math.max(move, Math.hypot(a.poses[id].t[0] - b.poses[id].t[0], a.poses[id].t[2] - b.poses[id].t[2]));
  const n = count || app.magicCount || Math.min(8, Math.max(3, Math.round(move * 4) + 3));
  app.magicCount = null;
  const made = [];
  if (st.ghosts) st.ghosts.visible = false;
  for (let k = 1; k <= n; k++) {
    const t = k / (n + 1), e = t * t * (3 - 2 * t); // ease in and out
    const f = { id: uid('f'), poses: {}, view: lerpView(a.view, b.view, e), texts: JSON.parse(JSON.stringify((e < 0.5 ? a.texts : b.texts) || [])) };
    for (const id in a.poses) f.poses[id] = b.poses[id] ? lerpPose(a.poses[id], b.poses[id], e) : a.poses[id];
    showFrame(app, f);
    f.thumb = app.stage.thumb();
    made.push(f);
  }
  for (const g of app.actors.values()) g.visible = true;
  app.texts.sync(app.project.texts);
  fs.splice(i + 1, 0, ...made);
  app.commit();
  st.frame = i + n + 1;
  selectFrame(st.frame);
  toast('✨ Magic! ' + n + ' new frames');
  app.emit('magic');
  return true;
}
function lerpView(a, b, f) {
  if (!a || !b) return a || b;
  let dy = b.y - a.y; while (dy > Math.PI) dy -= Math.PI * 2; while (dy < -Math.PI) dy += Math.PI * 2;
  return { t: a.t.map((v, i) => v + (b.t[i] - v) * f), d: a.d + (b.d - a.d) * f, y: a.y + dy * f, p: a.p + (b.p - a.p) * f };
}

// ---------- camera shots
function shotsSheet() {
  const p = app.project;
  const tiles = p.shots.map((s, i) => tile('🎥', 'Shot ' + (i + 1), () => { app.stage.setView(s.view); p.shot = i; closeSheet(); toast('🎥 Shot ' + (i + 1)); }, { img: s.thumb }));
  const save = tile('➕', 'Save view', () => {
    if (st.ghosts) st.ghosts.visible = false;
    p.shots.push({ view: app.stage.getView(), thumb: app.stage.thumb() }); p.shot = p.shots.length - 1;
    if (st.ghosts) st.ghosts.visible = true;
    app.commit(); closeSheet(); toast('🎥 Saved!');
  });
  openSheet('Camera', [label('Move the camera with your fingers, then save it.'), grid([save, ...tiles])]);
}

// ---------- sound
function soundSheet() {
  const p = app.project, f = p.frames[st.frame];
  const nodes = [label(f ? `🔊 Sound on frame ${st.frame + 1}` : '🔊 Sounds (snap a frame to stick one on)')];
  nodes.push(grid([tile('🚫', 'None', () => { if (f) { delete f.sound; app.commit(); renderFrames(); } closeSheet(); }),
    ...Object.entries(SOUNDS).map(([id, s]) => tile(s.icon, s.word, () => { s.play(); if (f) { f.sound = id; app.commit(); renderFrames(); toast(s.icon + ' on frame ' + (st.frame + 1)); } }))]));
  nodes.push(label('🎵 Music for the whole movie'));
  nodes.push(grid([tile('🚫', 'None', () => { p.music = 'none'; app.commit(); toast('🔇'); }, { cls: p.music === 'none' ? 'on' : '' }),
    ...Object.entries(MUSIC).map(([id, m]) => tile(m.icon, m.word, () => { p.music = id; app.commit(); toast('🎵 ' + m.word); }))]));
  nodes.push(label('🎤 Your voice'));
  const rec = btn(st.recording ? '⏹️' : '🎤', st.recording ? 'Stop' : 'Record', async (b) => {
    if (!f) { toast('📷 Snap a frame first!'); return; }
    if (!st.recording) {
      try { await startVoice(); st.recording = true; b.innerHTML = '<i>⏹️</i><b>Stop</b>'; b.classList.add('on'); }
      catch (e) { toast('🎤 Tap "Allow" to use the microphone'); }
    } else {
      const blob = await stopVoice(); st.recording = false; b.innerHTML = '<i>🎤</i><b>Record</b>'; b.classList.remove('on');
      if (blob) { const key = uid('v'); await store.put('blobs', key, blob); p.voices[f.id] = key; app.commit(); renderFrames(); toast('🎤 Saved on frame ' + (st.frame + 1)); }
    }
  }, { cls: 'big' });
  nodes.push(rowOf([rec]));
  openSheet('Sound', nodes, async () => { if (st.recording) { await stopVoice(); st.recording = false; } });
}

// ---------- chat bubbles and text
function textSheet(edit) {
  const p = app.project;
  const cur = edit ? { ...edit } : { style: 'talk', text: '', color: TEXT_COLORS[0] };
  const input = document.createElement('input');
  input.type = 'text'; input.className = 'textin'; input.maxLength = 80; input.placeholder = 'Type words here…'; input.value = cur.text;
  const styles = radio(TEXT_STYLES.map((t) => btn(t.icon, t.word, null, { id: t.id })), (id) => { cur.style = id; }, cur.style);
  const colors = TEXT_COLORS.map((c) => { const b = document.createElement('button'); b.className = 'swatch' + (c === cur.color ? ' on' : ''); b.style.background = c;
    b.onclick = () => { cur.color = c; colors.forEach((x) => x.classList.toggle('on', x === b)); }; return b; });
  const done = btn('✅', edit ? 'Change' : 'Add', () => {
    cur.text = input.value.trim() || '…';
    if (edit) { Object.assign(edit, cur); }
    else {
      const it = { id: uid('t'), style: cur.style, text: cur.text, color: cur.color };
      if (cur.style === 'caption') it.top = false;
      else if (cur.style !== 'sign' && (st.actor || app.actors.size)) it.uid = (st.actor || [...app.actors.values()][0]).userData.uid;
      else { const r = app.stage.canvas.getBoundingClientRect(); const gp = groundPoint(r.left + r.width / 2, r.top + r.height / 2) || new THREE.Vector3(); it.pos = [gp.x, gp.y + 0.9, gp.z]; }
      p.texts.push(it);
    }
    app.texts.sync(p.texts); app.commit(); closeSheet();
    toast(edit ? '✏️ Changed!' : '💬 Added! Snap to keep it in the movie');
  }, { cls: 'primary' });
  openSheet(edit ? 'Change words' : 'Add words', [
    rowOf([input, done]), label('Quick words'),
    rowOf(QUICK.map((q) => { const b = document.createElement('button'); b.className = 'chipbtn'; b.textContent = q; b.onclick = () => { input.value = q; }; return b; })),
    label('Style'), rowOf(styles), label('Color'), rowOf(colors),
    label(st.actor ? '💬 It will float above the friend you picked.' : 'Tip: tap a friend first, then 💬 Talk, to make them talk.'),
  ]);
  setTimeout(() => input.focus(), 250);
}
function selectText(id) {
  if (st.actor) { setGlow(st.actor, false); st.actor = null; }
  st.text = id; textOptions();
  const it = app.project.texts.find((t) => t.id === id);
  app.showPad(!!(it && !it.uid && it.style !== 'caption'));
}
function textOptions() {
  const it = st.text && app.project.texts.find((t) => t.id === st.text);
  if (!it) { st.text = null; return frameOptions(); }
  setOptions([
    optLabel('Words'),
    btn('✏️', 'Change', () => textSheet(it)),
    it.style === 'caption' ? btn(it.top ? '⬇️' : '⬆️', it.top ? 'Bottom' : 'Top', () => { it.top = !it.top; app.commit(); textOptions(); }) : null,
    btn('➕', 'Bigger', () => { it.size = Math.min(3, (it.size || 1) * 1.2); app.commit(); app.stage.dirty = true; }),
    btn('➖', 'Smaller', () => { it.size = Math.max(0.4, (it.size || 1) / 1.2); app.commit(); app.stage.dirty = true; }),
    btn('🗑️', 'Remove', () => removeText(it.id)),
    btn('✔️', 'Done', () => { st.text = null; app.showPad(false); frameOptions(); }),
  ]);
}
function removeText(id) {
  app.project.texts = app.project.texts.filter((t) => t.id !== id);
  app.texts.sync(app.project.texts); st.text = null; app.showPad(false); app.commit(); frameOptions(); toast('🗑️');
}

/** Arrow keys / on-screen pad. */
function nudge(a, dx, dz, dy, turn) {
  const { f, r } = a.camDirs(), step = 0.12;
  const it = st.text && a.project.texts.find((t) => t.id === st.text);
  if (it && it.pos) {
    const v = new THREE.Vector3().fromArray(it.pos).addScaledVector(r, dx * step).addScaledVector(f, dz * step); v.y += dy * step;
    it.pos = v.toArray(); a.stage.dirty = true; a.commitSoon(); return;
  }
  const g = st.actor;
  if (!g) { toast('👆 Tap a friend first'); return; }
  const lift = g.position.y - a.world.heightAt(g.position.x, g.position.z);
  g.position.addScaledVector(r, dx * step).addScaledVector(f, dz * step);
  g.position.x = THREE.MathUtils.clamp(g.position.x, -11, 11); g.position.z = THREE.MathUtils.clamp(g.position.z, -11, 11);
  g.position.y = a.world.heightAt(g.position.x, g.position.z) + Math.max(0, lift + dy * step);
  if (turn) g.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), turn * 0.2);
  a.stage.dirty = true; a.emit('moved', g); a.commitSoon();
}

// ---------- tools
function setTool(t) {
  st.tool = t;
  document.querySelectorAll('#tools .btn[data-id]').forEach((b) => b.classList.toggle('on', b.dataset.id === t));
}

function tools() {
  const T = (id, icon, word) => btn(icon, word, () => setTool(id), { id });
  const sp = SPEEDS[app.project.speed] || SPEEDS.normal;
  setTools([
    btn('➕', 'Add', addSheet, { id: 'add', key: 'A' }),
    T('move', '✋', 'Move'), T('lift', '🎈', 'Up'), T('turn', '🔄', 'Turn'), T('bend', '💪', 'Bend'), T('pull', '🧲', 'Pull'), T('size', '↕️', 'Size'), T('remove', '🗑️', 'Delete'),
    btn('💬', 'Talk', () => textSheet(), { id: 'talk', key: 'T' }),
    btn('✨', 'Magic', () => magic(), { id: 'magic', key: 'M' }),
    btn('👻', 'Ghost', (b) => { st.onion = !st.onion; b.classList.toggle('on', st.onion); updateGhosts(); }, { on: st.onion }),
    btn('🎥', 'Camera', shotsSheet),
    btn('🔊', 'Sound', soundSheet),
    btn(sp.icon, sp.word, (b) => {
      const order = ['slow', 'normal', 'fast'], next = order[(order.indexOf(app.project.speed || 'normal') + 1) % 3];
      app.project.speed = next; app.commit(); b.innerHTML = `<i>${SPEEDS[next].icon}</i><b>${SPEEDS[next].word}</b>`;
    }),
    btn('▶️', 'Play', () => previewPlay(), { id: 'play', key: 'Space' }),
    btn('🎞️', 'Demos', () => demoSheet(app), { id: 'demos' }),
  ]);
  setTool(st.tool);
}

export async function previewPlay() {
  if (!app.project.frames.length) { toast('📷 Snap some frames first!'); return; }
  if (isPlaying()) { stopPlayback(); return; }
  selectActor(null);
  if (st.ghosts) st.ghosts.visible = false;
  const playBtn = document.querySelector('[data-id="play"]');
  if (playBtn) playBtn.innerHTML = '<i>⏹️</i><b>Stop</b>';
  const finished = await play(app, { onFrame: (i) => { st.frame = i; const row = $('#frames'); row.querySelectorAll('.frame').forEach((c) => c.classList.toggle('on', +c.dataset.i === i)); } });
  if (playBtn) playBtn.innerHTML = '<i>▶️</i><b>Play</b>';
  if (!app.mode || app.mode.id !== 'animate') return finished; // the child switched tabs while it played
  selectFrame(Math.max(0, st.frame));
  return finished;
}

// ---------- touch on the 3D view
const drag = { actor: null, part: null, startY: 0, lift: 0 };
const handler = {
  onDown(info) {
    if (isPlaying()) { stopPlayback(); return false; }
    drag.text = null; drag.actor = null;
    const tid = app.texts.pick(app.stage, info.x, info.y);
    if (tid && st.tool === 'move') {
      const it = app.project.texts.find((t) => t.id === tid);
      if (it && it.pos) { drag.text = it; drag.plane = new THREE.Plane().setFromNormalAndCoplanarPoint(app.stage.camera.getWorldDirection(new THREE.Vector3()), new THREE.Vector3().fromArray(it.pos)); return true; }
    }
    if (tid) return false;
    if (!['move', 'lift', 'turn', 'bend', 'size', 'pull'].includes(st.tool)) return false;
    const r = pickActor(info); if (!r) return false;
    drag.actor = r.actor; drag.part = r.hit.object;
    while (drag.part && drag.part.parent !== drag.actor && !drag.part.userData.part) drag.part = drag.part.parent;
    drag.lift = r.actor.position.y - app.world.heightAt(r.actor.position.x, r.actor.position.z);
    drag.off = null;
    return true;
  },
  onDragStart(info) {
    if (drag.text) { selectText(drag.text.id); return; }
    selectActor(drag.actor);
    if (st.tool === 'bend' || st.tool === 'pull') { setGlow(drag.actor, false); glowOne(drag.part, true); }
    if (st.tool === 'pull') { drag.plane = new THREE.Plane().setFromNormalAndCoplanarPoint(app.stage.camera.getWorldDirection(new THREE.Vector3()), drag.part.getWorldPosition(new THREE.Vector3())); drag.last = app.stage.rayPlane(info.x, info.y, drag.plane); }
    if (st.tool === 'move') { const gp = groundPoint(info.x, info.y); if (gp) drag.off = drag.actor.position.clone().sub(gp).setY(0); }
  },
  onDrag(info) {
    if (drag.text) { const p = app.stage.rayPlane(info.x, info.y, drag.plane); if (p) drag.text.pos = p.toArray(); return; }
    const a = drag.actor; if (!a) return;
    if (st.tool === 'pull') {
      const p = app.stage.rayPlane(info.x, info.y, drag.plane); if (!p || !drag.last) return;
      const par = drag.part.parent, A = par.worldToLocal(drag.last.clone()), B = par.worldToLocal(p.clone());
      drag.part.position.add(B.sub(A)); drag.last = p; return;
    }
    if (st.tool === 'move') {
      const gp = groundPoint(info.x, info.y); if (!gp) return;
      if (drag.off) gp.add(drag.off);
      a.position.x = THREE.MathUtils.clamp(gp.x, -11, 11); a.position.z = THREE.MathUtils.clamp(gp.z, -11, 11);
      a.position.y = app.world.heightAt(a.position.x, a.position.z) + drag.lift;
      app.emit('moved', a);
    } else if (st.tool === 'lift') {
      drag.lift = Math.max(0, drag.lift - info.dy * 0.01);
      a.position.y = app.world.heightAt(a.position.x, a.position.z) + drag.lift;
    } else if (st.tool === 'turn') {
      a.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), info.dx * 0.015);
      const right = new THREE.Vector3().setFromMatrixColumn(app.stage.camera.matrixWorld, 0);
      a.rotateOnWorldAxis(right, info.dy * 0.01);
    } else if (st.tool === 'size') {
      a.scale.multiplyScalar(Math.exp(-info.dy * 0.006)); a.scale.clampScalar(0.2, 6);
    } else if (st.tool === 'bend') bend(drag.part, info.dx, info.dy);
  },
  onDragEnd() {
    if (drag.text) { drag.text = null; app.commit(); return; }
    if (drag.part) glowOne(drag.part, false);
    if (drag.actor) setGlow(drag.actor, true);
    drag.actor = null; app.commit();
  },
  onTap(info) {
    if (isPlaying()) { stopPlayback(); return; }
    const tid = app.texts.pick(app.stage, info.x, info.y);
    if (tid) { if (st.tool === 'remove') removeText(tid); else selectText(tid); return; }
    const r = pickActor(info);
    if (!r) { st.text = null; return selectActor(null); }
    if (st.tool === 'remove') {
      const id = r.actor.userData.uid; selectActor(null);
      app.project.actors = app.project.actors.filter((x) => x.uid !== id);
      app.sync().then(() => { app.commit(); updateGhosts(); }); toast('🗑️'); buzz(30);
      return;
    }
    selectActor(r.actor);
  },
};

const tq = new THREE.Quaternion();
function bend(part, dx, dy) {
  if (!part || !part.parent) return;
  // trackball: rotate around the axis at right angles to the finger's path, seen from the camera
  const cam = app.stage.camera;
  const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
  const axisW = up.multiplyScalar(dx).add(right.multiplyScalar(dy));
  const ang = axisW.length() * 0.012; if (ang < 1e-5) return;
  axisW.normalize();
  const pq = part.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
  const axisL = axisW.applyQuaternion(pq).normalize();
  part.quaternion.premultiply(tq.setFromAxisAngle(axisL, ang));
}

let ro = null;
function placeSnap() {
  const b = $('#bottom').getBoundingClientRect();
  $('#snap').style.bottom = (window.innerHeight - b.top + 10) + 'px';
}
let pointerEl = null;
function pointAt(sel) {
  const el = document.querySelector(sel); if (!el) return;
  el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 500, iterations: 2 });
  pointerEl = el;
}

export default {
  id: 'animate', title: '🎬 Animate',
  async enter(a) {
    app = a;
    if (!this.bound) { bindStrip(); this.bound = true; }
    a.benchRoot.visible = false;
    if (!a.views.animate) {
      const f = a.project.frames[a.project.frames.length - 1];
      a.stage.setView(f ? f.view : { t: [0, 0.6, 0], d: 7, y: 0, p: 0.35 });
    }
    st.frame = Math.min(st.frame, a.project.frames.length - 1);
    if (st.frame < 0 && a.project.frames.length) st.frame = a.project.frames.length - 1;
    $('#frames').classList.remove('hidden'); $('#snap').classList.remove('hidden');
    a.stage.handler = handler;
    tools(); renderFrames(); updateGhosts(); frameOptions();
    if (!ro) { ro = new ResizeObserver(placeSnap); ro.observe($('#bottom')); }
    placeSnap();
  },
  exit(a) {
    stopPlayback(); selectActor(null); st.text = null;
    if (st.ghosts) { a.stage.scene.remove(st.ghosts); st.ghosts = null; }
    $('#frames').classList.add('hidden'); $('#snap').classList.add('hidden');
    setOptions([]);
  },
  refresh() { st.actor = null; renderFrames(); updateGhosts(); frameOptions(); },
  nudge, snap, magic, addSheet, textSheet: () => textSheet(), selectFrame, previewPlay, renderFrames, get state() { return st; },
};
