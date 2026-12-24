/* Offline cache for Pew!-Pew! (Arena Duel): stores every game file the first time it is opened online, then runs without internet. */
const C='pewpew-3c63a0b4-2p';
const FILES=["./", "index.html", "manifest.webmanifest", "pwa-icons/icon-192.png", "pwa-icons/icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('pewpew-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))))});
