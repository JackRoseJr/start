/* Elk River Bandit 4K, offline. The program is fetched fresh when there is a connection; pictures, models and songs are kept once seen.
   Raise VERSION when a picture, model or song changes. */
const VERSION="4.0.0",CACHE="rb4k-"+VERSION;
const CORE=["./","index.html","style.css","launch.css","app.js","launch.js","config.js","version.js","manifest.webmanifest","fonts/display.woff2",
"gfx/start.js","gfx/engine.js","gfx/actors.js","gfx/air.js","gfx/base.js","gfx/beast.js","gfx/kit.js","gfx/land.js","gfx/maps.js","gfx/mats.js","gfx/people.js","gfx/post.js","gfx/props.js","gfx/rooms.js","gfx/sights.js","gfx/sky.js","gfx/stage.js","gfx/water.js","gfx/world.js",
"vendor/three.module.js","vendor/three.core.js","vendor/addons/loaders/GLTFLoader.js","vendor/addons/utils/BufferGeometryUtils.js","vendor/addons/utils/SkeletonUtils.js","icons/icon-192.png","icons/favicon-32.png"];
const KEEP=/\/(gfx\/data|audio|img|icons|fonts|vendor)\//;
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("rb4k-")&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING")self.skipWaiting()});
async function part(req,res){const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get("range")||"");if(!m)return res;const buf=await res.arrayBuffer(),n=buf.byteLength;let a=m[1]===""?n-parseInt(m[2],10):parseInt(m[1],10),b=m[1]===""||m[2]===""?n-1:parseInt(m[2],10);a=Math.max(0,a);b=Math.min(n-1,b);if(a>b)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+n}});return new Response(buf.slice(a,b+1),{status:206,statusText:"Partial Content",headers:{"Content-Type":res.headers.get("Content-Type")||"application/octet-stream","Content-Range":`bytes ${a}-${b}/${n}`,"Content-Length":String(b-a+1)}})}
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const url=new URL(req.url);if(url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(CACHE),old=await c.match(req,{ignoreSearch:true});
    if(KEEP.test(url.pathname)){let r=old;if(!r){try{r=await fetch(url.href);if(r.ok&&r.status===200)c.put(url.href,r.clone())}catch(_){return Response.error()}}return req.headers.has("range")?part(req,r):r}
    try{const r=await fetch(req);if(r.ok&&r.status===200)c.put(req,r.clone());return r}catch(_){return old||(req.mode==="navigate"&&await c.match("index.html"))||Response.error()}})())});
