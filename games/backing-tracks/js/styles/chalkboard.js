// Chalkboard style (after Lemo-Opuscar's "Chalkboard"): a slate where every diagram writes itself in chalk.
// Two layouts: "classic" (the blues-pack videos) and "band" (one panel per instrument for multi-track files).
// Every panel can be moved, scaled or hidden; drawing code uses the classic coordinates and a panel transform.
import { Writer, text, textWidth, line, rect, dot, square, ring, cross, hatch, makeBoard, makeGrain, setTheme, W, H } from '../chalk.js';
export { setTheme };
import { parseChord } from '../analysis.js';
import { guitarShape, pianoVoicing, scaleFor, spell, sharpChord, tones, fretPositions, STD6, STD4 } from '../theory.js';

export const PRE = 2.0;          // board writes itself for 2 s before the music starts
const OPEN6 = STD6;

const CLASSIC = [
  ['title', 'Title & bar', 90, 30, 800, 175], ['grid', 'Bar grid', 895, 40, 880, 175], ['hline', 'Divider (across)', 85, 204, 1690, 16],
  ['vline', 'Divider (down)', 897, 228, 16, 736], ['chord', 'Chord name & beats', 100, 228, 420, 400], ['guitar', 'Guitar chord', 480, 220, 350, 390],
  ['piano', 'Piano chord', 100, 645, 740, 320], ['scale', 'Scale', 940, 228, 830, 252], ['melody', 'Melody line', 940, 480, 830, 186],
  ['bass', 'Bass line', 940, 668, 830, 148], ['pianoscale', 'Piano scale', 940, 818, 830, 142]
];
export function panelsFor(song, preset) {
  const P = CLASSIC.map(([id, label, x, y, w, h]) => ({ id, label, rect: [x, y, w, h], hidden: false, dx: 0, dy: 0, s: 1 }));
  if (preset === 'band') {
    const by = id => P.find(p => p.id === id);
    ['melody', 'bass', 'pianoscale', 'piano'].forEach(id => by(id).hidden = true);
    Object.assign(by('scale'), { dx: -850, dy: 417 });
    const tr = song.tracks.map((t, i) => i).filter(i => !song.tracks[i].muted || true);
    const y0 = 232, y1 = 962, n = tr.length, h = (y1 - y0) / Math.max(1, n);
    tr.forEach((i, k) => P.push({ id: 'track' + i, label: song.tracks[i].name, rect: [935, y0 + k * h, 840, h], hidden: false, dx: 0, dy: 0, s: 1, track: i }));
  }
  return P;
}
export function defaultPreset(song) {
  if (song.forcePreset) return song.forcePreset;
  const pitched = song.tracks.filter(t => t.kind !== 'drums');
  const shown = new Set([song.melodyTrack, song.bassTrack, song.keysTrack].filter(i => i >= 0));
  const extra = song.tracks.filter((t, i) => t.kind !== 'drums' && !shown.has(i)).length;
  return extra === 0 && pitched.length <= 3 ? 'classic' : 'band';
}

export function background() { return makeBoard(); }
export function grain() { return makeGrain(); }

// ── build every chalk mark for a song and a layout
export function build(song, panels) {
  const M = [], T = t => t + PRE, TF = {};
  for (const p of panels) if (!p.hidden) TF[p.id] = { x: p.rect[0] + p.dx, y: p.rect[1] + p.dy, s: p.s, ox: p.rect[0], oy: p.rect[1] };
  const wr = (id, t) => TF[id] ? new Writer(M, t, TF[id]) : null;
  const bars = song.bars, key = song.key;
  const F0 = ((key.root - 4 + 12) % 12) || 12;            // scale window: root on the low E string
  const FS = song.lesson && song.lesson.fretStart != null ? song.lesson.fretStart : F0 - 1 > 0 ? F0 - 1 : F0;
  const LS = song.lesson && song.lesson.scale;

  // ── title, key line
  let w;
  if ((w = wr('title', .05))) {
    const fit = (txt, max, min, width) => { let t = txt; while (t.length > 8 && width / textWidth(t, 1) < min) t = t.slice(0, -4).trimEnd() + '...'; t = t.replace(/(\.\.\.)+$/, '...'); return [t, Math.min(max, width / Math.max(1, textWidth(t, 1)))]; };
    const [ttl, cap] = fit(song.title, 38, 25, 745);
    text(w, ttl, 100, 80, cap, 'w', .03);
    const kl = `Key of ${spell(key.root, ![2, 4, 9, 11].includes(key.root))}${key.minor ? 'm' : ''}   ${song.tempo} BPM   ${song.meter}`;
    const k2 = wr('title', .25);
    if (song.subtitle) { const [st, sc] = fit(song.subtitle, 24, 19, 745); text(k2, st, 102, 117, sc, 'y', .018); text(wr('title', .35), kl, 102, 152, 22, 'w', .02); }
    else text(k2, kl, 102, 124, 24, 'w', .022);
  }
  if ((w = wr('hline', .1))) line(w, [90, 216], [1760, 216], 3.6, 'w', .16, null, 2.5);
  if ((w = wr('vline', .1))) line(w, [905, 236], [905, 958], 3.4, 'w', .14, null, 2);

  // ── guitar box, pianos, fretboards (static)
  const GB = { x0: 560, y0: 300, sx: 48, sy: 58 };
  if ((w = wr('guitar', .3))) {
    text(w, 'guitar', 680, 250, 28, 'w', .025);
    for (let i = 0; i < 6; i++) line(w, [GB.x0 + i * GB.sx, GB.y0], [GB.x0 + i * GB.sx, GB.y0 + 5 * GB.sy], 3.6, 'w', .022, null, .8);
    for (let j = 1; j < 6; j++) line(w, [GB.x0, GB.y0 + j * GB.sy], [GB.x0 + 5 * GB.sx, GB.y0 + j * GB.sy], 3.6, 'w', .022, null, .8);
  }
  const KB_L = { x0: 120, y0: 720, kw: 33, h: 190, oct: 3, lo: 48 }, KB_R = { x0: 1010, y0: 850, kw: 50, h: 100, oct: 2, lo: 48 };
  if ((w = wr('piano', .2))) { text(w, 'piano', 120, 690, 28, 'w', .025); keyboard(w, KB_L, .8); if (song.lesson) text(w, 'yellow: lesson line', 560, 952, 20, 'y', .02); }
  const FB = { x0: 1040, y0: 322, fx: 112, sy: 24 };
  if ((w = wr('scale', .3))) {
    line(w, [FB.x0, FB.y0 - 4], [FB.x0, FB.y0 + 5 * FB.sy + 4], 4.5, 'w', .04, null, .6);
    for (let r = 0; r < 6; r++) line(w, [FB.x0, FB.y0 + r * FB.sy], [FB.x0 + 6 * FB.fx, FB.y0 + r * FB.sy], 3.4, 'w', .03, null, 1);
    for (let f = 1; f < 7; f++) line(w, [FB.x0 + f * FB.fx, FB.y0 - 2], [FB.x0 + f * FB.fx, FB.y0 + 5 * FB.sy + 2], 3.4, 'w', .02, null, .6);
    ['e', 'B', 'G', 'D', 'A', 'E'].forEach((nm, r) => text(w, nm, 990, FB.y0 + r * FB.sy + 8, 19, 'w', .016, null, 'l', 3.6));
    for (let f = FS; f < FS + 6; f++) text(w, String(f), FB.x0 + FB.fx * (f - FS + .5), FB.y0 + 5 * FB.sy + 32, [3, 5, 7, 9, 12, 15, 17].includes(f) ? 24 : 18, 'w', .02, null, 'c');
    const lw = wr('scale', .9);
    square(lw, 966, 284, 9, 'w', .03); text(lw, 'root', 984, 294, 25, 'w', .02);
    dot(lw, 1088, 284, 9, 'w', .03); text(lw, 'scale', 1106, 294, 25, 'w', .02);
    ring(lw, 1224, 284, 13, 'o', .04); text(lw, 'in chord', 1246, 294, 25, 'o', .02);
    ring(lw, 1424, 284, 13, 'y', .04, null, 5); text(lw, 'aim here next', 1448, 294, 25, 'y', .02);
  }
  const mel = song.melodyLine || [], melT = song.melodyTuning || OPEN6, bassTr = song.tracks[song.bassTrack];
  const MNF = mel.some(n => n.fret > 15) ? 19 : 15;
  const MB = { x0: 1086, y0: 528, fx: 600 / MNF, sy: 21, x1: 1686 }, BB = { x0: 1086, y0: 712, fx: 40, sy: 23, x1: 1686 };
  if ((w = wr('melody', .45))) { text(w, song.lesson ? 'lesson line' : 'melody line', 950, 506, 26, 'y', .02); fretboard(w, MB, melT, MNF); }
  if ((w = wr('bass', .5))) { text(w, 'bass line', 950, 694, 26, 'y', .02); if (song.lesson) text(w, '+ lesson line', 1104, 694, 20, 'o', .02); fretboard(w, BB, bassTr ? bassTr.tuning || STD4 : STD4, 15); }
  if ((w = wr('pianoscale', .35))) { text(w, 'piano', 950, 840, 22, 'w', .022); keyboard(w, KB_R, .8); }

  // ── chord events (equal neighbours merged)
  const ev = [];
  for (const b of bars) b.chords.forEach((c, j) => {
    const t1 = j + 1 < b.chords.length ? b.chords[j + 1].t : b.t1;
    if (ev.length && ev[ev.length - 1][2] === c.ch && Math.abs(ev[ev.length - 1][1] - c.t) < 1e-3) ev[ev.length - 1][1] = t1; else ev.push([c.t, t1, c.ch]);
  });
  const live = song.keysTrack >= 0;
  ev.forEach(([t0, t1, ch], i) => {
    const prev = i ? ev[i - 1][1] - ev[i - 1][0] : 9, lead = Math.min(.3, prev * .3);
    const rub = i + 1 < ev.length ? T(ev[i + 1][0]) - Math.min(.3, (t1 - t0) * .3) : null;
    const ws = i ? T(t0) - lead * .5 : .4, sp = i ? Math.min(1, Math.max(.45, (t1 - t0) / 1.6)) : 1;
    let n;
    if ((n = wr('chord', ws))) {
      const cap = Math.min(160, 400 / Math.max(.5, textWidth(ch, 1)));
      text(n, ch, 120, 420, cap, 'w', .05 * sp, rub, 'l', Math.max(9, cap * .085));
      const nx = wr('chord', ws + .1); text(nx, 'next:  ' + (i + 1 < ev.length ? ev[i + 1][2] : 'end'), 120, 590, 42, 'y', .02 * sp, rub);
    }
    if ((n = wr('guitar', ws))) {
      const fr = (song.shapes && song.shapes[ch]) || guitarShape(ch), used = fr.filter(f => f), base = !used.length || Math.max(...used) <= 5 ? 1 : Math.min(...used);
      if (base > 1) text(n, base + 'fr', 500, GB.y0 + GB.sy * .5 + 9, 24, 'w', .02 * sp, rub);
      else line(n, [GB.x0 - 3, GB.y0], [GB.x0 + 5 * GB.sx + 3, GB.y0], 11, 'w', .035 * sp, rub, .6);
      fr.forEach((f, si) => {
        const x = GB.x0 + si * GB.sx;
        if (f == null) cross(n, x, GB.y0 - 22, 8, 'w', .02 * sp, rub);
        else if (f === 0) ring(n, x, GB.y0 - 22, 9, 'w', .03 * sp, rub, 3.6);
        else dot(n, x, GB.y0 + (f - base + .5) * GB.sy, 14, 'o', .035 * sp, rub);
      });
    }
    if ((n = wr('piano', ws + .05))) {
      const pv = pianoVoicing(ch), flat = !sharpChord(ch);
      text(n, pv.map(m => spell(m, flat)).join('  '), 270, 690, 28, 'o', .018 * sp, rub);
      if (!live) pv.forEach(m => { const [x, y, blk] = keyXY(KB_L, m); dot(n, x, y, blk ? 9 : 10, 'o', .03 * sp, rub); });
    }
    const tset = new Set(tones(ch).map(t => t % 12)), scl = LS || scaleFor(ch, key);
    if ((n = wr('scale', i ? T(t0) - lead * .2 : 1.6)))
      for (let st = 0; st < 6; st++) for (let f = FS; f < FS + 6; f++) { const pc = (OPEN6[st] + f) % 12; if (scl.pcs.has(pc) && tset.has(pc)) { const [x, y] = fbXY(FB, FS, st, f); ring(n, x, y, 12, 'o', .022 * sp, rub, 3.6); } }
    // the notes to land on when the chord changes: the next chord's 3rd and 7th, shown a little early
    if (i + 1 < ev.length && ev[i + 1][2] !== ch) { const nt = tones(ev[i + 1][2]).map(x => x % 12), want = [...new Set([nt[1], nt[3] ?? nt[0]])], a0 = T(t1) - Math.min(1.9, (t1 - t0) * .5), aw = wr('scale', a0); if (aw) for (let st = 0; st < 6; st++) for (let f = FS; f < FS + 6; f++) if (want.includes((OPEN6[st] + f) % 12)) { const [x, y] = fbXY(FB, FS, st, f); ring(aw, x, y, 15, 'y', .008, T(t1) + .12, 5.5); } }
    if ((n = wr('pianoscale', i ? T(t0) - lead * .1 : 1.8)))
      for (let m = 48; m < 72; m++) if (scl.pcs.has(m % 12) && tset.has(m % 12)) { const [x, y] = keyXY(KB_R, m); ring(n, x, y, 15, 'o', .022 * sp, rub, 3.6); }
  });
  // ── scale segments, changed about a beat early
  const segs = [];
  for (const [t0, t1, ch] of ev) { const sc = LS || scaleFor(ch, key); if (segs.length && segs[segs.length - 1][2].key === sc.key) segs[segs.length - 1][1] = t1; else segs.push([t0, t1, sc]); }
  segs.forEach(([t0, t1, sc], i) => {
    const early = (tt, d) => T(tt) - Math.min(.45, d * .3);
    const rub = i + 1 < segs.length ? early(segs[i + 1][0], t1 - t0) - .1 : null;
    const ws = i ? early(t0, segs[i - 1][1] - segs[i - 1][0]) : 1.05, sp = i ? Math.min(1, Math.max(.45, (t1 - t0) / 1.6)) : 1;
    let n;
    if ((n = wr('scale', ws))) {
      text(n, sc.name, 950, 255, 34, 'w', .02 * sp, rub);
      const q = wr('scale', ws);
      for (let st = 0; st < 6; st++) for (let f = FS; f < FS + 6; f++) { const pc = (OPEN6[st] + f) % 12; if (sc.pcs.has(pc)) { const [x, y] = fbXY(FB, FS, st, f); (pc === sc.root ? square : dot)(q, x, y, 8, 'w', .018 * sp, rub); } }
    }
    if ((n = wr('pianoscale', ws + .05)))
      for (let m = 48; m < 72; m++) if (sc.pcs.has(m % 12)) { const [x, y, blk] = keyXY(KB_R, m); (m % 12 === sc.root ? square : dot)(n, x, y, 8, blk ? 'k' : 'w', .018 * sp, rub); }
  });
  // ── sections: label + bar grid; bars: counter, underline, beat taps
  const GX = 905, GY = 62, GW = 214, GH = 50, secs = [];
  for (const b of bars) { if (!secs.length || secs[secs.length - 1][0] !== b.sec) secs.push([b.sec, [b]]); else secs[secs.length - 1][1].push(b); }
  const content = rs => rs.map(b => b.chords.map(c => c.ch).join(' ')).join('|');
  let shown = null;
  secs.forEach(([lab, rs], si) => {
    const tstart = T(rs[0].t0), rub = si + 1 < secs.length ? T(secs[si + 1][1][0].t0) - .3 : null;
    let n;
    if ((n = wr('title', si ? tstart - .3 : .5))) { const L = (lab || '').slice(0, 28); text(n, L, 102, 194, Math.min(30, 215 / Math.max(.5, textWidth(L, 1))), 'y', .02, rub); }
    // grid shows up to 16 bars of the section (rows of four); longer sections page through
    const pages = []; for (let k = 0; k < rs.length; k += 12) pages.push(rs.slice(k, k + 12));
    pages.forEach((pg, pi) => {
      const c = content(pg), ps = T(pg[0].t0);
      if (c !== shown || pi > 0) {
        let j = si + 1, nextT = null;
        if (pi + 1 < pages.length) nextT = T(pages[pi + 1][0].t0);
        else { while (j < secs.length && content(secs[j][1].slice(0, 12)) === c && secs[j][1].length <= 12) j++; nextT = j < secs.length ? T(secs[j][1][0].t0) : null; }
        const grub = nextT != null ? nextT - .32 : null, g0 = (si || pi) ? ps - .28 : .3;
        if (TF.grid) for (let row = 0; row < Math.ceil(pg.length / 4); row++) {
          const gw = wr('grid', g0 + row * .03), yb = GY + row * GH + 34;
          for (let col = 0; col < 5; col++) if (row * 4 + col <= pg.length && (col < 4 || row * 4 + 4 <= pg.length)) line(gw, [GX + col * GW, yb - 32], [GX + col * GW, yb + 8], 3.2, 'w', (si || pi) ? .012 : .03, grub, .5);
          for (let col = 0; col < 4; col++) { const b = row * 4 + col; if (b < pg.length) { const tx = pg[b].chords.map(c => c.ch).join(' '); text(gw, tx, GX + col * GW + 20, yb, Math.min(32, 182 / Math.max(.5, textWidth(tx, 1))), 'w', (si || pi) ? .01 : .025, grub); } }
        }
        shown = c;
      }
      pg.forEach((b, bi) => {
        const tb0 = T(b.t0), tb1 = T(b.t1), row = Math.floor(bi / 4), col = bi % 4, yb = GY + row * GH + 34;
        let u;
        if ((u = wr('grid', tb0 - .05))) { line(u, [GX + col * GW + 16, yb + 10], [GX + col * GW + GW - 18, yb + 9], 7.5, 'o', .06, tb1 - .08, .8); line(u, [GX + col * GW + 8, yb - 30], [GX + col * GW + 8, yb + 6], 6, 'o', .03, tb1 - .08, .3); }
        if ((u = wr('title', tb0))) text(u, `bar ${b.i + 1}/${b.n}`, 340, 194, 28, 'w', .012, tb1 - .1);
        if (TF.chord) b.beats.slice(0, 8).forEach((tb, j) => { const tp = wr('chord', T(tb)); dot(tp, 132 + j * 46, 474, j ? 9 : 12, 'w', .03, tb1 - .06); });
      });
    });
  });
  // ── note animation: melody & bass (classic), live keys, every track (band)
  const notesOn = (id, notes, xy, r, col) => { const tf = TF[id]; if (!tf) return; const w2 = new Writer(M, 0, tf); for (const n of notes) { const q = xy(n); if (q) w2.note(q[0], q[1], r, col, T(n.time) - .01, T(Math.max(n.end, n.time + .12)) - .03); } };
  notesOn('melody', mel, n => bbXY(MB, melT.length, n.string, Math.min(n.fret, MNF)), 9, 'y');
  if (bassTr) notesOn('bass', bassTr.notes, n => bbXY(BB, (bassTr.tuning || STD4).length, n.string, Math.min(n.fret, 15)), 9, 'y');
  if (live) notesOn('piano', song.tracks[song.keysTrack].notes, n => keyXY(KB_L, n.midi), 9, 'o');
  if (song.lesson && mel.length) {     // the lesson line on every instrument: piano keys (yellow) and bass neck (orange) as well as the guitar
    notesOn('piano', mel, n => keyXY(KB_L, n.midi), 7, 'y');
    const bt = bassTr ? bassTr.tuning || STD4 : STD4, low = mel.map(n => ({ ...n, midi: n.midi - 12 * Math.max(0, Math.ceil((n.midi - (bt[bt.length - 1] + 15)) / 12)) }));
    const pos = fretPositions(low, bt, 15, 5); notesOn('bass', low.map((n, i) => ({ ...n, ...pos[i] })), n => bbXY(BB, bt.length, n.string, n.fret), 7, 'o');
  }
  for (const p of panels) if (p.track != null && TF[p.id]) trackPanel(M, TF[p.id], p, song.tracks[p.track], T);
  return M;
}

// ── drawing helpers (classic coordinates)
function keyboard(wr, kb, per = 1) {
  const { x0, y0, kw, h } = kb, nk = 7 * kb.oct, bw = kw * .3;
  rect(wr, x0, y0, x0 + nk * kw, y0 + h, .14 * per);
  for (let i = 1; i < nk; i++) line(wr, [x0 + i * kw, y0 + 2], [x0 + i * kw, y0 + h - 2], 3.2, 'w', .016 * per, null, .8);
  for (let o = 0; o < kb.oct; o++) for (const i of [0, 1, 3, 4, 5]) { const cx = x0 + (i + 1 + 7 * o) * kw; hatch(wr, cx - bw, y0 + 2, cx + bw, y0 + h * .6, .03 * per); }
}
const WPC = [0, 2, 4, 5, 7, 9, 11];
function keyXY(kb, midi) {
  const lo = kb.lo, hi = lo + 12 * kb.oct - 1; while (midi < lo) midi += 12; while (midi > hi) midi -= 12;
  const o = Math.floor((midi - lo) / 12), pc = midi % 12;
  if (WPC.includes(pc)) { const i = WPC.indexOf(pc) + 7 * o; return [kb.x0 + (i + .5) * kb.kw, kb.y0 + kb.h * .8, false]; }
  const i = WPC.indexOf(pc - 1) + 7 * o; return [kb.x0 + (i + 1) * kb.kw, kb.y0 + kb.h * .38, true];
}
function fbXY(FB, F0, s, f) { return [FB.x0 + FB.fx * (f - F0 + .5), FB.y0 + (5 - s) * FB.sy]; }
function bbXY(B, ns, s, f) { return [f === 0 ? B.x0 - 22 : B.x0 + B.fx * (f - .5), B.y0 + (ns - 1 - s) * B.sy]; }
const NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
function fretboard(wr, B, tuning, nfr) {
  const ns = tuning.length, sy = B.sy;
  line(wr, [B.x0, B.y0 - 4], [B.x0, B.y0 + (ns - 1) * sy + 4], 7, 'w', .04, null, .6);
  for (let r = 0; r < ns; r++) line(wr, [B.x0 - 40, B.y0 + r * sy], [B.x0 + nfr * B.fx, B.y0 + r * sy], 3.2, 'w', .03, null, 1);
  for (let f = 1; f <= nfr; f++) line(wr, [B.x0 + f * B.fx, B.y0 - 2], [B.x0 + f * B.fx, B.y0 + (ns - 1) * sy + 2], 3, 'w', .012, null, .5);
  tuning.slice().reverse().forEach((m, r) => text(wr, ns === 6 && r === 0 && m % 12 === 4 ? 'e' : NAMES[m % 12], 988, B.y0 + r * sy + 7, Math.min(19, sy * .85), 'w', .014, null, 'l', 3.4));
  for (const f of [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]) if (f <= nfr) text(wr, String(f), B.x0 + B.fx * (f - .5), B.y0 + (ns - 1) * sy + 27, 21, 'w', .016, null, 'c');
}

// one instrument panel in the band layout: label + fretboard / keyboard / drum pads, with its notes animated
const DRUMPADS = [['kick', [35, 36]], ['snare', [37, 38, 39, 40]], ['hi-hat', [42, 44, 46]], ['tom 1', [48, 50]], ['tom 2', [45, 47]], ['floor', [41, 43]], ['ride', [51, 53, 59]], ['crash', [49, 52, 55, 57]]];
function trackPanel(M, tf, p, tr, T) {
  const [x, y, w, h] = p.rect, wr = t => new Writer(M, t, tf);
  const lw = wr(.4 + (p.track % 6) * .08); const lab = Math.min(18, Math.max(12, h * .2));
  text(lw, tr.name.slice(0, 28), x + 10, y + lab + 2, lab, 'y', .012);
  const top = y + lab + 10, bot = y + h - 8;
  if (tr.kind === 'fret') {
    const ns = tr.tuning.length, maxf = Math.max(12, ...tr.notes.map(n => n.fret || 0)), nfr = maxf <= 12 ? 12 : maxf <= 15 ? 15 : maxf <= 17 ? 17 : maxf <= 19 ? 19 : 24;
    const labelsH = h > 70 ? 16 : 0, sy = Math.max(5, Math.min(22, (bot - top - labelsH) / Math.max(1, ns - 1)));
    const B = { x0: x + 92, y0: top + 2, fx: (w - 112) / nfr, sy };
    const fw = wr(.5 + (p.track % 6) * .08);
    line(fw, [B.x0, B.y0 - 3], [B.x0, B.y0 + (ns - 1) * sy + 3], 5, 'w', .04, null, .5);
    for (let r = 0; r < ns; r++) line(fw, [B.x0 - 30, B.y0 + r * sy], [B.x0 + nfr * B.fx, B.y0 + r * sy], 2.8, 'w', .025, null, .8);
    for (let f = 1; f <= nfr; f++) line(fw, [B.x0 + f * B.fx, B.y0 - 2], [B.x0 + f * B.fx, B.y0 + (ns - 1) * sy + 2], 2.6, 'w', .008, null, .4);
    if (sy >= 9) tr.tuning.slice().reverse().forEach((m, r) => text(fw, NAMES[m % 12], x + 36, B.y0 + r * sy + Math.min(sy * .8, 14) * .4, Math.min(sy * .8, 14), 'w', .01, null, 'l', 2.6));
    if (labelsH) for (const f of [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]) if (f <= nfr) text(fw, String(f), B.x0 + B.fx * (f - .5), B.y0 + (ns - 1) * sy + 16, 13, 'w', .01, null, 'c', 2.6);
    const r = Math.max(3.5, Math.min(9, sy * .42, B.fx * .32)), nw = new Writer(M, 0, tf);
    for (const n of tr.notes) { const q = bbXY(B, ns, n.string, n.fret); nw.note(q[0], q[1], r, 'y', T(n.time) - .01, T(Math.max(n.end, n.time + .1)) - .03); }
  } else if (tr.kind === 'keys') {
    let lo = Math.min(...tr.notes.map(n => n.midi)), hi = Math.max(...tr.notes.map(n => n.midi));
    lo = Math.floor(lo / 12) * 12; let oct = Math.max(2, Math.min(6, Math.ceil((hi + 1 - lo) / 12)));
    const kw = Math.min(40, (w - 30) / (7 * oct)), kh = Math.max(24, Math.min(150, bot - top));
    const kb = { x0: x + 14, y0: top, kw, h: kh, oct, lo };
    keyboard(wr(.5 + (p.track % 6) * .08), kb, .5);
    const nw = new Writer(M, 0, tf), r = Math.max(4, Math.min(9, kw * .3));
    for (const n of tr.notes) { const q = keyXY(kb, n.midi); nw.note(q[0], q[1], r, 'o', T(n.time) - .01, T(Math.max(n.end, n.time + .1)) - .03); }
  } else {
    const pw = wr(.5 + (p.track % 6) * .08), n = DRUMPADS.length, cw = (w - 20) / n, rr = Math.max(8, Math.min(28, (bot - top) * .42, cw * .38));
    const cy = top + rr + 2;
    DRUMPADS.forEach(([nm], i) => { const cx = x + 10 + cw * (i + .5); ring(pw, cx, cy, rr, 'w', .03, null, 3); if (bot - cy - rr > 12) text(pw, nm, cx, Math.min(bot, cy + rr + 15), 13, 'w', .008, null, 'c', 2.6); });
    const nw = new Writer(M, 0, tf);
    for (const q of tr.notes) { const i = DRUMPADS.findIndex(([, ks]) => ks.includes(q.midi)); const k = i < 0 ? (q.midi < 40 ? 0 : 1) : i; nw.note(x + 10 + cw * (k + .5), cy, rr * .72, 'y', T(q.time) - .01, T(q.time + .12)); }
  }
}
