/* All sound is synthesised here: engine, tyres, wind, impacts, crowd. Plus the co-driver's voice. */
const Sound = {
  ctx: null, vol: 0.8, ready: false,
  /* Each vehicle gets its own engine: cylinders, rev range and pitch. */
  vehicle(c) {
    this.spec = c; this.prepare(c); if (!this.ready || this.playing === c.id) return; this.playing = c.id; const k = c.redline / 7600;
    for (const e of this.eng) { e.rpm = e.base * k; if (e.s) { try { e.s.stop(); } catch (x) { /* already stopped */ } e.s.disconnect(); } const s = this.ctx.createBufferSource(); s.buffer = this.buffer(e.rpm, e.on, c.cyl); s.loop = true; s.connect(e.g); s.start(); e.s = s; }
  },
  /* The loops are worked out behind the loading screen and kept, so nothing heavy happens while driving. */
  raw: {}, bufs: {},
  prepare(c) { const k = c.redline / 7600; for (const b of [2600, 5600]) for (const on of [1, 0]) { const id = [b * k, on, c.cyl].join(); this.raw[id] = this.raw[id] || this.engineLoop(b * k, on, c.cyl); } },
  buffer(rpm, on, cyl) { const id = [rpm, on, cyl].join(); if (!this.bufs[id]) { const d = this.raw[id] || (this.raw[id] = this.engineLoop(rpm, on, cyl)), b = this.ctx.createBuffer(1, d.length, 44100); b.getChannelData(0).set(d); this.bufs[id] = b; } return this.bufs[id]; },
  horn(c) { if (!this.ready) return; const big = c.mass > 3000, t = this.ctx.currentTime, L = big ? 1.1 : 0.45; for (const f of big ? [147, 185, 233, 294] : c.style === 'oldpickup' ? [330, 415] : [415, 523]) { const o = this.ctx.createOscillator(), g = this.ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * (big ? 0.96 : 1), t); o.frequency.linearRampToValueAtTime(f, t + 0.08); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.03); g.gain.setValueAtTime(0.09, t + L); g.gain.linearRampToValueAtTime(0, t + L + 0.08); const fl = this.ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 2400; o.connect(fl); fl.connect(g); g.connect(this.master); o.start(t); o.stop(t + L + 0.1); } },
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { this.ctx = new AC({ latencyHint: 'interactive' }); } catch (e) { return; }
    const c = this.ctx; this.master = c.createGain(); this.master.gain.value = this.vol; const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; this.master.connect(comp); comp.connect(c.destination);
    this.car = c.createGain(); this.car.gain.value = 0; this.car.connect(this.master);
    const sr = c.sampleRate, nb = this.noiseBuf = c.createBuffer(1, sr * 2, sr), n = nb.getChannelData(0); let b0 = 0; for (let i = 0; i < n.length; i++) { const w = Math.random() * 2 - 1; b0 = b0 * 0.6 + w * 0.4; n[i] = b0 * 1.5; }
    const shaper = c.createWaveShaper(), cv = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 2.1); } shaper.curve = cv;
    this.engF = c.createBiquadFilter(); this.engF.type = 'lowpass'; this.engF.frequency.value = 2500; shaper.connect(this.engF); this.engF.connect(this.car);
    this.eng = [[2600, 1], [2600, 0], [5600, 1], [5600, 0]].map(([rpm, on]) => { const g = c.createGain(); g.gain.value = 0; g.connect(shaper); return { s: null, g, rpm, on, base: rpm }; });
    const loop = (type, f, q) => { const s = c.createBufferSource(); s.buffer = nb; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.car); s.start(0, Math.random() * 2); return { g: g.gain, f: fl.frequency }; };
    this.roll = loop('lowpass', 420, 0.5); this.grit = loop('bandpass', 2300, 0.6); this.wind = loop('bandpass', 700, 0.4); this.skid = loop('bandpass', 1050, 7); this.rain = loop('highpass', 3800, 0.4); this.fans = loop('bandpass', 950, 1.1); this.turbo = loop('bandpass', 6200, 9);
    this.whine = c.createOscillator(); this.whine.type = 'triangle'; this.whineG = c.createGain(); this.whineG.gain.value = 0; this.whine.connect(this.whineG); this.whineG.connect(this.car); this.whine.start(); this.ready = true; this.vehicle(this.spec || VEHICLES[0]);
  },
  /* Eight engine cycles of a four-cylinder, each firing ringing the exhaust. */
  engineLoop(rpm, on, cyl = 4) {
    const sr = 44100, cyc = Math.round(sr * 120 / rpm), N = cyc * 8, d = new Float32Array(N), rng = makeRng(rpm + on);
    const res = on ? [[92, 1, 26], [178, 0.8, 34], [330, 0.55, 55], [610, 0.4, 90], [1180, 0.26, 150], [2150, 0.14, 240]] : [[86, 1, 30], [165, 0.6, 44], [300, 0.25, 80], [560, 0.10, 130]];
    const lope = cyl === 8 ? [0, 0.16, -0.1, 0.12, 0, -0.14, 0.1, -0.06] : cyl === 6 ? [0, 0.05, -0.04, 0.03, -0.05, 0.02] : [0, 0.045, -0.03, 0.03], loud = cyl === 8 ? [1, 0.7, 0.95, 0.75, 0.9, 1, 0.68, 0.85] : cyl === 6 ? [1, 0.88, 0.94, 0.84, 0.96, 0.9] : [1, 0.86, 0.95, 0.8];
    for (let k = 0; k < cyl * 8; k++) {
      const t0 = Math.round((k + lope[k % cyl]) * cyc / cyl), amp = (0.85 + rng() * 0.3) * loud[k % cyl], ph = res.map(() => rng() * 0.6), L = Math.min(N, sr * 0.09 | 0);
      for (let i = 0; i < L; i++) { const t = i / sr; let v = 0; for (let r = 0; r < res.length; r++) v += res[r][1] * Math.sin(6.283 * res[r][0] * t + ph[r]) * Math.exp(-res[r][2] * t); v += (rng() * 2 - 1) * (on ? 0.5 : 0.14) * Math.exp(-190 * t); d[(t0 + i + N) % N] += v * amp * Math.min(1, i / 14); }
    }
    let m = 0; for (let i = 0; i < N; i++) m = Math.max(m, Math.abs(d[i])); for (let i = 0; i < N; i++) d[i] = d[i] / m * 0.85; return d;
  },
  /* Skips values that are not numbers or have barely changed. */
  set(p, v, t = 0.03) { if (!isFinite(v)) return; const o = p._v; if (o !== undefined && Math.abs(v - o) <= Math.abs(o) * 0.004 + 1e-5) return; p._v = v; p.setTargetAtTime(v, this.ctx.currentTime, t); },
  update(s) {
    if (!this.ready) return; const V = this.spec || VEHICLES[0], rl = V.redline / 7600; const { rpm, throttle, speed, slide, surface, air, gear, inside, crowd, rain, on } = s;
    this.set(this.car.gain, on ? 1 : 0, 0.08); if (!on) return; const hi = smooth(3000 * rl, 5400 * rl, rpm), load = smooth(0.02, 0.5, throttle), jit = 1 + (Math.random() - 0.5) * 0.006;
    for (const e of this.eng) { this.set(e.s.playbackRate, clamp(rpm / e.rpm * jit, 0.3, 3.2), 0.012); this.set(e.g.gain, (e.base > 4000 ? Math.sqrt(hi) : Math.sqrt(1 - hi)) * (e.on ? Math.sqrt(load) * 0.62 : Math.sqrt(1 - load) * 0.38), 0.025); }
    this.set(this.engF.frequency, (inside ? 1500 : 2300) + load * 2600 + rpm / rl * 0.35 - (V.style ? 700 : 0));
    const loose = surface === 'Tarmac' || surface === 'Ice' ? 0 : 1, snow = /now/.test(surface) ? 1 : 0, g = air ? 0 : 1, v = clamp(speed / 40, 0, 1.3);
    this.set(this.roll.g, g * v * (loose ? 0.5 : 0.2)); this.set(this.roll.f, 240 + v * 380); this.set(this.grit.g, g * loose * v * (snow ? 0.10 : 0.2) + g * loose * slide * Math.min(1, v * 2) * (snow ? 0.2 : 0.3)); this.set(this.grit.f, (snow ? 1100 : 1900) + slide * 900);
    this.set(this.skid.g, g * (surface === 'Tarmac' ? smooth(0.3, 0.8, slide) * Math.min(1, speed / 9) * 0.5 : 0)); this.set(this.skid.f, 820 + speed * 9 + slide * 160); this.set(this.wind.g, v * v * (inside ? 0.10 : 0.2)); this.set(this.wind.f, 480 + v * 620);
    this.set(this.rain.g, rain ? 0.05 : 0); this.set(this.fans.g, crowd * 0.24 * (0.8 + Math.random() * 0.5), 0.15); this.set(this.turbo.g, (V.turbo || 0) * throttle * smooth(3000 * rl, 6500 * rl, rpm) * 0.10, 0.12); this.set(this.turbo.f, 4200 + rpm * 0.55, 0.1);
    this.set(this.whine.frequency, 60 + speed * ([0, 34, 25, 20, 16.5, 14, 12.5][Math.max(1, gear)] || 12)); this.set(this.whineG.gain, clamp(speed / 14, 0, 1) * (V.style ? 0.004 : 0.012 + 0.02 * load) * (inside ? 2 : 1));
    // Anti-lag crackle when you lift
    if (!V.style && this.lastT > 0.55 && throttle < 0.25 && rpm > 4300) for (let i = 0, n = 2 + Math.random() * 4 | 0; i < n; i++) this.burst(0.05 + i * 0.07 + Math.random() * 0.05, 0.05, 0.3 + Math.random() * 0.3, 900 + Math.random() * 900); this.lastT = throttle;
    if (loose && !snow && g && Math.random() < v * 0.35 + slide * 0.12) this.burst(0, 0.012, 0.05 + Math.random() * 0.09, 2600 + Math.random() * 3000);
  },
  burst(at, len, vol, f, type = 'bandpass') { if (!this.ready || !(vol > 0.0009) || !isFinite(f + at)) return; const c = this.ctx, t = c.currentTime + at, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noiseBuf; fl.type = type; fl.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); s.connect(fl); fl.connect(g); g.connect(this.master); s.start(t, Math.random() * 1.8, len + 0.02); },
  thump(k) { if (!this.ready || !(k > 0)) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(34, t + 0.18); g.gain.setValueAtTime(clamp(k, 0, 1) * 0.8, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.26); },
  crash(k) { this.thump(k); this.burst(0, 0.22 + k * 0.3, clamp(k, 0.1, 1) * 0.9, 1400, 'lowpass'); if (k > 0.35) this.burst(0.04, 0.5, k * 0.25, 5200, 'highpass'); },
  beep(f, len = 0.14, vol = 0.22) { if (!this.ready) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol * 0.5, t); g.gain.setValueAtTime(vol * 0.5, t + len); g.gain.linearRampToValueAtTime(0, t + len + 0.03); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + len + 0.05); },
  setVol(v) { this.vol = v; if (this.master) this.set(this.master.gain, v); },
};

const CoDriver = {
  on: true, vol: 1, lead: 1, next: 0, voice: null, has: false,
  init() { if (!('speechSynthesis' in window)) return; const pick = () => { const v = speechSynthesis.getVoices(), all = v.filter(x => /^en/i.test(x.lang)), en = all.some(x => x.localService) ? all.filter(x => x.localService) : all;     // voices on the device answer without a delay
      this.has = en.length > 0; this.voice = en.find(x => /en.GB/i.test(x.lang) && /male|daniel|george|ryan|arthur/i.test(x.name) && !/female/i.test(x.name)) || en.find(x => /en.(GB|IE|AU)/i.test(x.lang)) || en.find(x => x.default) || en[0] || null; }; pick(); try { speechSynthesis.addEventListener('voiceschanged', pick); } catch (e) { speechSynthesis.onvoiceschanged = pick; } },
  say(text, urgent) { if (!this.on || !('speechSynthesis' in window)) return; try { if (speechSynthesis.pending || (urgent && speechSynthesis.speaking)) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); if (this.voice) { u.voice = this.voice; u.lang = this.voice.lang; } else u.lang = 'en-GB'; u.rate = 1.34; u.pitch = 0.95; u.volume = clamp(this.vol, 0, 1); speechSynthesis.speak(u); } catch (e) { /* no speech here */ } },
  reset(s, stage) { this.next = stage.notes.findIndex(n => n.s > s + 5); if (this.next < 0) this.next = stage.notes.length; try { speechSynthesis.cancel(); } catch (e) { /* none */ } },
  /* Calls a note, plus whatever follows straight after it. */
  update(s, speed, stage) {
    const N = stage.notes; while (this.next < N.length && N[this.next].s < s - 10) this.next++; if (this.next >= N.length) return null;
    const lead = Math.max(48, speed * 3.5) * this.lead; if (N[this.next].s - s > lead) return null;
    let t = '', k = this.next; for (let c = 0; c < 3 && k < N.length; c++, k++) { const n = N[k]; t += (t ? ' ' : '') + n.say; if (n.kind === 'finish') { k++; break; } if (n.link) t += n.link === 'into' ? ' into' : ' and'; else { if (n.dist) t += ', ' + n.dist; k++; break; } }
    t = t.replace(/ (into|and)$/, ''); this.next = k; this.say(t); return t;
  },
  stop() { try { speechSynthesis.cancel(); } catch (e) { /* none */ } },
};
