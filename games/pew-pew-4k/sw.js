/* Offline cache for Pew!-Pew! 4K: keeps every game file the first time it is opened online, then runs without internet.
   The number in the name comes from the files. Change it whenever a file changes, or players keep the old one. */
const C = 'pew4k-a912f2110f';
const FILES = ["./", "index.html", "manifest.webmanifest", "pwa-icons/icon-192.png", "pwa-icons/icon-512.png", "game.js", "assets/autoshop.png", "fonts/display.woff2", "fonts/text.woff2", "gfx/arena3d.js", "gfx/core.js", "gfx/env.js", "gfx/fx3d.js", "gfx/kit.js", "gfx/materials.js", "gfx/props.js", "gfx/robots.js", "gfx/view.js", "vendor/three.core.min.js", "vendor/three.module.min.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('pew4k-')).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
