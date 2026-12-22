/* Time, input, dialogue, menus and the timed-press meters. */
const $ = id => document.getElementById(id);
const sysCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let calm = sysCalm; // also switched on by the Less motion option
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, pick = a => a[Math.floor(Math.random() * a.length)];

/* Everything timed runs off the game clock, so pausing the tab pauses the game. */
const runs = new Set();
function tween(dur, fn) {
  return new Promise(done => { let t = 0; const f = dt => { t += dt; const p = Math.min(1, t / dur); fn && fn(p); if (p >= 1) { runs.delete(f); done(); } }; runs.add(f); });
}
const wait = s => tween(s);

const held = new Set(), H = []; // held directions, and a stack of input handlers
function press(a) {
  if (a === 'mute') return mute(); if (B && B.auto && (a === 'back' || a === 'menu')) return stopAuto();
  if (H.length) H[H.length - 1](a); else fieldPress(a); }
const pop = f => { const i = H.lastIndexOf(f); if (i >= 0) H.splice(i, 1); };
const KEY = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'jump', Enter: 'ok', KeyE: 'ok', KeyZ: 'ok', KeyJ: 'ok', Escape: 'back', KeyX: 'back', Backspace: 'back', KeyM: 'menu', KeyQ: 'quest', KeyI: 'bag', KeyP: 'party', KeyN: 'map', KeyH: 'hint', KeyO: 'opts', KeyV: 'mute', ShiftLeft: 'run', ShiftRight: 'run' };
const keyFor = c => (S.opts.keys && S.opts.keys[c]) || KEY[c]; // the player's own keys come first
addEventListener('keydown', e => {
  if (e.target.tagName === 'TEXTAREA') { if (e.code === 'Escape') { e.preventDefault(); press('back'); } return; }
  if (capture) { e.preventDefault(); const f = capture; capture = null; f(e.code); return; }
  const top = H[H.length - 1], dig = /^(Digit|Numpad)([1-9])$/.exec(e.code); if (dig && top && top.num && !(S.opts.keys || {})[e.code]) { e.preventDefault(); if (!e.repeat) top.num(+dig[2]); return; }
  const a = keyFor(e.code); if (!a || e.metaKey || e.ctrlKey || e.altKey) return;
  e.preventDefault(); if (['up', 'down', 'left', 'right', 'jump', 'run', 'ok'].includes(a)) held.add(a); if (a === 'run') { if (!e.repeat && S.opts.runt) runOn = !runOn; return; } if (!e.repeat || a === 'up' || a === 'down') press(a);
});
addEventListener('keyup', e => { const a = keyFor(e.code); if (a) held.delete(a); });
/* A released key or stick must never be missed, or Wick keeps walking by himself. Anything that can
   swallow the release (switching window or tab, a menu, a scene) lets go of everything. */
let runOn = false; // for the run button that switches on and off
let stickLock = false; // after letting go, a stick has to return to the middle before it counts again
function letGo() { held.clear(); joy.x = joy.y = 0; joyDrop(); Pad.x = Pad.y = 0; stickLock = true; }
for (const n of ['blur', 'pagehide', 'contextmenu', 'focusin']) addEventListener(n, letGo);
document.addEventListener('visibilitychange', letGo);
addEventListener('keyup', e => { if (e.key === 'Meta' || e.key === 'Control' || e.key === 'Alt') letGo(); }); // browsers drop key-ups while these are down

/* Game controllers, polled every step. Standard layout: bottom button jumps and confirms,
   left or right button acts, stick or d-pad moves, Start opens the menu. */
const Pad = {
  on: false, was: [], x: 0, y: 0, rep: 0, dir: '', gp: null,
  use(v) { if (this.on === v) return; this.on = v; document.body.classList.toggle('padded', v); if (v) toast('Controller ready'); for (const k of document.querySelectorAll('#prompt .x')) k.textContent = this.names()[2]; },
  /* What the four face buttons are called on this controller: bottom, right, left, top. */
  names() { const id = (this.gp && this.gp.id || '').toLowerCase(); return /054c|playstation|dualshock|dualsense|sony/.test(id) ? ['Cross', 'Circle', 'Square', 'Triangle'] : /057e|nintendo|joy-con|switch/.test(id) ? ['B', 'A', 'Y', 'X'] : ['A', 'B', 'X', 'Y']; },
  rest: [0, 0], calm: 0, id: '',
  /* Worn sticks rest off-centre. If a stick sits still near the middle, that spot becomes the middle. */
  centre(g, dt) { const a = [g.axes[0] || 0, g.axes[1] || 0]; if (g.id !== this.id) { this.id = g.id; this.rest = [0, 0]; this.calm = 0; } const still = Math.hypot(a[0] - (this.px || 0), a[1] - (this.py || 0)) < .012; this.px = a[0]; this.py = a[1]; this.calm = still && Math.hypot(...a) < .4 ? this.calm + dt : 0; if (this.calm > .8) this.rest = a; const x = a[0] - this.rest[0], y = a[1] - this.rest[1], l = Math.hypot(x, y); if (l < .3) return [0, 0]; const k = Math.min(1, (l - .3) / .6) / l; return [x * k, y * k]; },
  poll(dt) {
    let list = []; try { list = navigator.getGamepads ? [...navigator.getGamepads()] : []; } catch (e) { this.x = this.y = 0; return; } // blocked by the host page
    const g = list.find(p => p && p.connected); this.gp = g || null; if (!g) { this.x = this.y = 0; if (this.on) stepAway('The controller has gone to sleep. Wake it up, or press any key.'); this.use(false); return; }
    const down = i => !!(g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > .5)), [sx, sy] = this.centre(g, dt);
    this.x = clamp(sx + (down(15) ? 1 : 0) - (down(14) ? 1 : 0), -1, 1); this.y = clamp(sy + (down(13) ? 1 : 0) - (down(12) ? 1 : 0), -1, 1);
    if (stickLock) { if (!this.x && !this.y) stickLock = false; else this.x = this.y = 0; }
    this.jump = down(0); this.run = down(5) || down(7); this.ok = down(0) || down(2) || down(1); if (S.opts.runt && this.run && !this.wasRun) runOn = !runOn; this.wasRun = this.run; const now = g.buttons.map((b, i) => down(i)); if (this.x || this.y || now.some(Boolean)) this.use(true); if (away) { if (now.some((d, i) => d && !this.was[i])) comeBack(); this.was = now; return; }
    const menu = H.length > 0, ab = S.opts.ab && menu, act = { 0: ab ? 'back' : 'jump', 1: ab ? 'jump' : menu ? 'back' : 'ok', 2: 'ok', 3: 'menu', 9: 'menu', 8: menu ? 'back' : 'menu' };
    now.forEach((d, i) => { if (d && !this.was[i] && act[i]) press(act[i]); }); this.was = now;
    const dir = Math.abs(this.x) > .55 || Math.abs(this.y) > .55 ? (Math.abs(this.x) > Math.abs(this.y) ? (this.x > 0 ? 'right' : 'left') : (this.y > 0 ? 'down' : 'up')) : '';
    this.rep -= dt; if (dir && menu && (dir !== this.dir || this.rep <= 0)) { this.rep = dir !== this.dir ? .38 : .14; press(dir); } this.dir = dir;
  },
  rumble(s, ms) { try { const v = this.on && !calm && S.opts.rumble && this.gp && this.gp.vibrationActuator; if (v && v.playEffect) v.playEffect('dual-rumble', { duration: ms, strongMagnitude: s, weakMagnitude: s * .6 }).catch(() => { }); } catch (e) { } }
};
for (const n of ['keydown', 'pointerdown']) addEventListener(n, () => { Pad.use(false); if (Snd.ctx) Snd.init(); }, true);

const WHO = {
  wick: ['Wick'], oona: ['Oona'], tolliver: ['Tolliver'], pim: ['Harbourmaster Pim'], dot: ['Dot'], tam: ['Tam'], fennel: ['Mrs. Fennel'], zip: ['Zip'], clam: ['Clement'],
  shears: ['Old Shears', 'shears'], snuffer: ['The Snuffer'], goose: ['Baron Honkington'], gerald: ['Gerald'], pickle: ['Pickle']
};
const faces = {};

/* Dialogue. Lines are plain strings; press once to finish a line, again to go on. Back skips the scene. */
async function say(who, ...lines) {
  if (skipScene) return;
  const box = $('talk'), [name] = WHO[who] || [who], rate = [28, 55, 9999][S.opts.text];
  box.hidden = false; $('who').textContent = name;
  const f = faces[who]; $('face').hidden = !f; if (f) $('face').src = f;
  const mouth = v => { const n = L && L.npcs.find(n => n.id === who); if (n) n.m.talking = v; };
  for (const line of lines) {
    if (skipScene) break;
    const el = $('line'); let n = calm ? line.length : 0, done; $('live').textContent = name + ': ' + line;
    if (heard.push([name, line]) > 80) heard.shift(); let idle = 0, fast = 0;
    const p = new Promise(r => done = r), skip = $('skip');
    const f = dt => {
      if (!(held.has('ok') || held.has('jump') || Pad.ok)) holdOk = 0; else if (holdOk) holdOk += dt; // keep the button down to hurry along
      if (holdOk > .5) { n = line.length; if ((fast += dt) > .16) done(); }
      if (n >= line.length && S.opts.auto && (idle += dt) > (S.opts.auto === 2 ? .7 + line.length * .024 : 1.4 + line.length * .045)) done();
      if (skipArm && clock > skipArm) { skipArm = 0; skip.textContent = 'Skip scene'; }
      if (n < line.length) { const a = Math.floor(n); n = Math.min(line.length, n + dt * rate); mouth(n < line.length); if (Math.floor(n / 4) !== Math.floor(a / 4)) Snd.fx('talk'); } el.textContent = line.slice(0, Math.floor(n)); $('more').style.visibility = n >= line.length ? 'visible' : 'hidden'; };
    const h = a => { if (a === 'back') { if (S.opts.skip2 && !skipArm) { skipArm = clock + 2.5; skip.textContent = 'Press again to skip'; Snd.fx('move'); return; } skipScene = true; done(); } else if (a === 'ok' || a === 'jump' || a === 'menu') { holdOk = .001; if (n < line.length) n = line.length; else done(); } };
    runs.add(f); H.push(h); f(0); await p; runs.delete(f); pop(h);
  }
  mouth(false); box.hidden = true; skipArm = 0; $('skip').textContent = 'Skip scene';
}
let skipArm = 0, holdOk = 0;
$('skip').addEventListener('click', e => { e.stopPropagation(); press('back'); });
$('talk').addEventListener('click', () => press('ok'));

/* A list of buttons that works by keyboard, mouse and touch. Resolves to an index, or -1. */
function choose(o) {
  if (closeAll) { if (o.cancel) return Promise.resolve(-1); if (o.items.length === 1) return Promise.resolve(0); closeAll = false; } // on the way out of the menu
  return new Promise(done => {
    const box = $('choice'); let i = clamp(o.at || 0, 0, o.items.length - 1);
    box.className = o.place || 'mid'; box.hidden = false; box.textContent = '';
    if (o.img) { const m = document.createElement('img'); m.src = o.img; m.alt = ''; m.className = 'pic'; box.append(m); }
    if (o.title) { const h = document.createElement('h2'); h.textContent = o.title; box.append(h); }
    if (o.text) for (const l of [].concat(o.text)) { const head = l.startsWith('# '), p = document.createElement(head ? 'h3' : 'p'); p.textContent = head ? l.slice(2) : l; box.append(p); }
    const list = document.createElement('div'); list.className = 'list'; box.append(list);
    const btn = o.items.map((it, n) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-disabled', !!it.off);
      const l = document.createElement('span'); l.textContent = it.label; b.append(l);
      if (it.note) { const s = document.createElement('small'); s.textContent = it.note; b.append(s); }
      b.onclick = () => { i = n; o.dir = 1; mark(); end(); }; b.onpointerenter = e => { if (e.pointerType === 'mouse' && i !== n) { i = n; mark(); } }; list.append(b); return b;
    });
    const tip = document.createElement('p'); tip.className = 'tip'; if (o.items.some(x => x.tip)) box.append(tip);
    if (o.cancel) { const b = document.createElement('button'); b.type = 'button'; b.className = 'cancel'; b.textContent = o.cancel === true ? 'Back' : o.cancel; b.onclick = () => close(-1); box.append(b); }
    const mark = () => { btn.forEach((b, n) => b.classList.toggle('on', n === i)); if (btn.length > 1) btn[i].scrollIntoView({ block: 'nearest' }); tip.textContent = o.items[i].tip || ''; $('live').textContent = o.items[i].label + '. ' + (o.items[i].tip || o.items[i].note || ''); o.focus && o.focus(i); };
    if (o.api) o.api.pick = n => { i = n; mark(); end(); };
    const close = v => { pop(h); if (o.api) o.api.pick = null; box.hidden = true; Snd.fx(v < 0 ? 'back' : 'ok'); done(v); };
    const end = () => { if (o.items[i].off) { Snd.fx('back'); tip.textContent = o.items[i].off === true ? 'Not right now.' : o.items[i].off; if (!tip.isConnected) box.append(tip); } else close(i); };
    const h = a => {
      const d = { up: -1, left: -1, down: 1, right: 1 }[a]; if (a === 'menu') { if (o.cancel) { closeAll = true; close(-1); } else if (btn.length === 1) { closeAll = true; close(0); } return; }
      if (o.adjust && (a === 'left' || a === 'right')) { o.dir = d; end(); return; } if (a === 'ok' || a === 'jump') o.dir = 1;
      if (d && btn.length === 1) { box.scrollTop += d * 130; return; }
      const cols = getComputedStyle(list).gridTemplateColumns.split(' ').length; if (d && cols > 1 && (a === 'up' || a === 'down')) { const j = i + d * cols; i = j < 0 ? (i + btn.length - 1) % btn.length : j >= btn.length ? (i === btn.length - 1 ? 0 : btn.length - 1) : j; Snd.fx('move'); mark(); return; }
      if (d) { i = (i + d + btn.length) % btn.length; Snd.fx('move'); mark(); } else if (a === 'ok' || a === 'jump') end(); else if (a === 'back' && (o.cancel || btn.length === 1)) close(o.cancel ? -1 : 0);
    };
    h.num = n => { if (btn.length > 1 && n <= btn.length) { i = n - 1; o.dir = 1; mark(); end(); } };
    H.push(h); box.scrollTop = 0; mark(); if (o.end) box.scrollTop = 1e6;
  });
}

let toastT = 0;
const toasts = []; // messages wait their turn, so two at once can both be read
function toast(t, now) {
  const e = $('toast'); if (!now && mode === 'field' && toastT > 0 && e.textContent !== t) { if (toasts[toasts.length - 1] !== t) toasts.push(t); if (toasts.length > 4) toasts.shift(); toastT = Math.min(toastT, 1.5); return; }
  if (now || mode !== 'field') toasts.length = 0; e.textContent = t; e.hidden = false; $('live').textContent = t; toastT = 3.2;
}
runs.add(dt => { if (toastT > 0 && (toastT -= dt) <= 0) { $('toast').hidden = true; if (toasts.length) { toastT = 0; toast(toasts.shift()); if (toasts.length) toastT = 1.9; } } });

/* World position to screen pixels, for the camera in use. */
const _v = new THREE.Vector3();
function project(p) { _v.copy(p).project(view.cam); return [(_v.x * .5 + .5) * innerWidth, (-_v.y * .5 + .5) * innerHeight]; }
function pin(el, p) { const [x, y] = project(p); el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
function popText(p, text, cls = '') {
  const e = document.createElement('b'); e.className = 'pop ' + cls; e.textContent = text; $('fx').append(e); pin(e, p);
  const q = p.clone(), x = (Math.random() - .5) * .3; tween(.95, k => { q.set(p.x + x, p.y + Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) * .8, p.z); pin(e, q); e.style.opacity = k > .75 ? (1 - k) * 4 : 1; }).then(() => e.remove());
}
function bubble(getP, text, s = 2.4) {
  const e = document.createElement('div'); e.className = 'bubble'; const i = document.createElement('span'); i.textContent = text; e.append(i); $('fx').append(e);
  const put = () => { const [x, y] = project(getP()), h = i.offsetHeight + 8, w = i.offsetWidth / 2 + 8; e.style.transform = `translate(${clamp(x, w, innerWidth - w).toFixed(1)}px,${Math.max(h, y).toFixed(1)}px)`; }; put();
  return tween(s, put).then(() => e.remove());
}

/* Timed presses. Each resolves to 0 (missed), 1 (good) or 2 (perfect). */
const win = () => (S.opts.time ? 1.7 : 1) * (1 + .15 * (S.bag.button || 0));
const auto = () => S.opts.time === 2 || !!(B && B.auto), lag = () => S.opts.off / 1000; let ringErr = null; // how late the last press was
function score(n) { // counts the press, the streak and the Team-Up gauge
  S.stats[n === 2 ? 'perfect' : n ? 'good' : 'miss']++; if (!B) return n;
  B.streak = n ? B.streak + 1 : 0; S.stats.streak = Math.max(S.stats.streak, B.streak); gauge((n === 2 ? 9 : n ? 5 : 0) * (B.team.some(u => wears(u, 'gauge')) ? 1.5 : 1) * (tower ? tower.gauge : 1)); const e = $('streak'); e.hidden = B.streak < 2; e.textContent = B.streak + ' in a row'; return n;
}
const taps = $('stage'); taps.addEventListener('pointerdown', () => { if (H.length && H[H.length - 1].tap) press('ok'); });
let ringNo = 0; // only the latest ring may hide the meter
function timeRing(getP, dur, stall = 0) {
  ringNo++;
  return new Promise(done => {
    const box = $('ring'), out = $('ringOut'); box.hidden = false; box.className = ''; let t = 0, hit = -1, late = .15 * win(), hold = stall ? dur * .45 : 9, cue = 0;
    const len = dur + stall, lg = lag();
    const f = dt => {
      t += dt; const u = t < hold ? t : Math.max(hold, t - stall), p = u / dur; pin(box, getP());
      out.style.transform = `scale(${Math.max(.8, 1 + (1 - p) * 2.4)})`;
      if (S.opts.tick) while (cue < 3 && t >= len - [.42, .21, .02][cue]) Snd.tick(cue++ === 2);
      if (hit < 0 && auto() && t >= len) h('ok');
      if (hit < 0 && t > len + late + Math.max(0, lg)) { hit = score(0); popText(getP(), 'Too late', 'small'); }
      if (hit >= 0 && t >= len) { runs.delete(f); pop(h); const me = ringNo; wait(.09).then(() => { if (me === ringNo) box.hidden = true; }); done(hit); }
    };
    const h = a => { if (hit >= 0 || !['ok', 'jump'].includes(a) || t < .12) return; ringErr = t - len; const e = Math.abs(t - len - lg); hit = score(B && B.auto ? 1 : auto() ? 2 : e < .062 * win() ? 2 : e < late ? 1 : 0); box.className = ['miss', 'good', 'great'][hit]; if (hit) Snd.fx(hit === 2 ? 'perfect' : 'good'); else popText(getP(), 'Too early', 'small'); };
    h.tap = 1; H.push(h); runs.add(f); f(0);
  });
}
function timeNeedle(label) {
  return new Promise(done => {
    const box = $('meter'), n = $('needle'); box.hidden = false; box.className = 'swing'; $('meterLabel').textContent = label || 'Stop it in the middle'; let t = 0, hit = -1, x = 0, after = 0;
    const z = .09 * win(), g = .24 * win(); $('zone').style.width = g * 100 + '%'; $('bull').style.width = z * 100 + '%';
    const f = dt => {
      if (hit < 0) { t += dt; x = -Math.cos(t * 3.4); n.style.left = 50 + x * 48 + '%'; if (auto() && t > .6 && Math.abs(x) < g * .7) h('ok'); if (t > 5) hit = score(0); }
      else if ((after += dt) > .3) { runs.delete(f); pop(h); box.hidden = true; done(hit); }
    };
    const h = a => { if (hit >= 0 || t < .15 || !['ok', 'jump'].includes(a)) return; const e = Math.abs(auto() ? x : -Math.cos((t - lag()) * 3.4)); hit = score(e < z ? 2 : e < g ? 1 : 0); Snd.fx(hit === 2 ? 'perfect' : hit ? 'good' : 'back'); };
    h.tap = 1; H.push(h); runs.add(f); f(0);
  });
}
function timeMash(label) {
  return new Promise(done => {
    const box = $('meter'), n = $('fill'), need = S.opts.time ? 8 : 13; box.hidden = false; box.className = 'mash'; $('meterLabel').textContent = label; let t = 0, c = 0;
    const f = dt => { t += dt; if (S.opts.hold || auto()) c += dt * need / 2; n.style.width = Math.min(1, c / need) * 100 + '%'; if (t > 2.4) { runs.delete(f); pop(h); box.hidden = true; done(c >= need ? 2 : c >= need / 2 ? 1 : 0); } };
    const h = a => { if (a === 'ok' || a === 'jump') { c++; Snd.fx('move'); } };
    h.tap = 1; H.push(h); runs.add(f); f(0);
  });
}

/* Iris wipe between scenes. */
async function iris(open, dur = .5) {
  const e = $('iris'); e.hidden = false;
  await tween(calm ? .05 : dur, p => { const q = open ? p : 1 - p; e.style.setProperty('--r', (q * q * 80).toFixed(2) + 'vmax'); });
  if (open) e.hidden = true;
}
