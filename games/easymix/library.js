// EasyMix Studio inside the game library: a way back, and the play time the library shows.  Produced by Jack Orville Rose Jr.
// The library frames most games; EasyMix needs a page of its own (shared memory), so it keeps its own time.
(function () {
  "use strict";
  const LIB = "../../index.html#easymix", KEY = "game-library", ID = "easymix";
  // the menu bar is made by the program once it has started
  const look = setInterval(() => {
    const bar = document.querySelector(".qwmain .QMenuBar");
    if (!bar) return;
    clearInterval(look);
    const a = document.createElement("a");
    a.className = "libback"; a.href = LIB; a.textContent = "Back to library";
    bar.appendChild(a);
  }, 300);
  let t = Date.now();
  function count() {
    const n = Date.now(), d = Math.min(10, (n - t) / 1000);
    t = n;
    if (document.hidden) return;
    try {
      const log = JSON.parse(localStorage.getItem(KEY) || "{}"), r = log[ID] || (log[ID] = { secs: 0, runs: 1, last: 0, fav: false });
      r.secs += d; r.last = n;
      localStorage.setItem(KEY, JSON.stringify(log));
    } catch (e) { /* not kept */ }
  }
  setInterval(count, 5000);
  addEventListener("pagehide", count);
})();
