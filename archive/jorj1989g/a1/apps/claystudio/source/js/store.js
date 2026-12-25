// IndexedDB: autosave, My Clay Box, My Maps, voice clips. Fails quietly (private mode etc.).
const DB = 'clay-studio', VER = 1, STORES = ['kv', 'box', 'maps', 'blobs'];
let dbp = null;

function open() {
  if (dbp) return dbp;
  dbp = new Promise((res) => {
    try {
      const r = indexedDB.open(DB, VER);
      r.onupgradeneeded = () => { for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  return dbp;
}

function tx(store, mode, fn) {
  return open().then((db) => new Promise((res) => {
    if (!db) return res(undefined);
    try {
      const t = db.transaction(store, mode), s = t.objectStore(store);
      const req = fn(s);
      t.oncomplete = () => res(req && req.result);
      t.onerror = t.onabort = () => res(undefined);
    } catch (e) { res(undefined); }
  }));
}

export const put = (store, key, val) => tx(store, 'readwrite', (s) => s.put(val, key));
export const get = (store, key) => tx(store, 'readonly', (s) => s.get(key));
export const del = (store, key) => tx(store, 'readwrite', (s) => s.delete(key));
export const all = (store) => open().then((db) => new Promise((res) => {
  if (!db) return res([]);
  try {
    const out = [], t = db.transaction(store, 'readonly'), c = t.objectStore(store).openCursor();
    c.onsuccess = () => { const cur = c.result; if (cur) { out.push({ key: cur.key, value: cur.value }); cur.continue(); } else res(out); };
    c.onerror = () => res([]);
  } catch (e) { res([]); }
}));

export function persist() { try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) { /* ok */ } }
