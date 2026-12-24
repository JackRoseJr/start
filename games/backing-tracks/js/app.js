/* Backing Track Video Studio. Produced by Jack Orville Rose Jr */
// Backing Track Video Studio: import → analyse → board preview with sound → MP4 export (single or batch).
import { importFile, canImport, loadAlphaTab } from './importer.js';
import { Renderer } from './chalk.js';
import * as chalkboard from './styles/chalkboard.js';
import THEMES from './styles/themes.js';
import { loadBank, INSTRUMENTS, instrumentFor, renderChunk, makeMix, measureLoudness } from './audio.js';
import { SoundFont } from './sf2.js';
import { LIBS, buildItem } from './library.js';
import { exportMp4, zipBlobs, canExport } from './exporter.js';
import { parseChord } from './analysis.js';
{
const STYLES = { chalkboard };
const AT_URL = 'lib/alphaTab.min.js';
const $ = id => document.getElementById(id);
const cv = $('cv'), status = s => $('status').textContent = s, busy = s => { $('busy').hidden = !s; $('busy').textContent = s || ''; };
const fmt = s => { s = Math.max(0, s); return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

const S = { queue: [], cur: -1, song: null, inst: [], preset: 'classic', panels: [], style: chalkboard, renderer: null, board: null, grain: null, pos: 0, playing: null, exporting: null, bankReady: false };
const deps = { Midi: globalThis.Midi, alphaTab: () => loadAlphaTab(AT_URL) };

// ── styles: every Lemo-Opuscar style as a theme of the same board
const sel = $('style'), cats = {};
for (const [slug, t] of Object.entries(THEMES)) (cats[t.cat] ||= []).push([slug, t]);
for (const [cat, list] of Object.entries(cats).sort()) { const og = document.createElement('optgroup'); og.label = cat; for (const [slug, t] of list.sort((a, b) => a[1].name.localeCompare(b[1].name))) { const o = document.createElement('option'); o.value = slug; o.textContent = t.name; og.append(o); } sel.append(og); }
sel.value = store.get('btvs.style') || 'chalkboard'; if (!THEMES[sel.value]) sel.value = 'chalkboard';
function applyStyle() { const t = THEMES[sel.value]; chalkboard.setTheme({ ...t, name: t.name }); S.board = S.style.background(); S.grain = S.style.grain(); if (S.renderer) { S.renderer.board = S.board; S.renderer.grain = S.grain; rebuild(); S.renderer.full(S.pos); } }
sel.onchange = () => { store.set('btvs.style', sel.value); applyStyle(); };
chalkboard.setTheme(THEMES[sel.value]);

// ── boot
S.board = S.style.background(); S.grain = S.style.grain();
S.renderer = new Renderer(cv, [], S.board, S.grain); S.renderer.full(0);
loadBank('samples/', p => $('libState').textContent = `Loading instruments… ${Math.round(p * 100)}%`)
  .then(() => { S.bankReady = true; $('libState').textContent = 'Instruments ready: piano, guitars, basses, drums, brass, strings, organ, keys.'; refreshButtons(); })
  .catch(e => $('libState').textContent = 'Could not load the instrument samples: ' + e.message);
if (!canExport()) status('This browser cannot export MP4 (needs WebCodecs). Use a recent Chrome or Edge on a computer.');

// ── examples (the Blues Backing Tracks Vol. 2 and Favs Progressions Chopin packs, MIDI and Guitar Pro 3)
fetch('examples/index.json').then(r => r.json()).then(list => {
  const ex = $('example'), groups = {};
  for (const f of list) { const k = /^\d{3} /.test(f) ? 'Blues Backing Tracks Vol. 2' : 'Favs Progressions (Chopin)'; (groups[k] ||= []).push(f); }
  for (const [k, fs] of Object.entries(groups)) { const og = document.createElement('optgroup'); og.label = k; for (const f of fs) { const o = document.createElement('option'); o.value = f; o.textContent = f.replace(/\.(mid|gp3)$/, m => m === '.mid' ? '  (MIDI)' : '  (Guitar Pro)'); og.append(o); } ex.append(og); }
  ex.onchange = async () => { const f = ex.value; if (!f) return; const b = await (await fetch('examples/' + encodeURIComponent(f))).blob(); addFiles([new File([b], f)]); select(S.queue.length - 1); ex.value = ''; };
}).catch(() => $('example').hidden = true);

// ── library: demo songs, progressions and lessons (generated on demand)
const libSel = $('libSel');
for (const [k, L] of Object.entries(LIBS)) { const o = document.createElement('option'); o.value = k; o.textContent = `${L.name} (${L.items.length})`; libSel.append(o); }
let libShown = [];
function libGroups() { const L = LIBS[libSel.value], gs = [...new Set(L.items.map(L.group))]; const g = $('libGroup'); g.textContent = ''; const all = document.createElement('option'); all.value = ''; all.textContent = 'All'; g.append(all); for (const x of gs) { const o = document.createElement('option'); o.value = x; o.textContent = x; g.append(o); } }
function libDraw() {
  const L = LIBS[libSel.value], q = $('libSearch').value.trim().toLowerCase().split(/\s+/).filter(Boolean), grp = $('libGroup').value;
  libShown = L.items.map((it, i) => [it, i]).filter(([it]) => (!grp || L.group(it) === grp) && q.every(w => it.title.toLowerCase().includes(w)));
  const ul = $('libList'); ul.textContent = '';
  for (const [it, i] of libShown.slice(0, 200)) { const li = document.createElement('li'); li.textContent = it.title; li.onclick = () => openLib(libSel.value, i); ul.append(li); }
  $('libCount').textContent = `${libShown.length} of ${L.items.length}` + (libShown.length > 200 ? ' (first 200 listed)' : '');
}
function openLib(lib, i) { let k = S.queue.findIndex(q => q.gen && q.gen.lib === lib && q.gen.i === i); if (k < 0) { addLib([[lib, i]]); k = S.queue.length - 1; } store.set('btvs.last', [lib, i]); return select(k); }
function addLib(list) { for (const [lib, i] of list) S.queue.push({ gen: { lib, i }, name: LIBS[lib].items[i].title.replace(/ · /g, ' - '), state: 'ready', blob: null, audSrc: 'midi', audOff: 0 }); drawQueue(); refreshButtons(); }
libSel.onchange = () => { libGroups(); libDraw(); }; $('libGroup').onchange = libDraw; $('libSearch').oninput = libDraw;
$('libAll').onclick = () => { addLib(libShown.map(([, i]) => [libSel.value, i])); status(`${libShown.length} added to the queue.`); };
libGroups(); libDraw();

// ── import
$('openFiles').onclick = () => $('fileIn').click();
$('openFolder').onclick = () => $('dirIn').click();
$('fileIn').onchange = e => addFiles([...e.target.files]);
$('dirIn').onchange = e => addFiles([...e.target.files]);
const drop = $('drop');
['dragenter', 'dragover'].forEach(k => drop.addEventListener(k, e => { e.preventDefault(); drop.classList.add('on'); }));
['dragleave', 'drop'].forEach(k => drop.addEventListener(k, () => drop.classList.remove('on')));
drop.addEventListener('drop', async e => {
  e.preventDefault(); const out = [];
  const walk = ent => new Promise(res => {
    if (ent.isFile) ent.file(f => { out.push(f); res(); }, () => res());
    else if (ent.isDirectory) { const r = ent.createReader(), all = []; const more = () => r.readEntries(async es => { if (!es.length) { for (const x of all) await walk(x); res(); } else { all.push(...es); more(); } }, () => res()); more(); }
    else res();
  });
  const items = [...e.dataTransfer.items].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
  if (items.length) { for (const it of items) await walk(it); } else out.push(...e.dataTransfer.files);
  addFiles(out);
});
const AUD = /\.(mp3|wav|ogg|m4a|flac)$/i, base = n => n.replace(/\.[^.]+$/, '').toLowerCase();
function addFiles(files) {
  const auds = files.filter(f => AUD.test(f.name));
  if (auds.length && !files.some(f => canImport(f.name)) && S.cur >= 0 && auds.length === 1) { attachAudio(S.queue[S.cur], auds[0]); return; }
  const ok = files.filter(f => canImport(f.name)).sort((a, b) => (a.webkitRelativePath || a.name).localeCompare(b.webkitRelativePath || b.name, undefined, { numeric: true }));
  if (!ok.length) { status('No MIDI or Guitar Pro files found there.'); return; }
  const first = S.queue.length;
  for (const f of ok) { const a = auds.find(x => base(x.name) === base(f.name)); S.queue.push({ file: f, name: f.name.replace(/\.[^.]+$/, ''), state: 'waiting', blob: null, audioFile: a || null, audSrc: a ? 'file' : 'midi', audOff: 0 }); }
  drawQueue(); status(`${ok.length} file${ok.length > 1 ? 's' : ''} added.`);
  if (S.cur < 0) select(first);
}

function drawQueue() {
  const ul = $('queue'); ul.textContent = '';
  S.queue.forEach((q, i) => {
    const li = document.createElement('li'); li.className = i === S.cur ? 'sel' : '';
    const a = document.createElement('div'); const nm = document.createElement('div'); nm.className = 'nm'; nm.textContent = q.name;
    const st = document.createElement('div'); st.className = 'st'; st.textContent = q.state; a.append(nm, st); li.append(a);
    if (q.blob) { const b = document.createElement('button'); b.textContent = 'Save'; b.onclick = ev => { ev.stopPropagation(); save(q.name + '.mp4', q.blob); }; li.append(b); }
    li.onclick = () => { if (!S.exporting) select(i); };
    ul.append(li);
  });
  $('qCount').textContent = S.queue.length ? `${S.queue.filter(q => q.blob).length} of ${S.queue.length} exported` : '';
  refreshButtons();
}
function refreshButtons() {
  const ready = !!S.song && S.bankReady, ex = !!S.exporting;
  $('play').disabled = !ready || ex; $('seek').disabled = !S.song || ex; $('export').disabled = !ready || ex || !canExport();
  $('exportAll').disabled = !S.queue.length || !S.bankReady || ex || !canExport(); $('zipAll').disabled = !S.queue.some(q => q.blob) || ex;
  $('cancel').hidden = !ex;
}

// ── select + analyse
async function select(i) {
  stop(); S.cur = i; drawQueue(); const q = S.queue[i];
  try {
    if (!q.song) { busy('Building ' + (q.file ? q.file.name : q.name) + '…'); q.song = q.gen ? buildItem(q.gen.lib, q.gen.i, globalThis.Midi) : await importFile(q.file, deps); q.state = q.blob ? q.state : 'ready'; }
    S.song = q.song; S.mix = null; S.inst = q.inst || (q.inst = S.song.tracks.map(t => S.sf ? 'soundfont' : instrumentFor(t)));
    S.preset = q.preset || chalkboard.defaultPreset(S.song); $('preset').value = S.preset;
    S.pos = 0; layout(); fillSong(); busy(''); drawQueue();
  } catch (e) { console.error(e); q.state = 'could not read: ' + (e.message || e); busy(''); S.song = null; drawQueue(); status(q.state); }
}
function layout() {
  const saved = store.get('btvs.layout.' + S.preset) || {};
  S.panels = chalkboard.panelsFor(S.song, S.preset).map(p => Object.assign(p, saved[p.id] || {}));
  rebuild(); drawPanelList();
}
function rebuild() { if (!S.song) return; S.renderer.setMarks(S.style.build(S.song, S.panels)); S.renderer.full(S.pos); updateTime(); }
function fillSong() {
  const s = S.song; $('songCard').hidden = false; $('title').value = s.title;
  const NM = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  $('mKey').textContent = NM[s.key.root] + (s.key.minor ? ' minor' : ' major'); $('mTempo').textContent = `${s.tempo} BPM, ${s.meter}, ${s.bars.length} bars`; $('mLen').textContent = fmt(s.end);
  const tb = $('tracks'); tb.textContent = '';
  s.tracks.forEach((t, i) => {
    const tr = document.createElement('tr'), a = document.createElement('td'), b = document.createElement('td'), c = document.createElement('td');
    a.textContent = t.name; const sel = document.createElement('select'); sel.id = 'inst' + i;
    for (const k of INSTRUMENTS.filter(k => k !== 'auto')) { const o = document.createElement('option'); o.value = k; o.textContent = k === 'soundfont' ? 'SoundFont' : k === 'odguitar' ? 'overdrive guitar' : k === 'eguitar' ? 'electric guitar' : k === 'aguitar' ? 'acoustic guitar' : k === 'ebass' ? 'electric bass' : k === 'epiano' ? 'electric piano' : k; sel.append(o); }
    sel.value = S.inst[i]; sel.onchange = () => { S.inst[i] = sel.value; S.mix = null; };
    b.append(sel);
    c.textContent = t.kind === 'fret' ? `${t.tuning.length}-string fretboard` : t.kind === 'keys' ? 'keyboard' : 'drum pads';
    if (i === s.melodyTrack) c.textContent += ' · melody'; if (i === s.bassTrack) c.textContent += ' · bass'; if (i === s.keysTrack) c.textContent += ' · keys';
    tr.append(a, b, c); tb.append(tr);
  });
  $('chart').value = chartText(s);
  $('lessonBox').hidden = !s.lesson;
  if (s.lesson) { $('lessonLevel').textContent = '· ' + s.lesson.level; const ol = $('lessonSteps'); ol.textContent = ''; for (const st of s.lesson.steps) { const li = document.createElement('li'); li.textContent = st; ol.append(li); } }
  const q = S.queue[S.cur]; $('audSrc').value = q.audSrc || 'midi'; $('audOff').value = q.audOff || 0;
  $('audName').textContent = q.audioFile ? 'Recording: ' + q.audioFile.name : 'No recording attached. Drop or attach an MP3 / WAV to play it in the video instead.';
}
$('attach').onclick = () => $('audIn').click();
$('audIn').onchange = e => { if (e.target.files[0] && S.cur >= 0) attachAudio(S.queue[S.cur], e.target.files[0]); };
function attachAudio(q, f) { q.audioFile = f; q.audBuf = null; q.audSrc = 'file'; if (S.queue[S.cur] === q) { $('audSrc').value = 'file'; $('audName').textContent = 'Recording: ' + f.name; } status('Recording attached: ' + f.name); }
$('audSrc').onchange = () => { const q = S.queue[S.cur]; if (q) { q.audSrc = $('audSrc').value; if (q.audSrc === 'file' && !q.audioFile) { status('Attach a recording first.'); $('audIn').click(); } } };
$('audOff').onchange = () => { const q = S.queue[S.cur]; if (q) q.audOff = parseFloat($('audOff').value) || 0; };
// the sound for a stretch of song time: the MIDI render, or the attached recording
async function audioSource() {
  const q = S.queue[S.cur];
  if (q && q.audSrc === 'file' && q.audioFile) {
    if (!q.audBuf) { status('Decoding the recording…'); const ac = new OfflineAudioContext(2, 1, 48000); const b = await ac.decodeAudioData(await q.audioFile.arrayBuffer()); q.audBuf = [b.getChannelData(0), b.numberOfChannels > 1 ? b.getChannelData(1) : b.getChannelData(0)]; status(''); }
    const [L, R] = q.audBuf, off = q.audOff || 0;
    return async (a, b) => { const n = Math.round((b - a) * 48000), i0 = Math.round((a - off) * 48000), oL = new Float32Array(n), oR = new Float32Array(n);
      for (let i = 0; i < n; i++) { const j = i0 + i; if (j >= 0 && j < L.length) { oL[i] = L[j]; oR[i] = R[j]; } } return [oL, oR]; };
  }
  const mix = await getMix(); return (a, b) => renderChunk(S.song, mix, a, b);
}
$('title').onchange = () => { if (S.song) { S.song.title = $('title').value; rebuild(); } };

// chord chart ⇄ text
function chartText(s) {
  const out = []; let cur = null, line = [];
  for (const b of s.bars) { if (b.sec !== cur) { if (line.length) out.push(`${cur || 'Bars'} | ${line.join(' | ')} |`); cur = b.sec; line = []; } line.push(b.chords.map(c => c.ch).join(' ')); }
  if (line.length) out.push(`${cur || 'Bars'} | ${line.join(' | ')} |`);
  return out.join('\n');
}
$('applyChart').onclick = () => {
  const s = S.song; if (!s) return; let bi = 0, bad = [];
  for (const ln of $('chart').value.split('\n')) {
    const parts = ln.split('|'); if (parts.length < 2) continue;
    const label = parts[0].trim();
    for (const cell of parts.slice(1)) {
      const chs = cell.trim().split(/\s+/).filter(Boolean); if (!chs.length) continue; if (bi >= s.bars.length) break;
      const b = s.bars[bi++]; b.sec = label || b.sec;
      const ok = chs.filter(c => parseChord(c)); if (ok.length < chs.length) bad.push(...chs.filter(c => !parseChord(c)));
      if (ok.length) b.chords = ok.slice(0, 2).map((c, j) => ({ t: b.t0 + (b.t1 - b.t0) * j / Math.min(2, ok.length), ch: c }));
    }
  }
  let cur = null, g = []; const groups = [];
  for (const b of s.bars) { if (b.sec !== cur) { cur = b.sec; g = []; groups.push(g); } g.push(b); }
  groups.forEach(g => g.forEach((b, i) => { b.i = i; b.n = g.length; }));
  rebuild(); status(bad.length ? `Applied. Not understood: ${[...new Set(bad)].join(', ')}` : `Chart applied to ${bi} bars.`);
};

// ── layout editing
$('preset').onchange = () => { S.preset = $('preset').value; if (S.cur >= 0) S.queue[S.cur].preset = S.preset; if (S.song) layout(); };
$('resetLayout').onclick = () => { store.set('btvs.layout.' + S.preset, {}); if (S.song) layout(); };
function saveLayout() { const o = {}; for (const p of S.panels) o[p.id] = { dx: p.dx, dy: p.dy, s: p.s, hidden: p.hidden }; store.set('btvs.layout.' + S.preset, o); }
function drawPanelList() {
  const box = $('panels'); box.textContent = '';
  for (const p of S.panels) {
    const l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.checked = !p.hidden; c.id = 'pn-' + p.id;
    c.onchange = () => { p.hidden = !c.checked; saveLayout(); rebuild(); drawOverlay(); };
    l.append(c, ' ' + p.label); box.append(l);
  }
  drawOverlay();
}
let editing = false;
$('editLayout').onclick = () => { editing = !editing; $('editLayout').textContent = editing ? 'Done moving' : 'Move diagrams'; $('ov').classList.toggle('on', editing); drawOverlay(); };
function drawOverlay() {
  const ov = $('ov'); ov.textContent = ''; if (!editing || !S.song) return;
  const k = () => ov.clientWidth / 1920;
  for (const p of S.panels) {
    if (p.hidden) continue;
    const d = document.createElement('div'); d.className = 'pnl'; const lab = document.createElement('span'); lab.textContent = p.label; const hnd = document.createElement('i'); d.append(lab, hnd);
    const place = () => { const s = k(); Object.assign(d.style, { left: (p.rect[0] + p.dx) * s + 'px', top: (p.rect[1] + p.dy) * s + 'px', width: p.rect[2] * p.s * s + 'px', height: p.rect[3] * p.s * s + 'px' }); };
    place(); ov.append(d);
    let mode = null, sx = 0, sy = 0, o = null;
    d.addEventListener('pointerdown', e => { e.preventDefault(); d.setPointerCapture(e.pointerId); mode = e.target === hnd ? 'size' : 'move'; sx = e.clientX; sy = e.clientY; o = { dx: p.dx, dy: p.dy, s: p.s }; });
    d.addEventListener('pointermove', e => {
      if (!mode) return; const s = k(), mx = (e.clientX - sx) / s, my = (e.clientY - sy) / s;
      if (mode === 'move') { p.dx = Math.round(o.dx + mx); p.dy = Math.round(o.dy + my); } else p.s = Math.max(.4, Math.min(2.5, o.s + Math.max(mx / p.rect[2], my / p.rect[3])));
      place();
    });
    d.addEventListener('pointerup', () => { if (mode) { mode = null; saveLayout(); rebuild(); } });
  }
}
addEventListener('resize', () => drawOverlay());

// ── sound settings (EasyMix realism) and the mix
const SL = ['humanize', 'swing', 'dynamics', 'even', 'reverb', 'room'];
const saved = store.get('btvs.sound') || {};
for (const k of SL) { if (saved[k] != null) $(k).value = saved[k]; $(k + 'V').textContent = $(k).value; $(k).oninput = () => { $(k + 'V').textContent = $(k).value; soundChanged(); }; }
for (const k of ['legato', 'compress']) { if (saved[k] != null) $(k).checked = saved[k]; $(k).onchange = soundChanged; }
if (saved.lufs) $('lufs').value = saved.lufs; $('lufs').onchange = soundChanged;
function soundOpts() { const o = {}; for (const k of SL) o[k] = +$(k).value; o.legato = $('legato').checked; o.compress = $('compress').checked; o.lufs = $('lufs').value; return o; }
function soundChanged() { const o = soundOpts(); store.set('btvs.sound', o); S.mix = null; }
$('loadSf').onclick = () => $('sfIn').click();
$('sfIn').onchange = async e => {
  const f = e.target.files[0]; if (!f) return; $('sfName').textContent = 'Reading ' + f.name + '…';
  try { S.sf = new SoundFont(await f.arrayBuffer(), f.name); $('sfName').textContent = `${f.name}: ${S.sf.presets.length} presets, used for every part`; for (const q of S.queue) if (q.inst) q.inst = q.inst.map(k => k === 'mute' ? k : 'soundfont'); if (S.song) { S.inst = S.queue[S.cur].inst; fillSong(); } S.mix = null; }
  catch (err) { $('sfName').textContent = err.message; }
};
async function getMix() {
  if (S.mix && S.mix.song === S.song) return S.mix;
  const o = soundOpts(), m = makeMix(S.song, S.inst, o, S.sf); m.song = S.song;
  if (o.lufs !== 'off') { status('Measuring loudness…'); const L = await measureLoudness(S.song, m); m.gainDb = Math.max(-20, Math.min(12, +o.lufs - L)); }
  S.mix = m; return m;
}

// ── preview playback (audio rendered ahead in chunks)
let actx = null, gen = 0; const ACTIVE = new Set();     // every sound source playing, so a new track always silences the old one
const PRE = chalkboard.PRE, total = () => S.song ? PRE + S.song.end + 2.5 : 0;
function updateTime() { $('time').textContent = `${fmt(S.pos - PRE)} / ${fmt(total() - PRE)}`; $('seek').value = total() ? Math.round(S.pos / total() * 1000) : 0; }
$('seek').oninput = () => { const was = !!S.playing; stop(); S.pos = $('seek').value / 1000 * total(); S.renderer.full(S.pos); updateTime(); if (was) play(); };
$('play').onclick = () => S.playing ? stop() : play();
async function play() {
  if (!S.song || !S.bankReady) return;
  actx = actx || new AudioContext({ sampleRate: 48000 }); await actx.resume();
  const my = ++gen, CH = 8; let next = S.pos; const src = await audioSource(); if (gen !== my) return;
  $('play').textContent = 'Pause'; status('Preparing sound…');
  const sources = []; const P = { start: S.pos, sources, t0: 0 }; S.playing = P;
  const kept = S.kept && S.kept.k === (S.mix || src) && S.kept.song === S.song ? S.kept : (S.kept = { k: S.mix || src, song: S.song, m: new Map() });   // a loop comes round to the same stretch again
  const chunk = async () => {
    const a0 = next, a1 = Math.min(total(), a0 + CH); next = a1; if (a0 >= total()) return null;
    if (a1 <= PRE) return { a0, buf: null };
    const s0 = Math.max(0, a0 - PRE), ck = s0.toFixed(3), [L, R] = kept.m.get(ck) || await src(s0, a1 - PRE); if (kept.m.size < 24) kept.m.set(ck, [L, R]);
    const b = actx.createBuffer(2, L.length, 48000); b.copyToChannel(L, 0); b.copyToChannel(R, 1);
    return { a0: Math.max(a0, PRE), buf: b };
  };
  const sched = c => { if (!c || !c.buf || gen !== my) return; const src = actx.createBufferSource(); src.buffer = c.buf; src.connect(actx.destination); const at = P.t0 + (c.a0 - P.start); const off = Math.max(0, actx.currentTime - at); src.start(Math.max(actx.currentTime, at), off); sources.push(src); ACTIVE.add(src); src.onended = () => ACTIVE.delete(src); };
  const first = await chunk(); if (gen !== my) return;
  P.t0 = actx.currentTime + .12; sched(first); status('');
  let pending = null;
  const tick = () => {
    if (gen !== my) return;
    const t = P.start + (actx.currentTime - P.t0);
    if (t >= total()) { stop(); S.pos = 0; return; }
    if (!pending && next < total() && next - t < 5) pending = chunk().then(c => { sched(c); pending = null; });
    S.renderer.frame(Math.max(t, 0), S.pos); S.pos = Math.max(t, 0); updateTime(); requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function stop() { gen++; for (const s of ACTIVE) try { s.stop(); } catch (e) { } ACTIVE.clear(); if (S.playing) { for (const s of S.playing.sources) try { s.stop(); } catch (e) { } S.playing = null; } $('play').textContent = 'Play'; }

// ── the practice deck under the board (../practice-deck/kit.js), and something on the board from the start
{
  const made = new WeakMap(), chartOf = s => s.bars.map(b => b.sec + b.chords.map(c => c.ch)).join(), deckSong = () => { const s = S.song; if (!s) return null; const h = made.get(s); if (h && h.v && h.r === S.renderer.M) return h.v; const c = chartOf(s); if (h && h.c === c) { h.r = S.renderer.M; return h.v; }
    const sections = []; let cur = null; for (const b of s.bars) if (b.sec !== cur) { cur = b.sec; sections.push({ t: b.t0, name: b.sec || '' }); }
    const v = { id: s.title, title: s.title, dur: s.end, key: s.key, sections, bars: s.bars.map(b => ({ t: b.t0, e: b.t1, n: b.nBeats || (b.beats || []).length || 4, chords: b.chords.map(c => ({ t: c.t, name: c.ch })) })), melody: (s.melodyLine || s.melody || []).map(n => ({ t: n.time, d: (n.end || n.time + (n.duration || .3)) - n.time, m: n.midi })) }; made.set(s, { v, c, r: S.renderer.M }); return v; };
  const go = t => { const was = !!S.playing; stop(); S.pos = t + PRE; S.renderer.full(S.pos); updateTime(); if (was) play(); }, hop = d => { const q = S.queue[S.cur], L = q && q.gen ? q.gen : { lib: libSel.value, i: -d }, n = LIBS[L.lib].items.length, was = !!S.playing; openLib(L.lib, (L.i + d + n) % n).then(() => was && play()); }, looks = () => [...sel.options].map(o => o.value);
  Practice.attach({ id: 'backing-tracks', pic: $('stage'), song: deckSong, pos: () => S.pos - PRE, playing: () => !!S.playing, play, pause: stop, seek: go, next: () => hop(1), prev: () => hop(-1), look: d => { const K = looks(); sel.value = K[(K.indexOf(sel.value) + d + K.length) % K.length]; sel.onchange(); } });
  addEventListener('keydown', e => { if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); Practice.deck.toggle(); } });
  const last = store.get('btvs.last'), first = Object.keys(LIBS)[0]; (async () => { await (last && LIBS[last[0]] && LIBS[last[0]].items[last[1]] ? openLib(...last) : openLib(first, 1)); if (S.song && !S.playing) { S.pos = PRE + S.song.bars[0].t0 + .02; S.renderer.full(S.pos); updateTime(); } })();
}
globalThis.__renderer = S.renderer; globalThis.__song = () => S.song; globalThis.__pick = () => pickConfig(S.song, S.renderer.M); globalThis.__seek = t => { stop(); S.pos = t; S.renderer.full(t); updateTime(); };   // used by automated checks

// ── export
let abort = null;
const bar = p => $('bar').firstElementChild.style.width = (p * 100).toFixed(1) + '%';
// export settings: Auto measures this computer, then picks size and frame rate so a video takes about 5 minutes
const CONFIGS = [[1, 30], [2 / 3, 30], [2 / 3, 24], [.5, 24], [.5, 20], [.5, 15], [.4, 12], [.4, 10], [.4, 8]];
async function pickConfig(song, marks) {
  const v = $('quality').value; if (v !== 'auto') { const [h, f] = v.split('-').map(Number); return [h / 1080, f]; }
  const total = PRE + song.end + 2.5, budget = 270;                  // seconds, leaving headroom under 5 minutes
  for (const [k, fps] of CONFIGS) {
    const c = document.createElement('canvas'), R = new Renderer(c, marks, S.board, S.grain, k), t0 = PRE + song.end * .35;
    R.full(t0); const st = performance.now(); for (let i = 1; i <= 20; i++) R.frame(t0 + i / fps, t0 + (i - 1) / fps);
    const per = (performance.now() - st) / 20 + 6 * k * k;            // drawing + encoding
    const est = total * fps * per / 1000 + song.end * .04;            // + audio rendering
    if (est <= budget || k === .4 && fps === 8) return [k, fps, est];
  }
}
async function exportCurrent() {
  const q = S.queue[S.cur]; stop(); abort = new AbortController(); S.exporting = q; q.state = 'exporting 0%'; drawQueue();
  const t0 = performance.now();
  try {
    status('Measuring export speed…');
    const [scale, fps, est] = await pickConfig(S.song, S.renderer.M);
    const ec = document.createElement('canvas'), ER = new Renderer(ec, S.renderer.M, S.board, S.grain, scale);
    status(`Exporting at ${Math.round(1080 * scale)}p, ${fps} fps${est ? ' (about ' + fmt(est) + ')' : ''}…`);
    const src = await audioSource();
    const blob = await exportMp4({ song: S.song, audio: src, canvas: ec, pre: PRE, fps, Mp4Muxer: globalThis.Mp4Muxer, signal: abort.signal,
      draw: (t, tp) => { ER.frame(t, tp); if (Math.floor(t / 3) !== Math.floor((tp ?? -9) / 3)) S.renderer.full(t); },
      onProgress: p => { bar(p); const el = (performance.now() - t0) / 1000; q.state = `exporting ${Math.round(p * 100)}%`; status(`Exporting ${q.name}: ${Math.round(p * 100)}%${p > .02 ? ', about ' + fmt(el / p - el) + ' left' : ''}`); if (Math.random() < .2) drawQueue(); } });
    q.blob = blob; q.exportInfo = `${Math.round(1080 * scale)}p ${fps}fps`; globalThis.__lastBlob = blob; q.state = `done · ${(blob.size / 1048576).toFixed(1)} MB`; status(`${q.name}.mp4 is ready (${(blob.size / 1048576).toFixed(1)} MB).`);
    return blob;
  } catch (e) { q.state = e.message === 'Export cancelled' ? 'cancelled' : 'export failed: ' + e.message; status(q.state); console.error(e); return null; }
  finally { S.exporting = null; S.renderer.full(S.pos); drawQueue(); }
}
$('export').onclick = async () => { const b = await exportCurrent(); if (b) save(S.queue[S.cur].name + '.mp4', b); };
$('exportAll').onclick = async () => {
  for (let i = 0; i < S.queue.length; i++) {
    if (S.queue[i].blob) continue; await select(i); if (!S.song) continue;
    const b = await exportCurrent(); if (!b && abort && abort.signal.aborted) break;
  }
  status(`Batch finished: ${S.queue.filter(q => q.blob).length} of ${S.queue.length} videos ready. Save them one by one or as a ZIP.`);
};
$('cancel').onclick = () => abort && abort.abort();
$('zipAll').onclick = async () => { status('Packing ZIP…'); const z = await zipBlobs(S.queue.filter(q => q.blob).map(q => ({ name: q.name + '.mp4', blob: q.blob }))); save('backing-track-videos.zip', z); };
let dl = null;
async function save(name, blob) {
  try {
    dl = dl || (globalThis.claude && await claude.use('downloads'));
    if (dl) { await dl.save({ filename: name, data: blob }); status(`Saved ${name}.`); return; }
  } catch (e) { if (e && e.code === 'declined') { status('Save cancelled.'); return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  status(`Saved ${name} to your downloads.`);
}
}
