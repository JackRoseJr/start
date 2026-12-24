/* Speed and controller help for Night and Day. Loaded before the game engine.
   1. The engine asks the graphics card "is the scissor test on?" during frames, and each question stalls the game. We already know, so we answer.
   2. The picture is drawn at no more than about 1600 x 900, and at a lower resolution while the frame rate is under 50. Add ?res=full to the address to turn this off.
   3. The game's menus never had "choose" and "back" buttons on a controller: A now sends Enter and B sends Esc. */
(() => {
  const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, SCISSOR = 0x0C11;
  if (P) {
    const on = new WeakMap(), en = P.enable, dis = P.disable, get = P.getParameter;
    P.enable = function (c) { if (c === SCISSOR) on.set(this, true); return en.call(this, c); };
    P.disable = function (c) { if (c === SCISSOR) on.set(this, false); return dis.call(this, c); };
    P.getParameter = function (p) { return p === SCISSOR ? !!on.get(this) : get.call(this, p); };
  }
  if (!/[?&]res=full/.test(location.search)) {
    const real = () => d.get.call(window), d = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio') || { get: () => 1 };
    let k = 1; const top = () => Math.min(real(), Math.sqrt(1600 * 900 / Math.max(1, innerWidth * innerHeight)));
    try { Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => Math.max(.4, top() * k) }); } catch (e) { }
    let n = 0, t0 = 0, good = 0, hold = 0; const tick = t => {
      requestAnimationFrame(tick); n++; if (!t0 || document.hidden || t - t0 > 4000) { t0 = t; n = 0; return; } if (t - t0 < 1500) return;
      const fps = n * 1000 / (t - t0); n = 0; t0 = t; if (!window.__ndReady) return;
      if (fps < 50 && k > .5) { k = Math.max(.5, k - (fps < 30 ? .25 : .12)); good = 0; hold = t + 20000; } else if (fps > 57 && k < 1 && t > hold && ++good > 6) { k = Math.min(1, k + .1); good = 0; hold = t + 30000; }
    }; requestAnimationFrame(tick);
  }
  let was = []; const key = (code, n, type) => { const e = new KeyboardEvent(type, { key: code, code, bubbles: true, cancelable: true }); Object.defineProperty(e, 'keyCode', { get: () => n }); (document.getElementById('canvas') || window).dispatchEvent(e); };
  const poll = () => { requestAnimationFrame(poll); let g = null; try { for (const p of navigator.getGamepads()) if (p && p.connected) { g = p; break; } } catch (e) { } if (!g || !window.__ndReady) return; const b = g.buttons.map(x => x.pressed); for (const [i, c, n] of [[0, 'Enter', 13], [1, 'Escape', 27]]) if (!!b[i] !== !!was[i]) key(c, n, b[i] ? 'keydown' : 'keyup'); was = b; };
  requestAnimationFrame(poll);
})();
