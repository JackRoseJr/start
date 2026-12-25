/* Offline cache for Stuffing Showdown. The program is stored the first time the game is opened online.
   Rooms, toys and surfaces are stored as they are used, so anything you have played also runs without internet. */
const C='stuffingshowdown-200b';
const FILES=["./","index.html","manifest.webmanifest","pwa-icons/icon-192.png","pwa-icons/icon-512.png","js/game.js","js/r3/main.js","js/r3/kit.js","js/r3/post.js","js/r3/props.js","js/r3/surf.js","js/r3/world.js","js/r3/rooms.js","js/r3/toys.js","js/r3/actors.js","js/r3/fx3d.js","vendor/three.module.min.js","art/logo.webp","art/menu.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('stuffingshowdown-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request; if(q.method!=='GET')return;
  const here=q.url.startsWith(self.registration.scope);
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(n=>{
    if(here&&n.status===200){const k=n.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)).catch(()=>{}))}
    return n;
  }).catch(x=>{if(q.mode==='navigate')return caches.match('./index.html');throw x})));
});
