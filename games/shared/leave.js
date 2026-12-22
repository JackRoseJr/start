/* The way back to the library, for games that have their own menus. Produced by Jack Orville Rose Jr. */
(function (g) { const lib = new URLSearchParams(location.search).has('library') && g.parent !== g, say = m => { try { g.parent.postMessage(m, location.origin); } catch (e) {} };
  g.Library = { inside: lib, leave() { if (lib) say({ type: 'library:exit' }); else location.href = new URL('../../index.html', location.href).href; },
    save(canvas, name, done) { canvas.toBlob(b => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); done && done(); }); } };
  if (lib) say({ type: 'library:back', show: false }); })(window);
