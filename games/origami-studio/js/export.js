// Renders the movie picture by picture, mixes the sound, and writes MP4, AVI or FLV.
import { wobble } from './paper.js';
import { mixdown, voiceSeconds } from './audio.js';
import { get } from './state.js';
import { avi, flv, mp4, screenPacket } from './mux.js';

const FPS = 12;
const pause = () => new Promise((ok) => setTimeout(ok, 0));
const bytes = (x) => (x instanceof ArrayBuffer ? new Uint8Array(x.slice(0)) : new Uint8Array(x.buffer, x.byteOffset, x.byteLength).slice());

async function videoConfig(width, height) {
  if (!window.VideoEncoder) return null;
  for (const codec of ['avc1.42001f', 'avc1.42E01E', 'avc1.4D401F']) {
    const config = { codec, width, height, bitrate: 1_500_000, framerate: FPS, avc: { format: 'avc' } };
    try { if ((await VideoEncoder.isConfigSupported(config)).supported) return config; } catch { /* try the next */ }
  }
  return null;
}

export const canH264 = async () => !!(await videoConfig(480, 640));

// A "source" is any movie that can be drawn and heard:
//   render(width, height, onPicture(canvas, i, context), progress)
//   sound(sampleRate) -> samples

function canvasFor(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return [canvas, canvas.getContext('2d', { willReadFrequently: true })];
}

// The 3D studio's movie.
export function stageSource(app) {
  return {
    async render(width, height, onPicture, progress) {
      const { engine, player, doc } = app;
      const camera = engine.getCam();
      const [canvas, g] = canvasFor(width, height);
      app.exporting = true;
      engine.fixed(width, height);
      const visible = [app.ghosts, app.ring, app.partBox].map((o) => [o, o.visible]);
      try {
        for (const [o] of visible) o.visible = false;
        const total = player.length();
        const hold = player.hold();
        let shown = -1;
        for (let t = 0; t < total; t++) {
          if (progress.stopped) throw new Error('stopped');
          const i = Math.min(doc.frames.length - 1, Math.floor(t / hold));
          if (i !== shown) { player.show(doc.frames[i]); shown = i; }
          app.world.step(t);
          wobble.value = 1 + (t % 29);
          engine.render();
          g.drawImage(engine.canvas, 0, 0, width, height); // copy before the browser clears it
          await onPicture(canvas, t, g);
          progress.set((t + 1) / total * 0.9);
          if (t % 3 === 2) await pause();
        }
      } finally {
        app.exporting = false;
        app.captionOverride = undefined;
        wobble.value = 0;
        for (const [o, v] of visible) o.visible = v;
        engine.unfix();
        app.syncActors();
        engine.setCam(camera);
      }
    },
    sound: (rate) => movieSound(app.doc, app.player.hold(), (voiceTicks) => { app.player.voiceTicks = voiceTicks; return app.player.length(true); }, rate),
  };
}

// A movie made of flat pictures: draw(context, width, height, frameIndex, tick)
export function drawnSource(app, { doc, hold, draw }) {
  let ticks = Math.max(doc.frames.length === 1 ? 12 : doc.frames.length * hold, 1);
  return {
    async render(width, height, onPicture, progress) {
      const [canvas, g] = canvasFor(width, height);
      app.exporting = true;
      try {
        for (let t = 0; t < ticks; t++) {
          if (progress.stopped) throw new Error('stopped');
          draw(g, width, height, Math.min(doc.frames.length - 1, Math.floor(t / hold)), t);
          await onPicture(canvas, t, g);
          progress.set((t + 1) / ticks * 0.9);
          if (t % 3 === 2) await pause();
        }
      } finally {
        app.exporting = false;
      }
    },
    sound: (rate) => movieSound(doc, hold, (voiceTicks) => (ticks = Math.max(ticks, voiceTicks)), rate),
  };
}

// length(voiceTicks) -> how many ticks the whole movie lasts
async function movieSound(d, hold, length, rate) {
  const sounds = d.frames.flatMap((f, i) => (f.sound ? [[i * hold / FPS, f.sound]] : []));
  const voice = d.voice ? await get('asset:' + d.voice) : null;
  const seconds = length(voice ? Math.ceil((await voiceSeconds(voice)) * FPS) : 0) / FPS;
  return mixdown({ song: d.music, sounds, voice, seconds, rate });
}

const toPcm16 = (f) => Int16Array.from(f, (v) => Math.max(-1, Math.min(1, v)) * 32767);

async function encodeH264(source, config, progress) {
  const chunks = [];
  let avcC = null, failed = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => {
      const data = new Uint8Array(chunk.byteLength);
      chunk.copyTo(data);
      chunks.push({ data, key: chunk.type === 'key' });
      if (meta?.decoderConfig?.description) avcC = bytes(meta.decoderConfig.description);
    },
    error: (e) => { failed = e; },
  });
  encoder.configure(config);
  await source.render(config.width, config.height, async (canvas, t) => {
    const frame = new VideoFrame(canvas, { timestamp: Math.round(t * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    encoder.encode(frame, { keyFrame: t % 24 === 0 });
    frame.close();
    while (encoder.encodeQueueSize > 4) await pause();
    if (failed) throw failed;
  }, progress);
  await encoder.flush();
  encoder.close();
  if (failed || !avcC) throw failed || new Error('no video settings');
  return { video: chunks, avcC };
}

async function encodeAudio(samples, rate) {
  if (!window.AudioEncoder) return null;
  for (const [codec, kind] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) {
    const config = { codec, sampleRate: rate, numberOfChannels: 1, bitrate: 96000 };
    try { if (!(await AudioEncoder.isConfigSupported(config)).supported) continue; } catch { continue; }
    const chunks = [];
    let description = null, failed = null, duration = 0;
    const encoder = new AudioEncoder({
      output: (chunk, meta) => {
        const data = new Uint8Array(chunk.byteLength);
        chunk.copyTo(data);
        chunks.push(data);
        duration ||= chunk.duration;
        if (meta?.decoderConfig?.description) description = bytes(meta.decoderConfig.description);
      },
      error: (e) => { failed = e; },
    });
    encoder.configure(config);
    for (let at = 0; at < samples.length; at += 4800) {
      const part = samples.slice(at, at + 4800);
      const data = new AudioData({ format: 'f32-planar', sampleRate: rate, numberOfFrames: part.length, numberOfChannels: 1, timestamp: Math.round(at / rate * 1e6), data: part });
      encoder.encode(data);
      data.close();
    }
    await encoder.flush();
    encoder.close();
    if (failed || !chunks.length) continue;
    const frame = Math.round(duration * rate / 1e6) || (kind === 'aac' ? 1024 : 960);
    // 48 kHz mono AAC-LC if the browser does not describe it
    return { codec: kind, rate, chunks, samples: frame, config: description || Uint8Array.of(0x11, 0x88) };
  }
  return null;
}

const zip = async (raw) => new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());

// format: 'mp4' | 'avi' | 'flv'. progress: { set(0..1), stopped }.
// Returns a Blob, or null if this browser cannot make that format.
export async function exportMovie(source, format, progress) {
  if (format === 'avi') {
    const [width, height] = [480, 640];
    const pcm = toPcm16(await source.sound(44100));
    const frames = [];
    await source.render(width, height, async (canvas) => {
      const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/jpeg', 0.9));
      frames.push(new Uint8Array(await blob.arrayBuffer()));
    }, progress);
    return avi({ width, height, fps: FPS, frames, pcm, rate: 44100 });
  }
  if (format === 'flv') {
    const pcm = toPcm16(await source.sound(44100));
    const config = await videoConfig(480, 640);
    if (config) {
      const { video, avcC } = await encodeH264(source, config, progress);
      return flv({ width: 480, height: 640, fps: FPS, video, avcC, pcm, rate: 44100 });
    }
    if (!window.CompressionStream) return null;
    const [width, height] = [360, 480]; // lossless pictures are big, so keep them smaller
    const video = [];
    await source.render(width, height, async (canvas, t, g) => {
      video.push({ key: true, data: await screenPacket(g.getImageData(0, 0, width, height).data, width, height, zip) });
    }, progress);
    return flv({ width, height, fps: FPS, video, avcC: null, pcm, rate: 44100 });
  }
  const config = await videoConfig(480, 640);
  if (!config) return null;
  const samples = await source.sound(48000);
  const { video, avcC } = await encodeH264(source, config, progress);
  const audio = await encodeAudio(samples, 48000);
  progress.set(1);
  return mp4({ width: 480, height: 640, fps: FPS, video, avcC, audio });
}
