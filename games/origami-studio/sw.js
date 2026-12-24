// Offline support: keep a copy of everything on the first visit.
const VERSION = 'origami-dev'; // the GitHub workflow stamps each build
const FILES = [
  './', 'index.html', 'style.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/main.js', 'js/state.js', 'js/engine.js', 'js/paper.js', 'js/fold.js', 'js/models.js', 'js/world.js',
  'js/ui.js', 'js/make.js', 'js/bricks.js', 'js/text.js', 'js/move.js', 'js/demos.js', 'js/export.js', 'js/mux.js', 'js/menus.js', 'js/chrome.js', 'js/prefs.js', 'js/flat/library.js', 'js/flat/draw.js', 'js/flat/demos.js', 'js/flat/studio.js', 'js/set.js', 'js/animate.js', 'js/share.js', 'js/audio.js', 'js/tutorial.js',
  'vendor/three/three.module.js', 'vendor/three/three.core.js',
  'vendor/three/addons/loaders/GLTFLoader.js', 'vendor/three/addons/exporters/GLTFExporter.js',
  'vendor/three/addons/utils/BufferGeometryUtils.js', 'vendor/three/addons/utils/SkeletonUtils.js',
  'data/models.json', 'data/pieces.json', 'maps/index.json', 'assets/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const fresh = (url) => new Request(url, { cache: 'reload' });
    await cache.addAll(FILES.map(fresh));
    const maps = await (await cache.match('maps/index.json')).json();
    await cache.addAll(maps.map((id) => fresh(`maps/${id}.json`)));
    const assets = await (await cache.match('assets/manifest.json')).json();
    const glbs = ['models', 'pieces', 'terrain'].flatMap((k) => Object.values(assets[k] || {}));
    await cache.addAll(glbs.map((f) => fresh('assets/' + f)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('origami-') && key !== VERSION) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const saved = () => cache.match(request, { ignoreSearch: true });
    // while testing on a PC, edits should show up straight away
    if (VERSION !== 'origami-dev') {
      const hit = await saved();
      if (hit) return hit;
    }
    try { return await fetch(request); }
    catch (e) {
      const hit = await saved();
      if (hit) return hit;
      if (request.mode === 'navigate') return cache.match('index.html');
      throw e;
    }
  })());
});
