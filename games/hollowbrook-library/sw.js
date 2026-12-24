/* Hollowbrook Library offline copy. The page is fetched fresh when there is a connection; the saved copy is only for when there is none. */
const C='hb2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^hb\d+$/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(async x=>{const r=await caches.match(e.request,{ignoreSearch:true});if(r)return r;throw x}))});
