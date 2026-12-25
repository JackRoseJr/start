/* Night and Day 4K: loaded before the game engine.
   1. The engine asks the graphics card "is the scissor test on?" during frames, and each question stalls the game. We already know, so we answer.
   2. The engine draws only the lettering and menus here, on a see-through picture over the 3D one, no larger than 4K.
   3. If the 3D picture cannot start, the page opens again with the flat one from Night and Day. Add ?flat to the address to ask for that. */
(() => {
  let flat = /[?&]flat\b/.test(location.search); try { flat ||= sessionStorage.getItem('nd4k-flat') === '1'; } catch (e) {}
  window.ND_IS_FLAT = flat;
  window.ND_FLAT = () => { if (window.ND_IS_FLAT) return; window.ND_IS_FLAT = true; try { sessionStorage.setItem('nd4k-flat', '1'); location.reload(); } catch (e) {} };
  const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, SCISSOR = 0x0C11;
  if (P) {
    const on = new WeakMap(), en = P.enable, dis = P.disable, get = P.getParameter;
    P.enable = function (c) { if (c === SCISSOR) on.set(this, true); return en.call(this, c); };
    P.disable = function (c) { if (c === SCISSOR) on.set(this, false); return dis.call(this, c); };
    P.getParameter = function (p) { return p === SCISSOR ? !!on.get(this) : get.call(this, p); };
  }
  const G = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (t, a) { if (this.id === 'canvas' && /webgl/.test(t) && !flat) a = { ...a, alpha: true, premultipliedAlpha: true, antialias: false }; return G.call(this, t, a); };
  const d = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio') || { get: () => 1 }, real = () => d.get.call(window) || 1; window.ND_DPR = real;
  const phone = navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) < 900, area = phone || flat ? 1920 * 1080 : 3840 * 2160;
  try { Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => Math.max(.4, Math.min(real(), Math.sqrt(area / Math.max(1, innerWidth * innerHeight)))) }); } catch (e) {}
})();
