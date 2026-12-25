/* Offline copy of Plush Valley 4K. Pages and code are checked online first, so updates arrive; pictures and models are kept once loaded. */
const C = 'plushvalley4k-3';
const CORE = ['./', 'index.html', 'game.js', 'hoop.js', 'mobile-mode.js', 'manifest.webmanifest', 'pwa-icons/icon-192.png', 'fonts/gluten-800.woff2', 'fonts/nunito-700.woff2', 'fonts/nunito-800.woff2', 'fonts/barlow-sc-600.woff2', 'fonts/barlow-sc-700.woff2',
  'vendor/three.module.min.js', 'vendor/three.core.min.js', 'vendor/addons/loaders/GLTFLoader.js', 'vendor/addons/utils/BufferGeometryUtils.js', ...['main', 'kit', 'post', 'land', 'nature', 'items', 'build', 'props', 'rooms', 'plush', 'world', 'sets', 'life', 'deep'].map(f => 'gfx/' + f + '.js')];
const PAGE = ['table-day', 'logo', 'ring', 'needle', 'pillows'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE).then(() => Promise.all(PAGE.map(p => c.add('art/load/' + p + '.webp').catch(() => { }))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('plushvalley4k-')).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const keep = r => { if (r && r.status === 200) { const c = r.clone(); caches.open(C).then(k => k.put(u.origin + u.pathname, c)); } return r; }, have = () => caches.match(u.origin + u.pathname);
  if (/\.(webp|jpg|png|glb|woff2)$/.test(u.pathname)) e.respondWith(have().then(r => r || fetch(e.request).then(keep)));
  else e.respondWith(fetch(e.request).then(keep).catch(() => have().then(r => r || caches.match('index.html'))));
});
