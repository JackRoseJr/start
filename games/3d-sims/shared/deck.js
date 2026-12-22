/* Sim deck: the menu, controller, picture settings and photo button shared by the 3D simulators.
   Produced by Jack Orville Rose Jr.
   SimDeck.init({title, version, accent, corner, pad, help, items, look, ...}) — see each simulator's own upgrade file. */
(function (g) {
'use strict';
const D = g.SimDeck = {};
const qs = new URLSearchParams(location.search);
const LIB = qs.has('library') || (g.parent !== g && (() => { try { return !!g.parent.location.href; } catch (e) { return false; } })());
const store = { get(k, d) { try { const v = localStorage.getItem('simdeck.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('simdeck.' + k, JSON.stringify(v)); } catch (e) {} } };
D.store = store;
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let O = {}, root, box, btn, open = false, cur, cx = 0, cy = 0, padSeen = false, lastPad = 0;

const CSS = `
#sd-btn{position:fixed;z-index:2147482000;width:40px;height:40px;padding:0;border:1px solid rgba(255,255,255,.22);background:rgba(12,15,19,.78);color:#fff;cursor:pointer;display:grid;place-items:center;border-radius:0!important;-webkit-tap-highlight-color:transparent}
#sd-btn:hover,#sd-btn:focus-visible{background:var(--sd);color:#101214;outline:none}
#sd-btn svg{width:20px;height:20px;display:block}
#sd{position:fixed;inset:0;z-index:2147482500;display:none;background:linear-gradient(90deg,rgba(7,9,12,.95) 0,rgba(7,9,12,.88) 420px,rgba(7,9,12,.45));color:#f2f3f5;font:16px/1.4 "Barlow","Archivo",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left}
#sd.on{display:block}
#sd *{box-sizing:border-box;border-radius:0!important}
#sd-in{height:100%;overflow:auto;padding:max(26px,5vh) clamp(18px,4vw,56px) 30px;width:min(560px,100%)}
#sd h2{font-size:clamp(28px,5vw,42px);line-height:1.02;margin:0 0 4px;font-weight:800;letter-spacing:-.01em;color:#fff}
#sd .v{color:var(--sd);font-weight:600;margin:0 0 20px;font-size:14px}
#sd .mi{display:block;width:100%;text-align:left;border:0;border-left:3px solid transparent;background:none;color:#e8eaed;font-weight:600;font-size:19px;line-height:1.2;font-family:inherit;padding:11px 14px;min-height:46px;cursor:pointer}
#sd .mi small{display:block;font-weight:400;font-size:13px;color:#a9b0b8;margin-top:2px}
#sd .mi:hover,#sd .mi:focus-visible{background:rgba(255,255,255,.09);border-left-color:var(--sd);outline:none;color:#fff}
#sd .mi.pri{color:var(--sd)}
#sd .seg{display:flex;flex-wrap:wrap;gap:6px;padding:4px 14px 12px 17px}
#sd .seg button{border:1px solid rgba(255,255,255,.25);background:none;color:#e8eaed;font-weight:600;font-size:14px;line-height:1;font-family:inherit;padding:0 14px;min-height:40px;cursor:pointer}
#sd .seg button[aria-pressed=true]{background:var(--sd);color:#101214;border-color:var(--sd)}
#sd .seg button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#sd .lb{padding:12px 14px 2px 17px;font-size:14px;color:#a9b0b8}
#sd table{border-collapse:collapse;width:100%;font-size:14px;margin:8px 0 14px}
#sd td,#sd th{text-align:left;padding:7px 10px 7px 0;border-bottom:1px solid rgba(255,255,255,.13);vertical-align:top;background:none;color:inherit}
#sd th{color:#a9b0b8;font-weight:600}
#sd .cr{font-size:13px;color:#a9b0b8;margin-top:18px;padding-left:17px}
#sd-cur{position:fixed;left:0;top:0;z-index:2147483600;width:26px;height:26px;margin:-4px 0 0 -4px;pointer-events:none;display:none;filter:drop-shadow(0 1px 3px #000)}
#sd-tip{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;background:rgba(10,12,15,.92);color:#fff;font:600 14px/1.35 system-ui,sans-serif;padding:9px 14px;border-left:3px solid var(--sd);max-width:min(640px,92vw);pointer-events:none;opacity:0;transition:opacity .25s}
#sd-tip.on{opacity:1}
#sd-pick{position:fixed;inset:0;z-index:2147483100;display:none;place-items:center;background:rgba(5,7,9,.72)}
#sd-pick.on{display:grid}
#sd-pick>div{width:min(520px,94vw);max-height:82vh;overflow:auto;background:#14181d;border-top:3px solid var(--sd);padding:8px}
#sd-pick button{display:block;width:100%;text-align:left;background:none;border:0;color:#eef0f2;font:600 16px/1.3 system-ui,sans-serif;padding:10px 12px;cursor:pointer}
#sd-pick button[aria-selected=true]{color:var(--sd)}#sd-pick button:hover,#sd-pick button:focus-visible{background:rgba(255,255,255,.12);outline:none}
#sd-flash{position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:2147483500;transition:opacity .45s}
.sd-photo #sd-btn,.sd-photo #sd-cur{visibility:hidden}
@media (prefers-reduced-motion:reduce){#sd-tip,#sd-flash{transition:none}}
@media (max-width:640px){#sd{background:rgba(7,9,12,.95)}#sd .mi{font-size:17px;padding:9px 12px;min-height:44px}}
@media print{#sd-btn,#sd,#sd-tip{display:none!important}}`;

const ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h14M3 10h14M3 15h14"/></svg>';
const POS = { tl: 'left:10px;top:10px', tr: 'right:10px;top:10px', bl: 'left:10px;bottom:10px', br: 'right:10px;bottom:10px' };

D.leave = function () {
  try { O.onLeave && O.onLeave(); } catch (e) {}
  if (g.parent !== g && qs.has('library')) { g.parent.postMessage({ type: 'library:exit' }, location.origin); return; }
  location.href = new URL(O.home || '../../../index.html', location.href).href;
};
let tipT = 0;
D.tip = function (t, ms) { const e = document.getElementById('sd-tip'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => e.classList.remove('on'), ms || 3600); };

/* ---------- menu ---------- */
let page = 'main';
function mi(label, sub, fn, pri) { const b = el('button', 'mi' + (pri ? ' pri' : '')); b.type = 'button'; b.textContent = label; if (sub) b.append(el('small', '', sub)); b.onclick = fn; return b; }
function draw() {
  box.innerHTML = '';
  box.append(el('h2', '', page === 'help' ? 'Controls' : O.title));
  if (page === 'help') {
    const t = el('table'), h = el('tr'); ['', 'Controller', 'Keyboard and mouse'].forEach(x => h.append(el('th', '', x))); t.append(h);
    (O.help || []).forEach(r => { const tr = el('tr'); r.forEach(x => tr.append(el('td', '', x))); t.append(tr); });
    box.append(t, mi('Back', '', () => { page = 'main'; draw(); }, true));
  } else {
    box.append(el('p', 'v', O.version || ''));
    box.append(mi(O.resume || 'Resume', '', () => D.close(), true));
    (typeof O.items === 'function' ? O.items() : O.items || []).forEach(i => { if (i.seg) seg(i); else box.append(mi(i.label, i.sub, () => { if (!i.stay) D.close(); i.fn(); if (i.stay) draw(); })); });
    if (O.help) box.append(mi('Controls', '', () => { page = 'help'; draw(); }));
    if (O.shot) box.append(mi('Take a photo', 'Saves the view without the buttons', () => { D.close(); setTimeout(D.photo, 60); }));
    if (O.quality) seg({ label: 'Picture quality', seg: [['auto', 'Automatic'], ['high', 'High'], ['medium', 'Medium'], ['low', 'Low']], get: () => D.quality, set: v => D.setQuality(v) });
    if (document.fullscreenEnabled) box.append(mi(document.fullscreenElement ? 'Leave full screen' : 'Full screen', '', () => { D.close(); document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }));
    box.append(mi('Back to the library', '', D.leave));
    box.append(el('p', 'cr', 'Produced by Jack Orville Rose Jr'));
  }
  const f = box.querySelector('.mi'); f && f.focus({ preventScroll: true });
}
function seg(i) {
  box.append(el('div', 'lb', i.label)); const s = el('div', 'seg'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', i.label);
  i.seg.forEach(([v, l]) => { const b = el('button', '', l); b.type = 'button'; b.setAttribute('aria-pressed', String(i.get() === v)); b.onclick = () => { i.set(v); [...s.children].forEach((c, k) => c.setAttribute('aria-pressed', String(i.seg[k][0] === i.get()))); }; s.append(b); });
  box.append(s);
}
D.open = function (p) { if (open) return; open = true; page = p || 'main'; try { document.pointerLockElement && document.exitPointerLock(); } catch (e) {} root.classList.add('on'); draw(); try { O.onPause && O.onPause(true); } catch (e) {} };
D.close = function () { if (!open) return; open = false; root.classList.remove('on'); try { O.onPause && O.onPause(false); } catch (e) {} btn.blur(); };
Object.defineProperty(D, 'isOpen', { get: () => open });

/* ---------- picture quality: automatic mode lowers the resolution until the picture is smooth ---------- */
D.quality = store.get('quality', 'auto');
let ratio = 1, auto = 1, acc = 0, n = 0, settle = 0;
const cap = () => Math.min(g.devicePixelRatio || 1, 2);
D.setQuality = function (q) { D.quality = q; store.set('quality', q); auto = 1; settle = 0; apply(); };
function apply() { ratio = D.quality === 'high' ? cap() : D.quality === 'medium' ? Math.min(cap(), 1) : D.quality === 'low' ? .6 : Math.max(.5, Math.min(cap(), 1.6) * auto); try { O.quality && O.quality(ratio, D.quality === 'auto' ? (auto < .8 ? 'low' : 'medium') : D.quality); } catch (e) { console.warn(e); } }
function measure(dt) {
  if (D.quality !== 'auto' || !O.quality || open || document.hidden) return;
  if (dt > .5) return; settle += dt; if (settle < 2.5) return; acc += dt; n++;
  if (acc < 2) return; const f = n / acc; acc = n = 0;
  if (f < 33 && auto > .4) { auto = Math.max(.4, auto * .8); apply(); settle = 1; } else if (f > 57 && auto < 1 && !D._up) { auto = Math.min(1, auto * 1.12); D._up = 1; apply(); settle = 1; }
}

/* ---------- photo ---------- */
D.photo = function () {
  let c = null; try { c = O.shot && O.shot(); } catch (e) { console.warn(e); } if (!c) return;
  const f = document.getElementById('sd-flash'); f.style.transition = 'none'; f.style.opacity = .85; requestAnimationFrame(() => { f.style.transition = ''; f.style.opacity = 0; });
  const out = document.createElement('canvas'); out.width = c.width; out.height = c.height; out.getContext('2d').drawImage(c, 0, 0);
  out.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = (O.file || O.title).replace(/[^\w]+/g, '-') + '-' + Date.now().toString(36) + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); D.tip('Photo saved to your downloads.'); }, 'image/png');
};

/* ---------- soft studio reflections for metal, plastic and glass (works in every three.js the simulators use) ---------- */
D.reflections = function (THREE, renderer, scene, o) {
  o = Object.assign({ sky: 0xdfe8f2, wall: 0x8f8a80, floor: 0x4a4038, lamp: 0xfff1d6, power: 1 }, o || {});
  const s = new THREE.Scene(), add = (c, k, sx, sy, sz, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide })); m.position.set(x, y, z); if (sx < 9) m.material.side = THREE.FrontSide; s.add(m); };
  add(o.wall, .55 * o.power, 10, 6, 10, 0, 0, 0); add(o.floor, .5 * o.power, 9, .1, 9, 0, -2.8, 0); add(o.sky, 1.1 * o.power, 9, .1, 9, 0, 2.9, 0);
  [[-3, -2.5], [0, -2.5], [3, -2.5], [-3, 2], [3, 2]].forEach(([x, z]) => add(o.lamp, 5 * o.power, 1.6, .1, .7, x, 2.7, z)); add(o.sky, 3.4 * o.power, .1, 2.4, 3, -4.8, .6, 0); add(o.lamp, 2 * o.power, 3, 2, .1, 1, .4, 4.8);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .035).texture; p.dispose(); s.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); if (scene) scene.environment = t; return t;
};

/* ---------- a small sound: soft clicks and chimes the simulators can share ---------- */
let AC;
D.chime = function (notes, vol) { try { AC = AC || new (g.AudioContext || g.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); (notes || [523, 659, 784]).forEach((f, i) => { const o = AC.createOscillator(), a = AC.createGain(), t = AC.currentTime + i * .085; o.type = 'triangle'; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(vol || .12, t + .012); a.gain.exponentialRampToValueAtTime(.0004, t + .55); o.connect(a).connect(AC.destination); o.start(t); o.stop(t + .6); }); } catch (e) {} };

/* ---------- controller ----------
   Pointer mode: the left stick moves a pointer that works every button, list and slider on the page.
   Walk mode (pad.walk): sticks walk and look; the pointer comes back by itself whenever pad.ui() says a panel is open. */
const down = {}, held = new Set();
let dragEl = null, rs = null, look = { x: 0, y: 0 }, magnet = 0;
const PICKABLE = 'button,a[href],select,input,textarea,summary,label,[role=button],[role=tab],[data-pad],[onclick]';
function fire(t, type, x, y, buttons, btnNo) { const o = { bubbles: true, cancelable: true, composed: true, view: g, clientX: x, clientY: y, screenX: x, screenY: y, button: btnNo || 0, buttons: buttons || 0, pointerId: 77, pointerType: 'mouse', isPrimary: true }; const C = type.startsWith('pointer') ? PointerEvent : type === 'wheel' ? WheelEvent : MouseEvent; const e = new C(type, o); e.simdeck = true; t.dispatchEvent(e); return e; }
const at = (x, y) => document.elementFromPoint(clamp(x, 0, innerWidth - 1), clamp(y, 0, innerHeight - 1)) || document.body;
function key(k, code, dn) { const e = new KeyboardEvent(dn ? 'keydown' : 'keyup', { key: k, code, bubbles: true, cancelable: true }); try { Object.defineProperty(e, 'keyCode', { value: { Escape: 27, Enter: 13, ' ': 32 }[k] || k.toUpperCase().charCodeAt(0) }); } catch (x) {} (document.activeElement && document.activeElement !== document.body && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) ? document.activeElement : document.body).dispatchEvent(e); }
D.tapKey = function (k, code) { key(k, code || (k.length === 1 ? 'Key' + k.toUpperCase() : k), true); setTimeout(() => key(k, code || (k.length === 1 ? 'Key' + k.toUpperCase() : k), false), 60); };
function hold(k, code, on) { if (on === held.has(k)) return; on ? held.add(k) : held.delete(k); key(k, code, on); }
function pickSelect(s) {
  const w = document.getElementById('sd-pick'), b = w.firstElementChild; b.innerHTML = '';
  [...s.options].forEach((o, i) => { if (o.disabled) return; const x = el('button', '', o.textContent); x.setAttribute('aria-selected', String(i === s.selectedIndex)); x.onclick = () => { s.selectedIndex = i; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); w.classList.remove('on'); }; b.append(x); });
  w.classList.add('on'); w.onclick = e => { if (e.target === w) w.classList.remove('on'); }; const c = b.querySelector('[aria-selected=true]') || b.firstChild; if (c) { c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); cx = r.left + 60; cy = r.top + r.height / 2; }
}
function press() {
  const t = at(cx, cy); dragEl = t; fire(t, 'pointerdown', cx, cy, 1); fire(t, 'mousedown', cx, cy, 1);
  const r = t.closest && t.closest('input[type=range]'); if (r) setRange(r, cx);
}
function setRange(r, x) { const b = r.getBoundingClientRect(), f = clamp((x - b.left - 8) / (b.width - 16), 0, 1), mn = +(r.min || 0), mx = +(r.max || 100), st = +(r.step || 1) || (mx - mn) / 200; r.value = mn + Math.round(f * (mx - mn) / st) * st; r.dispatchEvent(new Event('input', { bubbles: true })); }
function release() {
  const t = dragEl; dragEl = null; if (!t) return; fire(t, 'pointerup', cx, cy, 0); fire(t, 'mouseup', cx, cy, 0);
  const e = at(cx, cy); if (!(e === t || t.contains(e) || e.contains(t))) return;
  const s = t.closest && t.closest('select'); if (s && !s.disabled) { pickSelect(s); return; }
  const r = t.closest && t.closest('input[type=range]'); if (r) { r.dispatchEvent(new Event('change', { bubbles: true })); return; }
  const f = t.closest && t.closest('input,textarea'); if (f) f.focus();
  fire(t, 'click', cx, cy, 0);
}
function scrollable(t, dy) { while (t && t !== document.documentElement) { const s = getComputedStyle(t); if (/(auto|scroll)/.test(s.overflowY) && t.scrollHeight > t.clientHeight + 2) return t; t = t.parentElement; } const d = document.scrollingElement; return d && d.scrollHeight > d.clientHeight + 2 && getComputedStyle(document.body).overflow !== 'hidden' ? d : null; }
function jump(dx, dy) { // D-pad: move to the nearest control that way
  let best = null, bd = 1e9; document.querySelectorAll(PICKABLE).forEach(e => { if (e.disabled) return; const r = e.getBoundingClientRect(); if (r.width < 6 || r.height < 6 || r.bottom < 0 || r.right < 0 || r.top > innerHeight || r.left > innerWidth) return; const x = r.left + r.width / 2, y = r.top + r.height / 2, ax = (x - cx) * dx + (y - cy) * dy; if (ax < 5) return; const off = Math.abs((x - cx) * dy) + Math.abs((y - cy) * dx), s = ax + off * 2.4; if (s < bd) { const t = at(x, y); if (!(e === t || e.contains(t))) return; bd = s; best = [x, y]; } });
  if (best) { cx = best[0]; cy = best[1]; magnet = .25; } else { const sc = scrollable(at(cx, cy)); if (sc && dy) sc.scrollTop += dy * 160; }
}
const dz = v => Math.abs(v) < .16 ? 0 : Math.sign(v) * (Math.abs(v) - .16) / .84;
function pads() { try { return [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter(p => p && p.connected); } catch (e) { return []; } }
function poll(dt) {
  if (!O.pad) return; const p = pads().find(p => p.buttons.length >= 10); if (!p) return;
  const b = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), v = i => p.buttons[i] ? p.buttons[i].value : 0, hit = i => { const x = b(i), w = down[i]; down[i] = x; return x && !w; }, up = i => down[i] && !b(i);
  const lx = dz(p.axes[0] || 0), ly = dz(p.axes[1] || 0), rx = dz(p.axes[2] || 0), ry = dz(p.axes[3] || 0);
  const any = lx || ly || rx || ry || p.buttons.some(x => x.pressed);
  if (any) { lastPad = performance.now(); if (!padSeen) { padSeen = true; cx = innerWidth / 2; cy = innerHeight / 2; document.documentElement.classList.add('sd-pad'); if (O.pad.hello) D.tip(O.pad.hello, 7000); O.pad.onSeen && O.pad.onSeen(); } }
  if (!padSeen) return;
  const own = typeof O.pad.own === 'function' ? O.pad.own() : O.pad.own;
  if (own && !open) { [8, 9].forEach(i => { const x = hit(i); if (x && i === 9 && O.pad.start !== false) D.open(); }); [0, 1, 2, 3, 4, 5, 10, 11, 12, 13, 14, 15].forEach(i => { down[i] = b(i); }); cur.style.display = 'none'; return; }
  const pick = document.getElementById('sd-pick').classList.contains('on');
  const walk = O.pad.walk && !open && !pick && !O.pad.ui();
  if (O.pad.start === false && !open) down[9] = b(9); else if (hit(9)) { open ? D.close() : D.open(); return; }
  if (walk) {
    cur.style.display = 'none'; hold('w', 'KeyW', ly < -.3); hold('s', 'KeyS', ly > .3); hold('a', 'KeyA', lx < -.3); hold('d', 'KeyD', lx > .3);
    if (O.pad.run) hold(O.pad.run[0], O.pad.run[1], b(10) || Math.hypot(lx, ly) > .97 && b(4));
    if (rx || ry) O.pad.look(rx * Math.abs(rx) * 1500 * dt, ry * Math.abs(ry) * 1100 * dt);
    const m = O.pad.map || {}; for (const i in m) { if (hit(+i)) typeof m[i] === 'function' ? m[i](true) : D.tapKey(m[i][0], m[i][1]); else if (down[i] === false && m[i].up) m[i].up(); }
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 12, 13, 14, 15].forEach(i => { if (!(i in m)) down[i] = b(i); }); return;
  }
  held.forEach(k => hold(k, 'Key' + k.toUpperCase(), false));
  const idle = performance.now() - lastPad > 6000; cur.style.display = idle ? 'none' : 'block';
  magnet = Math.max(0, magnet - dt); const over = at(cx, cy), hot = over.closest && over.closest(PICKABLE), sp = (hot ? 520 : 980) * dt, l = Math.hypot(lx, ly);
  if (l) { cx = clamp(cx + lx * (.35 + l * .65) * sp, 2, innerWidth - 3); cy = clamp(cy + ly * (.35 + l * .65) * sp, 2, innerHeight - 3); const t = dragEl || at(cx, cy); fire(t, 'pointermove', cx, cy, dragEl ? 1 : 0); fire(t, 'mousemove', cx, cy, dragEl ? 1 : 0); const r = dragEl && dragEl.closest && dragEl.closest('input[type=range]'); if (r) setRange(r, cx); }
  cur.style.transform = `translate(${cx}px,${cy}px)`; cur.style.color = hot ? 'var(--sd)' : '#fff';
  if (b(0) && !down[0]) press(); if (up(0)) release(); down[0] = b(0);
  if (hit(1)) { if (pick) document.getElementById('sd-pick').classList.remove('on'); else if (open) { page === 'help' ? (page = 'main', draw()) : D.close(); } else O.pad.back ? O.pad.back() : D.tapKey('Escape', 'Escape'); }
  const now = performance.now(); [[12, 0, -1], [13, 0, 1], [14, -1, 0], [15, 1, 0]].forEach(([i, x, y]) => { const t = 'r' + i; if (b(i)) { if (!down[i]) { rng(x) || jump(x, y); down[t] = now + 380; } else if (now > down[t]) { rng(x) || jump(x, y); down[t] = now + 110; } } down[i] = b(i); });
  const m = O.pad.keys || {}; if (!open && !pick) [2, 3, 4, 5, 8, 10, 11].forEach(i => { if (hit(i) && m[i]) typeof m[i] === 'function' ? m[i]() : D.tapKey(m[i][0], m[i][1]); }); else [2, 3, 4, 5, 8, 10, 11].forEach(i => { down[i] = b(i); });
  // right stick: scroll the panel under the pointer, or turn the 3D view
  const sc = scrollable(at(cx, cy)), view = O.pad.view && document.querySelector(O.pad.view);
  if (!open && view && !(sc && at(cx, cy) !== view && !view.contains(at(cx, cy)))) {
    if (rx || ry) { if (O.pad.turn) O.pad.turn(rx * 900 * dt, ry * 700 * dt); else { const r = view.getBoundingClientRect(); if (!rs) { rs = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; fire(view, 'pointerdown', rs.x, rs.y, 1); fire(view, 'mousedown', rs.x, rs.y, 1); } rs.x += rx * 620 * dt; rs.y += ry * 520 * dt; fire(view, 'pointermove', rs.x, rs.y, 1); fire(view, 'mousemove', rs.x, rs.y, 1); } }
    else if (rs) { fire(view, 'pointerup', rs.x, rs.y, 0); fire(view, 'mouseup', rs.x, rs.y, 0); rs = null; }
    const z = v(7) - v(6); if (Math.abs(z) > .1) { const r = view.getBoundingClientRect(), e = new WheelEvent('wheel', { deltaY: -z * 900 * dt, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true, cancelable: true }); view.dispatchEvent(e); }
  } else if (ry && sc) sc.scrollTop += ry * 1100 * dt;
}
function rng(x) { if (!x) return false; const t = at(cx, cy), r = t.closest && t.closest('input[type=range]'); if (!r) return false; const mn = +(r.min || 0), mx = +(r.max || 100), st = Math.max(+(r.step || 1) || 0, (mx - mn) / 50); r.value = clamp(+r.value + x * st, mn, mx); r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); return true; }

D.init = function (o) {
  O = Object.assign({ accent: '#f4b63f', corner: 'tl', file: '' }, o); if (root) return;
  const st = el('style'); st.textContent = CSS; document.head.append(st); document.documentElement.style.setProperty('--sd', O.accent);
  btn = el('button'); btn.id = 'sd-btn'; btn.type = 'button'; btn.title = 'Menu'; btn.setAttribute('aria-label', 'Menu'); btn.innerHTML = ICON; btn.style.cssText = O.at || POS[O.corner]; btn.onclick = () => D.open();
  root = el('div'); root.id = 'sd'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Menu'); box = el('div'); box.id = 'sd-in'; root.append(box); root.onclick = e => { if (e.target === root) D.close(); };
  cur = el('div'); cur.id = 'sd-cur'; cur.innerHTML = '<svg viewBox="0 0 26 26"><path d="M4 3l16 9-7 2-3 7z" fill="currentColor" stroke="#0b0d10" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const tip = el('div'); tip.id = 'sd-tip'; tip.setAttribute('role', 'status'); const pick = el('div'); pick.id = 'sd-pick'; pick.append(el('div')); const fl = el('div'); fl.id = 'sd-flash';
  document.body.append(btn, root, cur, tip, pick, fl); if (O.noButton) btn.style.display = 'none';
  addEventListener('keydown', e => {
    if (open) { if (e.key === 'Escape') { page === 'help' ? (page = 'main', draw()) : D.close(); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { const l = [...box.querySelectorAll('button')], i = l.indexOf(document.activeElement); l[(i + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length].focus(); } else if (!/^(Enter| |Tab|Shift)$/.test(e.key)) { e.stopImmediatePropagation(); return; } else { e.stopImmediatePropagation(); return; } e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (e.key === 'Escape' && !e.repeat && O.esc && O.esc()) { e.preventDefault(); e.stopImmediatePropagation(); D.open(); }
  }, true);
  if (g.parent !== g && qs.has('library')) try { g.parent.postMessage({ type: 'library:back', show: false }, location.origin); } catch (e) {}
  addEventListener('blur', () => held.forEach(k => hold(k, 'Key' + k.toUpperCase(), false)));
  if (O.quality) apply();
  let last = performance.now(); (function loop(t) { requestAnimationFrame(loop); const dt = (t - last) / 1000 || 0; last = t; measure(dt); try { poll(Math.min(dt, .05)); } catch (e) { if (!D._w) { D._w = 1; console.warn(e); } } })(last);
};
})(window);

/* ---------- no 3D graphics ----------
   Without WebGL these apps would sit on a loading screen, so say what is wrong and offer the way back.
   HomeFix 3D, LabSim and Calculator Museum have their own message. */
(function () {
  if (/homefix3d|biosim-3d|calculator-museum/.test(location.pathname)) return;
  let ok = false; try { const c = document.createElement('canvas'), x = c.getContext('webgl2') || c.getContext('webgl'); ok = !!x; const l = x && x.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); } catch (e) {}
  if (ok) return;
  const show = () => {
    const d = document.createElement('div'); d.setAttribute('role', 'alert'); d.style.cssText = 'position:fixed;inset:0;z-index:2147483600;background:#101418;color:#fff;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:16px;padding:8vw;font:400 18px/1.5 system-ui,sans-serif';
    const h = document.createElement('h1'), p = document.createElement('p'), b = document.createElement('button');
    h.textContent = '3D graphics are switched off'; h.style.cssText = 'margin:0;font:700 34px/1.15 system-ui,sans-serif;color:#fff';
    p.textContent = 'This needs WebGL. Turn on hardware acceleration in your browser settings and reload, or open it in an up-to-date Chrome, Edge, Firefox or Safari.'; p.style.cssText = 'margin:0;max-width:34em;color:#d5dbe0';
    b.type = 'button'; b.textContent = 'Back to the library'; b.style.cssText = 'font:600 16px/1 system-ui,sans-serif;padding:14px 18px;border:0;background:#fff;color:#101418;cursor:pointer';
    b.onclick = () => { if (parent !== window) parent.postMessage({ type: 'library:exit' }, location.origin); else location.href = new URL('../../' + (/3d-sims/.test(location.pathname) ? '../' : ''), location.href.replace(/[^/]*([?#].*)?$/, '')).href; };
    d.append(h, p, b); document.body.append(d); b.focus();
  };
  document.body ? show() : addEventListener('DOMContentLoaded', show);
})();
