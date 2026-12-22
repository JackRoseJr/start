/* Shell: the way back to the library, a controller pointer and a clean title for the pet games. Produced by Jack Orville Rose Jr.
   <script src="../pets-shared/shell.js" data-menu="#menu" data-skip="#splash"></script> */
(function () {
  const me = document.currentScript.dataset, lib = window.Library;
  /* a Leave button inside the game's own menu, put back whenever the menu is redrawn */
  function leave() { document.querySelectorAll(me.menu || 'none').forEach(m => { if (m.querySelector(':scope .leaveBtn') || !m.children.length) return; const b = document.createElement('button'); b.className = 'leaveBtn ' + (me.cls || ''); b.type = 'button'; b.textContent = 'Leave'; b.onclick = e => { e.stopPropagation(); lib ? lib.leave() : history.back(); }; const at = me.at && m.querySelector(me.at); (at || m).appendChild(b); }); }
  if (me.menu) { new MutationObserver(() => { cancelAnimationFrame(leave.q); leave.q = requestAnimationFrame(leave); }).observe(document.documentElement, { childList: true, subtree: true }); addEventListener('load', leave); }
  /* controller: left stick moves a pointer, A presses, right stick turns the view, triggers zoom, B is Escape, bumpers scroll */
  let cur = null, x = innerWidth / 2, y = innerHeight / 2, last = 0, prev = [], down = null, drag = null, seen = 0;
  const fps = me.look === 'fps', K = { 1: 'Escape', 9: 'Escape' };
  const fire = (t, type, o) => { const C = type.startsWith('pointer') ? PointerEvent : type === 'wheel' ? WheelEvent : MouseEvent; (t || document.body).dispatchEvent(new C(type, Object.assign({ bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, pointerId: 1, pointerType: 'mouse', isPrimary: true }, o))); };
  const both = (t, a, o) => { fire(t, 'pointer' + a, o); fire(t, 'mouse' + a, o); };
  const key = (code, d) => { const k = { Escape: 'Escape', Space: ' ', KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyE: 'e', KeyF: 'f', Tab: 'Tab', ShiftLeft: 'Shift' }[code] || code; const e = new KeyboardEvent(d ? 'keydown' : 'keyup', { bubbles: true, cancelable: true, code, key: k }); (document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body).dispatchEvent(e); };
  const held = {}; const hold = (c, d) => { if (!!held[c] === d) return; held[c] = d; key(c, d); };
  function tick(t) {
    requestAnimationFrame(tick); const dt = Math.min(.05, (t - last) / 1000); last = t; const p = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean); if (!p) return;
    const dz = v => Math.abs(v) < .16 ? 0 : (v - Math.sign(v) * .16) / .84, lx = dz(p.axes[0]), ly = dz(p.axes[1]), rx = dz(p.axes[2] || 0), ry = dz(p.axes[3] || 0), B = p.buttons.map(b => b.pressed), hit = i => B[i] && !prev[i], rel = i => !B[i] && prev[i];
    if (lx || ly || rx || ry || B.some(Boolean)) seen = t;
    if (!cur) { cur = document.createElement('div'); cur.style.cssText = 'position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px rgba(0,0,0,.55),inset 0 0 0 2px rgba(0,0,0,.35);z-index:2147483000;pointer-events:none;transition:opacity .3s'; document.body.appendChild(cur); }
    const cnv = document.querySelector('canvas'), inGame = fps && document.pointerLockElement || fps && me.play && document.querySelector(me.play) && !document.querySelector(me.block || 'none'); cur.style.opacity = t - seen > 4000 || inGame ? 0 : 1;
    if (inGame) { hold('KeyW', ly < -.3); hold('KeyS', ly > .3); hold('KeyA', lx < -.3); hold('KeyD', lx > .3); hold('ShiftLeft', !!B[10]); if (rx || ry) { const o = { movementX: rx * 900 * dt, movementY: ry * 700 * dt, buttons: 0 }; const e = new MouseEvent('mousemove', Object.assign({ bubbles: true, clientX: x, clientY: y }, o)); (document.pointerLockElement || document).dispatchEvent(e); } if (hit(0)) key('KeyE', 1); if (rel(0)) key('KeyE', 0); if (hit(3)) { key('KeyF', 1); key('KeyF', 0); } if (hit(2)) { key('Tab', 1); key('Tab', 0); } }
    else {
      ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft'].forEach(c => hold(c, false));
      if (lx || ly) { x = Math.max(4, Math.min(innerWidth - 4, x + lx * Math.abs(lx) * 1100 * dt)); y = Math.max(4, Math.min(innerHeight - 4, y + ly * Math.abs(ly) * 1100 * dt)); both(down || document.elementFromPoint(x, y), 'move', { buttons: down ? 1 : 0 }); }
      cur.style.transform = `translate(${x}px,${y}px) scale(${B[0] ? .75 : 1})`;
      if (hit(0)) { down = document.elementFromPoint(x, y); both(down, 'down', { button: 0, buttons: 1 }); if (down && down.focus) down.focus({ preventScroll: true }); } if (rel(0) && down) { both(down, 'up', { button: 0 }); const e = document.elementFromPoint(x, y); if (e && (e === down || down.contains(e) || e.contains(down))) e.click ? e.click() : fire(e, 'click'); down = null; }
      if ((rx || ry) && cnv && !down) { if (!drag) { drag = { x: innerWidth / 2, y: innerHeight / 2 }; const sx = x, sy = y; x = drag.x; y = drag.y; both(cnv, 'down', { button: 0, buttons: 1 }); x = sx; y = sy; } drag.x += rx * 520 * dt; drag.y += ry * 420 * dt; const sx = x, sy = y; x = drag.x; y = drag.y; both(cnv, 'move', { buttons: 1, movementX: rx * 520 * dt, movementY: ry * 420 * dt }); x = sx; y = sy; } else if (drag && !rx && !ry) { const sx = x, sy = y; x = drag.x; y = drag.y; both(cnv, 'up', { button: 0 }); x = sx; y = sy; drag = null; }
      const z = (B[7] ? -1 : 0) + (B[6] ? 1 : 0); if (z && cnv) fire(cnv, 'wheel', { deltaY: z * 700 * dt }); const s = (B[5] || B[13] ? 1 : 0) - (B[4] || B[12] ? 1 : 0); if (s) { let e = document.elementFromPoint(x, y); while (e && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; if (e) e.scrollTop += s * 900 * dt; }
    }
    for (const i in K) if (hit(+i)) { key(K[i], 1); key(K[i], 0); } prev = B;
  }
  requestAnimationFrame(tick);
})();
