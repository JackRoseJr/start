/* PopFold Studio web kiosk - paints baked paper poses (data/<book>.js) with the 2-D canvas.  No libraries, works from file://. */
(function () {
  'use strict';
  const PF = (window.PF = window.PF || {});
  PF.books = PF.books || {};
  PF.index = PF.index || [];
  const $ = (s, r) => (r || document).querySelector(s);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
  const APP = /[?&]app=1/.test(location.search);

  // ------------------------------------------------------------------------------------------------------ settings
  const Settings = {
    v: { narration: true, music: true, hints: true, bigtext: false },
    load() { try { Object.assign(this.v, JSON.parse(localStorage.getItem('popfold.settings') || '{}')); } catch (e) { /* storage unavailable */ } },
    save() { try { localStorage.setItem('popfold.settings', JSON.stringify(this.v)); } catch (e) { /* ignore */ } },
  };
  Settings.load();

  // ------------------------------------------------------------------------------------------------------ audio (all synthesised)
  const Sound = {
    ctx: null, musicOn: false, timer: null, book: null, step: 0, nextT: 0, master: null,
    ensure() {
      if (this.ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      return true;
    },
    resume() { if (this.ensure() && this.ctx.state === 'suspended') this.ctx.resume(); },
    bell(freq, t, dur, vel) {
      const c = this.ctx;
      [[1, 1, 1.6], [2, 0.4, 0.9], [3.01, 0.2, 0.5], [4.16, 0.12, 0.3]].forEach(([m, a, tau]) => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = freq * m;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vel * a, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(2.6, 0.2 + tau * (dur + 0.6)));
        o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 2.8);
      });
    },
    noise(t, dur, f0, f1, vel, type) {
      const c = this.ctx, n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const s = c.createBufferSource(); s.buffer = buf;
      const f = c.createBiquadFilter(); f.type = type || 'bandpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const g = c.createGain(); g.gain.value = vel;
      s.connect(f); f.connect(g); g.connect(this.master); s.start(t);
    },
    sfx(kind) {
      if (!Settings.v.music && kind !== 'tap') { /* sound effects follow the music switch */ }
      if (!this.ensure()) return;
      this.resume();
      const t = this.ctx.currentTime + 0.01;
      if (kind === 'flip') { this.noise(t, 0.5, 1800, 500, 0.5); }
      else if (kind === 'pull') { this.noise(t, 0.7, 700, 1500, 0.35); }
      else if (kind === 'snap') { this.noise(t, 0.12, 3000, 1200, 0.5, 'highpass'); }
      else if (kind === 'pop') { this.bell(880, t, 0.2, 0.18); this.bell(1320, t + 0.07, 0.2, 0.12); }
      else if (kind === 'tap') { this.bell(660, t, 0.1, 0.12); }
    },
    startMusic(book) {
      this.book = book; this.step = 0; this.stopTimer();
      if (!Settings.v.music || !book || !book.music.notes.length) return;
      if (!this.ensure()) return;
      this.resume();
      this.nextT = this.ctx.currentTime + 0.3;
      this.timer = setInterval(() => this.pump(), 120);
    },
    stopTimer() { if (this.timer) { clearInterval(this.timer); this.timer = null; } },
    stop() { this.stopTimer(); },
    pump() {
      const b = this.book; if (!b || !this.ctx) return;
      const spb = 60 / (b.music.tempo * 0.9), N = b.music.notes, vol = 0.10 * (b.music.volume || 0.5) * 2;
      while (this.nextT < this.ctx.currentTime + 0.5) {
        const base = this.nextT, loopLen = b.music.beats * spb;
        const n = N[this.step];
        this.bell(440 * Math.pow(2, (n[1] - 69) / 12), this.nextT + n[0] * spb - (N[0][0] * spb), n[2] * spb, vol);
        this.step++;
        if (this.step >= N.length) { this.step = 0; this.nextT += loopLen + spb * 2; break; }
        const nx = N[this.step];
        this.nextT = base + (nx[0] - n[0]) * spb;
      }
    },
    speak(text) {
      try {
        if (!('speechSynthesis' in window)) return;
        speechSynthesis.cancel();
        if (!Settings.v.narration || !text) return;
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.9; u.pitch = 1.05; u.lang = 'en-US';
        speechSynthesis.speak(u);
      } catch (e) { /* no voice available */ }
    },
    silence() { try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ignore */ } },
  };
  PF.Sound = Sound;

  // ------------------------------------------------------------------------------------------------------ data loading
  /* each book's pictures come as one pack from the app-data branch, which keeps the website under GitHub Pages' size limit */
  const imgCache = {}, packed = {}, packs = {}, PACKS = window.POPFOLD_PACKS || 'https://raw.githubusercontent.com/JackRoseJr/start/app-data/popfold-studio/packs/';
  function loadPack(id) {
    return packs[id] || (packs[id] = fetch(PACKS + id + '.bin').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); }).then((b) => {
      const n = new DataView(b).getUint32(0, true), ix = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
      for (const h in ix) if (!packed[h]) packed[h] = URL.createObjectURL(new Blob([new Uint8Array(b, 4 + n + ix[h][0], ix[h][1])], { type: 'image/webp' }));
    }).catch((e) => { delete packs[id]; throw e; }));
  }
  function loadImg(hash) {
    if (imgCache[hash]) return imgCache[hash];
    imgCache[hash] = new Promise((res) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = packed[hash] || 'assets/' + hash + '.webp';
    });
    return imgCache[hash];
  }
  function loadBook(id) {
    if (PF.books[id]) return Promise.resolve(PF.books[id]);
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = 'data/' + id + '.js';
      s.onload = () => (PF.books[id] ? res(PF.books[id]) : rej(new Error('bad data')));
      s.onerror = () => rej(new Error('Could not load ' + id));
      document.head.appendChild(s);
    });
  }

  // ------------------------------------------------------------------------------------------------------ the reader
  const WOOD = { oak: ['#966f46', '#7c5a38'], walnut: ['#523826', '#3e2a1c'], linen: ['#cdc4b0', '#b8ae98'], rug: ['#803e3c', '#652f2e'] };

  class Reader {
    constructor(canvas) {
      this.cv = canvas; this.ctx = null;
      this.scr = document.createElement('canvas'); this.sx = this.scr.getContext('2d');
      this.book = null; this.imgs = {}; this.view = 0; this.turn = null; this.hs = []; this.reset = null;
      this.now = 0; this.running = false; this.bg = null; this.onchange = null; this.ended = false; this.dbg = null;
      canvas.addEventListener('pointerdown', (e) => this.pointer(e));
      canvas.addEventListener('pointermove', (e) => this.hover(e));
      new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
      this.resize();
    }

    resize() {
      const p = this.cv.parentElement, dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(200, p.clientWidth), h = Math.max(150, p.clientHeight);
      this.cv.width = this.scr.width = Math.round(w * dpr); this.cv.height = this.scr.height = Math.round(h * dpr);
      this.cv.style.width = w + 'px'; this.cv.style.height = h + 'px';
      this.W = this.cv.width; this.H = this.cv.height; this.dpr = dpr; this.bg = null;
    }

    async open(id) {
      const [b] = await Promise.all([loadBook(id), loadPack(id)]);
      const hashes = new Set();
      Object.values(b.items).forEach((it) => { [it.f, it.b].forEach((f) => { if (f.t) hashes.add(f.t[0]); }); });
      await Promise.all([...hashes].map((h) => loadImg(h).then((im) => { this.imgs[h] = im; })));
      Object.values(b.items).forEach((it) => {
        [it.f, it.b].forEach((f) => {
          if (!f.t) return;
          const uv = f.uv, r = it.rect;
          f.m = uv.length === 8 ? { lx0: uv[0], ly0: uv[1], lx1: uv[2], ly1: uv[3], u0: uv[4], v0: uv[5], u1: uv[6], v1: uv[7] }
            : { lx0: r[0], ly0: r[1], lx1: r[2], ly1: r[3], u0: uv[0], v0: uv[1], u1: uv[2], v1: uv[3] };
        });
      });
      this.book = b; this.view = 0; this.turn = null; this.ended = false; this.reset = null;
      this.setPage(0);
      if (!this.running) { this.running = true; requestAnimationFrame((t) => this.loop(t)); }
      return b;
    }

    setPage(v) {
      this.view = v; this.ended = false;
      const pg = v > 0 ? this.book.pages[v - 1] : null;
      this.hs = pg ? pg.hot.map((h) => ({ h, c: 0, anim: null, done: false })) : [];
      if (this.onchange) this.onchange(v, pg);
    }

    // ---- interaction ------------------------------------------------------------------------------------
    busy() { return !!(this.turn || this.reset || this.hs.some((s) => s.anim)); }
    nextHot() { return this.hs.find((s) => !s.done) || null; }
    allDone() { return this.hs.every((s) => s.done); }

    pointer(e) {
      if (!this.book) return;
      Sound.resume();
      const r = this.cv.getBoundingClientRect(), x = (e.clientX - r.left) * this.dpr, y = (e.clientY - r.top) * this.dpr;
      const hit = this.hitHot(x, y);
      if (hit) this.trigger(hit);
    }
    hover(e) {
      if (!this.book) return;
      const r = this.cv.getBoundingClientRect();
      this.cv.style.cursor = this.hitHot((e.clientX - r.left) * this.dpr, (e.clientY - r.top) * this.dpr) ? 'pointer' : 'default';
    }
    hitHot(x, y) {
      if (this.busy() || this.ended) return null;
      const R = 52 * this.dpr;
      if (this.view === 0) { const a = this.coverAnchor(); return a && Math.hypot(a[0] - x, a[1] - y) < R * 2.2 ? 'open' : null; }
      for (const s of this.hs) {
        const p = this.project(this.cam, s.h.anchor);
        if (p && Math.hypot(p[0] - x, p[1] - y) < R) return s;
      }
      return null;
    }
    trigger(what) {
      if (what === 'open') { this.next(); return; }
      const s = what; if (s.anim) return;
      const to = s.c > 0.5 ? 0 : 1;
      s.anim = { from: s.c, to, t0: this.now, dur: 1.15 };
      Sound.sfx(s.h.mech === 'lift_flap' ? 'snap' : 'pull');
      setTimeout(() => Sound.sfx('pop'), 700);
    }
    activate() { // keyboard: do whatever the pointer is being asked to do
      if (this.busy()) return;
      if (this.view === 0) return this.next();
      const n = this.nextHot();
      if (n) this.trigger(n); else this.next();
    }
    next() {
      if (this.busy() && !this.turn) return;
      if (this.turn) return;
      if (this.hs.some((s) => s.c > 0.01)) { this.reset = { t0: this.now, dur: 0.5, then: 'next' }; return; }
      this.startTurn(this.view, this.view + 1);
    }
    prev() {
      if (this.turn || this.view === 0) return;
      if (this.hs.some((s) => s.c > 0.01)) { this.reset = { t0: this.now, dur: 0.5, then: 'prev' }; return; }
      this.startTurn(this.view, this.view - 1);
    }
    startTurn(from, to) {
      if (to > this.book.S) { this.ended = true; if (this.onchange) this.onchange(this.view, null, true); return; }
      if (to < 0) return;
      Sound.silence();
      this.turn = { from, to, t0: this.now, dur: from === 0 || to === 0 ? 1.7 : 1.35 };
      Sound.sfx('flip');
    }

    // ---- per-frame composition ---------------------------------------------------------------------------
    lerpVec(a, b, f) { const o = new Array(12); for (let i = 0; i < 12; i++) o[i] = a[i] + (b[i] - a[i]) * f; return o; }
    sample(seq, idx, j) {
      const i0 = Math.floor(idx), i1 = Math.min(seq.length - 1, i0 + 1), f = idx - i0, a = seq[i0][j], b = seq[i1][j];
      if (!a && !b) return null;
      if (!a) return b; if (!b) return a;
      return f < 1e-4 ? a : this.lerpVec(a, b, f);
    }
    compose() {
      const b = this.book, out = {};
      let view = this.view, cam;
      if (this.turn) {
        const t = this.turn, k = Math.min(t.from, t.to), u = this.freezeU !== undefined ? this.freezeU : ease(clamp((this.now - t.t0) / t.dur, 0, 1));
        const fwd = t.to > t.from, uu = fwd ? u : 1 - u, base = b.bases[t.from], seqk = b.turns[k];
        Object.keys(base).forEach((s) => { out[s] = base[s]; });
        const idx = uu * (seqk.fr.length - 1);
        seqk.keys.forEach((s, j) => { const v = this.sample(seqk.fr, idx, j); if (v) out[s] = v; else delete out[s]; });
        cam = this.lerpCam(b.cams[t.from], b.cams[t.to], u);
        return { out, cam };
      }
      const base = b.bases[view];
      Object.keys(base).forEach((s) => { out[s] = base[s]; });
      this.hs.forEach((s) => {
        if (s.c <= 0.0005) return;
        const h = s.h, idx = clamp(s.c, 0, 1) * (h.fr.length - 1);
        h.keys.forEach((k, j) => { const v = this.sample(h.fr, idx, j); if (v) out[k] = v; else delete out[k]; });
      });
      return { out, cam: this.lerpCam(b.cams[view], b.cams[view], 0) };
    }
    lerpCam(a, c, f) {
      const pos = a.pos.map((v, i) => lerp(v, c.pos[i], f)), tg = a.target.map((v, i) => lerp(v, c.target[i], f));
      const lens = lerp(a.lens, c.lens, f);
      const fwd = norm(sub(tg, pos)), right = norm(cross(fwd, [0, 0, 1])), up = cross(right, fwd);
      const eff = Math.min(this.W, this.H * 16 / 9);
      return { pos, fwd, right, up, f: lens / 18 * (eff / 2), cx: this.W / 2, cy: this.H / 2 };
    }
    project(cam, p) {
      if (!cam) return null;
      const d = [p[0] - cam.pos[0], p[1] - cam.pos[1], p[2] - cam.pos[2]], z = dot(d, cam.fwd);
      if (z < 1.5) return null;
      return [cam.cx + cam.f * dot(d, cam.right) / z, cam.cy - cam.f * dot(d, cam.up) / z, z];
    }
    coverAnchor() {
      const b = this.book, it = b.items.L0, v = b.bases[0].L0, cam = this.cam;
      if (!v || !cam) return null;
      const r = it.rect, cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2;
      return this.project(cam, [v[0] + cx * v[3] + cy * v[6], v[1] + cx * v[4] + cy * v[7], v[2] + cx * v[5] + cy * v[8]]);
    }
    handAnchor() {
      if (this.view === 0) return this.book.items.L0 ? this.coverWorld() : null;
      const n = this.nextHot(); return n ? n.h.anchor : null;
    }
    coverWorld() {
      const it = this.book.items.L0, v = this.book.bases[0].L0, r = it.rect, cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2;
      return [v[0] + cx * v[3] + cy * v[6], v[1] + cx * v[4] + cy * v[7], v[2] + cx * v[5] + cy * v[8]];
    }

    // ---- main loop ----------------------------------------------------------------------------------------
    loop(t) {
      this.now = t / 1000;
      if (this.dbg) this.applyDebug();
      this.step();
      if (!this.cv.closest('[hidden]')) this.draw();
      requestAnimationFrame((tt) => this.loop(tt));
    }
    applyDebug() { /* test hook used by the screenshot tests: freeze at a given state */ const d = this.dbg; if (!d) return; this.now = 0; }
    step() {
      const now = this.now;
      this.hs.forEach((s) => {
        if (!s.anim) return;
        const a = s.anim, u = clamp((now - a.t0) / a.dur, 0, 1);
        s.c = lerp(a.from, a.to, ease(u));
        if (u >= 1) { s.c = a.to; s.anim = null; s.done = s.c > 0.5 ? true : s.done; }
      });
      if (this.reset) {
        const u = clamp((now - this.reset.t0) / this.reset.dur, 0, 1);
        this.hs.forEach((s) => { if (s.resetFrom === undefined) s.resetFrom = s.c; s.c = s.resetFrom * (1 - ease(u)); });
        if (u >= 1) { const th = this.reset.then; this.reset = null; this.hs.forEach((s) => { s.c = 0; delete s.resetFrom; }); if (th === 'next') this.startTurn(this.view, this.view + 1); else this.startTurn(this.view, this.view - 1); }
      }
      if (this.turn) {
        const t = this.turn;
        if (this.freezeU === undefined && now - t.t0 >= t.dur) { this.turn = null; Sound.sfx('snap'); this.setPage(t.to); }
      }
    }

    background() {
      if (this.bg) return this.bg;
      const c = document.createElement('canvas'); c.width = this.W; c.height = this.H;
      const x = c.getContext('2d'), col = WOOD[this.book.table] || WOOD.oak;
      const g = x.createLinearGradient(0, 0, 0, this.H); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]);
      x.fillStyle = g; x.fillRect(0, 0, this.W, this.H);
      let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      for (let i = 0; i < 90; i++) {
        const y = rnd() * this.H, a = 0.03 + rnd() * 0.05;
        x.strokeStyle = (rnd() > 0.5 ? 'rgba(0,0,0,' : 'rgba(255,240,210,') + a + ')';
        x.lineWidth = (1 + rnd() * 3) * this.dpr; x.beginPath(); x.moveTo(0, y);
        for (let k = 1; k <= 8; k++) x.lineTo(k * this.W / 8, y + Math.sin(k * 1.3 + i) * 5 * this.dpr);
        x.stroke();
      }
      const v = x.createRadialGradient(this.W / 2, this.H / 2, this.H * 0.3, this.W / 2, this.H / 2, this.W * 0.75);
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.45)'); x.fillStyle = v; x.fillRect(0, 0, this.W, this.H);
      return (this.bg = c);
    }

    draw() {
      const ctx = this.ctx, b = this.book;
      if (!b) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(this.background(), 0, 0);
      const { out, cam } = this.compose();
      this.cam = cam;
      // soft contact shadow under the book
      const zt = b.zTable, sp = [[-b.W, 0], [b.W, 0], [b.W, b.H], [-b.W, b.H]].map((q) => this.project(cam, [q[0], q[1], zt]));
      if (sp.every(Boolean) && this.view + (this.turn ? 1 : 0) > 0) {
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 40 * this.dpr; ctx.shadowOffsetY = 10 * this.dpr; ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.beginPath(); sp.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      const L = norm(b.light.dir), list = [];
      Object.keys(out).forEach((sk) => {
        const v = out[sk], it = b.items[sk]; if (!it) return;
        const r = it.rect, cx = (r[0] + r[2]) / 2, cy = (r[1] + r[3]) / 2;
        const w = [v[0] + cx * v[3] + cy * v[6], v[1] + cx * v[4] + cy * v[7], v[2] + cx * v[5] + cy * v[8]];
        list.push({ sk, v, it, z: dot([w[0] - cam.pos[0], w[1] - cam.pos[1], w[2] - cam.pos[2]], cam.fwd) });
      });
      // flat leaves lie on the table (or on each other): draw them first, lowest first. Everything else sorts back to front.
      const flat = list.filter((o) => o.it.leaf && Math.abs(o.v[11]) > 0.92).sort((a, c) => a.v[2] - c.v[2]);
      const rest = list.filter((o) => !(o.it.leaf && Math.abs(o.v[11]) > 0.92)).sort((a, c) => c.z - a.z);
      flat.concat(rest).forEach((o) => this.item(o, cam, L));
      this.overlay(cam);
    }

    item(o, cam, L) {
      const { v, it } = o, ctx = this.ctx, n = [v[9], v[10], v[11]];
      const facing = dot([cam.pos[0] - v[0], cam.pos[1] - v[1], cam.pos[2] - v[2]], n) >= 0;
      const half = it.thick / 2 * (facing ? 1 : -1);
      const O = [v[0] + n[0] * half, v[1] + n[1] * half, v[2] + n[2] * half], e1 = [v[3], v[4], v[5]], e2 = [v[6], v[7], v[8]];
      const face = facing ? it.f : it.b, nf = facing ? n : [-n[0], -n[1], -n[2]];
      const lit = this.book.light.amb + (1 - this.book.light.amb) * Math.max(0, dot(nf, L));
      const br = lit * 1.18, r = it.rect;
      const P = (x, y) => this.project(cam, [O[0] + x * e1[0] + y * e2[0], O[1] + x * e1[1] + y * e2[1], O[2] + x * e1[2] + y * e2[2]]);
      const corners = [P(r[0], r[1]), P(r[2], r[1]), P(r[2], r[3]), P(r[0], r[3])];
      if (corners.some((c) => !c)) return;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      corners.forEach((c) => { x0 = Math.min(x0, c[0]); y0 = Math.min(y0, c[1]); x1 = Math.max(x1, c[0]); y1 = Math.max(y1, c[1]); });
      const pad = 24 * this.dpr; x0 = clamp(Math.floor(x0 - pad), 0, this.W); y0 = clamp(Math.floor(y0 - pad), 0, this.H);
      x1 = clamp(Math.ceil(x1 + pad), 0, this.W); y1 = clamp(Math.ceil(y1 + pad), 0, this.H);
      if (x1 <= x0 || y1 <= y0) return;
      const leaf = !!it.leaf, g = leaf ? ctx : this.sx;
      if (!leaf) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(x0, y0, x1 - x0, y1 - y0); }
      if (face.t && face.m && this.imgs[face.t[0]]) {
        const img = this.imgs[face.t[0]], m = face.m, tw = img.width, th = img.height;
        const nx = leaf ? 10 : clamp(Math.ceil((r[2] - r[0]) / 3), 2, 6), ny = leaf ? 10 : clamp(Math.ceil((r[3] - r[1]) / 3), 2, 6);
        const pts = [];
        for (let j = 0; j <= ny; j++) {
          const y = lerp(r[1], r[3], j / ny), row = [];
          for (let i = 0; i <= nx; i++) {
            const x = lerp(r[0], r[2], i / nx), p = P(x, y);
            const u = m.u0 + (x - m.lx0) / ((m.lx1 - m.lx0) || 1) * (m.u1 - m.u0), vv = m.v0 + (y - m.ly0) / ((m.ly1 - m.ly0) || 1) * (m.v1 - m.v0);
            row.push(p ? [p[0], p[1], u * tw, (1 - vv) * th] : null);
          }
          pts.push(row);
        }
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const a = pts[j][i], bb = pts[j][i + 1], c = pts[j + 1][i + 1], d = pts[j + 1][i];
          if (!a || !bb || !c || !d) continue;
          tri(g, img, a, bb, c); tri(g, img, a, c, d);
        }
      } else if (face.c || it.polys) {
        const col = face.c || [240, 231, 211];
        g.fillStyle = 'rgb(' + col[0] + ',' + col[1] + ',' + col[2] + ')'; g.strokeStyle = 'rgba(40,25,15,0.55)'; g.lineWidth = Math.max(1, this.dpr);
        (it.polys || [[r[0], r[1], r[2], r[1], r[2], r[3], r[0], r[3]]]).forEach((poly) => {
          g.beginPath(); let ok = true;
          for (let i = 0; i < poly.length; i += 2) { const p = P(poly[i], poly[i + 1]); if (!p) { ok = false; break; } if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
          if (ok) { g.closePath(); g.fill(); g.stroke(); }
        });
      }
      if (leaf) { // leaves are opaque: shade by painting the page outline
        if (br < 0.995 || br > 1.005) {
          ctx.save(); ctx.fillStyle = br < 1 ? 'rgba(10,5,20,' + Math.min(0.5, 1 - br) + ')' : 'rgba(255,248,230,' + Math.min(0.25, (br - 1) * 0.6) + ')';
          ctx.beginPath(); corners.forEach((c, i) => (i ? ctx.lineTo(c[0], c[1]) : ctx.moveTo(c[0], c[1]))); ctx.closePath(); ctx.fill(); ctx.restore();
        }
        return;
      }
      this.sx.globalCompositeOperation = 'source-atop';
      this.sx.fillStyle = br < 1 ? 'rgba(10,5,20,' + Math.min(0.55, 1 - br) + ')' : 'rgba(255,248,230,' + Math.min(0.25, (br - 1) * 0.6) + ')';
      this.sx.fillRect(x0, y0, x1 - x0, y1 - y0); this.sx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.38)'; ctx.shadowBlur = 12 * this.dpr; ctx.shadowOffsetX = 5 * this.dpr; ctx.shadowOffsetY = 7 * this.dpr;
      if (it.tr) ctx.globalAlpha = 0.78;
      ctx.drawImage(this.scr, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
      ctx.restore();
    }

    // ---- hint overlay: ring + bouncing arrow + label pointing at what to tap -----------------------------
    overlay(cam) {
      if (!Settings.v.hints || this.busy() || this.ended) { PF.hint && PF.hint(null); return; }
      const ctx = this.ctx, t = this.now, d = this.dpr;
      let a = null, label = '';
      if (this.view === 0) { const p = this.coverAnchor(); if (p) { a = p; label = 'Tap the book to open it!'; } }
      else { const n = this.nextHot(); if (n) { const p = this.project(cam, n.h.anchor); if (p) { a = p; label = n.h.verb; } } }
      if (!a) { PF.hint && PF.hint(this.view > 0 && this.allDone() ? 'next' : null); return; }
      PF.hint && PF.hint(null);
      const pulse = 0.5 + 0.5 * Math.sin(t * 5), R = (40 + 8 * pulse) * d;
      ctx.save();
      ctx.lineWidth = 5 * d; ctx.strokeStyle = 'rgba(255,214,64,' + (0.65 + 0.35 * pulse) + ')'; ctx.shadowColor = 'rgba(255,200,0,0.9)'; ctx.shadowBlur = 18 * d;
      ctx.beginPath(); ctx.arc(a[0], a[1], R, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,230,120,0.18)'; ctx.fill();
      // arrow
      const bob = Math.abs(Math.sin(t * 4)) * 14 * d, ax = a[0] + (R + 12 * d + bob) * 0.7, ay = a[1] + (R + 12 * d + bob) * 0.7;
      ctx.shadowBlur = 8 * d; ctx.fillStyle = '#ff7a1a'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * d;
      const ang = Math.atan2(a[1] - ay, a[0] - ax), L = 46 * d, W = 22 * d;
      ctx.translate(ax, ay); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L * 0.55, -W); ctx.lineTo(L * 0.55, -W * 0.45); ctx.lineTo(L * 1.4, -W * 0.45); ctx.lineTo(L * 1.4, W * 0.45);
      ctx.lineTo(L * 0.55, W * 0.45); ctx.lineTo(L * 0.55, W); ctx.closePath(); ctx.stroke(); ctx.fill();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      // label
      ctx.font = '700 ' + Math.round(22 * d) + 'px system-ui, sans-serif'; const tw = ctx.measureText(label).width + 30 * d;
      let lx = clamp(a[0] - tw / 2, 10 * d, this.W - tw - 10 * d), ly = a[1] - R - 54 * d; if (ly < 10 * d) ly = a[1] + R + 90 * d;
      ctx.shadowBlur = 10 * d; ctx.fillStyle = '#fff8e0'; ctx.strokeStyle = '#ff7a1a'; ctx.lineWidth = 3 * d;
      roundRect(ctx, lx, ly, tw, 40 * d, 20 * d); ctx.fill(); ctx.stroke();
      ctx.shadowBlur = 0; ctx.fillStyle = '#4a2a10'; ctx.textBaseline = 'middle'; ctx.fillText(label, lx + 15 * d, ly + 21 * d);
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------------------------------------ drawing helpers
  function tri(g, img, a, b, c) {
    const d = (b[2] - a[2]) * (c[3] - a[3]) - (c[2] - a[2]) * (b[3] - a[3]);
    if (Math.abs(d) < 1e-9) return;
    const A = ((b[0] - a[0]) * (c[3] - a[3]) - (c[0] - a[0]) * (b[3] - a[3])) / d;
    const B = ((b[1] - a[1]) * (c[3] - a[3]) - (c[1] - a[1]) * (b[3] - a[3])) / d;
    const C = ((c[0] - a[0]) * (b[2] - a[2]) - (b[0] - a[0]) * (c[2] - a[2])) / d;
    const D = ((c[1] - a[1]) * (b[2] - a[2]) - (b[1] - a[1]) * (c[2] - a[2])) / d;
    const E = a[0] - A * a[2] - C * a[3], F = a[1] - B * a[2] - D * a[3];
    const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3, k = 0.6;
    const ex = (p) => p[0] + Math.sign(p[0] - cx) * k, ey = (p) => p[1] + Math.sign(p[1] - cy) * k;
    g.save(); g.beginPath(); g.moveTo(ex(a), ey(a)); g.lineTo(ex(b), ey(b)); g.lineTo(ex(c), ey(c)); g.closePath(); g.clip();
    g.setTransform(A, B, C, D, E, F); g.drawImage(img, 0, 0); g.restore();
  }
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  PF.Reader = Reader; PF.Draw = { clamp, lerp, ease };
  PF.Settings = Settings;
  PF.APP = APP;
  PF.loadImg = loadImg;
})();
