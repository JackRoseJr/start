/* Picture size and speed help for Inkbound 4K. Loaded before the game engine.
   1. The engine asks the graphics card "is the scissor test on?" during frames, and each question stalls the game. We already know, so we answer.
   2. Settings > Picture size: Auto draws at your screen's own resolution up to 4K and steps down while the frame rate is under 50.
      720p, 1080p, 1440p and 4K draw at exactly that height on any screen. */
(() => {
  const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype, SCISSOR = 0x0C11;
  if (P) {
    const on = new WeakMap(), en = P.enable, dis = P.disable, get = P.getParameter;
    P.enable = function (c) { if (c === SCISSOR) on.set(this, true); return en.call(this, c); };
    P.disable = function (c) { if (c === SCISSOR) on.set(this, false); return dis.call(this, c); };
    P.getParameter = function (p) { return p === SCISSOR ? !!on.get(this) : get.call(this, p); };
  }
  const KEY = 'inkbound4k-picture', ALL = ['auto', '720', '1080', '1440', '2160'], read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const asked = (/[?&]res=(\w+)/.exec(location.search) || [])[1], mode = [asked, read()].find(v => ALL.includes(v)) || 'auto';
  window.inkRes = { get: () => mode, set: v => { if (ALL.includes(v)) { try { localStorage.setItem(KEY, v); } catch (e) {} location.reload(); } } };
  const d = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio') || { get: () => 1 }, real = () => d.get.call(window) || 1;
  const short = () => Math.max(1, Math.min(innerWidth, innerHeight)), phone = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 700;
  let k = 1; const top = () => mode === 'auto' ? Math.min(real(), Math.sqrt((phone ? 1920 * 1080 : 3840 * 2160) / Math.max(1, innerWidth * innerHeight))) : +mode / short();
  try { Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => Math.max(.4, top() * k) }); } catch (e) { return; }
  if (mode !== 'auto') return;
  let n = 0, t0 = 0, good = 0, hold = 0;
  const tick = t => {
    requestAnimationFrame(tick);
    if (document.hidden || document.getElementById('status')) { t0 = 0; return; }
    if (!t0) { t0 = t; n = 0; return; }
    n++;
    if (t - t0 < 3000) return;
    const fps = n * 1000 / (t - t0); t0 = t; n = 0;
    if (t < hold && fps >= 50) return;
    if (fps < 50 && k > .5) { k = Math.max(.5, k - (fps < 30 ? .25 : .12)); good = 0; hold = t + 20000; dispatchEvent(new Event('resize')); }
    else if (fps > 57 && k < 1 && ++good > 6) { k = Math.min(1, k + .1); good = 0; hold = t + 30000; dispatchEvent(new Event('resize')); }
  };
  requestAnimationFrame(tick);
})();
