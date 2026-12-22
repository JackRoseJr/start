/* PopFold audio: music-box tunes, tiny sound effects and read-aloud, all generated in the browser. */
"use strict";
const PF = window.PF = window.PF || {};
PF.prefs = {read: true, music: true, vol: 0.5, sfx: true, hints: true, watch: false, voice: "", rate: 0.9};
try { Object.assign(PF.prefs, JSON.parse(localStorage.getItem("pf_prefs") || "{}")); } catch (e) { /* storage may be blocked */ }
PF.savePrefs = function () { try { localStorage.setItem("pf_prefs", JSON.stringify(PF.prefs)); } catch (e) { /* ignore */ } };

PF.audio = (function () {
  let ctx = null, master = null, timer = null, melody = null, nextT = 0, idx = 0, playing = false;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    master.gain.value = PF.prefs.vol * 0.5;
    return ctx;
  }
  function note(midi, t, dur, vel) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o2.type = "sine";
    o.frequency.value = f; o2.frequency.value = f * 2.001;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(0.5, dur * 1.6));
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    o.start(t); o2.start(t); o.stop(t + dur * 1.8 + 0.2); o2.stop(t + dur * 1.8 + 0.2);
  }
  function pump() {
    if (!playing || !ctx) return;
    const beat = 60 / melody.bpm;
    while (nextT < ctx.currentTime + 0.6) {
      const [m, b] = melody.notes[idx];
      if (m !== null && m !== undefined) note(m - 12, nextT, b * beat, 0.32);
      nextT += b * beat;
      idx = (idx + 1) % melody.notes.length;
      if (idx === 0) nextT += beat;
    }
  }
  return {
    unlock() { ensure(); },
    startMusic(m) {
      this.stopMusic();
      if (!PF.prefs.music || !m || !ensure()) return;
      melody = m; idx = 0; nextT = ctx.currentTime + 0.3; playing = true;
      timer = setInterval(pump, 200); pump();
    },
    stopMusic() { playing = false; if (timer) { clearInterval(timer); timer = null; } },
    setVolume() { if (master) master.gain.value = PF.prefs.vol * 0.5; },
    sfx(kind) {
      if (!PF.prefs.sfx || !ensure()) return;
      const t = ctx.currentTime, g = ctx.createGain(); g.connect(ctx.destination);
      if (kind === "pop" || kind === "tap") {
        const o = ctx.createOscillator(); o.type = "sine";
        o.frequency.setValueAtTime(kind === "pop" ? 260 : 520, t);
        o.frequency.exponentialRampToValueAtTime(kind === "pop" ? 900 : 780, t + 0.12);
        g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        o.connect(g); o.start(t); o.stop(t + 0.22);
      } else {                                   // paper whoosh
        const n = Math.floor(ctx.sampleRate * 0.35), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
        const s = ctx.createBufferSource(); s.buffer = buf;
        const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.7;
        g.gain.value = 0.16; s.connect(f); f.connect(g); s.start(t);
      }
    },
    speak(text, onend) {
      this.stopSpeech();
      if (!PF.prefs.read || !("speechSynthesis" in window) || !text) { if (onend) onend(); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.rate = PF.prefs.rate; u.pitch = 1.05;
      const v = speechSynthesis.getVoices().find(x => x.name === PF.prefs.voice);
      if (v) u.voice = v;
      if (onend) { u.onend = onend; u.onerror = onend; }
      speechSynthesis.speak(u);
    },
    stopSpeech() { if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  };
})();
