/* Menus, in-stage display and pace-note symbols. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = t => { if (t == null || !isFinite(t)) return '–'; const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 9.95 ? '0' : '') + s.toFixed(1); };
const gap = d => (d < 0 ? '−' : '+') + Math.abs(d).toFixed(1);

const NOTE_COL = { h: ['#d8261c', '#fff'], 1: ['#d8261c', '#fff'], 2: ['#ee6a1f', '#fff'], 3: ['#f39a1c', '#14181f'], 4: ['#f7d11e', '#14181f'], 5: ['#8cc63e', '#14181f'], 6: ['#2f9e52', '#fff'] };
function noteIcon(n) {
  const st = 'fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"';
  if (n.kind === 'corner') {
    const flip = n.dir > 0 ? 'transform="matrix(-1 0 0 1 60 0)"' : '';
    if (n.sev === 'h') return `<svg viewBox="0 0 60 60"><g ${flip}><path ${st} d="M16 56V24a13 13 0 0 1 26 0v12"/><path fill="currentColor" d="M29 33h26L42 50z"/></g></svg>`;
    const a = { 1: 105, 2: 85, 3: 65, 4: 46, 5: 29, 6: 14 }[n.sev] * Math.PI / 180, x0 = 22, y0 = 34, L = 19, x1 = x0 + Math.sin(a) * L, y1 = y0 - Math.cos(a) * L, tx = Math.sin(a), ty = -Math.cos(a);
    const tip = [x1 + tx * 14, y1 + ty * 14], l = [x1 - ty * 11, y1 + tx * 11], r = [x1 + ty * 11, y1 - tx * 11];
    return `<svg viewBox="0 0 60 60"><g ${flip}><path ${st} d="M${x0} 57V${y0 + 3}Q${x0} ${y0 - 3} ${x1.toFixed(1)} ${y1.toFixed(1)}"/><path fill="currentColor" d="M${tip.map(v => v.toFixed(1))}L${l.map(v => v.toFixed(1))}L${r.map(v => v.toFixed(1))}z"/></g></svg>`;
  }
  if (n.kind === 'jump') return `<svg viewBox="0 0 60 60"><path ${st} d="M4 50Q22 50 30 34L34 50H56"/><path ${st} d="M32 20Q42 12 50 22"/><path fill="currentColor" d="M42 22h16l-7 12z"/></svg>`;
  if (n.kind === 'crest') return `<svg viewBox="0 0 60 60"><path ${st} d="M4 48Q20 48 30 30Q40 48 56 48"/><circle cx="30" cy="16" r="5" fill="currentColor"/></svg>`;
  if (n.kind === 'ice') return `<svg viewBox="0 0 60 60"><path ${st} stroke-width="5" d="M30 6v48M9 18l42 24M9 42l42-24M23 11l7 7 7-7M23 49l7-7 7 7"/></svg>`;
  return '<svg viewBox="0 0 60 60"><path fill="currentColor" d="M10 6h5v50h-5zM17 8h10v9H17zM37 8h10v9H37zM27 17h10v9H27zM47 17h6v9h-6zM17 26h10v9H17zM37 26h10v9H37z"/></svg>';
}
function noteCard(n) {
  const [c, t] = n.kind === 'corner' ? NOTE_COL[n.sev] : n.kind === 'ice' ? ['#bfe6fb', '#14181f'] : n.kind === 'finish' ? ['#fff', '#14181f'] : ['#1746d1', '#fff'];
  const tag = n.kind === 'corner' ? (n.sev === 'h' ? 'Hairpin' : n.sev + (n.cut ? " Don't cut" : n.long ? ' Long' : n.tight ? ' Tightens' : n.opens ? ' Opens' : '')) : { jump: 'Jump', crest: 'Crest', ice: 'Ice', finish: 'Finish' }[n.kind];
  return `<div class="pn" style="--c:${c};--t:${t}">${noteIcon(n)}<span>${tag}</span></div>`;
}
function stageMap(p, stroke, w = 3.2, extra = '') {
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < p.n; i += 4) { a = Math.min(a, p.X[i]); b = Math.max(b, p.X[i]); c = Math.min(c, p.Z[i]); d = Math.max(d, p.Z[i]); }
  if (p.north) { const s = 88 / Math.max(b - a, d - c), W = (b - a) * s, H = (d - c) * s; let q = ''; for (let i = 0; i < p.n; i += 3) q += (q ? 'L' : 'M') + ((b - p.X[i]) * s + 6).toFixed(1) + ' ' + ((d - p.Z[i]) * s + 6).toFixed(1); return { box: `0 0 ${(W + 12).toFixed(0)} ${(H + 12).toFixed(0)}`, svg: `<path d="${q}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${((b - p.X[0]) * s + 6).toFixed(1)}" cy="${((d - p.Z[0]) * s + 6).toFixed(1)}" r="${w * 1.5}" fill="${stroke}"/>` }; }
  // Draw the long axis across the picture.
  const s = 88 / Math.max((d - c) * 0.78, (b - a)), H = (b - a) * s, W = (d - c) * s; let q = ''; for (let i = 0; i < p.n; i += 6) q += (q ? 'L' : 'M') + ((p.Z[i] - c) * s + 6).toFixed(1) + ' ' + ((b - p.X[i]) * s + 6).toFixed(1);
  return { box: `0 0 ${(W + 12).toFixed(0)} ${(H + 12).toFixed(0)}`, svg: `<path d="${q}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>${extra}` };
}

/* Set when the game library opened this page */
const IN_LIBRARY = window.parent !== window && /[?&]library\b/.test(location.search);

const UI = {
  screen: '', stack: [], els: {},
  show(name, arg) {
    this.screen = name; this.arg = arg; const m = $('menu'); m.innerHTML = name ? this[name](arg) : ''; $('corner').hidden = !name;
    m.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { Sound.start(); this.act(b.dataset.go, b.dataset.v, b); }));
    m.querySelectorAll('[data-set]').forEach(i => i.addEventListener('input', () => { game.setting(i.dataset.set, i.type === 'range' ? +i.value : i.value); }));
    if (name === 'counties') this.mapInit();
    const f = m.querySelector('[data-first]') || m.querySelector('.item,.btn,select,input'); if (f && Input.device !== 'touch') f.focus({ preventScroll: name === 'result' || name === 'counties' });
    if (!name) $('view').focus({ preventScroll: true });
  },
  open(name, arg) { this.stack.push([this.screen, this.arg]); this.show(name, arg); },
  back() { const p = this.stack.pop(); if (p) this.show(...p); else if (game.state === 'pause') game.resume(); },
  act(go, v) {
    if (go === 'library') { game.save(); parent.postMessage({ type: 'library:exit' }, location.origin); } else if (go === 'back') this.back(); else if (go === 'rally') { if (v === 'world') game.startRally(); else if (v === 'elk') game.startRally(this.elk().map(i => 5 + i), 'Elk River rally'); else if (v.startsWith('p:')) game.startRally(this.packFive(v.slice(2)).map(i => 5 + i), PLACE_NAMES[v.slice(2)] + ' rally'); else if (v === 'any') { const p = []; while (p.length < 5) { const i = Math.random() * game.wv.length | 0; if (!p.includes(i)) p.push(i); } game.startRally(p.map(i => 5 + i), 'Lucky dip'); } else game.startRally([0, 1, 2, 3, 4].map(k => 5 + v * 5 + k), REGIONS[v]); } else if (go === 'course') { this.crs = +v; this.stack = [['home'], ['courses', this.pack]]; game.play(5 + this.crs, 'single'); } else if (go === 'vehicle') { game.setting('vehicle', v); this.show('garage'); const e = document.querySelector(`[data-go=vehicle][data-v=${v}]`); e && e.focus(); } else if (go === 'continue') game.playRally(); else if (go === 'stage') { this.stack = [['home']]; game.play(+v, 'single'); }
    else if (go === 'resume') game.resume(); else if (go === 'restart') game.restart(); else if (go === 'quit') game.quit(); else if (go === 'leave') { const p = game.stage.def.pack; game.quit(); this.open('counties', p); } else if (go === 'next') game.playRally(); else if (go === 'replay') game.replay(); 
    else if (go === 'bind') this.bind(v); else if (go === 'unbind') { delete Input.binds[Input.padId]; game.save(); this.show('controls'); } else if (go === 'again') this.show(this.screen, this.arg); else this.open(go, v);
  },
  foot() { const p = Input.device === 'pad'; const n = PAD_NAMES[Input.brand()]; return Input.device === 'touch' ? '' : `<div class="foot"><span><b>${p ? n[0] : 'Enter'}</b>Select</span><span><b>${p ? n[1] : 'Esc'}</b>Back</span><span>${p ? esc(Input.short(Input.padId)) : Input.blocked ? 'Controllers are blocked in this view' : 'Press any button to use a controller'}</span></div>`; },

  home() {
    const r = game.data.rally, L = r && (r.list || [0, 1, 2, 3, 4]), n = r ? r.done.length : 0, i = r ? L[n] : 0, ok = r && (i < 5 || game.wv.length), W = game.packList('wv'), done = W.filter(c => game.driven(c.id)).length, others = game.wv.length - W.length;
    return `<section class="sheet"><header><h1>Rally!!</h1><p>Real roads from West Virginia to Antarctica, and a co-driver who reads them before you see them.</p><p>Produced by Jack Orville Rose Jr</p></header><div class="body">
      ${ok ? `<button class="item" data-go="continue" data-first><span>Continue rally<small>${esc(r.name || 'World rally')}, stage ${n + 1} of ${L.length}: ${esc(game.def(i).name)}</small></span></button>` : ''}
      <button class="item" data-go="counties" ${ok ? '' : 'data-first'}><span>West Virginia<small>${game.wvState === 'failed' ? 'County roads could not load' : 'Real roads in all 55 counties, Clendenin included'}</small></span><em>${game.wv.length ? done + ' / ' + W.length : ''}</em></button>
      ${game.packs.length ? `<button class="item" data-go="places"><span>More places<small>${game.packs.length} more, from Maine to Antarctica</small></span><em>${game.wv.filter(c => c.pack && game.driven(c.id)).length} / ${others}</em></button>` : ''}
      <button class="item" data-go="rallies"><span>Rallies<small>Five stages back to back. Damage carries over.</small></span></button>
      <button class="item" data-go="stages"><span>World stages<small>Lakes, Alps, snow, savannah and a night forest</small></span></button>
      <button class="item" data-go="garage"><span>Garage</span><em>${esc(game.spec().name)}</em></button>
      <button class="item" data-go="controls"><span>Controls</span><em>${Input.pad ? 'Controller ready' : ''}</em></button>
      <button class="item" data-go="settings"><span>Settings</span></button>
      ${IN_LIBRARY ? '<button class="item" data-go="library"><span>Exit to library</span></button>' : ''}</div>${this.foot()}</section>`;
  },
  places() {
    return `<section class="sheet"><header><h2>More places</h2><p>Real roads from ${game.packs.length} more maps</p></header><div class="body">${game.packs.map(p => { const l = game.packList(p.id), n = new Set(l.map(c => c.county)).size, un = this.unit(p.id); return `<button class="item" data-go="counties" data-v="${p.id}"><span>${esc(p.name)}<small>${l.length} courses in ${n < l.length ? '' : 'all '}${n} ${un}</small></span><em>${l.filter(c => game.driven(c.id)).length} / ${l.length}</em></button>`; }).join('')}</div>${this.foot()}</section>`;
  },
  unit(p) { return p === 'gl' || p === 'aq' ? 'regions' : p === 'pr' ? 'municipalities' : 'counties'; },
  /* Five courses spread across a place */
  packFive(p) { const by = {}; game.wv.forEach((c, i) => { if (c.pack === p) (by[c.county] = by[c.county] || []).push(i); }); const g = Object.values(by), o = []; if (g.length > 9) { const n = g.length / 5, dull = i => (/\d|track$|avenue$|street$|lane$/i.test(game.wv[i].road) ? 2 : 0) + (game.wv[i].n < 900 ? 1 : 0); return [0, 1, 2, 3, 4].map(k => g.slice(Math.ceil(k * n), Math.ceil((k + 1) * n)).flat().reduce((b, i) => dull(i) < dull(b) ? i : b)); } for (let k = 0; o.length < 5 && k < 6; k++) for (const l of g) if (l[k] !== undefined && o.length < 5) o.push(l[k]); return o; },
  rallies() {
    const w = game.data.wins || {}, it = (v, t, sub) => `<button class="item" data-go="rally" data-v="${v}"><span>${esc(t)}<small>${esc(sub)}</small></span><em>${w[t] ? 'P' + w[t] : ''}</em></button>`;
    return `<section class="sheet wide"><header><h2>Rallies</h2><p>You are driving the ${esc(game.spec().name.replace(/^./, c => c.toLowerCase()))}. Rivals get the same vehicle.</p></header><div class="body">${it('world', 'World rally', 'Kaarnajoki, Col de Brume, Vintermyr, Soda Plains, Coed y Nos')}${game.wv.length > 55 ? it('elk', 'Elk River rally', this.elk().map(i => game.wv[i].road).join(', ')) + it('any', 'Lucky dip', 'Five courses at random from all ' + game.wv.length) : ''}${game.packs.length ? '<h3>More places</h3>' : ''}${game.packs.map(p => it('p:' + p.id, p.name + ' rally', this.packFive(p.id).map(i => game.wv[i].road).join(', '))).join('')}${game.wv.length ? '<h3>West Virginia</h3>' + REGIONS.map((n, i) => it(i, n, game.wv.slice(i * 5, i * 5 + 5).map(c => c.county).join(', '))).join('') : `<p class="note">${game.wvState === 'failed' ? 'The county roads could not load. Reload the page to try again.' : 'Loading the county roads'}</p>`}</div>${this.foot()}</section>`;
  },
  stages() {
    return `<section class="sheet wide"><header><h2>World stages</h2></header><div class="body">${STAGES.map((d, i) => { const m = stageMap(game.previews[i], 'currentColor', 3.4), b = game.data.best[game.key(d, game.spec())]; return `<button class="item" data-go="stage" data-v="${i}" ${i === game.lastStage ? 'data-first' : ''}><svg viewBox="${m.box}">${m.svg}</svg><span>${esc(d.name)}<small>${esc(SURF[d.surface].name)}, ${(game.previews[i].finishS / 1000).toFixed(1)} km. ${esc(d.blurb)}</small></span><em>${b ? fmt(b.t) : ''}</em></button>`; }).join('')}</div>${this.foot()}</section>`;
  },

  /* ---------- the county map ---------- */
  counties(arg) {
    if (!game.wv.length) return `<section class="sheet"><header><h2>Map</h2></header><div class="body"><p class="note">${game.wvState === 'failed' ? 'The county roads could not load. Reload the page to try again.' : 'Loading the county roads'}</p><div class="btns"><button class="btn" data-go="back" data-first>Back</button></div></div></section>`;
    const P = this.pack = arg || 'wv', wv = P === 'wv', pk = game.packs.find(p => p.id === P), all = game.packList(P); if (pk && pk.file && !pk.shapes) { const again = ok => { if (this.screen === 'counties' && this.pack === P) { this.bad = ok ? '' : P; this.show('counties', P); } }; if (this.bad !== P) game.ensure(P).then(() => again(true), () => again(false)); const bad = this.bad === P; this.bad = ''; return `<section class="sheet"><header><h2>${esc(pk.name)}</h2></header><div class="body"><p class="note" aria-live="polite">${bad ? 'The roads did not arrive. Check your connection and try again.' : 'Fetching ' + all.length + ' roads'}</p><div class="btns">${bad ? `<button class="btn" data-go="counties" data-v="${P}" data-first>Try again</button>` : ''}<button class="btn alt" data-go="back" ${bad ? '' : 'data-first'}>Back</button></div></div></section>`; }
    const mine = c => c && (c.pack || 'wv') === P;
    if (!mine(game.wv[this.crs])) { const l = game.wv[game.lastStage - 5]; this.crs = mine(l) ? game.lastStage - 5 : Math.max(0, game.wv.findIndex(c => wv ? c.id === 'clendenin' : c.pack === P)); }
    // Each area has a name, an outline where there is one, and a point
    this.areas = wv ? game.wv.slice(0, 55).map(c => { let d = '', x = 0, y = 0; for (let k = 0; k < c.shape.length; k += 2) { d += (k ? 'L' : 'M') + c.shape[k] + ' ' + c.shape[k + 1]; x += c.shape[k]; y += c.shape[k + 1]; } return { n: c.county, d: d + 'z', x: x / c.shape.length * 2, y: y / c.shape.length * 2 }; }) : pk.file ? pk.shapes.map(([n, d, x, y]) => ({ n, d, x, y })) : pk.dots.map(([n, x, y]) => ({ n, d: (pk.shapes.find(s => s[0] === n) || [])[1] || '', x, y, dot: 1 }));
    this.cty = Math.max(0, this.areas.findIndex(a => a.n === game.wv[this.crs].county)); const A = this.areas, un = wv ? 'counties' : this.unit(P), one = { counties: 'County', regions: 'Region', municipalities: 'Municipality' }[un], box = wv ? '-6 -6 868 778' : `-34 -14 ${pk.size[0] + 60} ${pk.size[1] + 28}`, r = wv ? 0 : (pk.size[0] + pk.size[1]) / 125, sky = wv ? Object.entries(CONDITIONS).filter(([k]) => k !== 'day') : placeSkies({ pack: P }).map(k => [k, CONDITIONS[k]]);
    const opt = A.map((a, i) => [a.n, i]).sort((x, y) => x[0].localeCompare(y[0]));
    return `<section class="sheet map"><header><h2>${wv ? 'West Virginia' : esc(pk.name)}</h2><p>${A.filter(a => game.countyDriven(a.n, P)).length} of ${A.length} ${un} and ${all.filter(c => game.driven(c.id)).length} of ${all.length} courses driven</p></header><div class="body cols"><div id="wv" tabindex="0" role="application" aria-label="Map. Arrow keys move between ${un}, Enter drives." data-first><svg viewBox="${box}">${wv ? '' : `<path class="land" d="${pk.outline || ''}"/>`}${A.map((a, i) => a.d ? `<path d="${a.d}" data-c="${i}" class="${game.countyDriven(a.n, P) ? 'dn' : ''}"/>` : '').join('')}<path id="cur" d=""/>${A.map((a, i) => a.dot ? `<circle cx="${a.x}" cy="${a.y}" r="${r.toFixed(1)}" data-c="${i}" class="${game.countyDriven(a.n, P) ? 'dn' : ''}"/>` : '').join('')}</svg></div>
      <div class="info"><div id="cinfo" aria-live="polite"></div>
      <label class="pick" for="cpick">${one}<select id="cpick">${opt.map(([n, i]) => `<option value="${i}">${esc(n)}</option>`).join('')}</select></label>
      <label class="pick" for="crs">Course<select id="crs"></select></label>
      <label class="pick" for="s_sky">Conditions<select id="s_sky" data-set="sky">${[['default', 'Local'], ...sky].map(([v, n]) => `<option value="${v}" ${game.set.sky === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <div class="btns"><button class="btn" id="cgo">Drive</button><button class="btn alt" data-go="garage">${esc(game.spec().name)}</button><button class="btn alt" data-go="courses" data-v="${P}">All courses</button></div></div></div>
      <div class="foot"><span>Roads, water and buildings © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. Hills are estimated.</span></div></section>`;
  },
  mapInit() {
    if (!$('wv')) return; $('wv').addEventListener('click', e => { const c = e.target.dataset.c; if (c !== undefined) this.county(+c); }); $('wv').addEventListener('dblclick', () => this.goCounty());
    $('cpick').addEventListener('input', e => this.county(+e.target.value)); $('cgo').addEventListener('click', () => { Sound.start(); this.goCounty(); }); $('crs').addEventListener('input', e => this.county(this.cty, +e.target.value)); $('s_sky').addEventListener('input', () => this.county(this.cty, this.crs)); this.county(this.cty, this.crs);
  },
  goCounty() { game.play(5 + this.crs, 'single'); },
  /* Clendenin plus the courses closest to it */
  elk() { const z = game.wv.findIndex(c => c.id === 'clendenin'); if (z < 0) return [0, 1, 2, 3, 4]; const a = game.wv[z]; return game.wv.map((c, i) => [i, Math.hypot((c.lon - a.lon) * 0.78, c.lat - a.lat)]).sort((p, q) => p[1] - q[1]).slice(0, 5).map(p => p[0]); },
  inCounty(n, p = this.pack || 'wv') { return game.wv.map((c, i) => [c, i]).filter(([c]) => c.county === n && (c.pack || 'wv') === p).sort((a, b) => (b[0].id === 'clendenin') - (a[0].id === 'clendenin')); },
  county(cy, pick) {
    this.cty = cy; const ar = this.areas[cy], list = this.inCounty(ar.n), i = this.crs = pick ?? list[0][1]; $('crs').innerHTML = list.map(([c, k]) => `<option value="${k}">${esc(c.road)}${game.driven(c.id) ? ' (driven)' : ''}</option>`).join(''); $('crs').value = i; const c = game.wv[i], d = game.def(5 + i), sf = c.pack && d.cond !== 'winter' ? { snow: 'Ice and snow', tarmac: 'Paved', gravel: 'Gravel', dirt: 'Red dirt', mud: 'Mud' }[d.surface] : ''; $('cur').setAttribute('d', ar.d); document.querySelectorAll('#wv circle').forEach(e => e.classList.toggle('on', +e.dataset.c === cy)); $('cpick').value = cy; const m = stageMap(game.previews[5 + i], 'currentColor', 2.6), b = game.data.best[game.key(d, game.spec())], ft = sg => (Math.round(c.y.reduce((q, y, k) => k ? q + Math.max(0, sg * (y - c.y[k - 1])) : 0, 0) / 10 * 3.281 / 10) * 10).toLocaleString('en-US');
    $('cinfo').innerHTML = `<svg viewBox="${m.box}">${m.svg}</svg><h3>${esc(c.county)}</h3><p><b>${esc(c.road)}</b><br>${sf ? sf : d.cond === 'winter' ? (c.surf === 'p' ? 'Snow on pavement' : 'Snow on gravel') : { tarmac: 'Paved', gravel: 'Gravel', dirt: 'Dirt', mud: 'Muddy gravel' }[d.surface]}, ${(game.previews[5 + i].finishS / 1609).toFixed(1)} mi<br>Climbs about ${ft(1)} ft, drops ${ft(-1)} ft<br>${CONDITIONS[d.cond]}${c.creek ? ', by ' + esc(c.creek) : ''}${c.near && c.near !== c.road ? '<br>Near ' + esc(c.near) : ''}${c.id === 'clendenin' ? '<br>Through town, over the Elk and up Thorofare Road' : ''}</p><p class="bt">${b ? 'Best ' + fmt(b.t) : 'Not driven yet in this vehicle'}</p>`;
  },
  /* Step to the nearest county in a direction. */
  mapMove(m) {
    const cen = this.areas.map(a => [a.x, a.y]), [x, y] = cen[this.cty], v = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[m]; let best = -1, bd = 1e9;
    cen.forEach(([a, b], i) => { const dx = a - x, dy = b - y, f = dx * v[0] + dy * v[1], s = Math.abs(dx * v[1]) + Math.abs(dy * v[0]); if (i === this.cty || f < (this.pack === 'wv' ? 8 : 2) || s > f * (this.pack === 'wv' ? 1.7 : 3)) return; const q = f + s * 1.6; if (q < bd) { bd = q; best = i; } }); if (best < 0) return false; this.county(best); return true;
  },

  courses(arg) {
    const P = this.pack = arg || 'wv', L = game.packList(P), by = [...new Set(L.map(c => c.county))].sort(), row = ([c, i]) => { const d = game.def(5 + i), b = game.data.best[game.key(d, game.spec())]; return `<button class="item" data-go="course" data-v="${i}" ${i === this.crs ? 'data-first' : ''}><span>${esc(c.road)}<small>${(game.previews[5 + i].finishS / 1609).toFixed(1)} mi, ${{ tarmac: 'paved', gravel: 'gravel', dirt: 'dirt', mud: 'muddy gravel', snow: c.surf === 'i' ? 'ice and snow' : 'snow' }[d.surface]}, ${CONDITIONS[d.cond].toLowerCase()}${c.near && c.near !== c.road ? ', near ' + esc(c.near) : ''}</small></span><em>${b ? fmt(b.t) : game.driven(c.id) ? 'Driven' : ''}</em></button>`; };
    return `<section class="sheet wide"><header><h2>All courses</h2><p>${L.length} roads in ${P === 'wv' ? 'West Virginia' : PLACE_NAMES[P]}. Left and right skip ahead.</p></header><div class="body">${by.map(n => `<h3>${esc(n)}${P === 'wv' ? ' County' : ''}</h3>${this.inCounty(n, P).map(row).join('')}`).join('')}</div>${this.foot()}</section>`;
  },
  garage() {
    const sp = game.spec(), road = sp.style, fig = v => `${Math.round(v.kw * 1.341 / 5) * 5} hp, ${(Math.round(v.mass * 2.205 / 50) * 50).toLocaleString('en-US')} lb, ${v.fd === 0 ? 'rear' : v.fd === 1 ? 'front' : 'four'}-wheel drive`, list = k => VEHICLES.filter(v => v.kind === k).map(v => `<button class="item" data-go="vehicle" data-v="${v.id}" ${v === sp ? 'data-first' : ''}><span>${esc(v.name)}<small>${esc(v.blurb)}<br>${fig(v)}</small></span><em>${v === sp ? 'Selected' : ''}</em></button>`).join('');
    return `<section class="sheet"><header><h2>Garage</h2></header><div class="body">
      <label class="row" for="s_col"><span>Color</span><select id="s_col" data-set="${road ? 'paint' : 'livery'}">${(road ? PAINTS.map(p => p[0]) : LIVERIES.map(l => l.name)).map((n, i) => `<option value="${i}" ${i === (road ? game.set.paint : game.set.livery) ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
      <h3>Trucks</h3>${list('Truck')}<h3>Everyday cars</h3>${list('Everyday')}<h3>Rally</h3>${list('Rally')}</div>${this.foot()}</section>`;
  },
  settings() {
    const s = game.set, sel = (k, t, o, h = '') => `<label class="row" for="s_${k}"><span>${t}${h ? `<small>${h}</small>` : ''}</span><select id="s_${k}" data-set="${k}">${o.map(([v, n]) => `<option value="${v}" ${String(s[k]) === String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
    const rng = (k, t, a, b, st) => `<label class="row" for="s_${k}"><span>${t}</span><input id="s_${k}" type="range" data-set="${k}" min="${a}" max="${b}" step="${st}" value="${s[k]}"></label>`;
    const oo = [['1', 'On'], ['0', 'Off']];
    return `<section class="sheet wide"><header><h2>Settings</h2></header><div class="body">
      ${sel('level', 'Rivals', [['club', 'Club'], ['national', 'National'], ['works', 'Works teams']])}
      ${sel('gears', 'Gearbox', [['auto', 'Automatic'], ['manual', 'Manual']])}
      ${sel('steerHelp', 'Countersteer help', oo, 'Leans the front wheels into a slide')}
      ${sel('stab', 'Stability help', [['1', 'Full'], ['0.5', 'Some'], ['0', 'Off']], 'Eases the nose back in big slides')}
      ${sel('voice', 'Co-driver voice', oo, CoDriver.has ? '' : 'Uses your device’s voices. None found yet.')}
      ${sel('lead', 'Pace note timing', [['0.75', 'Late'], ['1', 'Normal'], ['1.35', 'Early']])}
      ${rng('vol', 'Volume', 0, 1, 0.05)}
      ${sel('quality', 'Graphics', [['low', 'Low'], ['med', 'Medium'], ['high', 'High']], 'Applies from the next stage load')}
      ${sel('units', 'Speed', [['kmh', 'km/h'], ['mph', 'mph']])}
      ${sel('ghost', 'Ghost car', oo)}
      ${sel('fps', 'Show frame rate', oo, 'Handy if anything stutters')}
      <div class="btns"><button class="btn" data-go="back">Done</button></div></div></section>`;
  },
  controls() {
    const p = Input.pad, s = game.set;
    return `<section class="sheet wide"><header><h2>Controls</h2><p>${p ? esc(Input.short(p.id)) : Input.blocked ? 'No controller access in this view' : 'No controller found yet'}</p></header><div class="body">
      ${Input.blocked ? '<p class="note warn">This view does not let the game read controllers. Open the page in its own browser tab, in Chrome or Edge, and try again. The keyboard works either way.</p>' : !p ? '<p class="note">Plug in or pair a controller, click the game once, then press any button on it. Xbox, PlayStation, Switch Pro and most USB wheels work.</p>' : ''}
      ${p ? `<div class="padview"><svg id="stick" viewBox="-52 -52 104 104"><circle r="50" fill="#dcd9cc"/><circle r="${50 * s.dead}" fill="none" stroke="#5b616b"/><circle id="dot" r="9" fill="#1746d1"/></svg><div class="meter"><span>Steer</span><i><b id="mS"></b></i><span>Throttle</span><i><b id="mT"></b></i><span>Brake</span><i><b id="mB"></b></i><span>Handbrake</span><i><b id="mH"></b></i></div></div>` : ''}
      ${ACTIONS.map(([a, n], i) => `<div class="row"><span>${n}<small>Keyboard: ${esc(Input.keyLabel[a])}</small></span>${p ? `<button class="bind" data-go="bind" data-v="${a}" ${i ? '' : 'data-first'} aria-label="Change ${n}">${esc(Input.label(Input.map()[a]))}</button>` : '<span></span>'}</div>`).join('')}
      <label class="row" for="s_dead"><span>Stick dead zone</span><input id="s_dead" type="range" data-set="dead" min="0" max="0.3" step="0.01" value="${s.dead}"></label>
      <label class="row" for="s_curve"><span>Steering curve<small>Right is gentler around the centre</small></span><input id="s_curve" type="range" data-set="curve" min="1" max="2.4" step="0.05" value="${s.curve}"></label>
      <label class="row" for="s_rumble"><span>Vibration</span><input id="s_rumble" type="range" data-set="rumble" min="0" max="1" step="0.1" value="${s.rumble}"></label>
      <div class="btns"><button class="btn" data-go="back">Done</button>${p ? '<button class="btn alt" data-go="unbind">Reset to defaults</button>' : ''}</div></div></section>`;
  },
  bind(a) { const b = document.querySelector(`.bind[data-v="${a}"]`); if (!b) return; b.textContent = a === 'steer' ? 'Steer right' : 'Press or move it'; b.classList.add('cap'); Input.startCapture(a, () => { game.save(); if (this.screen === 'controls') { this.show('controls'); const n = document.querySelector(`.bind[data-v="${a}"]`); n && n.focus(); } }); },
  pause() {
    return `<section class="sheet"><header><h2>Paused</h2></header><div class="body"><button class="item" data-go="resume" data-first>Resume</button>${game.mode === 'single' ? '<button class="item" data-go="restart">Restart stage</button>' : ''}<button class="item" data-go="controls">Controls</button><button class="item" data-go="settings">Settings</button><button class="item" data-go="quit"><span>Leave stage${game.mode === 'rally' ? '<small>You can continue the rally from this stage later</small>' : ''}</span></button></div>${this.foot()}</section>`;
  },
  table(rows, title) { return `<table><thead><tr><th>${title}</th><th></th><th>Time</th><th>Gap</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${r.me ? 'me' : ''}"><td>${i + 1}</td><td>${esc(r.name)}</td><td>${fmt(r.t)}</td><td>${i ? gap(r.t - rows[0].t) : ''}</td></tr>`).join('')}</tbody></table>`; },
  result(r) {
    const last = r.rally && r.rally.done.length >= r.rally.n;
    return `<section class="sheet wide"><header><h2>${esc(r.def.name)}</h2><p>${r.def.county ? esc(r.def.region) + '. ' : ''}${esc(r.spec.name)}. ${r.pos === 1 ? 'Stage win' : 'P' + r.pos + ' on the stage'}${r.pen ? `, including ${r.pen} s of penalties` : ''}</p></header><div class="body">
      <div class="big"><b>${fmt(r.t)}</b><span>${r.old ? `<span class="${r.t < r.old ? 'good' : 'bad'}">${gap(r.t - r.old)}</span> against your best` : 'Your first time here'}</span><span>Top speed ${game.spd(r.vmax)}</span></div>
      ${this.table(r.rows, 'Stage')}${r.overall ? '<div style="height:14px"></div>' + this.table(r.overall, 'Overall') : ''}
      ${r.rally ? `<p class="note">${last ? (r.overall[0].me ? 'You won the rally.' : 'You finished the rally P' + (r.overall.findIndex(x => x.me) + 1) + '.') : r.dmg > 0.04 ? 'Service repaired half the damage before the next stage.' : 'No damage to repair.'}</p>` : ''}
      <div class="btns">${r.rally && !last ? '<button class="btn" data-go="next" data-first>Next stage</button>' : ''}${!r.rally ? '<button class="btn" data-go="restart" data-first>Drive again</button>' : ''}<button class="btn alt" data-go="replay">Watch replay</button>${!r.rally && r.def.county ? '<button class="btn alt" data-go="leave">County map</button>' : ''}<button class="btn alt" data-go="quit">${last ? 'Finish' : 'Main menu'}</button></div></div></section>`;
  },

  /* Controller and arrow-key movement around a menu */
  nav(m) {
    if (m === 'ok') Sound.start();
    if (this.screen === 'counties' && document.activeElement && document.activeElement.id === 'wv') { if (m === 'ok') return this.goCounty(); if (['up', 'down', 'left', 'right'].includes(m)) { if (!this.mapMove(m) && (m === 'down' || m === 'right')) $('cpick').focus(); return; } }
    const els = [...$('menu').querySelectorAll('#wv,button:not([disabled]),select,input')], cur = document.activeElement, i = els.indexOf(cur); if (!els.length) return;
    if (m === 'ok') { if (i >= 0) { if (cur.tagName === 'SELECT') this.step(cur, 1, true); else if (cur.tagName === 'BUTTON') cur.click(); } else els[0].focus(); return; }
    if (m === 'back') { if (this.screen === 'result') return; this.back(); return; } if (m === 'start') { if (game.state === 'pause') game.resume(); return; }
    if ((m === 'left' || m === 'right') && cur && (cur.tagName === 'SELECT' || cur.type === 'range')) { this.step(cur, m === 'right' ? 1 : -1); return; }
    const hop = this.screen === 'courses' && (m === 'left' || m === 'right') ? 12 : 1, d = (m === 'down' || m === 'right' ? 1 : -1) * hop, n = els[i < 0 ? 0 : (i + d + els.length) % els.length]; n.focus(); n.scrollIntoView({ block: 'nearest' });
  },
  step(el, d, wrap) { if (el.tagName === 'SELECT') { const n = el.options.length; el.selectedIndex = wrap ? (el.selectedIndex + d + n) % n : clamp(el.selectedIndex + d, 0, n - 1); } else el.value = +el.value + d * (el.max - el.min) / 20; el.dispatchEvent(new Event('input', { bubbles: true })); },
  live() {
    if (this.screen !== 'controls' || !Input.pad) { if (this.screen === 'controls' && !!Input.pad !== !!$('dot')) this.show('controls'); return; } if (!$('dot')) { this.show('controls'); return; }
    const p = Input.pad, d = Input.drive; $('dot').setAttribute('transform', `translate(${(p.axes[0] || 0) * 40} ${(p.axes[1] || 0) * 40})`);
    const s = d.steer; $('mS').style.transform = `translateX(${s < 0 ? 50 + s * 50 : 50}%) scaleX(${Math.abs(s) / 2})`; $('mT').style.transform = `scaleX(${d.throttle})`; $('mB').style.transform = `scaleX(${d.brake})`; $('mH').style.transform = `scaleX(${d.hand})`;
  },

  /* ---------- in-stage display ---------- */
  hudInit(stage, def) { $('stageName').textContent = def.name; this.pc = -1; this._time = ''; $('sp1').style.bottom = '34%'; $('sp2').style.bottom = '67%'; this.noteKey = ''; $('delta').textContent = ''; $('delta').className = ''; this.msg('', ''); },
  msg(a, b, t = 0) { $('msg').textContent = a; $('sub').textContent = b || ''; this.msgT = t; },
  hud(g, dt) {
    const c = g.car, st = g.stage, s = c.proj.s; const put = (id, t) => { if (this['_' + id] !== t) { this['_' + id] = t; $(id).textContent = t; } }; put('time', fmt(g.time + g.pen)); const pc = Math.round(clamp(s / st.finishS, 0, 1) * 500) / 5; if (pc !== this.pc) { this.pc = pc; $('fill').style.height = pc + '%'; $('me').style.bottom = `calc(${pc}% - 5px)`; }
    if (this.msgT > 0 && (this.msgT -= dt) <= 0) this.msg('', '');
    let i = st.notes.findIndex(n => (n.kind === 'corner' ? lerp(n.s, n.e, 0.6) : n.e) > s); if (i < 0) i = st.notes.length - 1; const key = i + '';
    if (key !== this.noteKey) { this.noteKey = key; $('notes').innerHTML = st.notes.slice(i, i + 4).map(noteCard).join('') + '<div id="dist"></div>'; }
    const d = st.notes[i].s - s; const dt2 = d > 12 ? Math.round(d / 10) * 10 + ' m' : ''; if (dt2 !== $('dist').textContent) $('dist').textContent = dt2; if ((this.dialT = (this.dialT || 0) - dt) <= 0) { this.dialT = 0.03; this.dial(c, g); }
  },
  dial(c, g) {
    const x = $('dial').getContext('2d'), W = 460, H = 400, cx = 250, cy = 226, R = 158, a0 = 2.35, a1 = 6.75, red = c.C.redline, top = Math.ceil(red * 1.05 / 1000) * 1000, stepK = red < 3500 ? 500 : 1000, A = r => lerp(a0, a1, clamp(r / top, 0, 1)); x.clearRect(0, 0, W, H);
    x.lineCap = 'butt'; x.lineWidth = 30; x.strokeStyle = 'rgba(16,21,30,.74)'; x.beginPath(); x.arc(cx, cy, R, a0 - 0.04, a1 + 0.04); x.stroke(); x.beginPath(); x.fillStyle = 'rgba(16,21,30,.74)'; x.arc(cx, cy, R - 14, 0, 7); x.fill();
    x.strokeStyle = '#e2331f'; x.lineWidth = 22; x.beginPath(); x.arc(cx, cy, R, A(red * 0.935), a1); x.stroke(); x.strokeStyle = c.rpm > red * 0.92 ? '#ffd60a' : '#fff'; x.beginPath(); x.arc(cx, cy, R, a0, A(c.rpm)); x.stroke();
    x.fillStyle = '#fff'; x.font = '700 24px "Saira Condensed", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let k = 0; k <= top; k += stepK) { const a = A(k); x.fillText(k / 1000, cx + Math.cos(a) * (R - 38), cy + Math.sin(a) * (R - 38)); }
    x.font = '800 118px "Saira Condensed", sans-serif'; x.fillText(c.gear < 0 ? 'R' : c.gear, cx, cy - 24); const mph = g.set.units === 'mph'; x.font = '800 62px "Saira Condensed", sans-serif'; x.fillText(Math.round(Math.abs(c.speed) * (mph ? 2.237 : 3.6)), cx, cy + 62); x.font = '600 24px "Saira Condensed", sans-serif'; x.fillText(mph ? 'mph' : 'km/h', cx, cy + 104);
    if (c.damage > 0.02) { x.fillStyle = 'rgba(16,21,30,.74)'; x.fillRect(16, 344, 150, 44); x.fillStyle = '#fff'; x.font = '600 22px "Saira Condensed", sans-serif'; x.textAlign = 'left'; x.fillText('Damage', 26, 358); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(26, 372, 130, 8); x.fillStyle = c.damage > 0.6 ? '#ff4a33' : '#ffd60a'; x.fillRect(26, 372, 130 * c.damage, 8); }
    if (Input.drive.hand > 0.3) { x.fillStyle = '#ff4a33'; x.textAlign = 'center'; x.font = '700 26px "Saira Condensed", sans-serif'; x.fillText('Handbrake', cx, cy + 134); }
  },
};
