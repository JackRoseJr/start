/* The practice deck: one set of practice tools shared by the play-along apps.
   Load kit.js before the app's own scripts (it puts a slow-down-without-changing-pitch stage behind every AudioContext),
   then call Practice.attach({...}) once the app is running. What an app supplies is listed above attach().
   Produced by Jack Orville Rose Jr */
(() => {
  const HERE = new URL('./', document.currentScript.src).href, RealAC = window.AudioContext || window.webkitAudioContext;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), $new = (t, p = {}, ...k) => { const e = document.createElement(t); for (const [a, b] of Object.entries(p)) a in e && a !== 'list' ? e[a] = b : e.setAttribute(a, b); e.append(...k.filter(x => x != null)); return e; };
  const mem = { get(k, d) { try { const v = localStorage.getItem('practice:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('practice:' + k, JSON.stringify(v)); } catch (e) { } } };

  // ---------- speed: every sound source runs at `rate`, and the shifter puts the pitch back ----------
  let rate = 1; const all = new Set(), LAG = p => p === 1 ? 0 : (Math.max(0, 1536 * (p - 1)) + Math.max(0, p * 1024 - Math.max(0, 3072 * (p - 1))) + 800) / 48000;
  class DeckContext extends RealAC {
    constructor(o) {
      super(o); this._in = super.createGain(); this._out = super.destination; this._in.connect(this._out); this._v = 0; this._r = 0; this._k = 1; this._lag = 0; this._in.gain.value = loud; all.add(this);
      if (this.audioWorklet) this._shift = this.audioWorklet.addModule(HERE + 'shifter.js').then(() => new AudioWorkletNode(this, 'pitch-back', { outputChannelCount: [2] })).catch(() => null);
      if (rate !== 1) this._set(rate);
    }
    get destination() { return this._in || super.destination; }
    get realTime() { return super.currentTime; }
    get currentTime() { const t = super.currentTime; return this._k === undefined || this._k === 1 && this._v === this._r ? t : this._v + (t - this._r) * this._k; }
    _at(v) { return this._r + (v - this._v) / this._k - this._lag; } // when a sound must start to be heard at the app's time v
    async _set(k) {
      const now = this.currentTime, t = super.currentTime; this._v = now; this._r = t; this._k = k;
      if (k === 1) { this._lag = 0; try { this._in.disconnect(); } catch (e) { } this._in.connect(this._out); return; }
      const n = await this._shift; if (!n || this._k !== k) return; this._lag = LAG(1 / k); n.port.postMessage({ p: 1 / k }); try { this._in.disconnect(); } catch (e) { } this._in.connect(n); n.connect(this._out);
    }
    createBufferSource() {
      const s = super.createBufferSource(), start = s.start.bind(s), stop = s.stop.bind(s), k = this._k; if (k !== 1) s.playbackRate.value = k;
      s.start = (w = 0, ...a) => { const plain = this._k === 1 && this._v === this._r; return start(!w || plain ? w : Math.max(0, this._at(w)), ...a); }; s.stop = (w = 0) => stop(!w || this._k === 1 && this._v === this._r ? w : Math.max(0, this._at(w))); return s;
    }
    close() { all.delete(this); return super.close(); }
  }
  window.AudioContext = DeckContext; if (window.webkitAudioContext) window.webkitAudioContext = DeckContext;
  let loud = 1; const setVolume = v => { loud = v * v; for (const c of all) c._in.gain.value = loud; };
  const setRate = k => { rate = k; return Promise.all([...all].map(c => c._set(k))); };

  // ---------- music theory: what fits a chord ----------
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, NOTE = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'], cache = new Map();
  function chord(name) {
    const raw = String(name || ''); if (cache.has(raw)) return cache.get(raw); const s = raw.replace(/♭/g, 'b').replace(/♯/g, '#').replace(/[Δ△]/g, 'maj7').replace(/ø/g, 'm7b5').replace(/°/g, 'dim').replace(/−/g, 'm'), m = /^([A-G])([b#]?)([^/]*)/.exec(s.trim()); let r = null;
    if (m && !/^N\.?C/i.test(s)) {
      const root = (PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12, q = m[3], maj7 = /maj|M7|M9|ma7|\^/.test(q), minor = !maj7 && /^(m|min|-)/.test(q) || /^m(?!a)/.test(q), dim = /dim|^o|m7b5|b5/.test(q) && !/maj/.test(q), aug = /aug|\+|#5/.test(q), sus4 = /sus(?!2)|sus4/.test(q), sus2 = /sus2/.test(q), five = /^5/.test(q);
      const t = new Set([0]); if (!five) t.add(sus4 ? 5 : sus2 ? 2 : minor || dim ? 3 : 4); t.add(dim ? 6 : aug ? 8 : 7);
      if (maj7) t.add(11); else if (/dim7|o7/.test(q)) t.add(9); else if (/7|9|11|13/.test(q) && !/add/.test(q)) t.add(10); if (/6/.test(q)) t.add(9); if (/9/.test(q)) t.add(/b9/.test(q) ? 1 : /#9/.test(q) ? 3 : 2); if (/11/.test(q)) t.add(/#11/.test(q) ? 6 : 5); if (/13/.test(q)) t.add(/b13/.test(q) ? 8 : 9);
      r = { root, tones: new Set([...t].map(x => (x + root) % 12)), minor: minor || dim };
    }
    cache.set(raw, r); return r;
  }
  const scaleOf = key => new Set((key.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(x => (x + key.root) % 12));

  // ---------- ears: a note, or a strummed chord, from the microphone or a MIDI keyboard ----------
  const Ear = {
    on: false, kind: 'mic', note: null, chroma: null, level: 0, floor: .004, t: 0,
    async start(kind) {
      this.kind = kind; if (kind === 'midi') {
        if (!navigator.requestMIDIAccess) throw new Error('This browser cannot read MIDI keyboards. Chrome and Edge can.'); const M = await navigator.requestMIDIAccess(), ins = [...M.inputs.values()]; if (!ins.length) throw new Error('No MIDI keyboard was found. Plug it in, then try again.');
        this.held = new Set(); for (const i of ins) i.onmidimessage = e => { const [a, n, v] = e.data, k = a & 0xf0; if (k === 0x90 && v) { this.held.add(n); this.hit = performance.now(); } else if (k === 0x80 || k === 0x90) this.held.delete(n); }; this.ins = ins; this.on = true; return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('This browser gives pages no microphone.');
      try { this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { throw new Error(e.name === 'NotFoundError' ? 'No microphone was found.' : 'The microphone is blocked. Allow it from the icon in the address bar, then try again.'); }
      const c = this.c = new RealAC(); c.resume(); const s = c.createMediaStreamSource(this.stream), h = c.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 60; s.connect(h); this.a = c.createAnalyser(); this.a.fftSize = 4096; this.f = c.createAnalyser(); this.f.fftSize = 8192; this.f.smoothingTimeConstant = .35; h.connect(this.a); h.connect(this.f); this.buf = new Float32Array(4096); this.spec = new Float32Array(4096); this.on = true;
    },
    stop() { this.on = false; this.note = this.chroma = null; if (this.stream) this.stream.getTracks().forEach(t => t.stop()); this.stream = null; if (this.c) this.c.close(); this.c = null; for (const i of this.ins || []) i.onmidimessage = null; this.ins = null; },
    read() {
      if (!this.on) return; if (this.kind === 'midi') { const h = [...this.held]; this.level = h.length ? .2 : 0; this.note = h.length === 1 ? { m: h[0], cents: 0 } : null; this.chroma = h.length > 1 ? (() => { const v = new Float32Array(12); h.forEach(n => v[n % 12] = 1); return v; })() : null; return; }
      const sr = this.c.sampleRate, b = this.buf; this.a.getFloatTimeDomainData(b); const st = sr > 30000 ? 2 : 1, n = 4096 / st | 0, x = this.x = this.x || new Float32Array(2048); let e = 0; for (let i = 0; i < n; i++) { const v = st === 2 ? (b[2 * i] + b[2 * i + 1]) / 2 : b[i]; x[i] = v; if (i > n - 700) e += v * v; } this.level = Math.sqrt(e / 700);
      this.floor = this.level < this.floor ? this.floor * .9 + this.level * .1 : Math.min(.012, this.floor * 1.0006); if (this.level < Math.max(.0035, this.floor * 2.6)) { this.note = this.chroma = null; return; }
      // one note: YIN over the last 85 ms
      const fs = sr / st, W = 900, T = Math.min(620, n - W - 1), o = n - W - T, d = this.d = this.d || new Float32Array(640); let sum = 0, tau = 0; d[0] = 1; for (let k = 1; k <= T; k++) { let s = 0; for (let i = 0; i < W; i += 2) { const u = x[o + T + i] - x[o + T + i - k]; s += u * u; } sum += s; d[k] = s * k / (sum || 1); }
      const lo = fs / 1400 | 0; for (let k = Math.max(2, lo); k < T; k++) if (d[k] < .16) { while (k + 1 < T && d[k + 1] < d[k]) k++; tau = k; break; }
      if (tau) { const a = d[tau - 1], m = d[tau], z = d[tau + 1] || m, p = tau + (a - z) / (2 * (a - 2 * m + z) || 1), f = fs / p, mid = 69 + 12 * Math.log2(f / 440); this.note = { m: Math.round(mid), cents: Math.round((mid - Math.round(mid)) * 100), f }; this.chroma = null; return; }
      this.note = null; // several at once: which pitch classes ring
      this.f.getFloatFrequencyData(this.spec); const S = this.spec, v = new Float32Array(12), hz = sr / 8192; let top = -200; const i0 = Math.ceil(78 / hz), i1 = Math.floor(720 / hz); for (let i = i0; i < i1; i++) if (S[i] > top) top = S[i];
      for (let i = i0; i < i1; i++) if (S[i] > top - 26 && S[i] >= S[i - 1] && S[i] > S[i + 1]) { const q = (S[i - 1] - S[i + 1]) / (2 * (S[i - 1] - 2 * S[i] + S[i + 1]) || 1), f = (i + q) * hz, m = 69 + 12 * Math.log2(f / 440); if (Math.abs(m - Math.round(m)) < .38) v[((Math.round(m) % 12) + 12) % 12] += 10 ** ((S[i] - top) / 34) / (1 + f / 700); }
      const t = v.reduce((a, c) => a + c, 0); if (t > 0) { for (let i = 0; i < 12; i++) v[i] /= t; this.chroma = v; } else this.chroma = null;
    },
    // 2 fits the chord, 1 fits the key, 0 fits neither, null nothing heard
    judge(ch, key) {
      if (this.note) { const p = this.note.m % 12; return !ch ? null : ch.tones.has(p) ? 2 : key && key.has(p) ? 1 : 0; }
      if (this.chroma && ch) { let a = 0, k = 0; const got = [...ch.tones].filter(p => this.chroma[p] > .07).length; for (let p = 0; p < 12; p++) { if (ch.tones.has(p)) a += this.chroma[p]; else if (key && key.has(p)) k += this.chroma[p]; } return a > .7 && got >= Math.min(3, ch.tones.size) ? 2 : a + k > .78 ? 1 : 0; } return null;
    }
  };

  // ---------- the deck itself ----------
  const I = { // icons
    play: '<path d="M6 4l14 8-14 8z"/>', stop: '<path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/>', loop: '<path d="M7 7h9a4 4 0 014 4M17 17H8a4 4 0 01-4-4M13.500 3.500L17 7l-3.500 3.500M10.500 13.500L7 17l3.500 3.500" fill="none" stroke="currentColor" stroke-width="2"/>', full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2"/>',
    ear: '<path d="M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3zM5.500 11.500a6.500 6.500 0 0013 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2"/>', prev: '<path d="M5 5h3v14H5zM20 5v14L9 12z"/>', next: '<path d="M16 5h3v14h-3zM4 5v14l11-7z"/>' };
  const svg = k => `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${I[k]}</svg>`, btn = (label, title, f, icon) => { const b = $new('button', { type: 'button', title: title || '' }); b.innerHTML = (icon ? svg(icon) : '') + (label ? `<span>${label}</span>` : ''); b.onclick = f; if (!label) b.setAttribute('aria-label', title); return b; }, on = (b, v) => b.setAttribute('aria-pressed', String(!!v));
  const embedded = window.top !== window.self;
  function goHome() { if (embedded) { try { parent.postMessage({ type: 'library:exit' }, location.origin); } catch (e) { } } else location.href = new URL('../../index.html', HERE).href; }
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-library]'); if (a) { e.preventDefault(); goHome(); } });

  /* A = {
       id, pic (the element holding the picture; the deck goes under it and both go full screen together), volume: false to leave the volume to the app, extra: something of the app's own to keep between the picture and the deck, thin: a low map without section names,
       song() -> null or { id, title, dur, key: {root, minor}, bars: [{ t, e, n, chords: [{ t, name }] }], sections: [{ t, name }], melody: [{ t, d, m }] }   times in song seconds
       pos(), playing(), play(), pause(), seek(t), optional busy() while the sound is being made, next(), prev(), look(step), waiting()
     } */
  function attach(A) {
    let song = null, B = [], sect = [], key = null, loop = null, view = [0, 1], vt = [0, 1], heat = [], speed = 1, passes = 0, gap = .12, gapT = null, wait = false, held = false, mode = 'chords', click = false, count = false, build = false, counting = 0, started = false, lastPos = 0, pass = null, best = null, streak = 0, aim = null, seen = 0;
    const wrap = $new('div', { className: 'pd-wrap' }); A.pic.before(wrap); wrap.append(A.pic); if (A.extra) wrap.append(A.extra); const thin = !!A.thin; A.pic.classList.add('pd-pic'); if (thin) setTimeout(() => cv.classList.add('pd-thin'));
    const cv = $new('canvas', { className: 'pd-map', tabIndex: 0, role: 'slider', 'aria-label': 'Song map. Arrow keys move by the bar. Drag across bars to repeat them.' }), g = cv.getContext('2d');
    const bLoop = btn('Loop this part', 'Repeat the section you are in (backslash)', () => loop ? setLoop(null) : loopHere(), 'loop'), bPlay = btn('', 'Play or pause (space)', () => toggle(), 'play'), bPrev = btn('', 'Back to the section before', () => jump(-1), 'prev'), bNext = btn('', 'On to the next section', () => jump(1), 'next');
    const bSong = btn('Next song', 'The next song in the library', () => A.next && A.next()); bSong.hidden = !A.next; bSong.classList.add('pd-song'); const slow = btn('−', 'Slower ( - )', () => setSpeed(speed - .05)), fast = btn('+', 'Faster ( = )', () => setSpeed(speed + .05)), sp = $new('button', { type: 'button', className: 'pd-sp', title: 'Back to full speed' }); sp.onclick = () => setSpeed(1);
    const bBuild = btn('Build up', 'Start slow and get a little faster every time round', () => { build = !build; on(bBuild, build); if (build) { if (!loop) loopHere(); setSpeed(.6); say('Starting at 60%. Each time round adds 5%, up to full speed.' + (Ear.on ? ' You need 75% to move up.' : '')); } }), bClick = btn('Click', 'A click on every beat', () => { click = !click; on(bClick, click); mem.set('click', click); }), bCount = btn('Count-in', 'Count a bar before the music starts', () => { count = !count; on(bCount, count); mem.set('count', count); });
    const bEar = btn('Listen to me', 'Hear your guitar and colour the map by how well you fit', () => Ear.on ? quiet() : listen('mic'), 'ear'), bFull = btn('', 'Full screen (F)', () => full(), 'full'), note = $new('p', { className: 'pd-say', role: 'status' }), clock = $new('span', { className: 'pd-time' }), vol = $new('input', { type: 'range', min: 0, max: 1, step: .01, value: mem.get('vol', .9), 'aria-label': 'Band volume', title: 'Band volume', className: 'pd-vol' }); vol.oninput = () => { setVolume(+vol.value); mem.set('vol', +vol.value); }; if (A.volume === false) vol.hidden = true; else setVolume(+vol.value);
    const heardN = $new('b', { textContent: '–' }), heardT = $new('small'), needle = $new('i'), verdict = $new('strong'), score = $new('b', { className: 'pd-score' }), scoreT = $new('small'), bWait = btn('Wait for me', 'The band stops at each change until you play a note that fits', () => { wait = !wait; on(bWait, wait); if (!wait) hold(false); }), selMode = $new('select', { 'aria-label': 'What to listen for' }), selIn = $new('select', { 'aria-label': 'Where your playing comes from' });
    selMode.append(new Option('Fit the chords', 'chords'), new Option('Play the melody', 'melody')); selMode.onchange = () => { mode = selMode.value; fresh(); }; selIn.append(new Option('Microphone', 'mic'), new Option('MIDI keyboard', 'midi')); selIn.onchange = () => { const k = selIn.value; Ear.stop(); listen(k); };
    const hard = btn('', 'Repeat the bars that gave you the most trouble', () => hard.bars && setLoop(...hard.bars), 'loop'); hard.hidden = true;
    const ear = $new('div', { className: 'pd-ear', hidden: true }, $new('div', { className: 'pd-heard' }, heardN, $new('div', { className: 'pd-tune' }, needle), heardT), $new('div', { className: 'pd-verdict' }, verdict, scoreT), score, $new('div', { className: 'pd-row' }, selMode, bWait, selIn, hard));
    const el = $new('section', { className: 'pd', 'aria-label': 'Practice' }, cv, $new('div', { className: 'pd-row pd-main' }, $new('div', { className: 'pd-grp' }, bPrev, bPlay, bNext), clock, bSong, bLoop, $new('div', { className: 'pd-grp pd-speed' }, slow, sp, fast), bBuild, bCount, bClick, $new('span', { className: 'pd-grow' }), vol, bEar, bFull), ear, note); wrap.append(el);
    let sayT = 0; const say = t => { clearTimeout(sayT); note.textContent = t; sayT = setTimeout(() => { note.textContent = ''; }, 6000); };
    click = mem.get('click', false); on(bClick, click); count = mem.get('count', false); on(bCount, count); on(bBuild, false); on(bEar, false); on(bWait, false); if (A.speedSet) A.speedSet(1);

    // ----- song, sections, loop
    const barAt = t => { let a = 0, b = B.length - 1; while (a < b) { const m = a + b + 1 >> 1; if (B[m].t <= t + .002) a = m; else b = m - 1; } return a; }, chordAt = t => { const b = B[barAt(t)]; if (!b) return null; let c = b.chords[0]; for (const x of b.chords) if (x.t <= t + .01) c = x; return c || null; }, sectAt = t => { let k = 0; sect.forEach((s, i) => { if (s.t <= t + .01) k = i; }); return k; }, sectEnd = i => sect[i + 1] ? sect[i + 1].t : B.length ? B[B.length - 1].e : 0;
    function adopt(s) {
      song = s; B = s ? s.bars : []; sect = s ? (s.sections.length ? s.sections.slice() : [{ t: 0, name: '' }]) : []; if (sect.length && B.length && sect[0].t > B[0].t + .05) sect.unshift({ t: B[0].t, name: '' }); key = s && s.key ? scaleOf(s.key) : null; loop = null; view = [0, B.length || 1]; vt = view.slice(); heat = []; best = s ? mem.get('best:' + A.id + ':' + s.id, null) : null; if (best && best.h) heat = best.h.slice(); fresh(); passes = 0; hard.hidden = true; aim = null; ui(); size();
    }
    function fresh() { pass = { n: {}, mel: new Set(), hits: new Set() }; streak = 0; }
    function setLoop(a, b) { if (a == null || a.type) { loop = null; vt = [0, B.length]; build = false; on(bBuild, false); say('Playing the whole song.'); } else { a = clamp(a, 0, B.length - 1); b = clamp(b, a, B.length - 1); loop = { a, b, t: B[a].t, e: B[b].e }; const pad = B.length > b - a + 3 ? .35 : 0; vt = [Math.max(0, a - pad), Math.min(B.length, b + 1 + pad)]; const p = A.pos(); if (p < loop.t - .05 || p > loop.e) go(loop.t); say(a === b ? `Repeating bar ${a + 1}.` : `Repeating bars ${a + 1} to ${b + 1}.`); } passes = 0; fresh(); ui(); }
    function loopHere() { if (!B.length) return; const i = sectAt(A.pos()), a = barAt(sect[i].t + .01), b = barAt(sectEnd(i) - .02); setLoop(a, b - a > 15 ? clamp(a + (Math.floor((barAt(A.pos()) - a) / 8) * 8) + 7, a, b) : b); if (b - a > 15) { const c = a + Math.floor((barAt(A.pos()) - a) / 8) * 8; setLoop(c, Math.min(b, c + 7)); } }
    function go(t) { gapT = null; hold(false); aim = null; A.seek(t); lastPos = t; }
    function jump(d) { if (!B.length) return; const p = A.pos(), i = sectAt(p); let t = d > 0 ? (sect[i + 1] || {}).t : p - sect[i].t > 1.2 || !i ? sect[i].t : sect[i - 1].t; if (t == null) return; if (loop) setLoop(null); go(t); }
    const step = d => { if (!B.length) return; const i = barAt(A.pos()), b = B[clamp(d < 0 && A.pos() - B[i].t > .5 ? i : i + d, 0, B.length - 1)]; go(b.t); };

    // ----- play, count-in, speed
    async function toggle() { if (A.busy && A.busy()) { A.pause(); return; } if (counting) { counting = 0; ui(); return; } if (A.playing()) { hold(false); A.pause(); return; } if (loop && (A.pos() >= loop.e - .05 || A.pos() < loop.t - .3)) go(loop.t); if (count && song && !await countIn()) return; A.play(); }
    let kc = null; const ticker = () => { kc = kc || new RealAC(); if (kc.state === 'suspended') kc.resume(); return kc; }, tick = (t, hi) => { const c = ticker(), o = c.createOscillator(), v = c.createGain(); o.type = 'triangle'; o.frequency.value = hi ? 1760 : 1180; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(hi ? .5 : .34, t + .002); v.gain.exponentialRampToValueAtTime(.001, t + .07); o.connect(v).connect(c.destination); o.start(t); o.stop(t + .08); };
    async function countIn() { const b = B[barAt(A.pos())], n = Math.min(b.n || 4, 8), d = (b.e - b.t) / (b.n || 4) / speed, id = counting = Math.random(), c = ticker(), t0 = c.currentTime + .08; ui(); for (let i = 0; i < n; i++) tick(t0 + i * d, !i); for (let i = 0; i < n; i++) { while (counting === id && c.currentTime < t0 + i * d) await new Promise(r => setTimeout(r, 15)); if (counting !== id) return false; say(String(i + 1)); } while (counting === id && c.currentTime < t0 + n * d - gap * .6) await new Promise(r => setTimeout(r, 10)); const ok = counting === id; counting = 0; note.textContent = ''; ui(); return ok; }
    async function setSpeed(v) { v = clamp(Math.round(v * 20) / 20, .4, 1.3); if (v === speed) return; speed = v; ui(); clearTimeout(setSpeed.t); setSpeed.t = setTimeout(async () => { const was = A.playing(); hold(false); if (was) A.pause(); if (A.setSpeed) await A.setSpeed(v); else await setRate(v); if (was) A.play(); gapT = null; }, 160); }
    function hold(v) { if (v === held) return; held = v; for (const c of all) v ? c.suspend() : c.resume(); if (A.hold) A.hold(v); }
    function full() { if (document.fullscreenElement) document.exitFullscreen(); else if (wrap.requestFullscreen) wrap.requestFullscreen().catch(big); else big(); }
    const big = () => { wrap.classList.toggle('pd-big'); fit(); }, fit = () => { wrap.style.setProperty('--pd-h', el.offsetHeight + 'px'); size(); };
    let lock = null; document.addEventListener('fullscreenchange', async () => { const f = document.fullscreenElement === wrap; fit(); if (f) { try { lock = await navigator.wakeLock.request('screen'); } catch (e) { } try { await screen.orientation.lock('landscape'); } catch (e) { } } else if (lock) { lock.release(); lock = null; } }); new ResizeObserver(() => wrap.style.setProperty('--pd-h', el.offsetHeight + 'px')).observe(el);

    // ----- listening
    async function listen(k) { on(bEar, true); try { await Ear.start(k); } catch (e) { on(bEar, false); ear.hidden = true; say(e.message); selIn.value = 'mic'; return; } ear.hidden = false; selMode.disabled = !(song && song.melody.length > 3); fresh(); say(k === 'mic' ? 'Listening. Wear headphones so it hears you and not the band.' : 'Listening to your keyboard.'); size(); }
    function quiet() { Ear.stop(); hold(false); wait = false; on(bWait, false); on(bEar, false); ear.hidden = true; ui(); }
    const heatOf = i => { const p = pass.n[i]; return p && p[0] >= 4 ? p[1] / p[0] : heat[i]; };
    function hear(t, playing, now) {
      Ear.read(); const n = Ear.note, c = chordAt(t), ch = c && chord(c.name), j = Ear.judge(ch, key); if (n) { heardN.textContent = NOTE[n.m % 12]; heardT.textContent = Math.abs(n.cents) < 6 ? 'in tune' : (n.cents > 0 ? n.cents + ' cents sharp' : -n.cents + ' cents flat'); needle.style.left = 50 + clamp(n.cents, -50, 50) + '%'; needle.className = Math.abs(n.cents) < 6 ? 'ok' : ''; seen = now; } else if (Ear.chroma) { heardN.textContent = j === 2 ? c.name.replace(/b/g, '♭').replace(/#/g, '♯') : '•••'; heardT.textContent = 'a chord'; needle.className = 'off'; seen = now; } else if (now - seen > 900) { heardN.textContent = '–'; heardT.textContent = playing ? 'play along' : 'play a string to tune'; needle.className = 'off'; }
      if (!playing) { verdict.textContent = 'Tuner'; verdict.className = ''; return; }
      if (mode === 'melody') { let hit = false; const M = song.melody; for (let i = pass.mi || 0; i < M.length && M[i].t < t + .2; i++) { const m = M[i]; if (m.t + Math.min(m.d, .9) + .16 < t) { if (!pass.mel.has(i) && m.t >= (pass.from ?? 0) - .05) { pass.mel.add(i); const b = barAt(m.t + .01), q = pass.n[b] = pass.n[b] || [0, 0]; q[0] += 4; if (pass.hits.has(i)) q[1] += 4; else streak = 0; } if (i === (pass.mi || 0)) pass.mi = i + 1; continue; } if (n && n.m % 12 === m.m % 12 && !pass.hits.has(i)) { pass.hits.add(i); streak++; hit = true; } } if (hit) { verdict.textContent = 'Got it'; verdict.className = 'v2'; } else if (n && !pass.hits.has((pass.mi || 0))) { verdict.className = verdict.className || 'v1'; } }
      else if (j !== null) { const b = barAt(t), q = pass.n[b] = pass.n[b] || [0, 0]; q[0]++; q[1] += j === 2 ? 1 : j ? .7 : 0; streak = j ? streak + (j === 2 ? 1 : 0) : 0; verdict.textContent = ['Outside', 'In the key', 'In the chord'][j]; verdict.className = 'v' + j; }
      const V = Object.values(pass.n), a = V.reduce((s, q) => s + q[0], 0), z = V.reduce((s, q) => s + q[1], 0); score.textContent = a > 12 ? Math.round(z / a * 100) + '%' : ''; scoreT.textContent = best && best.s ? `Best ${best.s}%` : '';
    }
    function finish(ended) { // one time through the loop, or the whole song
      passes++; const V = Object.entries(pass.n).filter(([, q]) => q[0] >= 4), a = V.reduce((s, [, q]) => s + q[0], 0), z = V.reduce((s, [, q]) => s + q[1], 0), sc = a > 40 ? Math.round(z / a * 100) : null; for (const [i, q] of V) heat[i] = q[1] / q[0];
      let t = ''; if (sc !== null) { t = `${loop ? 'Time ' + passes : 'Whole song'}: ${sc}%. `; if (!loop && ended && (!best || sc > (best.s || 0))) { t += best && best.s ? `Your best so far, up from ${best.s}%. ` : ''; best = { s: sc }; } mem.set('best:' + A.id + ':' + song.id, { s: best && best.s || 0, h: heat.map(x => x == null ? null : Math.round(x * 100) / 100) });
        const bad = V.filter(([, q]) => q[1] / q[0] < .7).map(([i]) => +i); hard.hidden = !bad.length || !!loop; if (bad.length && !loop) { let bi = bad[0], bn = 0; for (const i of bad) { const c = bad.filter(k => k >= i && k < i + 4).length; if (c > bn) { bn = c; bi = i; } } hard.bars = [bi, Math.min(B.length - 1, bi + 3)]; hard.lastChild.tagName === 'SPAN' ? hard.lastChild.textContent = `Repeat bars ${bi + 1} to ${hard.bars[1] + 1}` : hard.append($new('span', { textContent: `Repeat bars ${bi + 1} to ${hard.bars[1] + 1}` })); } }
      if (build && loop) { if (sc !== null && sc < 75) t += 'Same speed again.'; else if (speed < 1) { const v = Math.min(1, speed + .05); t += `Up to ${Math.round(v * 100)}%.`; setSpeed(v); } else t += 'Full speed.'; } if (t) say(t); fresh();
    }

    // ----- every frame
    let clickAt = -1; function frame(now) {
      requestAnimationFrame(frame); const s = A.song(); if (s !== song) adopt(s); if (!song) { if (!started) draw(0); return; } const playing = A.playing(), p = A.pos();
      if (A.busy) { const w = !!A.busy(); if (w !== frame.w) { frame.w = w; ui(); } }
      if (playing !== frame.was) { frame.was = playing; ui(); if (playing) { clickAt = -1; if (pass.from == null) pass.from = p; } else hold(false); }
      if (playing) {
        if (gapT && p > gapT.t + .03 && p < gapT.t + 1.5 && p < (loop ? loop.e - .2 : 1e9)) { const d = (now - gapT.w) / 1000 - (p - gapT.t) / speed; gap = clamp(gap * .4 + d * .6, 0, .45); gapT = null; }
        if (loop && !counting && p >= loop.e - Math.min(gap * speed, .45) && !(gapT && now - gapT.w < 1600)) { finish(); const back = loop; gapT = { t: back.t, w: now }; A.seek(back.t); lastPos = back.t; pass.from = back.t; draw(back.t); clickAt = -1; return; }
        // click: a beat ahead of time, on the real clock
        if (click && !held) { const b = B[barAt(p)]; if (b) { const n = b.n || 4, d = (b.e - b.t) / n; let k = Math.floor((p - b.t) / d + 1e-6) + 1, bt = b.t + k * d, hi = false; if (k >= n) { bt = b.e; hi = true; } const w = (bt - p) / speed; if (w < .12 && Math.abs(bt - clickAt) > .05) { clickAt = bt; const lag = (() => { for (const c of all) return c.outputLatency || 0; return 0; })(); tick(ticker().currentTime + Math.max(0, w - (A.latency ? 0 : lag)), hi); } } }
        lastPos = p;
      } else if (frame.p2 && !playing && lastPos > song.dur - 3 && !loop && Object.keys(pass.n).length > 3) { finish(true); lastPos = 0; }
      { const q = Math.max(0, Math.floor(p)), d = Math.round(song.dur), mm = x => (x / 60 | 0) + ':' + String(x % 60).padStart(2, '0'); if (q !== frame.q || d !== frame.d) { frame.q = q; frame.d = d; clock.textContent = mm(Math.min(q, d)) + ' / ' + mm(d); } }
      frame.p2 = playing; if (Ear.on) { hear(p, playing && !held, now); if (wait && playing) waiting(p); }
      draw(p);
    }
    function waiting(p) { // stop the band at each change (or each melody note) until it hears the right thing
      const c = chordAt(p), b = barAt(p); if (!aim) { if (mode === 'melody') { const m = song.melody.find(m => m.t > p + .02); aim = m ? { t: m.t, m: m.m % 12, name: NOTE[m.m % 12] } : null; } else { let nx = null; for (let i = b; i < B.length && !nx; i++) for (const x of B[i].chords) if (x.t > p + .05 && (!c || x.name !== c.name) && chord(x.name)) { nx = x; break; } aim = nx ? { t: nx.t, ch: chord(nx.name), name: nx.name } : null; } if (!aim) return; }
      const fits = () => aim.ch ? Ear.judge(aim.ch, null) === 2 : Ear.note && Ear.note.m % 12 === aim.m; if (!aim.ok && p > aim.t - .22 && fits()) aim.ok = true;
      if (aim.ok && p >= aim.t - .03) { hold(false); if (p > aim.t || true) { const t = aim.t; aim = null; lastPos = t; } } else if (!aim.ok && p >= aim.t - .01) { hold(true); verdict.textContent = `Waiting for ${aim.name.replace(/b/g, '♭').replace(/#/g, '♯')}`; verdict.className = 'v1'; }
    }

    // ----- the map
    let W = 0, HH = 0, D = 1, css = {}; function size() { const r = cv.getBoundingClientRect(); D = Math.min(2, devicePixelRatio || 1); W = r.width; HH = r.height; cv.width = Math.max(1, Math.round(W * D)); cv.height = Math.max(1, Math.round(HH * D)); const c = getComputedStyle(el), v = k => c.getPropertyValue(k).trim(); css = { bg: v('--pd-cell'), ink: v('--pd-ink'), mute: v('--pd-mute'), hot: v('--pd-hot'), hotink: v('--pd-hotink'), good: v('--pd-good'), mid: v('--pd-mid'), bad: v('--pd-bad'), font: c.fontFamily }; }
    new ResizeObserver(size).observe(cv); const X = i => (i - view[0]) / (view[1] - view[0]) * W, U = x => view[0] + x / W * (view[1] - view[0]); let drag = null;
    function draw(p) {
      if (!W) return; for (const k of [0, 1]) view[k] += Math.abs(vt[k] - view[k]) < .01 ? vt[k] - view[k] : (vt[k] - view[k]) * .22; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, HH); if (!B.length) return; const top = thin ? 5 : 17, h = HH - top - 4, cw = W / (view[1] - view[0]), cur = barAt(p), L = drag && drag.a != null ? { a: Math.min(drag.a, drag.b), b: Math.max(drag.a, drag.b) } : loop; g.textBaseline = 'middle';
      g.font = `600 12px ${css.font}`; g.textAlign = 'left'; if (!thin) sect.forEach((s, i) => { const x = X(barAt(s.t + .01)), x2 = i + 1 < sect.length ? X(barAt(sect[i + 1].t + .01)) : X(B.length); if (x2 < 0 || x > W || !s.name) return; const now = i === sectAt(p), nm = [s.name, s.name.split(/ [·:(-]/)[0]].find(n => g.measureText(n).width < Math.min(W, x2) - Math.max(0, x) - 5); if (!nm) return; g.fillStyle = now ? css.ink : css.mute; g.fillText(nm, Math.max(2, x + 1), 8); });
      const i0 = Math.max(0, Math.floor(view[0])), i1 = Math.min(B.length, Math.ceil(view[1])), pad = cw > 7 ? 1.5 : cw > 3 ? .5 : 0; let last = '';
      for (let i = i0; i < i1; i++) { const x = X(i) + pad, w = cw - pad * 2, q = heatOf(i), inL = !L || i >= L.a && i <= L.b; g.globalAlpha = inL ? 1 : .35; g.fillStyle = q == null ? css.bg : q > .85 ? css.good : q > .6 ? css.mid : css.bad; g.fillRect(x, top, w, h); if (i === cur && cw > 26) { g.lineWidth = 2; g.strokeStyle = css.hot; g.strokeRect(x + 1, top + 1, w - 2, h - 2); }
        const nm = B[i].chords.map(c => c.name).join('  ').replace(/([A-G])b/g, '$1♭').replace(/#/g, '♯'); if (cw > 26 && (cw > 44 || nm !== last)) { g.fillStyle = q == null ? css.ink : '#0c1210'; const fs = Math.min(cw > 90 ? 20 : 15, h * .5); g.font = `700 ${fs}px ${css.font}`; const tw = g.measureText(nm).width; g.save(); g.beginPath(); g.rect(x, top, w, h); g.clip(); if (tw < w - 4) { g.textAlign = 'center'; g.fillText(nm, x + w / 2, top + h / 2 + 1); } else { g.font = `700 ${Math.max(10, fs * (w - 4) / tw)}px ${css.font}`; g.textAlign = 'center'; g.fillText(nm, x + w / 2, top + h / 2 + 1, w - 3); } g.restore(); } last = nm; }
      g.globalAlpha = 1; if (L) { const a = X(L.a), b = X(L.b + 1); g.fillStyle = css.hot; g.fillRect(a, top - 3, b - a, 3); g.fillRect(a, top - 3, 3, h + 6); g.fillRect(b - 3, top - 3, 3, h + 6); }
      const b = B[cur], fx = X(cur + clamp((p - b.t) / Math.max(.01, b.e - b.t), 0, 1)); g.fillStyle = css.ink; g.fillRect(fx - 1.25, top - 5, 2.5, h + 8);
    }
    cv.onpointerdown = e => { if (!B.length || e.button) return; const x = e.clientX - cv.getBoundingClientRect().left, i = clamp(Math.floor(U(x)), 0, B.length - 1); cv.setPointerCapture(e.pointerId); drag = { x, i, end: loop && Math.abs(x - X(loop.a)) < 10 ? 'a' : loop && Math.abs(x - X(loop.b + 1)) < 10 ? 'b' : '' }; if (drag.end) { drag.a = loop.a; drag.b = loop.b; } };
    cv.onpointermove = e => { const x = e.clientX - cv.getBoundingClientRect().left; if (!drag) { cv.style.cursor = loop && (Math.abs(x - X(loop.a)) < 10 || Math.abs(x - X(loop.b + 1)) < 10) ? 'ew-resize' : 'pointer'; return; } const i = clamp(Math.floor(U(x)), 0, B.length - 1); if (drag.end) { drag[drag.end] = i; if (drag.a > drag.b) [drag.a, drag.b] = [drag.b, drag.a], drag.end = drag.end === 'a' ? 'b' : 'a'; } else if (drag.a != null || Math.abs(x - drag.x) > 9) { drag.a = drag.i; drag.b = i; } };
    cv.onpointerup = e => { if (!drag) return; const d = drag; drag = null; if (d.a != null) setLoop(Math.min(d.a, d.b), Math.max(d.a, d.b)); else { const u = U(d.x), i = clamp(Math.floor(u), 0, B.length - 1); if (loop && (i < loop.a || i > loop.b)) setLoop(null); go(B[i].t); } }; cv.onpointercancel = () => { drag = null; }; cv.ondblclick = () => loopHere();
    cv.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); step(d); } };
    function ui() { const wt = !!(A.busy && A.busy()), pl = !!(song && A.playing()) || !!counting || wt; bPlay.classList.toggle('pd-wait', wt); bPlay.innerHTML = svg(pl ? 'stop' : 'play'); bPlay.setAttribute('aria-label', pl ? 'Pause' : 'Play'); sp.textContent = Math.round(speed * 100) + '%'; on(bLoop, loop); const s = bLoop.querySelector('span'); if (s) s.textContent = loop ? loop.a === loop.b ? `Bar ${loop.a + 1}, on repeat` : `Bars ${loop.a + 1} to ${loop.b + 1}, on repeat` : 'Loop this part'; for (const b of [bPlay, bPrev, bNext, bLoop, bBuild]) b.disabled = !song; }
    ui(); requestAnimationFrame(frame);

    // ----- keys and controller
    addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; const a = document.activeElement; if (a && (/TEXTAREA|SELECT/.test(a.tagName) || a.isContentEditable || a.tagName === 'INPUT' && !/range|checkbox|radio|button|color/.test(a.type))) return; const f = { '\\': () => bLoop.click(), '-': () => setSpeed(speed - .05), '=': () => setSpeed(speed + .05), '+': () => setSpeed(speed + .05), '[': () => { const i = barAt(A.pos()); setLoop(i, loop ? Math.max(i, loop.b) : i); }, ']': () => { const i = barAt(A.pos()); setLoop(loop ? Math.min(i, loop.a) : i, i); }, l: () => bEar.click(), f: () => full() }[e.key]; if (f && song) { e.preventDefault(); f(); } });
    const was = {}; (function pads() { setTimeout(pads, document.hidden ? 400 : 30); let P = null; try { P = [...navigator.getGamepads()].find(p => p && p.connected && p.mapping === 'standard'); } catch (e) { } if (!P || !document.hasFocus() && !embedded) return; const dn = i => !!(P.buttons[i] && P.buttons[i].pressed), hit = (i, f) => { const v = dn(i); if (v && !was[i]) { was[i] = 1; f(); } else if (!v) was[i] = 0; }; if (dn(8)) return;
      hit(0, () => toggle()); hit(9, () => toggle()); hit(1, () => { if (loop) setLoop(null); else if (document.fullscreenElement) document.exitFullscreen(); else if (wrap.classList.contains('pd-big')) big(); }); hit(2, () => bLoop.click()); hit(3, () => bEar.click()); hit(4, () => jump(-1)); hit(5, () => jump(1)); hit(6, () => A.prev && A.prev()); hit(7, () => A.next && A.next()); hit(12, () => setSpeed(speed + .05)); hit(13, () => setSpeed(speed - .05)); hit(14, () => step(-1)); hit(15, () => step(1)); hit(10, () => A.look && A.look(-1)); hit(11, () => A.look && A.look(1)); })();
    const api = { el, wrap, setLoop, setSpeed, listen, quiet, toggle, say, get loop() { return loop; }, get speed() { return speed; }, get held() { return held; }, get heat() { return heat; }, get pass() { return pass; }, get gap() { return gap; }, get song() { return song; }, ear: Ear, set wait(v) { wait = !v; bWait.click(); }, chord }; return Practice.deck = api;
  }
  /* The tune, for apps that only know their tracks. tracks: [{ name, drums, bass, notes: [{ t, d, m }] }] */
  function tune(tracks) {
    const L = tracks.filter(t => !t.drums && !t.bass && t.notes.length > 6), named = L.find(t => /melod|lead|vocal|voice|solo|lesson|right hand/i.test(t.name)), solo = t => { let c = 0; for (let i = 1; i < t.notes.length; i++) if (t.notes[i].t - t.notes[i - 1].t < .03) c++; return c / t.notes.length; };
    const best = named || L.slice().sort((a, b) => solo(a) - solo(b))[0]; if (!best) return []; const N = best.notes.slice().sort((a, b) => a.t - b.t || b.m - a.m), out = []; for (const n of N) { const l = out[out.length - 1]; if (!l || n.t - l.t > .05) out.push({ t: n.t, d: n.d, m: n.m }); } return out;
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  window.Practice = { attach, tune, setRate, goHome, chord, get rate() { return rate; } };
})();
