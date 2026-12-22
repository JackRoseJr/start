/* Original music and sound effects, synthesised live. */
const Snd = {
  ctx: null, music: true, sfx: true, track: null, timer: 0,
  init() {
    if (this.ctx) { this.ctx.resume && this.ctx.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    try {
      this.ctx = new A();
      this.out = this.ctx.createDynamicsCompressor(); this.out.connect(this.ctx.destination);
      this.mg = this.ctx.createGain(); this.mg.gain.value = this.mv * .08; this.mg.connect(this.out);
      this.sg = this.ctx.createGain(); this.sg.gain.value = this.sv * .125; this.sg.connect(this.out);
      const n = this.ctx.createBuffer(1, 11025, 44100), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noise = n;
      if (this.track) { const t = this.track; this.track = null; this.play(t); }
    } catch (e) { this.ctx = null; }
  },
  mv: 4, sv: 4,
  vol(m, s) { this.mv = m; this.sv = s; this.sfx = s > 0; if (this.mg) { this.mg.gain.value = m * .08; this.sg.gain.value = s * .125; } }, // 0 to 5 each
  tone(f, t, d, type, vol, dest, slide) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + d + .03);
  },
  tick(last) { if (this.ctx && this.sv) this.tone(last ? 1320 : 880, this.ctx.currentTime, .07, 'square', .22, this.sg); },
  hiss(t, d, vol, freq, dest) {
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t); s.stop(t + d);
  },
  fx(n) {
    if (!this.ctx || !this.sfx) return;
    const t = this.ctx.currentTime, T = (f, a, d, y = 'triangle', v = .3, s) => this.tone(f, t + a, d, y, v, this.sg, s), N = (a, d, v, f) => this.hiss(t + a, d, v, f, this.sg);
    ({
      move: () => T(520, 0, .06, 'square', .08), ok: () => { T(620, 0, .08); T(930, .06, .12); }, back: () => T(420, 0, .12, 'triangle', .2, 260),
      talk: () => T(330 + Math.random() * 120, 0, .04, 'triangle', .1), jump: () => T(260, 0, .2, 'triangle', .28, 560), swing: () => N(0, .14, .5, 1800),
      splash: () => { N(0, .4, .8, 700); T(300, 0, .3, 'sine', .2, 90); }, hit: () => { N(0, .12, .9, 900); T(170, 0, .14, 'square', .2, 70); },
      good: () => { N(0, .12, .9, 1200); T(660, 0, .12); T(880, .05, .16); }, perfect: () => { N(0, .16, 1, 1500); T(740, 0, .1); T(988, .05, .12); T(1480, .1, .3); },
      block: () => { T(900, 0, .08, 'square', .14); T(1200, .04, .14, 'triangle', .3); }, hurt: () => { N(0, .2, .8, 400); T(220, 0, .22, 'sawtooth', .16, 90); },
      heal: () => [523, 659, 784, 1047].forEach((f, i) => T(f, i * .07, .22, 'sine', .3)), coin: () => { T(1100, 0, .07, 'triangle', .22); T(1470, .06, .16, 'triangle', .22); },
      chest: () => [392, 494, 587, 880].forEach((f, i) => T(f, i * .09, .2)), lamp: () => [294, 440, 587, 740, 1175].forEach((f, i) => T(f, i * .13, .7, 'sine', .3)),
      encounter: () => { [700, 500, 760, 420].forEach((f, i) => T(f, i * .07, .1, 'square', .13)); }, bell: () => { T(392, 0, 1.1, 'sine', .4); T(985, 0, .7, 'sine', .15); }, gust: () => { N(0, .5, .7, 1000); N(.15, .4, .6, 1700); },
      crow: () => { T(520, 0, .16, 'sawtooth', .2, 760); T(700, .18, .14, 'sawtooth', .2, 640); T(660, .34, .2, 'sawtooth', .22, 1000); T(1000, .56, .75, 'sawtooth', .26, 560); T(1500, .56, .6, 'triangle', .14, 840); }, honk: () => { T(330, 0, .16, 'sawtooth', .22, 250); T(300, .2, .28, 'sawtooth', .24, 210); }, boing: () => { T(180, 0, .3, 'triangle', .4, 720); T(360, .05, .2, 'sine', .2, 900); }, crumble: () => { N(0, .25, .8, 500); N(.08, .2, .6, 900); }, ring: () => { for (let i = 0; i < 8; i++) T(i % 2 ? 1320 : 1580, i * .05, .05, 'square', .09); }, sock: () => [660, 880, 990].forEach((f, i) => T(f, i * .06, .12)), down: () => T(330, 0, .5, 'sawtooth', .12, 60), level: () => [440, 554, 659, 880, 1109].forEach((f, i) => T(f, i * .1, .3)), door: () => { T(140, 0, .6, 'sawtooth', .15, 80); N(0, .6, .4, 300); }
    }[n] || (() => { }))();
  },
  /* Tracks: scale-degree melodies, original to this game. "degree:eighths", "-" is a rest. */
  TR: {
    town: { bpm: 104, beat: 6, root: 57, sc: [0, 2, 4, 6, 7, 9, 11], ch: [1, 5, 4, 1, 6, 2, 5, 5], lead: '3:3 5:2 4:1 7:4 5:2 8:3 7:1 6:2 5:5 -:1 6:2 8:2 10:2 9:4 6:2 7:3 5:1 4:2 2:4 -:2', wave: 'triangle', drum: 'k.h.h.' },
    marsh: { bpm: 92, beat: 8, root: 50, sc: [0, 2, 3, 5, 7, 9, 10], ch: [1, 1, 4, 4, 7, 3, 4, 1], lead: '5:3 4:1 3:2 5:2 1:6 -:2 6:3 5:1 4:2 8:2 6:5 -:3 9:2 7:2 4:4 7:3 5:1 3:4 4:2 6:2 5:2 2:2 1:7 -:1', wave: 'sine', drum: 'k..h..h.' },
    light: { bpm: 112, beat: 8, root: 52, sc: [0, 1, 3, 5, 7, 8, 10], ch: [1, 6, 7, 1, 4, 6, 2, 1], lead: '1:2 5:2 -:1 4:1 5:2 6:3 5:1 3:4 7:2 6:2 4:2 7:2 5:6 -:2 8:2 6:1 4:1 8:4 6:2 5:1 3:1 6:4 2:3 4:1 6:2 4:2 1:6 -:2', wave: 'triangle', drum: 'k.hhs.h.' },
    isle: { bpm: 126, beat: 8, root: 53, sc: [0, 2, 4, 5, 7, 9, 10], ch: [1, 4, 1, 5, 7, 4, 2, 5], lead: '5:1 -:1 5:1 6:1 8:2 5:2 6:3 4:1 1:4 5:1 -:1 5:1 6:1 8:2 10:2 9:6 -:2 11:2 9:1 7:1 11:2 9:2 8:3 6:1 4:4 9:1 8:1 6:1 4:1 6:2 8:2 7:3 -:1 5:4', wave: 'triangle', drum: 'k.hhs.hk' },
    battle: { bpm: 152, beat: 8, root: 55, sc: [0, 2, 3, 5, 7, 9, 10], ch: [1, 1, 7, 7, 4, 4, 5, 5], lead: '8:1 -:1 5:1 7:1 8:2 10:2 9:2 7:1 5:1 3:3 -:1 7:1 -:1 4:1 6:1 7:2 9:2 11:3 9:1 7:2 -:2 8:2 6:1 4:1 6:2 8:2 11:2 10:1 8:1 6:4 9:1 9:1 -:1 7:1 5:2 7:2 9:2 12:4 -:2', wave: 'square', drum: 'k.hsk.hs' },
    boss: { bpm: 164, beat: 8, root: 50, sc: [0, 1, 4, 5, 7, 8, 10], ch: [1, 1, 2, 1, 4, 4, 2, 5], lead: '1:1 1:1 5:1 1:1 6:2 5:2 4:1 3:1 2:2 1:3 -:1 2:1 2:1 6:1 2:1 7:2 6:2 5:4 8:2 -:2 8:1 6:1 4:2 11:2 10:2 9:2 8:1 6:1 4:3 -:1 9:2 8:1 6:1 9:1 11:1 9:2 8:1 7:1 5:2 12:3 -:1', wave: 'square', drum: 'kkhsk.ss' },
    quarry: { bpm: 118, beat: 8, root: 52, sc: [0, 2, 3, 5, 7, 9, 10], ch: [1, 1, 4, 1, 7, 4, 5, 1], lead: '1:1 1:1 3:1 -:1 5:2 4:1 3:1 1:2 -:2 7:1 8:1 5:2 6:1 6:1 8:1 -:1 6:2 4:2 5:3 3:1 1:4 9:1 7:1 9:1 -:1 11:2 9:2 8:2 6:2 4:2 6:2 5:1 5:1 7:1 5:1 9:2 7:2 8:3 5:1 1:4', wave: 'square', drum: 'k.s.khs.' },
    heights: { bpm: 98, beat: 6, root: 62, sc: [0, 2, 4, 6, 7, 9, 11], ch: [1, 2, 1, 6, 4, 2, 5, 1], lead: '5:2 8:1 9:3 10:2 9:1 6:3 8:4 5:2 6:3 10:3 11:2 10:1 8:3 9:4 6:2 7:2 9:1 7:3 8:5 -:1', wave: 'triangle', drum: 'h..h..' },
    nap: { bpm: 74, beat: 6, root: 57, sc: [0, 2, 4, 7, 9, 12, 14], ch: [1, 3, 1, 4, 2, 3, 5, 1], lead: '4:3 6:3 5:4 -:2 6:2 8:1 6:3 5:5 -:1 3:3 5:3 4:2 6:1 4:3 7:4 5:2 4:5 -:1', wave: 'sine', drum: '......' },
    finale: { bpm: 170, beat: 8, root: 48, sc: [0, 2, 3, 5, 7, 8, 11], ch: [1, 6, 4, 5, 1, 6, 2, 5], lead: '8:1 8:1 -:1 8:1 9:1 10:1 8:2 10:2 13:2 12:1 10:1 8:2 11:1 11:1 10:1 11:1 13:2 11:2 12:3 9:1 7:1 5:1 7:2 12:1 12:1 -:1 10:1 8:1 10:1 12:2 13:2 12:2 10:2 8:2 9:1 11:1 9:1 11:1 13:2 11:2 9:2 7:2 5:4', wave: 'square', drum: 'k.hsk.ss' },
    fair: { bpm: 116, beat: 6, root: 58, sc: [0, 2, 4, 5, 7, 9, 11], ch: [1, 6, 2, 5, 1, 4, 5, 1], lead: '8:2 7:1 8:1 9:1 10:1 8:3 6:3 9:2 8:1 9:1 10:1 11:1 9:3 7:3 10:2 9:1 8:1 9:1 10:1 13:3 11:3 12:1 11:1 9:1 7:1 8:1 9:1 8:4 -:2', wave: 'triangle', drum: 'k.hk.h' },
    wood: { bpm: 108, beat: 6, root: 55, sc: [0, 2, 3, 5, 7, 9, 10], ch: [1, 4, 1, 7, 6, 4, 5, 1], lead: '1:1 3:1 5:1 8:3 6:2 4:1 6:3 5:1 3:1 5:1 7:3 9:2 7:1 6:3 8:2 6:1 5:3 4:1 6:1 8:1 9:3 7:2 5:1 4:3 3:2 2:1 1:3', wave: 'triangle', drum: 'k.hh.h' },
    larder: { bpm: 96, beat: 8, root: 59, sc: [0, 2, 4, 6, 7, 9, 11], ch: [1, 5, 6, 4, 1, 2, 5, 1], lead: '8:1 -:1 9:1 -:1 10:2 5:2 9:1 -:1 7:1 -:1 5:4 6:1 -:1 8:1 -:1 10:2 9:2 8:2 6:2 4:4 8:1 -:1 10:1 -:1 12:2 10:2 9:2 11:1 9:1 6:4 7:2 9:2 12:2 11:2 8:6 -:2', wave: 'sine', drum: 'h.h.h.hh' },
    clock: { bpm: 88, beat: 8, root: 49, sc: [0, 2, 3, 5, 7, 8, 11], ch: [1, 1, 6, 6, 4, 4, 5, 5], lead: '1:2 5:2 1:2 5:2 3:3 2:1 1:4 6:2 3:2 6:2 3:2 8:3 6:1 5:4 4:2 8:2 4:2 8:2 6:3 5:1 4:4 5:2 9:2 7:2 9:2 7:3 5:1 2:4', wave: 'triangle', drum: 'h.h.h.h.' },
    home: { bpm: 84, beat: 6, root: 57, sc: [0, 2, 4, 5, 7, 9, 11], ch: [1, 6, 4, 5, 1, 6, 4, 1], lead: '5:2 3:1 1:3 6:2 5:1 3:3 6:2 8:1 6:3 5:2 4:1 2:3 5:2 8:1 10:3 8:2 6:1 3:3 4:2 6:1 5:3 3:2 2:1 1:3', wave: 'sine', drum: '......' },
    morning: { bpm: 126, beat: 8, root: 60, sc: [0, 2, 4, 5, 7, 9, 11], ch: [1, 4, 1, 5, 6, 4, 5, 1], lead: '5:1 8:2 10:1 12:4 11:1 13:2 11:1 8:4 10:1 12:2 10:1 8:4 9:1 11:2 9:1 7:4 8:1 10:2 13:1 15:4 13:1 11:2 13:1 8:4 9:1 11:2 14:1 16:4 15:6 -:2', wave: 'triangle', drum: 'k.hsk.hs' },
    crumb: { bpm: 132, beat: 8, root: 58, sc: [0, 2, 4, 5, 7, 9, 10], ch: [1, 1, 4, 1, 5, 4, 1, 5], lead: '8:1 8:1 5:1 6:1 8:2 5:2 3:1 5:1 6:1 5:1 3:4 6:1 6:1 4:1 6:1 8:2 11:2 10:1 8:1 6:1 5:1 8:4 9:1 9:1 7:1 9:1 12:2 9:2 8:1 6:1 4:1 6:1 8:4 5:1 8:1 10:1 8:1 5:2 3:2 2:1 5:1 7:1 9:1 7:4', wave: 'square', drum: 'k.hsk.h.' },
    lost: { bpm: 80, beat: 6, root: 53, sc: [0, 2, 3, 5, 7, 8, 10], ch: [1, 4, 7, 3, 6, 4, 5, 1], lead: '5:3 8:3 6:2 4:1 6:3 7:3 9:2 7:1 5:6 6:2 8:1 10:3 8:2 6:1 4:3 5:2 7:1 9:3 8:5 -:1', wave: 'sine', drum: 'k..h..' },
    static: { bpm: 120, beat: 8, root: 47, sc: [0, 3, 5, 6, 7, 10, 12], ch: [1, 1, 4, 1, 5, 4, 1, 1], lead: '1:1 -:1 3:1 1:1 5:2 4:2 3:1 -:1 1:1 3:1 1:4 4:1 -:1 6:1 4:1 8:2 6:2 5:1 -:1 3:1 5:1 1:4 5:1 -:1 6:1 8:1 10:2 8:2 6:1 -:1 4:1 6:1 4:4 3:1 1:1 3:1 5:1 6:2 5:2 1:6 -:2', wave: 'square', drum: 'k.shk.s.' },
    paper: { bpm: 104, beat: 6, root: 64, sc: [0, 2, 4, 7, 9, 12, 14], ch: [1, 4, 5, 1, 2, 4, 5, 1], lead: '5:1 4:1 3:1 5:3 6:1 5:1 4:1 6:3 7:1 6:1 5:1 4:3 3:1 4:1 5:1 1:3 2:1 4:1 5:1 7:3 6:1 5:1 4:1 6:3 5:1 7:1 6:1 5:3 1:6', wave: 'sine', drum: 'h..h.h' },
    jig: { bpm: 138, beat: 8, root: 60, sc: [0, 2, 4, 5, 7, 9, 11], ch: [1, 4, 5, 1, 6, 4, 5, 1], lead: '5:1 8:1 8:1 10:1 9:1 8:1 5:2 6:1 8:1 8:1 11:1 10:1 8:1 6:2 7:1 9:1 9:1 12:1 11:1 9:1 7:2 8:2 10:2 8:4 10:1 8:1 6:1 8:1 10:1 11:1 10:2 8:1 6:1 4:1 6:1 8:1 10:1 8:2 9:1 7:1 5:1 7:1 9:1 11:1 9:2 8:2 5:1 7:1 8:4', wave: 'triangle', drum: 'k.h.s.h.' },
    dawn: { bpm: 80, beat: 6, root: 60, sc: [0, 2, 4, 5, 7, 9, 11], ch: [4, 1, 2, 6, 4, 5, 1, 1], lead: '6:3 8:3 5:5 -:1 4:2 6:2 9:2 8:6 10:3 9:1 8:2 7:4 5:2 8:9 -:3', wave: 'sine', drum: '......' }
  },
  play(name) {
    if (this.track === name) return; this.track = name;
    if (!this.ctx) return;
    clearInterval(this.timer); if (!name) return;
    const T = this.TR[name], e8 = 60 / T.bpm / 2, notes = [];
    let p = 0;
    for (const s of T.lead.split(' ')) { const [d, l] = s.split(':'); if (d !== '-') notes[p] = [+d, +l]; p += +l; }
    const hz = d => 440 * Math.pow(2, (T.root + T.sc[(d - 1) % 7] + 12 * Math.floor((d - 1) / 7) - 69) / 12);
    const total = T.ch.length * T.beat; let i = 0, at = this.ctx.currentTime + .08;
    this.timer = setInterval(() => {
      if (at < this.ctx.currentTime - 1) at = this.ctx.currentTime + .05; // tab was asleep
      while (at < this.ctx.currentTime + .25) {
        const st = i % total, bar = Math.floor(st / T.beat), b = st % T.beat, c = T.ch[bar], n = notes[st];
        if (n) { this.tone(hz(n[0]) * 2, at, n[1] * e8 * .95, T.wave, T.wave === 'square' ? .1 : .26, this.mg); this.tone(hz(n[0]) * 2.005, at + .02, n[1] * e8 * .8, 'triangle', .08, this.mg); }
        if (b === 0 || (T.beat === 8 && b === 4) || (T.bpm > 140 && b % 2 === 0)) this.tone(hz(c) / 2, at, e8 * 2.4, 'triangle', .42, this.mg);
        if (b % 2 === (T.beat === 6 ? 0 : 1) && b) this.tone(hz(c + [0, 2, 4, 2][(b >> 1) % 4]), at, e8 * 1.4, 'sine', .15, this.mg);
        const d = T.drum[b];
        if (d === 'k') this.tone(130, at, .14, 'sine', .5, this.mg, 45);
        if (d === 'h') this.hiss(at, .04, .16, 7000, this.mg);
        if (d === 's') this.hiss(at, .12, .4, 1900, this.mg);
        i++; at += e8;
      }
    }, 60);
  }
};
