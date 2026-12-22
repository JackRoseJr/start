// EasyMix Studio for the browser.  Produced by Jack Orville Rose Jr.
// 1. Adds the headers that let the page use shared memory (needed so the program's dialogs can wait for an answer).
// 2. Keeps a copy of everything the program has loaded, so it also opens without an internet connection.
const KEEP = "easymix-213";
// These only change when their version does: use the copy straight away.
const FIXED = /\/easymix\/(pyodide|fonts|vendor)\//;
// The song library is read in pieces and is very big: always from the site.
const NEVER = /\/library\/songs_midi\.zip$/;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("easymix-") && k !== KEEP) await caches.delete(k);
  await self.clients.claim();
})()));

function dressed(res) {
  if (!res || res.status === 0 || res.type === "opaque") return res;
  const h = new Headers(res.headers);
  h.set("Cross-Origin-Embedder-Policy", "require-corp");
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("Cross-Origin-Resource-Policy", "same-origin");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}
const offline = () => new Response("There is no internet connection, and this part of EasyMix Studio has not been kept yet.",
  { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });

// Offline, the page may only open together with every script it starts with (the library's own scripts outside this folder
// included): a page that quietly runs without one of them is not the same page.
async function whole(cache, page) {
  const html = await page.clone().text();
  for (const m of html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g))
    if (!await cache.match(new URL(m[1], page.url || self.registration.scope).href, { ignoreVary: true })) return false;
  return true;
}

async function answer(e) {
  const r = e.request, url = new URL(r.url);
  const plain = r.method === "GET" && !r.headers.has("range") && !NEVER.test(url.pathname);
  if (!plain) return dressed(await fetch(r));
  let cache = null;
  try { cache = await caches.open(KEEP); } catch (err) { }          // (storage switched off: just use the network)
  const key = r.mode === "navigate" ? url.origin + url.pathname.replace(/index\.html$/, "") : r.url;
  if (cache && FIXED.test(url.pathname)) {
    const hit = await cache.match(key, { ignoreVary: true });
    if (hit) return dressed(hit);
  }
  let res;
  try { res = await fetch(r); } catch (err) {
    const hit = cache && await cache.match(key, { ignoreVary: true });
    if (!hit || r.mode === "navigate" && !await whole(cache, hit)) return offline();
    return dressed(hit);
  }
  if (cache && res.status === 200 && res.type === "basic") e.waitUntil(cache.put(key, res.clone()).catch(() => { }));
  return dressed(res);
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.cache === "only-if-cached" && r.mode !== "same-origin") return;
  if (new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(answer(e).catch(offline));
});
