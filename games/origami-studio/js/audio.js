// Built-in sounds and music, synthesised with Web Audio, plus voice recording.
import { prefs } from './prefs.js';

export const SOUNDS = {
  pop: ['🎈', 'Pop'], boing: ['🦘', 'Boing'], whoosh: ['💨', 'Whoosh'], rustle: ['📄', 'Rustle'],
  chirp: ['🐦', 'Chirp'], drum: ['🥁', 'Drum'], tada: ['🎉', 'Ta-da'], roar: ['🦖', 'Roar'],
};
export const SONGS = {
  happy: ['😀', 'Happy', [60, 64, 67, 72, 67, 64, 65, 69, 72, 69, 67, 64, 62, 65, 67, 71], 0.24, 'triangle'],
  sleepy: ['😴', 'Sleepy', [69, 0, 64, 0, 65, 0, 60, 0, 62, 0, 57, 0, 59, 0, 64, 0], 0.42, 'sine'],
  march: ['🥁', 'March', [55, 55, 62, 0, 55, 55, 62, 0, 60, 59, 57, 59, 55, 0, 50, 0], 0.22, 'square'],
  spooky: ['👻', 'Spooky', [57, 60, 63, 0, 56, 59, 62, 0, 55, 58, 61, 0, 54, 0, 0, 0], 0.3, 'sawtooth'],
};

let ctx = null, master = null, streamOut = null;
let live = []; // everything scheduled, so Stop really stops

export function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.connect(ctx.destination);
    if (ctx.createMediaStreamDestination) {
      streamOut = ctx.createMediaStreamDestination();
      master.connect(streamOut);
    }
  }
  if (!held && ctx.state === 'suspended' && realContext()) ctx.resume();
  return ctx;
}
const realContext = () => ctx instanceof (window.AudioContext || window.webkitAudioContext);
let held = false;
export function holdSound() { held = true; if (ctx) ctx.suspend?.(); }
export function resumeSound() { held = false; if (ctx) ctx.resume?.(); }
export const audioTrack = () => (audio(), streamOut?.stream.getAudioTracks()[0] || null);

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

function tone(at, from, to, length, type = 'sine', volume = 0.25) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(volume, at + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, at + length);
  o.connect(g).connect(master);
  o.start(at);
  o.stop(at + length + 0.02);
  live.push(o);
}

function noise(at, length, freq, volume = 0.3) {
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = buf;
  f.type = 'bandpass';
  f.frequency.value = freq;
  g.gain.value = volume;
  src.connect(f).connect(g).connect(master);
  src.start(at);
  live.push(src);
}

export function sound(name, at) {
  if (!audio() || (at === undefined && prefs.sfx === false)) return;
  const t = at ?? ctx.currentTime;
  if (name === 'pop') tone(t, 300, 900, 0.09, 'sine', 0.35);
  if (name === 'boing') { tone(t, 150, 600, 0.18, 'triangle', 0.35); tone(t + 0.16, 600, 220, 0.25, 'triangle'); }
  if (name === 'whoosh') noise(t, 0.45, 700, 0.6);
  if (name === 'rustle') for (let i = 0; i < 5; i++) noise(t + i * 0.05, 0.07, 3500, 0.35);
  if (name === 'chirp') for (let i = 0; i < 3; i++) tone(t + i * 0.11, 1800, 2900, 0.07);
  if (name === 'drum') { tone(t, 160, 40, 0.22, 'sine', 0.5); noise(t, 0.08, 1200); }
  if (name === 'tada') [60, 64, 67, 72].forEach((n, i) => tone(t + i * 0.09, hz(n), hz(n), i === 3 ? 0.5 : 0.12, 'triangle'));
  if (name === 'roar') { tone(t, 130, 55, 0.6, 'sawtooth', 0.35); noise(t, 0.6, 300, 0.5); }
}

export function music(name, seconds, always = false) {
  const song = SONGS[name];
  if (!song || !audio() || (!always && prefs.music === false)) return;
  const [, , notes, beat, type] = song;
  const t = ctx.currentTime + 0.02;
  for (let i = 0; i * beat < seconds; i++) {
    const n = notes[i % notes.length];
    if (n) tone(t + i * beat, hz(n), hz(n), beat * 0.9, type, type === 'sine' || type === 'triangle' ? 0.12 : 0.05);
  }
}

export async function playVoice(buffer) {
  if (!buffer || !audio()) return;
  try {
    const src = ctx.createBufferSource();
    src.buffer = await ctx.decodeAudioData(buffer.slice(0));
    src.connect(master);
    src.start();
    live.push(src);
  } catch { /* a recording this browser cannot read is skipped */ }
}

// The whole movie's sound as samples, made faster than real time.
export async function mixdown({ song, sounds, voice, seconds, rate }) {
  const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const length = Math.max(1, Math.ceil(seconds * rate));
  if (!Offline || !audio()) return new Float32Array(length);
  const off = new Offline(1, length, rate);
  let spoken = null;
  if (voice) spoken = await ctx.decodeAudioData(voice.slice(0)).catch(() => null);
  const keep = [ctx, master, live];
  [ctx, master, live] = [off, off.destination, []];
  try { // everything is scheduled in one go, then the live sound comes back
    if (song) music(song, seconds, true);
    for (const [at, name] of sounds) sound(name, at);
    if (spoken) {
      const src = off.createBufferSource();
      src.buffer = spoken;
      src.connect(off.destination);
      src.start(0);
    }
  } finally { [ctx, master, live] = keep; }
  return (await off.startRendering()).getChannelData(0).slice();
}

export async function voiceSeconds(buffer) {
  if (!audio()) return 0;
  try { return (await ctx.decodeAudioData(buffer.slice(0))).duration; }
  catch { return 0; }
}

export function silence() {
  for (const n of live) { try { n.stop(); } catch { /* already done */ } }
  live = [];
}

// Returns { stop() -> Promise<ArrayBuffer> } or null when there is no microphone.
export async function recordVoice() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream), chunks = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.start();
    return {
      stop: () => new Promise((ok) => {
        rec.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          ok(await new Blob(chunks).arrayBuffer());
        };
        rec.stop();
      }),
    };
  } catch { return null; }
}
