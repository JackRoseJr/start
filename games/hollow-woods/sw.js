/* Hollow Woods offline copy. With a connection the game is always the newest one; without it, the saved copy runs.
   Music is saved a track at a time, the first time it plays. */
const C = 'hollowwoods-start-3', M = 'hollowwoods-start-music';
const CORE = ['./', 'core.js', 'art.js', 'play.js', 'sound.js', 'save.js', 'ui.js', 'manifest.webmanifest', 'pwa-icons/icon-192.png',
  'fonts/im-fell-english-latin-400-italic.woff2', 'fonts/im-fell-english-latin-400-normal.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('hollowwoods-start-') && x !== C && x !== M).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const saving = new Set();
async function music(e, r) {
  const c = await caches.open(M), url = r.url, hit = await c.match(url);
  if (!hit) {
    if (!saving.has(url)) { saving.add(url); e.waitUntil(fetch(url).then(q => q.status === 200 && c.put(url, q)).catch(() => {}).finally(() => saving.delete(url))); }
    return fetch(r);
  }
  const g = /bytes=(\d+)-(\d*)/.exec(r.headers.get('range') || '');
  if (!g) return hit;
  const b = await hit.blob(), a = +g[1], z = g[2] ? Math.min(+g[2], b.size - 1) : b.size - 1;
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': z - a + 1, 'Content-Range': `bytes ${a}-${z}/${b.size}` } });
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(self.registration.scope) || /\/art\//.test(u.pathname)) return;
  if (u.pathname.endsWith('.mp3')) { e.respondWith(music(e, r)); return; }
  const key = r.mode === 'navigate' ? './' : r;
  e.respondWith(fetch(r).then(async q => { if (q.ok) (await caches.open(C)).put(key, q.clone()); return q; }).catch(async () => (await caches.match(key, { ignoreSearch: true })) || Response.error()));
});
