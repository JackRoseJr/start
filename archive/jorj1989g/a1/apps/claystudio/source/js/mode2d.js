// 2D mode: a flat drawing stage with 1000 stick-figure characters, animals, vehicles, props,
// sprites and backgrounds. Every item can be moved, posed joint by joint, turned, sized,
// flipped, re-coloured and re-shaped, frame by frame.
import { library2d, TYPES, CATS2D, drawItem, localBox, joints, toLocal, toStage, thumb, COLORS } from './lib2d.js';
import { itemDemo, storyDemo, STORY_LIST, inst } from './demos2d.js';
import { $, btn, setTools, setOptions, radio, tile, grid, label, openSheet, closeSheet, toast, rowOf, buzz, optLabel, saveBlob, busy } from './ui.js';
import { SOUNDS, MUSIC, startMusic, stopMusic, audio } from './audio.js';
import { drawText, TEXT_STYLES, QUICK, TEXT_COLORS } from './text.js';
import { makeAVI, makeFLV, recordRealtime, recorderMime } from './export.js';
import { SPEEDS } from './player.js';

const clone = (o) => JSON.parse(JSON.stringify(o));
let idn = 0;
const uid = (p) => p + Date.now().toString(36) + (idn++).toString(36);
const st = { tool: 'move', sel: null, text: null, frame: -1, onion: true, playing: false, show: null };
let app = null, cv = null, g = null, view = { k: 1, ox: 0, oy: 0 }, dpr = 1, dirty = true, active = false, loopOn = false;
let L = null, byId = null;
const textCache = new Map(), textRects = {};

function D() { return app.project.d2; }
function size() { return D().aspect === 'tall' ? [720, 1280] : [1280, 720]; }
function lib() { if (!L) { L = library2d(); byId = Object.fromEntries(L.map((x) => [x.id, x])); } return L; }
export function newD2(aspect) {
  lib();
  const bg = byId['2d-bg-park-1'];
  return { aspect: aspect || (innerHeight > innerWidth ? 'tall' : 'wide'), bg: { id: bg.id, p: clone(bg.params) }, items: [], texts: [], frames: [], speed: 'normal', music: 'none' };
}
const selItem = () => D().items.find((x) => x.uid === st.sel) || null;
const groundY = () => { const [, H] = size(); return H * (1 - D().bg.p.horizon) + 30; };

// ---------------------------------------------------------------- drawing
function sceneOf() { return st.show || D(); }
/** Draw a whole 2D scene (bg, items, words) into g at stage size. */
export function drawScene(g2, sc, opts = {}) {
  const [W, H] = sc.W ? [sc.W, sc.H] : size();
  TYPES.bg.drawStage(g2, sc.bg.p, W, H);
  if (opts.ghost) for (const it of opts.ghost.items) drawItem(g2, it, 0, 0.25);
  const boil = opts.boil || 0;
  for (const it of sc.items) drawItem(g2, it, boil);
  for (const t of sc.texts || []) drawWords(g2, t, sc, W, H, opts.rects);
}
function drawWords(g2, t, sc, W, H, rects) {
  const key = t.style + '|' + t.text + '|' + t.color;
  let c = textCache.get(key);
  if (!c) { c = drawText(t); textCache.set(key, c); if (textCache.size > 200) textCache.delete(textCache.keys().next().value); }
  const { canvas, anchor } = c;
  let w, h, x, y;
  if (t.style === 'caption') { w = Math.min(W * 0.9, canvas.width * 0.8 * (t.size || 1)); h = w * canvas.height / canvas.width; x = (W - w) / 2; y = t.top ? H * 0.04 : H - h - H * 0.04; }
  else {
    h = 90 * (t.size || 1) * Math.max(1, canvas.height / 190); w = h * canvas.width / canvas.height;
    const it = t.uid && sc.items.find((q) => q.uid === t.uid);
    let ax, ay;
    if (it) { const b = localBox(it); const [sx, sy] = toStage(it, b.x + b.w * 0.6, b.y); ax = sx; ay = Math.min(sy, it.y - b.h * (it.s || 1)) - 6; }
    else { ax = t.x || W / 2; ay = t.y || H / 3; }
    x = ax - anchor[0] * w; y = ay - (1 - anchor[1]) * h;
  }
  g2.drawImage(canvas, x, y, w, h);
  if (rects) rects[t.id] = { x, y, w, h };
}

function render() {
  if (!g) return;
  const [W, H] = size();
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = document.body.classList.contains('contrast') ? '#ffffff' : '#2a2a2e';
  g.fillRect(0, 0, cv.width, cv.height);
  g.save();
  g.translate(view.ox, view.oy); g.scale(view.k, view.k);
  g.beginPath(); g.rect(0, 0, W, H); g.clip();
  const f = st.onion && !st.playing && D().frames[st.frame];
  const calm = document.body.classList.contains('calm');
  for (const k in textRects) delete textRects[k];
  drawScene(g, sceneOf(), { ghost: f && !st.show ? f : null, boil: calm ? 0 : app.stage.frameStep % 3 + 1, rects: textRects });
  // selection
  const it = !st.playing && selItem();
  if (it) {
    const b = localBox(it);
    g.save(); g.translate(it.x, it.y); g.rotate((it.r || 0) * Math.PI / 180); g.scale((it.s || 1) * (it.flip ? -1 : 1), it.s || 1);
    g.setLineDash([10 / view.k / (it.s || 1), 6 / view.k / (it.s || 1)]); g.lineWidth = 2.5 / view.k / (it.s || 1); g.strokeStyle = '#007aff';
    g.strokeRect(b.x, b.y, b.w, b.h); g.restore();
    if (st.tool === 'pose') for (const h of handles(it)) { const s = 9 / view.k; g.fillStyle = '#007aff'; g.fillRect(h.x - s, h.y - s, s * 2, s * 2); g.strokeStyle = '#fff'; g.lineWidth = 3 / view.k; g.strokeRect(h.x - s, h.y - s, s * 2, s * 2); }
  }
  const tr = st.text && textRects[st.text];
  if (tr && !st.playing) { g.setLineDash([8 / view.k, 5 / view.k]); g.strokeStyle = '#007aff'; g.lineWidth = 2.5 / view.k; g.strokeRect(tr.x, tr.y, tr.w, tr.h); }
  g.restore();
  // frame border
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.strokeRect(view.ox - 0.5, view.oy - 0.5, W * view.k + 1, H * view.k + 1);
}
function loop() { if (!active) { loopOn = false; return; } if (dirty) { dirty = false; render(); } requestAnimationFrame(loop); }
const redraw = () => { dirty = true; };

function layout() {
  if (!cv) return;
  dpr = Math.min(devicePixelRatio || 1, 2);
  const w = innerWidth, h = innerHeight;
  cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const hid = document.body.classList.contains('ui-hidden') || document.body.classList.contains('playing');
  const top = hid ? 6 : ($('#top').getBoundingClientRect().bottom || 70) + 4, bottom = hid ? h - 6 : $('#bottom').getBoundingClientRect().top - 6;
  const [W, H] = size(), avail = Math.max(120, bottom - top);
  view.k = Math.min((w - 12) / W, avail / H);
  view.ox = (w - W * view.k) / 2; view.oy = top + (avail - H * view.k) / 2;
  redraw();
}

// ---------------------------------------------------------------- picking
function stagePt(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left - view.ox) / view.k, (e.clientY - r.top - view.oy) / view.k]; }
function hitItem(x, y) {
  const items = D().items;
  for (let i = items.length - 1; i >= 0; i--) { const it = items[i], [lx, ly] = toLocal(it, x, y), b = localBox(it); if (lx >= b.x && lx <= b.x + b.w && ly >= b.y && ly <= b.y + b.h) return it; }
  return null;
}
function hitText(x, y) { for (const [id, r] of Object.entries(textRects)) if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return id; return null; }
function handles(it) {
  const J = joints(it); if (!J) return [];
  return Object.entries(J).map(([n, j]) => { const [x, y] = toStage(it, j.ex, j.ey); return { n, x, y, j }; });
}

// ---------------------------------------------------------------- touch
const drag = { mode: null };
function down(e) {
  if (st.playing) { stopPlay(); return; }
  cv.setPointerCapture(e.pointerId);
  const [x, y] = stagePt(e);
  Object.assign(drag, { mode: null, x0: e.clientX, y0: e.clientY, lx: e.clientX, ly: e.clientY, moved: false, sx: x, sy: y });
  const it = selItem();
  if (st.tool === 'pose' && it) {
    const h = handles(it).map((q) => ({ q, d: Math.hypot(q.x - x, q.y - y) })).filter((o) => o.d < 28 / view.k).sort((a, b) => a.d - b.d).map((o) => o.q)[0];
    if (h) { drag.mode = 'joint'; drag.h = h; drag.it = it; return; }
  }
  const tid = hitText(x, y);
  if (tid && st.tool === 'move') { const t = D().texts.find((q) => q.id === tid); if (t && !t.uid && t.style !== 'caption') { drag.mode = 'text'; drag.t = t; drag.off = [t.x - x, t.y - y]; } st.text = tid; st.sel = null; textOptions(); app.showPad(!!(t && !t.uid && t.style !== 'caption')); redraw(); return; }
  const hit = hitItem(x, y);
  if (hit && ['move', 'turn', 'size', 'pose'].includes(st.tool)) { drag.mode = st.tool === 'pose' ? 'posebody' : st.tool; drag.it = hit; drag.off = [hit.x - x, hit.y - y]; select(hit.uid); }
}
function move(e) {
  if (!drag.x0 && drag.x0 !== 0) return;
  const dx = e.clientX - drag.lx, dy = e.clientY - drag.ly; drag.lx = e.clientX; drag.ly = e.clientY;
  if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
  drag.moved = true;
  const [x, y] = stagePt(e), it = drag.it;
  if (drag.mode === 'move') { it.x = Math.round(x + drag.off[0]); it.y = Math.round(y + drag.off[1]); }
  else if (drag.mode === 'text') { drag.t.x = Math.round(x + drag.off[0]); drag.t.y = Math.round(y + drag.off[1]); }
  else if (drag.mode === 'turn') it.r = Math.round(((it.r || 0) + dx * 0.6) * 10) / 10;
  else if (drag.mode === 'size') it.s = Math.min(6, Math.max(0.15, (it.s || 1) * Math.exp(-dy * 0.006)));
  else if (drag.mode === 'joint') {
    const [lx, ly] = toLocal(it, x, y), j = drag.h.j;
    const want = Math.atan2(lx - j.sx, -(ly - j.sy)) * 180 / Math.PI;
    const cur = it.pose[drag.h.n] !== undefined ? it.pose[drag.h.n] : j.b.def;
    it.pose[drag.h.n] = Math.round(want - (j.abs - cur));
    drag.h = handles(it).find((q) => q.n === drag.h.n) || drag.h;
  } else if (drag.mode === 'posebody') {
    // things without joints: drag sideways turns the wheels / spins / sways
    if (it.type === 'vehicle') it.p.spin = ((it.p.spin || 0) + dx * 2 + 360) % 360;
    else if (it.type === 'effect') it.p.spin = ((it.p.spin || 0) + dx + 360) % 360;
    else if (it.type === 'prop') it.p.sway = Math.max(-40, Math.min(40, (it.p.sway || 0) + dx * 0.3));
  }
  redraw();
}
function up(e) {
  const was = drag.moved, mode = drag.mode;
  drag.x0 = undefined;
  if (was && mode) { app.commit(); return; }
  if (was) return;
  tap(...stagePt(e));
}
function tap(x, y) {
  const tid = hitText(x, y);
  if (tid) { if (st.tool === 'remove') { D().texts = D().texts.filter((t) => t.id !== tid); st.text = null; app.commit(); redraw(); return; } st.text = tid; st.sel = null; textOptions(); redraw(); return; }
  const it = hitItem(x, y), items = D().items;
  if (!it) { select(null); st.text = null; frameOptions(); return; }
  switch (st.tool) {
    case 'flip': it.flip = !it.flip; break;
    case 'front': items.splice(items.indexOf(it), 1); items.push(it); toast('⬆️ In front'); break;
    case 'back': items.splice(items.indexOf(it), 1); items.unshift(it); toast('⬇️ Behind'); break;
    case 'copy': { const c = clone(it); c.uid = uid('i'); c.x += 40; c.y += 10; items.push(it === c ? c : c); select(c.uid); toast('📋 Copied!'); break; }
    case 'remove': items.splice(items.indexOf(it), 1); D().texts = D().texts.filter((t) => t.uid !== it.uid); select(null); buzz(30); toast('🗑️'); break;
    case 'edit': select(it.uid); editSheet(it); return;
    default: select(it.uid); return;
  }
  app.commit(); redraw();
}
function select(id) { st.sel = id; if (id) st.text = null; app.showPad(!!id); redraw(); if (id && st.tool === 'pose') poseHint(); }
function poseHint() { const it = selItem(); if (it && !joints(it)) toast(it.type === 'vehicle' ? '🦴 Drag sideways to turn the wheels' : '🦴 Drag sideways to spin or tip it'); }

function nudge(a, dx, dz, dy, turn) {
  const t = st.text && D().texts.find((q) => q.id === st.text && !q.uid);
  if (t) { t.x = (t.x || 640) + dx * 12; t.y = (t.y || 240) - dz * 12 - dy * 12; redraw(); a.commitSoon(); return; }
  const it = selItem(); if (!it) { toast('👆 Tap something first'); return; }
  it.x += dx * 12; it.y -= dz * 12 + dy * 12;
  if (turn) it.r = (it.r || 0) - turn * 8;
  redraw(); a.commitSoon();
}

// ---------------------------------------------------------------- the library picker
function picker(title, onPick, cats = CATS2D.map((c) => c[0]), start) {
  lib();
  const tabs = CATS2D.filter((c) => cats.includes(c[0])).map(([id, icon, word]) => btn(icon, word, null, { id }));
  const body = document.createElement('div');
  let io = null;
  const show = (cat) => {
    body.innerHTML = '';
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      const t = en.target, item = byId[t.dataset.id]; io.unobserve(t);
      const c = thumb(item, 88); c.style.width = c.style.height = '76px'; const i = t.querySelector('i'); if (i) i.replaceWith(c);
    }), { root: $('#sheetBody'), rootMargin: '200px' });
    const tiles = L.filter((x) => x.cat === cat).map((item) => { const t = tile(item.emoji, item.name, () => onPick(item)); t.dataset.id = item.id; io.observe(t); return t; });
    body.appendChild(grid(tiles));
  };
  radio(tabs, show, start || tabs[0].dataset.id);
  openSheet(title, [rowOf(tabs), body], () => io && io.disconnect(), { search: true });
  show(start || tabs[0].dataset.id);
}

function addItem(item) {
  closeSheet();
  if (item.type === 'bg') { D().bg = { id: item.id, p: clone(item.params) }; app.commit(); redraw(); toast(item.emoji + ' ' + item.name); return; }
  const [W, H] = size(), n = D().items.length;
  const it = inst(item, Math.round(W / 2 + ((n % 5) - 2) * W * 0.12), Math.round(item.type === 'effect' ? H * 0.4 : item.type === 'prop' && ['sun', 'cloud', 'star'].includes(item.params.kind) ? H * 0.35 : groundY()),
    (size()[1] / 560) * (item.type === 'vehicle' ? 0.9 : item.type === 'effect' ? 0.9 : 1));
  it.uid = uid('i');
  D().items.push(it);
  select(it.uid); setTool('move');
  app.commit();
  toast(item.emoji + ' Drag it! Tap 🎨 to change it');
}

// ---------------------------------------------------------------- settings editor
function settingRow(label, control) { const d = document.createElement('div'); d.className = 'setrow'; const l = document.createElement('div'); l.className = 'setlabel'; l.textContent = label; d.append(l, control); return d; }
function editor(target, schema, onChange) {
  const out = [];
  for (const s of schema) {
    let el;
    if (s.type === 'color') {
      el = document.createElement('div'); el.className = 'sheet-row';
      for (const c of COLORS) { const b = document.createElement('button'); b.className = 'swatch' + (target[s.key] === c ? ' on' : ''); b.style.background = c; b.setAttribute('aria-label', s.label + ' ' + c);
        b.onclick = () => { target[s.key] = c; el.querySelectorAll('.swatch').forEach((x) => x.classList.toggle('on', x === b)); onChange(); }; el.appendChild(b); }
    } else if (s.type === 'range') {
      el = document.createElement('label'); el.className = 'slider wide';
      el.innerHTML = `<input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${target[s.key]}" aria-label="${s.label}"><output>${target[s.key]}</output>`;
      el.querySelector('input').addEventListener('input', (e) => { target[s.key] = parseFloat(e.target.value); el.querySelector('output').textContent = e.target.value; onChange(); });
    } else if (s.type === 'choice') {
      el = document.createElement('div'); el.className = 'chips wrap';
      for (const o of s.options) { const b = document.createElement('button'); b.className = 'chipbtn' + (target[s.key] === o ? ' on' : ''); b.textContent = o;
        b.onclick = () => { target[s.key] = o; el.querySelectorAll('.chipbtn').forEach((x) => x.classList.toggle('on', x === b)); onChange(); }; el.appendChild(b); }
    } else if (s.type === 'bool') {
      el = document.createElement('button'); el.className = 'toggle' + (target[s.key] ? ' on' : ''); el.innerHTML = `<span>${target[s.key] ? 'On' : 'Off'}</span><span class="sw"></span>`;
      el.onclick = () => { target[s.key] = !target[s.key]; el.classList.toggle('on', target[s.key]); el.querySelector('span').textContent = target[s.key] ? 'On' : 'Off'; onChange(); };
    } else if (s.type === 'text') {
      el = document.createElement('input'); el.className = 'textin'; el.value = target[s.key] || ''; el.maxLength = 14; el.placeholder = 'Type…';
      el.addEventListener('input', () => { target[s.key] = el.value; onChange(); });
    }
    out.push(settingRow(s.label, el));
  }
  return out;
}
function editSheet(it) {
  const item = byId[it.id] || {};
  const changed = () => { redraw(); app.commitSoon(); };
  const T = TYPES[it.type];
  const tools = rowOf([
    btn('🎲', 'Random', () => { for (const s of T.settings) { if (s.type === 'color') it.p[s.key] = COLORS[Math.floor(Math.random() * COLORS.length)]; if (s.type === 'choice' && !['species', 'kind', 'scene'].includes(s.key)) it.p[s.key] = s.options[Math.floor(Math.random() * s.options.length)]; } app.commit(); redraw(); editSheet(it); }),
    btn('🦴', 'Straighten', () => { it.pose = {}; app.commit(); redraw(); toast('🦴 Back to standing'); }),
    btn('↩️', 'Original', () => { if (item.params) { it.p = clone(item.params); it.pose = {}; } app.commit(); redraw(); editSheet(it); }),
    btn('🎞️', 'Demo', () => { closeSheet(); playItemDemo(item); }),
    btn('🗑️', 'Delete', () => { D().items = D().items.filter((x) => x !== it); select(null); app.commit(); closeSheet(); }),
  ]);
  const trans = { x: it.x, y: it.y, r: it.r || 0, s: it.s || 1, a: it.a === undefined ? 1 : it.a };
  const placeSchema = [{ key: 's', label: 'Size', type: 'range', min: 0.15, max: 6, step: 0.05 }, { key: 'r', label: 'Turn', type: 'range', min: -180, max: 180, step: 1 }, { key: 'a', label: 'See-through', type: 'range', min: 0.1, max: 1, step: 0.05 }];
  const place = editor(trans, placeSchema, () => { it.s = trans.s; it.r = trans.r; it.a = trans.a; changed(); });
  const poseRows = [];
  const J = joints(it);
  if (J) {
    const P = {}; for (const [n, j] of Object.entries(J)) P[n] = it.pose[n] !== undefined ? it.pose[n] : j.b.def;
    poseRows.push(...editor(P, Object.keys(J).map((n) => ({ key: n, label: 'Bend ' + n, type: 'range', min: -360, max: 360, step: 1 })), () => { Object.assign(it.pose, P); changed(); }));
  }
  openSheet((item.emoji || '🎨') + ' ' + (item.name || 'Change it'), [tools, label('Look'), ...editor(it.p, T.settings, changed), label('Place'), ...place, ...(J ? [label('Joints (or use 🦴 Pose and drag the blue squares)'), ...poseRows] : [])]);
}
function bgSheet() {
  const bg = D().bg, item = byId[bg.id] || {};
  openSheet('🏞️ Background', [rowOf([btn('🗂️', 'Pick another', () => picker('Backgrounds', addItem, ['backgrounds'])), btn('↩️', 'Original', () => { if (item.params) bg.p = clone(item.params); app.commit(); redraw(); bgSheet(); })]),
    label('Change it'), ...editor(bg.p, TYPES.bg.settings, () => { redraw(); app.commitSoon(); })]);
}

// ---------------------------------------------------------------- words
function wordsSheet(edit) {
  const cur = edit ? { ...edit } : { style: 'talk', text: '', color: TEXT_COLORS[0] };
  const input = document.createElement('input'); input.className = 'textin'; input.maxLength = 80; input.placeholder = 'Type words here…'; input.value = cur.text;
  const styles = radio(TEXT_STYLES.map((t) => btn(t.icon, t.word, null, { id: t.id })), (id) => { cur.style = id; }, cur.style);
  const colors = TEXT_COLORS.map((c) => { const b = document.createElement('button'); b.className = 'swatch' + (c === cur.color ? ' on' : ''); b.style.background = c; b.onclick = () => { cur.color = c; colors.forEach((x) => x.classList.toggle('on', x === b)); }; return b; });
  const done = btn('✅', edit ? 'Change' : 'Add', () => {
    cur.text = input.value.trim() || '…';
    if (edit) Object.assign(edit, cur);
    else {
      const [W, H] = size(), t = { id: uid('t'), style: cur.style, text: cur.text, color: cur.color };
      if (cur.style === 'caption') t.top = false;
      else if (cur.style !== 'sign' && selItem()) t.uid = st.sel;
      else { t.x = W / 2; t.y = H / 3; }
      D().texts.push(t);
    }
    app.commit(); closeSheet(); redraw(); toast(edit ? '✏️ Changed!' : '💬 Added! Snap to keep it');
  }, { cls: 'primary' });
  openSheet(edit ? 'Change words' : 'Add words', [rowOf([input, done]), label('Quick words'),
    rowOf(QUICK.map((q) => { const b = document.createElement('button'); b.className = 'chipbtn'; b.textContent = q; b.onclick = () => { input.value = q; }; return b; })),
    label('Style'), rowOf(styles), label('Colour'), rowOf(colors), label(selItem() ? '💬 It floats over the one you picked.' : 'Tip: tap a character first to make it talk.')]);
  setTimeout(() => input.focus(), 250);
}
function textOptions() {
  const t = st.text && D().texts.find((q) => q.id === st.text);
  if (!t) return frameOptions();
  setOptions([optLabel('Words'), btn('✏️', 'Change', () => wordsSheet(t)),
    btn('➕', 'Bigger', () => { t.size = Math.min(3, (t.size || 1) * 1.2); app.commit(); redraw(); }), btn('➖', 'Smaller', () => { t.size = Math.max(0.4, (t.size || 1) / 1.2); app.commit(); redraw(); }),
    t.style === 'caption' ? btn(t.top ? '⬇️' : '⬆️', t.top ? 'Bottom' : 'Top', () => { t.top = !t.top; app.commit(); redraw(); textOptions(); }) : null,
    btn('🗑️', 'Remove', () => { D().texts = D().texts.filter((q) => q !== t); st.text = null; app.commit(); redraw(); frameOptions(); }),
    btn('✔️', 'Done', () => { st.text = null; redraw(); frameOptions(); })]);
}

// ---------------------------------------------------------------- frames
function snapshot() { const d = D(); return { items: clone(d.items), bg: clone(d.bg), texts: clone(d.texts) }; }
function frameThumb(f) {
  const [W, H] = size(), c = document.createElement('canvas'), k = 120 / Math.max(W, H);
  c.width = Math.round(W * k); c.height = Math.round(H * k);
  const g2 = c.getContext('2d'); g2.scale(k, k); drawScene(g2, f);
  return c.toDataURL('image/jpeg', 0.7);
}
function snap() {
  if (st.playing) return;
  const d = D();
  const f = { id: uid('f'), ...snapshot() };
  f.thumb = frameThumb(f);
  const at = st.frame >= 0 ? st.frame + 1 : d.frames.length;
  d.frames.splice(at, 0, f); st.frame = at;
  const fl = $('#flash'); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
  buzz(20); try { audio(); SOUNDS.pop.play(); } catch (e) { /* optional */ }
  app.commit(); renderFrames(); frameOptions(); redraw();
}
function selectFrame(i) {
  const d = D(), f = d.frames[i]; st.frame = i;
  if (f) { d.items = clone(f.items); d.bg = clone(f.bg); d.texts = clone(f.texts || []); if (!d.items.find((x) => x.uid === st.sel)) st.sel = null; }
  renderFrames(); frameOptions(); redraw();
}
function moveFrame(a, b) { const fs = D().frames; if (b < 0 || b >= fs.length || a === b) return; const [f] = fs.splice(a, 1); fs.splice(b, 0, f); st.frame = b; app.commit(); renderFrames(); frameOptions(); }
function frameOptions() {
  const fs = D().frames, i = st.frame;
  if (i < 0 || !fs[i]) return setOptions([]);
  setOptions([optLabel('Frame ' + (i + 1)), btn('⬅️', 'Left', () => moveFrame(i, i - 1)), btn('➡️', 'Right', () => moveFrame(i, i + 1)),
    btn('📋', 'Copy', () => { const c = clone(fs[i]); c.id = uid('f'); fs.splice(i + 1, 0, c); st.frame = i + 1; app.commit(); renderFrames(); frameOptions(); }),
    btn('🗑️', 'Delete', () => { fs.splice(i, 1); st.frame = Math.min(i, fs.length - 1); app.commit(); renderFrames(); frameOptions(); redraw(); })]);
}
function renderFrames() {
  const row = $('#frames'), fs = D().frames;
  if (st.frame >= fs.length) st.frame = fs.length - 1;
  row.innerHTML = '';
  if (!fs.length) { row.innerHTML = '<div class="frames-empty">📷 Pose, then tap Snap!</div>'; updateCount(); return; }
  const fps = (SPEEDS[D().speed] || SPEEDS.normal).fps, cnt = document.createElement('div'); cnt.className = 'fcount';
  cnt.innerHTML = `<b>${st.frame + 1}/${fs.length}</b>${(fs.length / fps).toFixed(1)}s`; row.appendChild(cnt);
  fs.forEach((f, i) => {
    const el = document.createElement('div'); el.className = 'frame' + (i === st.frame ? ' on' : ''); el.dataset.i = i;
    el.style.backgroundImage = `url(${f.thumb || ''})`; el.setAttribute('aria-label', 'Frame ' + (i + 1)); el.setAttribute('role', 'button');
    el.innerHTML = `<span class="n">${i + 1}</span>${f.sound && SOUNDS[f.sound] ? `<span class="snd">${SOUNDS[f.sound].icon}</span>` : ''}`;
    row.appendChild(el);
  });
  const sel = row.querySelector(`.frame[data-i="${st.frame}"]`); if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
  updateCount();
}
function updateCount() { const c = document.querySelector('#snap .count'); if (c) c.textContent = D().frames.length; }
let stripBound = false;
function bindStrip() {
  if (stripBound) return; stripBound = true;
  const row = $('#frames'); let s = null;
  row.addEventListener('pointerdown', (e) => {
    if (!active) return;
    const el = e.target.closest('.frame');
    s = { x: e.clientX, x0: e.clientX, el, i: el ? +el.dataset.i : -1, mode: 'wait' };
    if (el) s.timer = setTimeout(() => { if (s && s.mode === 'wait') { s.mode = 'drag'; el.classList.add('drag'); } }, 380);
  });
  row.addEventListener('pointermove', (e) => {
    if (!active || !s) return;
    const dx = e.clientX - s.x; s.x = e.clientX;
    if (s.mode === 'wait' && Math.abs(e.clientX - s.x0) > 8) { s.mode = 'scroll'; clearTimeout(s.timer); }
    if (s.mode === 'scroll') row.scrollLeft -= dx;
    if (s.mode === 'drag' && s.el) s.el.style.transform = `translateX(${e.clientX - s.x0}px)`;
  });
  const end = (e) => {
    if (!active || !s) return;
    clearTimeout(s.timer);
    if (s.mode === 'wait' && s.i >= 0) selectFrame(s.i);
    else if (s.mode === 'drag') { const w = s.el.offsetWidth + 6, to = Math.max(0, Math.min(D().frames.length - 1, s.i + Math.round((e.clientX - s.x0) / w))); s.el.style.transform = ''; s.el.classList.remove('drag'); to !== s.i ? moveFrame(s.i, to) : selectFrame(s.i); }
    s = null;
  };
  row.addEventListener('pointerup', end); row.addEventListener('pointercancel', end);
}

// ---------------------------------------------------------------- magic in-between
function lerpItem(a, b, f) {
  const o = clone(a);
  for (const k of ['x', 'y', 'r', 's', 'a']) if (typeof a[k] === 'number' && typeof b[k] === 'number') o[k] = a[k] + (b[k] - a[k]) * f;
  for (const k of Object.keys(b.pose || {})) { const av = a.pose[k] !== undefined ? a.pose[k] : (b.pose[k]); o.pose[k] = av + (b.pose[k] - av) * f; }
  for (const k of Object.keys(a.p)) if (typeof a.p[k] === 'number' && typeof b.p[k] === 'number') o.p[k] = a.p[k] + (b.p[k] - a.p[k]) * f;
  return o;
}
function magic() {
  const fs = D().frames, i = st.frame;
  if (i < 0 || i >= fs.length - 1) { toast('📷 Snap 2 poses, pick the first, then ✨'); return; }
  const A = fs[i], Bf = fs[i + 1];
  let far = 0;
  for (const a of A.items) { const b = Bf.items.find((q) => q.uid === a.uid); if (b) far = Math.max(far, Math.hypot(a.x - b.x, a.y - b.y)); }
  const n = app.magicCount || Math.min(8, Math.max(3, Math.round(far / 60) + 3)); app.magicCount = null;
  const made = [];
  for (let k = 1; k <= n; k++) {
    const t = k / (n + 1), e = t * t * (3 - 2 * t);
    const f = { id: uid('f'), items: A.items.map((a) => { const b = Bf.items.find((q) => q.uid === a.uid); return b ? lerpItem(a, b, e) : clone(a); }),
      bg: { id: A.bg.id, p: Object.fromEntries(Object.entries(A.bg.p).map(([k2, v]) => [k2, typeof v === 'number' && typeof Bf.bg.p[k2] === 'number' ? v + (Bf.bg.p[k2] - v) * e : v])) },
      texts: clone((e < 0.5 ? A : Bf).texts || []) };
    f.thumb = frameThumb(f); made.push(f);
  }
  fs.splice(i + 1, 0, ...made);
  app.commit(); selectFrame(i + n + 1);
  toast('✨ Magic! ' + n + ' new frames');
}

// ---------------------------------------------------------------- play
function stopPlay() { st.playing = false; }
async function play(loopIt = false) {
  const d = D();
  if (!d.frames.length) { toast('📷 Snap some frames first!'); return; }
  if (st.playing) { stopPlay(); return; }
  st.playing = true; audio(); app.showPad(false);
  const pb = document.querySelector('#tools [data-id="play"]'); if (pb) pb.innerHTML = '<i>⏹️</i><b>Stop</b>';
  if (d.music && d.music !== 'none') startMusic(d.music);
  const fps = (SPEEDS[d.speed] || SPEEDS.normal).fps;
  let i = 0, last = 0, finished = false;
  await new Promise((done) => {
    const tick = (t) => {
      if (!st.playing || !active) return done();
      if (t - last >= 1000 / fps - 2) {
        last = t;
        if (i >= d.frames.length) { if (loopIt) i = 0; else { finished = true; return setTimeout(done, 200); } }
        const f = d.frames[i]; st.show = { ...f, W: size()[0], H: size()[1] }; redraw();
        if (f.sound && SOUNDS[f.sound]) SOUNDS[f.sound].play();
        [...$('#frames').querySelectorAll('.frame')].forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
        i++;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  stopMusic(); st.playing = false; st.show = null;
  if (pb) pb.innerHTML = '<i>▶️</i><b>Play</b>';
  if (active) { renderFrames(); redraw(); }
  return finished && active;
}

// ---------------------------------------------------------------- demos
function loadState(state) {
  const d = { ...state }; delete d.name;
  for (const f of d.frames) f.thumb = frameThumb(f);
  app.project.d2 = d;
  st.frame = 0; st.sel = null; st.text = null; app.showPad(false);
  app.commit(); layout(); renderFrames(); frameOptions(); redraw();
}
async function playItemDemo(item) {
  busy('🎞️ Making the demo…');
  await new Promise((r) => setTimeout(r, 30));
  try { loadState(itemDemo(item, D().aspect)); } finally { busy(false); }
  toast('🎞️ ' + item.name + ' demo — Undo brings yours back');
  st.demo = { item }; if (await play()) endCard();
}
function endCard() {
  const dm = st.demo; if (!dm) return;
  const again = async () => { closeSheet(); if (await play()) endCard(); };
  const nextItem = () => { const i = L.indexOf(dm.item); return L[(i + 1) % L.length]; };
  const surprise = () => { closeSheet(); if (Math.random() < 0.3) playStory(Math.floor(Math.random() * STORY_LIST.length)); else playItemDemo(L[Math.floor(Math.random() * L.length)]); };
  openSheet('🎉 The End: ' + (dm.item ? dm.item.name : STORY_LIST[dm.story].name), [grid([
    tile('🔁', 'Watch again', again, { cls: 'big' }),
    tile('⏭️', 'Next demo', () => { closeSheet(); dm.item ? playItemDemo(nextItem()) : playStory((dm.story + 1) % STORY_LIST.length); }, { cls: 'big' }),
    tile('🎲', 'Surprise me', surprise, { cls: 'big' }),
    tile('🗂️', 'Pick a demo', demosSheet, { cls: 'big' }),
    tile('✏️', 'Change this one', () => { closeSheet(); st.demo = null; toast('✏️ It\'s yours now — pose, snap and add!'); }, { cls: 'big' }),
    tile('↩️', 'Back to mine', () => { closeSheet(); st.demo = null; app.undo(); }, { cls: 'big' }),
  ])]);
}
async function playStory(i) {
  busy('🎞️ Making the story…'); await new Promise((r) => setTimeout(r, 30));
  try { loadState(storyDemo(i, D().aspect)); } finally { busy(false); }
  st.demo = { story: i }; toast('🎞️ ' + STORY_LIST[i].name);
  if (await play()) endCard();
}
function demosSheet() {
  lib();
  const stories = grid(STORY_LIST.map((s) => tile(s.emoji, s.name, () => { closeSheet(); playStory(s.i); }, { badge: '20s' })));
  picker('🎞️ Demos for all 1000', (item) => { closeSheet(); playItemDemo(item); });
  const body = $('#sheetBody');
  body.prepend(stories); body.prepend(label('⭐ Stories with friends'));
  const tip = label('Or tap any one of the 1000 to watch its own 15-second demo'); stories.after(tip);
}

// ---------------------------------------------------------------- sound, video, picture
function soundSheet() {
  const d = D(), f = d.frames[st.frame];
  openSheet('Sound', [label(f ? `🔊 Sound on frame ${st.frame + 1}` : '🔊 Sounds (snap a frame to stick one on)'),
    grid([tile('🚫', 'None', () => { if (f) { delete f.sound; app.commit(); renderFrames(); } closeSheet(); }),
      ...Object.entries(SOUNDS).map(([id, s]) => tile(s.icon, s.word, () => { s.play(); if (f) { f.sound = id; app.commit(); renderFrames(); toast(s.icon + ' on frame ' + (st.frame + 1)); } }))]),
    label('🎵 Music for the whole cartoon'),
    grid([tile('🚫', 'None', () => { d.music = 'none'; app.commit(); toast('🔇'); }), ...Object.entries(MUSIC).map(([id, m]) => tile(m.icon, m.word, () => { d.music = id; app.commit(); toast('🎵 ' + m.word); }))])]);
}
function source() {
  const d = D(), [W, H] = size();
  return { count: d.frames.length, fps: (SPEEDS[d.speed] || SPEEDS.normal).fps, W, H, frames: d.frames, music: d.music, voices: {},
    render(i, g2) { g2.save(); drawScene(g2, { ...d.frames[i], W, H }, { boil: (i % 3) + 1 }); g2.restore(); } };
}
async function saveVideo(kind) {
  closeSheet();
  if (!D().frames.length) { toast('📷 Snap some frames first!'); return; }
  const src = source();
  try {
    let blob;
    if (kind === 'mp4' || kind === 'webm') {
      if (!window.MediaRecorder) { toast('🎬 This browser can\'t record. Try AVI!'); return; }
      if (kind === 'mp4' && !recorderMime('mp4')) toast('🎬 This browser makes WebM, not MP4. Try AVI!', 3500); else toast('🎬 Recording…', 1500);
      blob = await recordRealtime(src, kind);
    } else blob = await (kind === 'avi' ? makeAVI : makeFLV)(app, (f) => toast('🎬 Making ' + kind.toUpperCase() + '… ' + Math.round(f * 100) + '%', 4000, f), src);
    const ext = kind === 'avi' || kind === 'flv' ? kind : blob.type.includes('mp4') ? 'mp4' : 'webm';
    openSheet('Your cartoon is ready!', [label('my-cartoon.' + ext + ' · ' + (blob.size / 1048576).toFixed(1) + ' MB'), grid([tile('💾', 'Save video', async () => { await saveBlob(blob, 'my-cartoon.' + ext); closeSheet(); }, { cls: 'big' })])]);
  } catch (e) { console.warn(e); toast('🫠 That didn\'t work. Try another kind!'); }
}
function videoSheet() {
  openSheet('Save your cartoon', [label('Pick a kind of file'), grid([tile('🎬', 'MP4', () => saveVideo('mp4')), tile('📼', 'AVI', () => saveVideo('avi')), tile('⚡', 'FLV', () => saveVideo('flv')),
    tile('🌐', 'WebM', () => saveVideo('webm')), tile('🖼️', 'Picture', () => { closeSheet(); picture(); })])]);
}
function picture() {
  const [W, H] = size(), c = document.createElement('canvas'); c.width = W; c.height = H;
  drawScene(c.getContext('2d'), { ...D(), W, H });
  c.toBlob((b) => b && saveBlob(b, 'my-cartoon.png'), 'image/png');
}
function setAspect() {
  const d = D(), [oW, oH] = size();
  d.aspect = d.aspect === 'tall' ? 'wide' : 'tall';
  const [nW, nH] = size(), fx = nW / oW, fy = nH / oH;
  const fix = (s) => { for (const it of s.items) { it.x *= fx; it.y *= fy; } for (const t of s.texts || []) { if (t.x) t.x *= fx; if (t.y) t.y *= fy; } };
  fix(d); for (const f of d.frames) { fix(f); f.thumb = frameThumb(f); }
  app.commit(); layout(); renderFrames(); tools(); toast(d.aspect === 'tall' ? '📱 Tall picture' : '🖥️ Wide picture');
}

// ---------------------------------------------------------------- tools
function setTool(t) {
  st.tool = t;
  document.querySelectorAll('#tools .btn[data-id]').forEach((b) => b.classList.toggle('on', b.dataset.id === t));
  if (t === 'pose') poseHint();
  redraw();
}
function tools() {
  const T = (id, icon, word, key) => btn(icon, word, () => setTool(id), { id, key });
  const sp = SPEEDS[D().speed] || SPEEDS.normal;
  setTools([
    btn('➕', 'Add', () => picker('Add (1000 to pick from)', addItem), { id: 'add', key: 'A' }),
    btn('🏞️', 'Background', bgSheet),
    T('move', '✋', 'Move'), T('pose', '🦴', 'Pose'), T('turn', '🔄', 'Turn'), T('size', '↕️', 'Size'), T('flip', '↔️', 'Flip'),
    T('edit', '🎨', 'Change'), T('front', '⬆️', 'Front'), T('back', '⬇️', 'Back'), T('copy', '📋', 'Copy'), T('remove', '🗑️', 'Delete'),
    btn('💬', 'Words', () => wordsSheet(), { key: 'T' }),
    btn('✨', 'Magic', magic, { key: 'M' }),
    btn('👻', 'Ghost', (b) => { st.onion = !st.onion; b.classList.toggle('on', st.onion); redraw(); }, { on: st.onion }),
    btn('🔊', 'Sound', soundSheet),
    btn(sp.icon, sp.word, (b) => { const o = ['slow', 'normal', 'fast'], nx = o[(o.indexOf(D().speed || 'normal') + 1) % 3]; D().speed = nx; app.commit(); b.innerHTML = `<i>${SPEEDS[nx].icon}</i><b>${SPEEDS[nx].word}</b>`; renderFrames(); }),
    btn('▶️', 'Play', () => play(), { id: 'play', key: 'Space' }),
    btn('🎞️', 'Demos', demosSheet),
    btn('🎬', 'Save', videoSheet),
    btn(D().aspect === 'tall' ? '📱' : '🖥️', D().aspect === 'tall' ? 'Tall' : 'Wide', setAspect),
  ]);
  setTool(st.tool);
}

export default {
  id: 'd2', title: '✏️ 2D',
  async enter(a) {
    app = a; lib();
    if (!a.project.d2) { a.project.d2 = newD2(); a.commit(); }
    if (!cv) {
      cv = document.createElement('canvas'); cv.id = 'view2d'; cv.setAttribute('aria-label', '2D stage');
      $('#app').insertBefore(cv, $('#top'));
      g = cv.getContext('2d');
      cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', () => { drag.x0 = undefined; });
      window.addEventListener('resize', () => active && layout());
      new ResizeObserver(() => active && layout()).observe($('#bottom'));
      a.stage.tickers.add(() => { if (active && !st.playing && !document.body.classList.contains('calm')) redraw(); });
    }
    active = true; cv.classList.remove('hidden');
    a.stage.paused = true;
    bindStrip();
    $('#frames').classList.remove('hidden'); $('#snap').classList.remove('hidden');
    if (st.frame >= D().frames.length) st.frame = D().frames.length - 1;
    tools(); layout(); renderFrames(); frameOptions();
    if (!loopOn) { loopOn = true; requestAnimationFrame(loop); }
    if (!localStorage.getItem('clay-2d-hello')) { localStorage.setItem('clay-2d-hello', '1'); toast('✏️ Tap ➕ Add to pick from 1000 things, or 🎞️ Demos to watch!', 4500); }
  },
  exit(a) {
    stopPlay(); active = false; st.sel = null; st.text = null;
    if (cv) cv.classList.add('hidden');
    a.stage.paused = false; a.stage.dirty = true;
    $('#frames').classList.add('hidden'); $('#snap').classList.add('hidden'); setOptions([]);
  },
  refresh() { if (!app.project.d2) app.project.d2 = newD2(); st.sel = null; st.text = null; layout(); tools(); renderFrames(); frameOptions(); redraw(); },
  nudge, snap, magic, previewPlay: () => play(),
  addSheet: () => picker('Add (1000 to pick from)', addItem), textSheet: () => wordsSheet(),
  get state() { return st; },
  get view() { return view; },
};
