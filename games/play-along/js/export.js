/* MP4 export: WebCodecs (H.264, else VP9/AV1) + AAC (else Opus) muxed by mp4-muxer, faster than real time.
   Long videos stream straight to disk when the browser offers a save picker; otherwise they are built in memory.
   Browsers without WebCodecs fall back to recording the preview in real time with MediaRecorder. */
(function (root) {
  'use strict';
  const VP = root.VP = root.VP || {};

  VP.encoderInfo = async function (w, h, fps, mbps) {
    if (!('VideoEncoder' in root)) return null;
    const vids = [['avc1.640033', 'avc', 'H.264'], ['avc1.4d0033', 'avc', 'H.264'], ['avc1.42003e', 'avc', 'H.264'], ['vp09.00.41.08', 'vp9', 'VP9'], ['av01.0.09M.08', 'av1', 'AV1']];
    let video = null;
    for (const [codec, mux, name] of vids) {
      try { const r = await VideoEncoder.isConfigSupported({ codec, width: w, height: h, bitrate: mbps * 1e6, framerate: fps }); if (r.supported) { video = { codec, mux, name }; break; } } catch (e) { }
    }
    if (!video) return null;
    let audio = null;
    for (const [codec, mux, name] of [['mp4a.40.2', 'aac', 'AAC'], ['opus', 'opus', 'Opus']]) {
      try { const r = await AudioEncoder.isConfigSupported({ codec, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 }); if (r.supported) { audio = { codec, mux, name }; break; } } catch (e) { }
    }
    return { video, audio };
  };

  // job: {renderer, mix:{sr,L,R}, w, h, fps, mbps, fileStream?}, onProgress(fraction, text), signal {cancel}
  VP.encodeMP4 = async function (job, onProgress, signal) {
    const { renderer, mix, w, h, fps, mbps } = job;
    const info = await VP.encoderInfo(w, h, fps, mbps); if (!info) throw new Error('no-webcodecs');
    if (mix && !info.audio) throw new Error('no-webcodecs');   // video-only encoder: record in real time so the sound is kept
    const target = job.fileStream ? new Mp4Muxer.FileSystemWritableFileStreamTarget(job.fileStream) : new Mp4Muxer.ArrayBufferTarget();
    const muxer = new Mp4Muxer.Muxer({
      target, video: { codec: info.video.mux, width: w, height: h, frameRate: fps },
      audio: info.audio && mix ? { codec: info.audio.mux, numberOfChannels: 2, sampleRate: 48000 } : undefined,
      fastStart: job.fileStream ? false : 'in-memory', firstTimestampBehavior: 'offset'
    });
    let err = null;
    // audio first (fast)
    if (info.audio && mix) {
      const ae = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => err = e });
      ae.configure({ codec: info.audio.codec, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 });
      const total = Math.min(mix.L.length, Math.ceil(renderer.duration * mix.sr)), N = 4800;
      for (let i = 0; i < total; i += N) {
        const n = Math.min(N, total - i), d = new Float32Array(n * 2); d.set(mix.L.subarray(i, i + n), 0); d.set(mix.R.subarray(i, i + n), n);
        const ad = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / 48000 * 1e6), data: d });
        ae.encode(ad); ad.close();
        if (ae.encodeQueueSize > 20) await new Promise(r => setTimeout(r, 0));
      }
      await ae.flush(); ae.close();
    }
    const ve = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => err = e });
    try { ve.configure({ codec: info.video.codec, width: w, height: h, bitrate: mbps * 1e6, framerate: fps, latencyMode: 'quality' }); }
    catch (e) { ve.configure({ codec: info.video.codec, width: w, height: h, bitrate: mbps * 1e6, framerate: fps }); }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const ctx = cv.getContext('2d', { alpha: false });
    const frames = Math.ceil(renderer.duration * fps), t0 = performance.now();
    for (let f = 0; f < frames; f++) {
      if (signal && signal.cancel) { ve.close(); throw new Error('cancelled'); }
      if (err) throw err;
      ctx.setTransform(w / 1920, 0, 0, h / 1080, 0, 0); renderer.draw(ctx, f / fps);
      const vf = new VideoFrame(cv, { timestamp: Math.round(f * 1e6 / fps), duration: Math.round(1e6 / fps) });
      try { ve.encode(vf, { keyFrame: f % (fps * 2) === 0 }); } finally { vf.close(); }
      while (ve.encodeQueueSize > 8) await new Promise(r => setTimeout(r, 1));
      if (f % 15 === 0) {
        const el = (performance.now() - t0) / 1000, eta = el / (f + 1) * (frames - f - 1);
        onProgress && onProgress(f / frames, `${Math.round(f / frames * 100)}% · ${fmt(eta)} left`);
        await new Promise(r => setTimeout(r, 0));
      }
    }
    await ve.flush(); ve.close(); if (err) throw err;
    muxer.finalize();
    if (job.fileStream) { await job.fileStream.close(); return { saved: true, info }; }
    return { blob: new Blob([target.buffer], { type: 'video/mp4' }), info };
  };

  // fallback: real-time capture of the preview
  VP.recordRealtime = async function (job, onProgress, signal) {
    const { renderer, mix, w, h, fps } = job;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const ctx = cv.getContext('2d');
    const stream = cv.captureStream(fps); const ac = new AudioContext({ sampleRate: 48000 }); const dest = ac.createMediaStreamDestination();
    if (mix) { const b = ac.createBuffer(2, mix.L.length, mix.sr); b.copyToChannel(mix.L, 0); b.copyToChannel(mix.R, 1); const s = ac.createBufferSource(); s.buffer = b; s.connect(dest); job._src = s; }
    dest.stream.getAudioTracks().forEach(t => stream.addTrack(t));
    const types = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];
    const mime = types.find(t => root.MediaRecorder && MediaRecorder.isTypeSupported(t)); if (!mime) throw new Error('no-recorder');
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: (job.mbps || 8) * 1e6 }); const parts = [];
    rec.ondataavailable = e => e.data.size && parts.push(e.data);
    const done = new Promise(r => rec.onstop = r);
    rec.start(1000); const start = ac.currentTime + .1; if (job._src) job._src.start(start);
    await new Promise(resolve => { const tick = () => { const t = ac.currentTime - start; if (signal && signal.cancel || t >= renderer.duration) return resolve(); ctx.setTransform(w / 1920, 0, 0, h / 1080, 0, 0); renderer.draw(ctx, Math.max(0, t)); onProgress && onProgress(t / renderer.duration, 'recording in real time · ' + fmt(renderer.duration - t) + ' left'); requestAnimationFrame(tick); }; tick(); });
    rec.stop(); await done; ac.close();
    return { blob: new Blob(parts, { type: mime.split(';')[0] }), ext: mime.includes('mp4') ? 'mp4' : 'webm' };
  };
  function fmt(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  VP.fmtTime = fmt;
})(typeof window !== 'undefined' ? window : globalThis);
