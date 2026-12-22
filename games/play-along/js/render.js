/* Frame renderer. A layout is a list of elements, each a rectangle in 1920x1080 space:
   header, chord, tones, beats, chart, nextSection, melodyLabel, scale, and instrument panels
   (fretboard / keyboard / drum kit) bound to a track or to the auto melody. */
(function (root) {
  'use strict';
  const VP = root.VP = root.VP || {};
  const TAU = Math.PI * 2, PRE = 3.0;
  VP.PRE = PRE;

  VP.defaultLayout = function () {
    return [
      { id: 'header', x: 60, y: 40, w: 1800, h: 140, on: true },
      { id: 'chord', x: 60, y: 180, w: 600, h: 270, on: true },
      { id: 'tones', x: 40, y: 468, w: 640, h: 48, on: true },
      { id: 'beats', x: 200, y: 541, w: 320, h: 50, on: true },
      { id: 'chart', x: 720, y: 200, w: 1110, h: 360, on: true },
      { id: 'nextSection', x: 720, y: 576, w: 1110, h: 40, on: true },
      { id: 'melodyLabel', x: 130, y: 604, w: 700, h: 40, on: true },
      { id: 'scale', x: 840, y: 604, w: 1010, h: 40, on: true },
      { id: 'panel:melody', x: 120, y: 646, w: 1740, h: 384, on: true, track: 'melody', view: 'fret', tones: true }
    ];
  };
  // every instrument on screen: chart band on top, panels stacked below in one or two columns
  VP.allInstrumentsLayout = function (song) {
    const L = [
      { id: 'header', x: 60, y: 24, w: 1800, h: 110, on: true },
      { id: 'chord', x: 60, y: 130, w: 420, h: 170, on: true },
      { id: 'tones', x: 40, y: 300, w: 460, h: 34, on: true },
      { id: 'beats', x: 160, y: 334, w: 220, h: 34, on: true },
      { id: 'chart', x: 520, y: 132, w: 1340, h: 200, on: true },
      { id: 'nextSection', x: 520, y: 336, w: 1340, h: 30, on: true },
      { id: 'melodyLabel', x: 130, y: 360, w: 700, h: 30, on: false },
      { id: 'scale', x: 860, y: 340, w: 990, h: 26, on: false }
    ];
    const tr = song.tracks.filter(t => t.notes.length && !t.hidden);
    const cols = tr.length > 4 ? 2 : 1, rows = Math.ceil(tr.length / cols);
    const top = 376, bottom = 1066, gap = 10, W0 = 60, W1 = 1860;
    const ph = (bottom - top - gap * (rows - 1)) / rows, pw = (W1 - W0 - gap * (cols - 1)) / cols;
    tr.forEach((t, i) => { const c = i % cols, r = Math.floor(i / cols); L.push({ id: 'panel:' + t.id, x: W0 + c * (pw + gap), y: top + r * (ph + gap), w: pw, h: ph, on: true, track: t.id, view: t.view, tones: false, title: true }); });
    return L;
  };

  // lessons: banner, compact chart, the big lesson fretboard, and every other instrument along the bottom
  VP.lessonLayout = function (song) {
    const L = [
      { id: 'header', x: 60, y: 26, w: 1800, h: 120, on: true },
      { id: 'chord', x: 60, y: 146, w: 430, h: 196, on: true },
      { id: 'beats', x: 150, y: 342, w: 250, h: 36, on: true },
      { id: 'tones', x: 40, y: 384, w: 470, h: 34, on: false },
      { id: 'lesson', x: 520, y: 146, w: 1340, h: 104, on: true },
      { id: 'chart', x: 520, y: 254, w: 1340, h: 146, on: true },
      { id: 'scale', x: 520, y: 404, w: 1340, h: 28, on: true },
      { id: 'panel:melody', x: 60, y: 436, w: 1800, h: 404, on: true, track: 'melody', view: 'fret', tones: false }
    ];
    const tr = song.tracks.filter(t => t.notes.length && !t.isLead && !t.hidden).slice(0, 4);
    const top = 852, bottom = 1066, gap = 12, W0 = 60, W1 = 1860, n = tr.length, pw = n ? (W1 - W0 - gap * (n - 1)) / n : 0;
    tr.forEach((t, i) => L.push({ id: 'panel:' + t.id, x: W0 + i * (pw + gap), y: top, w: pw, h: bottom - top, on: true, track: t.id, view: t.view, tones: false, title: true }));
    return L;
  };

  function timing(tempos, cap, scale) {
    const pts = []; let acc = 0; const eff = b => Math.min(b, cap || 1e9) * (scale || 1);
    tempos.forEach((t, i) => { pts.push({ tick: t.tick, sec: acc, spt: 60 / (eff(t.bpm) * VP.PPQ) }); if (i + 1 < tempos.length) acc += (tempos[i + 1].tick - t.tick) * pts[i].spt; });
    const find = (arr, v) => { let lo = 0, hi = arr.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (arr[m] <= v) lo = m; else hi = m - 1; } return lo; };
    const T = pts.map(p => p.tick), S = pts.map(p => p.sec);
    return { sec: tk => { const p = pts[find(T, tk)]; return p.sec + (tk - p.tick) * p.spt; }, tick: s => { const p = pts[find(S, s)]; return p.tick + (s - p.sec) / p.spt; }, bpm0: eff(tempos[0].bpm) };
  }

  class Renderer {
    constructor(song, o) {
      this.song = song; this.o = o; this.W = 1920; this.H = 1080;
      this.theme = VP.themeById(o.theme);
      this.tm = timing(song.tempos, o.cap, o.scale);
      this.off = o.offset || 0;
      const b0 = song.bars[0]; this.nb = beatsOf(b0); this.beatSec = 60 / this.tm.bpm0 * (b0.den === 8 && b0.num % 3 === 0 ? 1.5 : 4 / b0.den);
      this.countIn = o.countIn === false ? 0 : this.nb * this.beatSec;
      this.OFF = PRE + this.countIn;
      song.bars.forEach(b => { b.s0 = this.tm.sec(b.tick0) + this.off; b.s1 = this.tm.sec(b.tick1) + this.off; });
      const last = song.bars[song.bars.length - 1];
      this.songEnd = Math.max(last.s1, (o.audioDur || 0));
      this.CARD0 = this.OFF + this.songEnd + .6; this.duration = this.CARD0 + 4.5;
      this.segs = []; song.bars.forEach((b, i) => { const n = b.chords.length || 1, L = (b.s1 - b.s0) / n; (b.chords.length ? b.chords : ['']).forEach((c, j) => this.segs.push({ s0: b.s0 + j * L, s1: b.s0 + (j + 1) * L, chord: c, bar: i, half: j })); });
      let rs = 0; this.segs.forEach((g, k) => { if (k === 0 || g.chord !== this.segs[k - 1].chord) rs = g.s0; g.run = rs; });
      this.segStarts = this.segs.map(g => g.s0);
      this.mel = song.melody.map(n => ({ n, s0: this.tm.sec(n.tick) + this.off, s1: this.tm.sec(n.tick + n.dur) + this.off }));
      this.melS = this.mel.map(m => m.s0);
      this.cache = new Map(); this.bgCanvas = null; this.layout = o.layout || VP.defaultLayout();
    }
    setLayout(l) { this.layout = l; this.cache.clear(); }
    el(id) { return this.layout.find(e => e.id === id && e.on); }
    canvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
    bg() { if (!this.bgCanvas) { this.bgCanvas = this.canvas(this.W, this.H); this.theme.bg(this.bgCanvas.getContext('2d'), this.W, this.H, VP.rng(7)); } return this.bgCanvas; }
    text(ctx, s, x, y, font, color, o = {}) {
      const ts = this.o.textScale || 1; if (ts !== 1 && !o.fixed) font = font.replace(/(\d+(?:\.\d+)?)px/, (_, n) => Math.round(n * ts) + 'px');
      ctx.font = font; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic';
      if ('letterSpacing' in ctx) ctx.letterSpacing = (o.ls || 0) + 'px';
      if (o.maxw) { const w = ctx.measureText(s).width; if (w > o.maxw) { const k = o.maxw / w; ctx.font = font.replace(/(\d+)px/, (_, n) => Math.floor(n * k) + 'px'); } }
      if (this.theme.textStroke && !o.noStroke) { ctx.lineWidth = o.sw || 5; ctx.strokeStyle = this.theme.textStroke; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
      ctx.fillStyle = color; ctx.fillText(s, x, y);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
    chordImg(name, big) {
      const key = 'c:' + name + (big ? 'B' : ''); if (this.cache.has(key)) return this.cache.get(key);
      const S = big ? 260 : 200; const m = this.canvas(10, 10).getContext('2d'); m.font = this.theme.f.chord(S);
      const w = m.measureText(name).width + S * .7, h = S * 1.7; const c = this.canvas(w, h); const ctx = c.getContext('2d');
      this.theme.chord(ctx, name, w / 2, h * .66, S); this.cache.set(key, c); return c;
    }

    // ---------- static layer per bar ----------
    barLayer(bi, half) {
      const key = 'b:' + bi + ':' + half; if (this.cache.has(key)) return this.cache.get(key);
      for (const k of [...this.cache.keys()]) if (k.startsWith('b:')) this.cache.delete(k);
      const c = this.canvas(this.W, this.H), ctx = c.getContext('2d'), t = this.theme, s = this.song, b = s.bars[bi];
      let e;
      if ((e = this.el('header'))) {
        this.text(ctx, s.title, e.x + 40, e.y + e.h * .51, t.f.title(e.h * .357), t.c.fg, { maxw: e.w * .48 });
        const secn = b.sec ? b.sec.toUpperCase() : 'BARS ' + (b.secFirst + 1) + '–' + (b.secFirst + b.secLen);
        this.text(ctx, `${secn}   ·   BAR ${b.secIdx + 1} OF ${b.secLen}`, e.x + 40, e.y + e.h * .9, t.f.labelB(e.h * .22), t.c.fg2, { ls: 3, maxw: e.w * .55 });
        this.text(ctx, this.o.info || '', e.x + e.w - 40, e.y + e.h * .51, t.f.labelB(e.h * .22), t.c.fg2, { ls: 3, align: 'right', maxw: e.w * .45 });
      }
      const cur = b.chords[Math.min(half, b.chords.length - 1)] || '';
      if ((e = this.el('tones'))) this.text(ctx, 'CHORD TONES   ' + VP.chordTones(cur, s.key).join('  '), e.x + e.w / 2, e.y + e.h * .74, t.f.labelB(e.h * .62), t.c.fg, { ls: 3, align: 'center', maxw: e.w });
      if ((e = this.el('chart'))) this.drawChart(ctx, e, bi, half);
      const nx = s.bars[bi + 1];
      if ((e = this.el('nextSection')) && nx && nx.secStart && nx.sec) this.text(ctx, 'NEXT SECTION:  ' + nx.sec.toUpperCase(), e.x + e.w / 2, e.y + e.h * .7, t.f.labelB(e.h * .6), t.c.acc, { ls: 4, align: 'center', maxw: e.w });
      if ((e = this.el('scale'))) this.text(ctx, this.o.scaleText || s.scale, e.x + e.w, e.y + e.h * .76, t.f.labelB(e.h * .7), t.c.fg2, { ls: 2, align: 'right', maxw: e.w });
      if ((e = this.el('lesson')) && (b.cue || s.lesson)) {
        const cue = b.cue || 'PLAY ALONG', you = /YOUR/.test(cue), ph = e.h * .5, fs = ph * .5;
        ctx.font = t.f.labelB(fs); if ('letterSpacing' in ctx) ctx.letterSpacing = '3px'; const pw = ctx.measureText(cue).width + fs * 2.4; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
        VP.rr(ctx, e.x, e.y, pw, ph, ph / 2); ctx.fillStyle = you ? t.c.cur : t.c.box; ctx.fill(); ctx.strokeStyle = you ? t.c.curtext : t.c.acc; ctx.lineWidth = 3; ctx.stroke();
        this.text(ctx, cue, e.x + pw / 2, e.y + ph * .66, t.f.labelB(fs), you ? t.c.curtext : t.c.acc, { ls: 3, align: 'center', noStroke: true });
        if (b.note) this.text(ctx, b.note, e.x + pw + 24, e.y + ph * .68, t.f.labelB(ph * .46), t.c.fg, { maxw: e.w - pw - 30 });
        const lm = s.libMeta, sub = [s.lesson ? s.lesson.kind : '', lm && lm.level, lm && lm.style, lm && lm.code].filter(Boolean).join('   ·   ').toUpperCase();
        if (sub) this.text(ctx, sub, e.x + 4, e.y + e.h * .9, t.f.label(e.h * .17), t.c.fg2, { ls: 3, maxw: e.w });
      }
      this.cache.set(key, c); return c;
    }
    drawChart(ctx, e, bi, half) {
      const s = this.song, b = s.bars[bi], t = this.theme;
      const page = Math.floor(b.secIdx / 16), lo = b.secFirst + page * 16, hi = Math.min(b.secFirst + b.secLen, lo + 16);
      const n = hi - lo, rows = Math.ceil(n / 4), gap = 10 * e.h / 360;
      const ch = Math.min(Math.max(110 * e.h / 360, 72), (e.h - gap * (rows - 1)) / rows), cw = (e.w - 3 * 12) / 4;
      const y0 = e.y + (e.h - rows * ch - (rows - 1) * gap) / 2;
      this.cells = [];
      for (let i = 0; i < n; i++) {
        const k = lo + i, x = e.x + (i % 4) * (cw + 12), y = y0 + Math.floor(i / 4) * (ch + gap), bb = s.bars[k];
        const state = k === bi ? 'cur' : k < bi ? 'past' : 'fut';
        t.cell.call(t, ctx, x, y, cw, ch, state, bb.secIdx + 1);
        const tc = state === 'cur' ? t.c.curtext : (t.c.cellText || t.c.fg), nc = state === 'cur' ? t.c.curtext : t.c.dim;
        ctx.globalAlpha = state === 'cur' ? .65 : 1; this.text(ctx, String(bb.secIdx + 1), x + 12, y + ch * .24, t.f.label(Math.max(12, ch * .15)), nc, { noStroke: true }); ctx.globalAlpha = 1;
        const cy = y + ch / 2 + ch * .13;
        if (bb.chords.length <= 1) this.text(ctx, bb.chords[0] || '', x + cw / 2, cy, t.f.labelB(Math.min(54, ch * .44)), tc, { align: 'center', maxw: cw - 20 });
        else {
          bb.chords.slice(0, 2).forEach((cn, j) => { ctx.globalAlpha = (k === bi && half !== j) ? .45 : 1; this.text(ctx, cn, x + cw * (.27 + .46 * j), cy, t.f.labelB(Math.min(40, ch * .34)), tc, { align: 'center', maxw: cw * .44 }); ctx.globalAlpha = 1; });
          ctx.strokeStyle = nc; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + cw / 2 + 8, y + ch * .3); ctx.lineTo(x + cw / 2 - 8, y + ch * .75); ctx.stroke();
        }
        if (k === bi) this.curCell = [x, y, cw, ch];
      }
    }

    // ---------- frame ----------
    draw(ctx, T) {
      const t = this.theme, s = this.song;
      ctx.drawImage(this.bg(), 0, 0);
      if (T < PRE) this.card(ctx, 'title', T);
      else if (T < this.OFF) this.countInFrame(ctx, T);
      else if (T < this.CARD0) this.songFrame(ctx, T - this.OFF, T);
      else this.card(ctx, 'end', T - this.CARD0);
      this.overlay(ctx, T);
    }
    songFrame(ctx, st, T) {
      const s = this.song, t = this.theme;
      let si = 0, lo = 0, hi = this.segStarts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.segStarts[m] <= st) lo = m; else hi = m - 1; } si = lo;
      const g = this.segs[si], b = s.bars[g.bar];
      ctx.drawImage(this.barLayer(g.bar, g.half), 0, 0);
      const pastEnd = st > s.bars[s.bars.length - 1].s1;
      const beat = Math.min(this.nbOf(b) - 1e-3, Math.max(0, (st - b.s0) / (b.s1 - b.s0) * this.nbOf(b)));
      let e;
      if ((e = this.el('chord'))) this.drawChord(ctx, e, g.chord, Math.max(0, st - g.run), T);
      if ((e = this.el('beats')) && !pastEnd) this.beats(ctx, e, beat, this.nbOf(b));
      if (this.curCell && this.el('chart') && !pastEnd) { const [x, y, w, h] = this.curCell; ctx.fillStyle = t.c.curtext; ctx.globalAlpha = .85; ctx.fillRect(x + 12, y + h - 14 * h / 110, (w - 24) * beat / this.nbOf(b), Math.max(3, 5 * h / 110)); ctx.globalAlpha = 1; }
      for (const p of this.layout) if (p.on && p.id.startsWith('panel:')) this.panel(ctx, p, st, g);
      if ((e = this.el('melodyLabel'))) { if (b.cue && !this.el('lesson')) this.text(ctx, (b.cue + '  ·  ' + (b.note || '')).toUpperCase(), e.x, e.y + e.h * .72, t.f.labelB(e.h * .6), t.c.acc, { ls: 3, maxw: e.w + 300 }); else { const m = this.melodyAt(st); if (m) this.text(ctx, 'MELODY  ·  ' + m.toUpperCase(), e.x, e.y + e.h * .72, t.f.labelB(e.h * .6), t.c.fg2, { ls: 4, maxw: e.w }); } }
      const fade = Math.min(1, Math.max(0, (T - (this.CARD0 - .8)) / .8)); if (fade > 0) { ctx.globalAlpha = fade; ctx.drawImage(this.bg(), 0, 0); ctx.globalAlpha = 1; }
    }
    nbOf(b) { return beatsOf(b); }
    drawChord(ctx, e, name, u, T) {
      if (!name) return;
      const img = this.chordImg(name), t = this.theme;
      const k = Math.min(e.w * .96 / img.width, e.h * .64 / (img.height / 1.7)); let [sc, a, dx, dy, clip] = entry(t.entry, u);
      ctx.save();
      const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
      if (clip != null) { ctx.beginPath(); ctx.rect(cx - img.width * k / 2 - 20, 0, (img.width * k + 40) * clip, this.H); ctx.clip(); }
      ctx.globalAlpha = a; ctx.translate(cx + dx, cy + dy); ctx.scale(sc * k, sc * k);
      ctx.drawImage(img, -img.width / 2, -img.height * .45); ctx.restore();
    }
    beats(ctx, e, beat, n) {
      const t = this.theme, r = Math.min(e.h * .27, e.w / (n * 2.9)), sp = Math.min(74 * e.h / 50, e.w / n);
      for (let i = 0; i < n; i++) {
        const x = e.x + e.w / 2 + (i - (n - 1) / 2) * sp, y = e.y + e.h / 2, on = Math.floor(beat) === i;
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
        if (on) { ctx.globalAlpha = 1 - .45 * (beat - i); ctx.fillStyle = t.c.acc; ctx.fill(); ctx.globalAlpha = 1; }
        else { ctx.strokeStyle = t.c.dim; ctx.lineWidth = 2.5; ctx.stroke(); }
      }
    }
    melodyAt(st) {
      let lo = 0, hi = this.melS.length - 1; if (hi < 0) return null; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.melS[m] <= st) lo = m; else hi = m - 1; }
      return this.mel[lo] ? this.mel[lo].n.track : null;
    }

    // ---------- instrument panels ----------
    panel(ctx, p, st, g) {
      const s = this.song;
      if (p.track === 'melody') return this.fret(ctx, p, st, g, s.melodyTuning, p.frets || Math.max(12, Math.min(24, s.melodyMaxFret + 1)), this.melodyNotes(st), null);
      const tr = s.tracks.find(t => t.id === p.track); if (!tr) return;
      const view = p.view || tr.view;
      const t0 = this.tm.tick(st - this.off - 1.2), t1 = this.tm.tick(st - this.off + .7);
      const notes = tr.notesInRange(t0, t1).map(n => ({ n, s0: this.tm.sec(n.tick) + this.off, s1: this.tm.sec(n.tick + n.dur) + this.off }));
      if (view === 'drums') return this.drums(ctx, p, st, notes, tr);
      if (view === 'piano') return this.piano(ctx, p, st, notes, tr);
      return this.fret(ctx, p, st, g, tr.tuning.length ? tr.tuning : [64, 59, 55, 50, 45, 40], p.frets || Math.max(12, Math.min(24, (tr.maxFret || 12) + 1)), notes, tr);
    }
    voicingFor(name) {
      const k = 'v:' + name; if (this.cache.has(k)) return this.cache.get(k);
      let v = null; const c = VP.parseChord(name);
      const src = (this.song.chordShapes && this.song.chordShapes[name]) || (VP.LIB && c ? (VP.LIB.bestVoicing(name, 3) || {}).notes : null);
      if (src && c) { const DG = { 0: 'R', 1: '♭9', 2: '9', 3: '♭3', 4: '3', 5: '4', 6: '♭5', 7: '5', 8: '♯5', 9: '6', 10: '♭7', 11: '7' }; v = src.map(n => { const d = ((n.pitch - c.root) % 12 + 12) % 12; return { s: n.s, f: n.f, label: DG[d], root: d === 0 }; }); }
      this.cache.set(k, v); return v;
    }
    melodyNotes(st) {
      let lo = 0, hi = this.melS.length; while (lo < hi) { const m = (lo + hi) >> 1; if (this.melS[m] < st - 2) lo = m + 1; else hi = m; }
      const out = []; for (let i = lo; i < this.mel.length && this.mel[i].s0 < st + .9; i++) out.push(this.mel[i]); return out;
    }
    panelTitle(ctx, p, name) { const t = this.theme; this.text(ctx, name.toUpperCase(), p.x + 14, p.y + 23, t.f.labelB(22), t.c.fg, { ls: 2, maxw: p.w * .7 }); }
    fret(ctx, p, st, g, tuning, NF, notes, tr) {
      const t = this.theme, ns = tuning.length, L = !!p.lefty, key = `f:${p.id}:${p.x}:${p.y}:${p.w}:${p.h}:${ns}:${NF}:${tuning.join()}:${L}:${p.title}`;
      const top0 = p.y + (p.title ? 34 : 14), numsH = Math.min(46, p.h * .12), bot0 = p.y + p.h - numsH;
      const X0 = p.x + 44, X1 = p.x + p.w - 10;
      const fx0 = f => { const real = (1 - Math.pow(2, -f / 12)) / (1 - Math.pow(2, -NF / 12)), lin = f / NF; return X0 + 60 + (X1 - X0 - 60) * (.55 * real + .45 * lin); };
      const fx = f => L ? X0 + X1 - fx0(f) + 30 : fx0(f);
      const nx = f => f <= 0 ? fx(0) - (L ? -16 : 16) : (fx(f - 1) + fx(f)) / 2;
      const sy = sIdx => top0 + 20 + (sIdx - 1) * (bot0 - top0 - 40) / Math.max(1, ns - 1);
      if (!this.cache.has(key)) {
        const c = this.canvas(this.W, this.H), x = c.getContext('2d');
        VP.rr(x, p.x, top0, p.w, bot0 - top0, 14); x.fillStyle = t.c.box.startsWith('rgba(0,0,0,0') ? 'rgba(0,0,0,.25)' : t.c.box; x.globalAlpha = .94; x.fill(); x.globalAlpha = 1; x.strokeStyle = t.c.line; x.lineWidth = 3; x.stroke();
        const top = sy(1) - 18, bot = sy(ns) + 18, mid = (top + bot) / 2;
        [3, 5, 7, 9, 15, 17, 19, 21].forEach(f => { if (f <= NF) { x.beginPath(); x.arc(nx(f), mid, 9, 0, TAU); x.globalAlpha = .45; x.fillStyle = t.c.dim; x.fill(); x.globalAlpha = 1; } });
        if (NF >= 12) [-46, 46].forEach(o => { x.beginPath(); x.arc(nx(12), mid + o * (bot - top) / 250, 9, 0, TAU); x.globalAlpha = .45; x.fillStyle = t.c.dim; x.fill(); x.globalAlpha = 1; });
        x.fillStyle = t.c.fg; x.globalAlpha = .9; x.fillRect(fx(0) - 5, top, 10, bot - top); x.globalAlpha = 1;
        for (let f = 1; f <= NF; f++) { x.globalAlpha = .55; x.fillStyle = t.c.line === 'rgba(0,0,0,0)' ? t.c.dim : t.c.line; x.fillRect(fx(f) - 1.5, top, 3, bot - top); x.globalAlpha = 1; this.text(x, String(f), nx(f), bot0 + numsH * .66, t.f.labelB(Math.min(26, numsH * .55)), t.c.fg2, { align: 'center', noStroke: true }); }
        for (let si = 1; si <= ns; si++) { x.globalAlpha = .75; x.fillStyle = t.c.fg2; const th = 1.4 + si * 2.2 / ns; const a0 = L ? X0 + 40 : fx(0), a1 = L ? fx(0) : X1; x.fillRect(a0, sy(si) - th / 2, a1 - a0, th); x.globalAlpha = 1; const ls = Math.max(10, Math.min(24, (sy(2) - sy(1)) * .85)); this.text(x, VP.noteName(tuning[si - 1], null).replace('#', '♯'), L ? p.x + p.w - 20 : p.x + 20, sy(si) + ls * .36, t.f.labelB(ls), t.c.fg2, { align: 'center', noStroke: true, fixed: true }); }
        this.cache.set(key, c);
      }
      ctx.drawImage(this.cache.get(key), 0, 0);
      if (p.title && tr) this.panelTitle(ctx, p, tr.name);
      const theme = t, dot = (x, y, r, fill, stroke, lw) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 3; ctx.stroke(); } };
      const R = Math.min(21, (bot0 - top0 - 40) / Math.max(1, ns - 1) * .48);
      const bar = this.song.bars[g.bar], std = ns === 6 && tuning.join() === '64,59,55,50,45,40';
      const mark = (list, strong) => {
        for (const m of list) {
          if (m.s < 1 || m.s > ns || m.f < 0 || m.f > NF) continue;
          const x = nx(m.f), y = sy(m.s), rr = R * (strong ? .86 : .82);
          ctx.globalAlpha = strong ? .95 : .8; dot(x, y, rr, m.root ? t.c.acc : t.c.box, m.root ? t.c.acc : t.c.fg2, 2.5);
          ctx.globalAlpha = 1; if (m.label) this.text(ctx, m.label, x, y + rr * .38, t.f.labelB(rr * (m.label.length > 2 ? .7 : m.label.length > 1 ? .88 : 1.05)), m.root ? t.c.curtext : t.c.fg, { align: 'center', noStroke: true, fixed: true });
        }
        ctx.globalAlpha = 1;
      };
      if (!tr && bar && bar.shape && std && !p.noShape) mark(bar.shape, true);
      else if (p.tones && g.chord) {
        const v = std ? this.voicingFor(g.chord) : null;
        if (v) mark(v, false);
        else { const c = VP.parseChord(g.chord); if (c) { const pcs = new Set(c.iv.map(i => (c.root + i) % 12));
          for (let si = 1; si <= ns; si++) for (let f = 0; f <= NF; f++) { const pc = (tuning[si - 1] + f) % 12; if (pcs.has(pc)) { ctx.globalAlpha = pc === c.root ? .45 : .28; dot(nx(f), sy(si), pc === c.root ? 9 : 7, t.c.acc); } } ctx.globalAlpha = 1; } }
      }
      const dense = notes.length > 40;
      for (const m of notes) {
        const n = m.n; if (n.string < 1 || n.string > ns) continue;
        let x = nx(n.fret), y = sy(n.string); const fxs = n.fx || {};
        if (m.s0 > st) { if (p.noRings) continue; const u = 1 - (m.s0 - st) / .9; if (u < 0) continue; ctx.globalAlpha = 1; dot(x, y, R * .76 + 22 * (1 - u), null, hexA(t.c.acc, .2 + .6 * u), 3); continue; }
        if (st >= m.s1) { if (p.noTrail) continue; const a = 1 - (st - m.s1) / (dense ? .5 : 1.2); if (a <= 0) continue; ctx.globalAlpha = .45 * a; dot(x, y, R * .62, t.c.acc); ctx.globalAlpha = 1; continue; }
        const fr = (st - m.s0) / Math.max(.01, m.s1 - m.s0);
        if (fxs.slideTo != null && (fxs.slide === 1 || fxs.slide === 2) && fr > .4) x = nx(n.fret + (fxs.slideTo - n.fret) * Math.min(1, (fr - .4) / .6));
        else if (fxs.slide >= 3 && fr > .7) { x = nx(Math.max(0, n.fret + (fxs.slide === 3 || fxs.slide === 6 ? 1 : -1) * 3 * (fr - .7) / .3)); ctx.globalAlpha = 1 - (fr - .7) / .3 * .7; }
        let semi = 0; const bp = fxs.bend || fxs.whammy;
        if (bp && bp.length) { semi = bp[0][1]; for (let i = 0; i + 1 < bp.length; i++) if (fr >= bp[i][0] && fr <= bp[i + 1][0]) semi = bp[i][1] + (bp[i + 1][1] - bp[i][1]) * (fr - bp[i][0]) / Math.max(1e-6, bp[i + 1][0] - bp[i][0]); if (fr > bp[bp.length - 1][0]) semi = bp[bp.length - 1][1]; }
        if (fxs.vib) x += Math.sin(st * 38) * 3;
        const yy = y - (fxs.bend ? semi * (bot0 - top0) / Math.max(1, ns - 1) * .42 : 0);
        const r = fxs.ghost ? R * .8 : R;
        dot(x, yy, r * 1.6, hexA(t.c.acc, .12)); dot(x, yy, r * 1.25, hexA(t.c.acc, .25));
        if (fxs.harm) { ctx.beginPath(); ctx.moveTo(x, yy - r * 1.2); ctx.lineTo(x + r * 1.2, yy); ctx.lineTo(x, yy + r * 1.2); ctx.lineTo(x - r * 1.2, yy); ctx.closePath(); ctx.fillStyle = t.c.cur; ctx.fill(); ctx.strokeStyle = t.c.curtext; ctx.lineWidth = 2.5; ctx.stroke(); }
        else dot(x, yy, r, t.c.cur, t.c.curtext, 2.5);
        if (fxs.tap) dot(x, yy, r * 1.45, null, t.c.acc, 3);
        const DGL = ['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7'];
        const label = fxs.dead ? '×' : p.labels === 'none' ? '' : p.labels === 'degree' ? DGL[((n.pitch + Math.round(semi) - this.song.key.tonic) % 12 + 12) % 12] : VP.noteName(n.pitch + Math.round(semi), this.song.key);
        this.text(ctx, label, x, yy + r * .36, t.f.labelB(r * (label.length > 1 ? .86 : 1.05)), t.c.curtext, { align: 'center', noStroke: true, fixed: true });
        const tag = [fxs.tap ? 'T' : '', fxs.hp ? 'h/p' : '', fxs.pm ? 'PM' : '', fxs.harm ? 'harm' : ''].filter(Boolean).join(' ');
        if (tag) this.text(ctx, tag, x + r * 1.2, yy - r * 1.05, t.f.labelB(Math.max(12, r * .62)), t.c.acc, { noStroke: true });
        if (fxs.bend && Math.abs(semi) > .1) this.text(ctx, (semi > 0 ? '↑' : '↓') + fmtBend(Math.abs(semi)), x, yy - r * 1.6, t.f.labelB(Math.max(13, r * .72)), t.c.acc, { align: 'center', noStroke: true });
        ctx.globalAlpha = 1;
      }
    }
    piano(ctx, p, st, notes, tr) {
      const t = this.theme; let [lo, hi] = tr.range || [48, 84]; lo = Math.min(lo, 48) - (Math.min(lo, 48) % 12); hi = Math.max(hi, lo + 24); hi = hi + (11 - hi % 12);
      const isB = k => [1, 3, 6, 8, 10].includes(k % 12), whites = []; for (let k = lo; k <= hi; k++) if (!isB(k)) whites.push(k);
      const top = p.y + (p.title ? 30 : 8), bot = p.y + p.h - 6, X0 = p.x + 10, ww = (p.w - 20) / whites.length;
      const lit = new Map(); for (const m of notes) { if (m.s0 <= st && st < m.s1) lit.set(m.n.pitch, 1); else if (st >= m.s1 && st - m.s1 < .4 && !lit.has(m.n.pitch)) lit.set(m.n.pitch, .4 * (1 - (st - m.s1) / .4)); }
      VP.rr(ctx, p.x, p.y, p.w, p.h, 12); ctx.fillStyle = t.c.box; ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1;
      if (p.title) this.panelTitle(ctx, p, tr.name);
      whites.forEach((k, i) => { const x = X0 + i * ww; ctx.fillStyle = '#f4efe4'; ctx.fillRect(x + 1, top, ww - 2, bot - top); const a = lit.get(k); if (a) { ctx.globalAlpha = a; ctx.fillStyle = t.c.cur; ctx.fillRect(x + 1, top, ww - 2, bot - top); ctx.globalAlpha = 1; } if (k % 12 === 0) this.text(ctx, 'C' + (k / 12 - 1), x + ww / 2, bot - 8, t.f.label(Math.min(14, ww * .5)), '#7a7468', { align: 'center', noStroke: true }); });
      for (let k = lo; k <= hi; k++) if (isB(k)) { const wi = whites.findIndex(w => w > k); const x = X0 + wi * ww - ww * .32; ctx.fillStyle = '#16130f'; ctx.fillRect(x, top, ww * .64, (bot - top) * .62); const a = lit.get(k); if (a) { ctx.globalAlpha = a; ctx.fillStyle = t.c.cur; ctx.fillRect(x, top, ww * .64, (bot - top) * .62); ctx.globalAlpha = 1; } }
    }
    drums(ctx, p, st, notes, tr) {
      const t = this.theme;
      const PADS = [['Kick', [35, 36]], ['Snare', [37, 38, 39, 40]], ['Hi-hat', [42, 44]], ['Open hat', [46]], ['Tom 1', [48, 50]], ['Tom 2', [45, 47]], ['Floor tom', [41, 43]], ['Crash', [49, 57, 52, 55]], ['Ride', [51, 53, 59]], ['Perc', []]];
      const flash = new Array(PADS.length).fill(0);
      for (const m of notes) { if (m.s0 > st) continue; const a = Math.exp(-(st - m.s0) * 7); if (a < .02) continue; let i = PADS.findIndex(pd => pd[1].includes(m.n.pitch)); if (i < 0) i = PADS.length - 1; flash[i] = Math.max(flash[i], a * (.5 + .5 * Math.min(1, (m.n.vel ?? .8)))); }
      VP.rr(ctx, p.x, p.y, p.w, p.h, 12); ctx.fillStyle = t.c.box; ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1;
      if (p.title) this.panelTitle(ctx, p, tr.name);
      const n = PADS.length, top = p.y + (p.title ? 30 : 8), cw = p.w / n, r = Math.min(cw * .38, (p.h - (top - p.y)) * .36);
      PADS.forEach(([name], i) => {
        const x = p.x + cw * (i + .5), y = top + (p.y + p.h - top) * .45;
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = t.c.dim; ctx.lineWidth = 3; ctx.stroke();
        if (flash[i] > 0) { ctx.globalAlpha = flash[i]; ctx.beginPath(); ctx.arc(x, y, r * (1 + .12 * flash[i]), 0, TAU); ctx.fillStyle = t.c.cur; ctx.fill(); ctx.globalAlpha = 1; }
        this.text(ctx, name.toUpperCase(), x, y + r + Math.min(26, r * .6), t.f.labelB(Math.min(16, cw * .13)), t.c.fg2, { align: 'center', noStroke: true, maxw: cw - 6 });
      });
    }

    // ---------- cards and overlays ----------
    card(ctx, kind, u) {
      const t = this.theme, s = this.song;
      const a = Math.max(0, Math.min(1, u / .45) * (kind === 'title' ? 1 - Math.max(0, (u - (PRE - .35)) / .35) : 1));
      ctx.save(); ctx.globalAlpha = a; const k = 1 + .015 * u; ctx.translate(this.W / 2, this.H / 2); ctx.scale(k, k); ctx.translate(-this.W / 2, -this.H / 2);
      if (t.plate) { ctx.fillStyle = t.c.bg; ctx.fillRect(0, 0, this.W, this.H); }
      if (kind === 'title') {
        const img = this.chordImg(s.title, true), sc = Math.min(1.1, 1640 / img.width);
        ctx.drawImage(img, this.W / 2 - img.width * sc / 2, 470 - img.height * sc * .62, img.width * sc, img.height * sc);
        this.text(ctx, this.o.info || '', this.W / 2, 620, t.f.labelB(32), t.c.fg2, { ls: 6, align: 'center', maxw: 1600 });
        this.text(ctx, 'PLAY-ALONG', this.W / 2, 680, t.f.label(24), t.c.dim, { ls: 6, align: 'center' });
      } else {
        const img = this.chordImg('Thanks for playing', true), sc = Math.min(1, 1600 / img.width);
        ctx.drawImage(img, this.W / 2 - img.width * sc / 2, 400 - img.height * sc * .62, img.width * sc, img.height * sc);
        (this.o.credits || []).forEach((l, i) => this.text(ctx, l, this.W / 2, 560 + i * 46, t.f.label(25), t.c.fg2, { align: 'center', maxw: 1700 }));
      }
      ctx.restore();
    }
    countInFrame(ctx, T) {
      const t = this.theme, k = (T - PRE) / this.beatSec, num = this.nb - Math.floor(k), fr = k - Math.floor(k);
      this.text(ctx, 'COUNT-IN', this.W / 2, 250, t.f.labelB(34), t.c.fg2, { ls: 10, align: 'center' });
      const img = this.chordImg(String(num)); const [sc, a] = entry('pop', fr * this.beatSec);
      ctx.save(); ctx.globalAlpha = a * (1 - .5 * Math.max(0, fr - .7) / .3); ctx.translate(this.W / 2, 560); ctx.scale(sc * 1.3, sc * 1.3); ctx.drawImage(img, -img.width / 2, -img.height * .45); ctx.restore();
    }
    overlay(ctx, T) {
      const o = this.theme.overlay; if (!o) return;
      if (o === 'vignette' || o === 'film') { if (!this.vig) { this.vig = this.canvas(this.W, this.H); const x = this.vig.getContext('2d'), g = x.createRadialGradient(this.W / 2, this.H / 2, this.H * .45, this.W / 2, this.H / 2, this.H * 1.05); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); x.fillStyle = g; x.fillRect(0, 0, this.W, this.H); } ctx.drawImage(this.vig, 0, 0); }
      if (o === 'grain') { if (!this.grain) { this.grain = this.canvas(512, 512); const x = this.grain.getContext('2d'), d = x.createImageData(512, 512), r = VP.rng(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 18; } x.putImageData(d, 0, 0); }
        const f = Math.floor(T * 24), r = VP.rng(f + 1), ox = -r() * 512, oy = -r() * 512; for (let y = oy; y < this.H; y += 512) for (let x = ox; x < this.W; x += 512) ctx.drawImage(this.grain, x, y); }
      if (o === 'scan') { if (!this.scan) { this.scan = this.canvas(this.W, this.H); const x = this.scan.getContext('2d'); x.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < this.H; y += 3) x.fillRect(0, y, this.W, 1); } ctx.drawImage(this.scan, 0, 0); }
      if (o === 'film') {
        const f = Math.floor(T * 24), r = VP.rng(f * 7919 + 3), v = .035 * (r() * 2 - 1) + .02 * Math.sin(T * TAU * 3);
        ctx.fillStyle = v > 0 ? `rgba(255,248,230,${v})` : `rgba(0,0,0,${-v})`; ctx.fillRect(0, 0, this.W, this.H);
        for (let i = 0; i < 3; i++) { const sr = VP.rng(Math.floor(f / 9) * 31 + i); if (sr() < .25) { ctx.strokeStyle = `rgba(240,234,218,${.06 + sr() * .1})`; ctx.lineWidth = 1.3; const x = sr() * this.W; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 3, this.H); ctx.stroke(); } }
        for (let i = 0; i < 4; i++) if (r() < .5) { ctx.fillStyle = r() < .6 ? 'rgba(0,0,0,.5)' : 'rgba(240,234,218,.5)'; ctx.beginPath(); ctx.arc(r() * this.W, r() * this.H, 1 + r() * 3, 0, TAU); ctx.fill(); }
      }
    }
  }
  function beatsOf(b) { return b.den === 8 && b.num % 3 === 0 && b.num > 3 ? b.num / 3 : b.num; }
  function fmtBend(s) { const q = Math.round(s * 2) / 2; return q === .5 ? '½' : q === 1 ? 'full' : q === 1.5 ? '1½' : q === 2 ? '2' : String(q); }
  function hexA(c, a) { if (c.startsWith('#')) { const n = parseInt(c.slice(1, 7), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; } const m = /rgba?\(([^)]+)\)/.exec(c); if (m) { const p = m[1].split(',').slice(0, 3).join(','); return `rgba(${p},${a})`; } return c; }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); }
  function back(x) { x = Math.max(0, Math.min(1, x)); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function entry(k, u) {
    if (k === 'slam') { if (u < .16) return [1.35 - .35 * Math.pow(u / .16, 2.3), Math.min(1, .3 + u / .1), 0, 0, null]; const v = u - .16; return [1 + .03 * Math.exp(-v * 12) * Math.cos(v * 45), 1, 0, 12 * Math.exp(-v * 14) * Math.sin(v * 40), null]; }
    if (k === 'pop') return [.6 + .4 * back(u / .28), Math.min(1, u / .08), 0, 0, null];
    if (k === 'fade') return [1, ease(u / .3), 0, 0, null];
    if (k === 'rise') return [1, ease(u / .22), 0, 26 * (1 - ease(u / .3)), null];
    if (k === 'wipe') return [1, 1, 0, 0, ease(u / .35)];
    if (k === 'flicker') { const seq = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1], i = Math.floor(u * 24); return [1, i >= seq.length || seq[i] ? 1 : .12, 0, 0, null]; }
    if (k === 'print') { const s = Math.floor(u * 12) / 12, o = 18 * (1 - ease(s / .3)); return [1, Math.min(1, u / .05), o, -o, null]; }
    if (k === 'drop') { const s = Math.floor(u * 12) / 12; if (s < .25) return [1, 1, 0, -90 * Math.pow(1 - s / .25, 2), null]; const v = s - .25; return [1, 1, 0, -10 * Math.exp(-v * 10) * Math.abs(Math.sin(v * 18)), null]; }
    return [1, 1, 0, 0, null];
  }
  VP.Renderer = Renderer;
})(typeof window !== 'undefined' ? window : globalThis);
