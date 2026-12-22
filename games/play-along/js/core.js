/* Play-along studio: core model.
   Imports Guitar Pro (gp3/gp4/gp5/gpx/gp via alphaTab) and MIDI (via @tonejs/midi) into one Song model:
   playback-order bars (repeats expanded), tempo map, every track with tuning and per-note string/fret/techniques,
   sections, chords (sheet > tab chord names > detection), key, auto melody, and guitar fingering for MIDI-only notes.
   Runs in the browser and in Node (globals alphaTab and Midi must be set). */
(function (root) {
  'use strict';
  const VP = root.VP = root.VP || {};
  const PPQ = 960;
  const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const QUAL = {
    '': [0, 4, 7], 'm': [0, 3, 7], '5': [0, 7], '7': [0, 4, 7, 10], 'm7': [0, 3, 7, 10], 'maj7': [0, 4, 7, 11], 'M7': [0, 4, 7, 11],
    '6': [0, 4, 7, 9], 'm6': [0, 3, 7, 9], '9': [0, 4, 7, 10, 14], 'm9': [0, 3, 7, 10, 14], 'maj9': [0, 4, 7, 11, 14], 'add9': [0, 4, 7, 14],
    '11': [0, 4, 7, 10, 14, 17], 'm11': [0, 3, 7, 10, 14, 17], '13': [0, 4, 7, 10, 14, 21], '7b9': [0, 4, 7, 10, 13], '7#9': [0, 4, 7, 10, 15],
    'sus4': [0, 5, 7], 'sus2': [0, 2, 7], 'sus': [0, 5, 7], '7sus4': [0, 5, 7, 10], '7sus': [0, 5, 7, 10], '13sus': [0, 5, 7, 10, 14, 21],
    'dim': [0, 3, 6], 'dim7': [0, 3, 6, 9], 'm7b5': [0, 3, 6, 10], 'aug': [0, 4, 8], '+': [0, 4, 8], 'mmaj7': [0, 3, 7, 11]
  };
  VP.PPQ = PPQ; VP.SHARP = SHARP; VP.FLAT = FLAT;

  // ---------- chords and keys ----------
  function parseChord(name) {
    const m = /^([A-G])([b#♭♯]?)([^/]*)(?:\/([A-G][b#]?))?$/.exec(String(name).trim());
    if (!m) return null;
    const root = (PC[m[1]] + ({ '': 0, b: -1, '♭': -1, '#': 1, '♯': 1 })[m[2]] + 12) % 12;
    let q = m[3].replace(/^min/, 'm').replace(/^maj(?=$)/, '').replace(/^Maj/, 'maj');
    let iv = QUAL[q];
    if (!iv) iv = q.startsWith('m') && !q.startsWith('maj') ? (/7/.test(q) ? QUAL.m7 : QUAL.m) : (/maj7|M7/.test(q) ? QUAL.maj7 : /7|9|11|13/.test(q) ? QUAL['7'] : /5/.test(q) ? QUAL['5'] : QUAL['']);
    const bass = m[4] ? (PC[m[4][0]] + (m[4][1] === 'b' ? -1 : m[4][1] === '#' ? 1 : 0) + 12) % 12 : root;
    return { root, iv, q, bass, flatName: m[2] === 'b' || m[2] === '♭' };
  }
  VP.parseChord = parseChord;

  function chordTones(name, key) {
    const c = parseChord(name); if (!c) return [];
    const flats = c.flatName || (key ? key.flats : false);
    const out = [];
    for (const i of c.iv.slice(0, 5)) {
      const pc = (c.root + i) % 12; let nm = (flats ? FLAT : SHARP)[pc];
      if (key && pc === (key.tonic + 11) % 12 && key.minor) nm = SHARP[pc];   // raised 7th stays sharp
      if (!out.includes(nm)) out.push(nm);
    }
    return out;
  }
  VP.chordTones = chordTones;

  const KMAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
  const KMIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  function corr(a, b) { const ma = a.reduce((s, x) => s + x, 0) / 12, mb = b.reduce((s, x) => s + x, 0) / 12; let n = 0, da = 0, db = 0; for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return n / Math.sqrt(da * db + 1e-9); }
  function estimateKey(hist) {
    let best = { s: -2 };
    for (let t = 0; t < 12; t++) for (const minor of [false, true]) {
      const prof = (minor ? KMIN : KMAJ).map((_, i) => (minor ? KMIN : KMAJ)[(i - t + 12) % 12]);
      const s = corr(hist, prof); if (s > best.s) best = { s, tonic: t, minor };
    }
    return keyInfo(best.tonic || 0, !!best.minor);
  }
  function keyInfo(tonic, minor) {
    const majTonic = minor ? (tonic + 3) % 12 : tonic;
    const flats = [5, 10, 3, 8, 1, 6].includes(majTonic);
    const names = flats ? FLAT : SHARP;
    return { tonic, minor, flats, name: names[tonic] + (minor ? ' minor' : ' major') };
  }
  VP.keyInfo = keyInfo;
  function noteName(p, key) { const pc = ((p % 12) + 12) % 12; if (key && key.minor && pc === (key.tonic + 11) % 12) return SHARP[pc]; return (key && key.flats ? FLAT : SHARP)[pc]; }
  VP.noteName = noteName;
  function scaleText(key) {
    const n = key.flats ? FLAT : SHARP, T = n[key.tonic];
    if (key.minor) return `${T} MINOR PENTATONIC  ·  ${T} NATURAL MINOR  ·  ${T} HARMONIC MINOR (RAISED 7TH ${SHARP[(key.tonic + 11) % 12]})`;
    return `${T} MAJOR PENTATONIC  ·  ${T} MAJOR  ·  ${n[(key.tonic + 9) % 12]} MINOR PENTATONIC`;
  }
  VP.scaleText = scaleText;

  // ---------- tempo ----------
  function makeTiming(tempos, cap, scale) {           // tempos: [{tick,bpm}] sorted; returns sec(tick)
    const pts = []; let acc = 0;
    const eff = b => Math.min(b, cap || 1e9) * (scale || 1);
    for (let i = 0; i < tempos.length; i++) {
      pts.push({ tick: tempos[i].tick, sec: acc, spt: 60 / (eff(tempos[i].bpm) * PPQ) });
      if (i + 1 < tempos.length) acc += (tempos[i + 1].tick - tempos[i].tick) * pts[i].spt;
    }
    const ticks = pts.map(p => p.tick);
    return function sec(tick) {
      let lo = 0, hi = pts.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (ticks[mid] <= tick) lo = mid; else hi = mid - 1; }
      const p = pts[lo]; return p.sec + (tick - p.tick) * p.spt;
    };
  }
  VP.makeTiming = makeTiming;

  // ---------- instrument views ----------
  function viewFor(tr) {
    if (tr.isPerc) return 'drums';
    const p = tr.program;
    if (tr.hasTab && !(p <= 23 || (p >= 80 && p <= 103 && tr.name && !/guitar|bass|gtr/i.test(tr.name)))) return 'fret';
    if (p >= 24 && p <= 39) return 'fret';
    if (/guitar|gtr|bass/i.test(tr.name || '')) return 'fret';
    return 'piano';
  }
  const GUITAR = [64, 59, 55, 50, 45, 40], BASS = [43, 38, 33, 28];

  // fingering for notes without tab: Viterbi over (string,fret) candidates
  function finger(notes, tuning, maxFret) {
    maxFret = maxFret || 22;
    const cands = notes.map(n => {
      let p = n.pitch; const lo = tuning[tuning.length - 1], hi = tuning[0] + maxFret;
      while (p < lo) p += 12; while (p > hi) p -= 12;
      const c = []; tuning.forEach((o, i) => { const f = p - o; if (f >= 0 && f <= maxFret) c.push({ s: i + 1, f }); });
      return c.length ? c : [{ s: 1, f: 0 }];
    });
    const N = notes.length; if (!N) return;
    let prev = cands[0].map(c => ({ cost: c.f * .03, back: -1, c }));
    const hist = [prev];
    for (let k = 1; k < N; k++) {
      const gap = notes[k].tick - notes[k - 1].tick;
      const cur = cands[k].map(c => {
        let best = 1e9, bi = 0;
        prev.forEach((p, i) => {
          const a = p.c.f, b = c.f, move = (a === 0 || b === 0) ? 1 : Math.abs(a - b);
          const cost = p.cost + move * (gap < PPQ ? 1 : .4) + Math.abs(p.c.s - c.s) * .25 + c.f * .03;
          if (cost < best) { best = cost; bi = i; }
        });
        return { cost: best, back: bi, c };
      });
      hist.push(cur); prev = cur;
    }
    let bi = prev.reduce((b, x, i) => x.cost < prev[b].cost ? i : b, 0);
    for (let k = N - 1; k >= 0; k--) { const h = hist[k][bi]; notes[k].string = h.c.s; notes[k].fret = h.c.f; bi = h.back; }
  }
  VP.finger = finger;

  function fingerTrack(tr, nm) {
    const isBass = (tr.program >= 32 && tr.program <= 39) || /bass/i.test(nm || tr.name);
    if (!tr.tuning || !tr.tuning.length) tr.tuning = (isBass ? BASS : GUITAR).slice();
    const todo = tr.notes.filter(n => !(n.string >= 1 && n.fret >= 0));
    if (!todo.length) return;
    const groups = groupOnsets(todo);
    for (const g of groups) g.sort((a, b) => b.pitch - a.pitch);
    finger(groups.map(g => g[0]), tr.tuning);
    for (const g of groups) {                          // other chord notes: nearest free strings
      const used = new Set([g[0].string]);
      for (const n of g.slice(1)) {
        let best = null;
        tr.tuning.forEach((o, si) => { const f = n.pitch - o; if (f >= 0 && f <= 24 && !used.has(si + 1)) { const d = Math.abs(f - g[0].fret); if (!best || d < best.d) best = { s: si + 1, f, d }; } });
        if (!best) tr.tuning.forEach((o, si) => { const f = n.pitch - o; if (f >= 0 && f <= 24) { const d = Math.abs(f - g[0].fret) + 50; if (!best || d < best.d) best = { s: si + 1, f, d }; } });
        if (best) { n.string = best.s; n.fret = best.f; used.add(best.s); } else { n.string = 1; n.fret = Math.max(0, n.pitch - tr.tuning[0]); }
      }
    }
  }

  // ---------- built-in library: generated data -> Song ----------
  VP.fromData = function (d) {
    const barT = Math.round(d.ts.num * PPQ * 4 / d.ts.den), tracks = [];
    d.tracks.forEach(t => {
      if (!t.notes.length) return;
      const id = tracks.length, isPerc = !!t.isPerc;
      const notes = t.notes.map(n => ({ tick: Math.round(n.tick), dur: Math.max(1, Math.round(n.dur)), pitch: n.pitch, vel: n.vel, string: n.s || 0, fret: n.f == null ? -1 : n.f, fx: n.fx ? Object.assign({}, n.fx) : {}, perc: -1 }))
        .sort((a, b) => a.tick - b.tick || b.pitch - a.pitch);
      const tr = { id, name: t.name, program: t.program || 0, isPerc, tuning: t.tuning ? t.tuning.slice() : [], capo: 0, hasTab: false, notes, volume: t.volume ?? .85, pan: t.pan ?? 0, channel: isPerc ? 9 : (id >= 9 ? id + 1 : id) };
      tr.view = isPerc ? 'drums' : (t.view || viewFor(tr));
      if (tr.view === 'fret') { fingerTrack(tr, t.name); tr.hasTab = true; }
      if (t.lead) tr.isLead = true;
      tracks.push(tr);
    });
    const bars = d.bars.map((b, i) => ({ tick0: i * barT, tick1: (i + 1) * barT, num: d.ts.num, den: d.ts.den, mb: i, secName: b.secStart ? b.sec : null, chords: [] }));
    const synthEvents = [];
    tracks.forEach(tr => {
      synthEvents.push({ t: 'prog', tick: 0, ch: tr.channel, prog: tr.program, perc: tr.isPerc });
      tr.notes.forEach(n => {
        synthEvents.push({ t: 'on', tick: n.tick, ch: tr.channel, key: n.pitch, vel: n.vel ?? .8 }); synthEvents.push({ t: 'off', tick: n.tick + n.dur, ch: tr.channel, key: n.pitch });
        const bp = n.fx.bend; if (bp && bp.length) for (let i = 0; i < bp.length; i++) { const [f0, v0] = bp[i], nx = bp[i + 1]; const k = nx ? 4 : 1; for (let j = 0; j < k; j++) { const u = j / k, f = nx ? f0 + (nx[0] - f0) * u : f0, v = nx ? v0 + (nx[1] - v0) * u : v0; synthEvents.push({ t: 'nbend', tick: n.tick + Math.round(f * n.dur), ch: tr.channel, key: n.pitch, v: v / 16 }); } }
      });
    });
    synthEvents.sort((a, b) => a.tick - b.tick || (a.t === 'prog' ? -1 : b.t === 'prog' ? 1 : 0));
    const song = finish({ title: d.title, artist: '', tempos: [{ tick: 0, bpm: d.bpm }], bars, tracks, tabChords: new Map(), synthEvents, source: 'library' });
    song.bars.forEach((b, i) => { const src = d.bars[i]; if (!src) return; b.chords = src.chords.slice(); b.chordSource = 'library'; if (src.cue) b.cue = src.cue; if (src.note) b.note = src.note; if (src.shape) b.shape = src.shape; });
    song.chordSource = 'library';
    song.key = keyInfo(d.tonic, !!d.minor); song.scale = d.scaleText || scaleText(song.key);
    song.lesson = d.lesson || null; song.libMeta = d.meta || null; song.chordShapes = d.chordShapes || null;
    const lead = tracks.find(t => t.isLead); song.leadId = lead ? lead.id : null;
    song.shapeMax = 0; song.bars.forEach(b => (b.shape || []).forEach(n => { if (n.f > song.shapeMax) song.shapeMax = n.f; }));
    const orig = song.buildMelody;
    song.buildMelody = function (t) { const id = t == null && song.leadId != null ? song.leadId : t, r = orig(id); const ft = tracks.find(x => x.id === id); if (ft && ft.tuning && ft.tuning.length) song.melodyTuning = ft.tuning; song.melodyMaxFret = Math.max(song.melodyMaxFret || 0, song.shapeMax || 0); return r; };
    song.indexSections(); song.buildMelody();
    song.fileBase = d.meta ? d.meta.name : d.title;
    return song;
  };

  // MIDI file of any song (tempo, time signature, sections as markers, every track)
  VP.toMidi = function (song) {
    const MidiCls = root.Midi && root.Midi.Midi ? root.Midi.Midi : root.Midi, m = new MidiCls(), k = m.header.ppq / PPQ;
    song.tempos.forEach(t => m.header.tempos.push({ ticks: Math.round(t.tick * k), bpm: t.bpm }));
    const b0 = song.bars[0]; m.header.timeSignatures.push({ ticks: 0, timeSignature: [b0.num, b0.den], measures: 0 });
    song.bars.forEach(b => { if (b.secStart && b.sec) m.header.meta.push({ type: 'marker', text: b.sec, ticks: Math.round(b.tick0 * k) }); });
    m.header.name = song.title || ''; m.header.update();
    song.tracks.forEach(tr => {
      const t = m.addTrack(); t.name = tr.name; t.channel = tr.isPerc ? 9 : (tr.channel != null && tr.channel !== 9 ? tr.channel % 16 : tr.id % 9);
      if (!tr.isPerc) t.instrument.number = tr.program || 0;
      tr.notes.forEach(n => t.addNote({ midi: n.pitch, ticks: Math.round(n.tick * k), durationTicks: Math.max(1, Math.round(n.dur * k)), velocity: Math.max(.05, Math.min(1, n.vel ?? .8)) }));
    });
    return m.toArray();
  };

  // ---------- GP import ----------
  function fromGP(bytes, name) {
    const at = root.alphaTab;
    const settings = new at.Settings();
    const score = at.importer.ScoreLoader.loadScoreFromBytes(new Uint8Array(bytes), settings);
    const midi = new at.midi.MidiFile();
    const gen = new at.midi.MidiFileGenerator(score, settings, new at.midi.AlphaSynthMidiFileHandler(midi));
    gen.generate();
    const occ = gen.tickLookup.masterBars;                     // played order, repeats expanded
    const tempos = [];
    for (const e of midi.events) if (e instanceof at.midi.TempoChangeEvent) tempos.push({ tick: e.tick, bpm: e.beatsPerMinute });
    tempos.sort((a, b) => a.tick - b.tick);
    const tm = []; for (const t of tempos) { if (tm.length && tm[tm.length - 1].tick === t.tick) tm[tm.length - 1] = t; else tm.push(t); }
    if (!tm.length || tm[0].tick > 0) tm.unshift({ tick: 0, bpm: score.tempo || 120 });
    const bars = occ.map(o => {
      const mb = o.masterBar;
      return { tick0: o.start, tick1: o.end, num: mb.timeSignatureNumerator, den: mb.timeSignatureDenominator, mb: mb.index, secName: mb.section ? (mb.section.text || mb.section.marker || '') : null, chords: [] };
    });
    // per masterbar, the played occurrences
    const occOf = new Map(); occ.forEach(o => { const a = occOf.get(o.masterBar.index) || []; a.push(o.start - o.masterBar.start); occOf.set(o.masterBar.index, a); });
    const tracks = []; const tabChords = new Map();
    score.tracks.forEach((t, ti) => {
      const st = t.staves.find(s => s.tuning && s.tuning.length) || t.staves[0];
      const isPerc = t.staves.some(s => s.isPercussion);
      const tuning = isPerc ? [] : (st.tuning && st.tuning.length ? st.tuning.slice() : []);
      const ns = tuning.length;
      const notes = []; const lastOn = new Map();
      for (const staff of t.staves) for (const bar of staff.bars) {
        const offs = occOf.get(bar.index) || [];
        for (const v of bar.voices) for (const b of v.beats) {
          if (b.chord && b.chord.name && staff === st) {
            for (const off of offs) tabChords.set(b.absolutePlaybackStart + off, b.chord.name);
          }
          if (!b.notes.length) continue;
          for (const off of offs) {
            const tick = b.absolutePlaybackStart + off, dur = b.playbackDuration;
            for (const n of b.notes) {
              const sIdx = ns ? ns - n.string + 1 : 0;
              const key = ti + ':' + sIdx;
              if (n.isTieDestination && lastOn.has(key)) { const o = lastOn.get(key); o.dur = Math.max(o.dur, tick + dur - o.tick); continue; }
              const fx = {};
              if (n.hasBend && n.bendPoints) fx.bend = n.bendPoints.map(p => [p.offset / 60, p.value / 4]);
              if (b.hasWhammyBar && b.whammyBarPoints) fx.whammy = b.whammyBarPoints.map(p => [p.offset / 60, p.value / 4]);
              if (n.slideOutType) fx.slide = n.slideOutType;
              if (n.slideTarget) fx.slideTo = n.slideTarget.fret;
              if (n.isHammerPullOrigin) fx.hp = 1;
              if (n.harmonicType) fx.harm = 1;
              if (n.isDead) fx.dead = 1;
              if (n.isPalmMute) fx.pm = 1;
              if (n.isGhost) fx.ghost = 1;
              if (n.vibrato || b.vibrato) fx.vib = 1;
              if (b.tap) fx.tap = 1;
              if (n.isLetRing) fx.ring = 1;
              const note = { tick, dur: Math.max(dur, 1), pitch: n.realValue, string: sIdx, fret: isPerc ? -1 : n.fret, fx, perc: isPerc ? n.percussionArticulation >= 0 ? (n.percussionArticulation) : n.realValue : -1 };
              if (isPerc) note.pitch = percKey(t, n);
              notes.push(note); lastOn.set(key, note);
            }
          }
        }
      }
      notes.sort((a, b) => a.tick - b.tick || b.pitch - a.pitch);
      const tr = { id: ti, name: (t.name || '').trim() || ('Track ' + (ti + 1)), program: t.playbackInfo.program, isPerc, tuning, capo: st.capo || 0, hasTab: !isPerc && ns > 0, notes,
        volume: (t.playbackInfo.volume ?? 15) / 16, pan: ((t.playbackInfo.balance ?? 8) - 8) / 8, channel: t.playbackInfo.primaryChannel };
      tr.view = viewFor(tr); tracks.push(tr);
    });
    const synthEvents = midiEventsFromAlphaTab(midi, at);
    return finish({ title: score.title || name, artist: score.artist || '', tempos: tm, bars, tracks, tabChords, synthEvents, source: 'gp' });
  }
  function percKey(track, n) {
    try { if (n.percussionArticulation >= 0 && track.percussionArticulations && track.percussionArticulations[n.percussionArticulation]) return track.percussionArticulations[n.percussionArticulation].outputMidiNumber; } catch (e) { }
    return n.realValue > 0 ? n.realValue : (n.percussionArticulation >= 0 ? n.percussionArticulation : 38);
  }
  function midiEventsFromAlphaTab(midi, at) {
    const out = [];
    for (const e of midi.events) {
      if (e instanceof at.midi.NoteOnEvent) out.push({ t: 'on', tick: e.tick, ch: e.channel, key: e.noteKey, vel: e.noteVelocity });
      else if (e instanceof at.midi.NoteOffEvent) out.push({ t: 'off', tick: e.tick, ch: e.channel, key: e.noteKey });
      else if (e instanceof at.midi.PitchBendEvent) out.push({ t: 'bend', tick: e.tick, ch: e.channel, v: (e.value - 8192) / 8192 });
      else if (at.midi.NoteBendEvent && e instanceof at.midi.NoteBendEvent) out.push({ t: 'nbend', tick: e.tick, ch: e.channel, key: e.noteKey, v: e.value > 16383 ? (e.value - 2147483648) / 2147483648 : (e.value - 8192) / 8192 });
      else if (e instanceof at.midi.ProgramChangeEvent) out.push({ t: 'prog', tick: e.tick, ch: e.channel, prog: e.program });
      else if (e instanceof at.midi.ControlChangeEvent && (e.controller === 7 || e.controller === 10)) out.push({ t: e.controller === 7 ? 'vol' : 'pan', tick: e.tick, ch: e.channel, v: e.value / 127 });
    }
    out.sort((a, b) => a.tick - b.tick);
    return out;
  }

  // ---------- MIDI import ----------
  function fromMIDI(bytes, name) {
    const MidiCls = root.Midi && root.Midi.Midi ? root.Midi.Midi : root.Midi; const m = new MidiCls(new Uint8Array(bytes));
    const k = PPQ / m.header.ppq;
    const tempos = m.header.tempos.map(t => ({ tick: Math.round(t.ticks * k), bpm: t.bpm }));
    if (!tempos.length || tempos[0].tick > 0) tempos.unshift({ tick: 0, bpm: tempos.length ? tempos[0].bpm : 120 });
    const tss = m.header.timeSignatures.map(t => ({ tick: Math.round(t.ticks * k), num: t.timeSignature[0], den: t.timeSignature[1] }));
    if (!tss.length || tss[0].tick > 0) tss.unshift({ tick: 0, num: 4, den: 4 });
    const markers = (m.header.meta || []).filter(x => x.type === 'marker' || x.type === 'cuePoint').map(x => ({ tick: Math.round(x.ticks * k), text: x.text }));
    let lastName = '';
    const tracks = []; let endTick = 0;
    m.tracks.forEach((t, i) => {
      if (!t.notes.length) { if (t.name) lastName = t.name; return; }
      const nm = (t.name || lastName || t.instrument.name || ('Track ' + (tracks.length + 1))).trim(); lastName = '';
      const isPerc = t.channel === 9 || t.instrument.percussion;
      const notes = t.notes.map(n => ({ tick: Math.round(n.ticks * k), dur: Math.max(1, Math.round(n.durationTicks * k)), pitch: n.midi, vel: n.velocity, string: 0, fret: -1, fx: {}, perc: -1 }));
      notes.forEach(n => { endTick = Math.max(endTick, n.tick + n.dur); });
      const tr = { id: tracks.length, name: nm, program: t.instrument.number, isPerc, tuning: [], capo: 0, hasTab: false, notes, volume: 0.85, pan: 0, channel: t.channel };
      tr.view = viewFor(tr);
      if (tr.view === 'fret') fingerTrack(tr, nm);
      tracks.push(tr);
    });
    // bars from time signatures
    const bars = []; let tick = 0, ti = 0;
    const last = Math.max(endTick, 1);
    while (tick < last) {
      while (ti + 1 < tss.length && tss[ti + 1].tick <= tick) ti++;
      const ts = tss[ti]; const len = Math.round(ts.num * PPQ * 4 / ts.den);
      bars.push({ tick0: tick, tick1: tick + len, num: ts.num, den: ts.den, mb: bars.length, secName: null, chords: [] });
      tick += len;
    }
    for (const mk of markers) { const b = bars.find(b => b.tick0 <= mk.tick && mk.tick < b.tick1); if (b && !b.secName) b.secName = mk.text; }
    const synthEvents = [];
    tracks.forEach(tr => { synthEvents.push({ t: 'prog', tick: 0, ch: tr.id, prog: tr.program, perc: tr.isPerc }); tr.notes.forEach(n => { synthEvents.push({ t: 'on', tick: n.tick, ch: tr.id, key: n.pitch, vel: n.vel ?? .8 }); synthEvents.push({ t: 'off', tick: n.tick + n.dur, ch: tr.id, key: n.pitch }); }); });
    synthEvents.sort((a, b) => a.tick - b.tick);
    return finish({ title: name, artist: '', tempos, bars, tracks, tabChords: new Map(), synthEvents, source: 'midi' });
  }

  function groupOnsets(notes) {
    const out = []; let cur = null;
    for (const n of notes) { if (cur && Math.abs(n.tick - cur[0].tick) < PPQ / 32) cur.push(n); else { cur = [n]; out.push(cur); } }
    return out;
  }

  // GP (tab) + MIDI (timing): keep the GP's notes, take the MIDI's tempo map and markers
  VP.mergeTiming = function (gpSong, midiSong) {
    if (Math.abs(gpSong.bars.length - midiSong.bars.length) > 2 && gpSong.bars.length !== midiSong.bars.length) return gpSong;
    gpSong.tempos = midiSong.tempos.slice();
    if (!gpSong.bars.some(b => b.secName)) midiSong.bars.forEach((b, i) => { if (gpSong.bars[i] && b.secName) gpSong.bars[i].secName = b.secName; });
    gpSong.timingSource = 'midi';
    return gpSong;
  };

  // ---------- sheets (the Andalusian "Song Sheet.txt" format, or a simple bar chart) ----------
  VP.parseSheets = function (text) {
    const out = [];
    const blocks = String(text).split(/\n(?=\d{1,4}\.\s)/);
    for (const blk of blocks) {
      const m = /^(\d{1,4})\.\s+(.+?)(?:\s{2,}-\s{2,}.*)?\n/.exec(blk);
      if (!m) continue;
      const secs = {}; let cur = null;
      for (const line of blk.split('\n')) {
        if (!line.includes('|') || !/^ {5,}\S/.test(line) || /^\s*[A-Za-z ]+:/.test(line)) continue;
        const i = line.indexOf('|'); const lab = line.slice(0, i).trim();
        if (lab) { cur = lab; secs[cur] = secs[cur] || []; }
        if (!cur) continue;
        line.slice(i + 1).split('|').map(s => s.trim()).filter(Boolean).forEach(b => secs[cur].push(b.split(/\s+/)));
      }
      out.push({ num: m[1].padStart(3, '0'), title: m[2].trim(), secs });
    }
    return out;
  };
  // a plain chart: one bar per "|" cell, sections as "[Verse]" lines
  VP.parseChart = function (text) {
    const bars = []; let sec = null;
    for (const line of String(text).split('\n')) {
      const s = /^\s*\[(.+)\]\s*$/.exec(line);
      if (s) { sec = s[1]; continue; }
      line.split('|').map(x => x.trim()).filter(Boolean).forEach(c => { bars.push({ chords: c.split(/\s+/), sec }); sec = null; });
    }
    return bars;
  };
  VP.chartText = function (song) {
    const rows = []; let line = [];
    song.bars.forEach((b, i) => {
      if (b.secStart) { if (line.length) rows.push('| ' + line.join(' | ') + ' |'); line = []; rows.push('[' + b.sec + ']'); }
      line.push(b.chords.join(' ')); if (line.length === 4) { rows.push('| ' + line.join(' | ') + ' |'); line = []; }
    });
    if (line.length) rows.push('| ' + line.join(' | ') + ' |');
    return rows.join('\n');
  };

  // ---------- chord detection ----------
  const DET = [['', 1], ['m', 1], ['7', .93], ['m7', .93], ['maj7', .9], ['5', .97], ['dim', .85], ['sus4', .86]];
  function detectWindow(tracks, t0, t1, key) {
    const w = new Array(12).fill(0); let low = null, lowP = 999;
    for (const tr of tracks) {
      if (tr.isPerc) continue;
      const isBass = (tr.program >= 32 && tr.program <= 39) || /bass/i.test(tr.name);
      for (const n of tr.notesInRange(t0, t1)) {
        const ov = Math.min(n.tick + n.dur, t1) - Math.max(n.tick, t0); if (ov <= 0) continue;
        const pc = n.pitch % 12; w[pc] += ov * (isBass ? 1.6 : 1) * (n.fx && n.fx.dead ? 0 : 1);
        if (n.pitch < lowP) { lowP = n.pitch; low = pc; }
      }
    }
    const tot = w.reduce((a, b) => a + b, 0); if (tot <= 0) return null;
    let best = null;
    for (let r = 0; r < 12; r++) for (const [q, wt] of DET) {
      const iv = QUAL[q]; const set = new Set(iv.map(i => (r + i) % 12));
      let s = 0; for (let pc = 0; pc < 12; pc++) s += set.has(pc) ? w[pc] : -.7 * w[pc];
      if (q === '5' && (w[(r + 3) % 12] + w[(r + 4) % 12]) > .08 * tot) s -= tot;
      if (iv.length === 4 && w[(r + iv[3]) % 12] < .1 * tot) s -= .2 * tot;
      s = s / tot * wt + (low === r ? .18 : 0) + (key && ((r - key.tonic + 12) % 12 === 0) ? .03 : 0);
      if (!best || s > best.s) best = { s, r, q };
    }
    return best;
  }
  function chordName(d, key) { const nm = (key && key.flats ? FLAT : SHARP)[d.r]; return nm + d.q; }

  // ---------- finishing: sections, chords, key, melody ----------
  function finish(song) {
    // fast note lookup
    for (const tr of song.tracks) {
      const ticks = tr.notes.map(n => n.tick); let maxDur = 0; tr.notes.forEach(n => { if (n.dur > maxDur) maxDur = n.dur; });
      tr.notesInRange = function (t0, t1) {
        let lo = 0, hi = ticks.length; const from = t0 - maxDur;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (ticks[mid] < from) lo = mid + 1; else hi = mid; }
        const out = []; for (let i = lo; i < ticks.length && ticks[i] < t1; i++) { const n = tr.notes[i]; if (n.tick + n.dur > t0) out.push(n); }
        return out;
      };
      if (tr.view === 'fret') { let mf = 0; tr.notes.forEach(n => { if (n.fret > mf) mf = n.fret; if (n.fx.slideTo > mf) mf = n.fx.slideTo; }); tr.maxFret = mf; }
      if (tr.view === 'piano') { let lo = 127, hi = 0; tr.notes.forEach(n => { lo = Math.min(lo, n.pitch); hi = Math.max(hi, n.pitch); }); tr.range = [lo, hi]; }
    }
    // trim trailing empty bars
    let lastTick = 0; song.tracks.forEach(tr => tr.notes.forEach(n => { lastTick = Math.max(lastTick, n.tick + Math.min(n.dur, PPQ * 4)); }));
    while (song.bars.length > 1 && song.bars[song.bars.length - 1].tick0 >= lastTick) song.bars.pop();
    // sections
    let sec = null, n = 0, lastSecBar = 0;
    song.bars.forEach((b, i) => {
      if (b.secName) { sec = b.secName; lastSecBar = i; b.secStart = true; }
      else if (i === 0) { b.secStart = true; }
      b.sec = sec || null;
    });
    if (!song.bars.some(b => b.secName)) song.bars.forEach((b, i) => { b.sec = null; b.secStart = i % 16 === 0; });
    // key
    const hist = new Array(12).fill(0);
    song.tracks.forEach(tr => { if (!tr.isPerc) tr.notes.forEach(nn => { hist[nn.pitch % 12] += Math.min(nn.dur, PPQ * 2); }); });
    song.key = estimateKey(hist);
    song.scale = scaleText(song.key);
    song.detectChords = function () {
      for (const b of song.bars) {
        const mid = b.tick0 + (b.tick1 - b.tick0) / 2;
        const tab = [...song.tabChords.entries()].filter(([t]) => t >= b.tick0 && t < b.tick1).sort((a, c) => a[0] - c[0]);
        if (tab.length) { const a = tab.filter(([t]) => t < mid).map(x => x[1]), c = tab.filter(([t]) => t >= mid).map(x => x[1]); const first = a[0] || c[0]; const second = c.length ? c[c.length - 1] : null; b.chords = second && second !== first ? [first, second] : [first]; b.chordSource = 'tab'; continue; }
        const whole = detectWindow(song.tracks, b.tick0, b.tick1, song.key);
        const h1 = detectWindow(song.tracks, b.tick0, mid, song.key), h2 = detectWindow(song.tracks, mid, b.tick1, song.key);
        if (!whole) { b.chords = [b !== song.bars[0] && song.bars[song.bars.indexOf(b) - 1].chords.length ? song.bars[song.bars.indexOf(b) - 1].chords.slice(-1)[0] : 'N.C.']; b.chords = [b.chords[0]]; continue; }
        if (h1 && h2 && (h1.r !== h2.r || h1.q !== h2.q) && h1.s > whole.s + .05 && h2.s > whole.s + .05) b.chords = [chordName(h1, song.key), chordName(h2, song.key)];
        else b.chords = [chordName(whole, song.key)];
        b.chordSource = 'detected';
      }
    };
    song.detectChords();
    song.applySheet = function (sheet) {                 // {secs:{name:[[chords],...]}}
      const cnt = {};
      let secBar = 0, curSec = null;
      song.bars.forEach((b, i) => {
        if (b.secStart) { curSec = b.sec; secBar = 0; }
        const tmplName = (curSec || '').replace(/\s+\d+$/, '');
        const tmpl = sheet.secs[tmplName] || sheet.secs[curSec];
        if (tmpl && tmpl.length) b.chords = tmpl[secBar % tmpl.length].slice();
        secBar++;
      });
      const last = song.bars[song.bars.length - 1];
      if (sheet.secs.End && last) { const lt = lastTick; if (last.sec && /outro/i.test(last.sec) && last.tick0 < lt) { } }
      song.chordSource = 'sheet';
    };
    song.applyChart = function (rows) {
      rows.forEach((r, i) => { if (song.bars[i]) { song.bars[i].chords = r.chords; if (r.sec) { song.bars[i].secName = r.sec; } } });
      let sec = null; song.bars.forEach((b, i) => { if (b.secName) { sec = b.secName; b.secStart = true; } b.sec = sec; });
      song.chordSource = 'chart';
    };
    // section index/length per bar
    song.indexSections = function () {
      let start = 0;
      song.bars.forEach((b, i) => { if (b.secStart && i > 0) start = i; b.secFirst = start; });
      song.bars.forEach((b, i) => { let e = i; while (e + 1 < song.bars.length && !song.bars[e + 1].secStart) e++; b.secLen = e - b.secFirst + 1; b.secIdx = i - b.secFirst; });
    };
    song.indexSections();
    song.buildMelody = buildMelody.bind(null, song);
    song.buildMelody();
    song.lastTick = lastTick;
    return song;
  }

  // auto melody: per bar, the soloist named by the section, else the lead track; single notes only
  function buildMelody(song, forcedTrack) {
    const cands = song.tracks.filter(t => !t.isPerc && t.notes.length && !/bass|drum|perc|rhythm|second|backing|pad|chord|comp/i.test(t.name) && !(t.program >= 32 && t.program <= 39));
    const pool = cands.length ? cands : song.tracks.filter(t => !t.isPerc && t.notes.length);
    const single = new Map();
    for (const t of pool) {
      const g = groupOnsets(t.notes).filter(x => x.length <= 2).map(x => x.reduce((a, b) => a.pitch >= b.pitch ? a : b));
      single.set(t, g);
    }
    const lead = pool.slice().sort((a, b) => score(b) - score(a))[0];
    function score(t) { const g = single.get(t); if (!g || !g.length) return 0; const mp = g.reduce((s, n) => s + n.pitch, 0) / g.length; return g.length * (mp / 60); }
    const out = [];
    song.bars.forEach(b => {
      let chosen = null;
      if (forcedTrack != null) chosen = song.tracks.find(t => t.id === forcedTrack);
      else {
        const secn = (b.sec || '').toLowerCase();
        const order = pool.filter(t => secn && secn.includes(t.name.toLowerCase())).concat([lead], pool);
        for (const t of order) { if (!t) continue; const c = single.get(t).filter(n => n.tick >= b.tick0 && n.tick < b.tick1).length; if (c >= 2) { chosen = t; break; } }
      }
      if (!chosen) return;
      const g = single.get(chosen) || groupOnsets(chosen.notes).map(x => x[0]);
      for (const n of g) if (n.tick >= b.tick0 && n.tick < b.tick1) out.push(Object.assign({}, n, { track: chosen.name, trackId: chosen.id, tuning: chosen.tuning }));
    });
    song.melody = out;
    song.melodyTuning = (lead && lead.tuning && lead.tuning.length) ? lead.tuning : GUITAR;
    // melody shown on one 6-string neck: notes from other tunings are re-fingered onto the lead's tuning when needed
    const tun = song.melodyTuning;
    const bad = out.filter(n => !n.tuning || n.tuning.join() !== tun.join() || n.fret < 0);
    if (bad.length) finger(bad, tun);
    song.melodyMaxFret = out.reduce((m, n) => Math.max(m, n.fret, n.fx && n.fx.slideTo || 0), 0);
    return out;
  }

  VP.load = function (bytes, fileName) {
    const ext = fileName.split('.').pop().toLowerCase();
    const base = fileName.replace(/\.[^.]+$/, '');
    const song = (ext === 'mid' || ext === 'midi') ? fromMIDI(bytes, base) : fromGP(bytes, base);
    song.fileBase = base;
    return song;
  };
  VP.isScoreFile = f => /\.(gp|gp3|gp4|gp5|gpx|mid|midi)$/i.test(f);
  VP.isAudioFile = f => /\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(f);
})(typeof window !== 'undefined' ? window : globalThis);
