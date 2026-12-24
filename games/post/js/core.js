'use strict';
/* Shared helpers, input, dialogue boxes and saving. */
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const pick = (a, r = Math.random) => a[Math.floor(r() * a.length)];
const TAU = Math.PI * 2;
const show = (e, on = true) => { (typeof e === 'string' ? $(e) : e).classList.toggle('hide', !on); };
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(x, z, s = 0) { let h = Math.imul(x * 374761 + z * 668265 + s * 9277 | 0, 1274126177); h = Math.imul(h ^ h >>> 13, 1103515245); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function noise(x, z, s = 0) { const a = Math.floor(x), b = Math.floor(z), u = x - a, v = z - b, f = u * u * (3 - 2 * u), g = v * v * (3 - 2 * v); return lerp(lerp(hash(a, b, s), hash(a + 1, b, s), f), lerp(hash(a, b + 1, s), hash(a + 1, b + 1, s), f), g); }

/* An automatic player used for testing; absent in normal play. */
const Bot = window.__bot || null;
const wait = ms => new Promise(r => setTimeout(r, Bot || Demo.quit ? 0 : ms));
const Tw = [];
function tween(ms, fn, ease = t => t * t * (3 - 2 * t)) {
  if (Bot || Demo.quit) { fn(1); return Promise.resolve(); }
  return new Promise(res => Tw.push({ t: 0, ms, fn, ease, res }));
}
function stepTweens(dt) {
  for (let i = Tw.length - 1; i >= 0; i--) { const w = Tw[i]; w.t += dt * 1000; const k = clamp(w.t / w.ms, 0, 1); w.fn(w.ease(k)); if (k >= 1) { Tw.splice(i, 1); w.res(); } }
}

/* ---------- saving ---------- */
const KEY = 'post-game-1', SETKEY = 'post-game-set';
/* saves from before the game had its new name come along */
try { for (const [a, b] of [['seventh-chime-1', KEY], ['seventh-chime-set', SETKEY]]) { const v = localStorage.getItem(a); if (v && !localStorage.getItem(b)) localStorage.setItem(b, v); } } catch (e) { }
const Opt = { music: 1, sfx: 1, timing: 1, text: 1, zoom: 1, pic: 1, bright: 1, wx: 2 };
{ const O0 = { ...Opt }; try { Object.assign(Opt, JSON.parse(localStorage.getItem(SETKEY) || '{}')); } catch (e) { } for (const k in O0) if (!(k === 'zoom' ? [.8, 1, 1.2] : [0, 1, 2]).includes(Opt[k])) Opt[k] = O0[k]; } // a damaged setting falls back to its usual value
const saveOpt = () => { try { localStorage.setItem(SETKEY, JSON.stringify(Opt)); } catch (e) { } };
let D = null;   // the running save
function readSave() { try { return mend(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return null; } }
/* a save with something missing or out of range is put right where it can be, and otherwise counts as no save at all */
function mend(d) {
  if (!d || typeof d !== 'object' || !d.heroes || !d.heroes.posy || !Array.isArray(d.have)) return null; const n0 = newGame(); for (const k in n0) if (d[k] == null) d[k] = n0[k];
  d.have = [...new Set(d.have)].filter(id => HEROES[id]); if (!d.have.includes('posy')) d.have.unshift('posy'); for (const id of d.have) { const h = d.heroes[id] = { ...hero(d.heroes.posy.l || 1), ...d.heroes[id] }; h.l = clamp(Math.round(h.l) || 1, 1, 25); h.w = clamp(h.w | 0, 0, 7); h.a = clamp(h.a | 0, 0, 7); if (!(h.hp >= 0)) h.hp = 999; if (h.ch && !CHARM[h.ch]) h.ch = null; }
  d.team = (Array.isArray(d.team) ? [...new Set(d.team)] : []).filter(id => d.have.includes(id)); d.team = ['posy', ...d.team.filter(id => id !== 'posy')].slice(0, 3); d.max = clamp(d.max | 0, 1, 38); d.cur = clamp(d.cur | 0, 1, 38); if (d.at && !LEVELS[d.at.lv]) d.at = null; for (const k in d.inv) if (!ITEM[k] || !(d.inv[k] > 0)) delete d.inv[k]; if (!(d.coins >= 0)) d.coins = 0; if (!(d.bp >= 0)) d.bp = 14; return d;
}
function writeSave() { if (!D) return; try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { if (!writeSave.told) { writeSave.told = 1; toast('This browser will not keep saved games. Leave the page open to go on playing.', 6000); } } }
writeSave.told = 0;

/* ---------- input ---------- */
const In = { x: 0, y: 0, down: {}, queue: {}, kx: 0, ky: 0, sx: 0, sy: 0, gx: 0, gy: 0, stack: [], last: 'keys' };
In.push = fn => { In.stack.push(fn); return () => { const i = In.stack.lastIndexOf(fn); if (i >= 0) In.stack.splice(i, 1); }; };
In.press = a => {
  Snd.wake();
  if (!In.down[a]) In.down[a] = performance.now();
  const h = In.stack[In.stack.length - 1];
  if (h) h(a); else In.queue[a] = performance.now();
};
In.release = a => { In.down[a] = 0; if (In.onUp) In.onUp(a); };
In.take = a => { const t = In.queue[a]; if (t && performance.now() - t < 160) { In.queue[a] = 0; return true; } return false; };
{
  const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'a', KeyZ: 'a', KeyJ: 'a', KeyE: 'b', KeyX: 'b', KeyK: 'b', Enter: 'b', Escape: 'pause', KeyP: 'pause', KeyM: 'menu', Tab: 'menu' };
  const held = {};
  const axes = () => { In.kx = (held.right ? 1 : 0) - (held.left ? 1 : 0); In.ky = (held.up ? 1 : 0) - (held.down ? 1 : 0); };
  addEventListener('keydown', e => { let a = map[e.code]; if (!a || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); touchMode(false); padMode(false); if (e.repeat) { if (In.stack.length && /left|right|up|down/.test(a)) In.press(a); return; } if (e.code === 'Enter' && In.stack.length) a = 'a'; held[a] = 1; axes(); In.press(a); });
  addEventListener('keyup', e => { let a = map[e.code]; if (!a) return; if (held[a] || held.a) e.preventDefault(); if (e.code === 'Enter') { held.a = 0; In.release('a'); } held[a] = 0; axes(); In.release(a); });
  addEventListener('blur', () => { for (const k in held) { held[k] = 0; In.release(k); } axes(); });
  const stick = $('#stick'), knob = stick.firstElementChild; let sid = null;
  const mv = e => { const r = stick.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2), l = Math.hypot(dx, dy) || 1, k = Math.min(1, l) / l; In.sx = dx * k; In.sy = -dy * k; knob.style.transform = `translate(${In.sx * 38}px,${-In.sy * 38}px)`; };
  stick.addEventListener('pointerdown', e => { sid = e.pointerId; stick.setPointerCapture(sid); mv(e); Snd.wake(); });
  stick.addEventListener('pointermove', e => { if (e.pointerId === sid) mv(e); });
  const end = e => { if (e.pointerId === sid) { sid = null; In.sx = In.sy = 0; knob.style.transform = ''; } };
  stick.addEventListener('pointerup', end); stick.addEventListener('pointercancel', end);
  for (const [id, a] of [['#bA', 'a'], ['#bB', 'b']]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); In.press(a); }); for (const v of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(v, () => In.release(a)); b.tabIndex = -1; }
  // Tapping the picture confirms, advances text and times hits.
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') touchMode(true); if (e.button > 0) return; if (e.target.closest('button,#stick,.body,#cmd,input')) return; const h = In.stack[In.stack.length - 1]; if (h && !h.list) In.press('a'); });
  for (const v of ['pointerup', 'pointercancel']) addEventListener(v, () => { if (In.stack.length || In.onUp) In.release('a'); });
  In.letGo = () => { sid = null; In.sx = In.sy = 0; knob.style.transform = ''; };
  $('#menuBtn').addEventListener('click', () => In.press('menu'));
  addEventListener('contextmenu', e => e.preventDefault());
}
let isTouch = matchMedia('(pointer:coarse)').matches;
document.body.classList.toggle('touch', isTouch);
function touchMode(v) { if (v !== isTouch) { isTouch = v; document.body.classList.toggle('touch', v); if (window.refreshTouch) refreshTouch(); } }
/* whether the last button pressed was on a controller, so that prompts name the right one */
function padMode(v) { if (In.pad === v) return; In.pad = v; document.body.classList.toggle('pad', v); }
const padPrev = {}, padHeld = {};
function pollPad() {
  const g = navigator.getGamepads ? [...navigator.getGamepads()].find(p => p && p.connected) : null;
  In.gx = In.gy = 0;
  if (g) {
    const dz = v => Math.abs(v || 0) > .3 ? v : 0, b = i => g.buttons[i] && g.buttons[i].pressed;
    In.gx = dz(g.axes[0]) + (b(15) ? 1 : 0) - (b(14) ? 1 : 0); In.gy = -dz(g.axes[1]) + (b(12) ? 1 : 0) - (b(13) ? 1 : 0);
    const now = { a: b(0), b: b(1) || b(2), menu: b(3) || b(8), pause: b(9), left: In.gx < -.6, right: In.gx > .6, up: In.gy > .6, down: In.gy < -.6 };
    const t = performance.now(); for (const k in now) { if (now[k] && !padPrev[k]) { touchMode(false); padMode(true); padHeld[k] = t + 420; In.press(k); } else if (now[k] && In.stack.length && t > padHeld[k] && /left|right|up|down/.test(k)) { padHeld[k] = t + 120; In.press(k); } else if (!now[k] && padPrev[k]) In.release(k); padPrev[k] = now[k]; }
  } else for (const k in padPrev) if (padPrev[k]) { padPrev[k] = false; In.release(k); } // unplugged with a button down
  In.x = clamp(In.kx + In.sx + In.gx, -1, 1); In.y = clamp(In.ky + In.sy + In.gy, -1, 1);
}
const keyName = a => isTouch ? (a === 'a' ? 'Jump' : 'Do') : In.pad ? (a === 'a' ? 'A' : 'B') : (a === 'a' ? 'Space' : 'E');

/* ---------- lists the player can click or steer ---------- */
function steer(btns, { cols = 1, start = 0, onB, onMove } = {}) {
  let i = clamp(start, 0, btns.length - 1);
  const mark = () => { btns.forEach((b, k) => b.classList.toggle('on', k === i)); const b = btns[i]; if (b && b.scrollIntoView && b.isConnected) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (onMove) onMove(i); };
  mark();
  btns.forEach((b, k) => b.addEventListener('pointermove', e => { if (i !== k && e.pointerType === 'mouse' && (e.movementX || e.movementY)) { i = k; mark(); } }));
  const h = a => {
    const n = btns.length; if (!n) { if ((a === 'a' || a === 'b' || a === 'menu') && onB) onB(); return; }
    if (a === 'up') i = (i - cols + n) % n; else if (a === 'down') i = (i + cols) % n;
    else if (a === 'left') { if (cols > 1) i = (i - 1 + n) % n; } else if (a === 'right') { if (cols > 1) i = (i + 1) % n; }
    else if (a === 'a') { if (!btns[i].disabled) btns[i].click(); else Snd.play('no'); return; }
    else if ((a === 'b' || a === 'menu') && onB) { onB(); return; } else return;
    Snd.play('tick'); mark();
  };
  h.list = true; return In.push(h);
}

/* ---------- dialogue ---------- */
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
async function talkBox(who, text, opts) {
  if (Bot) { Bot.lines = (Bot.lines || 0) + 1; return opts ? (Bot.choose ? Bot.choose(who, text, opts) : 0) : 0; }
  const box = $('#talk'), line = $('#line'), asks = $('#asks'), says = $('#says');
  if (typeof Stage !== 'undefined') Stage.line(who, text); const face = who && window.portrait ? portrait(who) : null, body = who && typeof W !== 'undefined' && W.speaker ? W.speaker(who) : null;
  box.classList.toggle('plain', !face); if (face) $('#faceImg').src = face; $('#more').innerHTML = isTouch ? 'Tap to go on' : `<kbd>${keyName('a')}</kbd>`;
  $('#who').textContent = who || ''; $('#who').style.display = who ? '' : 'none';
  asks.innerHTML = ''; says.classList.toggle('bare', !!opts); says.classList.remove('done'); show(box); show('#hint', false); if (window.refreshTouch) refreshTouch();
  let done = false, skip = false;
  const cps = [30, 55, 999][Opt.text];
  const off = In.push(a => { if (a === 'a' || a === 'b') { if (!done) skip = true; else if (!opts) fin(); } });
  let fin; const over = new Promise(r => fin = r);
  let n = 0, t0 = performance.now(), blip = 0; if (body) body.userData.talk = 1e9;
  await new Promise(res => { const f = () => { n = skip ? text.length : Math.floor((performance.now() - t0) / 1000 * cps); line.textContent = text.slice(0, n); if (n >= text.length) return res(); if (n - blip > 3) { blip = n; Snd.voice(who); } requestAnimationFrame(f); }; f(); });
  line.textContent = text; done = true; says.classList.add('done'); if (body) body.userData.talk = 0;
  if (!opts) { await over; off(); show(box, false); Snd.play('tick'); return 0; }
  off();
  const r = await new Promise(res => {
    const btns = opts.map((o, i) => { const b = el('button', '', esc(o)); b.onclick = () => { stop(); res(i); }; asks.append(b); return b; });
    const stop = steer(btns);
  });
  show(box, false); Snd.play('ok'); return r;
}
let say = (who, ...t) => t.reduce((p, x) => p.then(() => talkBox(who, x)), Promise.resolve());
const ask = (who, text, ...opts) => talkBox(who, text, opts);
const tell = (...t) => say('', ...t);
async function inter(text) {      // a black card between acts
  if (Bot) return; const b = $('#inter'); b.firstElementChild.textContent = text; b.lastElementChild.textContent = isTouch ? 'Tap to go on' : `Press ${keyName('a')} to go on`; show(b);
  await new Promise(r => { const off = In.push(a => { if (a === 'a' || a === 'b') { off(); r(); } }); }); show(b, false);
}
let toastT = 0;
function toast(t, ms = 1900) { const e = $('#toast'); e.textContent = t; e.classList.remove('off'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.add('off'), ms); }
async function fade(on) { // an iris closing on, or opening from, whoever we are following
  const i = $('#iris'); if (!Bot) { let x = innerWidth / 2, y = innerHeight / 2; if (typeof Mode !== 'undefined' && Mode === 'field' && W.pl) { const [a, b] = toScreen(W.pl.x, W.pl.y + .8, W.pl.z); if (a > 0 && b > 0 && a < innerWidth && b < innerHeight) { x = a; y = b; } } i.style.left = x + 'px'; i.style.top = y + 'px'; } if (!on && !Bot) { try { draw(); } catch (e) { console.error(e); } await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); } // get the first picture ready behind the curtain
  i.classList.toggle('open', !on); await wait(on ? 390 : 300);
}

/* ---------- full-screen sheets ---------- */
function sheet(title, onClose, kind) { $('#toast').classList.add('off');
  const s = el('div', 'sheet'), c = el('div', 'card' + (kind ? ' ' + kind : '')), h = el('header', '', `<h2>${esc(title)}</h2>`), x = el('button', '', 'Close<kbd>Esc</kbd>'), b = el('div', 'body');
  h.append(x); c.append(h, b); s.append(c); $('#sheets').append(s); if (window.refreshTouch) refreshTouch();
  const o = { s, c, h, b, stop: null, close() { if (o.stop) o.stop(); s.remove(); if (window.refreshTouch) refreshTouch(); onClose && onClose(); } };
  x.onclick = () => { Snd.play('tick'); o.close(); };
  o.nav = (btns, op = {}) => { if (o.stop) o.stop(); o.stop = steer(btns, { onB: () => o.close(), ...op }); };
  return o;
}
