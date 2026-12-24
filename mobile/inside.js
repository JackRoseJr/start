/* Phone view, the part that runs inside a game page. Produced by Jack Orville Rose Jr.
   The library (index.html, with mobile/shell.js) puts a phone's controls below or beside the game, never on top of it,
   and this file lets the game hear them: they arrive as an ordinary controller, which every game here understands.
   Put it first in the page's <head>:  <script src="../../mobile/inside.js" data-id="my-game"></script>
   On a computer, a tablet or anywhere without the library around it, it does nothing. */
(() => {
  const me = document.currentScript, id = me && me.dataset.id || '';
  const phone = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 500;
  if (!phone) return;

  // Opened straight from a link: go through the library, which has the controls.
  if (window === top) {
    if (id && me.src && /\/mobile\/inside\.js/.test(me.src) && /^https?:/.test(location.protocol) && (!location.search || location.search === '?library')) location.replace(new URL('../index.html#play=' + id, me.src).href);
    return;
  }
  let host = null;
  try { for (let w = parent, n = 0; n < 5; w = w.parent, n++) { if (w.PhoneView) { host = w.PhoneView; break; } if (w === w.parent) break; } } catch (e) { return; }
  if (!host) return;
  const conf = host.config(id) || {};
  document.documentElement.classList.add('phone-view');

  /* ---------- the picture ---------- */
  // Phones report three dots to the pixel. Two look the same at arm's length and cost less than half as much to draw.
  const cap = conf.dpr || 2;
  if (devicePixelRatio > cap) try { Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => cap }); } catch (e) { /* stays as it is */ }

  // Some engines put their own buttons on the picture as soon as they see a touch screen.
  if (conf.mouse) for (let o = window; o; o = Object.getPrototypeOf(o)) for (const k of ['ontouchstart', 'ontouchend', 'ontouchmove', 'ontouchcancel']) try { delete o[k]; } catch (e) { /* cannot be hidden */ }

  /* ---------- the look ---------- */
  const css = document.createElement('style');
  css.textContent = `html.phone-view,html.phone-view body{-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
/* Where the controller is: --phone-b is how high it reaches when upright, --phone-l and --phone-r how far in from each side when sideways. */
html.phone-view{--phone-b:calc(var(--phone-bottom,0px) + 200px);--phone-l:8px;--phone-r:8px}
@media (orientation:landscape){html.phone-view{--phone-b:8px;--phone-l:calc(var(--phone-left,0px) + 112px);--phone-r:calc(var(--phone-right,0px) + ${conf.look2 || conf.aim ? 244 : 134}px)}}
html.phone-view .phone-hud{left:var(--phone-left,0px)!important;right:var(--phone-right,0px)!important;top:var(--phone-top,0px)!important;width:auto!important}
html.phone-view .phone-hush{visibility:hidden!important}html.phone-view .phone-gone{display:none!important}
html.phone-view canvas,html.phone-view button{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
html.phone-view button,html.phone-view a,html.phone-view select,html.phone-view label{touch-action:manipulation}
${conf.zoomInputs === false ? '' : 'html.phone-view input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]),html.phone-view textarea,html.phone-view select{font-size:max(16px,1em)}'}
${conf.hide ? `html.phone-view :is(${conf.hide}){display:none!important}` : ''}
${conf.touch ? `html.phone-view :is(${conf.touch}),html.phone-view :is(${conf.touch}) *{visibility:hidden!important;pointer-events:none!important}` : ''}
${conf.hidePlay ? `html.phone-play :is(${conf.hidePlay}){display:none!important}` : ''}
${conf.css || ''}`;
  const addCss = () => { (document.head || document.documentElement).appendChild(css); };
  addCss(); addEventListener('DOMContentLoaded', addCss);   // last in line, so it wins

  // The library measures the notch and the home bar and passes them on, so they are right in every browser.
  const ENV = /(?:env|constant)\(\s*safe-area-inset-(top|right|bottom|left)\s*(?:,[^()]*)?\)/g, done = new WeakSet();
  let knows = !!conf.safe;
  // Lettering keeps clear of the notch and of the small keys down the two edges. A game that never thought about either has its
  // display drawn in; if that cannot be done, the whole picture is kept just clear of the notch.
  let told = '', hud = null;
  const tell = () => {
    const v = host.insets(), s = v.join(); if (s !== told) { told = s; ['top', 'right', 'bottom', 'left'].forEach((k, n) => document.documentElement.style.setProperty('--phone-' + k, v[n] + 'px')); }
    if (!knows && !hud && typeof conf.play === 'string') for (const e of document.querySelectorAll(conf.play)) { const c = getComputedStyle(e), r = e.getBoundingClientRect(); if (/fixed|absolute/.test(c.position) && r.width >= innerWidth * .97 && r.height >= innerHeight * .9 && ![...e.children].some(x => getComputedStyle(x).position === 'fixed')) { hud = e; e.classList.add('phone-hud'); } }
    host.shy(!knows && !hud);
  };
  const flat = rules => { for (const r of rules) { if (r.style && r.style.cssText.includes('safe-area-inset')) { if (!conf.shy && !/#sd|\.phone/.test(r.selectorText || '')) knows = true; r.style.cssText = r.style.cssText.replace(ENV, 'var(--phone-$1,0px)'); } if (r.cssRules && r.cssRules.length) flat(r.cssRules); } };
  const sweep = () => { for (const s of document.styleSheets) { if (done.has(s)) continue; try { const r = s.cssRules; if (!r.length) continue; done.add(s); flat(r); } catch (e) { done.add(s); } } };
  let due = 0; const later = () => { if (!due) due = setTimeout(() => { due = 0; sweep(); }, 30); };
  new MutationObserver(m => { for (const x of m) for (const n of x.addedNodes) if (n.nodeName === 'STYLE' || n.nodeName === 'LINK') { later(); n.addEventListener('load', later); return; } }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('DOMContentLoaded', () => { sweep(); tell(); }); addEventListener('load', () => { sweep(); tell(); }); addEventListener('resize', () => { tell(); setTimeout(tell, 350); }); setInterval(() => { if (!document.hidden && document.body) tell(); }, 900);

  // Games greet a controller with a message. On a phone there is none to greet, so for a moment that message stays unseen.
  const GREET = /^\W*(controller (ready|connected|found|on\b)|gamepad (ready|connected)|WASD\b)/i, quiet = new Set();
  const hushOne = n => { const e = n && (n.nodeType === 3 ? n.parentElement : n.nodeType === 1 ? n : null); if (!e || e === document.body || quiet.has(e)) return; const t = (e.textContent || '').trim(); if (t.length < 260 && GREET.test(t)) { quiet.add(e); e.classList.add('phone-hush'); const w = setInterval(() => { if (!e.isConnected || !GREET.test((e.textContent || '').trim())) { clearInterval(w); quiet.delete(e); e.classList.remove('phone-hush'); } }, 150); } };
  let ears = null, earsOff = 0;
  const hush = () => { if (!ears && document.body) { for (const e of document.querySelectorAll('div,p,span,small,li')) if (e.children.length < 4) hushOne(e); ears = new MutationObserver(m => { for (const x of m) { hushOne(x.target); for (const n of x.addedNodes) hushOne(n); } }); ears.observe(document.body, { childList: true, subtree: true, characterData: true }); } clearTimeout(earsOff); earsOff = setTimeout(() => { if (ears) ears.disconnect(); ears = null; }, 5000); };

  // An iPhone has no full screen for pages, so a button for it would do nothing.
  const canFull = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen, FULL = /^[^a-z]*(go |enter )?full[ -]?screen[^a-z]*(on|off)?[^a-z]*(f|f11)?$/i;
  const noFull = () => { for (const b of document.querySelectorAll('button,a,[role=button]')) if (!b.classList.contains('phone-gone') && b.textContent.length < 40 && (FULL.test(b.textContent.trim()) || !/[a-z]{3}/i.test(b.textContent) && FULL.test((b.getAttribute('aria-label') || b.title || '').trim()))) b.classList.add('phone-gone'); };
  if (!canFull) { addEventListener('load', noFull); setInterval(() => { if (!document.hidden) noFull(); }, 1500); }

  /* ---------- the controller ---------- */
  const real = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [], seen = () => { try { return [...real()].filter(p => p && p.connected); } catch (e) { return []; } };
  const pad = () => { const s = host.state, now = performance.now(); return { id: 'Phone controls (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', timestamp: now, axes: s.axes.slice(), buttons: s.buttons.map(v => ({ pressed: v > .1, touched: v > 0, value: v })), vibrationActuator: null, hapticActuators: [] }; };
  if (!conf.noPad) {
    // A real controller always comes first.
    const get = () => { const r = seen(); return r.length ? [...r, null, null, null].slice(0, 4) : host.padOn ? [pad(), null, null, null] : [null, null, null, null]; };
    try { Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: get }); } catch (e) { navigator.getGamepads = get; }
    host.onPad = on => { const e = new Event(on ? 'gamepadconnected' : 'gamepaddisconnected'); e.gamepad = pad(); hush(); dispatchEvent(e); };
  }
  // The game keeps running while a thumb is on the controls outside its frame.
  Document.prototype.hasFocus = () => !document.hidden;
  addEventListener('blur', e => { if (e.target === window && !document.hidden) e.stopImmediatePropagation(); }, true);

  /* ---------- touches on the picture, passed in by the shell ---------- */
  const caps = new Map(), P = Element.prototype, set = P.setPointerCapture, rel = P.releasePointerCapture, has = P.hasPointerCapture;
  P.setPointerCapture = function (n) { if (n >= 9000) { caps.set(n, this); return; } try { set.call(this, n); } catch (e) { /* the finger has already gone */ } };
  P.releasePointerCapture = function (n) { if (n >= 9000) { caps.delete(n); return; } try { rel.call(this, n); } catch (e) { /* same */ } };
  P.hasPointerCapture = function (n) { return n >= 9000 ? caps.get(n) === this : has.call(this, n); };
  const live = new Map(), at = (x, y) => document.elementFromPoint(x, y) || document.body;
  const ptr = (type, t, el, up) => (caps.get(t.pid) || el).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, pointerId: t.pid, pointerType: 'touch', isPrimary: t.first, clientX: t.x, clientY: t.y, screenX: t.x, screenY: t.y, movementX: t.x - t.lx, movementY: t.y - t.ly, button: type === 'pointermove' ? -1 : 0, buttons: up ? 0 : 1, pressure: up ? 0 : .5, width: 20, height: 20 }));
  const tch = (type, t, end) => { if (typeof Touch !== 'function' || typeof TouchEvent !== 'function') return true; try { const mk = q => new Touch({ identifier: q.pid, target: q.el, clientX: q.x, clientY: q.y, pageX: q.x + scrollX, pageY: q.y + scrollY, screenX: q.x, screenY: q.y, radiusX: 10, radiusY: 10, force: .5 }), all = [...live.values()].filter(q => !(end && q === t)).map(mk); return t.el.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, touches: all, targetTouches: all.filter(q => q.target === t.el), changedTouches: [mk(t)] })); } catch (e) { return true; } };
  const mse = (type, t, el, b) => el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, clientX: t.x, clientY: t.y, screenX: t.x, screenY: t.y, button: 0, buttons: b, detail: 1 }));
  // The one finger that is the mouse. A real mouse sends each move twice, as a pointer event and as a mouse event, and engines
  // differ in which they follow: Godot takes its buttons from one and its moves from the other. iPhones leave out how far it moved.
  let held = null, hand = null;
  const act = (what, t, el, b) => {
    const dx = t.x - t.lx, dy = t.y - t.ly, e = new PointerEvent('pointer' + what, { bubbles: true, cancelable: true, composed: true, view: window, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: t.x, clientY: t.y, screenX: t.x, screenY: t.y, movementX: dx, movementY: dy, button: what === 'down' || what === 'up' ? 0 : -1, buttons: b, pressure: b ? .5 : 0 });
    if (e.movementX !== dx || e.movementY !== dy) try { Object.defineProperty(e, 'movementX', { value: dx }); Object.defineProperty(e, 'movementY', { value: dy }); } catch (x) { /* cannot be told */ }
    el.dispatchEvent(e); mse('mouse' + what, t, el, b);
  };
  const rolls = el => { for (; el && el !== document.body; el = el.parentElement) if (el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return el; return null; };
  host.touch = (kind, n, x, y) => {
    if (conf.mouse) {
      if (kind === 'down') { if (held !== null) return; held = n; const t = hand = { x, y, lx: x, ly: y }, el = at(x, y); act('over', t, el, 0); act('move', t, el, 0); act('down', t, el, 1); return; }
      if (n !== held) return; const t = hand, el = at(x, y); t.lx = t.x; t.ly = t.y; t.x = x; t.y = y;
      if (kind === 'move') { act('move', t, el, 1); return; }
      held = null; act('up', t, el, 0); if (kind === 'up') mse('click', t, el, 0); return;
    }
    if (kind === 'down') {
      const el = at(x, y), t = { pid: 9000 + n, el, x, y, lx: x, ly: y, x0: x, y0: y, t0: performance.now(), first: !live.size, roll: rolls(el) }; live.set(n, t);
      ptr('pointerover', t, el); ptr('pointerdown', t, el); t.ok = tch('touchstart', t); return;
    }
    const t = live.get(n); if (!t) return;
    if (kind === 'move') { t.lx = t.x; t.ly = t.y; t.x = x; t.y = y; if (Math.hypot(x - t.x0, y - t.y0) > 10) t.moved = true; if (t.roll && t.moved) t.roll.scrollTop -= t.y - t.ly; ptr('pointermove', t, t.el); tch('touchmove', t); return; }
    t.lx = t.x; t.ly = t.y; ptr(kind === 'up' ? 'pointerup' : 'pointercancel', t, t.el, true); const ok = tch(kind === 'up' ? 'touchend' : 'touchcancel', t, true); live.delete(n); caps.delete(t.pid);
    if (kind === 'up' && !t.moved && t.ok && ok && performance.now() - t.t0 < 700) { const el = at(t.x, t.y); mse('mousemove', t, el, 0); mse('mousedown', t, el, 1); mse('mouseup', t, el, 0); mse('click', t, el, 0); }
  };
  // A key on the deck can stand in for a button the game draws on its picture.
  host.click = sel => { for (const e of document.querySelectorAll(sel)) if (e.click) { e.click(); return; } };
  host.say = name => dispatchEvent(new Event(name));
  host.wheel = by => { const c = at(innerWidth / 2, innerHeight / 2); c.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, view: window, deltaY: by, clientX: innerWidth / 2, clientY: innerHeight / 2 })); };
  host.key = (code, down) => {
    let doc = document, win = window; if (conf.frame) try { const f = document.querySelector(conf.frame); if (f && f.contentDocument && f.contentDocument.body) { doc = f.contentDocument; win = f.contentWindow; } } catch (e) { /* not ours to reach */ }
    const k = /^Key/.test(code) ? code.slice(3).toLowerCase() : /^Digit/.test(code) ? code.slice(5) : { Space: ' ', ShiftLeft: 'Shift', ControlLeft: 'Control', BracketLeft: '[', BracketRight: ']', Slash: '/', Semicolon: ';', Minus: '-', Equal: '=' }[code] || code;
    const n = /^Key/.test(code) ? code.charCodeAt(3) : /^Digit/.test(code) ? code.charCodeAt(5) : { Space: 32, ShiftLeft: 16, ControlLeft: 17, Escape: 27, Enter: 13, Tab: 9, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[code] || 0;
    const e = new win.KeyboardEvent(down ? 'keydown' : 'keyup', { bubbles: true, cancelable: true, composed: true, view: win, code, key: k, shiftKey: code === 'ShiftLeft' && down }); for (const p of ['keyCode', 'which']) Object.defineProperty(e, p, { get: () => n });
    (doc.activeElement || doc.body || doc).dispatchEvent(e);
  };

  /* ---------- playing, or in a menu? ---------- */
  const seenEl = e => { if (!e.isConnected) return false; const r = e.getBoundingClientRect(); if ((r.width < 2 || r.height < 2) && getComputedStyle(e).display !== 'none') return [...e.children].some(seenEl); if (r.width < 2 || r.height < 2 || r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight) return false; for (let q = e; q && q !== document; q = q.parentElement) { const s = getComputedStyle(q); if (s.display === 'none' || s.opacity < .05) return false; if (q === e && s.visibility === 'hidden') return false; } return true; };
  const laid = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).display !== 'none'; };
  const any = sel => { for (const e of document.querySelectorAll(sel)) if (seenEl(e)) return true; return false; };
  const stage = e => { if (!e) return false; if (e === document.body || e === document.documentElement || e.nodeName === 'CANVAS') return true; const r = e.getBoundingClientRect(); if (r.width * r.height < innerWidth * innerHeight * .8) return false; if (e.querySelector('canvas')) return true; const s = getComputedStyle(e); return s.backgroundImage === 'none' && /^rgba\(.*, 0(\.0\d*)?\)$|^transparent$/.test(s.backgroundColor) && ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()); };
  const guess = () => { let n = 0; for (const [x, y] of [[.5, .5], [.5, .34], [.3, .6], [.7, .6], [.5, .75]]) if (stage(document.elementFromPoint(innerWidth * x, innerHeight * y))) n++; return n >= 4; };
  const playing = () => { try { if (typeof conf.play === 'function') return !!conf.play(window, document, any); if (conf.play && !document.querySelector(conf.play)) return !(conf.menu && any(conf.menu)) && guess(); if (conf.play && !any(conf.play)) return false; if (conf.menu && any(conf.menu)) return false; if (conf.touch && ![...document.querySelectorAll(conf.touch)].some(laid)) return false; if (conf.play || conf.menu || conf.touch) return true; return guess(); } catch (e) { return false; } };
  host.probe = { any, seenEl, playing, window };
  host.ready(window, conf);
  let last = null, since = 0;
  setInterval(() => { if (document.hidden) return; const p = document.body && document.readyState !== 'loading' ? playing() : false, now = performance.now(); if (p !== last) { last = p; since = now; } if (now - since >= (p ? 220 : 90)) { document.documentElement.classList.toggle('phone-play', p); host.playing(p); } }, 80);
})();
