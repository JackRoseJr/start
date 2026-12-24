// Instruction books. Each game has a plain text file in books/, and this lays it out as a printed booklet.
// The README in this folder explains the marks used in those files.
{
const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const Q = new URLSearchParams(location.search), framed = parent !== window, ROOT = '../', id = Q.get('book');
document.body.insertAdjacentHTML('afterbegin', ICON_DEFS);
// **bold**, _italic_, [A] for a controller button, {Space} for a key.
const curl = s => s.replace(/(^|[\s(\[—-])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'/g, '$1‘').replace(/'/g, '’');
const ink = s => esc(curl(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|\s)_(.+?)_(?=[\s.,;:!?)]|$)/g, '$1<i>$2</i>').replace(/\[([^\]]+)\]/g, '<span class="pb">$1</span>').replace(/\{([^}]+)\}/g, '<kbd>$1</kbd>');
const path = p => ROOT + p;

/* ---------- reading a booklet file ---------- */
function parse(text) {
  const b = { set: {}, story: null, quest: null, chapters: [], used: new Set() }; let at = null, sec = null;
  const put = x => { sec = null; at.blocks.push(x); return x; }, shotNo = s => { const m = /^s?(\d+)/.exec(s); if (m) b.used.add(+m[1]); return m ? +m[1] : 0; };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim(); let m; if (!line || line.startsWith('//')) continue;
    if (!at || (m = /^(= (story|quest)|# )/.exec(line))) {
      if (m = /^= (story|quest) (.+)/.exec(line)) { at = b[m[1]] = { title: m[2], blocks: [] }; sec = null; continue; }
      if (m = /^# (.+)/.exec(line)) { b.chapters.push(at = { title: m[1], blocks: [] }); sec = null; continue; }
      if (m = /^(\w+) (.+)/.exec(line)) b.set[m[1]] = m[2]; continue;
    }
    if (m = /^## (.+)/.exec(line)) { sec = { t: 'sec', head: m[1], body: [] }; at.blocks.push(sec); }
    else if (m = /^### (.+)/.exec(line)) put({ t: 'mid', text: m[1] });
    else if (m = /^-- (.+)/.exec(line)) put({ t: 'rule', text: m[1] });
    else if (m = /^([+*@]) (\S+) ([^:]+): (.+)/.exec(line)) { if (/^s\d/.test(m[2])) shotNo(m[2]); put({ t: 'item', k: m[1], pic: m[2], name: m[3], text: m[4] }); }
    else if (m = /^! (.+)/.exec(line)) put({ t: 'note', text: m[1] });
    else if (m = /^\$ (.+)/.exec(line)) put({ t: 'gold', text: m[1] });
    else if (m = /^" (.+)/.exec(line)) { const l = at.blocks[at.blocks.length - 1]; if (l && l.t === 'verse') l.text.push(m[1]); else put({ t: 'verse', text: [m[1]] }); }
    else if (line[0] === '|') { const row = line.replace(/^\||\|$/g, '').split('|').map(x => x.trim()), l = at.blocks[at.blocks.length - 1]; if (l && l.t === 'table') l.rows.push(row); else put({ t: 'table', rows: [row] }); }
    else if (m = /^fig (\d+)( right)?(?: (.+))?/.exec(line)) { b.used.add(+m[1]); const f = { t: 'fig', n: +m[1], right: !!m[2], cap: m[3] }; if (sec && m[2]) sec.body.unshift(f); else put(f); }
    else if (m = /^screen (\d+)(?: (.+))?/.exec(line)) { b.used.add(+m[1]); put({ t: 'screen', n: +m[1], text: m[2] || 'This is the screen where the action takes place.', labels: [] }); }
    else if (m = /^(\d+) ([\d.]+),([\d.]+) ([^:]+): (.+)/.exec(line)) at.blocks[at.blocks.length - 1].labels.push({ n: m[1], x: +m[2], y: +m[3], name: m[4], text: m[5] });
    else if (/^controls$/.test(line)) put({ t: 'controls', say: {} });
    else if (m = /^& ([^:]+): (.+)/.exec(line)) { const c = at.blocks.find(x => x.t === 'controls'); if (c) c.say[m[1].toLowerCase()] = m[2]; }
    else if (m = /^- (.+)/.exec(line)) { const host = sec ? sec.body : at.blocks, l = host[host.length - 1]; if (l && l.t === 'list') l.rows.push(m[1]); else host.push({ t: 'list', rows: [m[1]] }); }
    else if (sec) sec.body.push({ t: 'p', text: line }); else at.blocks.push({ t: 'p', text: line });
  }
  return b;
}
// A game without a file still gets a short booklet from what the library knows about it.
const plainBook = g => `= story The Story So Far\n${(g.about || [g.tagline]).join('\n')}\n# Using the Controller\ncontrols\n${(g.features || []).length ? `# What Is Inside\n${g.features.map(f => '- ' + f).join('\n')}` : ''}`;

/* ---------- the controller picture ---------- */
const PADS = { LT: [148, 27, 'L'], LB: [148, 43, 'L'], Select: [187, 77, 'L'], 'Left stick': [146, 80, 'L'], 'D-pad': [174, 113, 'L'], RT: [262, 27, 'R'], RB: [262, 43, 'R'], Start: [223, 77, 'R'], Y: [264, 66, 'R'], X: [250, 80, 'R'], B: [278, 80, 'R'], A: [264, 94, 'R'], 'Right stick': [236, 113, 'R'] };
function padsIn(c) {
  const s = c.replace(/L1/g, 'LB').replace(/R1/g, 'RB').replace(/L2/g, 'LT').replace(/R2/g, 'RT').replace(/L3/g, 'left stick click').replace(/R3/g, 'right stick click').replace(/\b(Menu|Options)\b/g, 'Start').replace(/\b(View|Back|Share)\b/g, 'Select'), out = [];
  if (/not on a controller|from the|panel|page|tab in/i.test(s)) return out;
  if (/left stick|either stick|^stick\b/i.test(s)) out.push('Left stick'); if (/right stick|either stick/i.test(s)) out.push('Right stick'); if (/d-pad/i.test(s)) out.push('D-pad');
  for (const k of ['LT', 'LB', 'RT', 'RB', 'Start', 'Select']) if (new RegExp('\\b' + k + '\\b').test(s)) out.push(k); if (/bumpers/i.test(s)) out.push('LB', 'RB');
  for (const k of 'ABXY') if (new RegExp('(^|[\\s,/+])' + k + '(?=$|[\\s,/+])').test(s)) out.push(k); return out;
}
const PAD = (hot = [], big) => { const f = k => hot.includes(k) ? '#e02229' : big ? '#48565e' : '#fff', st = '#1d2a30', fd = big ? { A: '#3f9a45', B: '#c43a35', X: '#3474b8', Y: '#d79a1e' } : {}, g = k => hot.includes(k) ? '#e02229' : fd[k] || '#fff'; return `<g stroke="${st}" stroke-width="1.6" stroke-linejoin="round"><path d="M128 38c4-12 34-14 40-4h74c6-10 36-8 40 4 16 10 26 60 24 88-2 24-20 26-32 10-8-12-14-20-26-20h-86c-12 0-18 8-26 20-12 16-30 14-32-10-2-28 8-78 24-88Z" fill="${big ? '#dfe5e6' : '#fff'}"/><path d="M132 34c4-12 28-14 34-3l-2 5c-10-4-24-3-34 4ZM278 34c-4-12-28-14-34-3l2 5c10-4 24-3 34 4Z" fill="${f('LB')}"/><path d="M137 23c3-9 21-10 25-3l1 7c-8-3-19-2-27 3Z" fill="${f('LT')}"/><path d="M273 23c-3-9-21-10-25-3l-1 7c8-3 19-2 27 3Z" fill="${f('RT')}"/>${hot.includes('RB') || big ? `<path d="M278 34c-4-12-28-14-34-3l2 5c10-4 24-3 34 4Z" fill="${f('RB')}"/>` : ''}<circle cx="146" cy="80" r="15" fill="${big ? '#aab6ba' : '#fff'}"/><circle cx="146" cy="80" r="10" fill="${f('Left stick')}"/><circle cx="236" cy="113" r="15" fill="${big ? '#aab6ba' : '#fff'}"/><circle cx="236" cy="113" r="10" fill="${f('Right stick')}"/><path d="M169 100h10v8h8v10h-8v8h-10v-8h-8v-10h8Z" fill="${f('D-pad')}"/>${['A', 'B', 'X', 'Y'].map(k => `<circle cx="${PADS[k][0]}" cy="${PADS[k][1]}" r="7.4" fill="${g(k)}"/>`).join('')}<rect x="181" y="73.500" width="12" height="7" rx="3.500" fill="${f('Select')}"/><rect x="217" y="73.500" width="12" height="7" rx="3.500" fill="${f('Start')}"/></g>${big ? ['A', 'B', 'X', 'Y'].map(k => `<text x="${PADS[k][0]}" y="${PADS[k][1] + 3.4}" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arimo">${k}</text>`).join('') : ''}`; };
function padBox(g) {
  const say = {}; for (const [a, c] of g.controls || []) for (const k of padsIn(c)) { const t = a.replace(/ \(.*\)/, ''); (say[k] = say[k] || []).length < 2 && !say[k].includes(t) && say[k].push(t); }
  const side = s => Object.keys(PADS).filter(k => PADS[k][2] === s && say[k]); let out = '';
  const wrap = (t, n) => { const l = ['']; for (const w of t.split(' ')) { if ((l[l.length - 1] + ' ' + w).trim().length > n) l.push(w); else l[l.length - 1] = (l[l.length - 1] + ' ' + w).trim(); } return l.slice(0, 2).map((x, i) => i === 1 && l.length > 2 ? x + '…' : x); };
  const rows = { L: [], R: [] }, tall = {};
  for (const s of ['L', 'R']) { rows[s] = side(s).map(k => ({ k, l: wrap(say[k][0] + (say[k][1] && (say[k][0] + say[k][1]).length < 24 ? ', ' + say[k][1].toLowerCase() : ''), 21) })); tall[s] = rows[s].reduce((n, r) => n + 13 + r.l.length * 9.3, 0); }
  const H = Math.max(180, tall.L + 6, tall.R + 6), up = (H - 172) / 2;
  for (const s of ['L', 'R']) { const slack = Math.min(16, (H - 6 - tall[s]) / Math.max(1, rows[s].length)); let y = (H - tall[s] - slack * (rows[s].length - 1)) / 2 + 9; for (const { k, l } of rows[s]) { const [bx, by] = PADS[k], L = s === 'L', tx = L ? 4 : 406, edge = L ? 100 : 310;
    out += `<path d="M${edge} ${y - 3}H${edge + (L ? 9 : -9)}L${bx} ${by + up}" fill="none" stroke="#d0141c" stroke-width="1.300"/><circle cx="${bx}" cy="${by + up}" r="2.200" fill="#d0141c"/><text x="${tx}" y="${y}" text-anchor="${L ? 'start' : 'end'}" font-family="Arimo" font-size="9.300" fill="#111"><tspan font-weight="700" font-size="9.800">${k}</tspan>${l.map(x => `<tspan x="${tx}" dy="9.300">${esc(x)}</tspan>`).join('')}</text>`; y += 13 + l.length * 9.3 + slack; } }
  return `<div class="padbox"><svg viewBox="0 0 410 ${H.toFixed(0)}" role="img" aria-label="Controller buttons"><g transform="translate(0 ${up.toFixed(1)})">${PAD([], true)}</g>${out}</svg></div>`;
}
function controls(g, say) {
  const list = g.controls || [], pad = list.some(c => padsIn(c[1]).length), units = pad ? [padBox(g)] : [], long = list.length > 17;
  if (long) for (let i = 0; i < list.length; i += 13) units.push(`<table class="t"><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>${list.slice(i, i + 13).map(c => `<tr>${c.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</table>`);
  else for (const [a, c, k] of list) { const none = !c || /not on a/i.test(c); units.push(`<div class="ctl"><div><b class="k">${esc(none ? k || a : c)}</b><b class="a">${esc(a)}</b></div><p>${say[a.toLowerCase()] ? ink(say[a.toLowerCase()]) + ' ' : ''}${none ? pad ? 'Keyboard and mouse only.' : '' : k ? `Keyboard: <b>${esc(k)}</b>` : ''}</p></div>`); }
  return units;
}

// Numbers sit in the margin around the picture, each with a red line to what it points at.
function callouts(src, alt, labels) {
  const W = 390, X = 26, Y = 22, w = W - 52, h = w * 9 / 16, HH = h + 44, side = { t: [], b: [], l: [], r: [] };
  for (const l of labels) { const d = { t: l.y * .56, b: (100 - l.y) * .56, l: l.x, r: 100 - l.x }; side[Object.keys(d).sort((a, b) => d[a] - d[b])[0]].push(l); }
  let out = ''; for (const k in side) { const v = k === 'l' || k === 'r', q = side[k].sort((a, b) => v ? a.y - b.y : a.x - b.x), span = v ? h : w, off = v ? Y : X, pos = q.map(l => (v ? l.y : l.x) / 100 * span); for (let i = 1; i < pos.length; i++) pos[i] = Math.max(pos[i], pos[i - 1] + 21); const spill = Math.max(0, (pos[pos.length - 1] || 0) - span); for (let i = pos.length - 1; i >= 0; i--) pos[i] = Math.min(pos[i], span + (v ? 0 : 8) - (pos.length - 1 - i) * 21); void spill;
    q.forEach((l, i) => { const px = X + l.x / 100 * w, py = Y + l.y / 100 * h, cx = k === 'l' ? 11 : k === 'r' ? W - 11 : off + pos[i], cy = k === 't' ? 10 : k === 'b' ? HH - 10 : off + pos[i]; out += `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#fff" stroke-width="3" opacity=".55"/><path d="M${cx.toFixed(1)} ${cy.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#d5141c" stroke-width="1.500"/><circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2.600" fill="#d5141c" stroke="#fff" stroke-width=".8"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8.500" fill="#fff" stroke="#111"/><text x="${cx.toFixed(1)}" y="${(cy + 3.9).toFixed(1)}" text-anchor="middle" font-family="Arimo" font-weight="700" font-size="11" fill="#111">${l.n}</text>`; }); }
  return `<svg class="call" viewBox="0 0 ${W} ${HH.toFixed(0)}" role="img" aria-label="${esc(alt)}"><image href="${src}" x="${X}" y="${Y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>${out}</svg>`;
}

/* ---------- turning blocks into printed pieces ---------- */
function pieces(blocks, g, B) {
  const out = []; let flip = false;
  const cap = f => f.cap || (g.shots[f.n] || [])[1] || '', shot = n => path((g.shots[n] || g.shots[0] || [g.hero])[0]);
  const pic = p => { const m = /^s(\d+):([\d.]+),([\d.]+),([\d.]+)$/.exec(p); if (!m) return icon(p); const z = 100 / +m[4], x = +m[2], y = +m[3], hw = 50 / z, hh = hw * 16 / 9; return `<div style="overflow:hidden;aspect-ratio:1;border-radius:inherit;position:relative" class="crop"><img alt="" src="${shot(+m[1])}" style="position:absolute;width:${z * 100}%;aspect-ratio:16/9;height:auto;left:${-(x - hw) * z}%;top:${-(y - hh) * z * 9 / 16}%;max-width:none;border:0;border-radius:0"></div>`; };
  const one = x => {
    switch (x.t) {
      case 'p': return `<p>${ink(x.text)}</p>`;
      case 'list': return `<ul>${x.rows.map(r => `<li>${ink(r)}</li>`).join('')}</ul>`;
      case 'fig': return `<figure class="fig${x.right ? ' right' : ''}"><img src="${shot(x.n)}" alt="${esc(cap(x))}">${x.right ? '' : `<figcaption>${esc(cap(x))}</figcaption>`}</figure>`;
      case 'sec': return `<div class="sec"><h3 class="bk">${ink(x.head)}</h3>${x.body.map(one).join('')}</div>`;
      case 'mid': return `<h3 class="mid"><span>${ink(x.text)}</span></h3>`;
      case 'rule': return `<h3 class="ru"><span>${ink(x.text)}</span></h3>`;
      case 'note': return `<p class="note">${ink(x.text)}</p>`;
      case 'gold': return `<p class="gold">${ink(x.text)}</p>`;
      case 'verse': return `<p class="vs">${x.text.map(ink).join('<br>')}</p>`;
      case 'table': return `<table class="t">${x.rows.map((r, i) => `<tr>${r.map(c => i ? `<td>${ink(c)}</td>` : `<th>${ink(c)}</th>`).join('')}</tr>`).join('')}</table>`;
      case 'item': if (x.k === '@') { flip = !flip; return `<div class="cr${flip ? '' : ' alt'}"><div><h4>${ink(x.name)}</h4><p>${ink(x.text)}</p></div><div class="pic">${pic(x.pic)}</div></div>`; } return `<div class="it${x.k === '*' ? ' inv' : ''}"><div class="pic">${pic(x.pic)}</div><div><h4>${ink(x.name)}</h4><p>${ink(x.text)}</p></div></div>`;
      case 'screen': return [`<div class="view"><p>${ink(x.text)}</p>${callouts(shot(x.n), (g.shots[x.n] || [])[1], x.labels)}</div>`, ...x.labels.map(l => `<div class="lab"><b><span class="dot">${l.n}</span>${ink(l.name)}</b><div>${ink(l.text)}</div></div>`)];
      case 'controls': return controls(g, x.say);
    } return '';
  };
  for (const x of blocks) { const h = one(x), next = blocks[blocks.indexOf(x) + 1], glue = x.t === 'mid' || x.t === 'rule' || (x.t === 'p' && next && next.t === 'table'); for (const p of Array.isArray(h) ? h : [h]) out.push({ html: p, glue }); }
  return out;
}

/* ---------- pages ---------- */
const mk = (cls, html = '') => { const d = document.createElement('section'); d.className = 'pg ' + cls; d.innerHTML = html; return d; };
// Long headings are set narrower first, the way the printed ones were, and then a little smaller.
const fit = (el, max) => { const s = el.offsetWidth; if (s <= max) return; const r = max / s, small = Math.min(1, r / .84); el.style.fontSize = small.toFixed(3) + 'em'; if (r < 1) { const w = el.offsetWidth; el.style.transform = `scaleX(${Math.min(1, max / w).toFixed(3)})`; if (el.parentNode.matches('.big')) el.parentNode.style.cssText += ';text-align:left;overflow:hidden'; } };
function cover(g, set) {
  const [big, sub] = (set.logo || g.title).split('//').map(s => s.trim()), lines = big.split('/').map(s => s.trim());
  const p = mk('cover', `<span class="code">${esc((set.code || g.id.replace(/[^a-z0-9]/gi, '').slice(0, 5)).toUpperCase())}-${esc(g.version || '1')}</span><div class="band"></div><img class="art" src="${path(g.cover)}" alt="${esc(g.title)}"><div class="logo">${lines.map(l => `<b>${esc(l)}</b>`).join('')}${sub ? `<span>${esc(sub)}</span>` : ''}</div><div class="ib">INSTRUCTION BOOKLET</div><div class="brand"><b>J@CK'S PROJECTS</b><span>PLAYS IN YOUR BROWSER</span></div>`);
  if (set.band) p.style.setProperty('--band', set.band); // Each line is set as wide as the space allows, and a little condensed, like a painted title.
  p.fitLogo = () => { const room = 460 * .43, tall = 168 / lines.length, bs = [...p.querySelectorAll('.logo b')]; for (const b of bs) { b.style.fontSize = '40px'; const z = Math.min(70, tall / .86, 40 * room / (b.offsetWidth * .8)); b.style.fontSize = z.toFixed(1) + 'px'; b.style.webkitTextStrokeWidth = (z * .13).toFixed(1) + 'px'; } }; return p;
}
const SEAL = n => { let d = ''; for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24, r = i % 2 ? 56 : 49; d += (i ? 'L' : 'M') + (60 + Math.cos(a) * r).toFixed(1) + ' ' + (60 + Math.sin(a) * r).toFixed(1); } return `<svg viewBox="0 0 120 120"><path d="${d}Z" fill="#b08d3c"/><circle cx="60" cy="60" r="42" fill="#fff"/><path id="sa" d="M27 60a33 33 0 0 1 66 0" fill="none"/><path id="sb" d="M22 60a38 38 0 0 0 76 0" fill="none"/><g font-family="Arimo" font-weight="700" font-size="9.500" fill="#8f6f25" text-anchor="middle"><text><textPath href="#sa" startOffset="50%">J@ck's Projects</textPath></text><text><textPath href="#sb" startOffset="50%">Instruction Book</textPath></text></g><g transform="translate(38 38) scale(.69)" stroke="#1d2a30" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round">${ICONS[n] || ICONS.star}</g></svg>`; };
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1];

async function build(g, B, host) {
  g = { ...g, shots: g.shots && g.shots.length ? g.shots : [[g.hero || g.cover, g.title]] }; const S = B.set, pages = [], spare = g.shots.map((_, i) => i).filter(i => !B.used.has(i));
  const add = p => { pages.push(p); host.append(p); return p; };
  add(cover(g, S));
  add(mk('front', `<img src="${path(g.hero || g.shots[0][0])}" alt=""><div class="in"><div class="w red">${ink(S.warn || ('Please read this booklet before you ' + (g.kind === 'game' ? 'play' : 'begin') + ', and rest your eyes for a few minutes every hour.'))}</div><div class="w seal"><div>${SEAL(S.icon)}</div><div>${ink(S.seal || `This booklet belongs to ${g.title}, ${g.version ? 'version ' + g.version + '. It is' : 'and is'} filed in the library under ${(g.categories || ['Games']).join(' and ').toLowerCase()}, and works with ${list((g.input || ['Keyboard']).map(s => ({ Controller: 'a controller', Keyboard: 'a keyboard', Mouse: 'a mouse', Touch: 'touch', Wheel: 'a steering wheel', 'Keyboard and mouse': 'a keyboard and mouse', 'Mouse and keyboard': 'a mouse and keyboard', Microphone: 'a microphone', Guitar: 'a guitar', 'MIDI keyboard': 'a MIDI keyboard' }[s] || s.toLowerCase())))}.`)}</div></div><div class="veil"><p>Thank you for choosing <b>${esc(g.title)}</b> from J@ck's Projects.</p><p class="gr">Please read this instruction booklet ${g.kind === 'game' ? 'before your first game' : 'before you begin'}. Then keep it handy: the library opens it again whenever you need it.</p>${S.save ? `<p class="rd">${ink(S.save)}</p>` : ''}<p style="margin:2em 0 0;font-size:.82em">${esc(g.credits && g.credits.length < 170 ? g.credits : 'Produced by Jack Orville Rose Jr.')}</p></div></div>`));
  const toc = add(mk('toc', `<img src="${path((g.shots[spare[0] ?? 0])[0])}" alt="">`)), marks = [];
  if (g.hero) { g.shots = [...g.shots, [g.hero, g.title]]; spare.push(g.shots.length - 1); }
  let fills = [...spare.slice(1), ...spare.slice(0, 1)];
  // Pages are closed late, so that a short chapter can share the end of the page before it.
  let pend = null; const close = () => { if (pend) { pend(); pend = null; } };
  const put = (box, unit) => unit.map(x => { const t = document.createElement('template'); t.innerHTML = x.html; const e = t.content.firstElementChild; box.append(e); return e; });
  const units = list => { const out = []; for (let i = 0; i < list.length; i++) { const u = [list[i]]; while (u[u.length - 1].glue && list[i + 1]) u.push(list[++i]); out.push(u); } return out; };
  const left = box => { const l = box.lastElementChild; return box.getBoundingClientRect().bottom - (l ? l.getBoundingClientRect().bottom : box.getBoundingClientRect().top) - parseFloat(getComputedStyle(box).paddingBottom); };
  const over = box => box.scrollHeight > box.clientHeight + 1 || left(box) < -1;
  const note = (els, p) => { const e = els.find(e => e.matches('.mid') || e.querySelector('.bk')); if (e) marks.push({ sub: true, title: (e.querySelector('.bk') || e).textContent, page: pages.indexOf(p), p }); };
  const flow = (cls, title, blocks, head) => {
    if (pend && cls === 'body' && pend.box) {
      const box = pend.box, had = box.children.length, m = marks.length, p = pend.page; box.insertAdjacentHTML('beforeend', head.html); const h = box.lastElementChild; h.style.marginTop = '.32em'; marks.push({ title, page: pages.indexOf(p), p }); fit(h.querySelector('span'), box.clientWidth);
      let ok = !over(box); for (const u of units(pieces(blocks, g, B))) { if (!ok) break; note(put(box, u), p); ok = !over(box); }
      if (ok) return; while (box.children.length > had) box.lastElementChild.remove(); marks.length = m;
    }
    close(); const n = pages.length, m = marks.length, f = [...fills], undo = () => { pend = null; pages.splice(n).forEach(p => p.remove()); marks.length = m; fills = [...f]; };
    // A chapter that spills only a little onto a new page is set tighter instead.
    const free = lay(cls, title, blocks, head), count = pages.length; if (count - n < 2 || free < .5) return; undo(); lay(cls + ' snug', title, blocks, head); if (pages.length < count) return; undo(); lay(cls, title, blocks, head);
  };
  const lay = (cls, title, blocks, head) => {
    const story = cls.startsWith('story'); let p, box; const open = () => { p = add(mk(cls, '<div class="in"></div>')); box = p.firstChild; };
    const shut = box => { const room = left(box) - 14; if (room > 118 && fills.length) { const n = fills.shift(), w = box.clientWidth - (story ? 43 : 0), h = Math.min(room - (story ? 6 : 20), w * .72); box.insertAdjacentHTML('beforeend', `<figure class="fill" style="${story ? '' : `top:${box.clientHeight - room}px;bottom:auto`}"><img src="${path(g.shots[n][0])}" alt="${esc(g.shots[n][1])}" style="height:${h.toFixed(0)}px"><figcaption>${esc(g.shots[n][1])}</figcaption></figure>`); } };
    open(); marks.push({ title, page: pages.length - 1, p }); box.innerHTML = head.html; const h = box.querySelector('.ch span,.big span'); if (h) fit(h, box.clientWidth - (story ? 44 : 0));
    for (const u of units(pieces(blocks, g, B))) {
      const room = left(box); let els = put(box, u);
      if (over(box) && box.children.length > els.length) {
        const f = els.length === 1 && els[0].matches('.fig:not(.right)') && els[0].querySelector('img');
        if (f && room > 135) { f.style.cssText = `aspect-ratio:auto;height:${(room - 44).toFixed(0)}px`; } else { els.forEach(e => e.remove()); shut(box); open(); box.append(...els); }
      }
      note(els, p);
    }
    const last = box; pend = () => shut(last); pend.box = cls === 'body' ? last : null; pend.page = p; return left(box) / box.clientHeight;
  };
  if (S.frame) host.style.setProperty('--frame', S.frame); if (S.deep) host.style.setProperty('--deep', S.deep);
  if (B.story) flow('story', B.story.title, B.story.blocks, { html: `<h2 class="big"><span>${ink(B.story.title)}</span></h2>` });
  if (B.quest) flow('quest', B.quest.title, B.quest.blocks, { html: `<h2 class="ch"><span>${ink(B.quest.title)}</span></h2>` });
  B.chapters.forEach((c, i) => flow('body', `${i + 1}. ${c.title}`, c.blocks, { html: `<h2 class="ch"><span>${i + 1}. ${ink(c.title)}</span></h2>` }));
  close(); const credits = g.credits || '';
  if (credits.length >= 170 || S.credits) { const p = add(mk('plain', `<div class="in"><div class="war">CREDITS AND THANKS</div><p>${ink(S.credits || credits)}</p><p>This booklet is set in Bree Serif, Besley, Arimo and Fjalla One, under the SIL Open Font License 1.1.</p></div>`)); marks.push({ title: 'Credits and Thanks', page: pages.length - 1, p }); }
  // Covers and inside pages have to come out even, so spare pages are for writing on.
  while (pages.length % 2 === 0) { const p = add(mk('memo-p', '<div class="in"><h3 class="mid"><span>Notes</span></h3><div class="memo"></div></div>')); if (!marks.some(m => m.title === 'Notes')) marks.push({ title: 'Notes', page: pages.length - 1, p }); }
  add(mk('back', `<div class="brand"><b>J@CK'S PROJECTS</b><span>PLAYS IN YOUR BROWSER</span></div><span class="code">PRINTED ON YOUR SCREEN</span>`));
  pages.forEach((p, i) => { p.id = 'p' + i; if (i && i < pages.length - 1) p.insertAdjacentHTML('beforeend', `<div class="no">${i}</div>`); });
  const top = marks.filter(m => !m.sub), rows = marks.length <= 27 ? marks : marks.filter(m => !m.sub), t2 = (S.logo || '').split('//')[1]?.trim() || '', t1 = t2 && g.title.toLowerCase().endsWith(t2.toLowerCase()) ? g.title.slice(0, -t2.length).replace(/[\s·:-]+$/, '') : g.title;
  toc.insertAdjacentHTML('beforeend', `<div class="box"><h2>${esc(t1)}${t2 && t1 !== g.title ? `<br><span style="font-size:.7em">– ${esc(t2)} –</span>` : ''}</h2><h3>CONTENTS</h3>${(top.length ? rows : marks).map(m => `<a href="#p${m.page}" data-go="${m.page}"${m.sub ? ' class="s"' : ''}><span>${m.sub ? '• ' : ''}${esc(m.title)}</span><i></i><span>${m.page}</span></a>`).join('')}</div>`);
  host.querySelectorAll('.cover').forEach(c => c.fitLogo && c.fitLogo()); return pages;
}

/* ---------- the reader ---------- */
let pages = [], at = 0, single = false, flow = false;
const spread = () => single ? [at] : at === 0 ? [0] : at >= pages.length - 1 && pages.length % 2 === 1 && at % 2 === 0 ? [at - 1, at].filter(n => n % 2 || n === at) : [at % 2 ? at : at - 1, at % 2 ? at + 1 : at];
function show(dir) {
  if (flow) return; const book = $('book'); at = Math.max(0, Math.min(pages.length - 1, at)); if (!single && at) at = at % 2 ? at : at - 1; const s = spread().filter(n => n < pages.length);
  pages.forEach(p => p.classList.remove('l', 'r', 'c')); if (s.length === 1) pages[s[0]].classList.add('c'); else { pages[s[0]].classList.add('l'); pages[s[1]].classList.add('r'); }
  book.classList.remove('next', 'prev'); if (dir) { void book.offsetWidth; book.classList.add(dir); }
  $('num').textContent = s[0] === 0 ? 'Cover' : s[s.length - 1] === pages.length - 1 && s.length === 1 ? 'Back cover' : s.length > 1 ? `${s[0]}–${s[1]} of ${pages.length - 2}` : `${s[0]} of ${pages.length - 2}`;
  $('prev').disabled = s[0] === 0; $('next').disabled = s[s.length - 1] === pages.length - 1;
  try { const u = new URL(location.href); u.searchParams.set('page', s[0]); history.replaceState(null, '', u); } catch (e) { /* address stays as it is */ }
}
function size() { if (flow || !pages.length) return; const d = $('desk').getBoundingClientRect(), was = single; single = d.width < d.height * 1.12; const w = single ? 460 : 920, z = Math.min((d.width - (single ? 16 : 90)) / w, (d.height - 20) / 673), b = $('book'); b.classList.toggle('one', single); b.style.width = w + 'px'; b.style.height = '673px'; b.style.transform = `scale(${z}) translate(-50%,-50%)`; if (was !== single) show(); }
const turn = n => { if (flow) return; const s = spread(), a = at; at = n > 0 ? s[s.length - 1] + 1 : s[0] - 1; if (at < 0 || at > pages.length - 1) { at = a; return; } show(n > 0 ? 'next' : 'prev'); };
function goto(n) { if (flow) pages[n].scrollIntoView({ block: 'start' }); else { const d = n > at ? 'next' : 'prev'; at = n; show(d); } }
function setFlow(on) { flow = on; document.body.classList.toggle('flow', on); $('mode').textContent = on ? 'Page view' : 'Scroll view'; if (!on) { document.body.scrollTop = 0; size(); show(); } try { localStorage.setItem('manual-view', on ? 'flow' : 'page'); } catch (e) { /* not kept */ } }
const shut = () => { if (framed) parent.postMessage({ type: 'library:exit' }, location.origin); else location.href = id ? ROOT + '#' + id : ROOT; };

async function openBook(g) {
  $('ttl').textContent = g.title; document.title = g.title + ' instruction book'; $('desk').hidden = false; for (const k of ['toc', 'mode', 'print']) $(k).hidden = false; $('all').hidden = false; if (framed) $('all').href = './?library';
  const text = g.manual ? await fetch(path(g.manual)).then(r => r.ok ? r.text() : plainBook(g)).catch(() => plainBook(g)) : plainBook(g);
  await Promise.all(['400 20px Bree', '400 12px Besley', '900 20px Besley', 'italic 400 12px Besley', '400 12px Arimo', '700 12px Arimo', '400 20px Fjalla'].map(f => document.fonts.load(f)));
  const lab = document.createElement('div'); lab.className = 'lay'; lab.style.cssText = 'position:absolute;left:0;top:0;width:460px;visibility:hidden'; document.body.append(lab); pages = await build(g, parse(text), lab); $('book').append(...pages); for (const k of ['--frame', '--deep']) $('book').style.setProperty(k, lab.style.getPropertyValue(k)); lab.remove();
  at = Math.max(0, +Q.get('page') || 0); let v = ''; try { v = localStorage.getItem('manual-view') || ''; } catch (e) { /* default view */ }
  single = false; size(); show(); if (Q.get('view') === 'flow' || (Q.get('view') !== 'page' && (innerWidth < 700 ? v !== 'page' : v === 'flow'))) setFlow(true); document.body.dataset.ready = pages.length;
}
async function rack(games) {
  const l = games.filter(g => g.manual).sort((a, b) => a.title.replace(/^(the|a) |^\W+/i, '').localeCompare(b.title.replace(/^(the|a) |^\W+/i, ''))); $('rack').hidden = false;
  $('rack').innerHTML = `<h2>Instruction books</h2>${[['Games', l.filter(g => g.kind === 'game')], ['Apps', l.filter(g => g.kind !== 'game')]].filter(x => x[1].length).map(([n, l]) => `<h3>${n} <small>${l.length}</small></h3><ul>${l.map(g => `<li><a href="?book=${esc(g.id)}${framed ? '&library' : ''}" data-b="${esc(g.id)}"><div class="mini"></div>${esc(g.title)}</a></li>`).join('')}</ul>`).join('')}`;
  await Promise.all(['900 20px Besley', '400 12px Besley', '400 20px Fjalla', '400 12px Arimo'].map(f => document.fonts.load(f)));
  const draw = async a => { const g = l.find(x => x.id === a.dataset.b), t = await fetch(path(g.manual)).then(r => r.ok ? r.text() : '').catch(() => ''), c = cover(g, parse(t).set), m = a.firstChild; m.append(c); c.fitLogo(); c.style.transform = `scale(${m.clientWidth / 460})`; };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); draw(e.target); } }), { root: $('rack'), rootMargin: '300px' }); document.querySelectorAll('#rack a').forEach(a => io.observe(a));
  addEventListener('resize', () => document.querySelectorAll('#rack .mini .pg').forEach(c => c.style.transform = `scale(${c.parentNode.clientWidth / 460})`)); const f = document.querySelector('#rack a'); f && f.focus({ preventScroll: true });
}

$('close').onclick = shut; $('prev').onclick = () => turn(-1); $('next').onclick = () => turn(1); $('toc').onclick = () => goto(2); $('mode').onclick = () => setFlow(!flow);
$('print').onclick = () => { const f = flow; if (f) setFlow(false); const b = $('book'), t = b.style.cssText; window.print(); b.style.cssText = t; if (f) setFlow(true); };
document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); goto(+a.dataset.go); } });
addEventListener('resize', size);
addEventListener('keydown', e => { if (e.key === 'Escape') return shut(); if (!pages.length || flow) return; if (e.key === 'ArrowRight' || e.key === 'PageDown') turn(1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') turn(-1); else if (e.key === 'Home') goto(0); else if (e.key === 'End') goto(pages.length - 1); });
let sx = 0, sy = 0; $('desk').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true }); $('desk').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) turn(dx < 0 ? 1 : -1); }, { passive: true });
// Controller: bumpers or D-pad turn pages, B closes. On the shelf the D-pad moves and A opens.
const was = {}; let primed = false; (function poll() { requestAnimationFrame(poll); let p; try { p = [...navigator.getGamepads()].find(x => x && x.connected); } catch (e) { return; } if (!p) return; const hit = i => { const n = !!(p.buttons[i] && p.buttons[i].pressed), r = n && !was[i]; was[i] = n; return r && primed; }, b = [0, 1, 4, 5, 12, 13, 14, 15].map(hit), ay = p.axes[3] || 0; primed = true; const sc = flow ? document.body : $('rack'); if (Math.abs(ay) > .2) sc.scrollBy(0, ay * 18);
  if (b[1]) return shut(); if (pages.length) { if (b[3] || b[7]) turn(1); if (b[2] || b[6]) turn(-1); if (flow && b[5]) sc.scrollBy(0, 400); if (flow && b[4]) sc.scrollBy(0, -400); return; }
  const l = [...document.querySelectorAll('#rack a')]; if (!l.length) return; const i = Math.max(0, l.indexOf(document.activeElement)), top = l[i].getBoundingClientRect().top, row = l.filter(x => Math.abs(x.getBoundingClientRect().top - top) < 8).length || 1, n = i + (b[7] ? 1 : 0) - (b[6] ? 1 : 0) + (b[5] ? row : 0) - (b[4] ? row : 0); if (n !== i && l[n]) l[n].focus(); if (b[0]) l[i].click(); })();

fetch(ROOT + 'games.json').then(r => r.json()).then(j => { const g = j.games.find(x => x.id === id); if (g) return openBook(g); return rack(j.games); }).catch(e => { console.error(e); $('rack').hidden = false; $('rack').innerHTML = '<h2>The booklets could not load</h2><p>Serve the library from a web address instead of opening it from a folder. The README explains how.</p>'; });
}
