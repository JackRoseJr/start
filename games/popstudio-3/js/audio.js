// Web Audio: music-box melodies (public domain), procedural paper sound effects, and
// narration through the browser's speech synthesis. Everything also feeds a MediaStream
// so the "record video" feature captures the sound.

const MELODIES = {
  twinkle: "C5 1 C5 1 G5 1 G5 1 A5 1 A5 1 G5 2 F5 1 F5 1 E5 1 E5 1 D5 1 D5 1 C5 2 G5 1 G5 1 F5 1 F5 1 E5 1 E5 1 D5 2 G5 1 G5 1 F5 1 F5 1 E5 1 E5 1 D5 2",
  mary: "E5 1 D5 1 C5 1 D5 1 E5 1 E5 1 E5 2 D5 1 D5 1 D5 2 E5 1 G5 1 G5 2 E5 1 D5 1 C5 1 D5 1 E5 1 E5 1 E5 1 E5 1 D5 1 D5 1 E5 1 D5 1 C5 4",
  london: "G5 1.5 A5 .5 G5 1 F5 1 E5 1 F5 1 G5 2 D5 1 E5 1 F5 2 E5 1 F5 1 G5 2",
  brahms: "E5 .5 E5 .5 G5 2 E5 .5 E5 .5 G5 2 E5 .5 G5 .5 C6 1 B5 1.5 A5 .5 A5 1 G5 1 D5 .5 E5 .5 F5 1 D5 1 D5 .5 E5 .5 F5 2",
  row: "C5 1.5 C5 1.5 C5 1 D5 .5 E5 1.5 E5 1 D5 .5 E5 1 F5 .5 G5 3 C6 .5 C6 .5 C6 .5 G5 .5 G5 .5 G5 .5 E5 .5 E5 .5 E5 .5 C5 .5 C5 .5 C5 .5 G5 1 F5 .5 E5 1 D5 .5 C5 3",
  hotcross: "E5 1 D5 1 C5 2 E5 1 D5 1 C5 2 C5 .5 C5 .5 C5 .5 C5 .5 D5 .5 D5 .5 D5 .5 D5 .5 E5 1 D5 1 C5 2",
  oldmac: "C5 1 C5 1 C5 1 G4 1 A4 1 A4 1 G4 2 E5 1 E5 1 D5 1 D5 1 C5 3",
  jingle: "E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 E5 1 D5 1 D5 1 E5 1 D5 2 G5 2",
  silent: "G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3",
  deck: "G5 1.5 F5 .5 E5 1 D5 1 C5 1 D5 1 E5 1 C5 1 D5 .5 E5 .5 F5 .5 D5 .5 E5 1.5 D5 .5 C5 1 B4 1 C5 2",
  wenceslas: "C5 1 C5 1 C5 1 D5 1 C5 1 C5 1 G4 2 A4 1 G4 1 A4 1 B4 1 C5 2 C5 2",
  tannenbaum: "G4 .75 C5 .25 C5 1 C5 1 D5 .75 E5 .25 E5 1.5 E5 .5 D5 .5 E5 .5 F5 1 B4 1 D5 1 C5 2",
  frere: "C5 1 D5 1 E5 1 C5 1 C5 1 D5 1 E5 1 C5 1 E5 1 F5 1 G5 2 E5 1 F5 1 G5 2",
};
const NOTE = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };
const freq = (n) => 440 * 2 ** ((NOTE[n.slice(0, -1)] + 12 * (+n.slice(-1) + 1) - 69) / 12);

function lullaby(seed) {
  let a = seed >>> 0; const r = () => ((a = (a * 1664525 + 1013904223) >>> 0) / 4294967296);
  const scale = ["C5", "D5", "E5", "G5", "A5", "C6"]; let i = 2; const out = [];
  for (let b = 0; b < 16; b++) for (const beat of b % 2 ? [2, 1] : [1, 1, 1]) {
    i = Math.max(0, Math.min(5, i + [-2, -1, 0, 1, 1, 2][Math.floor(r() * 6)])); out.push(scale[i], beat);
  }
  return [...out, "C5", 3].join(" ");
}

export class Audio {
  constructor() {
    this.ctx = null; this.settings = { music: true, musicVolume: 0.5, sfx: true, narration: true, voice: "", rate: 1.0 };
    this.timer = null; this.speaking = false;
  }
  ensure() {
    if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return this.ctx; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    const ctx = this.ctx = new C();
    this.master = ctx.createGain(); this.master.gain.value = 0.9;
    this.musicGain = ctx.createGain(); this.musicGain.gain.value = this.settings.musicVolume * 0.6;
    this.sfxGain = ctx.createGain(); this.sfxGain.gain.value = 0.8;
    this.musicGain.connect(this.master); this.sfxGain.connect(this.master);
    this.master.connect(ctx.destination);
    this.stream = ctx.createMediaStreamDestination(); this.master.connect(this.stream);
    // small room reverb for the music box
    this.verb = ctx.createConvolver(); const len = ctx.sampleRate * 1.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
    this.verb.buffer = ir; const wet = ctx.createGain(); wet.gain.value = 0.18; this.verb.connect(wet); wet.connect(this.musicGain);
    return ctx;
  }
  apply(settings) {
    Object.assign(this.settings, settings);
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(this.settings.music ? this.settings.musicVolume * 0.6 * (this.speaking ? 0.35 : 1) : 0, this.ctx.currentTime, 0.2);
    if (!this.settings.music) this.stopMusic();
  }

  // ------------------------------------------------------------ music box
  startMusic(name, seed = 1) {
    this.stopMusic();
    if (!this.settings.music || !this.ensure()) return;
    const toks = (name === "lullaby" ? lullaby(seed) : MELODIES[name] || MELODIES.twinkle).split(/\s+/);
    const notes = []; for (let i = 0; i < toks.length; i += 2) notes.push([toks[i], +toks[i + 1]]);
    const beat = 60 / 84; let idx = 0, t = this.ctx.currentTime + 0.3;
    const tick = () => {
      while (t < this.ctx.currentTime + 1.5) {
        if (idx >= notes.length) { idx = 0; t += beat * 2; }
        const [n, b] = notes[idx++]; this.pluck(freq(n), t); t += b * beat;
      }
    };
    tick(); this.timer = setInterval(tick, 400);
  }
  stopMusic() { if (this.timer) clearInterval(this.timer); this.timer = null; }
  pluck(f, t) {
    const ctx = this.ctx, out = ctx.createGain(); out.gain.value = 0.16; out.connect(this.musicGain); out.connect(this.verb);
    for (const [mul, amp, dec] of [[1, 1, 1.1], [3.01, .45, .35], [5.43, .2, .12], [.5, .1, 1.5]]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f * mul; o.connect(g); g.connect(out);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + dec * 2.5);
      o.start(t); o.stop(t + dec * 2.6);
    }
  }

  // ------------------------------------------------------------ sound effects
  sfx(kind) {
    if (!this.settings.sfx || !this.ensure()) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const noise = (dur, lo, hi, gain, attack = 0.005, shape = "hann") => {
      const n = Math.max(1, Math.floor(ctx.sampleRate * dur)), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) {
        const e = shape === "hann" ? Math.sin(Math.PI * i / n) ** 1.5 : Math.min(1, i / (attack * ctx.sampleRate)) * Math.exp(-i / (n * 0.25));
        d[i] = (Math.random() * 2 - 1) * e;
      }
      const src = ctx.createBufferSource(); src.buffer = buf;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = Math.sqrt(lo * hi); bp.Q.value = Math.sqrt(lo * hi) / (hi - lo) * 2;
      const g = ctx.createGain(); g.gain.value = gain; src.connect(bp); bp.connect(g); g.connect(this.sfxGain); return src;
    };
    const j = () => 0.85 + Math.random() * 0.3;
    if (kind === "page_flip") { noise(0.55 * j(), 800, 7000, 0.9).start(t); noise(0.05, 200, 3000, 1.2, 0.001, "exp").start(t + 0.42); }
    else if (kind === "card_snap") noise(0.12, 300, 5000, 1.4, 0.0005, "exp").start(t);
    else if (kind === "tab_slide") noise(0.8 * j(), 2000, 8000, 0.6).start(t);
    else if (kind === "wheel_click") for (let i = 0; i < 8; i++) noise(0.03, 1500, 6000, 1.0, 0.0002, "exp").start(t + i * 0.1);
    else if (kind === "rustle") noise(0.7 * j(), 1500, 9000, 0.5).start(t);
    else if (kind === "thud") {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 60 + Math.random() * 15;
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5); o.connect(g); g.connect(this.sfxGain); o.start(t); o.stop(t + 0.55);
      noise(0.15, 80, 1200, 0.6, 0.001, "exp").start(t);
    } else if (kind === "sparkle") for (let i = 0; i < 8; i++) this.pluck(2500 + Math.random() * 2500, t + i * 0.1);
  }

  // ------------------------------------------------------------ narration
  voices() { return window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  speak(text) {
    if (window.POPFOLD_DESKTOP && this.settings.narration && text) {
      // PopStudio03 desktop: Windows voices via the app (Qt WebEngine has no speech of its own)
      location.href = `popfold://speak?rate=${this.settings.rate}&text=${encodeURIComponent(text.replace(/\n/g, " "))}`;
      this.speaking = true; this.apply({});
      const secs = Math.max(2, text.split(/\s+/).length / (2.6 * this.settings.rate));
      return new Promise((r) => setTimeout(() => { this.speaking = false; this.apply({}); r(); }, secs * 1000));
    }
    return new Promise((resolve) => {
      if (!this.settings.narration || !window.speechSynthesis || !text) return resolve();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/\n/g, " "));
      const v = this.voices().find((x) => x.name === this.settings.voice);
      if (v) u.voice = v;
      u.rate = this.settings.rate; u.pitch = 1.05;
      const done = () => { this.speaking = false; this.apply({}); resolve(); };
      u.onend = done; u.onerror = done;
      this.speaking = true; this.apply({});
      speechSynthesis.speak(u);
    });
  }
  stopSpeech() {
    if (window.POPFOLD_DESKTOP) location.href = "popfold://stop-speech";
    else if (window.speechSynthesis) speechSynthesis.cancel();
    this.speaking = false;
  }
}
