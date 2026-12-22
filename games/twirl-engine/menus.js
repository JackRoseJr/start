// Settings, extras, photo mode, captions and the parts of the heads-up display that can be switched on and off.
import * as THREE from 'three';
import { V, G, Input, LAYOUTS, Save, clamp, defaults } from './core.js';
import { GAME } from './game.js';
import { Pad, LAYERS } from './pad.js';
import { Foe, Hazard, Chaser, Jar } from './entities.js';
import { IMPROVEMENTS } from './improvements.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (html, tag = 'div') => { const e = document.createElement(tag); e.innerHTML = html; return e; };
export const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const long = t => { const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return h ? `${h} h ${m} min` : m ? `${m} min` : `${Math.floor(t)} s`; };
export const one = (n, w) => `${n} ${n === 1 ? w.replace(/s$/, '') : w}`;

// ---------- progress sums ----------
const L = id => GAME.levels[id];
export const tally = (d, ids = GAME.order.flat()) => {
  const lv = ids.filter(i => !L(i).boss), pr = lv.filter(i => !L(i).fly), bs = ids.filter(i => L(i).boss);
  const r = { levels: lv.length, done: lv.filter(i => d.done[i]).length, prisms: pr.length, prism: pr.filter(i => d.prism[i]).length, gold: lv.filter(i => d.stamp[i] === 3).length, stamps: lv.reduce((a, i) => a + (d.stamp[i] ?? 0), 0), bosses: bs.length, boss: bs.filter(i => d.done[i]).length };
  r.pct = Math.floor(100 * (r.done + r.prism + r.stamps / 3 + r.boss) / (r.levels + r.prisms + r.levels + r.bosses)); return r;
};

// ---------- the settings, sorted into tabs ----------
const pc = (k, label, min, max, step = 5, note) => ({ k, label, min, max, step, note, show: v => v + '%' }), vol = (k, label, id) => ({ k, label, id, min: 0, max: 100, step: 5, unit: 100, show: v => v + '%' });
const on = (k, label, note, id) => ({ k, label, note, id, on: true }), pick = (k, label, of, note, id) => ({ k, label, of, note, id });
const SML = [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']];
const PRESET = {
  relaxed: { lives: true, shield: true, rescue: 'always', chase: 75, traps: 75, keep: true, pity: true, speed: 100, safe: false },
  standard: { lives: false, shield: false, rescue: 'off', chase: 100, traps: 100, keep: false, pity: true, speed: 100, safe: false },
  brave: { lives: false, shield: false, rescue: 'off', chase: 110, traps: 115, keep: false, pity: false, speed: 100, safe: false },
};
const TABS = {
  Game: () => [pick('diff', 'Difficulty', [['relaxed', 'Relaxed'], ['standard', 'Standard'], ['brave', 'Brave'], ...(Save.o.diff === 'custom' ? [['custom', 'Your own mix']] : [])], 'Sets the choices below for you. Everything can still be earned on any setting.'),
    on('lives', 'Endless lives'), on('shield', 'Start with a shield'), pick('rescue', 'Rescue from falls', [['off', 'Off'], ['once', 'Once per checkpoint'], ['always', 'Every time']]), on('pity', 'Free shields after repeated falls'), on('keep', 'Bosses stay hurt when you try again'), on('safe', 'Nothing can hurt you'),
    pc('speed', 'Game speed', 60, 100), pc('chase', 'Chaser speed', 60, 110), pc('traps', 'Trap speed', 50, 120), on('ring', 'Landing ring', 'Shows where a jump will come down.'), on('trail', 'Lights lead to the next door'),
    { head: 'On screen' }, on('timer', 'Level timer'), on('split', 'Compare checkpoints with your best run'), on('bar', 'Progress bar'), pick('size', 'Counter size', SML), on('hud', 'Show the counters', 'H switches this while you play.'), on('fps', 'Frame rate')],
  Controls: () => [pick('layout', 'Keyboard layout', [['standard', 'Both hands'], ['left', 'Left hand only'], ['right', 'Right hand only']]), { binds: true }, on('mouse', 'Mouse buttons', 'Left button twirls, right button slides.'), on('hold', 'Hold to keep twirling'), on('run', 'Run by itself', 'Pull back to stop.'),
    { head: 'Flying' }, on('inv', 'Swap up and down'), pc('fly', 'Sensitivity', 50, 150), { head: 'Controller' }, { status: true }, { k: 'dead', label: 'Stick dead zone', min: 5, max: 50, step: 5, show: v => v + '%' }, { ...vol('vib', 'Vibration', 'o-v') },
    { head: 'Touch' }, on('lefty', 'Swap sides'), pc('tsize', 'Button size', 70, 140), on('float', 'Stick appears under your thumb')],
  Picture: () => [pick('q', 'Picture quality', [['auto', 'Automatic'], ['low', 'Low, 720p'], ['medium', 'Medium, 1080p'], ['high', 'High, 1440p'], ['ultra', 'Ultra, 4K']], null, 'o-q'), pick('limit', 'Frame rate limit', [[0, 'None'], [60, '60 a second'], [30, '30 a second']], 'Lower saves battery and heat.'), pc('bright', 'Brightness', 70, 150), pc('glow', 'Glow', 0, 150, 10), pc('dist', 'Camera distance', 85, 135),
    on('shake', 'Camera shake', null, 'o-k'), on('calm', 'Reduced motion', 'No shake, zoom or speed lines, and still menus.'), on('soft', 'Softer flashes'), on('danger', 'Rings under everything dangerous')],
  Reading: () => [pick('text', 'Speech size', SML), pick('talk', 'Speech speed', [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast'], ['instant', 'Instant']]), on('auto', 'Speech moves on by itself'), on('skip', 'Skip scenes you have seen'), on('captions', 'Captions for sounds'), on('plain', 'Plainer typeface'), on('contrast', 'High-contrast menus')],
  Sound: () => [vol('master', 'Overall volume'), vol('music', 'Music', 'o-m'), vol('sfx', 'Sound effects', 'o-s'), vol('voice', 'Voices'), on('mute', 'Mute everything', 'N does the same while you play.')],
};
const ACTS = [['up', 'Forward'], ['down', 'Back'], ['left', 'Left'], ['right', 'Right'], ['jump', 'Jump'], ['spin', 'Twirl'], ['duck', 'Slide'], ['use', 'Enter a door'], ['map', 'Map'], ['retry', 'Hold for checkpoint'], ['pause', 'Pause']];
const PADS = ['jump', 'spin', 'duck', 'use', 'map'];
const KEYNAME = { Space: 'Space', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ShiftLeft: 'Left Shift', ShiftRight: 'Right Shift', ControlLeft: 'Left Ctrl', ControlRight: 'Right Ctrl', AltLeft: 'Left Alt', AltRight: 'Right Alt', Slash: '/', Period: '.', Comma: ',', Quote: "'", Semicolon: ';', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`', CapsLock: 'Caps Lock', NumpadEnter: 'Pad Enter' };
export const keyName = c => KEYNAME[c] ?? c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Pad ');
export const keysFor = a => Input.keys()[a].map(keyName).join(', ');
const cap = k => GAME.ui ? `<kbd class="k">${k}</kbd>` : k, caps = a => Input.keys()[a].map(c => cap(keyName(c))).join(GAME.ui ? ' ' : ', ');

let tab = 'Game', grab = null;
function row(r) {
  const o = Save.o, id = r.id ?? 'o-' + r.k;
  if (r.head) return `<h3>${r.head}</h3>`;
  if (r.status) return '<div class="row">Controller<span id="o-c"></span></div>';
  if (r.binds) return `<table class="binds"><thead><tr><th>Action</th><th>Key</th><th>Controller</th></tr></thead><tbody>${ACTS.map(([a, n]) => `<tr><td>${n}</td><td><button data-key="${a}">${keysFor(a)}</button></td><td>${PADS.includes(a) ? `<button data-btn="${a}">${Pad.label(a)}</button>` : ''}</td></tr>`).join('')}</tbody></table><button id="o-bind">Put all controls back to normal</button>`;
  const note = r.note ? `<small>${r.note}</small>` : '';
  if (r.on) return `<label for="${id}"><span>${r.label}${note}</span><input id="${id}" type="checkbox" data-o="${r.k}" ${o[r.k] ? 'checked' : ''}><i class="st" aria-hidden="true"></i></label>`;
  if (r.of && r.of.length < 5) return `<div class="opt"><span id="${id}-l">${r.label}${note}</span><div class="seg" role="radiogroup" aria-labelledby="${id}-l">${r.of.map(([v, t]) => `<button id="${id}-${v}" role="radio" aria-checked="${String(o[r.k]) === String(v)}" data-o="${r.k}" data-v="${v}">${t}</button>`).join('')}</div></div>`;
  if (r.of) return `<label for="${id}"><span>${r.label}${note}</span><select id="${id}" data-o="${r.k}">${r.of.map(([v, t]) => `<option value="${v}" ${String(o[r.k]) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const v = Math.round(o[r.k] * (r.unit ?? 1)); return `<label for="${id}"><span>${r.label}${note}</span><output>${r.show(v)}</output><input id="${id}" type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${v}" style="--v:${(v - r.min) / (r.max - r.min) * 100}%" data-o="${r.k}" data-u="${r.unit ?? 1}"></label>`;
}
function drawOpts(keep) {
  const f = keep && document.activeElement?.id, k = keep && document.activeElement?.dataset, b = $('#opts .body'), top = keep ? b.scrollTop : 0;
  $('#opts .tabs').innerHTML = Object.keys(TABS).map(t => `<button role="tab" aria-selected="${t === tab}" data-tab="${t}">${t}</button>`).join(''); b.innerHTML = TABS[tab]().map(row).join(''); b.scrollTop = top; Pad.status();
  if (keep) (f ? document.getElementById(f) : k?.key ? $(`[data-key=${k.key}]`) : k?.btn ? $(`[data-btn=${k.btn}]`) : k?.tab ? $(`#opts [data-tab=${k.tab}]`) : null)?.focus({ preventScroll: true });
}
/** Put the settings that live in the page itself into effect. */
export function apply() {
  const o = Save.o, c = document.body.classList; for (const [k, v] of Object.entries({ calm: o.calm, plain: o.plain, hc: o.contrast, lefty: o.lefty, nohud: !o.hud, 'hud-s': o.size === 's', 'hud-l': o.size === 'l', 'txt-s': o.text === 's', 'txt-l': o.text === 'l' })) c.toggle(k, v);
  document.body.style.setProperty('--ts', o.tsize / 100); G.audio?.vol?.(); names();
}
/** Write the player's own keys wherever the page lists controls. */
function names() {
  const mv = () => { const k = Input.keys(); return ['up', 'left', 'down', 'right'].map(a => cap(keyName(k[a][0]))).join(' ') + (Save.o.layout === 'standard' && !Save.o.keys.up ? ' or arrows' : ''); };
  const T = [mv, () => caps('jump'), () => caps('spin'), () => caps('duck'), () => caps('use'), () => `${cap('Esc')}${GAME.ui ? ' ' : ', '}${caps('pause')}`, () => caps('map'), () => 'Hold ' + caps('retry')];
  $$('#ctl tbody tr').forEach((r, i) => { if (T[i]) r.lastElementChild.innerHTML = T[i](); }); $$('.keys dd').forEach((d, i) => { const v = [T[0], T[1], T[2], T[3], T[5]][i]?.(); if (v) d.innerHTML = v; });
}
function changed(k, v) {
  const o = Save.o; o[k] = v; if (k === 'diff' && PRESET[v]) { Object.assign(o, PRESET[v]); drawOpts(true); } else if (k in PRESET.standard) { const m = Object.keys(PRESET).find(p => Object.entries(PRESET[p]).every(([a, b]) => o[a] === b)) ?? 'custom'; if (m !== o.diff) { o.diff = m; drawOpts(true); } }
  if (k === 'q') G.gfx.setQuality(v); if (k === 'vib') { o.rumble = v > 0; G.buzz = .6; } if (k === 'shake' && v) G.shake = Math.max(G.shake, .5); if (k === 'layout') { o.keys = {}; Input.remap(); drawOpts(true); } apply(); Save.store(); G.ui.hud();
}
function rebindKey(a, code) {
  const o = Save.o, k = Input.keys(), old = k[a][0]; for (const b in k) if (b !== a && k[b].includes(code)) { const r = k[b].filter(c => c !== code); o.keys[b] = r.length ? r : [old]; } o.keys[a] = [code]; Input.remap(); apply(); Save.store();
}
function stopGrab() { if (!grab) return; grab = null; Pad.grab = null; drawOpts(true); }

// ---------- extras ----------
let ext = "What's new"; const sure = {};
/** Two-press buttons for anything that loses progress. */
export const ask = (b, text) => { if (b.dataset.sure) { delete b.dataset.sure; return true; } b.dataset.sure = 1; b.dataset.was ??= b.textContent; b.textContent = text; clearTimeout(sure[b.id]); sure[b.id] = setTimeout(() => { delete b.dataset.sure; b.textContent = b.dataset.was; }, 4000); return false; };
const stat = (n, t) => `<div><b>${n}</b><span>${t}</span></div>`;
const EXT = {
  "What's new": () => { let n = 0; return `<p class="lead">100 improvements in this version.</p>${Object.entries(IMPROVEMENTS).map(([h, a]) => `<h3>${h}</h3><ol start="${n + 1}">${a.map(t => { n++; return `<li>${t}</li>`; }).join('')}</ol>`).join('')}`; },
  Statistics: () => { const d = Save.d, t = tally(d), T = GAME.text; return `<div class="pct"><b>${t.pct}%</b><i style="--p:${t.pct}%"></i></div><div class="stats">${stat(`${t.done} of ${t.levels}`, T.shards)}${stat(`${t.prism} of ${t.prisms}`, T.prizes ?? 'prisms')}${stat(`${t.gold} of ${t.levels}`, `gold ${T.stamp}s`)}${stat(`${t.boss} of ${t.bosses}`, 'bosses beaten')}${stat(long(d.stat.time), 'spent playing')}${stat(d.stat.falls, 'falls')}${stat(d.stat.jumps, 'jumps')}${stat(d.stat.foes, 'enemies seen off')}${stat(d.stat.jars, `${T.jars} broken`)}${stat(d.stat.sweets, `${T.sparks ?? 'sparks'} collected`)}</div>`; },
  Story: () => { const s = G.scenesSeen(); return s.length ? `<p class="lead">Watch any scene you have already reached.</p><div class="list">${s.map(([k, n]) => `<button data-scene="${k}">${n}</button>`).join('')}</div>` : '<p class="lead">Scenes appear here once you have seen them.</p>'; },
  Saves: () => { const title = G.atTitle; return `<p class="lead">${title ? 'Three separate adventures. Settings are shared.' : 'Go to the title screen to change slot.'}</p><div class="slots">${[1, 2, 3].map(n => { const d = Save.peek(n), t = d?.started && tally(d); return `<button data-slot="${n}" ${title ? '' : 'disabled'} aria-pressed="${n === Save.slot}"><b>Slot ${n}</b><span>${t ? `${t.pct}% complete, ${long(d.stat.time)}` : 'Empty'}</span></button>`; }).join('')}</div>
    <h3>Back up slot ${Save.slot}</h3><div class="two"><button id="x-out" ${Save.d.started ? '' : 'disabled'}>Save to a file</button><button id="x-in" ${title ? '' : 'disabled'}>Load from a file</button></div><input id="x-file" type="file" accept=".json,application/json" hidden><p class="note">If your browser blocks files here, copy this text instead. To load, paste a copied save over it.</p><textarea id="x-text" rows="3" spellcheck="false" aria-label="Save as text">${Save.d.started ? Save.out().replace(/&/g, '&amp;').replace(/</g, '&lt;') : ''}</textarea><button id="x-paste" ${title ? '' : 'disabled'}>Load the text above</button><p class="note" id="x-msg" role="status"></p>`; },
};
function drawExt(focus) { $('#ext .tabs').innerHTML = Object.keys(EXT).map(t => `<button role="tab" aria-selected="${t === ext}" data-tab="${t}">${t}</button>`).join(''); const b = $('#ext .body'); b.innerHTML = EXT[ext](); b.scrollTop = 0; if (focus) $(`#ext [aria-selected=true]`)?.focus({ preventScroll: true }); }
export const openExt = t => { if (t) ext = t; $('#ext').hidden = false; drawExt(true); };
export const openOpts = () => { $('#opts').hidden = false; drawOpts(); $('#opts [aria-selected=true]').focus({ preventScroll: true }); };
const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
const slug = () => document.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function bring(text, b) { const m = $('#x-msg'); if (Save.d.started && !ask(b, `Replace slot ${Save.slot}?`)) { bring.text = text; return; } if (Save.in(text)) { G.slotChanged(); drawExt(); $('#x-msg').textContent = 'Loaded. Close this and press Continue.'; } else m.textContent = 'That is not a save from this game.'; }

// ---------- captions ----------
const CAP = { boom: 'Something explodes', crush: 'A crusher slams', zap: 'Electric crackle', check: 'Checkpoint chime', shield: 'Shield gained', lose: 'Shield lost', life: 'Extra life', prism: 'A prize appears', slam: 'Heavy landing', hitboss: 'Boss hit', rumble: 'Rumbling, getting closer', bounce: 'Spring', warp: 'Door opens' }, capT = {};
export function caption(k, p) { if (!Save.o.captions) return; const t = k === 'tick' && p === 2 ? 'Something cracks above you' : CAP[k]; if (!t) return; const n = performance.now(); if (n - (capT[t] ?? -1e9) < (k === 'rumble' ? 5000 : 1200)) return; capT[t] = n; const e = el(t, 'span'), c = $('#cap'); c.append(e); while (c.children.length > 3) c.firstChild.remove(); setTimeout(() => e.remove(), 2200); }

// ---------- photo mode ----------
const shot = { on: false, y: 0, x: 0, f: 50, p: V() };
export const Photo = {
  open() { shot.on = true; G.mode = 'photo'; $('#pause').hidden = true; document.body.classList.add('photo'); const c = G.gfx.cam, d = V(); c.getWorldDirection(d); shot.y = Math.atan2(-d.x, -d.z); shot.x = Math.asin(clamp(d.y, -1, 1)); shot.f = c.fov; shot.p.copy(c.position); $('#shot').hidden = false; $('#shot-x').focus({ preventScroll: true }); G.player.g.visible = true; },
  close() { shot.on = false; document.body.classList.remove('photo'); $('#shot').hidden = true; Input.clear(); G.photoDone(); },
  frame(dt) {
    const c = G.gfx.cam, s = 6 * dt, h = Input.held, gp = Pad.on && Pad.gp, ax = i => { const v = gp?.axes?.[i] ?? 0; return Math.abs(v) > .2 ? v : 0; }; shot.y -= ax(2) * dt * 1.8; shot.x = clamp(shot.x - ax(3) * dt * 1.4, -1.4, 1.4);
    const f = V(-Math.sin(shot.y), 0, -Math.cos(shot.y)), r = V(-f.z, 0, f.x); shot.p.addScaledVector(f, Input.y * s).addScaledVector(r, Input.x * s); shot.p.y += ((h.jump ? 1 : 0) - (h.duck ? 1 : 0)) * s; const o = V().subVectors(shot.p, G.player.pos), l = o.length(); if (l > 18) shot.p.copy(G.player.pos).addScaledVector(o, 18 / l); const fl = G.world.floor(shot.p.x, shot.p.y + 1, shot.p.z); if (shot.p.y < fl + .3) shot.p.y = fl + .3;
    c.position.copy(shot.p); c.rotation.set(shot.x, shot.y, 0, 'YXZ'); if (Math.abs(c.fov - shot.f) > .01) { c.fov = shot.f; c.updateProjectionMatrix(); } G.gfx.render(0, G.player.pos); if (shot.save) { shot.save = false; $('#c').toBlob(b => b ? download(b, `${slug()}.png`) : G.ui.toast('The picture could not be saved'), 'image/png'); }
  },
};

// ---------- rings under danger ----------
const ringM = () => { const m = new THREE.InstancedMesh(new THREE.RingGeometry(.82, 1, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff2a3a, transparent: true, opacity: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5 }), 48); m.frustumCulled = false; m.renderOrder = 3; m.count = 0; return m; };
const M4 = new THREE.Matrix4(), HR = { swing: 1.3, spikes: 1.15, icicle: .8, vent: 1, beam: 0 };
export function rings() {
  const lv = G.level, onn = Save.o.danger && G.mode === 'play'; if (!onn) { if (lv?.rm) lv.rm.count = 0; return; } if (!lv.rm) G.scene.add(lv.rm = ringM()); const p = G.player.pos; let n = 0; const put = (x, y, z, r, sx = 1, sz = 1) => { if (n < 48 && Math.abs(z - p.z) < 40 && Math.abs(x - p.x) < 40) { M4.makeScale(r * sx, 1, r * sz); M4.setPosition(x, y + .07, z); lv.rm.setMatrixAt(n++, M4); } };
  for (const e of G.ents) { if (e instanceof Foe) { if (!e.dead) put(e.p.x, Math.max(G.world.floor(e.p.x, e.p.y, e.p.z), e.p.y - 4), e.p.z, .85); } else if (e instanceof Hazard) { if (e.k === 'beam') put(e.p.x, G.world.floor(e.p.x, e.p.y, e.p.z), e.p.z, 1, Math.abs(e.dir.x) > .5 ? e.L / 2 : .5, Math.abs(e.dir.x) > .5 ? .5 : e.L / 2); else put(e.p.x, e.p.y, e.p.z, e.k === 'press' ? (e.o.w ?? 2.4) / 2 + .2 : e.k === 'roll' ? e.r + .3 : HR[e.k] ?? 1); } else if (e instanceof Chaser) { if (!e.done) put(e.p.x, e.p.y - e.r, e.p.z, e.r + .4); } else if (e instanceof Jar && e.t === 'zap' && !e.gone) put(e.p.x, e.p.y, e.p.z, .85); }
  const b = G.boss; if (b?.hp > 0) put(b.p.x, G.world.floor(b.p.x, 3, b.p.z), b.p.z, 2); lv.rm.count = n; lv.rm.instanceMatrix.needsUpdate = true; lv.rm.material.opacity = .6 + .3 * Math.sin(G.time * 5);
}

// ---------- counters ----------
export const Hud = {
  acc: 0, n: 0,
  hud() {
    const L = G.level, d = Save.d, o = Save.o; if (!L) return; $('#h-lv').textContent = o.lives ? '∞' : d.lives; $('#h-to').textContent = o.lives ? '' : `${100 - d.sparks} to a life`; const w = G.player?.wick ?? 0; $('#h-sh').innerHTML = '<i></i>'.repeat(w); $('#h-sh').ariaLabel = one(w, 'shields');
    $('#h-jar').classList.toggle('all', L.total > 0 && L.jars >= L.total); $('#h-ring').classList.toggle('all', !!L.rings && L.got >= L.rings); const play = L.id !== 'hub' && !L.boss; $('#h-time').hidden = !o.timer || L.id === 'hub'; $('#h-bar').hidden = !o.bar || !play;
    if (play && L.cps && L.barFor !== L) { L.barFor = L; const len = L.b?.length || 1; $('#h-bar').innerHTML = `<u></u>${L.cps.map(c => `<s style="left:${c.s / len * 100}%"></s>`).join('')}<i></i>`; } this.was = w;
  },
  tick(ms) {
    const o = Save.o, L = G.level, p = G.player; if (!p || !L) return; if (p.wick !== this.was) this.hud(); if (o.fps) { this.acc += ms; this.n++; if (this.acc > 500) { const [w, h] = G.gfx.res; $('#fps').textContent = `${Math.round(1000 * this.n / this.acc)} fps, ${w}×${h}`; this.acc = this.n = 0; } } $('#fps').hidden = !o.fps; if (o.timer) $('#h-time b').textContent = fmt(L.time);
    if (o.bar && L.cps && !L.boss && L.id !== 'hub') { const k = clamp(p.s / (L.b?.length || 1)); if (Math.abs(k - (L.k ?? -1)) > .002) { L.k = k; const b = $('#h-bar'); b.style.setProperty('--k', k * 100 + '%'); [...b.querySelectorAll('s')].forEach((s, i) => s.classList.toggle('on', !!L.cps[i].on)); } }
  },
};

// ---------- build it all ----------
export function build() {
  if (!GAME.ui) { const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('./menus.css', import.meta.url).href; document.head.append(css); } // a game with its own menus brings its own styles
  const top = t => GAME.ui ? '' : `<small>${t}</small>`;
  const O = $('#opts'), T = O.querySelector('h2').textContent; O.innerHTML = `<article class="set">${top('Settings')}<h2>${T}</h2><div class="tabs" role="tablist"></div><div class="body"></div><nav class="two"><button id="o-x" class="go">Done</button><button id="o-reset">Put settings back to normal</button></nav><p class="hint"><kbd data-g="ok"></kbd>Select<kbd data-g="back"></kbd>Back</p></article>`;
  O.after(Object.assign(el(`<article class="set">${top('Extras')}<h2>${GAME.ui ? 'Extras' : 'Odds and ends'}</h2><div class="tabs" role="tablist"></div><div class="body"></div><nav><button id="e-x" class="go">Done</button></nav><p class="hint"><kbd data-g="ok"></kbd>Select<kbd data-g="back"></kbd>Back</p></article>`), { id: 'ext', className: 'sheet', hidden: true }));
  // pause
  const nav = $('#pause nav'), b = (id, t) => { const e = el(t, 'button'); e.id = id; return e; }; const box = (...q) => { const d = el(''); d.append(...q); return d; }, G4 = [[$('#p-go')], [b('p-cp', 'Last checkpoint'), $('#p-re'), b('p-skip', 'Skip this level')], [$('#p-map'), $('#p-hub'), b('p-ti', 'Title screen')], [b('p-tip', 'Hint'), b('p-shot', 'Photo mode'), b('fs', 'Fullscreen')], [$('#p-ctl'), $('#p-opt'), $('#p-exit')]]; nav.className = 'two pz'; nav.replaceChildren(...G4.map(g => box(...g))); nav.before(Object.assign(el(''), { id: 'p-info' }));
  $('#res nav').prepend(b('r-nx', 'Next level')); $('#r-nx').className = 'go'; $('#res p').after(Object.assign(el(''), { id: 'r-more' })); $('#title nav').insertBefore(b('t-ext', 'Extras'), $('#t-exit')); const mt = Object.assign(el(''), { id: 'm-top' }), mh = $('#map header h2'); if (mh) mh.after(mt); else $('#map .grid').before(mt);
  if (!$('#ctl tbody').textContent.includes('checkpoint')) $('#ctl tbody').append(el('<td>Back to the checkpoint</td><td>From pause</td><td></td>', 'tr'));
  // counters
  $('#h-spark').append(Object.assign(el('', 'small'), { id: 'h-to' })); $('#h-life').after(Object.assign(el('', 'span'), { id: 'h-sh', className: 'pips' })); $('#hud .r').prepend(Object.assign(el('<b>0:00.0</b>', 'span'), { id: 'h-time', className: 'chip' })); $('#hud').append(Object.assign(el(''), { id: 'h-bar' }));
  document.body.append(Object.assign(el(''), { id: 'cap', ariaHidden: 'true' }), Object.assign(el(''), { id: 'fps', hidden: true }), Object.assign(el(''), { id: 'hold', hidden: true, innerHTML: '<i></i>Back to the checkpoint' }), Object.assign(el('<p>Drag to look, wheel to zoom. Move with the usual keys, jump to rise, slide to sink.</p><button id="shot-s">Save picture</button><button id="shot-x" class="go">Done</button>'), { id: 'shot', hidden: true }));

  const ui = () => { G.audio.start(); G.audio.fx('ui'); };
  O.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; ui(); const d = t.dataset; if (d.tab) { stopGrab(); tab = d.tab; drawOpts(); $(`#opts [data-tab=${tab}]`).focus({ preventScroll: true }); } else if (d.v !== undefined) { const v = d.o === 'limit' ? +d.v : d.v; changed(d.o, v); drawOpts(true); } else if (d.key) { stopGrab(); grab = d.key; const q = $(`[data-key=${d.key}]`); q.textContent = 'Press a key'; q.classList.add('ask'); } else if (d.btn) { stopGrab(); const q = $(`[data-btn=${d.btn}]`); if (!Pad.gp) { q.textContent = 'Connect one first'; setTimeout(() => drawOpts(true), 1200); return; } grab = '#'; q.textContent = 'Press a button'; q.classList.add('ask'); Pad.quiet = false; setTimeout(() => { if (grab === '#') Pad.grab = i => { grab = null; if (i !== 9) Pad.rebind(d.btn, i); drawOpts(true); }; }, 250); } else if (t.id === 'o-bind') { Object.assign(Save.o, { keys: {}, pad: {}, layout: 'standard' }); Input.remap(); Pad.prompts(); apply(); Save.store(); drawOpts(true); } else if (t.id === 'o-reset') { if (!ask(t, 'Press again to confirm')) return; t.textContent = t.dataset.was; const saw = Save.o.saw; Save.d.opt = { ...defaults(), saw }; Input.remap(); Pad.prompts(); G.gfx.setQuality('auto'); apply(); Save.store(); drawOpts(); G.ui.hud(); } });
  O.addEventListener('input', e => { const t = e.target, k = t.dataset.o; if (!k || t.type !== 'range') return; t.parentNode.querySelector('output').textContent = t.value + '%'; t.style.setProperty('--v', (t.value - t.min) / (t.max - t.min) * 100 + '%'); changed(k, t.value / t.dataset.u); });
  O.addEventListener('change', e => { const t = e.target, k = t.dataset.o; if (!k || t.type === 'range') return; ui(); changed(k, t.type === 'checkbox' ? t.checked : k === 'limit' ? +t.value : t.value); });
  $('#o-x').addEventListener('click', () => { stopGrab(); O.hidden = true; });
  const X = $('#ext'); X.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; ui(); const d = t.dataset; if (d.tab) { ext = d.tab; drawExt(true); } else if (d.scene) { X.hidden = true; G.replay(d.scene); } else if (d.slot) { if (+d.slot !== Save.slot) { Save.store(); Save.load(+d.slot); G.slotChanged(); } drawExt(); $(`[data-slot="${d.slot}"]`).focus(); } else if (t.id === 'x-out') { download(new Blob([Save.out()], { type: 'application/json' }), `${slug()}-slot-${Save.slot}.json`); $('#x-msg').textContent = 'Saved to your downloads.'; } else if (t.id === 'x-in') { if (t.dataset.sure) bring(bring.text, t); else $('#x-file').click(); } else if (t.id === 'x-paste') bring($('#x-text').value, t); });
  X.addEventListener('change', async e => { if (e.target.id !== 'x-file' || !e.target.files[0]) return; const f = e.target.files[0]; if (f.size > 1e6) { $('#x-msg').textContent = 'That is not a save from this game.'; return; } bring(await f.text(), $('#x-in')); });
  $('#e-x').addEventListener('click', () => { X.hidden = true; });
  $('#shot-x').addEventListener('click', () => Photo.close()); $('#shot-s').addEventListener('click', () => { shot.save = true; });

  // photo camera and mouse play
  const c = $('#c'); let drag = null; c.addEventListener('pointerdown', e => { if (shot.on) { drag = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); return; } if (Save.o.mouse && G.mode === 'play' && e.pointerType === 'mouse') { const a = e.button === 0 ? 'spin' : e.button === 2 ? 'duck' : null; if (a) Input.press(a); } });
  c.addEventListener('pointermove', e => { if (!drag) return; shot.y += (e.clientX - drag[0]) * .004; shot.x = clamp(shot.x + (e.clientY - drag[1]) * .004, -1.4, 1.4); drag = [e.clientX, e.clientY]; }); addEventListener('pointerup', e => { drag = null; if (Save.o.mouse && e.pointerType === 'mouse') Input.release(e.button === 2 ? 'duck' : 'spin'); }); c.addEventListener('wheel', e => { if (shot.on) shot.f = clamp(shot.f + Math.sign(e.deltaY) * 3, 18, 90); }, { passive: true }); c.addEventListener('contextmenu', e => { if (Save.o.mouse || shot.on) e.preventDefault(); });

  // keyboard: capturing a new key, moving through menus, single-key switches
  const DIR = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' };
  addEventListener('keydown', e => {
    const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (grab) { stop(); if (e.repeat) return; const a = grab; if (a === '#' || e.code === 'Escape') return stopGrab(); grab = null; rebindKey(a, e.code); drawOpts(true); return; }
    const layer = LAYERS.find(([s]) => $(s)?.hidden === false), txt = e.target.matches?.('textarea');
    if (layer) {
      if (e.code === 'Escape') { Pad.use(false); stop(); if (layer[1] && !e.repeat) $(layer[1]).click(); }
      else if (DIR[e.code] && !txt) { Pad.use(false); stop(); const items = Pad.items($(layer[0])), f = items.includes(document.activeElement) ? document.activeElement : null, go = q => { q.focus({ preventScroll: true }); q.scrollIntoView({ block: 'nearest' }); }; if (f) Pad.move(f, DIR[e.code], items, go); else if (items[0]) go($(layer[0]).querySelector('.go:not(:disabled):not([hidden])') ?? items[0]); }
      else if (layer[0] === '#map' && Input.codes[e.code] === 'map' && !e.repeat) { stop(); $('#m-x').click(); }
      if (layer[0] !== '#title') return;
    }
    if (e.repeat || txt || e.ctrlKey || e.metaKey || e.altKey || Input.codes[e.code] || G.mode === 'load') return;
    if (e.code === 'KeyH' && G.mode === 'play') { changed('hud', !Save.o.hud); G.ui.toast(Save.o.hud ? 'Counters on' : 'Counters hidden', 'H switches them'); }
    else if (e.code === 'KeyN') { changed('mute', !Save.o.mute); G.ui.toast(Save.o.mute ? 'Muted' : 'Sound on', 'N switches it'); }
    else if (e.code === 'KeyG') full();
  }, true);
  apply();
}
export const full = () => { const d = document; try { const r = d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen(); r?.catch?.(blocked); } catch { blocked(); } };
const blocked = () => G.ui.toast('Fullscreen is blocked here', 'Open the page in its own tab');
void LAYOUTS;
