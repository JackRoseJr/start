// Movie files: MP4 (browser recorder), AVI (MJPEG video + PCM sound) and FLV (Screen Video + PCM sound).
// AVI and FLV are written right here in JavaScript, frame by frame, so they work in any browser.
import { showFrame, SPEEDS } from './player.js';
import { renderSoundtrack, audio, recordStream, startMusic, stopMusic, SOUNDS } from './audio.js';
import { clayUniforms } from './clay.js';
import * as store from './store.js';

const RATE = 44100;

/** Size of the movie: the screen's shape, longest side at most 1280, even numbers. */
function movieSize(canvas) {
  const w = canvas.width, h = canvas.height, k = Math.min(1, 1280 / Math.max(w, h));
  return [Math.max(2, Math.round(w * k / 2) * 2), Math.max(2, Math.round(h * k / 2) * 2)];
}

/**
 * A "source" describes a movie to export: how many frames, how fast, the picture size,
 * how to draw frame i into a 2D canvas, and its sounds. The 3D movie and the 2D mode each make one.
 */
export function source3d(app) {
  const fps = (SPEEDS[app.project.speed] || SPEEDS.normal).fps, [W, H] = movieSize(app.stage.canvas);
  return {
    count: app.project.frames.length, fps, W, H, frames: app.project.frames, music: app.project.music, voices: app.project.voices || {},
    render(i, g) {
      showFrame(app, app.project.frames[i]);
      clayUniforms.uWobbleSeed.value = (i * 13.37) % 97;
      app.stage.render();
      g.drawImage(app.stage.canvas, 0, 0, W, H);
    },
    finish() { for (const a of app.actors.values()) a.visible = true; app.texts.sync(app.project.texts || []); },
  };
}

async function eachFrame(src, each, progress) {
  const c = document.createElement('canvas');
  c.width = src.W; c.height = src.H;
  const g = c.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < src.count; i++) {
    g.clearRect(0, 0, src.W, src.H);
    src.render(i, g);
    await each(c, g, i);
    if (progress) progress((i + 1) / src.count);
    if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0)); // keep the page responsive
  }
  if (src.finish) src.finish();
}

/** The movie's sound as 16-bit samples, split per frame. */
async function soundtrack(src) {
  const { fps, count: n } = src, secs = n / fps;
  const events = [], voices = [];
  src.frames.forEach((f, i) => { if (f.sound) events.push({ time: i / fps, sound: f.sound }); });
  for (const [fid, key] of Object.entries(src.voices || {})) {
    const i = src.frames.findIndex((f) => f.id === fid);
    const blob = i >= 0 && await store.get('blobs', key);
    if (blob) voices.push({ time: i / fps, blob });
  }
  const f32 = await renderSoundtrack(secs, events, src.music, voices);
  const pcm = new Int16Array(Math.round(secs * RATE));
  for (let i = 0; i < pcm.length; i++) { const v = Math.max(-1, Math.min(1, f32[i] || 0)); pcm[i] = v < 0 ? v * 0x8000 : v * 0x7fff; }
  const per = [];
  for (let i = 0; i < n; i++) per.push(pcm.subarray(Math.round(i * RATE / fps), Math.round((i + 1) * RATE / fps)));
  return per;
}

/** Record a source in real time with the browser's recorder (MP4 or WebM), with live sound. */
export async function recordRealtime(src, kind) {
  const mime = recorderMime(kind) || recorderMime('webm');
  const c = document.createElement('canvas'); c.width = src.W; c.height = src.H;
  const g = c.getContext('2d');
  const stream = c.captureStream(30);
  audio();
  const at = recordStream().getAudioTracks()[0]; if (at) stream.addTrack(at);
  const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 4e6 } : undefined), chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  src.render(0, g);
  rec.start(250);
  await new Promise((r) => setTimeout(r, 250));
  if (src.music && src.music !== 'none') startMusic(src.music);
  for (let i = 0; i < src.count; i++) {
    const t0 = performance.now();
    g.clearRect(0, 0, src.W, src.H); src.render(i, g);
    const f = src.frames[i]; if (f && f.sound && SOUNDS[f.sound]) SOUNDS[f.sound].play();
    await new Promise((r) => setTimeout(r, Math.max(0, 1000 / src.fps - (performance.now() - t0))));
  }
  await new Promise((r) => setTimeout(r, 300));
  stopMusic();
  await new Promise((r) => { rec.onstop = r; rec.stop(); });
  if (src.finish) src.finish();
  return new Blob(chunks, { type: (mime || 'video/webm').split(';')[0] });
}

// ---------------------------------------------------------------- AVI (RIFF, MJPEG + PCM)
const enc = new TextEncoder();
function riffChunk(id, payload) {
  const len = payload.byteLength, pad = len & 1;
  const head = new DataView(new ArrayBuffer(8));
  enc.encodeInto(id, new Uint8Array(head.buffer, 0, 4)); head.setUint32(4, len, true);
  return { parts: pad ? [head.buffer, payload, new Uint8Array(1)] : [head.buffer, payload], size: 8 + len + pad };
}
function riffList(type, kind, children) {
  const size = 4 + children.reduce((s, c) => s + c.size, 0);
  const head = new DataView(new ArrayBuffer(12));
  enc.encodeInto(type, new Uint8Array(head.buffer, 0, 4)); head.setUint32(4, size, true); enc.encodeInto(kind, new Uint8Array(head.buffer, 8, 4));
  return { parts: [head.buffer, ...children.flatMap((c) => c.parts)], size: 8 + size };
}
function struct(fields) {
  const size = fields.reduce((s, [t]) => s + (t === 'u16' || t === 'i16' ? 2 : 4), 0);
  const dv = new DataView(new ArrayBuffer(size)); let o = 0;
  for (const [t, v] of fields) {
    if (t === 'u32') dv.setUint32(o, v >>> 0, true), o += 4;
    else if (t === 'u16') dv.setUint16(o, v, true), o += 2;
    else if (t === 'i16') dv.setInt16(o, v, true), o += 2;
    else { enc.encodeInto(v, new Uint8Array(dv.buffer, o, 4)); o += 4; }
  }
  return dv.buffer;
}

export async function makeAVI(app, progress, src = source3d(app)) {
  const { fps, W, H } = src;
  const audio = await soundtrack(src);
  const jpegs = [];
  await eachFrame(src, async (c) => {
    const b = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.88));
    jpegs.push(new Uint8Array(await b.arrayBuffer()));
  }, progress);
  const n = jpegs.length, maxV = Math.max(...jpegs.map((j) => j.byteLength)), maxA = Math.max(...audio.map((a) => a.byteLength));
  const avih = struct([['u32', Math.round(1e6 / fps)], ['u32', (maxV + maxA) * fps], ['u32', 0], ['u32', 0x10], ['u32', n], ['u32', 0], ['u32', 2],
    ['u32', maxV + maxA + 16], ['u32', W], ['u32', H], ['u32', 0], ['u32', 0], ['u32', 0], ['u32', 0]]);
  const vstrh = struct([['4cc', 'vids'], ['4cc', 'MJPG'], ['u32', 0], ['u16', 0], ['u16', 0], ['u32', 0], ['u32', 1], ['u32', fps], ['u32', 0], ['u32', n],
    ['u32', maxV], ['u32', 0xffffffff], ['u32', 0], ['i16', 0], ['i16', 0], ['i16', W], ['i16', H]]);
  const vstrf = struct([['u32', 40], ['u32', W], ['u32', H], ['u16', 1], ['u16', 24], ['4cc', 'MJPG'], ['u32', W * H * 3], ['u32', 0], ['u32', 0], ['u32', 0], ['u32', 0]]);
  const totalSamples = audio.reduce((s, a) => s + a.length, 0);
  const astrh = struct([['4cc', 'auds'], ['u32', 0], ['u32', 0], ['u16', 0], ['u16', 0], ['u32', 0], ['u32', 2], ['u32', RATE * 2], ['u32', 0], ['u32', totalSamples],
    ['u32', maxA], ['u32', 0xffffffff], ['u32', 2], ['i16', 0], ['i16', 0], ['i16', 0], ['i16', 0]]);
  const astrf = new ArrayBuffer(18); { const d = new DataView(astrf); d.setUint16(0, 1, true); d.setUint16(2, 1, true); d.setUint32(4, RATE, true); d.setUint32(8, RATE * 2, true); d.setUint16(12, 2, true); d.setUint16(14, 16, true); d.setUint16(16, 0, true); }
  const hdrl = riffList('LIST', 'hdrl', [riffChunk('avih', avih),
    riffList('LIST', 'strl', [riffChunk('strh', vstrh), riffChunk('strf', vstrf)]),
    riffList('LIST', 'strl', [riffChunk('strh', astrh), riffChunk('strf', astrf)])]);
  const chunks = [], idx = [];
  let off = 4; // offsets are counted from the 'movi' tag
  for (let i = 0; i < n; i++) {
    const v = riffChunk('00dc', jpegs[i]); idx.push(['00dc', 0x10, off, jpegs[i].byteLength]); off += v.size; chunks.push(v);
    const a = riffChunk('01wb', new Uint8Array(audio[i].buffer, audio[i].byteOffset, audio[i].byteLength)); idx.push(['01wb', 0x10, off, audio[i].byteLength]); off += a.size; chunks.push(a);
  }
  const movi = riffList('LIST', 'movi', chunks);
  const idx1 = riffChunk('idx1', struct(idx.flatMap(([id, fl, o, sz]) => [['4cc', id], ['u32', fl], ['u32', o], ['u32', sz]])));
  const riff = riffList('RIFF', 'AVI ', [hdrl, movi, idx1]);
  return new Blob(riff.parts, { type: 'video/x-msvideo' });
}

// ---------------------------------------------------------------- FLV (Screen Video v1 + PCM)
async function zlib(bytes) {
  const cs = new CompressionStream('deflate');
  const out = new Response(new Blob([bytes]).stream().pipeThrough(cs));
  return new Uint8Array(await out.arrayBuffer());
}
function flvTag(type, ms, data) {
  const head = new DataView(new ArrayBuffer(11)), size = data.byteLength;
  head.setUint8(0, type); head.setUint8(1, size >> 16 & 255); head.setUint16(2, size & 0xffff);
  head.setUint8(4, ms >> 16 & 255); head.setUint16(5, ms & 0xffff); head.setUint8(7, ms >>> 24 & 255);
  const tail = new DataView(new ArrayBuffer(4)); tail.setUint32(0, 11 + size);
  return [head.buffer, data, tail.buffer];
}
function amfMeta(o) {
  const parts = [], u8 = (v) => parts.push(Uint8Array.of(v)), str = (s) => { const b = enc.encode(s); const d = new DataView(new ArrayBuffer(2)); d.setUint16(0, b.length); parts.push(d.buffer, b); };
  u8(2); str('onMetaData'); u8(8); { const d = new DataView(new ArrayBuffer(4)); d.setUint32(0, Object.keys(o).length); parts.push(d.buffer); }
  for (const [k, v] of Object.entries(o)) {
    str(k);
    if (typeof v === 'boolean') { u8(1); u8(v ? 1 : 0); } else { u8(0); const d = new DataView(new ArrayBuffer(8)); d.setFloat64(0, v); parts.push(d.buffer); }
  }
  parts.push(Uint8Array.of(0, 0, 9));
  return new Uint8Array(parts.reduce((a, p) => { const b = new Uint8Array(p.buffer ? p.buffer : p); const m = new Uint8Array(a.length + b.length); m.set(a); m.set(b, a.length); return m; }, new Uint8Array(0)));
}

export async function makeFLV(app, progress, src = source3d(app)) {
  if (!window.CompressionStream) throw new Error('no-compression');
  const { fps } = src, W = Math.min(src.W, 4000), H = Math.min(src.H, 4000);
  const audio = await soundtrack(src);
  const BS = 64, cols = Math.ceil(W / BS), rows = Math.ceil(H / BS);
  const parts = [enc.encode('FLV'), Uint8Array.of(1, 5, 0, 0, 0, 9, 0, 0, 0, 0)];
  const n = src.count;
  parts.push(...flvTag(18, 0, amfMeta({ duration: n / fps, width: W, height: H, framerate: fps, videocodecid: 3, audiocodecid: 3, audiosamplerate: RATE, audiosamplesize: 16, stereo: false })));
  await eachFrame(src, async (c, g, i) => {
    const px = g.getImageData(0, 0, W, H).data, ms = Math.round(i * 1000 / fps);
    const jobs = [];
    for (let by = 0; by < rows; by++) {            // block rows from the bottom of the picture
      for (let bx = 0; bx < cols; bx++) {
        const x0 = bx * BS, bw = Math.min(BS, W - x0), yTop = H - (by + 1) * BS, bh = Math.min(BS, H - by * BS), y0 = Math.max(0, yTop);
        const raw = new Uint8Array(bw * bh * 3);
        let o = 0;
        for (let r = bh - 1; r >= 0; r--) {          // pixel rows bottom to top, BGR
          let s = ((y0 + r) * W + x0) * 4;
          for (let k = 0; k < bw; k++, s += 4) { raw[o++] = px[s + 2]; raw[o++] = px[s + 1]; raw[o++] = px[s]; }
        }
        jobs.push(zlib(raw));
      }
    }
    const blocks = await Promise.all(jobs);
    const len = 5 + blocks.reduce((s, b) => s + 2 + b.length, 0), v = new Uint8Array(len), d = new DataView(v.buffer);
    v[0] = 0x13; // keyframe, Screen Video
    d.setUint16(1, ((BS / 16 - 1) << 12) | W); d.setUint16(3, ((BS / 16 - 1) << 12) | H);
    let o = 5;
    for (const b of blocks) { d.setUint16(o, b.length); v.set(b, o + 2); o += 2 + b.length; }
    parts.push(...flvTag(9, ms, v));
    const a = audio[i], ab = new Uint8Array(1 + a.byteLength);
    ab[0] = 0x3e; ab.set(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), 1); // PCM little-endian, 44 kHz, 16-bit, mono
    parts.push(...flvTag(8, ms, ab));
  }, progress);
  return new Blob(parts, { type: 'video/x-flv' });
}

/** Which real-time recorder formats this browser has. */
export function recorderMime(kind) {
  if (!window.MediaRecorder) return '';
  const list = kind === 'mp4' ? ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4'] : ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return list.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}
