// EasyMix Studio for the browser - the Python worker.  Produced by Jack Orville Rose Jr.
// Runs the real EasyMix Studio Python program (with numpy and scipy) in Pyodide.  The windows are drawn by the page
// (ui.js); this worker sends drawing instructions and sleeps on a shared mailbox until the page sends events, so the
// program's own event loop (and every dialog's exec()) works just like on a desktop.
"use strict";
importScripts("pyodide/pyodide.js");
try { importScripts("vendor/lame.min.js"); } catch (e) { }

let py = null;
let ctrl, mail, dctl, dhdr, dbuf, ring, rctl;
const enc = new TextEncoder(), dec = new TextDecoder();
let wakeSeen = 0;

function post(msg, transfer) { self.postMessage(msg, transfer || []); }
function status(t, pct) { post({ type: "status", text: t, pct: pct }); }

// ---------------------------------------------------------------------------------------------- mailbox
function takeMail() {
  if (Atomics.load(ctrl, 0) !== 1) return "";
  const n = ctrl[1];
  const s = dec.decode(mail.slice(0, n));
  Atomics.store(ctrl, 0, 0);
  Atomics.notify(ctrl, 0);
  return s;
}

// data channel: the page fills dbuf with one chunk at a time (file bytes, decoded sound)
const pending = new Map();   // request id -> collector
function takeChunk() {
  if (Atomics.load(dctl, 0) !== 1) return false;
  const hl = dctl[1], bl = dctl[2];
  const hdr = JSON.parse(dec.decode(dhdr.slice(0, hl)));
  const bytes = dbuf.slice(0, bl);
  Atomics.store(dctl, 0, 0);
  Atomics.notify(dctl, 0);
  if (hdr.k === "file") {
    const FS = py.FS;
    mkdirs(FS, hdr.path.substring(0, hdr.path.lastIndexOf("/")));
    let st;
    if (hdr.off === 0) st = FS.open(hdr.path, "w");
    else st = FS.open(hdr.path, "r+");
    FS.write(st, bytes, 0, bytes.length, hdr.off);
    FS.close(st);
  } else if (hdr.k === "reply") {
    const c = pending.get(hdr.id);
    if (c) c.add(hdr, bytes);
  }
  return true;
}

function mkdirs(FS, dir) {
  const parts = dir.split("/").filter(Boolean);
  let cur = "";
  for (const p of parts) {
    cur += "/" + p;
    try { FS.mkdir(cur); } catch (e) { }
  }
}

function waitStep(ms) {
  // sleep until the page bumps the wake counter (new mail or a data chunk) or ms pass
  const seen = Atomics.load(ctrl, 2);
  if (Atomics.load(ctrl, 0) === 1 || Atomics.load(dctl, 0) === 1) return;
  Atomics.wait(ctrl, 2, seen, Math.max(0, ms));
}

self.qtw_wait = function (ms) {
  const end = performance.now() + ms;
  for (; ;) {
    while (takeChunk()) { }
    const s = takeMail();
    if (s) return s;
    const left = end - performance.now();
    if (left <= 0) return "";
    waitStep(Math.min(left, 100));
  }
};

// a request to the page that the page answers through the data channel (decode a sound, read a file part...)
let reqSeq = 0;
function request(kind, payload, transfer, bytes) {
  const id = ++reqSeq;
  const col = { parts: [], hdr: null, done: false, size: 0, add(h, b) { this.hdr = h; if (b.length) { this.parts.push(b); this.size += b.length; } if (h.last) this.done = true; } };
  pending.set(id, col);
  post({ type: "req", kind: kind, id: id, payload: payload, bytes: bytes }, transfer);
  const t0 = performance.now();
  while (!col.done) {
    while (takeChunk()) { }
    if (col.done) break;
    waitStep(200);
    if (performance.now() - t0 > 600000) break;
  }
  pending.delete(id);
  const out = new Uint8Array(col.size);
  let o = 0;
  for (const p of col.parts) { out.set(p, o); o += p.length; }
  return { hdr: col.hdr || {}, bytes: out };
}

self.qtw_decode = function (pyBytes) {
  const b = pyBytes.toJs ? pyBytes.toJs() : pyBytes;
  const copy = new Uint8Array(b);
  const r = request("decode", { size: copy.length }, [copy.buffer], copy);
  if (r.hdr.error) return { error: r.hdr.error };
  return { sr: r.hdr.sr, ch: r.hdr.ch, frames: r.hdr.frames, data: new Float32Array(r.bytes.buffer, 0, r.bytes.length >> 2) };
};

// LocalTube: lengths and thumbnails of videos (the page reads them with a <video> element)
self.qtw_vreq = function (op, path, a, b, c) {
  const r = request("video", { op: op, path: path, a: a, b: b, c: c });
  return [JSON.stringify(r.hdr || {}), r.bytes];
};
self.qtw_vblob = function (path, data) {
  const b = new Uint8Array(data.toJs ? data.toJs() : data);
  post({ type: "vblob", path: path, data: b }, [b.buffer]);
};

// video export: the page encodes (WebCodecs) - a request waits for its answer, frames are just sent
self.qtw_venc = function (json, pcm) {
  let b = null, tr = [];
  if (pcm) { const x = pcm.toJs ? pcm.toJs() : pcm; b = new Uint8Array(x); tr = [b.buffer]; }
  const r = request("venc", { q: json }, tr, b);
  return JSON.stringify(r.hdr || {});
};
self.qtw_venc_frame = function (data, key) {
  const x = data.toJs ? data.toJs() : data;
  const b = new Uint8Array(x);
  post({ type: "vframe", data: b, key: !!key }, [b.buffer]);
};

self.qtw_decode_path = function (path) {
  const r = request("decode", { path: path });
  if (r.hdr.error) return { error: r.hdr.error };
  return { sr: r.hdr.sr, ch: r.hdr.ch, frames: r.hdr.frames, data: new Float32Array(r.bytes.buffer, 0, r.bytes.length >> 2) };
};
// OGG files: Opus sound in an Ogg file, encoded by the page
self.qtw_ogg = function (pcm, ch, sr) {
  const x = pcm.toJs ? pcm.toJs() : pcm, b = new Uint8Array(x);
  const r = request("ogg", { ch: ch, sr: sr }, [b.buffer], b);
  if (r.hdr.error) return { error: r.hdr.error };
  return { data: r.bytes };
};

self.qtw_post = function (json, n) {
  const bms = bitmapQueue.splice(0);
  post({ type: "ops", ops: json, bitmaps: bms }, bms.map(x => x[1]));
};

self.qtw_persist = function (path, data) {
  const b = new Uint8Array(data.toJs ? data.toJs() : data);
  post({ type: "persist", path: path, data: b }, [b.buffer]);
};

self.qtw_download = function (name, data) {
  const b = new Uint8Array(data.toJs ? data.toJs() : data);
  post({ type: "download", name: name, data: b }, [b.buffer]);
};

self.qtw_log = function (t) { post({ type: "log", text: String(t) }); };

// ---------------------------------------------------------------------------------------------- MP3 (lamejs)
self.qtw_mp3 = function (pcm, channels, sr, kbps) {
  const a = pcm.toJs ? pcm.toJs() : pcm;
  const s16 = new Int16Array(a.buffer, a.byteOffset, a.byteLength >> 1);
  const ch = channels | 0;
  const encd = new lamejs.Mp3Encoder(ch, sr | 0, kbps | 0);
  const n = s16.length / ch;
  const block = 1152 * 8;
  const out = [];
  let total = 0;
  if (ch === 1) {
    for (let i = 0; i < n; i += block) {
      const m = encd.encodeBuffer(s16.subarray(i, Math.min(n, i + block)));
      if (m.length) { out.push(new Uint8Array(m)); total += m.length; }
    }
  } else {
    const L = new Int16Array(n), R = new Int16Array(n);
    for (let i = 0; i < n; i++) { L[i] = s16[2 * i]; R[i] = s16[2 * i + 1]; }
    for (let i = 0; i < n; i += block) {
      const e = Math.min(n, i + block);
      const m = encd.encodeBuffer(L.subarray(i, e), R.subarray(i, e));
      if (m.length) { out.push(new Uint8Array(m)); total += m.length; }
    }
  }
  const f = encd.flush();
  if (f.length) { out.push(new Uint8Array(f)); total += f.length; }
  const res = new Uint8Array(total);
  let o = 0;
  for (const p of out) { res.set(p, o); o += p.length; }
  return res;
};

// ---------------------------------------------------------------------------------------------- audio ring
// The page's AudioWorklet plays from a shared ring buffer (stereo float32); the Python sounddevice stand-in fills it.
let ringSR = 44100;
self.qtw_audio_open = function (sr) {
  sr = sr | 0;
  if (Atomics.load(rctl, 3) === 1 && sr === ringSR) return true;
  ringSR = sr;
  Atomics.store(rctl, 0, 0); Atomics.store(rctl, 1, 0);
  Atomics.store(rctl, 2, sr); Atomics.store(rctl, 3, 1);
  post({ type: "audio", on: true, sr: sr });
  return true;
};
self.qtw_audio_close = function () {
  Atomics.store(rctl, 3, 0);
  post({ type: "audio", on: false });
};
self.qtw_audio_buffered = function () {
  return Atomics.load(rctl, 0) - Atomics.load(rctl, 1);
};
self.qtw_audio_written = function () { return Atomics.load(rctl, 0); };
// a file that belongs to the program (the demo song), fetched while Python waits
self.qtw_fetch = function (url) {
  try {
    const x = new XMLHttpRequest();
    x.open("GET", new URL(url, self.location.href).href, false);
    x.responseType = "arraybuffer";
    x.send();
    return x.status === 200 && x.response ? new Uint8Array(x.response) : null;
  } catch (e) { return null; }
};
self.qtw_audio_latency = function () { return rctl[4] / 1000.0; };
self.qtw_audio_write = function (data) {
  const f = data.toJs ? data.toJs() : data;
  const a = new Float32Array(f.buffer, f.byteOffset, f.byteLength >> 2);
  const cap = ring.length >> 1;
  let w = Atomics.load(rctl, 0);
  const frames = a.length >> 1;
  for (let i = 0; i < frames; i++) {
    const p = (w % cap) * 2;
    ring[p] = a[2 * i]; ring[p + 1] = a[2 * i + 1];
    w++;
  }
  Atomics.store(rctl, 0, w);
};
self.qtw_audio_cap = function () { return ring.length >> 1; };

// ---------------------------------------------------------------------------------------------- canvas painting
const measureCtx = new OffscreenCanvas(4, 4).getContext("2d");
self.qtw_measure = function (font, text) { measureCtx.font = font; return measureCtx.measureText(text).width; };
self.qtw_vmetrics = function (font) {
  measureCtx.font = font;
  const m = measureCtx.measureText("Hg");
  const a = m.fontBoundingBoxAscent || m.actualBoundingBoxAscent || 10;
  const d = m.fontBoundingBoxDescent || m.actualBoundingBoxDescent || 3;
  return [a, d];
};

const images = new Map();     // QImage id -> OffscreenCanvas
const bitmapQueue = [];       // [key, ImageBitmap] waiting to go with the next ops message
const widgetCanvases = new Map();

function imgCanvas(id, w, h) {
  let c = images.get(id);
  if (!c) { c = new OffscreenCanvas(Math.max(1, w | 0), Math.max(1, h | 0)); images.set(id, c); }
  return c;
}
self.qtw_img_new = function (id, w, h) { images.set(id, new OffscreenCanvas(Math.max(1, w | 0), Math.max(1, h | 0))); };
self.qtw_img_drop = function (id) { images.delete(id); };
self.qtw_img_put = function (id, w, h, data) {
  const b = data.toJs ? data.toJs() : data;
  const c = new OffscreenCanvas(w, h);
  c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(b.buffer, b.byteOffset, w * h * 4), w, h), 0, 0);
  images.set(id, c);
};
self.qtw_img_fill = function (id, css) {
  const c = images.get(id); if (!c) return;
  const x = c.getContext("2d");
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = "copy"; x.fillStyle = css; x.fillRect(0, 0, c.width, c.height); x.restore();
};
self.qtw_img_get = function (id) {
  const c = images.get(id); if (!c) return new Uint8Array(0);
  return new Uint8Array(c.getContext("2d").getImageData(0, 0, c.width, c.height).data.buffer);
};
self.qtw_img_pixel = function (id, x, y) {
  const c = images.get(id); if (!c) return [0, 0, 0, 0];
  return Array.from(c.getContext("2d").getImageData(x, y, 1, 1).data);
};
self.qtw_img_copy = function (src, dst) {
  const s = images.get(src); if (!s) return;
  const c = new OffscreenCanvas(s.width, s.height);
  c.getContext("2d").drawImage(s, 0, 0);
  images.set(dst, c);
};
self.qtw_img_blit = function (src, dst, sx, sy, sw, sh, dx, dy, dw, dh, smooth) {
  const s = images.get(src); if (!s) return;
  let d = images.get(dst);
  if (!d || d.width !== Math.round(dw) || d.height !== Math.round(dh)) { d = new OffscreenCanvas(Math.max(1, Math.round(dw)), Math.max(1, Math.round(dh))); images.set(dst, d); }
  const x = d.getContext("2d");
  x.imageSmoothingEnabled = !!smooth; x.imageSmoothingQuality = "high";
  x.drawImage(s, sx, sy, sw, sh, dx, dy, dw, dh);
};
self.qtw_img_mirror = function (src, dst, h, v) {
  const s = images.get(src); if (!s) return;
  const d = new OffscreenCanvas(s.width, s.height);
  const x = d.getContext("2d");
  x.translate(h ? s.width : 0, v ? s.height : 0); x.scale(h ? -1 : 1, v ? -1 : 1); x.drawImage(s, 0, 0);
  images.set(dst, d);
};
self.qtw_img_decode = function (id, data) { return null; };
self.qtw_img_paint = function (id, json) {
  const c = images.get(id); if (!c) return;
  paint(c.getContext("2d"), JSON.parse(json), 1, c.width, c.height);
};
self.qtw_img_bitmap = function (id, key) {
  const s = images.get(id); if (!s) return;
  const c = new OffscreenCanvas(s.width, s.height);
  c.getContext("2d").drawImage(s, 0, 0);
  bitmapQueue.push([key, c.transferToImageBitmap()]);
};
self.qtw_paint_widget = function (key, w, h, dpr, json) {
  const W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr));
  let c = widgetCanvases.get(key);
  if (!c || c.width !== W || c.height !== H) { c = new OffscreenCanvas(W, H); widgetCanvases.set(key, c); }
  const x = c.getContext("2d");
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, W, H);
  paint(x, JSON.parse(json), dpr, w, h);
  const bm = c.transferToImageBitmap();
  for (let i = bitmapQueue.length - 1; i >= 0; i--) if (bitmapQueue[i][0] === key) { try { bitmapQueue[i][1].close(); } catch (e) { } bitmapQueue.splice(i, 1); }
  bitmapQueue.push([key, bm]);
};

const COMP = ["source-over", "destination-over", "destination-out", "copy", "destination-over", "source-in", "destination-in",
  "source-out", "destination-out", "source-atop", "destination-atop", "xor", "lighter", "multiply", "screen", "overlay",
  "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion"];

function mkStyle(x, spec, bbox) {
  if (spec === null || spec === undefined) return null;
  if (typeof spec === "string") return spec;
  let g;
  const ob = spec.m === 2 && bbox;
  const mapx = v => ob ? bbox[0] + v * bbox[2] : v, mapy = v => ob ? bbox[1] + v * bbox[3] : v;
  if (spec.lg) {
    const p = spec.lg;
    g = x.createLinearGradient(mapx(p[0]), mapy(p[1]), mapx(p[2]), mapy(p[3]));
  } else if (spec.rg) {
    const p = spec.rg;
    const r = ob ? p[5] * Math.max(bbox[2], bbox[3]) : p[5];
    g = x.createRadialGradient(mapx(p[0]), mapy(p[1]), 0, mapx(p[3]), mapy(p[4]), Math.max(0.0001, r));
  } else if (spec.cg) {
    const p = spec.cg;
    if (x.createConicGradient) g = x.createConicGradient(-p[2] * Math.PI / 180, p[0], p[1]);
    else return spec.s && spec.s.length ? spec.s[0][1] : "#000";
  } else return "#000";
  for (const s of spec.s || []) { try { g.addColorStop(Math.max(0, Math.min(1, s[0])), s[1]); } catch (e) { } }
  return g;
}

const DASH = { 2: [4, 2], 3: [1, 2], 4: [4, 2, 1, 2], 5: [4, 2, 1, 2, 1, 2] };

function paint(x, ops, scale, W, H) {
  let pen = ["#000", 1, 1, 16, 64, null], brush = null, font = "13px sans-serif", aa = false, smooth = false, alpha = 1, comp = 0;
  let m = [1, 0, 0, 1, 0, 0];
  let clip = null;           // [x,y,w,h, matrix] or {path, matrix}
  const stack = [];
  x.save();                  // base level for clipping
  let clipSaved = false;
  const setM = () => x.setTransform(m[0] * scale, m[1] * scale, m[2] * scale, m[3] * scale, m[4] * scale, m[5] * scale);
  const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
  a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  function applyClip() {
    if (clipSaved) { x.restore(); clipSaved = false; }
    if (!clip) return;
    x.save(); clipSaved = true;
    const cm = clip.m;
    x.setTransform(cm[0] * scale, cm[1] * scale, cm[2] * scale, cm[3] * scale, cm[4] * scale, cm[5] * scale);
    x.beginPath();
    if (clip.r) x.rect(clip.r[0], clip.r[1], clip.r[2], clip.r[3]);
    else buildPath(x, clip.p);
    x.clip(clip.p && clip.p[0] === 0 ? "evenodd" : "nonzero");
  }
  function usePen() {
    if (!pen) return false;
    const w = pen[1] <= 0 ? 1 / scale : pen[1];
    x.lineWidth = w;
    x.strokeStyle = mkStyle(x, pen[0]) || "#000";
    x.lineCap = pen[3] === 32 ? "round" : pen[3] === 16 ? "square" : "butt";
    x.lineJoin = pen[4] === 128 ? "round" : pen[4] === 64 ? "bevel" : "miter";
    const d = pen[2] === 6 && pen[5] ? pen[5] : DASH[pen[2]];
    x.setLineDash(d ? d.map(v => v * Math.max(1, w)) : []);
    return true;
  }
  function prep() { setM(); x.globalAlpha = alpha; x.globalCompositeOperation = COMP[comp] || "source-over"; x.font = font; x.imageSmoothingEnabled = smooth || true; }
  const off = () => (!aa && pen && Math.round(pen[1] <= 0 ? 1 : pen[1]) % 2 === 1) ? 0.5 : 0;
  for (let i = 0; i < ops.length; i++) {
    const o = ops[i];
    try {
      switch (o[0]) {
        case "pen": pen = o[1]; break;
        case "brush": brush = o[1]; break;
        case "font": font = o[1]; break;
        case "aa": aa = !!o[1]; break;
        case "smooth": smooth = !!o[1]; break;
        case "alpha": alpha = o[1]; break;
        case "comp": comp = o[1]; break;
        case "save": stack.push([pen, brush, font, aa, smooth, alpha, comp, m.slice(), clip]); break;
        case "restore": {
          const s = stack.pop(); if (!s) break;
          const oldClip = clip;
          [pen, brush, font, aa, smooth, alpha, comp, m, clip] = s;
          if (oldClip !== clip) applyClip();
          break;
        }
        case "tr": m = mul(m, [1, 0, 0, 1, o[1], o[2]]); break;
        case "rot": { const r = o[1] * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); m = mul(m, [c, s, -s, c, 0, 0]); break; }
        case "sc": m = mul(m, [o[1], 0, 0, o[2], 0, 0]); break;
        case "reset": m = [1, 0, 0, 1, 0, 0]; break;
        case "tf": m = o[2] ? mul(m, o[1]) : o[1].slice(); break;
        case "clip": clip = { r: [o[1], o[2], o[3], o[4]], m: m.slice() }; applyClip(); break;
        case "clippath": clip = { p: o[1], m: m.slice() }; applyClip(); break;
        case "noclip": clip = null; applyClip(); break;
        case "fill": {
          prep();
          const st = mkStyle(x, o[5], [o[1], o[2], o[3], o[4]]);
          if (st) { x.fillStyle = st; x.fillRect(o[1], o[2], o[3], o[4]); }
          break;
        }
        case "erase": prep(); x.clearRect(o[1], o[2], o[3], o[4]); break;
        case "rect": {
          prep();
          const b = mkStyle(x, brush, [o[1], o[2], o[3], o[4]]);
          if (b) { x.fillStyle = b; x.fillRect(o[1], o[2], o[3], o[4]); }
          if (usePen()) { const f = off(); x.strokeRect(o[1] + f, o[2] + f, o[3], o[4]); }
          break;
        }
        case "rrect": {
          prep();
          x.beginPath();
          rrect(x, o[1], o[2], o[3], o[4], o[5], o[6]);
          const b = mkStyle(x, brush, [o[1], o[2], o[3], o[4]]);
          if (b) { x.fillStyle = b; x.fill(); }
          if (usePen()) x.stroke();
          break;
        }
        case "ell": {
          prep();
          x.beginPath();
          x.ellipse(o[1], o[2], Math.abs(o[3]), Math.abs(o[4]), 0, 0, Math.PI * 2);
          const b = mkStyle(x, brush, [o[1] - o[3], o[2] - o[4], 2 * o[3], 2 * o[4]]);
          if (b) { x.fillStyle = b; x.fill(); }
          if (usePen()) x.stroke();
          break;
        }
        case "line": {
          if (!pen) break;
          prep(); usePen();
          const f = off();
          x.beginPath(); x.moveTo(o[1] + f, o[2] + f); x.lineTo(o[3] + f, o[4] + f); x.stroke();
          break;
        }
        case "lines": {
          if (!pen) break;
          prep(); usePen();
          const f = off(), a = o[1];
          x.beginPath();
          for (let k = 0; k + 3 < a.length; k += 4) { x.moveTo(a[k] + f, a[k + 1] + f); x.lineTo(a[k + 2] + f, a[k + 3] + f); }
          x.stroke();
          break;
        }
        case "point": {
          if (!pen) break;
          prep();
          x.fillStyle = mkStyle(x, pen[0]) || "#000";
          const w = Math.max(1, pen[1]);
          x.fillRect(o[1] - w / 2, o[2] - w / 2, w, w);
          break;
        }
        case "poly": {
          const a = o[1]; if (a.length < 4) break;
          prep();
          x.beginPath(); x.moveTo(a[0], a[1]);
          let mnx = a[0], mny = a[1], mxx = a[0], mxy = a[1];
          for (let k = 2; k + 1 < a.length; k += 2) { x.lineTo(a[k], a[k + 1]); mnx = Math.min(mnx, a[k]); mxx = Math.max(mxx, a[k]); mny = Math.min(mny, a[k + 1]); mxy = Math.max(mxy, a[k + 1]); }
          if (o[2]) {
            x.closePath();
            const b = mkStyle(x, brush, [mnx, mny, mxx - mnx, mxy - mny]);
            if (b) { x.fillStyle = b; x.fill(); }
          }
          if (usePen()) x.stroke();
          break;
        }
        case "path": case "fpath": case "spath": {
          prep();
          x.beginPath();
          const bb = buildPath(x, o[1]);
          const rule = o[1][0] === 0 ? "evenodd" : "nonzero";
          if (o[0] === "fpath") { const b = mkStyle(x, o[2], bb); if (b) { x.fillStyle = b; x.fill(rule); } break; }
          if (o[0] === "spath") { const sp = pen; pen = o[2]; if (usePen()) x.stroke(); pen = sp; break; }
          const b = mkStyle(x, brush, bb);
          if (b) { x.fillStyle = b; x.fill(rule); }
          if (usePen()) x.stroke();
          break;
        }
        case "arc": {
          prep();
          const [_, cx, cy, rx, ry, a0, span, kind] = o;
          const s = -a0 * Math.PI / 180, e = -(a0 + span) * Math.PI / 180;
          x.beginPath();
          if (kind === 1) x.moveTo(cx, cy);
          x.ellipse(cx, cy, Math.abs(rx), Math.abs(ry), 0, s, e, span > 0);
          if (kind >= 1) {
            x.closePath();
            const b = mkStyle(x, brush, [cx - rx, cy - ry, 2 * rx, 2 * ry]);
            if (b) { x.fillStyle = b; x.fill(); }
          }
          if (usePen()) x.stroke();
          break;
        }
        case "text": {
          prep();
          drawText(x, o[1], o[2], o[3], o[4], o[5], o[6], pen);
          break;
        }
        case "textat": {
          prep();
          x.fillStyle = pen ? (mkStyle(x, pen[0]) || "#000") : "#000";
          x.textBaseline = "alphabetic"; x.textAlign = "left";
          x.fillText(o[3], o[1], o[2]);
          break;
        }
        case "img": {
          const c = images.get(o[1]); if (!c) break;
          prep();
          x.imageSmoothingEnabled = smooth || (o[8] !== o[4] || o[9] !== o[5]) && smooth;
          x.imageSmoothingQuality = "high";
          if (smooth) x.imageSmoothingEnabled = true;
          x.drawImage(c, o[2], o[3], o[4], o[5], o[6], o[7], o[8], o[9]);
          break;
        }
      }
    } catch (err) { /* one bad step must not stop the picture */ }
  }
  if (clipSaved) x.restore();
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
}

function rrect(x, X, Y, w, h, rx, ry) {
  rx = Math.min(Math.abs(rx), w / 2); ry = Math.min(Math.abs(ry), h / 2);
  if (x.roundRect) { x.roundRect(X, Y, w, h, [Math.min(rx, ry)]); return; }
  x.moveTo(X + rx, Y); x.lineTo(X + w - rx, Y); x.quadraticCurveTo(X + w, Y, X + w, Y + ry); x.lineTo(X + w, Y + h - ry);
  x.quadraticCurveTo(X + w, Y + h, X + w - rx, Y + h); x.lineTo(X + rx, Y + h); x.quadraticCurveTo(X, Y + h, X, Y + h - ry);
  x.lineTo(X, Y + ry); x.quadraticCurveTo(X, Y, X + rx, Y); x.closePath();
}

function buildPath(x, spec) {
  let mnx = 1e9, mny = 1e9, mxx = -1e9, mxy = -1e9;
  const see = (a, b) => { mnx = Math.min(mnx, a); mxx = Math.max(mxx, a); mny = Math.min(mny, b); mxy = Math.max(mxy, b); };
  for (let i = 1; i < spec.length; i++) {
    const c = spec[i];
    switch (c[0]) {
      case "M": x.moveTo(c[1], c[2]); see(c[1], c[2]); break;
      case "L": x.lineTo(c[1], c[2]); see(c[1], c[2]); break;
      case "C": x.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]); see(c[5], c[6]); see(c[1], c[2]); see(c[3], c[4]); break;
      case "Q": x.quadraticCurveTo(c[1], c[2], c[3], c[4]); see(c[3], c[4]); break;
      case "Z": x.closePath(); break;
      case "R": x.rect(c[1], c[2], c[3], c[4]); see(c[1], c[2]); see(c[1] + c[3], c[2] + c[4]); break;
      case "RR": rrect(x, c[1], c[2], c[3], c[4], c[5], c[6]); see(c[1], c[2]); see(c[1] + c[3], c[2] + c[4]); break;
      case "E": x.moveTo(c[1] + c[3], c[2]); x.ellipse(c[1], c[2], Math.abs(c[3]), Math.abs(c[4]), 0, 0, Math.PI * 2); see(c[1] - c[3], c[2] - c[4]); see(c[1] + c[3], c[2] + c[4]); break;
      case "A": { const s = -c[5] * Math.PI / 180, e = -(c[5] + c[6]) * Math.PI / 180; x.ellipse(c[1], c[2], Math.abs(c[3]), Math.abs(c[4]), 0, s, e, c[6] > 0); see(c[1] - c[3], c[2] - c[4]); see(c[1] + c[3], c[2] + c[4]); break; }
    }
  }
  return [mnx, mny, mxx - mnx, mxy - mny];
}

function wrapLines(x, text, width, wrap) {
  const out = [];
  for (const para of String(text).split("\n")) {
    if (!wrap || width <= 0) { out.push(para); continue; }
    const words = para.split(" ");
    let cur = "";
    for (const w of words) {
      const t = cur ? cur + " " + w : w;
      if (!cur || x.measureText(t).width <= width) cur = t;
      else { out.push(cur); cur = w; }
    }
    out.push(cur);
  }
  return out;
}

function drawText(x, X, Y, w, h, flags, text, pen) {
  x.fillStyle = pen ? (mkStyle(x, pen[0]) || "#000") : "#000";
  const m = x.measureText("Hg");
  const asc = m.fontBoundingBoxAscent || 11, des = m.fontBoundingBoxDescent || 3;
  const lh = asc + des;
  const lines = wrapLines(x, text.replace(/&(?!&)/g, (flags & 0x800) ? "" : "&"), w, (flags & 0x1000) || (flags & 0x2000));
  const total = lines.length * lh;
  let y0 = Y;
  if (flags & 0x80) y0 = Y + (h - total) / 2;
  else if (flags & 0x40) y0 = Y + h - total;
  x.textBaseline = "alphabetic";
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    let tx = X;
    if (flags & 0x4) { x.textAlign = "center"; tx = X + w / 2; }
    else if (flags & 0x2) { x.textAlign = "right"; tx = X + w; }
    else x.textAlign = "left";
    x.fillText(ln, tx, y0 + i * lh + asc);
  }
  x.textAlign = "left";
}

// ---------------------------------------------------------------------------------------------- boot
self.onmessage = async function (e) {
  const d = e.data;
  if (d.type !== "init") return;
  ctrl = new Int32Array(d.ctrl); mail = new Uint8Array(d.mail);
  dctl = new Int32Array(d.dctl); dhdr = new Uint8Array(d.dhdr); dbuf = new Uint8Array(d.dbuf);
  ring = new Float32Array(d.ring); rctl = new Int32Array(d.rctl);
  try {
    status("Loading the Python engine…", 5);
    py = await loadPyodide({ indexURL: new URL("pyodide/", self.location.href).href, stdout: t => post({ type: "log", text: t }), stderr: t => post({ type: "log", text: t, err: true }) });
    status("Loading numpy and scipy…", 30);
    await py.loadPackage(["numpy", "scipy"], { messageCallback: () => { } });
    // the same typeface for text painted by the program (the tape, the dials) as for the buttons around it
    try {
      const f = new FontFace("Segoe UI", "url(fonts/archivo-latin.woff2)", { weight: "400 700" });
      self.fonts.add(await f.load());
    } catch (err) { post({ type: "log", text: "font: " + err, err: true }); }
    status("Loading EasyMix Studio…", 70);
    const app = new Uint8Array(await (await fetch("app.zip?v=213")).arrayBuffer());
    py.FS.mkdirTree("/app");
    py.unpackArchive(app, "zip", { extractDir: "/app" });
    // the song library: the catalog is small; the 84 MB MIDI zip is read in parts only when a song is used
    py.FS.mkdirTree("/app/library");
    try {
      const cat = new Uint8Array(await (await fetch("library/catalog.json.gz")).arrayBuffer());
      py.FS.writeFile("/app/library/catalog.json.gz", cat);
      py.FS.createLazyFile("/app/library", "songs_midi.zip", new URL("library/songs_midi.zip", self.location.href).href, true, false);
    } catch (err) { post({ type: "log", text: "library not found: " + err, err: true }); }
    // saved settings, presets, playlists, recovery files
    py.FS.mkdirTree("/data"); py.FS.mkdirTree("/export"); py.FS.mkdirTree("/files"); py.FS.mkdirTree("/home/pyodide");
    for (const [p, b] of d.saved || []) {
      try { mkdirs(py.FS, p.substring(0, p.lastIndexOf("/"))); py.FS.writeFile(p, b); } catch (err) { }
    }
    status("Starting…", 92);
    py.runPython(`
import sys, os
sys.path.insert(0, "/app")
os.chdir("/app")
os.environ["LOCALAPPDATA"] = "/data"
os.environ["HOME"] = "/home/pyodide"
import qtweb_boot
`);
    post({ type: "started" });
    py.runPython("qtweb_boot.run()");
    post({ type: "ended" });
  } catch (err) {
    post({ type: "fatal", text: String(err && err.message || "") + "\n" + String(err && err.stack || err) });
  }
};
