'use strict';
/* One clock for the whole game, so that pausing stops everything: timers, timed hits, tweens and pictures.
   Anything started while the clock is stopped belongs to the pause menu and runs as usual. */
const Clock = (() => {
  const real = performance.now.bind(performance), set = window.setTimeout.bind(window), clear = window.clearTimeout.bind(window), L = new Map(); let lost = 0, at = 0, id = 1e7;
  const now = () => (at || real()) - lost; performance.now = now;
  window.setTimeout = (fn, ms = 0, ...a) => { if (at || typeof fn !== 'function') return set(fn, ms, ...a); const k = id++, e = { fn() { L.delete(k); fn(...a); }, due: now() + (+ms || 0) }; e.h = set(e.fn, ms); L.set(k, e); return k; };
  window.clearTimeout = k => { const e = L.get(k); if (e) { clear(e.h); L.delete(k); } else clear(k); };
  return { get stopped() { return !!at; }, stop() { if (at) return; at = real(); for (const e of L.values()) clear(e.h); }, go() { if (!at) return; const t = now(); lost += real() - at; at = 0; for (const e of L.values()) e.h = set(e.fn, Math.max(0, e.due - t)); } };
})();
/* set while the title plays a level by itself; see demo.js */
const Demo = { on: false, quit: false, i: 0 };
const LEVELS = []; // the engine asks for this; Farm keeps its places in PLACE
