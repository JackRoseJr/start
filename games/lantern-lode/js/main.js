/* Lantern Lode. Produced by Jack Orville Rose Jr */
import { World, BoardView, GEM } from './scene.js';
/* ---------- Game flow, input and screens ---------- */
const $ = id => document.getElementById(id), KEY = 'lanternlode1';
const DEF = { done:0, stars:[], best:[], endless:0, endBest:0, seen:0, sfx:80, music:55, track:0, speed:1, qual:-1, skill:1, size:1 };
let D = { ...DEF }; try { D = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} };
const SPEEDS = [.7, 1, 1.45], LV = LL.LEVELS.length;
let world, views = [], G = null, screen = 'load', backTo = 'title', coarse = matchMedia('(pointer:coarse)').matches, showing = true;

function shaftEvents(i) { return (type, d) => {
  const g = G; if (!g) return; const s = g.s[i] || g.attract, x0 = views[i].x0, quiet = g.mode === 'attract', S = quiet ? null : Snd, T = world.tamper, X = c => x0 + c.x - 4;
  if (type === 'clear') {
    d.cells.forEach(c => { const hex = c.k === 'rock' ? 0x9b9187 : GEM[c.c]; world.burst(X(c), c.y+.5, hex, c.k === 'bug' ? 14 : c.k === 'rock' ? 8 : 6, c.k === 'bug' ? 1.1 : .8); if (c.k !== 'rock') world.flash(X(c), c.y+.5, hex, c.k === 'bug' ? 3 : 1.7); });
    if (!quiet && !calm) world.shake = Math.min(1, world.shake + .1 + d.chain*.09 + d.bugs*.04); S?.clear(d.chain, d.bugs); if (d.bugs || d.chain > 1) T.joy = Math.min(1.6, .5 + d.chain*.3);
    if (!quiet && g.s.length === 1) { if (d.chain > 1) say(`Chain ×${d.chain}`, `+${d.pts}`); else if (d.lines > 1) say('Double line', `+${d.pts}`); else if (d.bugs > 2) say(`${d.bugs} freed`, `+${d.pts}`); }
  } else if (type === 'move-end') { const n = d.chain + d.lines - 2; if (g.s.length > 1 && n > 0) { const o = g.s[1-i]; o.pending += Math.min(6, n + 1); } }
  else if (type === 'beam') { world.flash(x0, d.y+.5, GEM[d.c], 6, true); for (let k=0;k<9;k++) world.sparks(x0+k-4, d.y+.5, 0xffffff, 3, .8); S?.beam(); }
  else if (type === 'blast') { S?.blast(); world.flash(x0+d.x-4, d.y+.5, 0xffa040, 9); world.sparks(x0+d.x-4, d.y+.5, 0xffb050, 60, 2.2); if (!quiet && !calm) world.shake = 1.6; }
  else if (type === 'lock') { S?.lock(slam); world.sparks(x0+d.x-4, d.y+.05, 0xffe6b8, slam ? 9 : 3, .55); if (slam && !quiet && !calm) world.shake = Math.max(world.shake, .16); slam = false; if (g.mode === 'solo' || g.mode === 'endless') keep(); }
  else if (type === 'slam') slam = true;
  else if (type === 'clang') { S?.clang(); world.sparks(X(d), d.y+.5, 0xfff0c8, 14); }
  else if (type === 'kick') { S?.kick(); world.burst(X(d), d.y+.3, 0x9b9187, 5, .5); }
  else if (type === 'rubble') { S?.rubble(); if (!quiet && !calm) world.shake = .7; }
  else if (type === 'won' || type === 'lost') { if (!quiet) finish(i, type); }
  else if (S && S[type]) S[type](d);
}; }
let slam = false; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let sayT; function say(big, small, hold) { const e = $('say'); e.className = ''; e.replaceChildren(Object.assign(document.createElement('b'), { textContent:big }), Object.assign(document.createElement('span'), { textContent:small || '' })); void e.offsetWidth; e.className = hold ? 'hold' : 'pop'; clearTimeout(sayT); sayT = setTimeout(() => { e.className = ''; e.replaceChildren(); }, hold ? 2600 : 1300); }

/* ----- starting and ending shifts ----- */
const snap = () => G && G.over === undefined && (G.mode === 'solo' || G.mode === 'endless') ? { mode:G.mode, n:G.n, base:G.base, s:G.s[0].save() } : null;
let saved = null; function keep() { saved = snap(); try { saved ? localStorage.setItem(KEY+'.run', JSON.stringify(saved)) : localStorage.removeItem(KEY+'.run'); } catch {} }
const drop = () => { saved = null; try { localStorage.removeItem(KEY+'.run'); } catch {} };
const NEW = { 1:'New gem: garnet, and its scorpions', 2:'New gem: aquamarine, and its moths', 3:'New gem: moonstone, and its spiders', 4:'New gem: opal. It matches any colour', 5:'New gem: star stones. Match one to clear its row' };
const inRegion = n => Math.max(0, Math.min(6, D.done - Math.floor(n/6)*6));
function begin(mode, n = 0, from) {
  Snd.init(); const seed = Math.floor(Math.random()*1e9), sp = SPEEDS[D.speed]; G = { mode, n, base:from?.base || 0, s:[], pilots:[], t:0 }; let o;
  if (mode === 'solo') o = { level:n, speed:sp, seed };
  else if (mode === 'endless') o = { level:Math.min(29, n*2), region:n%5, speed:sp, seed, odd:2, set:LL.endlessSet(n, LL.rng(seed+5)), rows:LL.endlessRows(n, LL.rng(seed)) };
  else o = { level:[2,8,16][D.size], region:0, speed:sp, seed, odd:2, set:LL.endlessSet(0, LL.rng(seed+5)), rows:LL.endlessRows([1,6,12][D.size], LL.rng(seed)) };
  const N = mode === 'race' || mode === 'duo' ? 2 : 1;
  for (let i=0;i<N;i++) G.s.push(from ? LL.Shaft.load(from.s, shaftEvents(i)) : new LL.Shaft({ ...o, emit:shaftEvents(i) }));
  G.pilots = [null, null]; if (mode === 'race') G.pilots[1] = new LL.Pilot(G.s[1], [.34,.2,.1][D.skill], [.4,.16,0][D.skill]); G.auto = false; $('bAuto').classList.remove('on');
  const reg = G.s[0].region; N > 1 ? world.dress([2,8,20][D.size], 3) : mode === 'solo' ? world.dress(n, inRegion(n)) : world.dress(reg*6 + Math.floor(n/5)%6, Math.min(6, 2 + Math.floor(n/5))); inputs.forEach(q => q.reset()); show('hud'); Snd.go(); keep();
  if (N === 1) say(mode === 'solo' ? LL.LEVELS[n][0] : `Seam ${n+1}`, from ? 'Welcome back' : mode === 'solo' && NEW[n] ? NEW[n] : reg && (mode === 'endless' || n%6 === 0) ? LL.REGIONS[reg].rule : LL.REGIONS[reg].name, true); else say('Dig!', mode === 'race' ? 'First clear shaft wins' : 'Left: A D S W   Right: arrow keys', true);
}
function finish(i, how) {
  if (G.over !== undefined) return; G.over = i; const g = G, s = g.s[0], win = how === 'won'; drop();
  const btn = (t, go, hot) => `<button data-go="${go}"${hot?' class="hot"':''}>${t}</button>`; let H, P, R, st = 0, stats = [];
  if (g.mode === 'race' || g.mode === 'duo') { const w = win ? i : 1-i; H = g.mode === 'race' ? (w ? 'The machine wins' : 'You win the race') : w ? 'Right shaft wins' : 'Left shaft wins'; P = win ? 'Shaft cleared.' : 'The other shaft filled to the top.'; stats = [['Critters freed', g.s.map(q=>q.freed).join(' – ')], ['Score', g.s.map(q=>q.score.toLocaleString()).join(' – ')]]; R = btn('Rematch','retry',1)+btn('Menu','quit'); (g.mode==='race'&&w ? Snd.lost : Snd.won)(); if (!w) world.tamper.joy = 3; }
  else {
    const auto = g.assisted; let bonus = 0; if (win) { bonus = Math.max(0, s.par*2 - s.drops)*50; s.score += bonus; Snd.won(); world.tamper.joy = 3; for (let k=0;k<10;k++) setTimeout(()=>world.burst(Math.random()*8-4, 3+Math.random()*10, GEM[k%6], 8, 1.2), k*110); } else Snd.lost();
    st = win ? s.drops <= s.par ? 3 : s.drops <= s.par*1.7 ? 2 : 1 : 0; const total = g.base + s.score;
    stats = [['Score', total.toLocaleString()], ['Pairs used', `${s.drops} / ${s.par}`], ['Best chain', '×'+Math.max(1,s.bestChain)]]; if (bonus) stats.push(['Spare pairs', '+'+bonus.toLocaleString()]);
    if (g.mode === 'solo') { const last = g.n === LV-1; if (win && !auto) { D.done = Math.max(D.done, g.n+1); D.stars[g.n] = Math.max(D.stars[g.n]||0, st); D.best[g.n] = Math.max(D.best[g.n]||0, s.score); world.dress(g.n, inRegion(g.n)); }
      H = win ? last ? 'The mine is clear' : 'Shaft clear' : 'Shaft blocked'; P = win ? auto ? 'Autopilot helped, so this one isn’t recorded.' : last ? 'Every critter is out and every lamp is lit. Tamper is putting the kettle on.' : st === 3 ? 'A clean dig, with pairs to spare.' : `Use ${s.par} pairs or fewer for three stars.` : `${s.bugs().length} still down there. The pile reached the top.`;
      R = win ? (last || (auto && g.n >= D.done) ? '' : btn('Next level','nextlevel',1))+btn('Play again','retry',last)+btn('Mine map','map') : btn('Try again','retry',1)+btn('Mine map','map'); }
    else { if (win) g.total = total; if (!auto) { D.endless = Math.max(D.endless, win ? g.n+1 : g.n); D.endBest = Math.max(D.endBest, total); } H = win ? `Seam ${g.n+1} clear` : 'Shift over'; P = win ? 'The next one is deeper.' : `You reached seam ${g.n+1}.`; R = win ? btn('Dig deeper','deeper',1)+btn('Stop here','quit') : btn('New shift','endless',1)+btn('Menu','quit'); }
    store();
  }
  setTimeout(() => { if (G !== g) return; $('dH').textContent = H; $('dP').textContent = P; $('dStars').innerHTML = st ? pips(st) : ''; $('dStats').replaceChildren(...stats.map(([k,v]) => { const d = document.createElement('div'), m = document.createElement('small'); m.textContent = k; d.append(m, v); return d; })); $('dRow').innerHTML = R; show('done'); }, 1300);
}
const pips = n => `<span class="pips" role="img" aria-label="${n} of 3 stars">${[1,2,3].map(i=>`<b class="${i<=n?'y':''}"></b>`).join('')}</span>`;
function attract() { G = { mode:'attract', s:[], pilots:[], t:0 }; const l = Math.floor(Math.random()*18)+4, s = new LL.Shaft({ level:l, region:0, seed:Math.floor(Math.random()*1e6), emit:shaftEvents(0) }); G.attract = s; G.pilots = [new LL.Pilot(s, .13)]; const at = Math.min(LV-1, D.done); world.dress(at, inRegion(at)); }

/* ----- screens ----- */
function layout() {
  const w = innerWidth, h = innerHeight, wide = w > h*1.05, two = G && G.s.length > 1, css = getComputedStyle(document.documentElement); $('hud').className = (wide ? '' : 'strip ') + (two ? 'two ' : '') + (coarse ? 'touch' : ''); $('pad').hidden = !coarse || two; const pb = !$('pad').hidden && !wide ? 84 : 6; $('pad').querySelector('.sp').hidden = !wide;
  const inGame = G && G.mode !== 'attract';
  views[1].G.visible = !!two; views[0].x0 = views[0].G.position.x = two ? -7 : 0; views[1].x0 = views[1].G.position.x = 7;
  world.lampLG.position.x = two ? -13.6 : -6.9; world.brL.position.x = two ? -13 : -6.3; world.lampRG.position.x = two ? 13.6 : 6.9; world.brR.position.x = two ? 13 : 6.3; world.lampL.position.set(world.lampLG.position.x, 11.2, 3); world.lampR.position.set(world.lampRG.position.x, 8.4, 3); world.tamper.G.position.x = two ? 17 : 9.8; world.caveM.scale.x = two ? 1.55 : 1; world.rocks.scale.x = two ? 2.1 : 1; world.sets.forEach(q => q.scale.x = two ? 1.7 : 1); world.cart.position.x = two ? -16.5 : -9; world.key.angle = two ? .62 : .5;
  if (!inGame) return wide ? world.frame([-6.5,12.5,-2,20.2], { l:w*.36, r:0, t:8, b:8 }) : world.frame([-6,6,-1.5,19.8], { l:4, r:4, t:4+h*.02, b:h*.36 });
  if (two) { const duoBox = G.mode === 'race' && !wide ? [-12.7,-1.3,-1.4,19.8] : [-12.9,12.9,-1.4,19.8]; return world.frame(duoBox, wide ? { l:Math.min(150,w*.12), r:Math.min(150,w*.12), t:4, b:4 } : { l:4, r:4, t:122, b:8 }); }
  world.frame(wide ? [-7.4,7.4,-1.4,19.8] : [-5.7,5.7,-1.3,19.7], wide ? { l:4, r:4, t:4, b:4 } : { l:4, r:4, t:104, b:pb });
}
function show(id) {
  if (id === 'back') id = backTo; if (id === 'title' && (!G || G.mode !== 'attract')) attract(); if ((id === 'how' || id === 'settings') && (screen === 'pause' || screen === 'title')) backTo = screen;
  screen = id; for (const s of ['load','title','map','versus','how','settings','pause','done']) $(s).hidden = s !== id; $('hud').hidden = !(G && G.mode !== 'attract'); $('hud').style.visibility = id === 'hud' ? '' : 'hidden';
  if (id === 'title') { const L = Math.min(D.done, LV-1); $('bResume').hidden = !saved; $('bNext').classList.toggle('hot', !saved); if (saved) $('tResume').textContent = saved.mode === 'solo' ? LL.LEVELS[saved.n][0] : `Endless, seam ${saved.n+1}`; $('bNext').firstChild.textContent = D.done ? 'Continue digging' : 'Start digging'; $('tNext').textContent = `Level ${L+1}, ${LL.LEVELS[L][0]}`; $('tMap').textContent = `${D.stars.reduce((a,b)=>a+(b||0),0)} of ${LV*3} stars`; $('tEnd').textContent = D.endBest ? `Best ${D.endBest.toLocaleString()}` : 'See how deep you get'; }
  if (id === 'map') drawMap(true);
  if (inLib) { $('bLib').hidden = false; if (backShown !== (id !== 'hud')) tell({ type:'library:back', show:backShown = id !== 'hud' }); }
  if (id === 'settings' || id === 'versus') segs(); layout(); const f = $(id).querySelector?.('.hot:not([hidden])'); if (f && !coarse) f.focus({ preventScroll:true });
}
/* ----- the mine map: a cutaway that digs deeper with every level beaten ----- */
const BAND = [['#4a3626','#6b4e35'],['#1f444a','#2f646b'],['#7a5650','#a67d74'],['#2f2849','#4a4072'],['#4a1a10','#7a2c16']], INK = ['#a06bff','#ffb02e','#2fd08a','#ff3d5e','#45b4ff','#e4eaff'];
const SHAPE = ['-9,0 -5,-8 5,-8 9,0 5,8 -5,8','-8,-8 8,-8 8,8 -8,8','-8,-3 -4,-8 4,-8 8,-3 8,4 4,8 -4,8 -8,4','0,-10 10,8 -10,8','0,-10 8,0 0,10 -8,0','0,-9 9,-2 6,8 -6,8 -9,-2'];
function drawMap(jump) {
  const box = $('regs'), w = Math.max(270, box.clientWidth), head = 70, row = 112, foot = 58, bh = head + row*2 + foot, H = bh*5, done = D.done, R = LL.rng(5), fresh = jump && D.seen < done;
  const pos = [...Array(LV).keys()].map(n => { const k = Math.floor(n/6), j = n%6, q = j < 3 ? j : 5-j; return [w*(.17 + .33*q), k*bh + head + 34 + (j < 3 ? 0 : row)]; });
  let g = '';
  LL.REGIONS.forEach((_, k) => {
    const y = k*bh, n = Math.max(0, Math.min(6, done - k*6)), open = done >= k*6, [a, b] = BAND[k], base = y + bh; let d = '';
    g += `<rect y="${y}" width="${w}" height="${bh+1}" fill="${a}"/>`; for (let i=0;i<9;i++) { const x=R()*w, yy=y+R()*bh*.8, s=26+R()*70; g += `<polygon points="${x},${yy} ${x+s},${yy+s*.2} ${x+s*.8},${yy+s*.55} ${x+s*.1},${yy+s*.45}" fill="${b}" opacity="${.16+R()*.25}"/>`; }
    const spots = [...Array(12)].map((_, i) => [w*(i+.5)/12 + (R()-.5)*14, .6 + R()*.9]), show = Math.round(n/6*12);
    if (k === 0) spots.slice(0, show).forEach(([x]) => d += `<path d="M${x-9} ${base}v-40M${x+9} ${base}v-40M${x-14} ${base-40}h28" stroke="#a8743f" stroke-width="5" fill="none"/>`);
    if (k === 1 && n) d += `<path class="wave" d="M-40 ${base-n*7} ${[...Array(Math.ceil(w/40)+2)].map(()=>'q10 -7 20 0t20 0').join('')}V${base}H-40z" fill="#58c6d6" opacity=".55"/>`;
    if (k === 2) spots.slice(0, show).forEach(([x, s]) => d += `<path d="M${x-8*s} ${base}l${5*s} ${-34*s}l${5*s} ${-7*s}l${6*s} ${41*s}z" fill="#ffe3da"/><path d="M${x+2*s} ${base-41*s}l${6*s} ${41*s}h${-7*s}z" fill="#d9a79a"/>`);
    if (k === 3) spots.slice(0, show).forEach(([x, s], i) => d += `<path d="M${x} ${base}v${-26*s}" stroke="#d9d2ea" stroke-width="${4*s}"/><path d="M${x-15*s} ${base-24*s}q${15*s} ${-24*s} ${30*s} 0z" fill="${['#3ff0c0','#8fa9ff','#e07bff'][i%3]}"/>`);
    if (k === 4 && n) d += `<path d="M0 ${base-n*6} ${[...Array(9)].map((_, i) => `L${w*(i+.5)/8} ${base-n*6+(i%2?9:-5)}`).join(' ')} V${base}H0z" fill="#ff6a1f"/><path d="M0 ${base-n*3}L${w} ${base-n*3-4}V${base}H0z" fill="#ffc04a"/>`;
    g += d; for (let i=0;i<n;i++) { const c = LL.SETS[k*6+i][i%3], x = w*(.1 + .16*i), yy = base-11; g += `<g class="pal" style="animation-delay:${-i*.37}s"><g transform="translate(${x} ${yy})"><polygon points="${SHAPE[c]}" fill="${INK[c]}" stroke="rgba(0,0,0,.45)" stroke-width="1.5"/><circle cx="-3" cy="-1" r="2.700" fill="#fff"/><circle cx="3.500" cy="-1" r="2.700" fill="#fff"/><circle cx="-2.500" cy="-.6" r="1.300"/><circle cx="4" cy="-.6" r="1.300"/></g></g>`; }
    if (!open) g += `<rect y="${y}" width="${w}" height="${bh+1}" fill="#080c0c" opacity=".66"/>`;
  });
  const seg = i => { const [x1,y1] = pos[i], [x2,y2] = pos[i+1], m = (y1+y2)/2; return y2-y1 > 150 ? `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}` : y1 === y2 ? `M${x1} ${y1}Q${(x1+x2)/2} ${y1+(i%2?14:-14)} ${x2} ${y2}` : `M${x1} ${y1}C${x1+w*.13} ${y1+10} ${x2+w*.13} ${y2-10} ${x2} ${y2}`; };
  let dug = `<path d="M${pos[0][0]} 0V${pos[0][1]}" class="t0"/><path d="M${pos[0][0]} 0V${pos[0][1]}" class="t1"/>`, todo = '';
  for (let i=0;i<LV-1;i++) if (i < done) { const c = fresh && i >= D.seen ? ' dig' : ''; dug += `<path d="${seg(i)}" pathLength="1" class="t0${c}"/><path d="${seg(i)}" pathLength="1" class="t1${c}"/>`; } else todo += `<path d="${seg(i)}" class="t2"/>`;
  g += todo + dug; pos.forEach(([x,y], i) => { if (i < done) g += `<circle cx="${x}" cy="${y}" r="62" fill="url(#lamp)"/>`; });
  box.style.height = H+'px'; box.innerHTML = `<svg width="${w}" height="${H}" aria-hidden="true"><defs><radialGradient id="lamp"><stop offset="0" stop-color="#ffdf9c" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>${g}</svg>`
    + LL.REGIONS.map((q, k) => { const n = Math.max(0, Math.min(6, done-k*6)); return `<div class="rh" style="top:${k*bh+9}px"><b>${q.name}</b><small>${n === 6 ? 'All lamps lit' : done >= k*6 ? q.rule : 'Not dug yet'}</small></div>`; }).join('')
    + pos.map(([x,y], n) => { const st = n < done ? 'lit' : n === done ? 'cur' : ''; return `<button data-go="lv" data-n="${n}" class="nd ${st}" style="left:${x}px;top:${y-23}px" ${n > done ? 'disabled' : ''} aria-label="Level ${n+1}, ${LL.LEVELS[n][0]}${n > done ? ', locked' : ''}"><b>${n+1}</b><small>${LL.LEVELS[n][0]}</small>${n < done ? pips(D.stars[n]||0) : ''}</button>`; }).join('');
  $('mapsum').textContent = done >= LV ? 'Every lamp is lit and every critter is out.' : done ? `${done} of ${LV} levels cleared. Each one digs the mine deeper.` : 'Clear a level to dig the next tunnel and light its lamp.';
  if (jump) { const sc = $('mapscroll'); sc.scrollTop = Math.max(0, pos[Math.min(done, LV-1)][1] - sc.clientHeight*.5); D.seen = done; store(); }
}
function segs() {
  const seg = (id, names, val, set) => { const e = $(id); e.innerHTML = names.map((n,i)=>`<button class="${i===val?'on':''}" aria-pressed="${i===val}">${n}</button>`).join(''); [...e.children].forEach((b,i)=>b.onclick=()=>{ set(i); store(); segs(); Snd.ui(); }); };
  seg('sTrack', [...Snd.TRACKS.map(t=>t.name),'Off'], D.track<0?3:D.track, i=>{ D.track=i>2?-1:i; Snd.S.track=D.track; Snd.vol(); }); seg('sSpeed', ['Easy','Steady','Quick'], D.speed, i=>{ D.speed=i; if (G) G.s.forEach(s=>s.speed=SPEEDS[i]); }); seg('sQual', ['Fast','Balanced','Best'], world.quality, i=>{ D.qual=i; world.setQuality(i); }); seg('sSkill', ['Apprentice','Foreman','Relentless'], D.skill, i=>D.skill=i); seg('sSize', ['A few','Plenty','Packed'], D.size, i=>D.size=i);
}
const tell = m => parent.postMessage(m, location.origin), inLib = parent !== self && new URLSearchParams(location.search).has('library');   // opened from the game library
let backShown = null;
const ACT = { library:()=>tell({ type:'library:exit' }), resume:()=>{ const r=saved; begin(r.mode, r.n, r); }, next:()=>begin('solo', Math.min(D.done, LV-1)), lv:b=>begin('solo', +b.dataset.n), endless:()=>begin('endless', 0), race:()=>begin('race'), duo:()=>begin('duo'), unpause:()=>show('hud'), retry:()=>begin(G.mode, G.n, null), quit:()=>{ keep(); G=null; show('title'); }, nextlevel:()=>begin('solo', G.n+1), deeper:()=>{ const t=G.total; begin('endless', G.n+1); G.base=t; } };
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; Snd.init(); Snd.ui(); const a = b.dataset.go; ACT[a] ? ACT[a](b) : show(a); });
$('bPause').onclick = () => { if (screen === 'hud' && G.over === undefined) show('pause'); }; $('bAuto').onclick = () => autopilot();
function autopilot() { if (!G || screen !== 'hud' || G.mode === 'duo' || G.over !== undefined) return; G.auto = !G.auto; if (G.auto) G.assisted = true; G.pilots[0] = G.auto ? new LL.Pilot(G.s[0], .085) : null; G.s[0].soft = false; $('bAuto').classList.toggle('on', G.auto); say(G.auto ? 'Autopilot on' : 'Your hands', G.auto ? 'Assisted levels aren’t recorded' : ''); Snd.ui(); }
for (const [id,k] of [['vMusic','music'],['vSfx','sfx']]) { $(id).value = D[k]; $(id).oninput = e => { D[k] = +e.target.value; Snd.S[k] = D[k]/100; Snd.vol(); store(); }; Snd.S[k] = D[k]/100; } Snd.S.track = D.track;

/* ----- HUD ----- */
const CRIT = ['crabs','beetles','snails','scorpions','moths','spiders'];
let hudKey = ['','']; function hud() {
  G.s.forEach((s,i) => { const n=[0,0,0,0,0,0]; s.bugs().forEach(c=>{ if (!c.dying) n[c.c]++; }); const two=G.s.length>1, key=[n,s.score,s.drops,s.charge,G.mode,G.n,s.pending].join(); if (hudKey[i]===key) return; hudKey[i]=key;
    const name = two ? G.mode==='race' ? ['You','Machine'][i] : ['Left','Right'][i] : G.mode==='solo' ? LL.LEVELS[G.n][0] : `Seam ${G.n+1}`;
    $('p'+i).innerHTML = `<div><h2>${name}</h2><small class="${two?'opt':''}">${two?(s.pending?`${s.pending} stones coming`:'&nbsp;'):G.mode==='solo'?`Level ${G.n+1}, ${LL.REGIONS[s.region].name}`:LL.REGIONS[s.region].name}</small></div><div class="crit" role="img" aria-label="${s.set.map(j=>n[j]+' '+CRIT[j]).join(', ')} left">${s.set.map(j=>[ 'abcdef'[j], j ]).map(([k,j])=>`<span${n[j]?'':' style="opacity:.35"'}><i class="g ${k}"></i>${n[j]}</span>`).join('')}</div><div><small class="opt">Score</small><span class="num">${(G.base+s.score).toLocaleString()}</span></div>${two?'':`<div class="opt"><small>Pairs used, three stars at ${s.par}</small><span class="num">${s.drops}</span></div>`}<div class="${s.charge>=10?'full':''}"><small class="opt">${s.charge>=10?(G.mode==='duo'?['Blast ready: T','Blast ready: P'][i]:'Blast ready'+(coarse?'':': V')):'Fuse'}</small><div class="fuse"><b style="width:${s.charge*10}%"></b></div></div>`; $('p'+i).classList.toggle('full', s.charge>=10); });
  $('p1').hidden = G.s.length<2; $('hud').classList.toggle('full', G.s[0].charge>=10); const s=G.s[0], top=Math.max(0,...s.g.map(c=>c&&!c.dying?c.y+1:0)); world.tamper.press+=(top/15-world.tamper.press)*.06; world.tamper.charge=s.charge/10;
}

/* ----- input: every source feeds the same held-key repeater ----- */
class Input { constructor(i) { this.i=i; this.reset(); } reset() { this.d=0; this.t=0; this.soft=false; } get s() { return G && screen==='hud' && G.over===undefined && !G.pilots[this.i] ? G.s[this.i] : null; }
  press(k) { const s=this.s; if (!s) return; if (k==='left'||k==='right') { this.d=k==='left'?-1:1; this.t=.17; s.move(this.d); } else if (k==='cw') s.rotate(1); else if (k==='ccw') s.rotate(-1); else if (k==='soft') this.soft=true; else if (k==='drop') s.hard(); else if (k==='stash') s.stash(); else if (k==='flare') s.flare(); }
  release(k) { if ((k==='left'&&this.d<0)||(k==='right'&&this.d>0)) this.d=0; if (k==='soft') this.soft=false; }
  step(dt) { const s=this.s; if (!s) return; s.soft=this.soft; if (this.d&&(this.t-=dt)<=0) { this.t+=.042; s.move(this.d); } } }
const inputs = [new Input(0), new Input(1)];
const K1 = { ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'cw',KeyX:'cw',KeyW:'cw',KeyZ:'ccw',ArrowDown:'soft',KeyS:'soft',Space:'drop',KeyC:'stash',ShiftLeft:'stash',ShiftRight:'stash',KeyV:'flare' };
const K2 = { KeyA:[0,'left'],KeyD:[0,'right'],KeyS:[0,'soft'],KeyW:[0,'drop'],KeyF:[0,'ccw'],KeyG:[0,'cw'],KeyR:[0,'stash'],KeyT:[0,'flare'],ArrowLeft:[1,'left'],ArrowRight:[1,'right'],ArrowDown:[1,'soft'],ArrowUp:[1,'drop'],KeyK:[1,'ccw'],KeyL:[1,'cw'],KeyO:[1,'stash'],KeyP:[1,'flare'] };
const mapKey = c => G && G.mode==='duo' ? K2[c] : K1[c] && [0,K1[c]];
addEventListener('keydown', e => { if (screen==='hud') { if (e.code==='Escape') { $('bPause').click(); return; } if (e.code==='KeyP' && G.mode!=='duo') { if (!e.repeat) autopilot(); return; } const m=mapKey(e.code); if (m) { e.preventDefault(); if (document.activeElement!==document.body) document.activeElement.blur(); if (!e.repeat) inputs[m[0]].press(m[1]); } } else if (e.code==='Escape') { if (screen==='pause') show('hud'); else if (screen==='how'||screen==='settings') show('back'); else if (screen==='map'||screen==='versus') { if (G&&G.mode!=='attract') G=null; show('title'); } } else if (e.code==='ArrowDown'||e.code==='ArrowUp') { if (e.target.type==='range') return; nav(e.code==='ArrowDown'?1:-1); e.preventDefault(); } });
addEventListener('keyup', e => { const m=mapKey(e.code); if (m) inputs[m[0]].release(m[1]); });
function nav(d) { const b=[...$(screen).querySelectorAll('button:not(:disabled):not([hidden]),input')]; if (!b.length) return; b[(b.indexOf(document.activeElement)+d+b.length)%b.length].focus(); }
const cv = $('view'); let tp = null;
addEventListener('pointermove', e => { if (e.pointerType==='mouse' && world) world.pt = { x:e.clientX/innerWidth*2-1, y:1-e.clientY/innerHeight*2 }; });
cv.addEventListener('pointerdown', e => { if (e.pointerType!=='mouse' && !coarse) { coarse=true; layout(); } if (screen!=='hud'||e.pointerType==='mouse') return; cv.setPointerCapture(e.pointerId); tp={ id:e.pointerId, x:e.clientX, y:e.clientY, x0:e.clientX, y0:e.clientY, t:performance.now(), moved:false }; });
cv.addEventListener('pointermove', e => { if (!tp||e.pointerId!==tp.id) return; const s=inputs[0].s; if (!s) return; const u=Math.max(20,innerHeight/(2*world.cp.d*Math.tan(13*Math.PI/180))); let dx=e.clientX-tp.x; while (Math.abs(dx)>u*.92) { s.move(Math.sign(dx)); tp.x+=Math.sign(dx)*u*.92; dx=e.clientX-tp.x; tp.moved=true; } if (e.clientY-tp.y0>u*1.3&&performance.now()-tp.t>220) { inputs[0].soft=true; tp.moved=true; } });
const tend = e => { if (!tp||e.pointerId!==tp.id) return; const q=tp, dy=e.clientY-q.y0, dx=e.clientX-q.x0, dt=performance.now()-q.t; tp=null; inputs[0].soft=false; if (e.type==='pointercancel') return; if (dt<260&&dy>45&&dy>Math.abs(dx)*1.4) inputs[0].press('drop'); else if (dt<300&&dy<-50&&-dy>Math.abs(dx)*1.4) inputs[0].press('stash'); else if (!q.moved&&Math.hypot(dx,dy)<14) inputs[0].press(q.x0<innerWidth*.3?'ccw':'cw'); };
cv.addEventListener('pointerup', tend); cv.addEventListener('pointercancel', tend);
$('pad').querySelectorAll('button').forEach(b => { b.addEventListener('pointerdown', e => { e.preventDefault(); inputs[0].press(b.dataset.k); }); for (const v of ['pointerup','pointercancel','pointerleave']) b.addEventListener(v, () => inputs[0].release(b.dataset.k)); });
const PADB = { 14:'left',15:'right',13:'soft',12:'drop',0:'cw',1:'ccw',4:'stash',2:'flare',5:'flare' }, was = [{},{}];
function pads() { let l=[]; try { l=[...navigator.getGamepads()].filter(Boolean).slice(0,2); } catch {} l.forEach((g,i)=>{ const now={}; g.buttons.forEach((b,k)=>now[k]=b.pressed); const ax=g.axes[0]||0, ay=g.axes[1]||0; if (ax<-.55) now[14]=true; if (ax>.55) now[15]=true; if (ay>.6) now[13]=true; const p=was[i], hit=k=>now[k]&&!p[k], who=G&&G.mode==='duo'?(l.length>1?i:1):0;
  if (screen==='hud') { if (hit(9)) $('bPause').click(); else if (hit(3)) autopilot(); else for (const k in PADB) { if (hit(k)) inputs[who].press(PADB[k]); else if (p[k]&&!now[k]) inputs[who].release(PADB[k]); } } else { if (ay<-.6) now[12]=true; if (hit(13)||hit(15)) nav(1); if (hit(12)||hit(14)) nav(-1); if (hit(0)) document.activeElement?.click?.(); if (hit(1)||(hit(9)&&screen==='pause')) { if (screen==='pause') show('hud'); else if (screen!=='title'&&screen!=='done') show(screen==='how'||screen==='settings'?'back':'title'); } } was[i]=now; }); }

/* ----- main loop ----- */
let last = 0, acc = 0, slow = 0, frames = 0;
function advance(dt) {
  if (G && (G.mode==='attract' || screen==='hud')) { acc=Math.min(.1,acc+dt); while (acc>=1/120) { acc-=1/120; const list=G.mode==='attract'?[G.attract]:G.s; if (G.over===undefined || G.mode==='attract') { inputs.forEach(q=>q.step(1/120)); list.forEach((s,i)=>{ G.pilots[i]?.step(1/120); s.step(1/120); }); } } if (G.mode==='attract' && (G.attract.state==='won'||G.attract.state==='lost') && (G.t+=dt)>2.5) attract(); }
  const L = !G ? [] : G.mode==='attract' ? [G.attract] : G.s, frozen = screen!=='hud' && G && G.mode!=='attract'; views[0].sync(L[0], frozen?0:dt); if (views[1].G.visible) views[1].sync(L[1], frozen?0:dt); if (G && G.mode!=='attract') hud(); world.update(dt);
}
function loop(now) { requestAnimationFrame(loop); if (!showing) return; const dt=Math.min(.05,(now-last)/1000||.016); if (D.qual<0 && last && frames++>90) { slow=slow*.97+((now-last)>27?1:0)*.03; if (slow>.55&&world.quality>0) { world.setQuality(world.quality-1); slow=0; frames=0; } } last=now; pads(); advance(dt); world.render(); }
addEventListener('resize', () => { if (world) { layout(); world.size(); if (screen === 'map') drawMap(); } });
document.addEventListener('visibilitychange', () => { showing=!document.hidden; Snd.pause(document.hidden); last=0; if (document.hidden && screen==='hud' && G && G.over===undefined) show('pause'); });
async function boot(d) {
  try { saved = d?.run || JSON.parse(localStorage.getItem(KEY+'.run') || 'null'); } catch {}
  try { await Promise.race([document.fonts.load('700 40px "Barlow Semi Condensed"'), new Promise(r=>setTimeout(r,1500))]); } catch {}
  await new Promise(r=>setTimeout(r,30));
  try { world = new World(cv); } catch (e) { $('loadt').textContent = 'This game needs WebGL 3D graphics, and this browser has it turned off.'; console.error(e); return; }
  views = [new BoardView(world, 0), new BoardView(world, 7)]; world.boards = views; world.setQuality(D.qual>=0 ? D.qual : coarse ? 1 : 2); show('title'); world.cp = { ...world.to }; window.lantern = { world, begin, advance, get G() { return G; }, show, D };
  if (!window.__still) requestAnimationFrame(loop);
}
window.claude?.hot?.snapshot(() => ({ run:snap() || saved }));
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
