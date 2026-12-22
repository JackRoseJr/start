// MP4 export in the browser: frames drawn by the style renderer, audio rendered in chunks, H.264 + AAC (or Opus)
// through WebCodecs, muxed as a streaming fragmented MP4 so long songs never sit in memory twice.

async function pickVideo(w, h, fps) {
  for (const codec of ['avc1.640028', 'avc1.4d0028', 'avc1.420028', 'avc1.640032']) {
    const cfg = { codec, width: w, height: h, bitrate: w >= 1900 ? 4_000_000 : 2_500_000, framerate: fps, latencyMode: 'quality', avc: { format: 'avc' } };
    try { if ((await VideoEncoder.isConfigSupported(cfg)).supported) return cfg; } catch (e) { }
  }
  return null;
}
async function pickAudio() {
  for (const [codec, mux] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) {
    const cfg = { codec, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 };
    try { if ((await AudioEncoder.isConfigSupported(cfg)).supported) return [cfg, mux]; } catch (e) { }
  }
  return [null, null];
}
export const canExport = () => typeof VideoEncoder !== 'undefined' && typeof AudioEncoder !== 'undefined';

// draw(t) paints the frame for board time t onto `canvas`; song time = board time - pre
export async function exportMp4({ song, audio, canvas, draw, pre, fps = 30, onProgress, signal, Mp4Muxer }) {
  const W = canvas.width, H = canvas.height;
  const vcfg = await pickVideo(W, H, fps); const [acfg, amux] = await pickAudio();
  if (!vcfg) throw new Error('This browser cannot encode H.264 video. Use a recent Chrome or Edge.');
  const parts = [];
  const muxer = new Mp4Muxer.Muxer({
    target: new Mp4Muxer.StreamTarget({ onData: (data, position) => parts.push([position, data.slice()]), chunked: true, chunkSize: 4 * 1024 * 1024 }),
    video: { codec: 'avc', width: W, height: H, frameRate: fps },
    audio: acfg ? { codec: amux, sampleRate: 48000, numberOfChannels: 2 } : undefined,
    fastStart: 'fragmented', firstTimestampBehavior: 'offset'
  });
  let err = null;
  const ve = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => err = e }); ve.configure(vcfg);
  const ae = acfg ? new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => err = e }) : null; if (ae) ae.configure(acfg);
  const total = pre + song.end + 2.5, nFrames = Math.ceil(total * fps);
  const CH = 20; let audioUpTo = 0;                                  // board-time seconds of audio already encoded
  const pushAudio = async (upTo) => {
    while (ae && audioUpTo < Math.min(upTo, total)) {
      const a0 = audioUpTo, a1 = Math.min(total, a0 + CH); let L, R;
      if (a1 <= pre) { L = new Float32Array(Math.round((a1 - a0) * 48000)); R = L; }
      else {
        const s0 = Math.max(0, a0 - pre), s1 = a1 - pre; [L, R] = await audio(s0, s1);
        if (a0 < pre) { const pad = Math.round((pre - a0) * 48000); const L2 = new Float32Array(pad + L.length), R2 = new Float32Array(pad + R.length); L2.set(L, pad); R2.set(R, pad); L = L2; R = R2; }
      }
      if (a1 >= total) { const f = Math.min(L.length, 48000); for (let i = 0; i < f; i++) { const k = (f - i) / f; L[L.length - f + i] *= k; R[R.length - f + i] *= k; } }
      const n = L.length, block = 4800;
      for (let i = 0; i < n; i += block) {
        const m = Math.min(block, n - i), data = new Float32Array(m * 2); data.set(L.subarray(i, i + m), 0); data.set(R.subarray(i, i + m), m);
        const ad = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: m, numberOfChannels: 2, timestamp: Math.round((a0 + i / 48000) * 1e6), data });
        ae.encode(ad); ad.close();
      }
      audioUpTo = a1;
    }
  };
  for (let i = 0; i < nFrames; i++) {
    if (signal && signal.aborted) throw new Error('Export cancelled');
    if (err) throw err;
    const t = i / fps;
    if (t + 2 > audioUpTo) await pushAudio(t + CH);
    draw(t, i ? (i - 1) / fps : null);
    const fr = new VideoFrame(canvas, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
    ve.encode(fr, { keyFrame: i % (fps * 4) === 0 }); fr.close();
    while (ve.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 1));
    if (i % 15 === 0) { onProgress && onProgress(i / nFrames); await new Promise(r => setTimeout(r, 0)); }
  }
  await pushAudio(total);
  await ve.flush(); if (ae) await ae.flush(); muxer.finalize();
  if (err) throw err;
  onProgress && onProgress(1);
  parts.sort((a, b) => a[0] - b[0]);            // fragmented MP4 writes in order; sort just in case
  return new Blob(parts.map(p => p[1]), { type: 'video/mp4' });
}

// store-only ZIP of finished videos (MP4 is already compressed)
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
async function crc32(blob) { let c = 0xFFFFFFFF; const r = blob.stream().getReader(); for (; ;) { const { done, value } = await r.read(); if (done) break; for (let i = 0; i < value.length; i++) c = CRC[(c ^ value[i]) & 255] ^ (c >>> 8); } return (c ^ 0xFFFFFFFF) >>> 0; }
export async function zipBlobs(files) {
  const out = [], cen = []; let off = 0; const enc = new TextEncoder();
  for (const f of files) {
    const name = enc.encode(f.name), crc = await crc32(f.blob), size = f.blob.size;
    const h = new DataView(new ArrayBuffer(30)); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, crc, true); h.setUint32(18, size, true); h.setUint32(22, size, true); h.setUint16(26, name.length, true);
    out.push(h.buffer, name, f.blob);
    const c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint32(16, crc, true); c.setUint32(20, size, true); c.setUint32(24, size, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    cen.push(c.buffer, name); off += 30 + name.length + size;
  }
  const cs = cen.reduce((s, p) => s + p.byteLength, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
  return new Blob([...out, ...cen, e.buffer], { type: 'application/zip' });
}
