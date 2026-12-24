/* Music Toolkit offline copy. The page itself is always fetched fresh when there's a connection;
   fonts and other files come from the saved copy first and are refreshed in the background. */
const C = 'music-toolkit-3';
const CORE = ['./', 'favicon.svg', 'manifest.webmanifest', 'icon-192.png', 'vendor/lame.min.js',
  'fonts/f-0cb0ae07.css', 'fonts/f-e38dcb1e.css',
  ...['archivo-latin-400', 'archivo-latin-600', 'archivo-latin-800', 'jetbrains-mono-latin-500', 'jetbrains-mono-latin-700', 'archivo-narrow-latin-400', 'archivo-narrow-latin-600', 'archivo-narrow-latin-700'].map(f => `fonts/${f}-normal.woff2`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {}))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('music-toolkit-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  const save = async res => { if (res.ok) (await caches.open(C)).put(r.mode === 'navigate' ? './' : r, res.clone()); return res; };
  if (r.mode === 'navigate') { if (u.href.startsWith(self.registration.scope)) e.respondWith(fetch(r).then(save).catch(async () => (await caches.match('./')) || Response.error())); return; }
  e.respondWith(caches.open(C).then(c => c.match(r)).then(hit => { const net = fetch(r).then(save); if (hit) { net.catch(() => {}); return hit; } return net; }));
});
