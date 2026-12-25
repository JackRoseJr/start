// Progress on this device, photographs in IndexedDB. Produced by Jack Orville Rose Jr
const KEY = 'fernlight.v1'; const D = { pts: 0, best: {}, jobs: {}, seen: {}, trips: 0, lens: 'std', set: { q: 'auto', sens: 1, inv: false, music: .55, amb: .8, sfx: .9, bob: true, hud: true } };
export const save = (() => { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s ? { ...D, ...s, set: { ...D.set, ...(s.set || {}) } } : structuredClone(D); } catch (_) { return structuredClone(D); } })();
export const commit = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (_) { } };
let db = null; const open = () => db ||= new Promise(ok => { try { const r = indexedDB.open('fernlight', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch (_) { ok(null); } }); const mem = {};
export async function putPhoto(k, blob) { mem[k] = blob; const d = await open(); if (d) try { d.transaction('p', 'readwrite').objectStore('p').put(blob, k); } catch (_) { } }
export async function getPhoto(k) { if (mem[k]) return mem[k]; const d = await open(); if (!d) return null; return new Promise(ok => { try { const r = d.transaction('p').objectStore('p').get(k); r.onsuccess = () => ok(mem[k] = r.result || null); r.onerror = () => ok(null); } catch (_) { ok(null); } }); }
export async function wipe() { try { localStorage.removeItem(KEY); } catch (_) { } const d = await open(); if (d) try { d.transaction('p', 'readwrite').objectStore('p').clear(); } catch (_) { } location.reload(); }
