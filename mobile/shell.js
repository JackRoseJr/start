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
    fwd: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.500 3.500 14 10l-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    view: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1.500" y="5" width="11.500" height="10" rx="2" fill="currentColor"/><path d="M14 9l4.500-3v8L14 11z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z" fill="currentColor"/></svg>',
    left: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M13.500 3v14L4 10z" fill="currentColor"/></svg>', right: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.500 3v14L16 10z" fill="currentColor"/></svg>',
    up: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 13.500h14L10 4z" fill="currentColor"/></svg>', down: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.500h14L10 16z" fill="currentColor"/></svg>'
  };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const state = { axes: [0, 0, 0, 0], buttons: Array(17).fill(0) };
  let box = null, frame = null, conf = {}, exit = null, held = new Map(), shown = null, swipe = null, spin = 0, sure = 0;

  const view = { on, state, padOn: false, onPad: null, touch: null, key: null, probe: null,
    config: id => (window.PHONE_DECKS || {})[String(id).split('/')[0]] && deckOf(id) };
  function deckOf(id) { const all = window.PHONE_DECKS || {}, [a, b] = String(id).split('/'), c = all[a] || {}; return b && c.pages && c.pages[b] ? { ...c, ...c.pages[b] } : c; }

  /* ---------- building the controls ---------- */
  const glyph = b => conf.glyphs === false || /^[kcew]:|\+|UP|DOWN|LEFT|RIGHT/.test(b) ? '' : `<i>${b === 'SELECT' ? 'View' : esc(b)}</i>`;
  const key = ([b, label, stay], cls = '', inner = '') => `<button type="button" tabindex="-1" class="p-key ${cls}"${stay ? ' data-stay' : ''} data-b="${esc(b)}" aria-label="${esc(label)}">${inner || `<b>${esc(label)}</b>${cls.includes('p-small') ? '' : glyph(b)}`}</button>`;
  function mover(m) {
    if (!m) return '';
    if (m === 'steer') return '<div class="p-stick p-steer" data-stick="x" aria-label="Steer"><div class="p-well"></div><div class="p-nub"></div></div>';
    if (m === 'arrows' || m === 'four') { const k = d => `<button type="button" tabindex="-1" class="p-key ${d[0]}" data-dir="${d}" aria-label="${d}">${ICON[d]}</button>`; return m === 'four' ? `<div class="p-arrows p-four">${k('left')}${k('up')}${k('down')}${k('right')}</div>` : `<div class="p-arrows">${k('left')}${k('right')}</div>`; }
    return '<div class="p-stick" data-stick="xy" aria-label="Move"><div class="p-well"></div><div class="p-nub"></div></div>';
  }
  // Changing the view is always the key beside the way back. With many views, a second key steps back through them.
  const look = ([next, prev, name = 'View']) => (prev ? key([prev, 'Last ' + name.toLowerCase()], 'p-small p-more p-prev', ICON.back) : '') + key([next, 'Next ' + name.toLowerCase()], 'p-small p-more p-next', `${prev ? '' : ICON.view}<b>${esc(name)}</b>${prev ? ICON.fwd : ''}`);
  function build(title) {
    const keys = [...(conf.keys || [])].map((k, i) => key(k, i ? '' : 'p-main')).reverse().join(''), more = conf.more || [], half = conf.view ? Math.floor((more.length - (conf.view[1] ? 1 : 0)) / 2) : Math.ceil(more.length / 2), small = l => l.map(k => key(k, 'p-small p-more')).join('');
    const c = conf.c || []; ['--deck', '--key', '--ink', '--hot', '--hotink', '--well'].forEach((v, i) => c[i] ? box.style.setProperty(v, c[i]) : box.style.removeProperty(v));
    box.classList.toggle('p-fixed', !!conf.ratio); if (conf.ratio) box.style.setProperty('--ratio', conf.ratio);
    box.style.setProperty('--ctl', (conf.tall || ((conf.keys || []).length > 4 ? 196 : 176)) + 'px');
    box.querySelector('.p-l').innerHTML = `<div class="p-tools"><button type="button" class="p-key p-small p-ic" data-exit aria-label="Back to the library">${ICON.back}</button>${conf.view ? look(conf.view) : ''}${small(more.slice(0, half))}</div><div class="p-ctl">${mover(conf.move)}</div>`;
    box.querySelector('.p-r').innerHTML = `<div class="p-tools">${small(more.slice(half))}${conf.pause === null ? '' : key([conf.pause || 'START', 'Pause'], 'p-small p-more p-ic', ICON.pause)}</div><div class="p-ctl"><div class="p-keys" data-n="${(conf.keys || []).length}">${keys}</div></div>`;
    if (conf.aim) box.querySelector('.p-r .p-ctl').innerHTML = `${keys ? `<div class="p-keys p-row" data-n="${conf.keys.length}">${keys}</div>` : ''}<div class="p-stick p-aim" data-stick="aim" data-press="${esc(conf.aim[0])}" aria-label="${esc(conf.aim[1])}"><div class="p-well"></div><div class="p-nub"><b>${esc(conf.aim[1])}</b></div></div>`;
    // Two sticks: move with one thumb, look with the other, and the keys go in a row above both.
    if (conf.look2) {
      const all = conf.keys || [], n = Math.ceil(all.length / 2), row = (l, first) => l.length ? `<div class="p-keys p-row" data-n="${l.length}">${l.map((k, i) => key(k, first && !i ? 'p-main' : '')).reverse().join('')}</div>` : '';
      box.querySelector('.p-l .p-ctl').insertAdjacentHTML('beforebegin', row(all.slice(n), false)); box.querySelector('.p-r .p-ctl').insertAdjacentHTML('beforebegin', row(all.slice(0, n), true));
      box.querySelector('.p-r .p-ctl').innerHTML = '<div class="p-stick p-look" data-stick="aim" data-press="" aria-label="Look"><div class="p-well"></div><div class="p-nub"><b>Look</b></div></div>';
    }
    box.classList.toggle('p-two', !!conf.look2);
    box.querySelector('.p-r .p-ctl').classList.toggle('p-stack', !!conf.aim);
    box.setAttribute('aria-label', title);
  }

  // A label that is a little too wide for its key gets smaller letters, never a broken word.
  function fit() { if (!box) return; for (const b of box.querySelectorAll('.p-key b')) { b.style.fontSize = ''; const k = b.parentElement; if (!k.offsetWidth) continue; let s = parseFloat(getComputedStyle(b).fontSize); const pad = k.clientWidth - 6; while (s > 9.5 && b.scrollWidth > pad) { s -= .5; b.style.fontSize = s + 'px'; } } }

  /* ---------- fingers ---------- */
  const press = (b, v) => { for (const n of /^[cew]:/.test(b) ? [b] : b.split('+')) { if (n.startsWith('c:')) { if (v && view.click) view.click(n.slice(2)); } else if (n.startsWith('e:')) { if (v && view.say) view.say(n.slice(2)); } else if (n.startsWith('w:')) { if (v && view.wheel) view.wheel(+n.slice(2)); } else if (n.startsWith('k:')) { if (view.key) view.key(n.slice(2), !!v); } else if (n in BTN) state.buttons[BTN[n]] = v; } };
  const clamp = v => Math.max(-1, Math.min(1, v));
  function keyOn(t, el) { if (t.el === el) return; if (t.el) keyOff(t); t.el = el; if (!el) return; if ('stay' in el.dataset) { const v = !el.classList.contains('on'); el.classList.toggle('on', v); press(el.dataset.b, v ? 1 : 0); return; } el.classList.add('on'); if (el.dataset.dir) dirs(); else if (el.dataset.b) press(el.dataset.b, 1); }
  function keyOff(t) { const el = t.el; t.el = null; if (!el || 'stay' in el.dataset) return; if ([...held.values()].some(o => o !== t && o.el === el)) return; el.classList.remove('on'); if (el.dataset.dir) dirs(); else if (el.dataset.b) press(el.dataset.b, 0); }
  const MOVE = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], down4 = [0, 0, 0, 0];
  function moveKeys() { if (!conf.moveKeys) return; const [x, y] = state.axes; [x < -.35, x > .35, y < -.45, y > .45].forEach((v, i) => { if (v === !!down4[i]) return; down4[i] = v; if (view.key) view.key((conf.moveKeys === true ? MOVE : conf.moveKeys)[i], v); }); }
  function dirs() { const d = new Set([...held.values()].map(t => t.el && t.el.dataset.dir).filter(Boolean)); state.axes[0] = d.has('right') - d.has('left'); state.axes[1] = d.has('down') - d.has('up'); for (const [n, b] of [['up', 'UP'], ['down', 'DOWN'], ['left', 'LEFT'], ['right', 'RIGHT']]) if (conf.dpad) state.buttons[BTN[b]] = d.has(n) ? 1 : 0; moveKeys(); }
  function stickMove(t, x, y) {
    const r = t.reach, kind = t.stick.dataset.stick, one = kind === 'x', ax = kind === 'aim' ? 2 : 0; let dx = x - t.cx, dy = one ? 0 : y - t.cy; const d = Math.hypot(dx, dy); if (d > r) { dx *= r / d; dy *= r / d; }
    t.nub.style.transform = `translate(${dx}px,${dy}px)`; const f = v => { const a = Math.abs(v / r); return a < .1 ? 0 : clamp(Math.sign(v) * (a - .1) / .86); };
    state.axes[ax] = f(dx); state.axes[ax + 1] = f(dy); if (ax) { if (t.stick.dataset.press) press(t.stick.dataset.press, 1); return; }
    moveKeys(); if (conf.dpad) { const q = (v, w) => v > .5 && Math.abs(v) >= Math.abs(w) * .6 ? 1 : 0; state.buttons[15] = q(state.axes[0], state.axes[1]); state.buttons[14] = q(-state.axes[0], state.axes[1]); state.buttons[13] = q(state.axes[1], state.axes[0]); state.buttons[12] = q(-state.axes[1], state.axes[0]); }
  }
  function stickOff(t) { t.stick.classList.remove('on'); t.nub.style.transform = ''; t.well.style.transform = ''; t.nub.style.translate = ''; if (t.stick.dataset.stick === 'aim') { state.axes[2] = state.axes[3] = 0; if (t.stick.dataset.press) press(t.stick.dataset.press, 0); return; } state.axes[0] = state.axes[1] = 0; moveKeys(); if (conf.dpad) for (const i of [12, 13, 14, 15]) state.buttons[i] = 0; }
  // Some engines only listen for a controller once they are up, so it says hello again when first used.
  let told = 0, toldAt = 0;
  function hello() { const n = performance.now(); if (!view.padOn || !view.onPad || told >= (conf.engine ? 6 : 1) || n - toldAt < 3000) return; told++; toldAt = n; view.onPad(true); }
  function down(t, e) {
    const el = e.target.closest('.p-key,.p-stick,.p-veil,.p-side'); if (!el) return; const o = { kind: 'dead', x: t.clientX, y: t.clientY }; held.set(t.identifier, o);
    if (el.classList.contains('p-veil')) {
      const r = el.getBoundingClientRect(); o.kind = 'view'; o.r = r; o.n = view.n = (view.n || 0) % 500 + 1; o.lx = o.x; o.ly = o.y; o.x0 = o.x; o.y0 = o.y; o.t0 = performance.now();
      if (conf.look === 'stick') { o.kind = 'look'; if (!swipe) swipe = o; } else if (view.touch) view.touch('down', o.n, o.x - r.left, o.y - r.top); return;
    }
    if ('exit' in el.dataset) { o.kind = 'exit'; o.el2 = el; el.classList.add('on'); return; }
    hello(); if (el.classList.contains('p-key')) { o.kind = 'key'; o.group = el.parentElement; keyOn(o, el); return; }
    const stick = el.classList.contains('p-stick') ? el : (el.classList.contains('p-l') || conf.look2) && box.classList.contains('is-play') && t.clientY > el.querySelector('.p-ctl').getBoundingClientRect().top ? el.querySelector('.p-stick') : null; if (!stick || [...held.values()].some(q => q !== o && q.stick === stick)) return;
    o.kind = 'stick'; o.stick = stick; o.well = stick.querySelector('.p-well'); o.nub = stick.querySelector('.p-nub'); stick.classList.add('on');
    // The stick comes to the thumb, as far as its corner allows.
    const w = o.well.getBoundingClientRect(), z = stick.getBoundingClientRect(), one = stick.dataset.stick === 'x'; let cx = w.left + w.width / 2, cy = w.top + w.height / 2;
    if (!one) { const gx = Math.max(z.left + w.width * .36, Math.min(z.right - w.width * .36, o.x)) - cx, gy = Math.max(z.top + w.height * .36, Math.min(z.bottom - w.height * .36, o.y)) - cy; o.well.style.transform = `translate(${gx}px,${gy}px)`; o.nub.style.translate = `${gx}px ${gy}px`; cx += gx; cy += gy; }
    o.cx = cx; o.cy = cy; o.reach = one ? Math.max(34, w.width / 2 - o.nub.offsetWidth / 2) : w.width * .36; stickMove(o, o.x, o.y);
  }
  function move(t) {
    const o = held.get(t.identifier); if (!o) return; o.x = t.clientX; o.y = t.clientY;
    if (o.kind === 'stick') stickMove(o, o.x, o.y);
    else if (o.kind === 'key') { const e = document.elementFromPoint(o.x, o.y), k = e && e.closest('.p-key'); if (k && k.parentElement === o.group) keyOn(o, k); else if (!k && o.el && !o.group.classList.contains('p-arrows')) { const r = o.el.getBoundingClientRect(); if (o.x < r.left - 36 || o.x > r.right + 36 || o.y < r.top - 36 || o.y > r.bottom + 36) keyOn(o, null); } }
    else if (o.kind === 'view') { if (view.touch) view.touch('move', o.n, o.x - o.r.left, o.y - o.r.top); }
  }
  function up(t, kind) {
    const o = held.get(t.identifier); if (!o) return; held.delete(t.identifier);
    if (o.kind === 'stick') stickOff(o); else if (o.kind === 'key') keyOff(o);
    else if (o.kind === 'view') { if (view.touch) view.touch(kind, o.n, o.x - o.r.left, o.y - o.r.top); }
    else if (o.kind === 'look') { if (swipe === o) { swipe = null; state.axes[2] = state.axes[3] = 0; } if (kind === 'up' && view.touch && Math.hypot(o.x - o.x0, o.y - o.y0) < 10 && performance.now() - o.t0 < 500) { view.touch('down', o.n, o.x - o.r.left, o.y - o.r.top); view.touch('up', o.n, o.x - o.r.left, o.y - o.r.top); } }
    else if (o.kind === 'exit') { o.el2.classList.remove('on'); const r = o.el2.getBoundingClientRect(); if (kind === 'up' && o.x > r.left - 10 && o.x < r.right + 10 && o.y > r.top - 10 && o.y < r.bottom + 10 && exit) { if (box.classList.contains('is-play') && !o.el2.classList.contains('sure')) { const b = o.el2; b.classList.add('sure'); b.innerHTML = '<b>Leave?</b>'; clearTimeout(sure); sure = setTimeout(() => { b.classList.remove('sure'); b.innerHTML = ICON.back; }, 2600); } else exit(); } }
  }
  function letGo() { for (const [id] of [...held]) { const o = held.get(id); if (o && o.kind !== 'exit') { up({ identifier: id }, 'cancel'); } } state.axes.fill(0); state.buttons.fill(0); if (box) for (const e of box.querySelectorAll('[data-stay].on')) e.classList.remove('on'); }
  // A swipe over the picture turns the camera as far as the finger travels.
  function turn() { spin = frame ? requestAnimationFrame(turn) : 0; if (!swipe) return; const g = (conf.sens || 1) / 11, f = v => { const a = clamp(v * g); return Math.abs(a) < .02 ? 0 : Math.sign(a) * (.16 + Math.abs(a) * .84); }; const k = .5; swipe.vx = (swipe.vx || 0) * k + (swipe.x - swipe.lx) * (1 - k); swipe.vy = (swipe.vy || 0) * k + (swipe.y - swipe.ly) * (1 - k); swipe.lx = swipe.x; swipe.ly = swipe.y; state.axes[2] = f(swipe.vx); state.axes[3] = f(swipe.vy); }

  /* ---------- showing and hiding ---------- */
  const bare = () => { try { return !!conf.noDeck || [...(navigator.getGamepads ? navigator.getGamepads() : [])].some(p => p && p.connected); } catch (e) { return !!conf.noDeck; } };
  view.playing = p => { if (!box || !frame) return; const b = bare(), s = p && !b; if (s === shown) return; shown = s; if (!s) letGo(); box.classList.toggle('is-play', s); if (s) fit(); if (!conf.noPad && !view.padOn && s) { view.padOn = true; if (view.onPad) view.onPad(true); } else if (b && view.padOn) { view.padOn = false; if (view.onPad) view.onPad(false); } };
  view.ready = w => { if (frame && w !== frame.contentWindow && !conf.pages) return; shown = null; };

  view.open = (g, src, stage, leave) => {
    conf = deckOf(g.id); told = toldAt = 0; exit = leave; shown = null; view.padOn = false; letGo();
    box = document.createElement('div'); box.id = 'phone'; box.setAttribute('role', 'group');
    box.innerHTML = `<div class="p-view"><p class="p-wait"></p><div class="p-veil"></div></div>${conf.wide ? '<p class="p-turn">' + ICON.turn + 'Turn your phone for a bigger picture</p>' : ''}<div class="p-side p-l"></div><div class="p-side p-r"></div>`; box.querySelector('.p-wait').textContent = 'Starting ' + g.title; build(g.title); stage.append(box);
    box.classList.toggle('p-bare', !!conf.noDeck);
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
  if (on) { addEventListener('orientationchange', letGo); addEventListener('resize', () => setTimeout(fit, 60)); document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); }); document.addEventListener('gesturestart', e => e.preventDefault()); }
  return view;
})();
