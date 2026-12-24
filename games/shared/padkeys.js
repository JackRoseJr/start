/* Controller for games that only listen to the keyboard: sticks and buttons press keys. Produced by Jack Orville Rose Jr.
   <script src="../shared/padkeys.js" data-map='{"0":"Space","9":"Escape"}' data-stick="arrows"></script>
   Numbers are the standard controller buttons (0 A, 1 B, 2 X, 3 Y, 4 LB, 5 RB, 6 LT, 7 RT, 8 Select, 9 Start, 12-15 D-pad). */
(function () {
  const me = document.currentScript.dataset, M = Object.assign({ 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' }, JSON.parse(me.map || '{}')), S = me.stick === 'wasd' ? ['KeyA', 'KeyD', 'KeyW', 'KeyS'] : ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'], held = {}, N = { Space: ' ', Enter: 'Enter', Escape: 'Escape', Tab: 'Tab', ShiftLeft: 'Shift' };
  const key = (c, d) => { if (!!held[c] === d) return; held[c] = d; const e = new KeyboardEvent(d ? 'keydown' : 'keyup', { bubbles: true, cancelable: true, code: c, key: N[c] || (c.startsWith('Key') ? c[3].toLowerCase() : c) }); (document.activeElement || document.body).dispatchEvent(e); };
  let was = false; function tick() { requestAnimationFrame(tick); let p = null; try { p = [...navigator.getGamepads()].find(q => q && q.connected && q.buttons.length >= 10); } catch (e) {} if (!p) { if (was) { for (const c in held) key(c, false); was = false; } return; } was = true; const want = {}, x = p.axes[0] || 0, y = p.axes[1] || 0, D = .38; if (x < -D) want[S[0]] = 1; if (x > D) want[S[1]] = 1; if (y < -D - .15) want[S[2]] = 1; if (y > D + .15) want[S[3]] = 1; for (const i in M) { const b = p.buttons[i]; if (b && (b.pressed || b.value > .45)) for (const c of [].concat(M[i])) want[c] = 1; } for (const c in held) if (!want[c]) key(c, false); for (const c in want) key(c, true); }
  requestAnimationFrame(tick);
})();
