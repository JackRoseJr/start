// The project document, undo/redo, and IndexedDB storage.

const clone = (o) => JSON.parse(JSON.stringify(o));
export { clone };

let db = null;
const memory = new Map(); // used when the browser blocks storage

export async function openDb() {
  try {
    db = await new Promise((ok, no) => {
      const req = indexedDB.open('origami-studio', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('kv');
      req.onsuccess = () => ok(req.result);
      req.onerror = () => no(req.error);
      req.onblocked = () => no(new Error('blocked'));
    });
  } catch { db = null; }
}

export async function put(key, value) {
  memory.set(key, value);
  if (!db) return;
  await new Promise((ok) => {
    try {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(value, key);
      tx.oncomplete = tx.onerror = tx.onabort = () => ok();
    } catch { ok(); }
  });
}

export async function get(key) {
  if (!db) return memory.get(key);
  return new Promise((ok) => {
    try {
      const req = db.transaction('kv').objectStore('kv').get(key);
      req.onsuccess = () => ok(req.result);
      req.onerror = () => ok(memory.get(key));
    } catch { ok(memory.get(key)); }
  });
}

export function emptyDoc(world) {
  return {
    v: 1, world, actors: [], frames: [], cur: -1, text: null, shots: [], speed: 'normal',
    music: null, voice: null, draft: { name: 'My Fold', pieces: [], stickers: [] }, next: 1,
  };
}

const LIMIT = 80;

export class Store {
  constructor(doc, key = 'doc') {
    this.key = key;
    this.doc = doc;
    this.last = JSON.stringify(doc);
    this.past = [];
    this.future = [];
    this.onChange = () => {};
    this.timer = 0;
  }

  id() { return 'i' + (this.doc.next++) + Math.random().toString(36).slice(2, 5); }

  // Call after changing the document: records an undo step and autosaves.
  commit() {
    const now = JSON.stringify(this.doc);
    if (now === this.last) return;
    this.past.push(this.last);
    if (this.past.length > LIMIT) this.past.shift();
    this.future = [];
    this.last = now;
    this.save();
    this.onChange();
  }

  undo() { return this.travel(this.past, this.future); }
  redo() { return this.travel(this.future, this.past); }

  travel(from, to) {
    if (!from.length) return false;
    to.push(this.last);
    this.last = from.pop();
    this.doc = JSON.parse(this.last);
    this.save();
    this.onChange();
    return true;
  }

  save() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 250);
  }

  flush() {
    clearTimeout(this.timer);
    if (!this.paused) put(this.key, this.last);
  }
}
