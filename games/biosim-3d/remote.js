/* Loads an app's heavy files (music, maps, books) from the app-data branch of this repository,
   so the website stays under GitHub Pages' 1 GB limit. data-repo="bkbk" loads them from the main branch of
   github.com/jackrose2029/bkbk instead; data-keep lists files that stay here. Put it first in <head>:
   <script src="../hub/remote.js" data-dir="threadbare" data-paths="music/"></script> */
(() => {
  const me = document.currentScript, dir = me.dataset.dir, paths = me.dataset.paths.split(' ');
  const root = new URL(me.dataset.root || './', location.href).href, BASE = 'https://raw.githubusercontent.com/jackrose2029/' + (me.dataset.repo ? me.dataset.repo + '/main/' : 'bk/app-data/') + dir + '/', keep = (me.dataset.keep || '').split(' ').filter(Boolean);
  const TYPES = { wasm: 'application/wasm', mp3: 'audio/mpeg', wav: 'audio/wav', mp4: 'video/mp4', pdf: 'application/pdf', json: 'application/json', txt: 'text/plain' };
  const type = u => TYPES[u.split(/[?#]/)[0].split('.').pop()] || 'application/octet-stream';
  const map = u => { try { const h = new URL(u, document.baseURI).href; if (!h.startsWith(root)) return null; const p = h.slice(root.length); return paths.some(x => p.startsWith(x)) && !keep.some(x => p.startsWith(x)) ? BASE + p : null; } catch (e) { return null; } };
  const fetch0 = window.fetch.bind(window);
  window.fetch = async (i, o) => {
    const m = map(typeof i === 'string' ? i : i && (i.url || i.href)); if (!m) return fetch0(i, o);
    const r = await fetch0(m, o && (o.signal || o.method === 'HEAD') ? { signal: o.signal, method: o.method === 'HEAD' ? 'HEAD' : 'GET' } : undefined);
    return new Response(o && o.method === 'HEAD' ? null : r.body, { status: r.status, statusText: r.statusText, headers: { 'content-type': type(m), ...(r.headers.get('content-length') && !r.headers.get('content-encoding') ? { 'content-length': r.headers.get('content-length') } : {}) } });
  };
  const open0 = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u, ...a) { return open0.call(this, m, map(u) || u, ...a); };
  // sound: fetched whole, then played from memory (GitHub serves these files without a sound type)
  const blobs = new Map(), P = HTMLMediaElement.prototype, src = Object.getOwnPropertyDescriptor(P, 'src'), play0 = P.play, pause0 = P.pause;
  const blob = m => { if (!blobs.has(m)) { const p = fetch0(m).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); }).then(b => URL.createObjectURL(new Blob([b], { type: type(m) }))); p.catch(() => blobs.delete(m)); blobs.set(m, p); } return blobs.get(m); };
  const wait = new WeakMap();
  const setSrc = (el, v) => {
    const m = map(v); if (!m) { wait.delete(el); return src.set.call(el, v); }
    const job = { paused: false }; job.ready = blob(m).then(u => { if (wait.get(el) !== job) throw new DOMException('Replaced', 'AbortError'); src.set.call(el, u); wait.delete(el); }, e => { if (wait.get(el) === job) { wait.delete(el); el.dispatchEvent(new Event('error')); } throw e; });
    job.ready.catch(() => { }); wait.set(el, job);
  };
  Object.defineProperty(P, 'src', { configurable: true, enumerable: true, get() { return src.get.call(this); }, set(v) { setSrc(this, v); } });
  P.play = function () { const j = wait.get(this); if (!j) return play0.call(this); j.paused = false; return j.ready.then(() => { if (!j.paused) return play0.call(this); }); };
  P.pause = function () { const j = wait.get(this); if (j) j.paused = true; return pause0.call(this); };
  const Audio0 = window.Audio;
  window.Audio = function (u) { const a = new Audio0(); if (u !== undefined) { a.preload = 'auto'; a.src = u; } return a; };
  window.Audio.prototype = Audio0.prototype;
  // links to books and guides: fetch, then open or save
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'), m = a && map(a.getAttribute('href')); if (!m) return;
    e.preventDefault(); if (a.dataset.busy) return; a.dataset.busy = 1;
    const name = decodeURIComponent(m.split(/[?#]/)[0].split('/').pop()), t = a.title; a.title = 'Downloading…'; a.style.opacity = '.5';
    blob(m).then(u => { const l = document.createElement('a'); l.href = u; l.download = name; document.body.append(l); l.click(); l.remove(); }, () => alert('That file could not be downloaded. Check your internet connection and try again.')).finally(() => { delete a.dataset.busy; a.title = t; a.style.opacity = ''; });
  }, true);
})();
