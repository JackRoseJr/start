// Sounds and music made with Web Audio (no files), plus voice recording.
let ctx = null, master = null, recDest = null, vol = 0.8, muted = false;
/** Loudness 0..1 and mute from the pause menu. */
export function setVolume(v, m) { vol = v; muted = m; if (master) master.gain.value = muted ? 0 : vol; }
// where sounds go: the live speakers, or an offline context while making AVI / FLV files
const T = { ctx: null, out: null, off: 0, offline: false };

export function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : vol; master.connect(ctx.destination);
    try { recDest = ctx.createMediaStreamDestination(); master.connect(recDest); } catch (e) { recDest = null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  if (!T.offline) { T.ctx = ctx; T.out = master; }
  return ctx;
}
function tgt() { if (!T.ctx) audio(); return T; }
export const recordStream = () => { audio(); return recDest ? recDest.stream : new MediaStream(); };

function tone(type, f0, f1, dur, vol = 0.4, at = 0) {
  const T_ = tgt(), c = T_.ctx, t = c.currentTime + T_.off + at, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(T_.out); o.start(t); o.stop(t + dur + 0.05);
}
function noise(dur, vol = 0.3, filt = 1200, at = 0, q = 1) {
  const T_ = tgt(), c = T_.ctx, t = c.currentTime + T_.off + at, n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = b; f.type = 'bandpass'; f.frequency.value = filt; f.Q.value = q;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(T_.out); s.start(t);
}

export const SOUNDS = {
  boing: { icon: '🌀', word: 'Boing', play: () => { tone('sine', 180, 520, 0.18); tone('sine', 520, 160, 0.3, 0.3, 0.15); } },
  pop: { icon: '🎈', word: 'Pop', play: () => { tone('square', 900, 200, 0.08, 0.3); noise(0.06, 0.4, 2000); } },
  whoosh: { icon: '💨', word: 'Whoosh', play: () => noise(0.6, 0.5, 700, 0, 0.6) },
  ding: { icon: '🔔', word: 'Ding', play: () => { tone('sine', 1320, 1300, 1.0, 0.35); tone('sine', 2640, 2600, 0.6, 0.12); } },
  splash: { icon: '💦', word: 'Splash', play: () => { noise(0.5, 0.6, 1500, 0, 0.4); tone('sine', 600, 200, 0.2, 0.2); } },
  honk: { icon: '📯', word: 'Honk', play: () => { tone('sawtooth', 330, 320, 0.35, 0.25); tone('sawtooth', 415, 410, 0.35, 0.18); } },
  giggle: { icon: '😆', word: 'Giggle', play: () => { for (let i = 0; i < 5; i++) tone('triangle', 700 + i * 40, 500, 0.09, 0.3, i * 0.11); } },
  drum: { icon: '🥁', word: 'Drum', play: () => { tone('sine', 150, 50, 0.3, 0.7); noise(0.1, 0.3, 3000, 0.25); tone('sine', 150, 50, 0.3, 0.7, 0.5); } },
  tweet: { icon: '🐦', word: 'Tweet', play: () => { tone('sine', 2200, 3200, 0.1, 0.25); tone('sine', 2400, 3600, 0.1, 0.25, 0.14); } },
  roar: { icon: '🦖', word: 'Roar', play: () => { tone('sawtooth', 120, 70, 0.9, 0.35); noise(0.9, 0.4, 400, 0, 0.5); } },
  zap: { icon: '⚡', word: 'Zap', play: () => tone('square', 1800, 80, 0.35, 0.2) },
  yay: { icon: '🎉', word: 'Yay', play: () => [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.2, 0.3, i * 0.09)) },
};

// ---------- music: tiny step sequencer
const SONGS = {
  happy: { icon: '😄', word: 'Happy', bpm: 132, notes: [60, 64, 67, 64, 65, 69, 72, 69, 67, 64, 60, 64, 62, 65, 67, 71], bass: [48, 48, 53, 53, 55, 55, 48, 48], wave: 'triangle' },
  spooky: { icon: '👻', word: 'Spooky', bpm: 96, notes: [57, 60, 63, 60, 56, 59, 62, 59, 57, 60, 64, 63, 62, 59, 56, 53], bass: [45, 45, 44, 44, 43, 43, 44, 44], wave: 'sine' },
  adventure: { icon: '🗺️', word: 'Brave', bpm: 140, notes: [62, 62, 69, 69, 67, 66, 64, 62, 62, 66, 69, 74, 72, 71, 69, 67], bass: [38, 38, 43, 43, 45, 45, 43, 45], wave: 'square' },
  calm: { icon: '🌙', word: 'Calm', bpm: 84, notes: [64, 67, 71, 67, 62, 66, 69, 66, 60, 64, 67, 64, 59, 62, 67, 62], bass: [40, 40, 38, 38, 36, 36, 43, 43], wave: 'sine' },
};
export const MUSIC = SONGS;
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
let musicTimer = 0;
function songAt(s, i, at) {
  const step = 60 / s.bpm / 2;
  tone(s.wave, midi(s.notes[i % 16]), midi(s.notes[i % 16]), step * 0.9, s.wave === 'square' ? 0.06 : 0.12, at);
  if (i % 2 === 0) tone('sine', midi(s.bass[(i / 2) % 8]), midi(s.bass[(i / 2) % 8]), step * 1.8, 0.16, at);
}
export function startMusic(id) {
  stopMusic();
  const s = SONGS[id]; if (!s) return;
  const c = audio(), step = 60 / s.bpm / 2;
  let i = 0, next = c.currentTime + 0.05;
  musicTimer = setInterval(() => {
    while (next < c.currentTime + 0.3) {
      songAt(s, i, next - c.currentTime);
      i++; next += step;
    }
  }, 80);
}
export function stopMusic() { clearInterval(musicTimer); musicTimer = 0; }

// ---------- voice
let rec = null, chunks = [];
export async function startVoice() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  chunks = [];
  rec = new MediaRecorder(stream);
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start();
}
export function stopVoice() {
  return new Promise((res) => {
    if (!rec) return res(null);
    rec.onstop = () => { rec.stream.getTracks().forEach((t) => t.stop()); const b = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); rec = null; res(b); };
    rec.stop();
  });
}
const decoded = new Map();
let voiceNodes = [];
export async function playVoice(key, blob) {
  const c = audio();
  try {
    let buf = decoded.get(key);
    if (!buf) { buf = await c.decodeAudioData(await blob.arrayBuffer()); decoded.set(key, buf); }
    const s = c.createBufferSource(); s.buffer = buf; s.connect(master); s.start();
    voiceNodes.push(s);
  } catch (e) { /* unreadable clip: stay quiet */ }
}
export function stopVoices() { voiceNodes.forEach((n) => { try { n.stop(); } catch (e) { /* done */ } }); voiceNodes = []; }

/**
 * Render the movie's sound track offline (for AVI / FLV files).
 * events: [{ time, sound }], voices: [{ time, blob }]. Returns mono Float32Array at 44100 Hz.
 */
export async function renderSoundtrack(seconds, events, musicId, voices) {
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  if (!OAC) return new Float32Array(Math.ceil(seconds * 44100));
  const oc = new OAC(1, Math.max(1, Math.ceil(seconds * 44100)), 44100);
  const out = oc.createGain(); out.gain.value = muted ? 0 : vol; out.connect(oc.destination);
  const bufs = [];
  for (const v of voices || []) { try { bufs.push({ time: v.time, buf: await oc.decodeAudioData(await v.blob.arrayBuffer()) }); } catch (e) { /* skip */ } }
  const prev = { ...T };
  Object.assign(T, { ctx: oc, out, off: 0, offline: true });
  try {
    for (const e of events) { T.off = e.time; if (SOUNDS[e.sound]) SOUNDS[e.sound].play(); }
    const song = SONGS[musicId];
    if (song) { T.off = 0; const step = 60 / song.bpm / 2; for (let i = 0; i * step < seconds; i++) songAt(song, i, i * step); }
  } finally { Object.assign(T, prev); }
  for (const b of bufs) { const src = oc.createBufferSource(); src.buffer = b.buf; src.connect(out); src.start(b.time); }
  const rendered = await oc.startRendering();
  return rendered.getChannelData(0);
}
