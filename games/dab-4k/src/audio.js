// Web Audio: synthesized SFX + generative per-world music (jazz waltz, harbour shuffle, rooftop lydian, snow bells, margin phrygian).
const Aud = (() => {
  let ctx = null, master, musG, sfxG, muted = false, timer = null, prof = null, beat = 0, nextT = 0, seed = 1, noiseBuf = null, vol = .5;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : .5; master.connect(ctx.destination);
    musG = ctx.createGain(); musG.gain.value = .32; musG.connect(master); sfxG = ctx.createGain(); sfxG.gain.value = .55; sfxG.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function tone(f, t, dur, type = 'sine', g = .3, dest, f2) {
    const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .006); a.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(a); a.connect(dest || sfxG); o.start(t); o.stop(t + dur + .05);
  }
  function noise(t, dur, g = .2, hp = 2000, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const a = ctx.createGain();
    a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(a); a.connect(dest || sfxG); s.start(t); s.stop(t + dur + .02);
  }
  const SFX = {
    jump: t => tone(300, t, .16, 'sine', .3, 0, 620), djump: t => tone(520, t, .16, 'triangle', .3, 0, 980), land: (t, k = 1) => noise(t, .07, .06 + .08 * k, 300), step: t => noise(t, .035, .05, 700), start: t => { [392, 523, 659].forEach((f, i) => tone(f, t + i * .09, .3, 'triangle', .18)); }, heal: t => { [659, 880, 1175].forEach((f, i) => tone(f, t + i * .07, .25, 'sine', .22)); }, warn: t => tone(880, t, .09, 'square', .1),
    stomp: (t, k = 0) => { tone(240 * (1 + k * .08) * (.95 + Math.random() * .1), t, .14, 'square', .2, 0, 90); noise(t, .08, .15, 800); }, drop: (t, k = 0) => { const m = Math.pow(2, Math.min(k, 7) / 12); tone(1318 * m, t, .09, 'triangle', .22); tone(1760 * m, t + .06, .14, 'triangle', .2); },
    swatch: t => { [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * .07, .22, 'triangle', .25)); }, hurt: t => tone(420, t, .35, 'sawtooth', .22, 0, 90),
    blipN: t => tone(380 + Math.random() * 40, t, .05, 'sine', .1), blipP: t => tone(780 + Math.random() * 90, t, .045, 'triangle', .12), blipB: t => tone(130 + Math.random() * 20, t, .07, 'sawtooth', .1), blipD: t => tone(560 + Math.random() * 60, t, .05, 'square', .07),
    spring: t => tone(180, t, .3, 'sine', .35, 0, 900), dash: t => { noise(t, .18, .25, 900); tone(400, t, .15, 'sine', .1, 0, 200); },
    ck: t => { [392, 494, 587].forEach((f, i) => tone(f, t + i * .08, .25, 'triangle', .22)); }, win: t => { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, t + i * .11, .4, 'triangle', .26)); },
    boss: t => { tone(150, t, .25, 'square', .25, 0, 60); noise(t, .2, .2, 500); }, calm: t => { [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * .18, .9, 'sine', .22)); },
    splash: t => { noise(t, .5, .3, 500); tone(300, t, .4, 'sine', .15, 0, 80); }, ui: t => tone(660, t, .08, 'triangle', .15), page: t => noise(t, .22, .18, 1500), crumble: t => noise(t, .15, .12, 300), shoot: t => tone(700, t, .14, 'sawtooth', .12, 0, 300), whoosh: t => noise(t, .3, .1, 1200),
  };
  function sfx(n, k) { if (!ctx || muted) return; try { SFX[n] && SFX[n](ctx.currentTime + .005, k); } catch (e) { } }
  // ---- music ----
  const PROF = [
    { n: 'title', bpm: 126, bar: 3, root: 60, scale: [0, 2, 4, 7, 9], prog: [[0, 'M'], [9, 'm'], [2, 'm'], [7, '7']], lead: .5, sw: .1 },
    { n: 'market', bpm: 138, bar: 3, root: 60, scale: [0, 2, 4, 7, 9], prog: [[0, 'M'], [9, 'm'], [2, 'm'], [7, '7']], lead: .55, sw: .1 },
    { n: 'harbour', bpm: 116, bar: 4, root: 62, scale: [0, 2, 3, 7, 9], prog: [[0, 'm'], [5, 'M'], [0, 'm'], [7, 'm']], lead: .45, sw: .22 },
    { n: 'roof', bpm: 150, bar: 3, root: 65, scale: [0, 2, 4, 6, 7, 9], prog: [[0, 'M'], [2, 'M'], [9, 'm'], [7, 'M']], lead: .6, sw: .05 },
    { n: 'snow', bpm: 92, bar: 4, root: 58, scale: [0, 3, 5, 7, 10], prog: [[0, 'm'], [8, 'M'], [3, 'M'], [10, 'M']], lead: .35, sw: 0, bell: 1 },
    { n: 'margin', bpm: 124, bar: 4, root: 64, scale: [0, 1, 4, 5, 7], prog: [[0, 'm'], [1, 'M'], [0, 'm'], [10, 'M']], lead: .4, sw: .12 },
  ];
  function sched() {
    if (!ctx || !prof) return; const spb = 60 / prof.bpm;
    while (nextT < ctx.currentTime + .15) {
      const bi = beat % prof.bar, bar = Math.floor(beat / prof.bar), [off, q] = prof.prog[bar % prof.prog.length], t = nextT + (bi % 2 && prof.sw ? prof.sw * spb : 0), root = prof.root + off;
      const third = q === 'm' ? 3 : 4, chord = [root, root + third, root + 7, root + (q === '7' ? 10 : 11)];
      if (bi === 0 || (prof.bar === 4 && bi === 2)) tone(mtof(root - 24 + (bi ? 7 : 0)), t, spb * .9, 'triangle', .5, musG);
      else tone(mtof(root - 24 + [0, 3, 4, 7][Math.floor(rnd() * 4)] ), t, spb * .5, 'triangle', .3, musG);
      if (bi > 0 && !(prof.bar === 4 && bi === 2 && false)) chord.slice(0, 3).forEach(m => tone(mtof(m - 12), t, spb * .35, prof.bell ? 'sine' : 'triangle', .1, musG));
      noise(t, .04, bi === 0 ? .05 : .07, 6000, musG);
      if (bi === 0) tone(110, t, .12, 'sine', .35, musG, 45);                                  // soft kick on the one
      if (bi === (prof.bar === 3 ? 2 : 1) || (prof.bar === 4 && bi === 3)) noise(t, .09, .06, 2500, musG);   // brushed snare
      if (bi === 0 && bar % 4 === 0) { prof.motif = [0, 1, 2, 3].map(() => Math.floor(rnd() * prof.scale.length)); }
      if (rnd() < prof.lead * (bi === 0 ? 1.2 : .8)) { const mi = prof.motif ? prof.motif[(bar * prof.bar + bi) % 4] : Math.floor(rnd() * prof.scale.length), m = root + 12 + prof.scale[mi] + (rnd() < .15 ? 12 : 0); tone(mtof(m), t, spb * (prof.bell ? 1.6 : .55), prof.bell ? 'sine' : 'triangle', prof.bell ? .16 : .12, musG); if (prof.bell) tone(mtof(m + 12), t, spb, 'sine', .05, musG); }
      beat++; nextT += spb;
    }
  }
  function music(i, boss) {
    if (!ctx) { prof = PROF[i]; return; } prof = Object.assign({}, PROF[i]); if (boss) { prof.bpm += 22; prof.lead = .8; } beat = 0; seed = 11 + i * 7; nextT = ctx.currentTime + .1;
    if (!timer) timer = setInterval(sched, 40);
  }
  function stop() { prof = null; }

  function setVol(d) { vol = Math.max(0, Math.min(1, vol + d)); if (master && !muted) master.gain.value = vol; return vol; }
  function duck(on) { if (musG) musG.gain.value = on ? .08 : .32; }
  function mute(m) { muted = m === undefined ? !muted : m; if (master) master.gain.value = muted ? 0 : vol; return muted; }
  return { init, sfx, music, stop, mute, setVol, duck, get vol() { return vol; }, get muted() { return muted; }, resume: () => ctx && ctx.resume() };
})();
