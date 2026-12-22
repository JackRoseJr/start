// EasyMix Studio (web) - video export encoder.  Produced by Jack Orville Rose Jr.
// The program draws every picture exactly like the desktop version; this file turns them into a video with the browser's own
// encoders (WebCodecs) and packs it as MP4 / MOV (mp4-muxer) or WebM / MKV (webm-muxer), then hands it to the downloads.
(() => {
  "use strict";
  let E = null;                                   // the video being made

  const VIDEO_CODECS = {
    mp4: [["avc1.640033", "avc"], ["avc1.4d0033", "avc"], ["avc1.42003e", "avc"], ["vp09.00.51.08", "vp9"], ["av01.0.08M.08", "av1"]],
    webm: [["vp09.00.51.08", "V_VP9"], ["vp8", "V_VP8"], ["av01.0.08M.08", "V_AV1"]]
  };

  async function pickVideo(kind, w, h, fps, bitrate) {
    for (const [codec, mux] of VIDEO_CODECS[kind]) {
      const cfg = { codec, width: w, height: h, framerate: fps, bitrate, bitrateMode: "variable" };
      if (codec.startsWith("avc1")) cfg.avc = { format: "avc" };
      try { const s = await VideoEncoder.isConfigSupported(cfg); if (s.supported) return [cfg, mux]; } catch (_) { }
    }
    return [null, null];
  }
  async function pickAudio(kind, ch) {
    const list = kind === "mp4" ? [["mp4a.40.2", "aac"], ["opus", "opus"]] : [["opus", "A_OPUS"]];
    for (const [codec, mux] of list) {
      const cfg = { codec, sampleRate: 48000, numberOfChannels: ch, bitrate: 192000 };
      try { const s = await AudioEncoder.isConfigSupported(cfg); if (s.supported) return [cfg, mux]; } catch (_) { }
    }
    return [null, null];
  }

  async function resample(pcm, ch, frames, sr) {
    const off = new OfflineAudioContext(ch, Math.max(1, Math.ceil(frames * 48000 / sr)), 48000);
    const buf = off.createBuffer(ch, Math.max(1, frames), sr);
    for (let c = 0; c < ch; c++) { const d = buf.getChannelData(c); for (let i = 0; i < frames; i++) d[i] = pcm[i * ch + c]; }
    const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
    return await off.startRendering();
  }

  async function open(q, bytes) {
    if (typeof VideoEncoder === "undefined" || typeof AudioEncoder === "undefined")
      throw new Error("This browser cannot make videos (it has no WebCodecs).  Chrome, Edge or a recent Safari / Firefox can.");
    abort();
    const kind = (q.container === "mp4" || q.container === "mov") ? "mp4" : "webm";
    const w = q.w, h = q.h, fps = q.fps;
    const bpp = 0.1 * Math.pow(2, (22 - (q.crf || 22)) / 6);
    const [vcfg, vmux] = await pickVideo(kind, w, h, fps, Math.round(Math.min(40e6, Math.max(8e5, w * h * fps * bpp))));
    if (!vcfg) throw new Error(`This browser cannot encode ${q.container.toUpperCase()} video at ${w}×${h}.  Try WebM or a smaller size.`);
    const ch = Math.min(2, Math.max(1, q.ch));
    const [acfg, amux] = await pickAudio(kind, ch);
    const target = kind === "mp4" ? new Mp4Muxer.ArrayBufferTarget() : new WebMMuxer.ArrayBufferTarget();
    const muxer = kind === "mp4"
      ? new Mp4Muxer.Muxer({ target, video: { codec: vmux, width: w, height: h, frameRate: fps }, audio: acfg ? { codec: amux, numberOfChannels: ch, sampleRate: 48000 } : undefined, fastStart: "in-memory", firstTimestampBehavior: "offset" })
      : new WebMMuxer.Muxer({ target, type: q.container === "mkv" ? "matroska" : "webm", video: { codec: vmux, width: w, height: h, frameRate: fps }, audio: acfg ? { codec: amux, numberOfChannels: ch, sampleRate: 48000 } : undefined, firstTimestampBehavior: "offset" });
    const e = { q, kind, w, h, fps, muxer, target, err: null, n: 0, loop: null, loops: new Map(), vmeta: null, dur: Math.round(1e6 / fps) };
    E = e;
    e.venc = new VideoEncoder({
      output: (chunk, meta) => {
        if (E !== e) return;
        if (meta && meta.decoderConfig && !e.vmeta) e.vmeta = meta;
        if (e.loop !== null) {
          const data = new Uint8Array(chunk.byteLength); chunk.copyTo(data);
          e.loops.get(e.loop).push({ data, type: chunk.type, ts: chunk.timestamp });
        } else muxer.addVideoChunk(chunk, meta);
      },
      error: x => { e.err = x; }
    });
    e.venc.configure(vcfg);
    // the sound is known from the start: encode it now
    if (acfg) {
      const pcm = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength >> 2);
      const ab = await resample(pcm, q.ch, q.frames, q.sr);
      const aenc = new AudioEncoder({ output: (chunk, meta) => { if (E === e) muxer.addAudioChunk(chunk, meta); }, error: x => { e.err = x; } });
      aenc.configure(acfg);
      const n = ab.length, step = 48000;
      for (let i = 0; i < n; i += step) {
        const m = Math.min(step, n - i), planar = new Float32Array(m * ch);
        for (let c = 0; c < ch; c++) planar.set(ab.getChannelData(Math.min(c, ab.numberOfChannels - 1)).subarray(i, i + m), c * m);
        const ad = new AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: m, numberOfChannels: ch, timestamp: Math.round(i * 1e6 / 48000), data: planar });
        aenc.encode(ad); ad.close();
      }
      await aenc.flush(); aenc.close();
    }
    if (e.err) throw e.err;
    return { ok: 1, codec: vcfg.codec };
  }

  function frame(data, key) {
    const e = E; if (!e || e.err) return;
    const ts = e.loop !== null ? e.loopN++ * e.dur : e.n * e.dur;
    const vf = new VideoFrame(data, { format: "RGBA", codedWidth: e.w, codedHeight: e.h, timestamp: ts, duration: e.dur });
    e.venc.encode(vf, { keyFrame: !!key || (e.loop === null && e.n % (e.fps * 2) === 0) });
    vf.close();
    if (e.loop === null) e.n++;
  }

  function waitQueue(e, max) {
    return new Promise(res => {
      const check = () => { if (e.err || e.venc.encodeQueueSize <= max) res(); else setTimeout(check, 4); };
      check();
    });
  }

  function place(e, parts, loopS) {
    const loopUs = Math.round(loopS * 1e6);
    let first = true;
    for (const [a, b, key] of parts) {
      const chunks = e.loops.get(key) || [];
      let left = Math.round((b - a) * 1e6), t = Math.round(a * 1e6);
      while (left > 1) {
        const lim = Math.min(left, loopUs);
        for (const c of chunks) {
          if (c.ts >= lim) break;
          e.muxer.addVideoChunkRaw(c.data, c.type, t + c.ts, ...(e.kind === "mp4" ? [e.dur, first ? e.vmeta : undefined] : [first ? e.vmeta : undefined]));
          first = false;
        }
        t += lim; left -= lim;
      }
    }
  }

  function save(name, buf) {
    const types = { mp4: "video/mp4", mov: "video/quicktime", webm: "video/webm", mkv: "video/x-matroska" };
    const blob = new Blob([buf], { type: types[E.q.container] || "application/octet-stream" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return blob.size;
  }

  function abort() {
    if (E) { try { E.venc.close(); } catch (_) { } }
    E = null;
  }

  async function handle(q, bytes) {
    const e = E;
    switch (q.op) {
      case "open": return await open(q, bytes);
      case "sync": if (!e) throw new Error("The video was stopped."); await waitQueue(e, 2); if (e.err) throw e.err; return {};
      case "loop_begin": await e.venc.flush(); e.loop = q.key; e.loopN = 0; e.loops.set(q.key, []); return {};
      case "loop_end": await e.venc.flush(); if (e.err) throw e.err; e.loop = null; return {};
      case "place": place(e, q.parts, q.loop_s); return {};
      case "finish": {
        await e.venc.flush(); if (e.err) throw e.err;
        e.venc.close();
        e.muxer.finalize();
        const size = save(e.q.name, e.target.buffer);
        E = null;
        return { size };
      }
      case "abort": abort(); return {};
    }
    return {};
  }

  // requests are answered in the order they came (the frames in between are encoded as they arrive)
  let chain = Promise.resolve();
  window.qtwVenc = (q, bytes, reply) => {
    chain = chain.then(() => handle(q, bytes)).then(h => reply(h || {}), err => { abort(); reply({ error: String(err && err.message || err) }); });
  };
  window.qtwVframe = (data, key) => { chain = chain.then(() => frame(data, key)); };
})();

// OGG files: Opus sound packed in Ogg pages (RFC 7845).  Produced by Jack Orville Rose Jr.
(() => {
  const T = new Uint32Array(256);
  for (let i = 0; i < 256; i++) { let r = i << 24; for (let k = 0; k < 8; k++) r = (r & 0x80000000) ? ((r << 1) ^ 0x04c11db7) : (r << 1); T[i] = r >>> 0; }
  const crc = b => { let c = 0; for (let i = 0; i < b.length; i++) c = ((c << 8) ^ T[((c >>> 24) ^ b[i]) & 255]) >>> 0; return c; };
  function page(packets, granule, serial, seq, flags) {
    const segs = [];
    for (const p of packets) { let n = p.length; while (n >= 255) { segs.push(255); n -= 255; } segs.push(n); }
    const body = packets.reduce((a, p) => a + p.length, 0);
    const out = new Uint8Array(27 + segs.length + body), dv = new DataView(out.buffer);
    out.set([0x4f, 0x67, 0x67, 0x53, 0, flags]);
    dv.setUint32(6, Number(BigInt.asUintN(64, BigInt(granule)) & 0xffffffffn), true);
    dv.setUint32(10, Number(BigInt.asUintN(64, BigInt(granule)) >> 32n), true);
    dv.setUint32(14, serial, true); dv.setUint32(18, seq, true);
    out[26] = segs.length; out.set(segs, 27);
    let o = 27 + segs.length; for (const p of packets) { out.set(p, o); o += p.length; }
    dv.setUint32(22, crc(out), true);
    return out;
  }
  window.qtwOggOpus = async (bytes, ch, sr) => {
    if (typeof AudioEncoder === "undefined") throw new Error("this browser has no audio encoder");
    ch = Math.min(2, Math.max(1, ch));
    const pcm = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength >> 2), frames = Math.floor(pcm.length / ch);
    const off = new OfflineAudioContext(ch, Math.max(1, Math.ceil(frames * 48000 / sr)), 48000);
    const buf = off.createBuffer(ch, Math.max(1, frames), sr);
    for (let c = 0; c < ch; c++) { const d = buf.getChannelData(c); for (let i = 0; i < frames; i++) d[i] = pcm[i * ch + c]; }
    const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
    const ab = await off.startRendering();
    const packets = []; let err = null, desc = null;
    const enc = new AudioEncoder({ output: (c, meta) => { const d = new Uint8Array(c.byteLength); c.copyTo(d); packets.push([d, c.duration]); const ds = meta && meta.decoderConfig && meta.decoderConfig.description; if (ds && !desc) desc = new Uint8Array(ds.buffer || ds, ds.byteOffset || 0, ds.byteLength); }, error: e => { err = e; } });
    enc.configure({ codec: "opus", sampleRate: 48000, numberOfChannels: ch, bitrate: 160000 });
    for (let i = 0; i < ab.length; i += 48000) {
      const m = Math.min(48000, ab.length - i), pl = new Float32Array(m * ch);
      for (let c = 0; c < ch; c++) pl.set(ab.getChannelData(c).subarray(i, i + m), c * m);
      const ad = new AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: m, numberOfChannels: ch, timestamp: Math.round(i * 1e6 / 48000), data: pl });
      enc.encode(ad); ad.close();
    }
    await enc.flush(); enc.close();
    if (err) throw err;
    const serial = (Math.random() * 0xffffffff) >>> 0, total = ab.length;
    let pre = 312;
    if (desc && desc.length >= 12 && String.fromCharCode(...desc.subarray(0, 8)) === "OpusHead") pre = desc[10] | (desc[11] << 8);
    const head = new Uint8Array(19), hv = new DataView(head.buffer);
    head.set([0x4f, 0x70, 0x75, 0x73, 0x48, 0x65, 0x61, 0x64, 1, ch]);
    hv.setUint16(10, pre, true); hv.setUint32(12, sr, true); hv.setUint16(16, 0, true); head[18] = 0;
    const vendor = new TextEncoder().encode("EasyMix Studio (web) - Produced by Jack Orville Rose Jr");
    const tags = new Uint8Array(8 + 4 + vendor.length + 4), tv = new DataView(tags.buffer);
    tags.set([0x4f, 0x70, 0x75, 0x73, 0x54, 0x61, 0x67, 0x73]); tv.setUint32(8, vendor.length, true); tags.set(vendor, 12); tv.setUint32(12 + vendor.length, 0, true);
    const out = [page([head], 0, serial, 0, 2), page([tags], 0, serial, 1, 0)];
    let seq = 2, gran = 0, cur = [], size = 0;
    for (let k = 0; k < packets.length; k++) {
      const [d, du] = packets[k];
      cur.push(d); size += d.length; gran += Math.round((du || 20000) * 48 / 1000);
      const last = k === packets.length - 1;
      if (last || size > 4000 || cur.length >= 50) {
        out.push(page(cur, last ? Math.min(gran, total + pre) : gran, serial, seq++, last ? 4 : 0));
        cur = []; size = 0;
      }
    }
    const n = out.reduce((a, p) => a + p.length, 0), all = new Uint8Array(n);
    let o = 0; for (const p of out) { all.set(p, o); o += p.length; }
    return all;
  };
})();
