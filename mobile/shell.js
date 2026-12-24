/* Phone view: a layout for phones where the controls sit beside the game instead of on top of it. Produced by Jack Orville Rose Jr.
   Upright, the picture is on top and the controls are below. On its side, the controls fill the margins next to the notch.
   mobile/decks.js says what each game needs, and mobile/inside.js hands the presses to the game as a controller.
   In a menu the controls go away and the game gets the whole screen, with one key left for the way back. */
window.PhoneView = (() => {
  const on = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 500;
  const BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, SELECT: 8, START: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
  const ICON = {
    turn: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="18" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 5.500a6 6 0 0 1 8 0M16.500 2.500v3.300h-3.300" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.500 3.500 6 10l6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>', minus: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>',
    view: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1.500" y="5" width="11.500" height="10" rx="2" fill="currentColor"/><path d="M14 9l4.500-3v8L14 11z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z" fill="currentColor"/></svg>',
  };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const state = { axes: [0, 0, 0, 0], buttons: Array(17).fill(0) };
  let box = null, frame = null, conf = {}, exit = null, held = new Map(), shown = null, swipe = null, spin = 0, sure = 0;

  const view = { on, state, padOn: false, onPad: null, touch: null, key: null, probe: null,
    config: id => (window.PHONE_DECKS || {})[String(id).split('/')[0]] && deckOf(id) };
  function deckOf(id) { const all = window.PHONE_DECKS || {}, [a, b] = String(id).split('/'), c = all[a] || {}; return b && c.pages && c.pages[b] ? { ...c, ...c.pages[b] } : c; }

  /* ---------- building the controller ---------- */
  const FACE = ['A', 'X', 'B', 'Y'];
  const btn = (b, cls, inner, name, stay) => `<button type="button" tabindex="-1" class="p-key ${cls}"${stay ? ' data-stay' : ''} data-b="${esc(b)}" aria-label="${esc(name)}">${inner}</button>`;
  const small = (b, name, icon) => btn(b, icon ? 'p-dot' : 'p-pill', icon || `<b>${esc(name)}</b>`, name);
  const stick = (kind, extra = '', cap = '') => `<div class="p-stick ${extra}" data-stick="${kind}" aria-label="${kind === 'aim' ? 'Look' : 'Move'}"><div class="p-well"></div><div class="p-nub">${cap}</div></div>`;
  const cross = '<div class="p-stick p-dpad" data-stick="pad" aria-label="Move"><div class="p-well"></div><svg viewBox="0 0 100 100" aria-hidden="true"><path class="p-cross" d="M37 8q0-5 5-5h16q5 0 5 5v29h29q5 0 5 5v16q0 5-5 5H63v29q0 5-5 5H42q-5 0-5-5V63H8q-5 0-5-5V42q0-5 5-5h29z"/><path data-d="up" d="M50 12l8 11H42z"/><path data-d="down" d="M50 88l8-11H42z"/><path data-d="left" d="M12 50l11-8v16z"/><path data-d="right" d="M88 50l-11-8v16z"/></svg></div>';
  // Every action goes where a controller has it. Anything without a place of its own takes the next free round button.
  function places() {
    const face = {}, bump = {}, over = [], late = [], race = conf.move === 'steer';
    for (const [b, name, stay] of conf.keys || []) { const k = { b, name, stay }; if (race) { late.push(k); continue; } if (FACE.includes(b) && !face[b]) face[b] = k; else if (/^[LR][BT]$/.test(b)) bump[b] = k; else late.push(k); }
    for (const k of late) { const s = FACE.find(f => !face[f]); if (s) face[s] = k; else over.push(k); }
    return { face, bump, over };
  }
  function build(title) {
    const { face, bump, over } = places(), more = [...over.map(k => [k.b, k.name]), ...(conf.more || [])], out = '<button type="button" tabindex="-1" class="p-key p-dot" data-exit aria-label="Back to the library">' + ICON.back + '</button>', pause = conf.pause === null ? '' : small(conf.pause || 'START', 'Pause', ICON.pause);
    const v = conf.view, view = v ? (v[1] && v[2] ? small(v[1], v[2] + ' out', ICON.minus) : '') + (v[2] && v[1] ? small(v[0], v[2], ICON.plus) : v[2] ? small(v[0], v[2]) : small(v[0], 'Next view', ICON.view)) : '';
    const half = Math.min(bump.LT || bump.LB ? 2 : 9, Math.ceil((more.length - (v ? v[1] ? 2 : 1 : 0) + (conf.look2 ? 1 : 0)) / 2)), pills = l => l.map(k => small(k[0], k[1])).join('');
    const faces = FACE.filter(f => face[f]).map(f => { const k = face[f], g = /^[A-Z0-9]{1,2}$/.test(k.b) && !/^UP$/.test(k.b) ? k.b : f; return btn(k.b, 'p-round p-at-' + f.toLowerCase(), `<i>${esc(g)}</i><b>${esc(k.name)}</b>`, k.name, k.stay); }).join('');
    const bumps = l => { const h = l.filter(b => bump[b]).map(b => btn(b, 'p-bump', `<i>${b}</i><b>${esc(bump[b].name)}</b>`, bump[b].name, bump[b].stay)).join(''); return h ? `<div class="p-bumps">${h}</div>` : ''; };
    const left = !conf.move ? '' : conf.move === 'arrows' || conf.move === 'four' ? cross : stick(conf.move === 'steer' ? 'x' : 'xy');
    const right = conf.aim ? stick('aim', 'p-aim', `<b>${esc(conf.aim[1])}</b>`).replace('data-stick', `data-press="${esc(conf.aim[0])}" data-stick`) : conf.look2 ? stick('aim', 'p-look') : '';
    box.querySelector('.p-pad').innerHTML = `<div class="p-left">${bumps(['LT', 'LB'])}${left}</div><div class="p-right">${bumps(['RB', 'RT'])}${faces ? `<div class="p-face" data-n="${Object.keys(face).length}">${faces}</div>` : ''}${right}</div><div class="p-mid"><div class="p-ml">${out}${pause}${pills(more.slice(0, half))}</div><div class="p-mr">${view}${pills(more.slice(half))}</div></div>`;
    const lift = [].concat(conf.lift || 0); box.style.setProperty('--lift-up', lift[0] + 'px'); box.style.setProperty('--lift-side', (lift[1] ?? lift[0]) + 'px'); box.style.setProperty('--floor', (conf.floor || 0) + 'px'); box.classList.toggle('p-two', !!right); box.setAttribute('aria-label', title);
  }

  /* ---------- fingers ---------- */
  const press = (b, v) => { for (const n of /^[cew]:/.test(b) ? [b] : b.split('+')) { if (n.startsWith('c:')) { if (v && view.click) view.click(n.slice(2)); } else if (n.startsWith('e:')) { if (v && view.say) view.say(n.slice(2)); } else if (n.startsWith('w:')) { if (v && view.wheel) view.wheel(+n.slice(2)); } else if (n.startsWith('k:')) { if (view.key) view.key(n.slice(2), !!v); } else if (n in BTN) state.buttons[BTN[n]] = v; } };
  const clamp = v => Math.max(-1, Math.min(1, v));
  function keyOn(t, el) { if (t.el === el) return; if (t.el) keyOff(t); t.el = el; if (!el) return; if ('stay' in el.dataset) { const v = !el.classList.contains('on'); el.classList.toggle('on', v); press(el.dataset.b, v ? 1 : 0); return; } el.classList.add('on'); if (el.dataset.b) press(el.dataset.b, 1); }
  function keyOff(t) { const el = t.el; t.el = null; if (!el || 'stay' in el.dataset) return; if ([...held.values()].some(o => o !== t && o.el === el)) return; el.classList.remove('on'); if (el.dataset.b) press(el.dataset.b, 0); }
  const MOVE = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], down4 = [0, 0, 0, 0];
  function moveKeys() { if (!conf.moveKeys) return; const [x, y] = state.axes; [x < -.35, x > .35, y < -.45, y > .45].forEach((v, i) => { if (v === !!down4[i]) return; down4[i] = v; if (view.key) view.key((conf.moveKeys === true ? MOVE : conf.moveKeys)[i], v); }); }
  function padMove(t, x, y) {
    const dx = x - t.cx, dy = y - t.cy, far = Math.hypot(dx, dy) > 12, a = Math.abs(dx), b = Math.abs(dy), h = far && a > b * .42 ? Math.sign(dx) : 0, v = far && b > a * .42 ? Math.sign(dy) : 0;
    state.axes[0] = h; state.axes[1] = v; moveKeys(); if (conf.dpad) { state.buttons[12] = v < 0 ? 1 : 0; state.buttons[13] = v > 0 ? 1 : 0; state.buttons[14] = h < 0 ? 1 : 0; state.buttons[15] = h > 0 ? 1 : 0; }
    for (const p of t.stick.querySelectorAll('[data-d]')) p.classList.toggle('on', { up: v < 0, down: v > 0, left: h < 0, right: h > 0 }[p.dataset.d]);
  }
  function stickMove(t, x, y) {
    if (t.stick.dataset.stick === 'pad') return padMove(t, x, y);
    const r = t.reach, kind = t.stick.dataset.stick, one = kind === 'x', ax = kind === 'aim' ? 2 : 0; let dx = x - t.cx, dy = one ? 0 : y - t.cy; const d = Math.hypot(dx, dy); if (d > r) { dx *= r / d; dy *= r / d; }
    t.nub.style.transform = `translate(${dx}px,${dy}px)`; const f = v => { const a = Math.abs(v / r); return a < .1 ? 0 : clamp(Math.sign(v) * (a - .1) / .86); };
    state.axes[ax] = f(dx); state.axes[ax + 1] = f(dy); if (ax) { if (t.stick.dataset.press) press(t.stick.dataset.press, 1); return; }
    moveKeys(); if (conf.dpad) { const q = (v, w) => v > .5 && Math.abs(v) >= Math.abs(w) * .6 ? 1 : 0; state.buttons[15] = q(state.axes[0], state.axes[1]); state.buttons[14] = q(-state.axes[0], state.axes[1]); state.buttons[13] = q(state.axes[1], state.axes[0]); state.buttons[12] = q(-state.axes[1], state.axes[0]); }
  }
  function stickOff(t) { t.stick.classList.remove('on'); if (t.stick.dataset.stick === 'pad') { for (const p of t.stick.querySelectorAll('.on')) p.classList.remove('on'); t.nub = t.well; } t.nub.style.transform = ''; t.well.style.transform = ''; t.nub.style.translate = ''; if (t.stick.dataset.stick === 'aim') { state.axes[2] = state.axes[3] = 0; if (t.stick.dataset.press) press(t.stick.dataset.press, 0); return; } state.axes[0] = state.axes[1] = 0; moveKeys(); if (conf.dpad) for (const i of [12, 13, 14, 15]) state.buttons[i] = 0; }
  // Some engines only listen for a controller once they are up, so it says hello again when first used.
  let told = 0, toldAt = 0;
  function hello() { const n = performance.now(); if (!view.padOn || !view.onPad || told >= (conf.engine ? 6 : 1) || n - toldAt < 3000) return; told++; toldAt = n; view.onPad(true); }
  function down(t, e) {
    const el = e.target.closest('.p-key,.p-stick,.p-veil'); if (!el) return; const o = { kind: 'dead', x: t.clientX, y: t.clientY }; held.set(t.identifier, o);
    if (el.classList.contains('p-veil')) {
      const r = el.getBoundingClientRect(); o.kind = 'view'; o.r = r; o.n = view.n = (view.n || 0) % 500 + 1; o.lx = o.x; o.ly = o.y; o.x0 = o.x; o.y0 = o.y; o.t0 = performance.now();
      if (conf.look === 'stick') { o.kind = 'look'; if (!swipe) swipe = o; } else if (view.touch) view.touch('down', o.n, o.x - r.left, o.y - r.top); return;
    }
    if ('exit' in el.dataset) { o.kind = 'exit'; o.el2 = el; o.sure = el.classList.contains('sure'); el.classList.add('on'); return; }
    hello(); if (el.classList.contains('p-key')) { o.kind = 'key'; o.group = el.parentElement; keyOn(o, el); return; }
    const stick = el; if (!stick || [...held.values()].some(q => q !== o && q.stick === stick)) return;
    o.kind = 'stick'; o.stick = stick; o.well = stick.querySelector('.p-well'); o.nub = stick.querySelector('.p-nub'); stick.classList.add('on');
    // The stick comes to the thumb, as far as its corner allows.
    if (stick.dataset.stick === 'pad') { const r = o.well.getBoundingClientRect(); o.cx = r.left + r.width / 2; o.cy = r.top + r.height / 2; padMove(o, o.x, o.y); return; }
    const w = o.well.getBoundingClientRect(), z = stick.getBoundingClientRect(), one = false; let cx = w.left + w.width / 2, cy = w.top + w.height / 2;
    if (!one) { const gx = Math.max(z.left + w.width * .36, Math.min(z.right - w.width * .36, o.x)) - cx, gy = Math.max(z.top + w.height * .36, Math.min(z.bottom - w.height * .36, o.y)) - cy; o.well.style.transform = `translate(${gx}px,${gy}px)`; o.nub.style.translate = `${gx}px ${gy}px`; cx += gx; cy += gy; }
    o.cx = cx; o.cy = cy; o.reach = w.width * .4; stickMove(o, o.x, o.y);
  }
  function move(t) {
    const o = held.get(t.identifier); if (!o) return; o.x = t.clientX; o.y = t.clientY;
    if (o.kind === 'stick') stickMove(o, o.x, o.y);
    else if (o.kind === 'key') { const e = document.elementFromPoint(o.x, o.y), k = e && e.closest('.p-key'); if (k && k.parentElement === o.group && !('stay' in k.dataset)) keyOn(o, k); else if (!k && o.el) { const r = o.el.getBoundingClientRect(); if (o.x < r.left - 36 || o.x > r.right + 36 || o.y < r.top - 36 || o.y > r.bottom + 36) keyOn(o, null); } }
    else if (o.kind === 'view') { if (view.touch) view.touch('move', o.n, o.x - o.r.left, o.y - o.r.top); }
  }
  function up(t, kind) {
    const o = held.get(t.identifier); if (!o) return; held.delete(t.identifier);
    if (o.kind === 'stick') stickOff(o); else if (o.kind === 'key') keyOff(o);
    else if (o.kind === 'view') { if (view.touch) view.touch(kind, o.n, o.x - o.r.left, o.y - o.r.top); }
    else if (o.kind === 'look') { if (swipe === o) { swipe = null; state.axes[2] = state.axes[3] = 0; } if (kind === 'up' && view.touch && Math.hypot(o.x - o.x0, o.y - o.y0) < 10 && performance.now() - o.t0 < 500) { view.touch('down', o.n, o.x - o.r.left, o.y - o.r.top); view.touch('up', o.n, o.x - o.r.left, o.y - o.r.top); } }
    else if (o.kind === 'exit') { o.el2.classList.remove('on'); const r = o.el2.getBoundingClientRect(); if (kind === 'up' && o.x > r.left - 10 && o.x < r.right + 10 && o.y > r.top - 10 && o.y < r.bottom + 10 && exit) { if (box.classList.contains('is-play') && !o.sure) { const b = o.el2; b.classList.add('sure'); b.innerHTML = '<b>Leave?</b>'; clearTimeout(sure); sure = setTimeout(() => { b.classList.remove('sure'); b.innerHTML = ICON.back; }, 3500); } else exit(); } }
  }
  function letGo() { for (const [id] of [...held]) { const o = held.get(id); if (o && o.kind !== 'exit') { up({ identifier: id }, 'cancel'); } } state.axes.fill(0); state.buttons.fill(0); if (box) for (const e of box.querySelectorAll('[data-stay].on')) e.classList.remove('on'); }
  // A swipe over the picture turns the camera as far as the finger travels.
  function turn() { spin = frame ? requestAnimationFrame(turn) : 0; if (!swipe) return; const g = (conf.sens || 1) / 11, f = v => { const a = clamp(v * g); return Math.abs(a) < .02 ? 0 : Math.sign(a) * (.16 + Math.abs(a) * .84); }; const k = .5; swipe.vx = (swipe.vx || 0) * k + (swipe.x - swipe.lx) * (1 - k); swipe.vy = (swipe.vy || 0) * k + (swipe.y - swipe.ly) * (1 - k); swipe.lx = swipe.x; swipe.ly = swipe.y; state.axes[2] = f(swipe.vx); state.axes[3] = f(swipe.vy); }

  /* ---------- showing and hiding ---------- */
  const bare = () => { try { return !!conf.noDeck || [...(navigator.getGamepads ? navigator.getGamepads() : [])].some(p => p && p.connected); } catch (e) { return !!conf.noDeck; } };
  view.playing = p => { if (!box || !frame) return; const b = bare(), s = p && !b; if (s === shown) return; shown = s; if (!s) letGo(); box.classList.toggle('is-play', s); if (!conf.noPad && !view.padOn && s) { view.padOn = true; if (view.onPad) view.onPad(true); } else if (b && view.padOn) { view.padOn = false; if (view.onPad) view.onPad(false); } };
  // How far the notch and the home bar reach in. The game is told, because what it hears itself differs between browsers.
  view.insets = () => { if (!box) return [0, 0, 0, 0]; const s = getComputedStyle(box.querySelector('.p-safe')); const v = ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(s['padding' + k]) || 0); if (innerWidth > innerHeight && !conf.noDeck) { v[1] = Math.max(v[1], 66); v[3] = Math.max(v[3], 66); } return v; };
  // A game that never thought about a notch is kept just clear of it instead.
  view.shy = v => { if (box) box.classList.toggle('p-shy', v); };
  view.ready = w => { if (frame && w !== frame.contentWindow && !conf.pages) return; shown = null; };

  view.open = (g, src, stage, leave) => {
    conf = deckOf(g.id); told = toldAt = 0; exit = leave; shown = null; view.padOn = false; letGo();
    box = document.createElement('div'); box.id = 'phone'; box.setAttribute('role', 'group');
    box.innerHTML = `<div class="p-safe"></div><div class="p-view"><p class="p-wait"></p><div class="p-veil"></div></div>${conf.wide ? '<p class="p-turn">' + ICON.turn + 'Turn your phone for a bigger picture</p>' : ''}<div class="p-pad"></div>`; box.querySelector('.p-wait').textContent = 'Starting ' + g.title; build(g.title); stage.append(box);
    box.classList.toggle('p-bare', !!conf.noDeck); box.classList.toggle('p-own', g.exit === 'own'); box.classList.toggle('p-steer', conf.move === 'steer');
    frame = document.createElement('iframe'); frame.allow = 'gamepad; fullscreen; autoplay; microphone'; frame.title = g.title; frame.src = src; box.querySelector('.p-view').prepend(frame);
    frame.addEventListener('load', () => { const w = box && box.querySelector('.p-wait'); if (w) w.hidden = true; });
    const opt = { passive: false };
    box.addEventListener('touchstart', e => { e.preventDefault(); for (const t of e.changedTouches) down(t, e); }, opt);
    box.addEventListener('touchmove', e => { e.preventDefault(); for (const t of e.changedTouches) move(t); }, opt);
    box.addEventListener('touchend', e => { e.preventDefault(); for (const t of e.changedTouches) up(t, 'up'); }, opt);
    box.addEventListener('touchcancel', e => { for (const t of e.changedTouches) up(t, 'cancel'); }, opt);
    box.addEventListener('contextmenu', e => e.preventDefault());
    if (!spin) spin = requestAnimationFrame(turn);
    return frame;
  };
  view.close = () => { if (!box) return; letGo(); box.remove(); box = frame = exit = null; conf = {}; view.padOn = false; view.touch = view.key = view.click = view.say = view.wheel = view.onPad = view.probe = null; };
  if (on) { addEventListener('orientationchange', letGo); document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); }); document.addEventListener('gesturestart', e => e.preventDefault()); }
  return view;
})();
