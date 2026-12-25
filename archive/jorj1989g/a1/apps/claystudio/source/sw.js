// Offline service worker. Everything is precached on install, so the app works
// with no network after the first visit. BUILD is stamped by the GitHub workflow.
const BUILD = 'dev';
const CACHE = 'clay-studio-' + BUILD;
const CORE = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/main.js', 'js/three-loader.js', 'js/clay.js', 'js/stage.js', 'js/shapes.js', 'js/models.js', 'js/terrain.js',
  'js/world.js', 'js/sculpt.js', 'js/make.js', 'js/set.js', 'js/animate.js', 'js/player.js', 'js/audio.js',
  'js/share.js', 'js/project.js', 'js/bricks.js', 'js/text.js', 'js/demos.js', 'js/export.js', 'js/shell.js', 'js/lib2d.js', 'js/demos2d.js', 'js/mode2d.js', 'js/store.js', 'js/history.js', 'js/tutorial.js', 'js/ui.js',
  'models/recipes.json', 'maps/index.json', 'assets/manifest.json', 'vendor/files.json',
];

async function listFrom(url, pick) {
  try { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) return []; return pick(await r.json()); } catch (e) { return []; }
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const maps = await listFrom('maps/index.json', (d) => d.maps.map((m) => 'maps/' + m.id + '.json'));
    const glbs = await listFrom('assets/manifest.json', (d) => [...(d.models || []).map((m) => m.file), ...(d.maps || []).map((m) => m.ground).filter(Boolean)]);
    const vendor = await listFrom('vendor/files.json', (d) => d.files);
    const all = [...new Set([...CORE, ...maps, ...glbs, ...vendor])];
    // add one by one so a single missing file never breaks the install
    await Promise.all(all.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('clay-studio-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') return (await c.match('index.html')) || Response.error();
      return Response.error();
    }
  })());
});
