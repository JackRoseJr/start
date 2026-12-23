/* ---------- Lantern Lode: rules, levels and autopilot (no graphics in here) ---------- */
const LL = (() => {
const W = 9, H = 15, TOP = 17, SPAWN = 4;
const DIRS = [[1,0],[0,1],[-1,0],[0,-1]];           // where stone B sits relative to stone A
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* Levels: x critter (colour chosen by seed), a crab, b beetle, c snail, # boulder. Bottom row last. */
const REGIONS = [
 { name:'Timber Adit',    rule:'Line up four of a colour to free the critters.' },
 { name:'The Drip',       rule:'Snails creep. Every few drops one slides to an open cell.' },
 { name:'Salt Cathedral', rule:'Beetles wear iron. Their first match only knocks the plate off.' },
 { name:'Glowcap Gallery',rule:'Crabs kick up stones. A boulder lands on one every few drops.' },
 { name:'Emberheart',     rule:'Everything at once, and the hoist runs hot.' }];
const LEVELS = [
 ['First Shift',   '..x...x../.........|x...x...x'.replace('|','/')],
 ['Handcart',      '.x.....x./..x.x.x../.........'],
 ['Low Arch',      '...x.x.../..x...x../.x.....x./.........'],
 ['Pit Props',     '.x..x..x./........./.x..x..x./.........'],
 ['Switchback',    'xxx....../........./......xxx/........./xxx......'],
 ['Two Lanterns',  '.x.....x./x.x...x.x/.x.....x./....x....'],
 ['Puddle Line',   'c...x...c/..x...x../a.b...b.a/.........'],
 ['Sluice Gate',   'x..#.#..x/x.......x/x..x.x..x/...#.#.../.x.....x.'],
 ['Drip Stair',    'x......../.xx....../...xx..../.....xx../.......xx'],
 ['Bailing Out',   '..x.x.x../.x.x.x.x./........./x.x...x.x'],
 ['Waterwheel',    '...xxx.../..x...x../.x..#..x./..x...x../...xxx...'],
 ['Sump',          'x.......x/xx.....xx/.xx...xx./..xx.xx..'],
 ['Iron Backs',    '..b...b../a.......a/..c.b.c../a.......a'],
 ['Pillar Hall',   'x..x.x..x/#..x.x..#/x..x.x..x/#.......#/x..x.x..x'],
 ['Rose Window',   '...x.x.../.x..x..x./...x.x.../.x..x..x./...x.x...'],
 ['Choir Loft',    'x.x.x.x.x/.#.#.#.#./x.x.x.x.x/........./.x.x.x.x.'],
 ['White Nave',    'xx.....xx/x..x.x..x/x.xx.xx.x/x..x.x..x'],
 ['Bell Rope',     '....x..../...x.x.../..x.#.x../.x..x..x./x..x.x..x/.x.....x.'],
 ['Spore Drift',   'x..x..x../..x..x..x/x..x..x../..x..x..x'],
 ['Cap and Stem',  '..xxxxx../.x..#..x./....x..../...x.x.../..xx.xx..'],
 ['Lamplight Rows','x.x.x.x.x/........./.x.x.x.x./........./x.x.x.x.x/....x....'],
 ['Mycelium',      'x...x...x/.x.x.x.x./..x...x../.x.x.x.x./x...x...x'],
 ['Rockfall',      '#x..x..x#/.x.....x./#x.xxx.x#/.x.....x./#x..x..x#'],
 ['Old Growth',    '.xx.x.xx./x..x.x..x/.xx.x.xx./x..x.x..x/..x...x..'],
 ['Hot Rail',      'xx.x.x.xx/........./xx.x.x.xx/........./xx.x.x.xx'],
 ['Clinker',       'x.x...x.x/.x.x#x.x./x.x...x.x/.x.x#x.x./x.x...x.x'],
 ['Forge Mouth',   '..xxxxx../.x..x..x./x..x.x..x/x.x...x.x/.x..x..x.'],
 ['Slag Steps',    'xx......./.xx.x..../x.xx.x.../.x.xx.x../x.x.xx.x./.x.x.xx.x'],
 ['Last Lamp',     'x.x.x.x.x/.x.x.x.x./x.x.#.x.x/.x.x.x.x./x.x.x.x.x'],
 ['Emberheart',    '..xx.xx../.xx.x.xx./xx.x.x.xx/x.x.x.x.x/.x.x.x.x./..x.x.x..'],
];

/* Stones: 0 amethyst, 1 citrine, 2 emerald, 3 garnet, 4 aquamarine, 5 moonstone, 6 opal (matches anything).
   In a pair, 10 + colour means a star stone: matching it clears its whole row. */
const OPAL = 6;
const SETS = [[0,1,2],[3,1,2],[0,4,2],[0,1,5],[3,4,1],[3,4,5], [0,1,2],[3,5,2],[4,1,2],[0,3,2],[4,5,2],[0,1,2,3], [0,1,2],[4,1,3],[5,1,0],[4,1,2],[3,1,5],[0,1,4], [0,4,1],[0,3,2],[0,5,3],[0,1,4,5],[0,2,3],[0,1,5], [0,1,2],[3,1,2],[0,4,2],[0,1,5],[0,2,3],[0,1,2]];
function endlessSet(n, r) { const must = [[],[2],[1],[0],[0,1,2]][n%5], rest = [0,1,2,3,4,5].filter(c => !must.includes(c)).sort(() => r() - .5); return [...must, ...rest].slice(0, n < 4 ? 3 : 4); }
function build(rows, r, set) {                            // text map -> list of cells
  const g = {}, out = [], n = rows.length;
  let bag = [];
  const next = () => { if (!bag.length) bag = [...set].sort(() => r() - .5); return bag.pop(); };
  rows.forEach((row, i) => [...row].forEach((ch, x) => {
    const y = n - 1 - i;
    if (ch === '.') return;
    if (ch === '#') return out.push({ x, y, k:'rock', fixed:true });
    let c = 'abc'.indexOf(ch);
    if (c < 0) {
      const bad = c => [[1,0],[0,1],[-1,0]].some(([dx,dy]) => g[(x+dx)+','+(y+dy)] === c && g[(x+2*dx)+','+(y+2*dy)] === c);
      c = next(); for (let t = 0; t < set.length && bad(c); t++) c = set[(set.indexOf(c) + 1) % set.length];
    }
    g[x+','+y] = c; out.push({ x, y, k:'bug', c });
  }));
  return out;
}
function endlessRows(n, r) {                         // endless mode: random but fair seams
  const rows = Math.min(10, 4 + Math.floor(n / 3)), want = Math.min(46, 8 + n * 2), g = [...Array(rows)].map(() => Array(W).fill('.'));
  for (let i = 0, t = 0; i < want && t < 900; t++) { const x = Math.floor(r()*W), y = Math.floor(r()*rows); if (g[y][x] === '.') { g[y][x] = 'x'; i++; } }
  for (let i = 0; i < Math.min(6, n >> 1); i++) { const x = Math.floor(r()*W), y = Math.floor(r()*rows); if (g[y][x] === '.') g[y][x] = '#'; }
  return g.map(a => a.join(''));
}

let uid = 1;
class Shaft {
  constructor(o = {}) {
    this.emit = o.emit || (() => {});
    this.level = o.level || 0; this.region = o.region ?? Math.min(4, Math.floor(this.level / 6));
    this.speed = o.speed ?? 1; this.seed = o.seed ?? 1;
    this.set = o.set || SETS[this.level]; this.odd = o.odd ?? (this.level >= 5 ? 2 : this.level >= 4 ? 1 : 0); this.r = rng(this.seed); this.pr = rng(this.seed * 7 + 3);
    this.g = Array(W * TOP).fill(null);
    for (const c of build(o.rows || LEVELS[this.level][1].split('/'), this.r, this.set)) this.put({ ...c, id:uid++, armor: c.k==='bug' && c.c===1 && (this.region===2 || this.region===4) });
    this.start = this.bugs().length; this.par = Math.round(this.start * [1.35,1.6,2.1,1.8,2.4][this.region] + [9,12,14,12,18][this.region]);
    this.state = 'spawn'; this.t = .7; this.chain = 0; this.score = 0; this.drops = 0; this.charge = 0; this.bestChain = 0;
    this.bag = []; this.next = [this.draw(), this.draw()]; this.held = null; this.canStash = true; this.p = null; this.soft = false; this.pending = 0; this.freed = 0; this.lines = 0;
  }
  at(x, y) { return x < 0 || x >= W || y < 0 ? undefined : y >= TOP ? null : this.g[y * W + x]; }
  put(c) { this.g[c.y * W + c.x] = c; c.dy = c.dy || 0; return c; }
  cells() { return this.g.filter(Boolean); }
  bugs() { return this.g.filter(c => c && c.k === 'bug'); }
  find(id) { return id && this.g.find(c => c && c.id === id); }
  draw() { if (!this.bag.length) { for (const a of this.set) for (const b of this.set) this.bag.push([a,b]); this.bag.sort(() => this.pr() - .5); } const p = [...this.bag.pop()], q = this.pr(), k = this.pr() < .5 ? 0 : 1; if (this.odd > 0 && q < .075) p[k] = OPAL; else if (this.odd > 1 && q > .93) p[k] += 10; return p; }
  interval() { return Math.max(.11, (.82 - this.level * .017) * Math.pow(.985, this.drops) / this.speed); }
  free(x, y) { return this.at(x, y) === null; }
  fits(x, y, o) { const [dx,dy] = DIRS[o]; return this.free(x, y) && this.free(x+dx, y+dy); }
  move(d) { const p = this.p; if (!p || this.state !== 'fall') return false; if (!this.fits(p.x+d, p.y, p.o)) return false; p.x += d; this.touch(); this.emit('move'); return true; }
  rotate(d) {
    const p = this.p; if (!p || this.state !== 'fall') return false;
    const o = (p.o + d + 4) % 4, [dx,dy] = DIRS[o];
    for (const [kx,ky] of [[0,0],[-dx,-dy],[0,1],[-dx,1]]) if (this.fits(p.x+kx, p.y+ky, o)) { p.x += kx; p.y += ky; p.o = o; p.turns = (p.turns||0) + d; this.touch(); this.emit('rotate'); return true; }
    const o2 = (p.o + 2) % 4, [ex,ey] = DIRS[p.o];     // boxed in on both sides: swap ends
    p.x += ex; p.y += ey; p.o = o2; p.turns = (p.turns||0) + 2*d; this.emit('rotate'); return true;
  }
  touch() { const p = this.p; if (p.resets < 14) { p.lock = 0; p.resets++; } }
  landing() { const p = this.p; if (!p) return 0; let y = p.y; while (this.fits(p.x, y-1, p.o)) y--; return y; }
  hard() { const p = this.p; if (!p || this.state !== 'fall') return; const y = this.landing(); const n = p.y - y; p.y = y; this.score += n; this.emit('slam', n); this.lock(); }
  stash() {
    if (!this.p || this.state !== 'fall' || !this.canStash || this.p.blast) return;
    const c = this.p.c; this.canStash = false; const h = this.held; this.held = c; this.p = null; this.emit('stash');
    if (h) this.enter(h); else this.enter(this.take());
    this.canStash = false;
  }
  flare() { if (!this.p || this.state !== 'fall' || this.charge < 10 || this.p.blast) return; this.charge = 0; this.p.blast = true; this.emit('flare'); }
  take() { this.next.push(this.draw()); return this.next.shift(); }
  enter(c) {
    this.p = { x:SPAWN, y:H-1, o:0, c, lock:0, resets:0, g:0, id:uid++ };
    this.state = 'fall';
    if (!this.fits(SPAWN, H-1, 0)) { this.p = null; this.state = 'lost'; this.emit('lost'); return; }
    this.emit('spawn');
  }
  lock() {
    const p = this.p, [dx,dy] = DIRS[p.o]; this.p = null; this.drops++; this.canStash = true; this.chain = 0; this.moveBugs = 0; this.moveLines = 0;
    if (p.blast) {
      const hit = new Set();
      for (const [cx,cy] of [[p.x,p.y],[p.x+dx,p.y+dy]]) for (let y=cy-1;y<=cy+1;y++) for (let x=cx-1;x<=cx+1;x++) { const c = this.at(x,y); if (c) { hit.add(c); c.armor = false; } }
      this.emit('blast', { x:p.x+dx/2, y:p.y+dy/2 }); this.clear(hit, 0); return;
    }
    const half = (x, y, v) => this.put({ x, y, k:'gem', c:v % 10, star:v >= 10, id:uid++ }), a = half(p.x, p.y, p.c[0]), b = half(p.x+dx, p.y+dy, p.c[1]);
    a.link = b.id; b.link = a.id; this.emit('lock', { x:p.x+dx/2, y:p.y });
    this.state = 'settle'; this.t = 0;
  }
  lineSet() {
    const out = new Set(); let lines = 0;
    for (const [dx,dy] of [[1,0],[0,1]]) for (let y=0;y+3*dy<H;y++) for (let x=0;x+3*dx<W;x++) {
      const run = [0,1,2,3].map(k => this.at(x+dx*k, y+dy*k)); if (run.some(c => !c || c.k === 'rock')) continue;
      const real = run.filter(c => c.c !== OPAL); if (!real.length || real.some(c => c.c !== real[0].c)) continue;
      if (!run.slice(0,3).every(c => out.has(c))) lines++;
      run.forEach(c => out.add(c));
    }
    return [out, lines];
  }
  clear(set, lines) {
    this.chain++; this.lines += lines; this.moveLines += lines; this.bestChain = Math.max(this.bestChain, this.chain);
    let bugs = 0, pts = 0; const gone = [];
    const stars = [...set].filter(c => c.star), core = new Set(set);
    for (const q of stars) { this.emit('beam', q); for (let x=0;x<W;x++) { const c = this.at(x, q.y); if (c && !core.has(c)) { core.add(c); if (c.star) stars.push(c); } } }
    set = core; const all = new Set(set);
    for (const c of set) if (c.k !== 'rock') for (const [dx,dy] of DIRS) { const n = this.at(c.x+dx, c.y+dy); if (n && n.k === 'rock') all.add(n); }
    for (const c of all) {
      if (c.armor) { c.armor = false; c.shook = 1; this.emit('clang', c); pts += 50; continue; }
      c.dying = true; gone.push(c);
      if (c.k === 'bug') { bugs++; this.moveBugs++; pts += 100 * this.moveBugs; } else pts += c.k === 'rock' ? 25 : 10;
      const l = this.find(c.link); if (l) l.link = null;
    }
    this.freed += bugs; this.score += pts * this.chain; this.charge = Math.min(10, this.charge + bugs + (this.chain - 1) * 2);
    this.emit('clear', { cells:gone, chain:this.chain, bugs, pts:pts * this.chain, lines });
    this.state = 'clear'; this.t = .36;
  }
  settle() {                                         // everything unsupported falls one row
    let moved = false; const done = new Set();
    const drop = c => { this.g[c.y*W+c.x] = null; c.y--; this.g[c.y*W+c.x] = c; c.dy += 1; c.fell = true; done.add(c); moved = true; };
    for (let y=1;y<TOP;y++) for (let x=0;x<W;x++) {
      const c = this.g[y*W+x]; if (!c || done.has(c) || c.k === 'bug' || c.fixed) continue;
      if (!this.free(x, y-1)) continue;
      const l = this.find(c.link);
      if (!l) drop(c);
      else if (l.y === y) { if (this.free(l.x, y-1)) { drop(c); drop(l); } }
      else if (l.y > y) { drop(c); drop(l); }
    }
    return moved;
  }
  critterTurn() {
    const R = this.region;
    if ((R === 1 || R === 4) && this.drops % (R === 4 ? 9 : 7) === 0) {
      const opts = []; for (const c of this.bugs()) if (c.c === 2) for (const [dx,dy] of [[1,0],[-1,0],[0,1]]) if (c.y+dy < 11 && this.free(c.x+dx, c.y+dy)) opts.push([c,dx,dy]);
      if (opts.length) { const [c,dx,dy] = opts[Math.floor(this.r()*opts.length)]; this.g[c.y*W+c.x] = null; c.x += dx; c.y += dy; this.g[c.y*W+c.x] = c; c.sx = -dx; c.dy = -dy; c.creep = true; this.emit('creep', c); }
    }
    if ((R === 3 || R === 4) && this.drops % (R === 4 ? 11 : 8) === 0) {
      const opts = this.bugs().filter(c => c.c === 0 && c.y < 10 && this.free(c.x, c.y+1));
      if (opts.length) { const c = opts[Math.floor(this.r()*opts.length)]; const k = this.put({ x:c.x, y:c.y+1, k:'rock', fixed:true, id:uid++, born:1 }); this.emit('kick', k); }
    }
    if (this.pending) {
      const n = Math.min(5, this.pending); this.pending -= n; const cols = [...Array(W).keys()].sort(() => this.r()-.5).slice(0,n);
      for (const x of cols) if (this.free(x, H-1)) this.put({ x, y:H-1, k:'rock', id:uid++ });
      this.emit('rubble', n); return true;
    }
  }
  step(dt) {
    for (const c of this.g) if (c) { if (c.dy > 0) c.dy = Math.max(0, c.dy - dt * 21); else if (c.dy < 0) c.dy = Math.min(0, c.dy + dt * 2.5); if (c.sx) c.sx = Math.abs(c.sx) < dt*2.5 ? 0 : c.sx - Math.sign(c.sx)*dt*2.5; if (c.born) c.born = Math.max(0, c.born - dt*4); if (c.shook) c.shook = Math.max(0, c.shook - dt*2.5); }
    if (this.state === 'fall') {
      const p = this.p; p.g += dt / (this.soft ? Math.min(.045, this.interval()) : this.interval());
      while (p.g >= 1) { p.g -= 1; if (this.fits(p.x, p.y-1, p.o)) { p.y--; p.lock = 0; if (this.soft) { this.score++; this.emit('tick'); } } else { p.g = 0; break; } }
      if (!this.fits(p.x, p.y-1, p.o)) { p.lock += dt * (this.soft ? 3 : 1); if (p.lock > .42) this.lock(); }
      return;
    }
    if ((this.t -= dt) > 0) return;
    if (this.state === 'clear') { this.g.forEach((c,i) => { if (c && c.dying) this.g[i] = null; }); this.state = 'settle'; this.t = 0; return; }
    if (this.state === 'settle') {
      if (this.settle()) { this.t = .048; return; }
      if (this.g.some(c => c && c.fell)) { this.g.forEach(c => { if (c) c.fell = false; }); this.emit('land'); }
      this.g.forEach((c,i) => { if (c && c.y >= H) { const l = this.find(c.link); if (l) l.link = null; this.g[i] = null; } });
      const [set, lines] = this.lineSet();
      if (set.size) return this.clear(set, lines);
      if (!this.bugs().length) { this.state = 'won'; this.emit('won'); return; }
      if (this.moveLines) this.emit('move-end', { chain:this.chain, lines:this.moveLines, bugs:this.moveBugs });
      this.moveLines = 0;
      if (!this.turned) { this.turned = true; if (this.critterTurn()) { this.state = 'settle'; this.t = .1; return; } const [s2] = this.lineSet(); if (s2.size) { this.state = 'settle'; this.t = .3; return; } }
      this.turned = false; this.state = 'spawn'; this.t = .1; return;
    }
    if (this.state === 'spawn') this.enter(this.take());
  }
  save() { const { level, region, speed, seed, score, drops, charge, bestChain, next, held, freed, start, par, lines, set, odd } = this; return { set, odd, level, region, speed, seed, score, drops, charge, bestChain, next, held, freed, start, par, lines, g:this.g.map(c => c && !c.dying ? { x:c.x,y:c.y,k:c.k,c:c.c,id:c.id,link:c.link,armor:c.armor,fixed:c.fixed,star:c.star } : null) }; }
  static load(s, emit) {
    const b = new Shaft({ level:s.level, region:s.region, speed:s.speed, seed:s.seed + s.drops + 1, rows:['.........'], emit, set:s.set || [0,1,2], odd:s.odd ?? 0 });
    Object.assign(b, { ...s, g:s.g.map(c => c && { ...c, dy:0 }), emit }); b.g.forEach(c => { if (c) uid = Math.max(uid, c.id + 1); }); b.state = 'settle'; b.t = .6; b.turned = true; return b;
  }
}

/* ---------- Autopilot: tries every landing, scores the result, looks one pair ahead ---------- */
/* cell codes: 1-7 gem (7 opal), 8/9 boulder fixed/loose, 21-26 star stone, 31-36 critter, 41-46 critter in iron */
const flat = s => { const a = new Int8Array(W*H); s.g.forEach((c,i) => { if (c && i < W*H) a[i] = c.k === 'rock' ? (c.fixed ? 8 : 9) : c.k === 'gem' ? c.c + (c.star ? 21 : 1) : c.armor ? c.c+41 : c.c+31; }); return a; };
const col = v => v === 8 || v === 9 ? 0 : v % 10, isBug = v => v > 30, code = v => v >= 10 ? v + 11 : v + 1;
const four = (a,i,d) => { let c = 0; for (let k=0;k<4;k++) { const q = col(a[i+d*k]); if (!q) return 0; if (q !== 7) { if (c && c !== q) return 0; c = q; } } return c; };
function resolve(a) {
  let freed = 0, plates = 0, chains = 0;
  for (;;) {
    const hit = new Uint8Array(W*H); let any = false;
    for (let y=0;y<H;y++) for (let x=0;x<W;x++) { const i = y*W+x; if (!a[i]) continue;
      if (x+3<W && four(a,i,1)) { any = true; for (let k=0;k<4;k++) hit[i+k]=1; }
      if (y+3<H && four(a,i,W)) { any = true; for (let k=0;k<4;k++) hit[i+k*W]=1; } }
    if (any) for (let i=0;i<W*H;i++) if (hit[i] && a[i]>20 && a[i]<30) { const y=(i/W|0)*W; for (let x=0;x<W;x++) if (a[y+x]) hit[y+x]=1; }
    if (!any) break; chains++;
    for (let i=0;i<W*H;i++) if (hit[i]===1) for (const j of [i%W?i-1:-1, i%W<W-1?i+1:-1, i-W, i+W]) if (j>=0 && j<W*H && (a[j]===8||a[j]===9)) hit[j]=2;
    for (let i=0;i<W*H;i++) if (hit[i]) { if (a[i]>40) { a[i]-=10; plates++; } else { if (isBug(a[i])) freed++; a[i]=0; } }
    for (let x=0;x<W;x++) { let w=0; for (let y=0;y<H;y++) { const v=a[y*W+x]; if (!v) continue; if (v===8||isBug(v)) { w=y+1; continue; } if (w<y) { a[w*W+x]=v; a[y*W+x]=0; } w++; } }
    if (chains > 9) break;
  }
  return [freed, plates, chains];
}
function judge(a) {
  let s = 0;
  for (let x=0;x<W;x++) {
    let top=0;
    for (let y=0;y<H;y++) { const v=a[y*W+x]; if (!v) continue; top=y+1; if (!isBug(v)&&v!==8) s -= 1.6 + y*.22; }
    if (top>11) s -= (top-11)*(x>2&&x<7?60:14);
    for (let y=0;y<H;y++) if (isBug(a[y*W+x])) {
      const c=col(a[y*W+x]); let n=1, k=y+1; while (k<H && (col(a[k*W+x])===c||a[k*W+x]===7)) { n++; k++; }
      let below=y-1; while (below>=0 && (col(a[below*W+x])===c||a[below*W+x]===7)) { n++; below--; }
      let cover=0; for (let j=k;j<H;j++) if (a[j*W+x]) cover++;
      s += cover ? -cover*3.2 : n*n*3;
    }
  }
  const line=(i,d)=>{ let c=0,n=0,b=0,open=0; for (let k=0;k<4;k++) { const v=a[i+d*k]; if (!v) { open++; continue; } const q=col(v); if (!q||(c&&q!==c&&q!==7)) return; if (q!==7) c=q; n++; if (isBug(v)) b++; } if (b) s += n*n*.55; else if (n>1) s += n*.5; };
  for (let y=0;y<H-2;y++) for (let x=0;x+3<W;x++) line(y*W+x,1);
  return s;
}
function places(a, c, fn) {
  const h = x => { let y=H; while (y>0 && !a[(y-1)*W+x]) y--; return y; };
  const hs = [...Array(W).keys()].map(h); const top = H-1;
  for (let o=0;o<4;o++) for (let x=0;x<W;x++) {
    const [dx,dy]=DIRS[o], bx=x+dx; if (bx<0||bx>=W) continue;
    if (c[0]===c[1] && o>1) continue;
    let ok=true; for (let k=Math.min(x,bx,SPAWN);k<=Math.max(x,bx,SPAWN);k++) if (hs[k]>top) ok=false; if (!ok) continue;
    let y = dy ? hs[x] + (dy<0?1:0) : Math.max(hs[x],hs[bx]); const by=y+dy; if (y>=H||by>=H) continue;
    const n=a.slice(); n[y*W+x]=code(c[0]); n[by*W+bx]=code(c[1]);
    fn(n,x,o);
  }
}
function think(s, deep = true) {
  const a = flat(s); let list = [];
  places(a, s.p.c, (n,x,o) => { const [f,p,ch]=resolve(n); list.push({ n,x,o,v:f*46+p*30+(ch>1?ch*10:0)+judge(n) }); });
  list.sort((p,q)=>q.v-p.v);
  if (deep) { list = list.slice(0,9); for (const m of list) { const base=m.v-judge(m.n); let best=-1e9; places(m.n, s.next[0], n => { const [f,p,ch]=resolve(n); const v=f*46+p*30+(ch>1?ch*10:0)+judge(n); if (v>best) best=v; }); m.v = base + best*.9; } list.sort((p,q)=>q.v-p.v); }
  return list[0];
}
class Pilot {
  constructor(shaft, pace = .09, slip = 0) { this.s = shaft; this.pace = pace; this.slip = slip; this.t = 0; }
  step(dt) {
    const s = this.s; if (s.state !== 'fall') return;
    if (this.id !== s.p.id) { this.id = s.p.id; this.plan = think(s, this.slip < .3) || { x:s.p.x, o:s.p.o }; if (Math.random() < this.slip) this.plan = { x:Math.max(0,Math.min(W-2,this.plan.x + (Math.random()<.5?-1:1))), o:this.plan.o }; this.tries = 0; this.t = this.pace * 2;
      if (s.charge >= 10 && Math.max(...s.cells().map(c=>c.y)) > 9) s.flare(); }
    if ((this.t -= dt) > 0) return; this.t = this.pace;
    const p = s.p, m = this.plan; if (this.tries++ > 26) return s.hard();
    if (p.o !== m.o) { s.rotate((m.o - p.o + 4) % 4 === 3 ? -1 : 1); return; }
    if (p.x !== m.x) { if (!s.move(Math.sign(m.x - p.x))) s.hard(); return; }
    s.hard();
  }
}
return { W, H, TOP, SPAWN, DIRS, REGIONS, LEVELS, SETS, OPAL, endlessSet, Shaft, Pilot, endlessRows, rng };
})();
if (typeof module !== 'undefined') module.exports = LL;
