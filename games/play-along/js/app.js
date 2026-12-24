/* Play-Along Studio. Produced by Jack Orville Rose Jr */
/* Play-Along Studio: UI wiring (import, batch, song settings, preview, layout editor, export). */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const S = { songs: [], cur: null, sheets: [], theme: 'papercut', layout: null, layoutMode: 'default', editing: false, outputs: [], playing: null, busy: false };
  const store = { get(k, d) { try { const v = localStorage.getItem('pas.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('pas.' + k, JSON.stringify(v)); } catch (e) { } } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const status = (t, bad) => { $('status').textContent = t || ''; $('status').classList.toggle('bad', !!bad); };
  // show any unexpected error on the page instead of failing silently
  window.addEventListener('error', e => status('Error: ' + (e.message || e.error), true));
  window.addEventListener('unhandledrejection', e => status('Error: ' + (e.reason && e.reason.message || e.reason), true));
  const pv = $('preview'), pctx = pv.getContext('2d');

  // ---------- init ----------
  VP.THEMES.forEach(t => $('fTheme').insertAdjacentHTML('beforeend', `<option value="${t.id}">${t.num ? t.num + ' · ' : '★ '}${esc(t.name)}${t.id === 'papercut' ? ' (default)' : ''}</option>`));
  VP.POLISH.forEach(p => $('fPolish').insertAdjacentHTML('beforeend', `<option value="${p.id}">${esc(p.name)}</option>`));
  S.theme = store.get('theme', 'papercut'); $('fTheme').value = S.theme;
  S.layout = store.get('layout', null) || VP.defaultLayout(); S.layoutMode = store.get('layoutMode', 'default');
  ['fRes', 'fFps', 'fBitrate'].forEach(id => { const v = store.get(id + '2', null); if (v) $(id).value = v; $(id).addEventListener('change', () => { store.set(id + '2', $(id).value); encInfo(); }); });
  S.textScale = store.get('textScale', 115); $('fTextScale').value = S.textScale; $('tsVal').textContent = S.textScale + '%';
  $('fTextScale').addEventListener('input', () => { S.textScale = +$('fTextScale').value; $('tsVal').textContent = S.textScale + '%'; store.set('textScale', S.textScale); rebuild(); });
  $('btnReset').addEventListener('click', () => { if (!confirm('Reset everything? This clears your song list, the library songs you added, your layouts and all settings.')) return; stopPlay(); try { Object.keys(localStorage).filter(k => k.startsWith('pas.')).forEach(k => localStorage.removeItem(k)); } catch (e) { } location.reload(); });
  encInfo();
  async function encInfo() {
    const w = +$('fRes').value, h = w === 1920 ? 1080 : 720, i = await VP.encoderInfo(w, h, +$('fFps').value, +$('fBitrate').value);
    $('encInfo').textContent = i ? `Fast export: ${i.video.name} video${i.audio ? ' + ' + i.audio.name + ' audio' : ''} in MP4.` + ('showSaveFilePicker' in window ? ' Long videos stream straight to disk.' : '') : 'This browser has no WebCodecs: export records the preview in real time (use Chrome or Edge for fast MP4 export).';
  }

  // ---------- import ----------
  const drop = $('drop');
  // accept drops anywhere on the page (a file dropped outside the box would otherwise open in the tab)
  ['dragenter', 'dragover'].forEach(e => window.addEventListener(e, ev => { if (ev.dataTransfer && [...ev.dataTransfer.types].includes('Files')) { ev.preventDefault(); drop.classList.add('over'); } }));
  ['dragleave', 'dragend'].forEach(e => window.addEventListener(e, ev => { if (!ev.relatedTarget) drop.classList.remove('over'); }));
  window.addEventListener('drop', async ev => {
    if (!ev.dataTransfer || ![...ev.dataTransfer.types].includes('Files')) return;
    ev.preventDefault(); drop.classList.remove('over'); const files = [];
    const walk = async entry => {
      if (entry.isFile) await new Promise(r => entry.file(f => { files.push(f); r(); }, r));
      else if (entry.isDirectory) { const rd = entry.createReader(); let batch; do { batch = await new Promise(r => rd.readEntries(r, () => r([]))); for (const e of batch) await walk(e); } while (batch.length); }
    };
    try {
      const items = [...(ev.dataTransfer.items || [])].filter(i => i.kind === 'file').map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
      const plain = [...ev.dataTransfer.files];
      if (items.length) for (const it of items) await walk(it);
      if (!files.length) files.push(...plain);
    } catch (e) { files.push(...ev.dataTransfer.files); }
    addFiles(files);
  });
  $('inFiles').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
  $('inFolder').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
  $('ex1').addEventListener('click', () => loadExample('0081 Nocturne Op. 9 No. 2 Changes Jazz Trio - Eb Major'));
  $('ex2').addEventListener('click', () => loadExample('0095 Prelude Op. 28 No. 4 in E minor Changes Metal - E Minor'));
  async function loadExample(base) {
    try {
      status('Loading example…');
      const get = async (path, name) => { const r = await fetch(path); if (!r.ok) throw new Error(path); return new File([await r.blob()], name); };
      const enc = encodeURIComponent;
      const files = await Promise.all([get(`examples/${enc(base)}.gp3`, base + '.gp3'), get(`examples/${enc(base)}.mid`, base + '.mid'), get(`examples/${enc(base)}.mp3`, base + '.mp3'), get('examples/Song%20Sheet.txt', 'Song Sheet.txt')]);
      await addFiles(files);
    } catch (e) { status('Examples need the page to be served over http(s) (e.g. GitHub Pages), not opened as a local file.'); }
  }

  async function kindOf(f) {
    const ext = f.name.includes('.') ? f.name.split('.').pop().toLowerCase() : '';
    if (/^(gp|gp3|gp4|gp5|gpx)$/.test(ext)) return 'gp';
    if (/^(mid|midi|smf|kar)$/.test(ext)) return 'mid';
    if (ext === 'txt') return 'txt';
    if (VP.isAudioFile(f.name) || /^audio\//.test(f.type)) return 'audio';
    if (/^(json|ds_store|ini|db|jpg|jpeg|png|pdf|zip)$/.test(ext) || f.name.startsWith('.')) return null;
    try {   // unknown or missing extension: look at the first bytes
      const h = new Uint8Array(await f.slice(0, 96).arrayBuffer()), str = String.fromCharCode(...h);
      if (str.startsWith('MThd')) return 'mid';
      if (str.includes('GUITAR PRO') || str.startsWith('BCFZ') || str.startsWith('BCFS') || (str.startsWith('PK') && str.includes('Content/'))) return 'gp';
      if (str.startsWith('ID3') || (h[0] === 0xff && (h[1] & 0xe0) === 0xe0) || str.startsWith('RIFF') || str.startsWith('OggS') || str.startsWith('fLaC')) return 'audio';
    } catch (e) { }
    return null;
  }
  async function addFiles(files) {
    if (!files || !files.length) { status('No files were received. Pick Guitar Pro (.gp3/.gp4/.gp5/.gpx/.gp) or MIDI (.mid) files.', true); return; }
    const groups = new Map(); let skipped = 0;
    for (const f of files) {
      const name = f.name, base = name.replace(/\.[^.]+$/, ''), key = base.toLowerCase().trim();
      const kind = await kindOf(f); if (!kind) { skipped++; continue; }
      const ext = kind === 'gp' ? 'gp' : kind === 'mid' ? 'mid' : kind === 'txt' ? 'txt' : 'audio';
      if (ext === 'txt') { const text = await f.text(); const sh = VP.parseSheets(text); if (sh.length) { const credit = (text.split('\n').slice(0, 6).find(l => /composed|produced|written|arranged/i.test(l)) || '').trim(); sh.forEach(x => x.credit = credit); S.sheets.push(...sh); status(`Song sheet: ${sh.length} songs`); } continue; }
      const g = groups.get(key) || { name: base, files: {} }; groups.set(key, g);
      if (ext === 'gp') g.files.gp = f; else if (ext === 'mid') g.files.mid = f; else g.files.audio = f;
    }
    let added = 0;
    for (const [key, g] of groups) {
      let entry = S.songs.find(s => s.key === key);
      if (!entry) { if (!g.files.gp && !g.files.mid) { const other = S.songs.find(s => s.key === key); if (!other) { pendingAudio.set(key, g.files.audio); continue; } } entry = { key, name: g.name, files: {}, opts: { offset: 0, cap: 0, melody: 'auto', polish: 'real', polishRec: false, human: 35 }, status: '' }; S.songs.push(entry); added++; }
      Object.assign(entry.files, g.files); if (!entry.files.audio && pendingAudio.has(key)) entry.files.audio = pendingAudio.get(key);
      entry.song = null; entry.mix = null;
    }
    S.songs.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    renderSongs();
    if (!S.cur && S.songs.length) selectSong(S.songs[0]); else if (S.cur && S.sheets.length) { S.cur.song = null; selectSong(S.cur); }
    if (added) status(`${added} song${added > 1 ? 's' : ''} added.` + (skipped ? ` ${skipped} other file${skipped > 1 ? 's' : ''} skipped.` : ''));
    else if (!S.songs.length) status(pendingAudio.size ? 'Audio received, but no Guitar Pro or MIDI file with the same name. Add the tab or MIDI too.' : 'None of those files is a Guitar Pro or MIDI file.', true);
  }
  const pendingAudio = new Map();

  function renderSongs() {
    $('songCount').textContent = S.songs.length ? `(${S.songs.length})` : '';
    $('songs').innerHTML = S.songs.length ? S.songs.map((s, i) => `<li data-i="${i}" class="${s === S.cur ? 'sel' : ''}"><span class="nm" title="${esc(s.name)}">${esc(s.name)}</span><span class="tags">${s.custom ? 'YOUR PROGRESSION' : s.gen ? 'LIBRARY · ' + esc(VP.LIB.cats.find(c => c.id === s.gen.cat).short.toUpperCase()) : [s.files.gp ? 'TAB' : '', s.files.mid ? 'MIDI' : '', s.files.audio ? 'AUDIO' : '', sheetFor(s) ? 'SHEET' : ''].filter(Boolean).join(' · ')}</span>${s.status ? `<span class="st">${esc(s.status)}</span>` : ''}</li>`).join('') : '<li class="empty">No songs yet.</li>';
    const any = S.songs.length > 0; $('btnExport').disabled = !any; $('btnExportAll').disabled = S.songs.length < 1;
  }
  $('songs').addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) selectSong(S.songs[+li.dataset.i]); });

  function sheetFor(entry) {
    if (!S.sheets.length) return null;
    const m = /^(\d{1,4})\b/.exec(entry.name); if (m) { const n = parseInt(m[1], 10); const s = S.sheets.find(x => parseInt(x.num, 10) === n); if (s) return s; }
    const nm = entry.name.toLowerCase(); return S.sheets.find(x => nm.includes(x.title.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim().split(' - ')[0])) || null;
  }


  function retune(e, tonic) { if (e.custom) e.custom.tonic = tonic; else e.opts.tonic = tonic; e.song = null; e.mix = null; e.synth = null; }
  $('fKey').addEventListener('change', () => { const e = S.cur; if (!e) return; stopPlay(); retune(e, +$('fKey').value); selectSong(e); });
  // ---------- built-in library ----------
  const LIBPAGE = 25; let libPage = 0;
  VP.LIB.cats.forEach(c => $('libCat').insertAdjacentHTML('beforeend', `<option value="${c.id}">${esc(c.name)} (${c.id === 'andalusian' || c.lesson || /blues|bluegrass|jazz/.test(c.id) ? 500 : 50})</option>`));
  $('libCat').value = store.get('libCat', 'andalusian');
  VP.SHARP.forEach((n, i) => $('libKey').insertAdjacentHTML('beforeend', `<option value="${i}">${n}${VP.FLAT[i] !== n ? ' / ' + VP.FLAT[i] : ''}</option>`));
  S.libKey = store.get('libKey', ''); $('libKey').value = S.libKey;
  $('libKey').addEventListener('change', () => { S.libKey = $('libKey').value; store.set('libKey', S.libKey); stopPlay();
    S.songs.forEach(e => { if (e.gen && VP.LIB.canTranspose(e.gen.cat)) retune(e, S.libKey === '' ? undefined : +S.libKey); });
    if (S.cur && S.cur.gen) selectSong(S.cur); status(S.libKey === '' ? 'Library songs are back in their original keys.' : `Library songs now play in ${VP.SHARP[+S.libKey]} (chord lessons keep their shapes).`); });
  function libMatches() {
    const list = VP.LIB.list($('libCat').value), q = $('libSearch').value.trim().toLowerCase().split(/\s+/).filter(Boolean), lv = $('libLevel').value;
    return list.filter(m => (!lv || m.level === lv) && q.every(w => (m.name + ' ' + m.key + ' ' + m.style + ' ' + (m.tags || []).join(' ')).toLowerCase().includes(w)));
  }
  function renderLib() {
    const all = libMatches(), pages = Math.max(1, Math.ceil(all.length / LIBPAGE)); libPage = Math.min(libPage, pages - 1);
    const items = all.slice(libPage * LIBPAGE, (libPage + 1) * LIBPAGE);
    $('libCount').textContent = `(${all.length})`; $('libPage').textContent = `${libPage + 1} / ${pages}`;
    $('libList').innerHTML = items.length ? items.map(m => `<li data-n="${m.n}"><span class="code">${m.code}</span><span class="nm" title="${esc(m.title)}">${esc(m.title)}</span><button class="add" data-add="${m.n}" title="Add to Songs" aria-label="Add ${esc(m.title)} to Songs">+</button><span class="meta">${esc([m.key, m.style, m.level, (m.tags || [])[0]].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(' · '))}</span></li>`).join('') : '<li class="empty">Nothing matches.</li>';
    $('libAddAll').textContent = `Add all ${all.length} matches`;
  }
  function libEntry(cat, n) {
    const m = VP.LIB.list(cat)[n], key = 'lib:' + cat + ':' + n;
    let e = S.songs.find(x => x.key === key);
    if (!e) { e = { key, name: m.name, gen: { cat, n }, files: {}, opts: { offset: 0, cap: 0, melody: 'auto', polish: 'real', polishRec: false, human: 35, tonic: S.libKey !== '' && VP.LIB.canTranspose(cat) ? +S.libKey : undefined }, status: '' }; S.songs.push(e); }
    return e;
  }
  $('libCat').addEventListener('change', () => { store.set('libCat', $('libCat').value); libPage = 0; renderLib(); });
  $('libSearch').addEventListener('input', () => { libPage = 0; renderLib(); });
  $('libLevel').addEventListener('change', () => { libPage = 0; renderLib(); });
  $('libPrev').addEventListener('click', () => { libPage = Math.max(0, libPage - 1); renderLib(); });
  $('libNext').addEventListener('click', () => { libPage++; renderLib(); });
  $('libList').addEventListener('click', ev => {
    const cat = $('libCat').value, add = ev.target.closest('[data-add]');
    if (add) { libEntry(cat, +add.dataset.add); renderSongs(); status('Added to Songs.'); return; }
    const li = ev.target.closest('li[data-n]'); if (!li) return;
    const e = libEntry(cat, +li.dataset.n); renderSongs(); selectSong(e);
  });
  $('libAddAll').addEventListener('click', () => { const all = libMatches(); all.forEach(m => libEntry($('libCat').value, m.n)); renderSongs(); status(`${all.length} added to Songs. Export all makes a video of each.`); });
  renderLib();


  // ---------- progression builder ----------
  const KINDS = [['intro', 'Intro (band only)'], ['melody', 'Melody'], ['you', 'Your solo'], ['backing', 'Backing only'], ['outro', 'Outro (ending)']];
  S.b = store.get('builder', null) || VP.LIB.presetSpec(VP.LIB.presets[0], 9, 'rumba');
  let bSel = { s: 1, b: 0 };
  VP.SHARP.forEach((n, i) => $('bKey').insertAdjacentHTML('beforeend', `<option value="${i}">${n}${VP.FLAT[i] !== n ? ' / ' + VP.FLAT[i] : ''}</option>`));
  Object.entries(VP.LIB.STYLES).forEach(([id, st]) => $('bStyle').insertAdjacentHTML('beforeend', `<option value="${id}">${esc(st.name)} (${st.meter.join('/')})</option>`));
  VP.LIB.presets.forEach(p => $('bPreset').insertAdjacentHTML('beforeend', `<option>${esc(p)}</option>`));
  const bStore = () => store.set('builder', S.b), mine = () => store.get('mine', {});
  function chordOk(tok) { return !!VP.LIB.chordName(tok, S.b.tonic, VP.keyInfo(S.b.tonic, S.b.minor).flats); }
  function renderMine() { const m = mine(); $('bMine').innerHTML = '<option value="">My progressions…</option>' + Object.keys(m).sort().map(k => `<option>${esc(k)}</option>`).join(''); }
  function renderBuilder(focus) {
    const b = S.b; $('bTitle').value = b.title; $('bKey').value = String(b.tonic); $('bMode').value = b.minor ? '1' : '0'; $('bStyle').value = b.style; $('bBpm').value = b.bpm || '';
    $('bPalette').innerHTML = VP.LIB.diatonic(b.tonic, b.minor).map(c => `<span class="chip" draggable="true" data-ch="${esc(c.name)}" title="Click to put it in the selected bar, or drag it onto a bar">${esc(c.name)}<small>${esc(c.roman)}</small></span>`).join('');
    $('bTimeline').innerHTML = b.sections.map((sec, si) => `<div class="sec k-${sec.kind}" data-s="${si}"><div class="sh"><input class="sname" data-s="${si}" value="${esc(sec.name)}" aria-label="Section name"><select class="skind" data-s="${si}" aria-label="Section type">${KINDS.map(([k, l]) => `<option value="${k}" ${k === sec.kind ? 'selected' : ''}>${l}</option>`).join('')}</select><button data-act="left" data-s="${si}" title="Move left">‹</button><button data-act="right" data-s="${si}" title="Move right">›</button><button data-act="dup" data-s="${si}" title="Duplicate">⧉</button><button data-act="del" data-s="${si}" title="Delete section">×</button></div>
      <div class="bars">${sec.bars.map((c, bi) => `<div class="bc ${bSel.s === si && bSel.b === bi ? 'sel' : ''} ${String(c).trim() && String(c).trim().split(/\s+/).some(t => !chordOk(t)) ? 'bad' : ''}" data-s="${si}" data-b="${bi}"><span class="bn">${bi + 1}</span><input data-s="${si}" data-b="${bi}" value="${esc(c)}" spellcheck="false" aria-label="${esc(sec.name)} bar ${bi + 1}"></div>`).join('')}</div>
      <div class="bbtns"><button data-act="addbar" data-s="${si}">+ bar</button><button data-act="rmbar" data-s="${si}">− bar</button><button data-act="add4" data-s="${si}">+4</button><span class="hint">${sec.bars.length} bars</span></div></div>`).join('');
    if (focus) { const el = $('bTimeline').querySelector(`input[data-s="${bSel.s}"][data-b="${bSel.b}"]`); if (el) el.focus(); }
  }
  function setBar(si, bi, val, append) { const sec = S.b.sections[si]; if (!sec) return; sec.bars[bi] = append && String(sec.bars[bi]).trim() ? (String(sec.bars[bi]).trim() + ' ' + val).split(/\s+/).slice(-4).join(' ') : val; bStore(); }
  function shiftTok(tok, d, flats) {
    const m = /^([A-G][b#♭♯]?)([^/]*)(?:\/([A-G][b#♭♯]?))?$/.exec(tok); if (!m || !VP.parseChord(tok.split('/')[0])) return tok;
    const pc = n => VP.parseChord(n).root, nm2 = p => (flats ? VP.FLAT : VP.SHARP)[((p % 12) + 12) % 12];
    return nm2(pc(m[1]) + d) + m[2] + (m[3] ? '/' + nm2(pc(m[3]) + d) : '');
  }
  ['bTitle', 'bKey', 'bMode', 'bStyle', 'bBpm'].forEach(id => $(id).addEventListener('change', () => { const b = S.b; b.title = $('bTitle').value || 'My progression';
    const nk = +$('bKey').value, d = nk - b.tonic, mi = $('bMode').value === '1';
    if (id === 'bKey' && d) { const flats = VP.keyInfo(nk, mi).flats; b.sections.forEach(sec => { sec.bars = sec.bars.map(c => String(c).split(/\s+/).map(t => shiftTok(t, d, flats)).join(' ')); }); }
    b.tonic = nk; b.minor = $('bMode').value === '1'; b.style = $('bStyle').value; b.bpm = +$('bBpm').value || 0; bStore(); renderBuilder(); }));
  $('bPreset').addEventListener('change', () => { if (!$('bPreset').value) return; S.b = VP.LIB.presetSpec($('bPreset').value, S.b.tonic, null); $('bPreset').value = ''; bSel = { s: 1, b: 0 }; bStore(); renderBuilder(); });
  $('bTimeline').addEventListener('focusin', ev => { const t = ev.target; if (t.dataset.b != null) { bSel = { s: +t.dataset.s, b: +t.dataset.b }; $('bTimeline').querySelectorAll('.bc').forEach(x => x.classList.toggle('sel', x.dataset.s === t.dataset.s && x.dataset.b === t.dataset.b)); } });
  $('bTimeline').addEventListener('input', ev => { const t = ev.target; if (t.dataset.b != null) { setBar(+t.dataset.s, +t.dataset.b, t.value); const cell = t.parentElement; cell.classList.toggle('bad', !!t.value.trim() && t.value.trim().split(/\s+/).some(x => !chordOk(x))); } else if (t.classList.contains('sname')) { S.b.sections[+t.dataset.s].name = t.value; bStore(); } });
  $('bTimeline').addEventListener('change', ev => { const t = ev.target; if (t.classList.contains('skind')) { S.b.sections[+t.dataset.s].kind = t.value; bStore(); renderBuilder(); } });
  $('bTimeline').addEventListener('keydown', ev => { const t = ev.target; if (t.dataset.b == null || !['Enter', 'Tab'].includes(ev.key) || ev.shiftKey) return; if (ev.key === 'Enter') { ev.preventDefault(); const sec = S.b.sections[+t.dataset.s]; bSel = +t.dataset.b + 1 < sec.bars.length ? { s: +t.dataset.s, b: +t.dataset.b + 1 } : { s: Math.min(S.b.sections.length - 1, +t.dataset.s + 1), b: 0 }; renderBuilder(true); } });
  $('bTimeline').addEventListener('click', ev => {
    const t = ev.target.closest('button[data-act]'); if (!t) return; const si = +t.dataset.s, secs = S.b.sections, sec = secs[si];
    const act = t.dataset.act;
    if (act === 'addbar') sec.bars.push(sec.bars[sec.bars.length - 1] || ''); else if (act === 'add4') sec.bars.push(...sec.bars.slice(-4).concat(['', '', '', '']).slice(0, 4));
    else if (act === 'rmbar' && sec.bars.length > 1) sec.bars.pop(); else if (act === 'del' && secs.length > 1) secs.splice(si, 1);
    else if (act === 'dup') secs.splice(si + 1, 0, JSON.parse(JSON.stringify(sec))); else if (act === 'left' && si > 0) secs.splice(si - 1, 0, secs.splice(si, 1)[0]); else if (act === 'right' && si < secs.length - 1) secs.splice(si + 1, 0, secs.splice(si, 1)[0]);
    bStore(); renderBuilder();
  });
  $('bPalette').addEventListener('click', ev => { const c = ev.target.closest('.chip'); if (!c) return; const sec = S.b.sections[bSel.s]; if (!sec) return; setBar(bSel.s, bSel.b, c.dataset.ch, ev.shiftKey);
    if (!ev.shiftKey) bSel = bSel.b + 1 < sec.bars.length ? { s: bSel.s, b: bSel.b + 1 } : { s: Math.min(S.b.sections.length - 1, bSel.s + 1), b: bSel.s + 1 < S.b.sections.length ? 0 : bSel.b }; renderBuilder(); });
  $('bPalette').addEventListener('dragstart', ev => { const c = ev.target.closest('.chip'); if (c) { ev.dataTransfer.setData('text/plain', c.dataset.ch); ev.dataTransfer.effectAllowed = 'copy'; } });
  $('bTimeline').addEventListener('dragover', ev => { const c = ev.target.closest('.bc'); if (c && ![...ev.dataTransfer.types].includes('Files')) { ev.preventDefault(); c.classList.add('over'); } });
  $('bTimeline').addEventListener('dragleave', ev => { const c = ev.target.closest('.bc'); if (c) c.classList.remove('over'); });
  $('bTimeline').addEventListener('drop', ev => { const c = ev.target.closest('.bc'); if (!c || [...ev.dataTransfer.types].includes('Files')) return; ev.preventDefault(); ev.stopPropagation(); const v = ev.dataTransfer.getData('text/plain'); if (v) { bSel = { s: +c.dataset.s, b: +c.dataset.b }; setBar(bSel.s, bSel.b, v, ev.shiftKey); renderBuilder(); } });
  $('bAddSec').addEventListener('click', () => { S.b.sections.push({ name: 'Section ' + (S.b.sections.length + 1), kind: 'melody', bars: ['', '', '', ''] }); bSel = { s: S.b.sections.length - 1, b: 0 }; bStore(); renderBuilder(true); });
  $('bCreate').addEventListener('click', () => {
    try { const spec = JSON.parse(JSON.stringify(S.b)); VP.LIB.customData(spec);
      const e = { key: 'custom:' + Date.now(), name: spec.title, custom: spec, files: {}, opts: { offset: 0, cap: 0, melody: 'auto', polish: 'real', polishRec: false, human: 35 }, status: '' };
      S.songs.push(e); renderSongs(); selectSong(e); $('bMsg').textContent = `"${spec.title}" added to Songs. Press play, or Export MP4.`; window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) { $('bMsg').textContent = 'Could not build it: ' + err.message; }
  });
  $('bSaveMine').addEventListener('click', () => { const m = mine(); m[S.b.title] = JSON.parse(JSON.stringify(S.b)); store.set('mine', m); renderMine(); $('bMine').value = S.b.title; $('bMsg').textContent = `Saved "${S.b.title}" in this browser.`; });
  $('bMine').addEventListener('change', () => { const m = mine()[$('bMine').value]; if (m) { S.b = JSON.parse(JSON.stringify(m)); bSel = { s: 0, b: 0 }; bStore(); renderBuilder(); } });
  $('bDelMine').addEventListener('click', () => { const k = $('bMine').value; if (!k) return; const m = mine(); delete m[k]; store.set('mine', m); renderMine(); });
  $('bExport').addEventListener('click', () => download(new Blob([JSON.stringify(S.b, null, 1)], { type: 'application/json' }), safe(S.b.title) + '.progression.json'));
  $('bImport').addEventListener('change', async ev => { try { const j = JSON.parse(await ev.target.files[0].text()); if (!Array.isArray(j.sections)) throw 0; S.b = j; bStore(); renderBuilder(); $('bMsg').textContent = 'Progression loaded.'; } catch (e) { $('bMsg').textContent = 'That file is not a progression.'; } ev.target.value = ''; });
  renderBuilder(); renderMine();

  // ---------- loading a song ----------
  async function ensureSong(entry) {
    if (entry.song) return entry.song;
    entry.status = 'loading…'; renderSongs();
    let song;
    if (entry.custom) {
      song = VP.LIB.customSong(entry.custom); song.title = entry.opts.title || entry.custom.title;
      entry.credits = entry.opts.credits || [`Your progression · ${song.libMeta.style} · key of ${song.libMeta.key}`];
      if (song.warnings && song.warnings.length) status('Skipped chords it could not read: ' + song.warnings.slice(0, 4).join(', '), true);
      entry.song = song; entry.status = ''; renderSongs(); return song;
    }
    if (entry.gen) {
      song = VP.LIB.song(entry.gen.cat, entry.gen.n, { tonic: entry.opts.tonic }); const m = song.libMeta;
      song.title = entry.opts.title || m.title; entry.credits = entry.opts.credits || [`${m.code} · ${m.style} · key of ${m.key}`, 'Play-Along Studio built-in library'];
      entry.song = song; entry.status = ''; renderSongs(); return song;
    }
    if (entry.files.gp) {
      song = VP.load(await entry.files.gp.arrayBuffer(), entry.files.gp.name);
      if (entry.files.mid) { try { VP.mergeTiming(song, VP.load(await entry.files.mid.arrayBuffer(), entry.files.mid.name)); } catch (e) { console.warn(e); } }
    } else song = VP.load(await entry.files.mid.arrayBuffer(), entry.files.mid.name);
    const sh = sheetFor(entry);
    if (sh) { song.applySheet(sh); song.indexSections(); song.buildMelody(); entry.sheet = sh; }
    song.title = entry.opts.title || cleanTitle(entry.name, sh);
    entry.credits = entry.opts.credits || [sh && sh.credit ? sh.credit : (song.artist ? 'Music: ' + song.artist : ''), ''].filter(Boolean);
    if (entry.files.audio && !entry.audio) {
      entry.status = 'decoding audio…'; renderSongs();
      try { entry.audio = await VP.decodeAudio(await entry.files.audio.arrayBuffer()); } catch (e) { console.warn(e); entry.audio = null; status('Could not decode ' + entry.files.audio.name); }
      if (entry.audio && !entry.synced) { entry.status = 'syncing…'; renderSongs(); await tick(); syncEntry(entry, song); }
    }
    entry.song = song; entry.status = ''; renderSongs();
    return song;
  }
  function syncEntry(entry, song) {
    const r = VP.autoSync(song, entry.audio), maxBpm = Math.max(...song.tempos.map(t => t.bpm));
    entry.opts.offset = +r.offset.toFixed(2); entry.opts.cap = r.cap && r.cap < maxBpm - .5 ? r.cap : 0; entry.synced = true;
  }
  function cleanTitle(name, sh) { if (sh) return sh.title.replace(/\s+-\s+[A-G][b#]?\s+(Major|Minor)$/i, '').trim(); return name.replace(/^\d+\s+/, '').replace(/_/g, ' ').replace(/^\S+\s+-\s+/, m => m.includes('Buckethead') ? '' : m).trim(); }
  const tick = () => new Promise(r => setTimeout(r, 0));

  async function selectSong(entry) {
    stopPlay(); S.cur = entry; seekT = 0; renderSongs(); if (entry.gen) store.set('last', entry.gen);
    $('placeholder').hidden = true;
    try { await ensureSong(entry); } catch (e) { console.error(e); entry.status = 'could not read'; renderSongs(); status('Could not read ' + entry.name + ': ' + (e.message || e), true); return; }
    fillSongForm(); rebuild(); renderElList();
  }

  function fillSongForm() {
    const e = S.cur, s = e.song; $('songCard').hidden = false;
    $('fTitle').value = s.title; $('fCredits').value = (e.credits || []).join('\n');
    const canKey = e.custom || (e.gen && VP.LIB.canTranspose(e.gen.cat)); $('keyRow').hidden = !canKey;
    if (canKey) { const flats = s.key.flats; $('fKey').innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i}">${(flats ? VP.FLAT : VP.SHARP)[i]} ${s.key.minor ? 'minor' : 'major'}</option>`).join(''); $('fKey').value = String(s.key.tonic); }
    $('fChart').value = VP.chartText(s); $('chordSrc').textContent = e.custom ? '(from the builder; edit and Apply to change)' : e.gen ? '(from the library; edit and Apply to change)' : e.sheet ? '(from the song sheet)' : s.bars.some(b => b.chordSource === 'tab') ? '(from the tab)' : '(detected; edit and Apply to correct)';
    $('fScale').value = e.opts.scaleText || s.scale;
    $('fMelody').innerHTML = `<option value="auto">Auto (soloist by section, else lead)</option>` + s.tracks.filter(t => !t.isPerc && t.notes.length).map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('');
    $('fMelody').value = String(e.opts.melody);
    $('fOffset').value = e.opts.offset; $('fCap').value = e.opts.cap || 0; $('fHuman').value = e.opts.human; $('fPolish').value = e.opts.polish; $('fPolishRec').checked = e.opts.polishRec; $('fSource').value = e.opts.source || 'rec'; $('fSource').disabled = !e.audio;
    $('audioInfo').textContent = e.audio ? `Recording: ${e.files.audio.name} (${VP.fmtTime(e.audio.L.length / e.audio.sr)}). Synced${e.opts.cap ? `, plays at most ${e.opts.cap} BPM` : ''}, starts at ${e.opts.offset}s.` : 'No recording: the built-in synth plays the score (realism by EasyMix polish).';
    renderMixer();
    const L = s.lesson; $('lessonInfo').hidden = !L;
    if (L) $('lessonInfo').innerHTML = `<h3>${esc(L.kind)}: ${esc(L.title)}</h3><p>${esc(L.summary)}</p><ol>${L.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${L.tips.map(x => `<p class="tip">${esc(x)}</p>`).join('')}`;
    const tracks = s.tracks.filter(t => t.notes.length);
    $('addTrack').innerHTML = `<option value="melody">Melody (auto)</option>` + tracks.map(t => `<option value="${t.id}">${esc(t.name)} · ${t.view === 'fret' ? (t.tuning.length + '-string') : t.view}</option>`).join('');
  }
  function renderMixer() {
    const e = S.cur, s = e && e.song; if (!s) return;
    $('mixer').innerHTML = s.tracks.filter(t => t.notes.length).map(t => `<div class="tr"><span title="${esc(t.name)}">${esc(t.name)}</span><input type="range" min="0" max="100" value="${Math.round(t.volume * 100)}" data-t="${t.id}" aria-label="${esc(t.name)} volume"><label class="chk"><input type="checkbox" data-m="${t.id}" ${t.mute ? '' : 'checked'}> hear</label><label class="chk"><input type="checkbox" data-h="${t.id}" ${t.hidden ? '' : 'checked'}> show</label></div>`).join('');
  }
  $('mixer').addEventListener('input', e => { const s = S.cur && S.cur.song; if (!s) return; const id = +(e.target.dataset.t ?? e.target.dataset.m ?? e.target.dataset.h), t = s.tracks.find(x => x.id === id); if (!t) return;
    if (e.target.dataset.t != null) t.volume = e.target.value / 100; else if (e.target.dataset.m != null) t.mute = !e.target.checked; else { t.hidden = !e.target.checked; rebuild(); renderElList(); return; }
    stopPlay(); S.cur.mix = null; S.cur.synth = null; });
  $('btnAllOn').addEventListener('click', () => { const s = S.cur && S.cur.song; if (!s) return; s.tracks.forEach(t => { t.mute = false; t.hidden = false; }); stopPlay(); S.cur.mix = null; S.cur.synth = null; renderMixer(); rebuild(); renderElList(); });
  $('btnOnlyLead').addEventListener('click', () => { const s = S.cur && S.cur.song; if (!s) return; const lead = s.leadId != null ? s.leadId : (s.melody[0] && s.melody[0].trackId); s.tracks.forEach(t => { t.mute = t.id !== lead; t.hidden = t.id !== lead; }); stopPlay(); S.cur.mix = null; S.cur.synth = null; renderMixer(); rebuild(); renderElList(); });
  $('btnMidi').addEventListener('click', () => { const e = S.cur; if (!e || !e.song) return; download(new Blob([VP.toMidi(e.song)], { type: 'audio/midi' }), safe(e.name) + '.mid'); });

  ['fTitle', 'fCredits', 'fScale'].forEach(id => $(id).addEventListener('input', () => { const e = S.cur; if (!e) return; e.opts.title = $('fTitle').value; e.song.title = e.opts.title; e.credits = $('fCredits').value.split('\n').filter(Boolean); e.opts.credits = e.credits; e.opts.scaleText = $('fScale').value; rebuild(); }));
  $('fMelody').addEventListener('change', () => { const e = S.cur; e.opts.melody = $('fMelody').value; e.song.buildMelody(e.opts.melody === 'auto' ? undefined : +e.opts.melody); rebuild(); });
  ['fOffset', 'fCap'].forEach(id => $(id).addEventListener('change', () => { const e = S.cur; e.opts.offset = +$('fOffset').value || 0; e.opts.cap = +$('fCap').value || 0; e.mix = null; rebuild(); }));
  $('fHuman').addEventListener('change', () => { S.cur.opts.human = +$('fHuman').value; S.cur.synth = null; S.cur.mix = null; });
  $('fPolish').addEventListener('change', () => { S.cur.opts.polish = $('fPolish').value; S.cur.synth = null; S.cur.mix = null; });
  $('fSource').addEventListener('change', () => { S.cur.opts.source = $('fSource').value; S.cur.mix = null; rebuild(); });
  $('inAudio').addEventListener('change', async ev => { const f = ev.target.files[0]; ev.target.value = ''; const e = S.cur; if (!f || !e) return; stopPlay();
    status('Decoding ' + f.name + '…'); try { e.files.audio = f; e.audio = await VP.decodeAudio(await f.arrayBuffer()); e.synced = false; status('Syncing…'); await tick(); syncEntry(e, e.song); e.opts.source = 'rec'; e.mix = null; fillSongForm(); rebuild(); renderSongs(); status('Recording attached and synced.'); } catch (err) { status('Could not decode ' + f.name); } });
  $('fPolishRec').addEventListener('change', () => { S.cur.opts.polishRec = $('fPolishRec').checked; S.cur.mix = null; });
  $('fCountIn').addEventListener('change', () => { S.songs.forEach(s => s.mix = null); rebuild(); });
  $('btnSync').addEventListener('click', async () => { const e = S.cur; if (!e || !e.audio) { status('Add an MP3 or WAV with the same name to sync to it.'); return; } status('Syncing…'); await tick(); syncEntry(e, e.song); e.mix = null; fillSongForm(); rebuild(); status('Synced to the recording.'); });
  $('btnApplyChart').addEventListener('click', () => { const s = S.cur.song; s.applyChart(VP.parseChart($('fChart').value)); s.indexSections(); s.buildMelody(S.cur.opts.melody === 'auto' ? undefined : +S.cur.opts.melody); rebuild(); status('Chart applied.'); });
  $('btnDetect').addEventListener('click', () => { const s = S.cur.song; s.detectChords(); $('fChart').value = VP.chartText(s); rebuild(); });

  // ---------- renderer ----------
  function layoutFor(entry) { return S.layoutMode === 'all' ? VP.allInstrumentsLayout(entry.song) : (entry.song.lesson && S.layoutMode === 'default') ? VP.lessonLayout(entry.song) : S.layout; }
  function makeRenderer(entry) {
    const s = entry.song, b0 = s.bars[0], bpm = Math.round(Math.min(s.tempos[0].bpm, (useRec(entry) && entry.opts.cap) || 1e9));
    return new VP.Renderer(s, {
      theme: S.theme, layout: layoutFor(entry), textScale: (S.textScale || 115) / 100, cap: useRec(entry) ? entry.opts.cap || 0 : 0, scale: 1, offset: useRec(entry) ? entry.opts.offset : 0, countIn: $('fCountIn').checked,
      audioDur: useRec(entry) ? entry.audio.L.length / entry.audio.sr - (entry.opts.offset || 0) : 0,
      info: `KEY OF ${s.key.name.toUpperCase()}  ·  ${bpm} BPM  ·  ${b0.num}/${b0.den}`, scaleText: entry.opts.scaleText || s.scale,
      credits: [`"${s.title}"`].concat(entry.credits || [], [`Look: Lemo-Opuscar "${VP.themeById(S.theme).name}" style`])
    });
  }
  let seekT = 0;
  function rebuild() {
    if (!S.cur || !S.cur.song) return;
    S.R = makeRenderer(S.cur);
    $('btnPlay').disabled = false; $('seek').disabled = false;
    if (S.editing) drawEditBoxes();
    drawAt(seekT || S.R.OFF + 1);
  }
  async function ensureFonts() { const t = VP.themeById(S.theme); try { await Promise.all([t.f.title(40), t.f.label(40), t.f.labelB(40), t.f.chord(40)].map(f => document.fonts.load(f, 'AbcG#7♭'))); } catch (e) { } }
  function drawAt(t) { if (!S.R) return; seekT = t; pctx.setTransform(1, 0, 0, 1, 0, 0); S.R.draw(pctx, t); $('seek').value = Math.round(t / S.R.duration * 1000); $('time').textContent = `${VP.fmtTime(t)} / ${VP.fmtTime(S.R.duration)}`; }
  $('seek').addEventListener('input', () => { if (!S.R) return; const t = $('seek').value / 1000 * S.R.duration; if (S.playing) { stopPlay(); drawAt(t); startPlay(); } else drawAt(t); });
  $('fTheme').addEventListener('change', async () => { S.theme = $('fTheme').value; store.set('theme', S.theme); await ensureFonts(); rebuild(); });

  // ---------- audio ----------
  async function sourceAudio(entry, onP) {
    if (useRec(entry)) return entry.opts.polishRec ? VP.polishAudio(entry.audio, entry.opts.polish, onP) : entry.audio;
    if (!entry.synth) {
      entry.song.humanize = entry.opts.human / 100;
      const sec = VP.makeTiming(entry.song.tempos, 0, 1);
      try { entry.synth = await VP.renderBand(entry.song, sec, entry.opts.polish, p => onP && onP(p, 'Recording the band…')); }
      catch (e) { console.warn(e); const raw = await VP.renderSynth(entry.song, sec, p => onP && onP(p * .7, 'Playing the score…')); entry.synth = await VP.polishAudio(raw, entry.opts.polish, p => onP && onP(.7 + p * .3, 'Adding realism…')); }
    }
    return entry.synth;
  }
  function useRec(entry) { return entry.audio && entry.opts.source !== 'synth'; }
  async function ensureMix(entry, R, onP) {
    if (entry.mix && entry.mixFor === R.OFF + ':' + R.duration) return entry.mix;
    const a = await sourceAudio(entry, onP);
    const startPad = entry.audio ? 0 : 0;
    entry.mix = VP.buildMix(a, VP.PRE, R.countIn, R.nb, R.beatSec, R.duration - R.OFF + startPad);
    entry.mixFor = R.OFF + ':' + R.duration;
    return entry.mix;
  }
  $('btnPlay').addEventListener('click', () => S.playing ? stopPlay() : startPlay());
  let pac = null, getting = 0;
  const liveKey = e => JSON.stringify([e.opts.human, e.opts.polish, e.opts.tonic, e.song.tracks.map(t => [t.mute ? 0 : 1, t.volume, t.pan])]);
  async function startPlay() {
    if (!S.R || S.busy) return;
    const entry = S.cur, R = S.R, me = ++getting; S.getting = true; $('btnPlay').textContent = '…'; pac = pac || new AudioContext({ sampleRate: 48000 }); const ac = pac; ac.resume();
    let mix = null, band = null; const from = seekT >= R.duration - .1 ? 0 : seekT, B = VP.BLOCK, note = (p, txt) => status(`${txt || 'Preparing audio…'} ${Math.round(p * 100)}%`), first = Math.max(0, Math.floor((from - R.OFF) / B));
    try {
      if (!useRec(entry)) { try { entry.song.humanize = entry.opts.human / 100; if (!entry.live || entry.live.k !== liveKey(entry)) entry.live = { k: liveKey(entry), b: await VP.liveBand(entry.song, VP.makeTiming(entry.song.tempos, 0, 1), entry.opts.polish, p => note(p, 'Tuning up the band…')) }; band = entry.live.b; if (first < band.count) await band.block(first); } catch (e) { console.warn(e); band = null; } }
      if (!band) mix = await ensureMix(entry, R, note);
    } finally { if (me === getting) { S.getting = false; status(''); } }
    if (me !== getting) return; const at = ac.currentTime + .12, list = [], add = (b, w) => { const late = Math.max(0, Math.max(at, ac.currentTime + .02) - w); if (late >= b.duration) return; const s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(w + late, late); list.push(s); }, buf = (L, R2, sr) => { const b = ac.createBuffer(2, L.length, sr); b.copyToChannel(L, 0); b.copyToChannel(R2, 1); return b; };
    const P = S.playing = { list, at, from };
    if (mix) add(buf(mix.L, mix.R, mix.sr), at - from);
    else { if (from < R.OFF && R.countIn) { const z = new Float32Array(1), m = VP.buildMix({ sr: 48000, L: z, R: z }, VP.PRE, R.countIn, R.nb, R.beatSec, 0); add(buf(m.L, m.R, 48000), at - from); } (async () => { for (let i = first; i < band.count && S.playing === P; i++) { const b = await band.block(i); if (S.playing !== P) return; const w = at - from + R.OFF + i * B; add(b, w); while (S.playing === P && w + B - ac.currentTime > 6) await new Promise(r => setTimeout(r, 200)); } })().catch(e => { console.error(e); if (S.playing === P) { stopPlay(); status('The sound stopped: ' + e.message, true); } }); }
    $('btnPlay').textContent = '❚❚';
    const loop = () => { if (S.playing !== P) return; const t = P.from + (ac.currentTime - P.at); if (t >= R.duration) { stopPlay(); return; } drawAt(Math.max(P.from, t)); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  function stopPlay() { getting++; S.getting = false; if (S.playing) { for (const s of S.playing.list) try { s.stop(); } catch (e) { } S.playing = null; } $('btnPlay').textContent = '▶'; }
  document.addEventListener('keydown', e => { if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); Practice.deck.toggle(); } });

  // ---------- layout editor ----------
  const NAMES = { header: 'Title & section', chord: 'Current chord', tones: 'Chord tones', beats: 'Beat lights', chart: 'Section chart', nextSection: 'Next section', melodyLabel: 'Melody label', scale: 'Scale hint', lesson: 'Lesson banner' };
  function elName(e) { if (!e.id.startsWith('panel:')) return NAMES[e.id] || e.id; if (e.track === 'melody') return 'Fretboard · melody'; const t = S.cur && S.cur.song && S.cur.song.tracks.find(x => x.id === e.track); return (t ? t.name : 'Track ' + e.track) + ' · ' + (e.view || (t && t.view)); }
  function curLayout() { return S.R ? S.R.layout : S.layout; }
  function commitLayout(l) { S.layout = l; S.layoutMode = 'custom'; store.set('layout', l); store.set('layoutMode', 'custom'); if (S.R) S.R.setLayout(l); drawAt(seekT); renderElList(); if (S.editing) drawEditBoxes(); }
  function renderElList() {
    const L = curLayout(); if (!L) return;
    const sel = (k, opts, v) => `<select data-o="${k}">${opts.map(([a, b]) => `<option value="${a}" ${String(v) === String(a) ? 'selected' : ''}>${b}</option>`).join('')}</select>`;
    $('elList').innerHTML = L.map((e, i) => {
      const panel = e.id.startsWith('panel:'), t = panel && S.cur && S.cur.song && S.cur.song.tracks.find(x => x.id === e.track), view = e.view || (t ? t.view : 'fret');
      const head = `<div class="el" data-i="${i}"><label><input type="checkbox" data-on ${e.on ? 'checked' : ''}>${esc(elName(e))}</label>${panel ? `<span><select data-view><option value="fret">fretboard</option><option value="piano">keyboard</option><option value="drums">drum kit</option></select> <button data-del aria-label="Remove">×</button></span>` : ''}</div>`;
      if (!panel || view !== 'fret') return head;
      return head + `<div class="opts" data-i="${i}">
        <label>Frets ${sel('frets', [['', 'auto'], [12, '12'], [15, '15'], [17, '17'], [19, '19'], [22, '22'], [24, '24']], e.frets || '')}</label>
        <label>Note labels ${sel('labels', [['', 'note names'], ['degree', 'scale degrees'], ['none', 'none']], e.labels || '')}</label>
        <label><input type="checkbox" data-b="tones" ${e.tones ? 'checked' : ''}>chord shapes</label>
        <label><input type="checkbox" data-b="noShape" data-inv ${e.noShape ? '' : 'checked'}>scale shapes</label>
        <label><input type="checkbox" data-b="noTrail" data-inv ${e.noTrail ? '' : 'checked'}>trail</label>
        <label><input type="checkbox" data-b="noRings" data-inv ${e.noRings ? '' : 'checked'}>next-note rings</label>
        <label><input type="checkbox" data-b="lefty" ${e.lefty ? 'checked' : ''}>left-handed</label>
        <label><input type="checkbox" data-b="title" ${e.title ? 'checked' : ''}>name</label></div>`;
    }).join('');
    L.forEach((e, i) => { if (e.id.startsWith('panel:')) { const s2 = $('elList').querySelector(`.el[data-i="${i}"] select[data-view]`); const t = S.cur && S.cur.song && S.cur.song.tracks.find(x => x.id === e.track); if (s2) s2.value = e.view || (t ? t.view : 'fret'); } });
  }
  $('elList').addEventListener('change', ev => { const row = ev.target.closest('[data-i]'); if (!row) return; const L = curLayout().map(x => ({ ...x })), e = L[+row.dataset.i];
    if (ev.target.hasAttribute('data-on')) e.on = ev.target.checked; if (ev.target.hasAttribute('data-view')) e.view = ev.target.value;
    if (ev.target.dataset.o) e[ev.target.dataset.o] = ev.target.value === '' ? undefined : (isNaN(+ev.target.value) ? ev.target.value : +ev.target.value);
    if (ev.target.dataset.b) e[ev.target.dataset.b] = ev.target.hasAttribute('data-inv') ? !ev.target.checked : ev.target.checked;
    commitLayout(L); });
  $('elList').addEventListener('click', ev => { if (!ev.target.hasAttribute('data-del')) return; const row = ev.target.closest('.el'); const L = curLayout().filter((_, i) => i !== +row.dataset.i); commitLayout(L); });
  $('btnAddPanel').addEventListener('click', () => { if (!S.cur) return; const v = $('addTrack').value, L = curLayout().map(x => ({ ...x })); const tr = v === 'melody' ? null : S.cur.song.tracks.find(t => t.id === +v);
    L.push({ id: 'panel:' + v + ':' + Date.now(), x: 160, y: 700, w: 1600, h: 300, on: true, track: v === 'melody' ? 'melody' : +v, view: tr ? tr.view : 'fret', tones: false, title: true }); commitLayout(L); });
  $('btnDefault').addEventListener('click', () => { S.layoutMode = 'default'; store.set('layoutMode', 'default'); S.layout = VP.defaultLayout(); store.set('layout', S.layout); rebuild(); renderElList(); });
  $('btnAll').addEventListener('click', () => { if (!S.cur) return; S.layoutMode = 'all'; store.set('layoutMode', 'all'); rebuild(); renderElList(); status('Every instrument is shown. In a batch, each song gets its own instrument panels.'); });
  $('btnSaveLayout').addEventListener('click', () => download(new Blob([JSON.stringify(curLayout(), null, 1)], { type: 'application/json' }), 'play-along-layout.json'));
  $('inLayout').addEventListener('change', async e => { try { const l = JSON.parse(await e.target.files[0].text()); if (Array.isArray(l)) commitLayout(l); } catch (err) { status('That file is not a layout.'); } e.target.value = ''; });
  $('btnEdit').addEventListener('click', () => { S.editing = !S.editing; $('btnEdit').setAttribute('aria-pressed', S.editing); $('editLayer').hidden = !S.editing; if (S.editing) drawEditBoxes(); });
  function drawEditBoxes() {
    const L = curLayout(), lay = $('editLayer');
    lay.innerHTML = L.map((e, i) => `<div class="box ${e.on ? '' : 'off'}" data-i="${i}" style="left:${e.x / 19.2}%;top:${e.y / 10.8}%;width:${e.w / 19.2}%;height:${e.h / 10.8}%"><span>${esc(elName(e))}</span><i data-r></i></div>`).join('');
  }
  let drag = null;
  $('editLayer').addEventListener('pointerdown', ev => {
    const box = ev.target.closest('.box'); if (!box) return; ev.preventDefault(); box.setPointerCapture(ev.pointerId);
    const L = curLayout().map(x => ({ ...x })), e = L[+box.dataset.i], rect = $('viewport').getBoundingClientRect();
    drag = { L, e, box, mode: ev.target.hasAttribute('data-r') ? 'r' : 'm', x0: ev.clientX, y0: ev.clientY, o: { ...e }, k: 1920 / rect.width };
  });
  $('editLayer').addEventListener('pointermove', ev => {
    if (!drag) return; const dx = (ev.clientX - drag.x0) * drag.k, dy = (ev.clientY - drag.y0) * drag.k, e = drag.e, o = drag.o, snap = v => Math.round(v / 10) * 10;
    if (drag.mode === 'm') { e.x = snap(Math.max(-o.w / 2, Math.min(1920 - o.w / 2, o.x + dx))); e.y = snap(Math.max(-o.h / 2, Math.min(1080 - o.h / 2, o.y + dy))); }
    else { e.w = snap(Math.max(60, o.w + dx)); e.h = snap(Math.max(30, o.h + dy)); }
    Object.assign(drag.box.style, { left: e.x / 19.2 + '%', top: e.y / 10.8 + '%', width: e.w / 19.2 + '%', height: e.h / 10.8 + '%' });
    if (S.R) { S.R.setLayout(drag.L); drawAt(seekT); }
  });
  $('editLayer').addEventListener('pointerup', () => { if (drag) { commitLayout(drag.L); drag = null; } });

  // ---------- export ----------
  let cancelSig = null;
  $('btnCancel').addEventListener('click', () => { if (cancelSig) cancelSig.cancel = true; });
  function progress(p, txt) { $('progress').hidden = false; $('progress').querySelector('i').style.width = Math.round(p * 100) + '%'; $('progress').querySelector('span').textContent = txt || ''; }
  function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 60000); }
  const safe = s => s.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
  async function exportOne(entry, dirHandle, single) {
    stopPlay(); await ensureSong(entry); await ensureFonts();
    const R = makeRenderer(entry), w = +$('fRes').value, h = w === 1920 ? 1080 : 720, fps = +$('fFps').value, mbps = +$('fBitrate').value;
    const name = safe(entry.name) + ' play-along.mp4';
    entry.status = 'preparing audio…'; renderSongs();
    const mix = await ensureMix(entry, R, (p, t) => progress(p * .15, (t || 'Audio') + ' ' + Math.round(p * 100) + '%'));
    let fileStream = null;
    try {
      if (dirHandle) { const fh = await dirHandle.getFileHandle(name, { create: true }); fileStream = await fh.createWritable(); }
      else if (single && 'showSaveFilePicker' in window && R.duration > 240) { const fh = await window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'MP4 video', accept: { 'video/mp4': ['.mp4'] } }] }); fileStream = await fh.createWritable(); }
    } catch (e) { if (e.name === 'AbortError') throw e; fileStream = null; }
    entry.status = 'exporting…'; renderSongs();
    cancelSig = { cancel: false };
    let res;
    try { res = await VP.encodeMP4({ renderer: R, mix, w, h, fps, mbps, fileStream }, (p, t) => progress(.15 + p * .85, `${entry.name}: ${t}`), cancelSig); }
    catch (e) {
      if (e.message === 'cancelled') throw e;
      if (e.message !== 'no-webcodecs') console.warn('Fast export failed, recording in real time instead:', e);
      if (fileStream) { try { await fileStream.abort(); } catch (x) { } }
      status(e.message === 'no-webcodecs' ? 'This browser cannot encode MP4 quickly; recording in real time (keep this tab in front).' : 'Fast export failed (' + (e.message || e) + '); recording in real time instead (keep this tab in front).');
      res = await VP.recordRealtime({ renderer: R, mix, w, h, fps, mbps }, (p, t) => progress(p, `${entry.name}: ${t}`), cancelSig);
    }
    entry.status = 'done ✓'; renderSongs();
    const out = { name: res.ext === 'webm' ? name.replace(/\.mp4$/, '.webm') : name, blob: res.blob || null, saved: !!res.saved };
    S.outputs.push(out); renderOutputs();
    if (out.blob && single) download(out.blob, out.name);
    entry.mix = null; return out;
  }
  function renderOutputs() {
    $('outputs').innerHTML = S.outputs.map((o, i) => `<li><span>${esc(o.name)}</span>${o.blob ? `<button class="link" data-o="${i}">Save</button>` : '<span class="hint">saved to disk</span>'}</li>`).join('');
    $('btnZip').disabled = !S.outputs.some(o => o.blob);
  }
  $('outputs').addEventListener('click', e => { const i = e.target.dataset.o; if (i != null) download(S.outputs[+i].blob, S.outputs[+i].name); });
  $('btnExport').addEventListener('click', async () => {
    if (!S.cur) return; lock(true);
    try { const o = await exportOne(S.cur, null, true); status(o.saved ? `Saved ${o.name}.` : `Done: ${o.name} was downloaded. If your browser did not save it, press Save next to it in Export.`); }
    catch (e) { status(e.message === 'cancelled' ? 'Export cancelled.' : e.name === 'AbortError' ? '' : 'Export failed: ' + (e.message || e), e.message !== 'cancelled'); console.error(e); S.cur.status = ''; renderSongs(); }
    lock(false);
  });
  $('btnExportAll').addEventListener('click', async () => {
    if (!S.songs.length) return; let dir = null;
    if ('showDirectoryPicker' in window) { try { dir = await window.showDirectoryPicker({ mode: 'readwrite' }); } catch (e) { if (e.name === 'AbortError') return; } }
    lock(true); let n = 0;
    for (const entry of S.songs) {
      try { await exportOne(entry, dir, false); n++; entry.song = entry.song; } catch (e) { if (e.message === 'cancelled') break; console.error(e); entry.status = 'failed'; renderSongs(); }
      if (!dir) { entry.synth = null; }
    }
    lock(false); status(`${n} video${n === 1 ? '' : 's'} exported${dir ? ' to the folder you chose' : '; save them below or as one ZIP'}.`);
  });
  $('btnZip').addEventListener('click', async () => {
    const zip = new JSZip(); S.outputs.filter(o => o.blob).forEach(o => zip.file(o.name, o.blob));
    status('Building ZIP…'); const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' }, m => progress(m.percent / 100, 'ZIP ' + Math.round(m.percent) + '%'));
    download(blob, 'play-along videos.zip'); status('');
  });
  function lock(on) { ['btnExport', 'btnExportAll', 'btnPlay'].forEach(id => $(id).disabled = on); $('progress').hidden = !on; if (!on) { $('btnExport').disabled = !S.songs.length; $('btnExportAll').disabled = !S.songs.length; $('btnPlay').disabled = !S.R; } }

  // ---------- the practice deck under the picture (../practice-deck/kit.js) ----------
  {
    const made = new WeakMap(), pc = k => k.tonic, deckSong = () => {
      const e = S.cur, s = e && e.song, R = S.R; if (!s || !R || R.song !== s) return null; const key = R.segs.map(x => x.chord).join('|') + R.off; const h = made.get(s); if (h && (h.R === R || h.key === key)) { h.R = R; return h.v; }
      const bars = s.bars.map(b => ({ t: b.s0, e: b.s1, n: b.den === 8 && b.num % 3 === 0 ? b.num / 3 : b.num, chords: [] })); R.segs.forEach(x => bars[x.bar].chords.push({ t: x.s0, name: x.chord || 'N.C.' })); const sections = s.bars.filter(b => b.secStart && b.sec).map(b => ({ t: b.s0, name: b.sec }));
      const v = { id: s.title, title: s.title, dur: R.songEnd, key: { root: pc(s.key), minor: s.key.minor }, bars, sections, melody: (s.melody || []).map(n => { const t = R.tm.sec(n.tick) + R.off; return { t, d: Math.max(.08, R.tm.sec(n.tick + (n.dur || 120)) + R.off - t), m: n.pitch }; }) }; made.set(s, { R, key, v }); return v; };
    const hop = d => { const cat = $('libCat').value, n = VP.LIB.list(cat).length, i = S.cur && S.cur.gen && S.cur.gen.cat === cat ? S.cur.gen.n : -d, was = !!S.playing, e = libEntry(cat, (i + d + n) % n); renderSongs(); selectSong(e).then(() => was && startPlay()); };
    Practice.attach({ id: 'play-along', pic: $('viewport'), song: deckSong, pos: () => S.R ? seekT - S.R.OFF : 0, playing: () => !!S.playing, busy: () => !!S.getting, play: startPlay, pause: stopPlay, seek: t => { const was = !!S.playing || S.getting; stopPlay(); drawAt(t + S.R.OFF); if (was) startPlay(); }, next: () => hop(1), prev: () => hop(-1), look: d => { const T = VP.THEMES, i = T.findIndex(t => t.id === S.theme); $('fTheme').value = T[(i + d + T.length) % T.length].id; $('fTheme').dispatchEvent(new Event('change')); } });
  }
  // first paint: the last library song, or one to start with
  (async () => { await ensureFonts(); if (S.cur) return; const last = store.get('last', null) || { cat: 'andalusian', n: 0 }; let e; try { e = libEntry(last.cat, last.n); } catch (x) { e = libEntry('andalusian', 0); } renderSongs(); await selectSong(e); if (S.R && !S.playing) drawAt(S.R.OFF + .5); })();
  window.PAS = S;   // for debugging
})();
