// Settings, extras, photo mode, captions and the parts of the heads-up display that can be switched on and off.
import * as THREE from 'three';
import { V, G, Input, RANGE, Save, clamp, defaults, typing } from './core.js';
import { GAME } from './game.js';
import { Pad, LAYERS } from './pad.js';
import { Foe, Hazard, Chaser, Jar, Shard } from './entities.js';
import { COUNT, IMPROVEMENTS, MORE } from './improvements.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const el = (html, tag = 'div') => { const e = document.createElement(tag); e.innerHTML = html; return e; };
export const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const long = t => { const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return h ? `${h} h ${m} min` : m ? `${m} min` : `${Math.floor(t)} s`; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const one = (n, w) => `${n} ${n === 1 ? w.replace(/s$/, '') : w}`;

// ---------- progress sums ----------
const L = id => GAME.levels[id];
export const tally = (d, ids = GAME.order.flat()) => {
  const lv = ids.filter(i => !L(i).boss), pr = lv.filter(i => !L(i).fly), bs = ids.filter(i => L(i).boss);
  const r = { levels: lv.length, done: lv.filter(i => d.done[i]).length, prisms: pr.length, prism: pr.filter(i => d.prism[i]).length, gold: lv.filter(i => d.stamp[i] === 3).length, stamps: lv.reduce((a, i) => a + (d.stamp[i] ?? 0), 0), bosses: bs.length, boss: bs.filter(i => d.done[i]).length };
  r.pct = Math.floor(100 * (r.done + r.prism + r.stamps / 3 + r.boss) / (r.levels + r.prisms + r.levels + r.bosses)); return r;
};

// ---------- the settings, sorted into tabs ----------
const pc = (k, label, step = 5, note) => ({ k, label, min: RANGE[k][0], max: RANGE[k][1], step, note, show: v => v + '%' }), vol = (k, label, id) => ({ k, label, id, min: 0, max: 100, step: 5, unit: 100, show: v => v + '%' });
const on = (k, label, note, id) => ({ k, label, note, id, on: true }), pick = (k, label, of, note, id) => ({ k, label, of, note, id });
const up = s => s[0].toUpperCase() + s.slice(1);
const SML = [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']];
const PRESET = {
  relaxed: { lives: true, shield: true, rescue: 'always', chase: 75, traps: 75, keep: true, pity: true, speed: 100, safe: false, foes: 80, longinv: true, cpshield: true, aim: true },
  standard: { lives: false, shield: false, rescue: 'off', chase: 100, traps: 100, keep: false, pity: true, speed: 100, safe: false, foes: 100, longinv: false, cpshield: false, aim: false },
  brave: { lives: false, shield: false, rescue: 'off', chase: 110, traps: 115, keep: false, pity: false, speed: 100, safe: false, foes: 115, longinv: false, cpshield: false, aim: false },
};
const TABS = {
  Game: () => [pick('diff', 'Difficulty', [['relaxed', 'Relaxed'], ['standard', 'Standard'], ['brave', 'Brave'], ...(Save.o.diff === 'custom' ? [['custom', 'Your own mix']] : [])], 'Sets the choices below for you. Everything can still be earned on any setting.'),
    on('lives', 'Endless lives'), on('shield', 'Start with a shield'), pick('rescue', 'Rescue from falls', [['off', 'Off'], ['once', 'Once per checkpoint'], ['always', 'Every time']]), on('pity', 'Free shields after repeated falls'), on('keep', 'Bosses stay hurt when you try again'), on('safe', 'Nothing can hurt you'),
    pc('speed', 'Game speed'), pc('foes', 'Enemy speed'), pc('chase', 'Chaser speed'), pc('traps', 'Trap speed'), on('longinv', 'Longer protection after a hit'), on('cpshield', 'A shield at every checkpoint'), on('top', 'Start levels with at least five lives', 'Not on Brave.'), on('short', 'Shorter boss fights', 'One hit fewer. Boss times are not kept.'), on('count', 'Count of three after a pause'), on('idle', 'Pause when nobody is playing', 'After two minutes without a touch.'),
    { head: 'Moving' }, on('aim', 'Bend jumps to safety', 'Steers you onto a platform you would only just miss.'), on('edge', 'Stop at edges'), on('edgesnd', 'Tick near a drop'), on('aglide', 'Glide by itself on long drops', 'Once you have learned to glide.'), on('tapduck', 'Tap to crouch', 'Tap again to stand up.'), on('pull', `${up(GAME.text.sparks)} come to you`),
    { head: 'Finding things' }, on('beacon', `Markers over ${GAME.text.jars} still to break`), on('point', `${GAME.names.buddy} points out the nearest one`), on('arrow', 'Arrow to the next door'), on('ring', 'Landing ring', 'Shows where a jump will come down.'), on('trail', 'Lights lead to the next door'),
    { head: 'On screen' }, on('timer', 'Level timer'), on('ghost', 'Race your best run', 'A light follows the path of your best time.'), on('pace', 'Gold pace on the progress bar'), on('split', 'Compare checkpoints with your best run'), on('bar', 'Progress bar'), pick('size', 'Counter size', SML), on('hud', 'Show the counters', 'H switches this while you play.'), on('solid', 'Solid backing behind the counters'), on('fade', 'Fade the counters when nothing changes'), pc('inset', 'Counters in from the edge', 5, 'For televisions that cut the picture off.'), on('remind', 'Button reminders'), on('fps', 'Frame rate')],
  Controls: () => [pick('layout', 'Keyboard layout', [['standard', 'Both hands'], ['left', 'Left hand only'], ['right', 'Right hand only']]), { binds: true }, on('addkey', 'Keep the old key when adding a new one'), on('mouse', 'Mouse buttons', 'Left button twirls, right button slides.'), on('hold', 'Hold to keep twirling'), on('run', 'Run by itself', 'Pull back to stop.'), on('wheel', 'Mouse wheel moves the camera'),
    { head: 'Flying' }, on('inv', 'Swap up and down'), pc('fly', 'Sensitivity'), { head: 'Controller' }, { status: true }, pc('dead', 'Stick dead zone'), on('curve', 'Gentler stick for small steps'), on('swap', 'Swap the two sticks'), on('look', 'Look around with the other stick'), { ...vol('vib', 'Vibration', 'o-v') }, on('vibhurt', 'Vibrate only when hurt'),
    { head: 'Touch' }, on('lefty', 'Swap sides'), pc('tsize', 'Button size'), pc('tfade', 'Button visibility'), pc('tin', 'Buttons in from the edge'), on('float', 'Stick appears under your thumb'), on('tapjump', 'Tap anywhere on the other side to jump'), on('tbuzz', 'Buzz when a button is touched', 'On phones that allow it.')],
  Picture: () => [pick('q', 'Picture quality', [['auto', 'Automatic'], ['low', 'Low, 720p'], ['medium', 'Medium, 1080p'], ['high', 'High, 1440p'], ['ultra', 'Ultra, 4K']], null, 'o-q'), pick('limit', 'Frame rate limit', [[0, 'None'], [60, '60 a second'], [30, '30 a second']], 'Lower saves battery and heat.'), pc('bright', 'Brightness'), pc('con', 'Contrast'), pc('sat', 'Colour strength', 10), pick('filter', 'Colour blindness', [['none', 'Off'], ['protan', 'Red'], ['deutan', 'Green'], ['tritan', 'Blue']], 'Moves the colours you cannot tell apart into ones you can.'), pc('glow', 'Glow', 10), pc('haze', 'Haze in the distance'), pc('dots', 'Sparkles and dust', 10), pc('dist', 'Camera distance'), on('lamp', `Brighter light around ${GAME.names.hero}`),
    on('shake', 'Camera shake', null, 'o-k'), on('calm', 'Reduced motion', 'No shake, zoom or speed lines, and still menus.'), on('soft', 'Softer flashes'), on('danger', 'Rings under everything dangerous')],
  Reading: () => [pick('menu', 'Menu size', SML), pick('text', 'Speech size', SML), pick('talk', 'Speech speed', [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast'], ['instant', 'Instant']]), on('auto', 'Speech moves on by itself'), on('aloud', 'Read speech aloud', 'Uses the voices in your browser.'), on('skip', 'Skip scenes you have seen'), pc('stay', 'How long messages stay', 25), on('captions', 'Captions for sounds'), pick('cap', 'Caption size', SML), on('plain', 'Plainer typeface'), on('wide', 'Wider letter spacing'), on('contrast', 'High-contrast menus')],
  Sound: () => [vol('master', 'Overall volume'), vol('music', 'Music', 'o-m'), vol('sfx', 'Sound effects', 'o-s'), vol('voice', 'Voices'), pick('pmusic', 'Music while paused', [['quiet', 'Quieter'], ['same', 'The same'], ['off', 'Off']]), on('night', 'Softer bangs'), on('steps', 'Footsteps'), on('mute', 'Mute everything', 'N does the same while you play. Plus and minus change the volume.')],
};
const ACTS = [['up', 'Forward'], ['down', 'Back'], ['left', 'Left'], ['right', 'Right'], ['jump', 'Jump'], ['spin', 'Twirl'], ['duck', 'Slide'], ['use', 'Enter a door'], ['map', 'Map'], ['walk', 'Hold to walk'], ['retry', 'Hold for checkpoint'], ['restart', 'Hold to restart'], ['pause', 'Pause']];
const PADS = ['jump', 'spin', 'duck', 'use', 'map'];
const KEYNAME = { Space: 'Space', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ShiftLeft: 'Left Shift', ShiftRight: 'Right Shift', ControlLeft: 'Left Ctrl', ControlRight: 'Right Ctrl', AltLeft: 'Left Alt', AltRight: 'Right Alt', Slash: '/', Period: '.', Comma: ',', Quote: "'", Semicolon: ';', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`', CapsLock: 'Caps Lock', NumpadEnter: 'Pad Enter' };
export const keyName = c => KEYNAME[c] ?? c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Pad ');
export const keysFor = a => Input.keys()[a].map(keyName).join(', ');
const cap = k => GAME.ui ? `<kbd class="k">${k}</kbd>` : k, caps = a => Input.keys()[a].map(c => cap(keyName(c))).join(GAME.ui ? ' ' : ', ');

let tab = 'Game', grab = null, find = '', said = '';
/** Settings that are not at their normal value. */
const moved = k => { const d = defaults()[k], v = Save.o[k]; return typeof d === 'object' ? Object.keys(v ?? {}).length > 0 : v !== d; };
const pageKeys = t => [...TABS[t]().filter(r => r.k).map(r => r.k), ...(t === 'Controls' ? ['keys', 'pad'] : [])], changes = t => pageKeys(t).filter(moved).length;
const tabHTML = (names, on, n) => names.map(t => `<button role="tab" aria-selected="${t === on}" data-tab="${t}">${t}${n?.(t) ? `<small class="n" title="${one(n(t), 'settings')} changed">${n(t)}</small>` : ''}</button>`).join('');
function row(r) {
  const o = Save.o, id = r.id ?? 'o-' + r.k;
  if (r.head) return `<h3>${r.head}</h3>`;
  if (r.status) return '<div class="row">Controller<span id="o-c"></span></div><p class="note" id="o-live"></p>';
  if (r.binds) return `<table class="binds"><thead><tr><th>Action</th><th>Key</th><th>Controller</th></tr></thead><tbody>${ACTS.map(([a, n]) => `<tr><td>${n}</td><td><button data-key="${a}">${keysFor(a)}</button></td><td>${PADS.includes(a) ? `<button data-btn="${a}">${Pad.label(a)}</button>` : ''}</td></tr>`).join('')}</tbody></table><p class="note" id="o-said" role="status">${said}</p><button id="o-bind">Put all controls back to normal</button>`;
  const note = (r.note ? `<small>${r.note}</small>` : ''), rs = `<button class="rs" data-rs="${r.k}" aria-label="Put ${r.label} back to normal" ${moved(r.k) ? '' : 'hidden'}>Reset</button>`;
  if (r.on) return `<label for="${id}"><span>${r.label}${note}</span>${rs}<input id="${id}" type="checkbox" data-o="${r.k}" ${o[r.k] ? 'checked' : ''}><i class="st" aria-hidden="true"></i></label>`;
  if (r.of && r.of.length < 5) return `<div class="opt"><span id="${id}-l">${r.label}${note}</span>${rs}<div class="seg" role="radiogroup" aria-labelledby="${id}-l">${r.of.map(([v, t]) => `<button id="${id}-${v}" role="radio" aria-checked="${String(o[r.k]) === String(v)}" data-o="${r.k}" data-v="${v}">${t}</button>`).join('')}</div></div>`;
  if (r.of) return `<label for="${id}"><span>${r.label}${note}</span>${rs}<select id="${id}" data-o="${r.k}">${r.of.map(([v, t]) => `<option value="${v}" ${String(o[r.k]) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const v = Math.round(o[r.k] * (r.unit ?? 1)); return `<label for="${id}"><span>${r.label}${note}</span>${rs}<output>${r.show(v)}</output><input id="${id}" type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${v}" style="--v:${(v - r.min) / (r.max - r.min) * 100}%" data-o="${r.k}" data-u="${r.unit ?? 1}"></label>`;
}
function drawOpts(keep) {
  const f = keep && document.activeElement?.id, k = keep && document.activeElement?.dataset, b = $('#opts .body'), top = keep ? b.scrollTop : 0;
  $('#opts .tabs').innerHTML = tabHTML(Object.keys(TABS), find ? '' : tab, changes); const q = find.trim().toLowerCase(), hit = r => r.label && `${r.label} ${r.note ?? ''}`.toLowerCase().includes(q);
  b.innerHTML = !q ? TABS[tab]().map(row).join('') : Object.entries(TABS).map(([t, f]) => { const l = f().filter(hit); return l.length ? `<h3>${t}</h3>${l.map(row).join('')}` : ''; }).join('') || `<p class="lead">No setting matches “${esc(find)}”. Try another word, such as speed, text or button.</p>`; $('#o-page').hidden = !!q || !changes(tab); b.scrollTop = top; Pad.status();
  if (keep) (f ? document.getElementById(f) : k?.key ? $(`[data-key=${k.key}]`) : k?.btn ? $(`[data-btn=${k.btn}]`) : k?.tab ? $(`#opts [data-tab=${k.tab}]`) : null)?.focus({ preventScroll: true });
}
/** Put the settings that live in the page itself into effect. */
export function apply() {
  const o = Save.o, c = document.body.classList; for (const [k, v] of Object.entries({ 'menu-s': o.menu === 's', 'menu-l': o.menu === 'l', 'cap-s': o.cap === 's', 'cap-l': o.cap === 'l', wide: o.wide, solid: o.solid, calm: o.calm, plain: o.plain, hc: o.contrast, lefty: o.lefty, nohud: !o.hud, 'hud-s': o.size === 's', 'hud-l': o.size === 'l', 'txt-s': o.text === 's', 'txt-l': o.text === 'l' })) c.toggle(k, v);
  const st = document.body.style; for (const [k, v] of [['--ts', o.tsize / 100], ['--tf', o.tfade / 100], ['--tin', o.tin + 'px'], ['--in', o.inset + 'px']]) st.setProperty(k, v); if (!o.fade) c.remove('hudfade'); Hud.remind(); G.audio?.vol?.(); names();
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
  const e = $(`#opts [data-rs="${k}"]`); if (e) e.hidden = !moved(k); for (const b of $$('#opts [data-tab]')) { const n = changes(b.dataset.tab), s = b.querySelector('.n'); if (s) s.textContent = n || ''; else if (n) b.append(Object.assign(el(String(n), 'small'), { className: 'n' })); } $('#o-page').hidden = !!find || !changes(tab);
}
function rebindKey(a, code) {
  const o = Save.o, k = Input.keys(), old = k[a][0], nm = b => ACTS.find(([q]) => q === b)?.[1] ?? b; said = ''; for (const b in k) if (b !== a && k[b].includes(code)) { said = `${keyName(code)} was ${nm(b)}. ${k[b].length > 1 ? `${nm(b)} still has its other key.` : `${nm(b)} is now ${keyName(old)}.`}`; const r = k[b].filter(c => c !== code); o.keys[b] = r.length ? r : [old]; } o.keys[a] = o.addkey ? [...new Set([...k[a], code])].slice(-4) : [code]; if (o.addkey && said.includes('is now')) o.keys[a] = o.keys[a].filter(c => c !== old); Input.remap(); apply(); Save.store();
}
function stopGrab() { if (!grab) return; grab = null; Pad.grab = null; drawOpts(true); }

// ---------- extras ----------
let ext = "What's new"; const sure = {};
/** Two-press buttons for anything that loses progress. */
export const ask = (b, text) => { if (b.dataset.sure) { delete b.dataset.sure; return true; } b.dataset.sure = 1; b.dataset.was ??= b.textContent; b.textContent = text; clearTimeout(sure[b.id]); sure[b.id] = setTimeout(() => { delete b.dataset.sure; b.textContent = b.dataset.was; }, 4000); return false; };
const stat = (n, t) => `<div><b>${n}</b><span>${t}</span></div>`;
let tune = null;
const ago = t => { const d = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / 864e5); return d <= 0 ? 'last played today' : d === 1 ? 'last played yesterday' : d < 14 ? `last played ${d} days ago` : `last played ${new Date(t).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}`; };
const slotName = n => { const d = Save.peek(n); return d?.started && d.name ? d.name : `slot ${n}`; };
/** Name, copy, erase and bring back. */
const tools = title => { const k = Save.kept, s = Save.d.started; return `<h3>Slot ${Save.slot}</h3><label for="x-name"><span>Name</span><input id="x-name" type="text" maxlength="20" placeholder="Slot ${Save.slot}" value="${esc(Save.d.name ?? '')}" ${s ? '' : 'disabled'}></label><div class="two">${[1, 2, 3].filter(n => n !== Save.slot).map(n => `<button id="x-cp${n}" data-copy="${n}" ${s ? '' : 'disabled'}>Copy to slot ${n}</button>`).join('')}<button id="x-del" ${title && s ? '' : 'disabled'}>Erase slot ${Save.slot}</button>${k?.d?.started ? `<button id="x-undo" ${title ? '' : 'disabled'}>Bring back the old slot ${+k.slot}</button>` : ''}</div>`; };
/** Things to do, worked out from the save. */
export function goals(d) {
  const T = GAME.text, clean = Object.values(d.few ?? {}).filter(v => v === 0).length, rows = GAME.order.map((r, w) => { const t = tally(d, r); return [GAME.worlds[w], [[`Finish every level`, t.done, t.levels], [`Win every ${T.prizes.replace(/s$/, '')}`, t.prism, t.prisms], [`A gold ${T.stamp} on every level`, t.gold, t.levels], [`Beat ${L(r.at(-1)).name}`, t.boss, t.bosses]]]; }), all = tally(d);
  return [['The whole game', [['Finish a level without a fall', Math.min(1, clean), 1], ['Finish every level without a fall', clean, all.levels], ['Beat every boss', all.boss, all.bosses], [`Break 1,000 ${T.jars}`, Math.min(1000, d.stat.jars), 1000], [`Collect 5,000 ${T.sparks}`, Math.min(5000, d.stat.sweets), 5000], ['Reach 100%', all.pct, 100]]], ...rows];
}
const EXT = {
  "What's new": () => { let n = 100; const list = o => Object.entries(o).map(([h, a]) => `<h3>${h}</h3><ol start="${n + 1}">${a.map(t => { n++; return `<li>${t}</li>`; }).join('')}</ol>`).join(''); const a = list(MORE); n = 0; return `<p class="lead">${COUNT} improvements so far. The newest hundred come first.</p>${a}<h3 class="big">The first hundred</h3>${list(IMPROVEMENTS)}`; },
  Goals: () => { const g = goals(Save.d), n = g.flatMap(q => q[1]).filter(q => q[1] >= q[2]).length, all = g.flatMap(q => q[1]).length; return `<p class="lead">${n} of ${all} done.</p>${g.map(([h, l]) => `<h3>${h}</h3><ul class="goalist">${l.map(([t, a, b]) => `<li class="${a >= b ? 'on' : ''}"><i aria-hidden="true"></i><span>${t}</span><b>${a >= b ? 'Done' : `${a.toLocaleString('en')} of ${b.toLocaleString('en')}`}</b></li>`).join('')}</ul>`).join('')}`; },
  Statistics: () => { const d = Save.d, t = tally(d), T = GAME.text; return `<div class="pct"><b>${t.pct}%</b><i style="--p:${t.pct}%"></i></div><div class="stats">${stat(`${t.done} of ${t.levels}`, T.shards)}${stat(`${t.prism} of ${t.prisms}`, T.prizes ?? 'prisms')}${stat(`${t.gold} of ${t.levels}`, `gold ${T.stamp}s`)}${stat(`${t.boss} of ${t.bosses}`, 'bosses beaten')}${stat(long(d.stat.time), 'spent playing')}${stat(d.stat.falls, 'falls')}${stat(d.stat.jumps, 'jumps')}${stat(d.stat.foes, 'enemies seen off')}${stat(d.stat.jars, `${T.jars} broken`)}${stat(d.stat.sweets, `${T.sparks ?? 'sparks'} collected`)}</div>`; },
  Story: () => { const s = G.scenesSeen(), l = G.log?.length ? `<h3>The last scene, as text</h3><dl class="script">${G.log.map(([w, t]) => `<dt>${esc(GAME.names[w] ?? '')}</dt><dd>${esc(t)}</dd>`).join('')}</dl>` : ''; return (s.length ? `<p class="lead">Watch any scene you have already reached.</p><div class="list">${s.map(([k, n]) => `<button data-scene="${k}">${n}</button>`).join('')}</div>` : '<p class="lead">Scenes appear here once you have seen them.</p>') + l; },
  Music: () => `<p class="lead">Every tune in the game.</p><div class="list">${Object.keys(GAME.songs).map(k => `<button data-song="${k}" aria-pressed="${tune === k}">${GAME.text.songs?.[k] ?? up(k)}</button>`).join('')}</div><p class="note">A tune plays until you leave this page.</p>`,
  Saves: () => { const title = G.atTitle; return `<p class="lead">${title ? 'Three separate adventures. Settings are shared.' : 'Go to the title screen to change slot.'}</p><div class="slots">${[1, 2, 3].map(n => { const d = Save.peek(n), t = d?.started && tally(d); return `<button data-slot="${n}" ${title ? '' : 'disabled'} aria-pressed="${n === Save.slot}"><b>${t && d.name ? esc(d.name) : `Slot ${n}`}</b><span>${t ? `${t.pct}% complete, ${long(d.stat.time)}${d.when ? `, ${ago(d.when)}` : ''}` : 'Empty'}</span></button>`; }).join('')}</div>
    ${tools(title)}<h3>Back up slot ${Save.slot}</h3><div class="two"><button id="x-out" ${Save.d.started ? '' : 'disabled'}>Save to a file</button><button id="x-in" ${title ? '' : 'disabled'}>Load from a file</button></div><input id="x-file" type="file" accept=".json,application/json" hidden><p class="note">If your browser blocks files here, copy this text instead. To load, paste a copied save over it.</p><textarea id="x-text" rows="3" spellcheck="false" aria-label="Save as text">${Save.d.started ? Save.out().replace(/&/g, '&amp;').replace(/</g, '&lt;') : ''}</textarea><button id="x-paste" ${title ? '' : 'disabled'}>Load the text above</button><p class="note" id="x-msg" role="status"></p>`; },
};
const home = () => G.atTitle || G.level?.id === 'hub' ? 'hub' : G.level?.boss ? 'boss' : G.level?.th.music;
function endTune() { tune = null; G.audio.duck = G.atTitle ? 1 : { quiet: .35, same: 1, off: 0 }[Save.o.pmusic]; G.audio.vol(); G.audio.play(home()); }
function drawExt(focus) { $('#ext .tabs').innerHTML = tabHTML(Object.keys(EXT), ext); if (tune && ext !== 'Music') endTune(); const b = $('#ext .body'); b.innerHTML = EXT[ext](); b.scrollTop = 0; if (focus) $(`#ext [aria-selected=true]`)?.focus({ preventScroll: true }); }
export const openExt = t => { if (t) ext = t; $('#ext').hidden = false; drawExt(true); };
export const openOpts = () => { $('#opts').hidden = false; find = said = ''; $('#o-find').value = ''; drawOpts(); $('#opts [aria-selected=true]').focus({ preventScroll: true }); };
const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
const slug = () => document.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function bring(text, b) { const m = $('#x-msg'); if (Save.d.started && !ask(b, `Replace slot ${Save.slot}?`)) { bring.text = text; return; } if (Save.in(text)) { Input.remap(); Pad.prompts(); G.gfx.setQuality(Save.o.q); apply(); G.slotChanged(); drawExt(); $('#x-msg').textContent = 'Loaded. Close this and press Continue.'; } else m.textContent = 'That is not a save from this game.'; }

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
  acc: 0, n: 0, last: 0,
  /** Something changed: bring the counters back if they had faded. */
  wake() { this.last = performance.now(); document.body.classList.remove('hudfade'); },
  /** The strip that says which button does what. */
  remind() { const e = $('#h-keys'); if (!e) return; e.hidden = !Save.o.remind; if (!e.hidden) e.innerHTML = [['jump', 'Jump'], ['spin', 'Twirl'], ['duck', 'Slide'], ['pause', 'Pause']].map(([a, t]) => `<span><kbd>${Pad.on ? Pad.label(a) : a === 'pause' ? 'Esc' : keyName(Input.keys()[a][0])}</kbd>${t}</span>`).join(''); },
  hud() {
    const L = G.level, d = Save.d, o = Save.o; if (!L) return; this.wake(); $('#h-lv').textContent = o.lives ? '∞' : d.lives; $('#h-to').textContent = o.lives ? '' : `${100 - d.sparks} to a life`; const w = G.player?.wick ?? 0; $('#h-sh').innerHTML = '<i></i>'.repeat(w); $('#h-sh').ariaLabel = one(w, 'shields');
    $('#h-jar').classList.toggle('all', L.total > 0 && L.jars >= L.total); $('#h-ring').classList.toggle('all', !!L.rings && L.got >= L.rings); const play = L.id !== 'hub' && !L.boss; $('#h-time').hidden = !o.timer || L.id === 'hub'; $('#h-bar').hidden = !o.bar || !play;
    if (play && L.cps && L.barFor !== L) { L.barFor = L; const len = L.b?.length || 1; $('#h-bar').innerHTML = `<u></u>${L.cps.map(c => `<s style="left:${c.s / len * 100}%"></s>`).join('')}<em hidden></em><i></i>`; } this.was = w;
  },
  tick(ms) {
    const o = Save.o, L = G.level, p = G.player; if (!p || !L) return; if (p.wick !== this.was) this.hud(); if (o.fps) { this.acc += ms; this.n++; if (this.acc > 500) { const [w, h] = G.gfx.res; $('#fps').textContent = `${Math.round(1000 * this.n / this.acc)} fps, ${w}×${h}`; this.acc = this.n = 0; } } $('#fps').hidden = !o.fps; if (o.fade && !document.body.classList.contains('hudfade') && performance.now() - this.last > 4000) document.body.classList.add('hudfade');
    if (o.timer) { $('#h-time b').textContent = fmt(L.time); const par = GAME.levels[L.id]?.par, m = !par ? 0 : L.time <= par * .72 ? 3 : L.time <= par ? 2 : L.time <= par * 1.6 ? 1 : 0; if (m !== L.med) { L.med = m; $('#h-med').innerHTML = m ? GAME.icons.stamp(['', '#b8733c', '#8f9bb8', '#e8a21c'][m]) : ''; $('#h-med').title = m ? `On course for ${['', 'bronze', 'silver', 'gold'][m]}` : ''; } }
    const pace = $('#h-bar em'); if (pace) { pace.hidden = !o.pace; if (o.pace) pace.style.left = Math.min(100, L.time / (GAME.levels[L.id].par * .72) * 100) + '%'; }
    if (o.bar && L.cps && !L.boss && L.id !== 'hub') { const k = clamp(p.s / (L.b?.length || 1)); if (Math.abs(k - (L.k ?? -1)) > .002) { L.k = k; const b = $('#h-bar'); b.style.setProperty('--k', k * 100 + '%'); [...b.querySelectorAll('s')].forEach((s, i) => s.classList.toggle('on', !!L.cps[i].on)); } }
  },
};

// ---------- finding your way ----------
export const Guide = {
  /** Once a frame in play. dt has any slow motion taken off. */
  frame(dt) {
    const g = G.level, p = G.player, o = Save.o, play = G.mode === 'play'; if (!g || !p) return; const hub = g.id === 'hub';
    this.arrow(hub && play); if (hub || !play) { if (g.gm) g.gm.visible = false; if (g.bm) g.bm.count = 0; if (!play) G.pointAt = null; if (!play || hub) return; }
    // your best run, kept ten times a second
    if (g.rec && g.rec.length < 24000) while (g.rec.length / 3 <= g.time * 10) g.rec.push(...[p.pos.x, p.pos.y, p.pos.z].map(v => Math.round(v * 100) / 100));
    if (g.run) {
      if (!g.gm) { g.gm = new THREE.Mesh(new THREE.SphereGeometry(.26, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 2.2, 2.6), transparent: true, opacity: .8, depthWrite: false })); G.scene.add(g.gm); }
      const t = g.time * 10, i = Math.floor(t) * 3, k = t % 1, r = g.run, on = i + 5 < r.length; g.gm.visible = on; if (on) { const at = j => r[i + j] + (r[i + 3 + j] - r[i + j]) * k; g.gm.position.set(at(0), at(1) + .8, at(2)); if (Math.random() < dt * 30) G.fx.emit({ p: g.gm.position, n: 1, sp: .3, c: 0xbfeaff, b: 2, life: .7, size: .3, end: .05, keep: 1 }); }
    }
    if (g.boss) return; const left = g.total > g.jars; g.shard ??= G.ents.find(e => e instanceof Shard);
    if (left && !g.warned && g.shard && g.shard.p.distanceTo(p.pos) < 9) { g.warned = true; G.ui.toast(`${one(g.total - g.jars, GAME.text.jars)} left behind`, 'You can still turn back'); }
    if (o.beacon || o.point) { this.list = left ? G.ents.filter(e => e instanceof Jar && e.counts && !e.gone) : []; } if (o.beacon) this.beacons(); else if (g.bm) g.bm.count = 0;
    if (o.point) { let best = null, d = 16; for (const e of this.list) { const q = e.p.distanceTo(p.pos); if (q < d) { d = q; best = e; } } const w = p.w.g.position; G.pointAt = best ? Math.atan2(best.p.x - w.x, best.p.z - w.z) : null; if (best && (this.pt = (this.pt ?? 0) - dt) < 0) { this.pt = .22; const a = V().copy(w).lerp(V(best.p.x, best.p.y + 1.1, best.p.z), .25 + Math.random() * .75); G.fx.emit({ p: a, n: 1, sp: .15, c: 0xfff0b0, b: 2.5, life: .6, size: .28, end: .05, kind: 1, keep: 1 }); } } else G.pointAt = null;
  },
  beacons() {
    const g = G.level, p = G.player.pos; if (!g.bm) { g.bm = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.2).scale(1, 1.5, 1), new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: .92, depthTest: false, depthWrite: false }), 64); g.bm.frustumCulled = false; g.bm.renderOrder = 5; G.scene.add(g.bm); } let n = 0;
    for (const e of this.list) { if (n >= 64 || e.p.distanceTo(p) > 48) continue; M4.makeRotationY(G.time * 2); M4.setPosition(e.p.x, e.p.y + 1.55 + Math.sin(G.time * 3 + e.p.x) * .12, e.p.z); g.bm.setMatrixAt(n++, M4); } g.bm.count = n; g.bm.instanceMatrix.needsUpdate = true;
  },
  /** In a hub, an arrow at the edge of the screen when the next door is out of sight. */
  arrow(on) {
    const e = $('#h-next'), t = G.trail?.d; if (!on || !t || !Save.o.arrow) { if (!e.hidden) e.hidden = true; return; } const p = G.player.pos; let [x, y, front] = G.gfx.project(V(t.p.x, t.p.y + 1.6, t.p.z)); const w = innerWidth, h = innerHeight, m = 70, side = Math.max(m, e.offsetWidth / 2 + 12); if (front && x > m && x < w - m && y > m && y < h - m) { e.hidden = true; return; }
    if (!front) { x = w - x; y = h + 200; } const a = Math.atan2(y - h / 2, x - w / 2), c = Math.cos(a), s = Math.sin(a), k = Math.min((w / 2 - side) / Math.max(.001, Math.abs(c)), (h / 2 - m - 20) / Math.max(.001, Math.abs(s))); e.lastChild.textContent = `${GAME.levels[t.id]?.name ?? ''} ${Math.round(Math.hypot(t.p.x - p.x, t.p.z - p.z))} m`; e.hidden = false; const ty = h / 2 + s * k; e.style.transform = `translate(-50%,-50%) translate(${w / 2 + c * k}px,${document.body.classList.contains('touch') ? Math.min(ty, h * .4) : ty}px)`; e.firstChild.style.transform = `rotate(${a}rad)`;
  },
  /** The small print on the pause screen: the time, how long you have played, the last few messages. */
  pauseNotes() { Hud.wake(); $('#p-log').innerHTML = `<p>It is ${new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}. You have played ${long(G.sitting ?? 0)} since you opened the game.</p>${G.ui.log.length ? `<ul>${G.ui.log.map(([a, b]) => `<li><b>${esc(a)}</b>${b ? ` ${esc(b)}` : ''}</li>`).join('')}</ul>` : ''}`; },
  async copy(text, b) { let ok = false; try { await navigator.clipboard.writeText(text); ok = true; } catch { const t = el('', 'textarea'); t.value = text; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch { /* blocked */ } t.remove(); b.focus(); } b.textContent = ok ? 'Copied' : 'Copying is blocked here'; },
};

// ---------- build it all ----------
export function build() {
  if (!GAME.ui) { const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('./menus.css', import.meta.url).href; document.head.append(css); } // a game with its own menus brings its own styles
  const top = t => GAME.ui ? '' : `<small>${t}</small>`;
  const O = $('#opts'), T = O.querySelector('h2').textContent; O.innerHTML = `<article class="set">${top('Settings')}<h2>${T}</h2><input id="o-find" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false"><div class="tabs" role="tablist"></div><div class="body"></div><nav class="two"><button id="o-x" class="go">Done</button><button id="o-page" hidden>Reset this page</button><button id="o-reset">Reset everything</button></nav><p class="hint"><kbd data-g="ok"></kbd>Select<kbd data-g="back"></kbd>Back</p></article>`;
  O.after(Object.assign(el(`<article class="set">${top('Extras')}<h2>${GAME.ui ? 'Extras' : 'Odds and ends'}</h2><div class="tabs" role="tablist"></div><div class="body"></div><nav><button id="e-x" class="go">Done</button></nav><p class="hint"><kbd data-g="ok"></kbd>Select<kbd data-g="back"></kbd>Back</p></article>`), { id: 'ext', className: 'sheet', hidden: true }));
  // pause
  const nav = $('#pause nav'), b = (id, t) => { const e = el(t, 'button'); e.id = id; return e; }; const box = (...q) => { const d = el(''); d.append(...q); return d; }, G4 = [[$('#p-go')], [b('p-nx', 'Play the next level'), b('p-cp', 'Last checkpoint'), b('p-bk', 'One checkpoint back'), b('p-here', 'Save my place here'), $('#p-re'), b('p-skip', 'Skip this level')], [$('#p-map'), $('#p-hub'), b('p-ti', 'Title screen')], [b('p-tip', 'Hint'), b('p-shot', 'Photo mode'), b('fs', 'Fullscreen')], [$('#p-ctl'), $('#p-opt'), $('#p-exit')]]; nav.className = 'two pz'; nav.replaceChildren(...G4.map(g => box(...g))); nav.before(Object.assign(el(''), { id: 'p-info' })); nav.after(Object.assign(el(''), { id: 'p-log' }));
  $('#res nav').prepend(b('r-nx', 'Next level')); $('#r-nx').className = 'go'; $('#res nav').append(b('r-cp', 'Copy result')); $('#res p').after(Object.assign(el(''), { id: 'r-more' })); $('#title nav').insertBefore(b('t-ext', 'Extras'), $('#t-exit')); const mt = Object.assign(el(''), { id: 'm-top' }), mh = $('#map header h2'); if (mh) mh.after(mt); else $('#map .grid').before(mt);
  if (!$('#ctl tbody').textContent.includes('checkpoint')) $('#ctl tbody').append(el('<td>Back to the checkpoint</td><td>From pause</td><td></td>', 'tr'));
  // counters
  $('#h-spark').append(Object.assign(el('', 'small'), { id: 'h-to' })); $('#h-life').after(Object.assign(el('', 'span'), { id: 'h-sh', className: 'pips' })); $('#hud .r').prepend(Object.assign(el('<i id="h-med"></i><b>0:00.0</b>', 'span'), { id: 'h-time', className: 'chip' })); $('#hud').append(Object.assign(el(''), { id: 'h-bar' }), Object.assign(el(''), { id: 'h-keys', hidden: true }));
  document.body.append(Object.assign(el('<i></i><span></span>'), { id: 'h-next', hidden: true }), Object.assign(el(''), { id: 'cap', ariaHidden: 'true' }), Object.assign(el(''), { id: 'fps', hidden: true }), Object.assign(el(''), { id: 'count', hidden: true, ariaLive: 'assertive' }), Object.assign(el(''), { id: 'hold', hidden: true, innerHTML: '<i></i><span>Back to the checkpoint</span>' }), Object.assign(el('<p>Drag to look, wheel to zoom. Move with the usual keys, jump to rise, slide to sink.</p><button id="shot-s">Save picture</button><button id="shot-x" class="go">Done</button>'), { id: 'shot', hidden: true }));

  const ui = () => { G.audio.start(); G.audio.fx('ui'); };
  O.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; ui(); const d = t.dataset; if (d.rs) { e.preventDefault(); const k = d.rs; changed(k, defaults()[k]); drawOpts(true); ($(`#opts [data-o="${k}"][aria-checked=true]`) ?? $(`#opts [data-o="${k}"]`))?.focus({ preventScroll: true }); } else if (t.id === 'o-page') { if (!ask(t, 'Press again to confirm')) return; t.textContent = t.dataset.was; const D = defaults(); for (const k of pageKeys(tab)) Save.o[k] = D[k]; Input.remap(); Pad.prompts(); if (tab === 'Picture') G.gfx.setQuality('auto'); apply(); Save.store(); drawOpts(); G.ui.hud(); $('#o-x').focus(); } else if (d.tab) { stopGrab(); tab = d.tab; find = said = ''; $('#o-find').value = ''; drawOpts(); $(`#opts [data-tab=${tab}]`).focus({ preventScroll: true }); } else if (d.v !== undefined) { const v = d.o === 'limit' ? +d.v : d.v; changed(d.o, v); drawOpts(true); } else if (d.key) { stopGrab(); grab = d.key; const q = $(`[data-key=${d.key}]`); q.textContent = 'Press a key'; q.classList.add('ask'); } else if (d.btn) { stopGrab(); const q = $(`[data-btn=${d.btn}]`); if (!Pad.gp) { q.textContent = 'Connect one first'; setTimeout(() => drawOpts(true), 1200); return; } grab = '#'; q.textContent = 'Press a button'; q.classList.add('ask'); Pad.quiet = false; setTimeout(() => { if (grab === '#') Pad.grab = i => { grab = null; if (i !== 9) Pad.rebind(d.btn, i); drawOpts(true); }; }, 250); } else if (t.id === 'o-bind') { Object.assign(Save.o, { keys: {}, pad: {}, layout: 'standard' }); Input.remap(); Pad.prompts(); apply(); Save.store(); drawOpts(true); } else if (t.id === 'o-reset') { if (!ask(t, 'Press again to confirm')) return; t.textContent = t.dataset.was; const saw = Save.o.saw; Save.d.opt = { ...defaults(), saw }; Input.remap(); Pad.prompts(); G.gfx.setQuality('auto'); apply(); Save.store(); drawOpts(); G.ui.hud(); } });
  O.addEventListener('input', e => { const t = e.target, k = t.dataset.o; if (t.id === 'o-find') { find = t.value; drawOpts(); return; } if (!k || t.type !== 'range') return; t.parentNode.querySelector('output').textContent = t.value + '%'; t.style.setProperty('--v', (t.value - t.min) / (t.max - t.min) * 100 + '%'); changed(k, t.value / t.dataset.u); });
  O.addEventListener('change', e => { const t = e.target, k = t.dataset.o; if (!k || t.type === 'range') return; ui(); changed(k, t.type === 'checkbox' ? t.checked : k === 'limit' ? +t.value : t.value); });
  $('#o-x').addEventListener('click', () => { stopGrab(); O.hidden = true; });
  const X = $('#ext'); X.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; ui(); const d = t.dataset; if (d.tab) { ext = d.tab; drawExt(true); } else if (d.song) { tune = d.song; G.audio.duck = 1; G.audio.vol(); G.audio.play(tune); drawExt(); $(`[data-song="${tune}"]`).focus(); } else if (d.copy) { const n = +d.copy, full = Save.peek(n)?.started; if (full && !ask(t, `Replace ${slotName(n)}?`)) return; Save.copy(n); drawExt(); $('#x-msg').textContent = `Copied to slot ${n}.`; $('#x-name').focus(); } else if (t.id === 'x-del') { if (!ask(t, 'Erase it for good?')) return; Save.erase(); G.slotChanged(); drawExt(true); $('#x-msg').textContent = 'Erased. You can still bring it back until you replace another save.'; } else if (t.id === 'x-undo') { const n = Save.undo(); G.slotChanged(); drawExt(true); $('#x-msg').textContent = n ? `Slot ${n} is back as it was.` : 'There was nothing to bring back.'; } else if (d.scene) { X.hidden = true; G.replay(d.scene); } else if (d.slot) { if (+d.slot !== Save.slot) { Save.store(); Save.load(+d.slot); G.slotChanged(); } drawExt(); $(`[data-slot="${d.slot}"]`).focus(); } else if (t.id === 'x-out') { download(new Blob([Save.out()], { type: 'application/json' }), `${slug()}-slot-${Save.slot}.json`); $('#x-msg').textContent = 'Saved to your downloads.'; } else if (t.id === 'x-in') { if (t.dataset.sure) bring(bring.text, t); else $('#x-file').click(); } else if (t.id === 'x-paste') bring($('#x-text').value, t); });
  X.addEventListener('input', e => { if (e.target.id !== 'x-name') return; Save.d.name = e.target.value.trim(); Save.store(); $(`[data-slot="${Save.slot}"] b`).textContent = Save.d.name || `Slot ${Save.slot}`; }); X.addEventListener('change', async e => { if (e.target.id !== 'x-file' || !e.target.files[0]) return; const f = e.target.files[0]; if (f.size > 1e6) { $('#x-msg').textContent = 'That is not a save from this game.'; return; } bring(await f.text(), $('#x-in')); });
  $('#e-x').addEventListener('click', () => { X.hidden = true; if (tune) endTune(); });
  // Clicking beside a menu closes it, where it can be closed.
  document.addEventListener('click', e => { if (!e.target.classList?.contains('sheet')) return; const l = LAYERS.find(([s]) => $(s)?.hidden === false); if (l && l[1] && $(l[0]) === e.target) $(l[1]).click(); });
  $('#shot-x').addEventListener('click', () => Photo.close()); $('#shot-s').addEventListener('click', () => { shot.save = true; });

  // photo camera and mouse play
  const c = $('#c'); let drag = null; c.addEventListener('pointerdown', e => { if (shot.on) { drag = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); return; } if (Save.o.mouse && G.mode === 'play' && e.pointerType === 'mouse') { const a = e.button === 0 ? 'spin' : e.button === 2 ? 'duck' : null; if (a) Input.press(a); } });
  c.addEventListener('pointermove', e => { if (!drag) return; shot.y += (e.clientX - drag[0]) * .004; shot.x = clamp(shot.x + (e.clientY - drag[1]) * .004, -1.4, 1.4); drag = [e.clientX, e.clientY]; }); addEventListener('pointerup', e => { drag = null; if (Save.o.mouse && e.pointerType === 'mouse') Input.release(e.button === 2 ? 'duck' : 'spin'); }); c.addEventListener('wheel', e => { if (shot.on) shot.f = clamp(shot.f + Math.sign(e.deltaY) * 3, 18, 90); else if (G.mode === 'play' && Save.o.wheel) changed('dist', clamp(Save.o.dist + Math.sign(e.deltaY) * 5, ...RANGE.dist)); }, { passive: true }); c.addEventListener('contextmenu', e => { if (Save.o.mouse || shot.on) e.preventDefault(); });

  // keyboard: capturing a new key, moving through menus, single-key switches
  const DIR = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' };
  addEventListener('keydown', e => {
    const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
    if (grab) { stop(); if (e.repeat) return; const a = grab; if (a === '#' || e.code === 'Escape') return stopGrab(); grab = null; rebindKey(a, e.code); drawOpts(true); return; }
    const layer = LAYERS.find(([s]) => $(s)?.hidden === false), txt = typing(e.target);
    if (layer) {
      if (e.code === 'Escape') { Pad.use(false); stop(); if (layer[1] && !e.repeat) $(layer[1]).click(); }
      else if (e.code === 'Backspace' && !txt && layer[1]) { stop(); if (!e.repeat) $(layer[1]).click(); }
      else if ((e.code === 'PageDown' || e.code === 'PageUp') && layer[0] === '#map') { stop(); const S = $$('#map section').filter(s => s.querySelector('[data-id]:not([disabled])')), i = S.findIndex(s => s.contains(document.activeElement)), q = S[clamp(i + (e.code === 'PageDown' ? 1 : -1), 0, S.length - 1)]?.querySelector('[data-id]:not([disabled])'); q?.focus({ preventScroll: true }); q?.closest('section').scrollIntoView({ block: 'start' }); }
      else if ((e.code === 'Home' || e.code === 'End') && !txt) { stop(); const l = Pad.items($(layer[0])), q = l.at(e.code === 'Home' ? 0 : -1); q?.focus({ preventScroll: true }); q?.scrollIntoView({ block: 'nearest' }); }
      else if (DIR[e.code] && !(txt && (e.target.tagName === 'TEXTAREA' || DIR[e.code] === 'l' || DIR[e.code] === 'r'))) { Pad.use(false); stop(); const items = Pad.items($(layer[0])), f = items.includes(document.activeElement) ? document.activeElement : null, go = q => { q.focus({ preventScroll: true }); q.scrollIntoView({ block: 'nearest' }); }; if (f) Pad.move(f, DIR[e.code], items, go); else if (items[0]) go($(layer[0]).querySelector('.go:not(:disabled):not([hidden])') ?? items[0]); }
      else if (layer[0] === '#map' && Input.codes[e.code] === 'map' && !e.repeat) { stop(); $('#m-x').click(); }
      if (layer[0] !== '#title') return;
    }
    if (e.repeat || txt || e.ctrlKey || e.metaKey || e.altKey || Input.codes[e.code] || G.mode === 'load') return;
    if (e.code === 'KeyH' && G.mode === 'play') { changed('hud', !Save.o.hud); G.ui.toast(Save.o.hud ? 'Counters on' : 'Counters hidden', 'H switches them'); }
    else if (e.code === 'KeyN') { changed('mute', !Save.o.mute); G.ui.toast(Save.o.mute ? 'Muted' : 'Sound on', 'N switches it'); }
    else if (e.code === 'KeyG') full();
    else if (['Equal', 'NumpadAdd', 'Minus', 'NumpadSubtract'].includes(e.code)) { const v = clamp(Math.round((Save.o.master + (/Equal|Add/.test(e.code) ? .1 : -.1)) * 10) / 10); changed('master', v); G.audio.start(); G.audio.fx('ui'); G.ui.toast(`Volume ${Math.round(v * 100)}%`, ''); }
  }, true);
  const o = Save.o; if (o.v !== 2) { if (PRESET[o.diff]) Object.assign(o, PRESET[o.diff]); o.v = 2; }
  apply();
}
export const full = () => { const d = document; try { const r = d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen(); r?.catch?.(blocked); } catch { blocked(); } };
const blocked = () => G.ui.toast('Fullscreen is blocked here', 'Open the page in its own tab');

