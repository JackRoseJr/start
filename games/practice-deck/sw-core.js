/* Keeps an app working without a connection once it has been opened. Pages and scripts are fetched fresh when there is
   a connection; recordings, soundfonts and typefaces come straight from the copy on this device. */
const NAME = 'play-along-apps-1', BIG = /\.(mp3|sf2|sf3|woff2|ttf|webp|jpg|png|mid|gp3)$|\/samples\/|\/examples\//;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range')) return;
  const put = async x => { if (x.ok && x.status === 200) { const c = await caches.open(NAME); c.put(u.origin + u.pathname, x.clone()).catch(() => { }); } return x; }, kept = async () => (await caches.open(NAME)).match(u.origin + u.pathname);
  if (BIG.test(u.pathname)) e.respondWith(kept().then(k => k || fetch(r).then(put))); else e.respondWith(fetch(r).then(put).catch(async x => { const k = await kept(); if (k) return k; throw x; }));
});
