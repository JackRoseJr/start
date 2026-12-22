// The platforming scene: physics, entities, bosses, lamps, darkness, HUD.
const PH = { run: 1.85, acc: 0.17, fric: 0.24, iceAcc: 0.05, iceFric: 0.012, airAcc: 0.14, airFric: 0.03, g: 0.42, jump: 6.95, maxFall: 7.6 };
const parts = [];
const BOSS_TAUNT = ['THORNBACK: THIS HILL IS MINE. THE HUSH SAID SO.', 'RIME: TURN BACK. THE COLD IS KINDER.', 'BASALT: I HEAR YOUR HEARTBEAT. IT IS LOUD.', 'GALE: ONE LAST MESSAGE FOR YOU, LAMPLIGHTER.', 'THE HUSH: ...STAY. IT IS QUIET HERE.'];
const MOTE_GAGS = ['MOTE: BZZ. (YOU ALREADY READ THAT ONE.)', 'MOTE: BZZZ. (STILL SAYS THE SAME THING.)', 'MOTE: BZZ BZZ. (I CAN READ IT TO YOU AGAIN.)', 'MOTE: ...BZZ. (SIGNS DO NOT CHANGE, WICK.)'];
const ENCOURAGE = ['EVEN EMBERS FLICKER. TRY AGAIN.', 'MOTE: BZZ! (ONE MORE GO!)', 'A SMALL LIGHT, KEPT, IS NEVER SMALL.', 'DEEP BREATH. THE LAMP IS NEARLY LIT.', 'ELDER EMBER BELIEVES IN YOU.'];
const SIGN_READS = {};
function addP(x, y, vx, vy, life, c, g = 0.08, sz = 1) { if (parts.length > 400) parts.shift(); parts.push({ x, y, vx, vy, life, max: life, c, g, sz }); }
function burst(x, y, n, cols, sp = 2, life = 30, g = 0.08) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = Math.random() * sp; addP(x, y, Math.cos(a) * s, Math.sin(a) * s - sp * .4, life * (.6 + Math.random() * .6), cols[i % cols.length], g, Math.random() < .3 ? 2 : 1); } }

class Play {
  constructor(lid, opts = {}) {
    this.lid = lid; this.L = LEVELS[lid]; this.g = genLevel(lid); this.W = WORLDS[this.g.wid]; this.T = this.g.t; this.cols = this.g.cols;
    this.tb = newBuf(this.cols * TS, ROWS * TS, 255);
    for (let ty = 0; ty < ROWS; ty++) for (let tx = 0; tx < this.cols; tx++) { const k = this.T[ty * this.cols + tx]; if (k === K.GROUND || k === K.ICE || k === K.ONEWAY || k === K.SPIKE || k === K.BLOCK || k === K.MUD) paintTile(this.tb, tx, ty, k, this.g, this.g.wid); }
    this.crumb = new Map(); this.t = 0; this.parts = parts; parts.length = 0;
    this.sparks = 0; this.score = 0; this.stomps = 0; this.sparkTotal = this.g.ents.filter(e => e.type === 'spark').length; this.embers = [false, false, false]; this.lit = 0; this.hits = 0; this.time = 0; this.deaths = 0;
    this.state = 'card'; this.stT = 0; this.shake = 0; this.flash = 0; this.fade = 4; this.cam = { x: 0, y: 0 }; this.locked = false;
    this.paused = false; this.pmenu = 0; this.mote = { x: 0, y: 0 }; this.checkpoint = { x: this.g.spawn.x, y: this.g.spawn.y }; this.boss = null; this.msg = null; this.cardT = 0; this.wind = 0;
    this.initEnts(); this.initPlayer(this.g.spawn.x, this.g.spawn.y, true);
    setMusic(this.L.boss ? (this.g.wid === 4 ? 'hush' : 'boss') : this.W.music, this.colour());
    this.cam.x = Math.max(0, this.p.x - 140); this.cam.y = 8;
  }
  colour() { return Math.max(0, Math.min(4, 1 + this.lit + (this.boss ? this.boss.hits : 0))); }
  initPlayer(fx, fy, first) {
    const base = baseHearts(), keep = this.p ? this.p.maxH : base;
    this.p = { x: fx - 4, y: fy - 16, w: 8, h: 16, vx: 0, vy: 0, on: false, coy: 0, jb: 0, d: 1, hearts: Math.max(base, keep), maxH: Math.max(base, keep), inv: 0, fcd: 0, flare: 0, ride: null, anim: 'idle', at: 0, ice: false, belt: 0, hurtT: 0, drop: false, oneway: true, jumpHeld: false, dead: 0, blink: 0 };
    this.mote.x = this.p.x - 10; this.mote.y = this.p.y - 20;
  }
  initEnts() {
    this.E = []; const mk = e => this.E.push(e);
    for (const s of this.g.ents) {
      const o = Object.assign({}, s);
      switch (s.type) {
        case 'walker': case 'jumper': o.w = 10; o.h = 9; o.x = s.x - 5; o.y = s.y - 9; o.vx = 0; o.vy = 0; o.t = 0; o.dead = 0; o.oneway = false; o.jt = 40 + Math.floor(Math.random() * 40); break;
        case 'bat': o.w = 12; o.h = 8; o.cx = s.x; o.cy = s.y; o.dead = 0; o.t = 0; o.dir = 1; o.px = s.x; break;
        case 'icicle': o.w = 6; o.h = 12; o.st = 'idle'; o.t = 0; o.vy = 0; break;
        case 'geyser': o.t = s.ph; break;
        case 'saw': o.cx = s.x; o.cy = s.y; break;
        case 'crusher': o.t = s.ph; o.cy = s.yRest; break;
        case 'mplat': o.px = o.x; o.py = o.y; o.dx = 0; o.dy = 0; o.h = 8; break;
        case 'spring': o.comp = 0; break;
        case 'sign': o.shown = false; break;
        case 'gem': case 'oil': o.got = false; break;
        case 'critter': o.st = 'idle'; o.gy = s.y; o.t = 0; o.dir = 1; o.hx = s.hx; break;
        case 'swoop': o.w = 12; o.h = 8; o.st = 'idle'; o.t = 0; o.dead = 0; o.dir = -1; o.cx = 0; o.cy = 0; break;
        case 'shard': o.got = false; o.old = !!(SAVE.shards && SAVE.shards[this.L.w]); break;
        case 'ember': o.got = false; o.old = !!(SAVE.cleared[this.lid] && SAVE.cleared[this.lid].embers[s.id]); break;
        case 'boss': o.hp = this.g.wid === 4 ? 5 : 3; o.hits = 0; o.mode = 'sleep'; o.t = 0; o.fx = s.x; o.fy = s.y; o.d = -1; o.vx = 0; o.vy = 0; o.hurt = 0; o.dazed = false; o.shield = false; o.dim = [[30, 24], [22, 40], [30, 30], [20, 40], [30, 36]][this.g.wid]; o.n = 0; o.seq = 0; this.boss = o; break;
      }
      if (HAZ_INIT[s.type]) HAZ_INIT[s.type](o, this);
      mk(o);
    }
    this.shots = []; this.initHaz();
  }
  // ── tiles ──
  kind(tx, ty) { return (tx < 0 || tx >= this.cols || ty < 0 || ty >= ROWS) ? 0 : this.T[ty * this.cols + tx]; }
  solid(tx, ty) {
    if (tx < 0 || tx >= this.cols) return true; if (ty < 0 || ty >= ROWS) return false;
    if (this.doors.length) for (const d of this.doors) if (d.open < .8 && tx === d.col && ty >= d.r0 && ty <= d.r1) return true;
    const k = this.T[ty * this.cols + tx];
    if (k === K.GROUND || k === K.ICE || k === K.BLOCK || k === K.CONV_R || k === K.CONV_L || k === K.MUD) return true;
    if (k === K.CRUMBLE) { const c = this.crumb.get(ty * this.cols + tx); return !(c && c.fell); } return false;
  }
  moveX(o, dx) {
    if (!dx) return false; o.x += dx; const x0 = Math.floor(o.x / TS), x1 = Math.floor((o.x + o.w - 0.01) / TS), y0 = Math.floor(o.y / TS), y1 = Math.floor((o.y + o.h - 0.01) / TS);
    for (let ty = y0; ty <= y1; ty++) {
      const col = dx > 0 ? x1 : x0;
      if (this.solid(col, ty)) {
        if (o === this.p && !o.on && o.vy >= 0 && ty === y1) { // ledge forgiveness: feet just below a ledge top -> hop up onto it
          const top = ty * TS, over = o.y + o.h - top;
          if (over > 0 && over <= 6 && !this.solid(col, ty - 1) && !this.solid(col, ty - 2) && !this.solid(col, ty - 3 + 1)) { o.y = top - o.h; continue; }
        }
        o.x = dx > 0 ? col * TS - o.w : (col + 1) * TS; return true;
      }
    } return false;
  }
  moveY(o, dy) {
    const pb = o.y + o.h; o.y += dy; const x0 = Math.floor(o.x / TS), x1 = Math.floor((o.x + o.w - 0.01) / TS);
    if (dy >= 0) {
      const ty = Math.floor((o.y + o.h - 0.01) / TS), ty0 = Math.max(0, Math.floor((pb - 0.01) / TS));
      for (let tx = x0; tx <= x1; tx++) for (let r = ty0; r <= ty; r++) {
        const top = r * TS; if (top < pb - 0.5) continue;
        if (this.solid(tx, r) || (o.oneway && !o.drop && this.kind(tx, r) === K.ONEWAY)) { o.y = top - o.h; o.vy = 0; return 'down'; }
      }
      return false;
    } else {
      const ty = Math.floor(o.y / TS);
      for (let tx = x0; tx <= x1; tx++) if (this.solid(tx, ty)) {
        if (o === this.p && x0 !== x1) { // head bump: slide around a corner instead of stopping dead
          const ov = tx === x1 ? (o.x + o.w) - tx * TS : (tx + 1) * TS - o.x, other = tx === x1 ? x0 : x1;
          if (ov <= 5 && !this.solid(other, ty) && !this.solid(other, Math.floor((o.y + o.h - 1) / TS))) { o.x += tx === x1 ? -ov : ov; continue; }
        }
        o.y = (ty + 1) * TS; o.vy = 0; return 'up';
      }
    }
    return false;
  }
  under(o) { const ty = Math.floor((o.y + o.h) / TS), x0 = Math.floor(o.x / TS), x1 = Math.floor((o.x + o.w - 1) / TS), a = []; for (let tx = x0; tx <= x1; tx++) a.push([tx, ty, this.kind(tx, ty)]); return a; }

  // ── main update ──
  update() {
    const p = this.p; this.t++;
    if (this.slowT > 0 && !this.paused) { this.slowT--; if (this.slowT % 3) return; }
    if (this.floats && this.floats.length) { for (const f of this.floats) { f.t--; f.y -= .45; } this.floats = this.floats.filter(f => f.t > 0); }
    if (this.paused) { this.updatePause(); return; }
    if (inp.pauseP && (this.state === 'play' || this.state === 'card')) { this.paused = true; this.pmenu = 0; sfx('menu'); return; }
    if (this.state === 'card') { this.cardT++; if (this.fade > 0 && this.cardT % 4 === 0) this.fade--; this.updateWorld(false); if (this.cardT > 80) this.state = 'play'; this.camUpdate(); return; }
    if (this.hitstop > 0 && this.state === 'play') { this.hitstop--; return; }
    if (this.state === 'play') { this.time++; this.updateWorld(true); }
    else if (this.state === 'dying') { this.stT++; this.updateWorld(false); p.vy += .3; p.y += p.vy; p.x += p.vx; if (this.stT === 24) this.fade = 1; if (this.stT === 30) this.fade = 2; if (this.stT === 36) this.fade = 3; if (this.stT > 42 || (this.stT > 20 && (inp.jumpP || inp.okP))) { if (this.outOfLives) { this.state = 'gameover'; this.stT = 0; this.fade = 3; } else this.respawn(); } }
    else if (this.state === 'gameover') { this.stT++; if (this.stT > 50 && (inp.okP || inp.jumpP) || this.stT > 400) { SAVE.lives = 3; saveGame(); if (this.L.bonus) Game.go(() => new Title(true)); else Game.toMap(this.L.w); } }
    else if (this.state === 'clear') { this.stT++; this.updateWorld(false); this.clearUpdate(); }
    else if (this.state === 'bossdie') { this.stT++; this.updateWorld(true, true); if (this.stT > 170) { this.state = 'play'; this.spawnGate(); } }
    this.camUpdate();
    for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.x += q.vx; q.y += q.vy; q.vy += q.g; q.life--; if (q.life <= 0) parts.splice(i, 1); }
    if (this.shake > 0) this.shake--; if (this.flash > 0 && this.t % 3 === 0) this.flash--;
    setLayer(this.colour());
  }
  updatePause() {
    if (this.howto) { if (inp.okP || inp.backP || inp.pauseP || inp.jumpP) { this.howto = false; sfx('no'); } return; }
    if (inp.upP) { this.pmenu = (this.pmenu + 3) % 4; sfx('menu'); } if (inp.downP) { this.pmenu = (this.pmenu + 1) % 4; sfx('menu'); }
    if (inp.pauseP || inp.backP) { this.paused = false; sfx('menu'); }
    if (inp.okP) { sfx('ok'); if (this.pmenu === 0) this.paused = false; else if (this.pmenu === 1) { setSound(!AU.on); } else if (this.pmenu === 2) { this.howto = true; } else { if (this.L.bonus) Game.go(() => new Title()); else Game.toMap(this.L.w); } }
  }
  updateWorld(live, bossOnly) {
    const p = this.p;
    // moving platforms first
    for (const e of this.E) if (e.type === 'mplat') {
      const ox = e.x, oy = e.y; if (e.wait && !e.go) { e.dx = e.dy = 0; continue; } const spd = e.ease ? e.sp * (.5 + .9 * Math.abs(Math.sin(this.t * .025 + (e.ph || 0)))) : e.sp;
      if (e.mode === 'h') { e.x += spd * e.dir; if (e.x > e.bx) { e.x = e.bx; e.dir = -1; } if (e.x < e.ax) { e.x = e.ax; e.dir = 1; } }
      else { e.y += spd * e.dir; if (e.y > e.ay) { e.y = e.ay; e.dir = -1; } if (e.y < e.by) { e.y = e.by; e.dir = 1; } }
      e.dx = e.x - ox; e.dy = e.y - oy;
    }
    if (live && p.hearts === 1 && p.dead === 0 && this.t % 90 === 0) sfx('tick');
    this.zoneUpdate(); this.pOnPrev = p.on || p.coy > 0; this.pPos = { x: p.x, y: p.y };
    if (live && p.dead === 0) this.updatePlayer();
    this.updateEnts(live);
    for (const [idx, c] of this.crumb) { c.st++; if (c.st > 30 && !c.fell) { c.fell = true; sfx('crumble'); const tx = idx % this.cols, ty = Math.floor(idx / this.cols); burst(tx * TS + 8, ty * TS + 8, 8, [C.s4, C.w], 1.5, 30, .2); } if (c.st > 260) this.crumb.delete(idx); }
    this.mote.x += (p.x + 4 - p.d * 12 - this.mote.x) * .08; this.mote.y += (p.y - 10 + Math.sin(this.t * .07) * 5 - this.mote.y) * .08;
    if (this.g.wind) this.wind = Math.sin(this.t * 0.012) * 0.05; else this.wind = 0;
    if (this.boss && this.g.wid === 3 && this.boss.mode !== 'sleep' && this.boss.mode !== 'die') this.wind = Math.sin(this.t * 0.02) * 0.04;
  }
  updatePlayer() {
    const p = this.p; let dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0); if (this.rev) dir = -dir;
    const z = this.zone, inw = !!(z && z.kind === 'water' && p.y + 6 > z.y), lowg = !!(z && z.kind === 'lowg'); p.inw = inw; if (!inw && p.air < 480) p.air = Math.min(480, (p.air || 480) + 6);
    if (p.inv > 0) p.inv--; if (p.fcd > 0) p.fcd--; if (p.flare > 0) p.flare--; if (p.hurtT > 0) p.hurtT--;
    const lockIn = this.state === 'bossintro';
    const acc = (p.on ? (p.ice && !inw ? PH.iceAcc : PH.acc) : PH.airAcc) * (p.mud ? .7 : 1), fr = p.on ? (p.ice ? PH.iceFric : PH.fric) : PH.airFric;
    if (p.hurtT > 12 || this.locked && this.boss && this.boss.mode === 'sleep' && false) { }
    const maxV = (inp.run ? PH.run * 1.3 : PH.run) * (inw ? .62 : 1) * (p.mud ? .55 : 1);
    if (dir && p.hurtT < 14) { p.d = dir; if (p.on && !p.ice && Math.sign(p.vx) === -dir && Math.abs(p.vx) > 1.0) { if (!p.skid) { sfx('skid'); } p.skid = 10; if (this.t % 2 === 0) burst(p.x + 4, p.y + p.h, 1, [C.w, C.s4], .8, 12, .02); } if (Math.abs(p.vx) < maxV || Math.sign(p.vx) !== dir) { p.vx += dir * acc * (Math.sign(p.vx) !== dir && p.on && !p.ice ? 2 : 1); if (Math.abs(p.vx) > maxV && Math.sign(p.vx) === dir) p.vx = dir * maxV; } else { p.vx -= Math.sign(p.vx) * Math.min(Math.abs(p.vx) - maxV, .05); } }
    else { if (Math.abs(p.vx) <= fr) p.vx = 0; else p.vx -= Math.sign(p.vx) * fr; }
    if (p.skid > 0) p.skid--;
    p.vx += this.wind * (p.on ? .5 : 1); const vcap = Math.max(2.3, maxV + .3); if (p.vx > vcap) p.vx = vcap; else if (p.vx < -vcap) p.vx = -vcap;
    if (p.on) p.coy = 6; else if (p.coy > 0) p.coy--;
    if (inp.jumpP) p.jb = 7; else if (p.jb > 0) p.jb--;
    if (inw) { if (p.sw > 0) p.sw--; if (inp.jump && !(p.sw > 0)) { p.vy = Math.min(p.vy, -2.5); p.sw = 13; p.on = false; sfx('swim'); if (z) burst(p.x + 4, p.y + 12, 2, [C.b5, C.w], .6, 14, -.02); } if (z.cur) p.vx += z.cur * .08; }
    if (!inw && p.jb > 0 && p.coy > 0) { p.vy = -PH.jump * (lowg ? .75 : 1) * (p.mud ? .9 : 1); p.coy = 0; p.jb = 0; p.on = false; p.ride = null; sfx('jump'); p.jumpHeld = true; burst(p.x + 4, p.y + p.h, 3, [C.w, C.s4], .8, 12, .02); }
    if (!inp.jump) p.jumpHeld = false;
    if (p.vy >= 0 || p.on) p.spr = false; let G = inw ? .16 : lowg ? .2 : PH.g; if (!inw && !lowg && inp.jump && !p.on && Math.abs(p.vy) < 1.1) G *= .65; p.vy += G; if (!inw && p.vy < -1.5 && !inp.jump && !p.spr) p.vy += .55 * (lowg ? .5 : 1); const MF = inw ? 1.7 : lowg ? 3.6 : PH.maxFall; if (p.vy > MF) p.vy = MF;
    p.drop = false;
    // riding platform
    let rd = p.ride; if (rd) { this.moveX(p, rd.dx); }
    // conveyor belt
    if (p.belt) this.moveX(p, p.belt);
    if (this.moveX(p, p.vx)) p.vx = 0;
    const wasOn = p.on, pvy = p.vy, prevRide = p.ride, pBottom = p.y + p.h;
    const hit = this.moveY(p, p.vy); p.on = hit === 'down'; if (hit === 'up') p.vy = 0;
    // platform landing / riding
    p.ride = null;
    for (const e of this.E) if ((e.type === 'mplat' || e.type === 'fplat') && e.st !== 'gone') {
      const bottom = p.y + p.h; if (!(p.x + p.w > e.x + 1 && p.x < e.x + e.w - 1)) continue;
      const lands = pvy >= 0 && pBottom <= e.y - e.dy + 1.5 && bottom >= e.y;
      const sticks = prevRide === e && pvy >= 0 && bottom >= e.y - 6 && bottom <= e.y + 12;
      if (lands || sticks) { p.y = e.y - p.h; p.vy = 0; p.on = true; p.ride = e; e.go = true; break; }
    }
    // standing tile effects
    p.ice = false; p.belt = 0; p.mud = false;
    if (p.on) for (const [tx, ty, k] of this.under(p)) {
      if (k === K.MUD) p.mud = true; if (k === K.ICE) p.ice = true; if (k === K.CONV_R) p.belt = .8; if (k === K.CONV_L) p.belt = -.8;
      if (k === K.CRUMBLE && !this.crumb.has(ty * this.cols + tx)) this.crumb.set(ty * this.cols + tx, { st: 0, fell: false });
    }
    if (p.on) p.chain = 0;
    if (!wasOn && p.on && pvy > 3) { p.landT = pvy > 5.5 ? 9 : 0; if (pvy > 6.5) { this.shake = Math.max(this.shake, 3); haptic(25); } sfx('land'); burst(p.x + 4, p.y + p.h, 4, [C.w, C.s4], 1, 14, .03); }
    // flare
    if (inp.flareP && p.fcd === 0) { p.flare = 20; p.fcd = OPT.assist ? 45 : 70; sfx('flare'); this.flash = 0; burst(p.x + 4, p.y + 4, 14, [C.gold, C.w, C.r4], 3, 22, 0.02); }
    // anim
    p.at++; if (p.landT > 0) p.landT--; if (!dir && p.on && !inp.d && !inp.jump) p.idleT = (p.idleT || 0) + 1; else p.idleT = 0;
    { const tc = trailCol(); if (tc && this.t % 3 === 0 && Math.abs(p.vx) > 1.5 && this.state === 'play') addP(p.x + 4 - Math.sign(p.vx) * 3, p.y + 13 + Math.random() * 2, -Math.sign(p.vx) * .2, -.1, 16, tc, 0, 1); }
    if (p.hurtT > 0) p.anim = 'hurt'; else if (p.flare > 8) p.anim = 'flare'; else if (!p.on) p.anim = p.vy < 0 ? 'jump' : 'fall'; else if (p.skid > 0) p.anim = 'skid'; else if (p.landT > 0 && !dir) p.anim = 'sit'; else if (p.on && inp.d && !dir && Math.abs(p.vx) < .3) p.anim = 'sit'; else if (p.idleT > 380 && !dir) p.anim = 'sit'; else if (Math.abs(p.vx) > .2 && dir) p.anim = 'run'; else p.anim = 'idle';
    // falling out
    if (p.y > ROWS * TS + 40) this.die('fall');
    if (inw && z && p.y + 3 > z.y) { p.air = (p.air === undefined ? 480 : p.air) - 1; if (p.air <= 0) { p.air = 70; this.hurt(1, undefined, 'air'); } if (this.t % 40 === 0) burst(p.x + 4, p.y + 2, 1, [C.b5], .4, 24, -.03); }
    // tile hazards
    const x0 = Math.floor((p.x + 1) / TS), x1 = Math.floor((p.x + p.w - 2) / TS), y0 = Math.floor((p.y + 2) / TS), y1 = Math.floor((p.y + p.h - 1) / TS);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
      const k = this.kind(tx, ty);
      if (k === K.SPIKE && p.y + p.h > ty * TS + 8) this.hurt(1, undefined, 'spike');
      if (k === K.LAVA) { this.die('lava'); }
    }
    const lx = this.noBack ? this.cam.x + 3 : 0; if (p.x < lx) { p.x = lx; if (p.vx < 0) p.vx = 0; }
  }
  hurt(n, fromX, src) {
    const p = this.p; if (p.inv > 0 || this.state !== 'play') return; this.lastSrc = src || this.lastSrc;
    if (p.oil) { p.oil = false; p.inv = 90; p.vy = -2.8; p.on = false; this.flash = 2; this.shake = 6; sfx('oilbreak'); burst(p.x + 4, p.y + 8, 16, [C.gold, C.r4, C.w], 3, 26, .05); this.say('THE OIL SHIELDED YOU!'); return; }
    p.hearts -= n; p.inv = OPT.assist ? 170 : OPT.hard ? 70 : 100; p.hurtT = 22; p.vy = -3.6; const dx = (fromX !== undefined ? Math.sign(p.x + 4 - fromX) : -p.d) || -p.d; p.vx = dx * 2.2; p.on = false; p.ride = null;
    sfx('hurt'); haptic(70); this.hitstop = 4; this.shake = 8; burst(p.x + 4, p.y + 8, 8, [C.r4, C.r3, C.w], 2, 22);
    if (p.hearts <= 0) this.die('hit');
  }
  die(why) {
    if (this.state !== 'play') return; this.state = 'dying'; this.stT = 0; const p = this.p; p.dead = 1; p.vx = 0; p.vy = -5; p.anim = 'hurt'; sfx('death'); haptic(160); this.tipKey = why === 'hit' ? this.lastSrc : why; this.deaths++; if (!OPT.assist) { SAVE.lives = (SAVE.lives === undefined ? 5 : SAVE.lives) - 1; if (SAVE.lives < 0) this.outOfLives = true; saveGame(); }
    if (why === 'lava' || why === 'fire') burst(p.x + 4, p.y + 8, 16, [C.r4, C.gold], 3, 30);
    setLayer(0);
  }
  respawn() {
    if (this.deaths >= 2 && this.deaths % 2 === 0) this.encT = 50;
    const c = this.checkpoint; this.state = 'play'; this.stT = 0; this.fade = 0;
    this.initPlayer(c.x, c.y, false); this.p.inv = 60; this.respawnHaz();
    // revive enemies in the area? keep world as is, except boss arena which resets
    if (this.L.boss) {
      this.locked = false; for (let y = 0; y < 9; y++) { this.T[y * this.cols + this.g.doorCol] = K.AIR; rect2(this.tb, this.g.doorCol * TS, y * TS, TS, TS); }
      this.shots.length = 0; const b = this.boss; if (b && b.mode !== 'die') { b.hp = this.g.wid === 4 ? 5 : 3; b.hits = 0; b.mode = 'sleep'; b.x = b.fx; b.y = b.fy; b.dazed = false; b.shield = false; b.n = 0; b.seq = 0; b.t = 0; }
      if (b && b.mode === 'die') { }
    }
    for (const e of this.E) if (e.type === 'icicle') { e.st = 'idle'; e.y = e.y0; }
  }
  camUpdate() {
    const p = this.p; this.look = (inp.d && p.on && Math.abs(p.vx) < .2 && this.state === 'play') ? Math.min(46, (this.look || 0) + 1.5) : Math.max(0, (this.look || 0) - 4); let tx = p.x + 4 + p.vx * 14 + p.d * 14 - 160, ty = p.y - 100 + this.look; if (this.noBack) tx = Math.max(tx, this.cam.x);
    if (this.locked) tx = this.g.arenaX0;
    tx = Math.max(0, Math.min(this.cols * TS - 320, tx)); ty = Math.max(0, Math.min(ROWS * TS - 180, ty));
    const k = this.locked ? .06 : .1; this.cam.x += (tx - this.cam.x) * k;
    { const dy = ty - this.cam.y, fall = p.vy > 5 && !p.on; this.cam.y += (Math.abs(dy) < 14 && !fall ? 0 : (fall ? dy : dy - Math.sign(dy) * 14)) * (fall ? .2 : .08); }
    if (this.state === 'dying') { }
  }
  // ── entities ──
  hitP(x, y, w, h) { const p = this.p; return p.x + p.w - 1 > x && p.x + 1 < x + w && p.y + p.h > y && p.y + 3 < y + h; }
  chainBounce(e) { const p = this.p; p.chain = (p.chain || 0) + 1; const c = p.chain; p.vy = (inp.jump ? -7.2 : -5) - Math.min(2.2, (c - 1) * .8); p.on = false; p.spr = c > 1; if (c > 1) { sfx('combo', Math.min(c, 6)); this.say('COMBO x' + c); for (let i = 0; i < c; i++) this.E.push({ type: 'spark', x: e.x + 6 + (i - c / 2) * 6, y: e.y - 6, got: false, vy: -2.4 - i * .2, fly: 34 }); } }
  stompable(e) { const p = this.p; return p.vy > 0.5 && (p.y + p.h) - e.y < 9 + p.vy; }
  kill(e, how) { e.dead = 1; e.t = 0; this.score += how === 'stomp' ? 100 : 80; this.pop(e.x + e.w / 2, e.y - 4, how === 'stomp' ? 100 : 80); this.stomps++; burst(e.x + e.w / 2, e.y + e.h / 2, 10, how === 'flare' ? [C.gold, C.w] : [SKIN[e.skin || 0].b, C.w, C.ink], 2.2, 22); if (how === 'stomp') { sfx('stomp'); this.hitstop = 3; haptic(12); } else sfx('stomp'); this.sparkDrop(e); }
  sparkDrop(e) { if (this.p.hearts < this.p.maxH && Math.random() < .12) this.E.push({ type: 'heart', x: e.x + e.w / 2, y: e.y - 4, got: false }); if (Math.random() < .5) this.E.push({ type: 'spark', x: e.x + e.w / 2, y: e.y, got: false, vy: -2, fly: 30 }); }
  updateEnts(live) {
    const p = this.p, fr = p.flare > 0 ? ((22 - p.flare) * 1.7 + 6) * flareK() * (p.oil ? 1.25 : 1) : 0, fcx = p.x + 4, fcy = p.y + 8;
    for (let i = this.E.length - 1; i >= 0; i--) {
      const e = this.E[i];
      switch (e.type) {
        case 'spark': if (e.fly) { e.fly--; e.y += e.vy; e.vy += .15; } if (!e.got && live && Math.abs(e.x - (p.x + 4)) < 11 && Math.abs(e.y - (p.y + 8)) < 14) { e.got = true; this.addSparks(1); sfx('spark'); burst(e.x, e.y, 3, [C.gold, C.w], 1, 12, 0); this.E.splice(i, 1); } break;
        case 'gem': if (!e.got && live && Math.abs(e.x - (p.x + 4)) < 12 && Math.abs(e.y - (p.y + 8)) < 16) { e.got = true; this.addSparks(5); this.score += 50; this.pop(e.x, e.y - 6, 50, 1); sfx('gem'); this.flash = 1; burst(e.x, e.y, 16, [C.gold, C.w, C.v2], 3, 30, .02); this.say('GEM +5'); } break;
        case 'oil': if (!e.got && live && Math.abs(e.x - (p.x + 4)) < 12 && Math.abs(e.y - (p.y + 8)) < 16) { e.got = true; p.oil = true; sfx('oil'); this.flash = 2; burst(e.x, e.y, 18, [C.gold, C.r4, C.w], 2.5, 30, .02); this.say('LANTERN OIL! BIGGER FLARE, BLOCKS A HIT'); } break;
        case 'shard': if (!e.got && live && Math.abs(e.x - (p.x + 4)) < 12 && Math.abs(e.y - (p.y + 8)) < 16) { e.got = true; this.shard = true; this.score += 1000; sfx('shard'); this.flash = 3; burst(e.x, e.y, 24, [C.v2, C.w, C.gold], 3, 40, .02); this.say('MOON SHARD ' + (shardCount() + (SAVE.shards && SAVE.shards[this.L.w] ? 0 : 1)) + '/5'); } break;
        case 'ember': if (!e.got && live && Math.abs(e.x - (p.x + 4)) < 12 && Math.abs(e.y - (p.y + 8)) < 16) { e.got = true; this.embers[e.id] = true; this.score += 500; sfx('ember'); this.flash = 2; burst(e.x, e.y, 20, [C.gold, C.r4, C.w], 3, 36, .03); this.say('EMBER ' + (this.embers.filter(Boolean).length) + '/3'); } break;
        case 'lamp': if (!e.lit && live && (Math.abs(e.x - (p.x + 4)) < 12 && Math.abs(e.y - 12 - (p.y + 8)) < 26 || (p.flare > 0 && Math.hypot(e.x - fcx, e.y - 20 - fcy) < fr + 14))) this.lightLamp(e); break;
        case 'spring': if (live && p.vy >= 0 && p.x + p.w > e.x - 6 && p.x < e.x + 6 && p.y + p.h >= e.y - 10 && p.y + p.h <= e.y + 2) { p.vy = -10.8; p.spr = !!e.big; p.on = false; p.coy = 0; e.comp = 1; sfx('spring'); burst(e.x, e.y - 6, 6, [C.r4, C.w], 1.5, 14, .04); } if (e.comp > 0) e.comp = Math.max(0, e.comp - .08); break;
        case 'gate': if (live && this.state === 'play' && (!this.L.boss || (this.boss && this.boss.mode === 'die' && e.on)) && (this.L.boss ? Math.abs(e.x - (p.x + 4)) < 10 && p.y + p.h >= e.y - 84 && p.y + p.h <= e.y + 6 : ((p.x + 4 - e.x) > -10 && (p.x + 4 - e.x) < (p.y + p.h >= e.y - 4 ? 120 : 10) && p.y + p.h >= e.y - 40 && p.y + p.h <= e.y + 6))) this.startClear(e); if (!this.L.boss) e.on = this.lit >= this.g.lamps.length - 1 || this.lit >= 2; break;
        case 'walker': case 'jumper': this.updWalker(e, live, fr, fcx, fcy, i); break;
        case 'bat': this.updBat(e, live, fr, fcx, fcy, i); break;
        case 'swoop': this.updSwoop(e, live, fr, fcx, fcy, i); break;
        case 'sign': if (!e.shown && live && Math.abs(e.x - (p.x + 4)) < 28) { e.shown = true; const n = SIGN_READS[e.text] = (SIGN_READS[e.text] || 0) + 1; this.say(n > 1 && !e.lore ? MOTE_GAGS[(n + this.lid) % MOTE_GAGS.length] : e.text, 160); } else if (e.shown && Math.abs(e.x - (p.x + 4)) > 110) e.shown = false; break;
        case 'critter': this.updCritter(e, live); break;
        case 'icicle': this.updIcicle(e, live, fr, fcx, fcy); break;
        case 'geyser': this.updGeyser(e, live); break;
        case 'saw': e.x += e.sp * e.dir; if (e.x > e.bx) { e.x = e.bx; e.dir = -1; } if (e.x < e.ax) { e.x = e.ax; e.dir = 1; } e.cx = e.x; if (live && Math.hypot(e.cx - (p.x + 4), e.cy - (p.y + 8)) < 11) this.hurt(1, e.cx, 'saw'); break;
        case 'crusher': this.updCrusher(e, live); break;
        case 'boss': this.updBoss(e, live, fr, fcx, fcy); break;
        default: if (HAZ_UPD[e.type]) HAZ_UPD[e.type].call(this, e, live); break;
      }
    }
    for (let i = this.shots.length - 1; i >= 0; i--) { const s = this.shots[i]; if (!this.updShot(s, live, fr, fcx, fcy)) this.shots.splice(i, 1); }
    this.updBul(live, fr, fcx, fcy);
  }
  addSparks(n) {
    const p = this.p;
    for (let i = 0; i < n; i++) {
      this.sparks++; this.score += 10;
      if (this.sparks % 50 === 0) { p.maxH = Math.min(5, p.maxH + 1); p.hearts = Math.min(p.maxH, p.hearts + 1); this.say('EXTRA HEART!'); }
      SAVE.bank = (SAVE.bank || 0) + 1; if (SAVE.bank >= 100) { SAVE.bank -= 100; SAVE.lives = Math.min(9, (SAVE.lives === undefined ? 5 : SAVE.lives) + 1); sfx('1up'); this.say('1UP! EXTRA LIFE'); }
    }
  }
  pop(x, y, s, c) { (this.floats = this.floats || []).push({ x, y, s: String(s), t: 40, c: c || 0 }); if (this.floats.length > 12) this.floats.shift(); }
  say(msg, d = 70) { this.msg = { t: d, d, s: msg }; }
  lightLamp(e) {
    e.lit = true; this.lit++; this.checkpoint = { x: e.x, y: e.y }; sfx('lamp'); this.flash = 2; burst(e.x, e.y - 36, 22, [C.gold, C.w, C.r4], 3, 40, .02);
    this.p.hearts = Math.max(this.p.hearts, baseHearts()); this.say('LAMP LIT'); this.score += 25; this.pop(e.x, e.y - 40, 25, 1); setLayer(this.colour());
  }
  updWalker(e, live, fr, fcx, fcy, i) {
    const p = this.p;
    if (e.dead) { e.t++; if (e.t > 14) this.E.splice(i, 1); return; }
    if (e.shell) { this.updShell(e, live, fr, fcx, fcy); return; }
    e.t++; const sp = (e.type === 'jumper' ? .4 : (.45 + (this.L.i * .04))) * (e.fast ? 1.7 : 1) * (OPT.hard ? 1.3 : 1);
    if (Math.abs(e.x - p.x) > 360) return;
    if (e.type === 'jumper' && e.onG && --e.jt <= 0 && Math.abs(e.x - p.x) < 130) { e.vy = -5.6; e.vx = Math.sign(p.x - e.x) * 1.1; e.jt = 80 + Math.floor(Math.random() * 40); e.onG = false; e.dir = Math.sign(e.vx) || e.dir; }
    if (e.onG || e.vx === 0 || e.type === 'walker') { if (e.onG !== false) e.vx = e.dir * sp; }
    e.vy += PH.g * .9; if (e.vy > 6) e.vy = 6;
    if (this.moveX(e, e.vx)) { e.dir = -e.dir; e.vx = e.dir * sp; }
    const hit = this.moveY(e, e.vy); e.onG = hit === 'down'; if (hit === 'down' && e.type === 'jumper' && e.vx > .8) e.vx = 0;
    if (e.onG && e.type === 'walker' || (e.onG && e.type === 'jumper' && e.vx === 0)) { const ax = e.dir > 0 ? e.x + e.w + 2 : e.x - 2, tx = Math.floor(ax / TS), ty = Math.floor((e.y + e.h + 2) / TS); if (!this.solid(tx, ty) && this.kind(tx, ty) !== K.ONEWAY) { e.dir = -e.dir; e.vx = e.dir * sp; } }
    if (e.y > ROWS * TS + 20) { this.E.splice(i, 1); return; }
    if (live && p.flare > 0 && Math.hypot(e.x + 5 - fcx, e.y + 4 - fcy) < fr + 6) { this.kill(e, 'flare'); return; }
    if (live && this.hitP(e.x + 1, e.y + 1, e.w - 2, e.h - 1)) { if (this.stompable(e)) { if (e.spiny) { this.hurt(1, e.x + 5, 'spiny'); p.vy = -4; p.on = false; } else if (e.armor) { e.shell = true; e.armor = false; e.slide = 0; e.shellT = 0; e.h = 6; e.y += 3; e.vx = 0; p.vy = -6; p.on = false; sfx('stomp'); this.score += 50; this.hitstop = 3; this.say('ARMOR CRACKED. KICK THE SHELL!', 70); } else { this.kill(e, 'stomp'); this.chainBounce(e); } } else this.hurt(1, e.x + 5); }
  }
  updShell(e, live, fr, fcx, fcy) {
    const p = this.p; e.t++; e.vy += PH.g * .9; if (e.vy > 6) e.vy = 6; this.moveY(e, e.vy); if (e.sk > 0) e.sk--;
    if (e.slide) {
      if (this.moveX(e, e.slide * 3)) { e.slide = -e.slide; sfx('land'); }
      if (--e.slideT <= 0) e.slide = 0;
      for (const o of this.E) if (o !== e && !o.dead && (o.type === 'walker' || o.type === 'jumper' || o.type === 'bat') && !o.shell && Math.abs(o.x + o.w / 2 - e.x - e.w / 2) < 9 && Math.abs(o.y - e.y) < 10) { this.kill(o, 'flare'); this.score += 100; this.say('SHELL STRIKE!', 50); }
      if (live && this.hitP(e.x, e.y, e.w, e.h)) { if (this.stompable(e)) { e.slide = 0; p.vy = -5.5; p.on = false; sfx('stomp'); } else if (e.sk <= 0) this.hurt(1, e.x + 5, 'enemy'); }
    } else {
      if (live && this.hitP(e.x, e.y, e.w, e.h)) { if (this.stompable(e)) { p.vy = -5.5; p.on = false; sfx('stomp'); } else { e.slide = (p.x + 4 < e.x + 5) ? 1 : -1; e.slideT = 150; e.sk = 28; sfx('stomp'); burst(e.x + 5, e.y + 4, 5, [C.s4, C.w], 1.5, 12, .05); } }
      if (++e.shellT > 480) { e.shell = false; e.armor = true; e.h = 9; e.y -= 3; }
    }
    if (live && p.flare > 0 && Math.hypot(e.x + 5 - fcx, e.y + 4 - fcy) < fr + 6) this.kill(e, 'flare');
  }
  updBat(e, live, fr, fcx, fcy, i) {
    const p = this.p; if (e.dead) { e.t++; e.y += 1.5; if (e.t > 14) this.E.splice(i, 1); return; }
    e.t++; const dx = (p.x + 4) - e.cx; let tx = e.px;
    if (Math.abs(dx) < 90 && Math.abs(p.y - e.cy) < 80 && live) { tx = p.x + 4; }
    e.cx += Math.sign(tx - e.cx) * Math.min(.55, Math.abs(tx - e.cx)) + Math.sin(e.t * .02 + e.ph) * .4; e.dir = Math.sign(tx - e.cx) || e.dir;
    const ty = (Math.abs(dx) < 90 ? Math.min(this.g.spawn.y - 28, Math.max(e.cy - 14, p.y - 10)) : e.cy); e.fy = (e.fy === undefined ? e.cy : e.fy); e.fy += (ty - e.fy) * .03;
    e.x = e.cx - 6; e.y = e.fy + Math.sin(e.t * .07 + e.ph) * 8 - 4; e.w = 12; e.h = 8;
    if (live && p.flare > 0 && Math.hypot(e.x + 6 - fcx, e.y + 4 - fcy) < fr + 8) { this.kill(e, 'flare'); return; }
    if (live && this.hitP(e.x + 1, e.y, e.w - 2, e.h)) { if (this.stompable(e)) { this.kill(e, 'stomp'); this.chainBounce(e); } else this.hurt(1, e.x + 6, 'enemy'); }
  }
  updCritter(e, live) {
    const p = this.p; e.t++;
    if (e.st === 'idle') { if (live && Math.abs(p.x - e.x) < 130 && p.x < e.x + 60) { e.st = 'run'; e.t = 0; } }
    else if (e.st === 'run') { e.x += 1.6; e.dir = 1; e.y = e.gy - Math.abs(Math.sin(e.t * .3)) * 1.5; if (e.x >= e.jx) { e.st = 'jump'; e.vy = -4.7; } }
    else if (e.st === 'jump') { e.x += 1.6; e.vy += .42; e.y += e.vy; if (e.y >= e.gy) { e.y = e.gy; e.st = 'hop'; e.t = 0; } }
    else { if (e.x < e.hx) e.x += .7; e.y = e.gy - Math.abs(Math.sin(e.t * .12)) * 3; }
  }
  updSwoop(e, live, fr, fcx, fcy, i) {
    const p = this.p; if (e.dead) { e.t++; e.y += 1.5; if (e.t > 14) this.E.splice(i, 1); return; }
    e.t++;
    if (e.st === 'idle') { if (live && e.x - p.x < 175 && e.x - p.x > 40) { e.st = 'warn'; e.t = 0; e.ly = Math.max(24, Math.min(this.g.spawn.y - 18, p.y + 2)); } return; }
    if (e.st === 'warn') { if (e.t > 34) { e.st = 'fly'; e.t = 0; e.cx = this.cam.x + 336; e.cy = e.ly; } return; }
    if (e.st === 'fly') { e.cx -= 1.9; e.fy = e.ly + Math.sin(e.t * .06) * 12; e.x = e.cx - 6; e.y = e.fy - 4; e.dir = -1; if (e.cx < this.cam.x - 50) { this.E.splice(i, 1); return; } }
    if (e.st !== 'fly') return;
    if (live && p.flare > 0 && Math.hypot(e.x + 6 - fcx, e.y + 4 - fcy) < fr + 8) { this.kill(e, 'flare'); return; }
    if (live && this.hitP(e.x + 1, e.y, e.w - 2, e.h)) { if (this.stompable(e)) { this.kill(e, 'stomp'); this.chainBounce(e); } else this.hurt(1, e.x + 6, 'enemy'); }
  }
  updIcicle(e, live, fr, fcx, fcy) {
    const p = this.p; e.t++;
    if (e.st === 'idle') { if (live && Math.abs(e.x - (p.x + 4)) < 14 && p.y > e.y - 4 && p.y < e.y + 110) { e.st = 'shake'; e.t = 0; } }
    else if (e.st === 'shake') { if (e.t > 22) { e.st = 'fall'; e.vy = 0; } }
    else if (e.st === 'fall') { e.vy += .35; e.y += e.vy; const tx = Math.floor(e.x / TS), ty = Math.floor((e.y + 12) / TS); if (this.solid(tx, ty) || e.y > ROWS * TS) { e.st = 'gone'; e.t = 0; sfx('shard'); burst(e.x, e.y + 8, 8, [C.b5, C.b4, C.w], 2, 20, .12); } if (live && this.hitP(e.x - 3, e.y, 6, 12)) { this.hurt(1, e.x, 'icicle'); e.st = 'gone'; e.t = 0; burst(e.x, e.y + 8, 8, [C.b5, C.w], 2, 20, .12); } }
    else if (e.st === 'gone') { if (e.t > 220) { e.st = 'idle'; e.y = e.y0; } }
    if (live && e.st !== 'gone' && p.flare > 0 && Math.hypot(e.x - fcx, e.y + 6 - fcy) < fr + 6 && e.st !== 'idle') { e.st = 'gone'; e.t = 0; burst(e.x, e.y + 8, 8, [C.b5, C.w], 2, 20, .12); }
  }
  updGeyser(e, live) {
    e.t++; const c = e.cyc, ph = e.t % c; e.on = 0; e.warn = 0;
    if (ph > c - 100 && ph <= c - 60) e.warn = (ph - (c - 100)) / 40; if (ph > c - 60) e.on = Math.min(1, (ph - (c - 60)) / 12) * (ph > c - 12 ? (c - ph) / 12 : 1);
    if (ph === c - 59) sfx('geyser');
    const h = 90 * (e.on || 0); if (live && e.on > .25 && this.hitP(e.x + 4, e.y - 4 - h, 8, h)) this.hurt(1, e.x + 8, 'geyser');
  }
  updCrusher(e, live) {
    e.t++; const c = e.cyc, ph = e.t % c; let y = e.yRest;
    if (ph < 100) y = e.yRest; else if (ph < 130) { y = e.yRest + Math.sin(e.t * 2) * 1.2; e.warn = 1; } else if (ph < 142) { y = e.yRest + (e.floor - 18 - e.yRest) * ((ph - 130) / 12); e.warn = 0; } else if (ph < 165) y = e.floor - 18; else y = e.floor - 18 - (e.floor - 18 - e.yRest) * ((ph - 165) / (c - 165));
    if (ph === 142) { sfx('crush'); this.shake = 6; burst(e.x + 8, e.floor, 6, [C.s4, C.e4], 1.5, 14, .1); }
    e.cy = y; const p = this.p; if (live && this.hitP(e.x + 1, y, 14, 19)) this.hurt(1, e.x + 8, 'crusher');
  }
  // ── shots ──
  updShot(s, live, fr, fcx, fcy) {
    s.t = (s.t || 0) + 1; const p = this.p;
    if (s.kind === 'wave') { s.x += s.vx; if (s.x < this.g.arenaX0 - 8 || s.x > this.g.arenaX1) return false; if (live && this.hitP(s.x - 5, s.y - 8, 10, 8)) this.hurt(1, s.x, 'boss'); return true; }
    if (s.kind === 'orb' && s.home) { const dx = (p.x + 4) - s.x, dy = (p.y + 8) - s.y, d = Math.hypot(dx, dy) || 1; s.vx += dx / d * .035; s.vy += dy / d * .035; const v = Math.hypot(s.vx, s.vy); if (v > 1.5) { s.vx *= 1.5 / v; s.vy *= 1.5 / v; } }
    if (s.g) s.vy += s.g; s.x += s.vx; s.y += s.vy;
    if (s.t > 400 || s.x < this.g.arenaX0 - 20 || s.x > this.g.arenaX1 + 20 || s.y > ROWS * TS) return false;
    if ((s.kind !== 'orb' || !s.home) && this.solid(Math.floor(s.x / TS), Math.floor(s.y / TS))) { burst(s.x, s.y, 5, [s.kind === 'ice' ? C.b5 : C.s4, C.w], 1.5, 14, .1); return false; }
    if (live && p.flare > 0 && Math.hypot(s.x - fcx, s.y - fcy) < fr + 4) { burst(s.x, s.y, 6, [C.gold, C.w], 1.5, 14); return false; }
    if (live && this.hitP(s.x - 3, s.y - 3, 6, 6)) { this.hurt(1, s.x, s.kind === 'ice' ? 'icicle' : 'boss'); return false; }
    return true;
  }
  // ── bosses ──
  updBoss(b, live, fr, fcx, fcy) {
    const p = this.p, wid = this.g.wid, ar0 = this.g.arenaX0, ar1 = this.g.arenaX1 - 16, fl = this.g.bossSpawn.y;
    b.t++; const w = b.dim[0], h = b.dim[1];
    if (b.hurt > 0) b.hurt--;
    if (b.mode === 'sleep') {
      b.x = b.fx; b.y = b.fy; if (!this.locked && live && p.x > 67 * TS) { this.locked = true; this.say(BOSS_TAUNT[this.g.wid] || 'READY?', 170); this.state = 'play'; for (let y = 0; y < 9; y++) { this.T[y * this.cols + this.g.doorCol] = K.BLOCK; paintTile(this.tb, this.g.doorCol, y, K.BLOCK, this.g, this.g.wid); } sfx('door'); this.shake = 14; b.mode = 'intro'; b.t = 0; this.checkpoint = { x: 60 * TS + 8, y: 9 * TS }; }
      return;
    }
    if (b.mode === 'intro') { if (b.t === 1) { b.seq = 0; } if (b.t > 100) { b.mode = 'attack'; b.t = 0; b.n = 0; b.ph = 0; } this.bossDraw(b, w, h); return; }
    if (b.mode === 'die') { b.t++; if (b.t % 6 === 0) { burst(b.x + w / 2 + (Math.random() - .5) * w, b.y + h / 2 + (Math.random() - .5) * h, 8, [C.gold, C.w, C.r4, C.r3], 3, 30, .03); sfx('ping'); } b.vy += .15; if (b.y + h < fl) b.y += Math.min(2, b.vy); this.bossDraw(b, w, h); return; }
    const sp = 1 + b.hits * .12, dazeLen = 170 - b.hits * 15 + (OPT.assist ? 60 : 0);
    // behaviours
    if (b.mode === 'attack') {
      if (wid === 0) { // Thornback: turn, paw, charge, wall hit
        b.d = Math.sign((p.x + 4) - (b.x + w / 2)) || b.d; b.y = fl - h;
        if (b.ph === 0) { b.vx = 0; if (b.t > 50) { b.ph = 1; b.t = 0; b.cd = b.d; sfx('whoosh'); } }
        else if (b.ph === 1) { b.d = b.cd; b.vx = b.cd * (2.7 * sp); b.x += b.vx; if (b.x < ar0 + 4) { b.x = ar0 + 4; this.bossWall(b); } else if (b.x + w > ar1 + 12) { b.x = ar1 + 12 - w; this.bossWall(b); } }
      } else if (wid === 1) { // Queen Rime
        if (b.ph === 0) { b.d = Math.sign((p.x + 4) - (b.x + w / 2)) || b.d; const tx = ar0 + 160 + Math.sin(b.t * .025 * sp) * 100 - w / 2, ty = fl - 78 + Math.sin(b.t * .05) * 8; b.x += (tx - b.x) * .05; b.y += (ty - b.y) * .08; if (b.t % Math.floor(95 / sp) === 60) { for (let i = -1; i <= 1; i++) { const a = Math.atan2((p.y + 8) - (b.y + 14), (p.x + 4) - (b.x + w / 2)) + i * .28; this.shots.push({ kind: 'ice', x: b.x + w / 2, y: b.y + 14, vx: Math.cos(a) * 1.7, vy: Math.sin(a) * 1.7 }); } sfx('shard'); b.n++; } if (b.n >= 2 && b.t % Math.floor(95 / sp) === 62) { b.ph = 1; b.t = 0; b.tx = p.x + 4; } }
        else if (b.ph === 1) { b.x += (b.tx - w / 2 - b.x) * .08; if (b.t < 34) { b.warn = 1; } else { b.warn = 0; b.y += Math.min(7, (b.t - 34) * .5 + 1); if (b.y + h >= fl) { b.y = fl - h; b.ph = 2; b.t = 0; sfx('crush'); this.shake = 12; for (let i = 0; i < 5; i++) this.shots.push({ kind: 'ice', x: ar0 + 20 + Math.random() * 280, y: this.cam.y + 6 - Math.random() * 40, vx: 0, vy: .6, g: .05 }); } } }
        else if (b.ph === 2) { if (b.t === 30 || b.t === 60 || b.t === 90) for (let i = 0; i < 3; i++) this.shots.push({ kind: 'ice', x: ar0 + 20 + Math.random() * 280, y: this.cam.y + 4, vx: 0, vy: .8, g: .06 }); if (b.t > 80) { this.bossDaze(b); } }
      } else if (wid === 2) { // Old Basalt: leaps with shockwaves
        b.y = Math.min(b.y, fl - h);
        if (b.ph === 0) { b.vx = 0; b.sq = Math.min(6, b.t * .2); if (b.t > 40) { const tx = Math.max(ar0 + 20, Math.min(ar1 - 10, p.x + 4 - w / 2)); b.vy = -8.4; b.vx = (tx - b.x) / 38; b.ph = 1; b.t = 0; b.sq = 0; sfx('spring'); } }
        else if (b.ph === 1) { b.vy += .42; b.x += b.vx; b.y += b.vy; b.d = Math.sign(b.vx) || b.d; if (b.y + h >= fl) { b.y = fl - h; b.vy = 0; b.vx = 0; sfx('crush'); this.shake = 10; this.shots.push({ kind: 'wave', x: b.x + w / 2, y: fl, vx: 2.1 * sp }, { kind: 'wave', x: b.x + w / 2, y: fl, vx: -2.1 * sp }); b.n++; b.ph = b.n >= 3 ? 2 : 0; b.t = 0; if (b.n >= 3) { } } }
        else if (b.ph === 2) { if (b.t > 24) this.bossDaze(b); }
      } else if (wid === 3) { // Heron Gale
        b.fly = true; if (b.ph === 0) { const top = fl - 96; b.y += (top - b.y) * .06; b.x += b.vx || 0; if (!b.vx) b.vx = 1.8 * sp * (b.d || 1); if (b.x < ar0 + 6) { b.x = ar0 + 6; b.vx = Math.abs(b.vx); b.n++; } if (b.x + w > ar1 + 10) { b.x = ar1 + 10 - w; b.vx = -Math.abs(b.vx); b.n++; } b.d = Math.sign(b.vx); if (b.t % 38 === 0) this.shots.push({ kind: 'feather', x: b.x + w / 2, y: b.y + 30, vx: 0, vy: 1.4, g: .02 }); if (b.n >= 4) { b.ph = 1; b.t = 0; b.tx = p.x + 4; b.vx = 0; } }
        else if (b.ph === 1) { b.x += (b.tx - w / 2 - b.x) * .12; if (b.t < 40) b.warn = 1; else { b.warn = 0; b.y += Math.min(9, (b.t - 40) * .6 + 2); if (b.y + h >= fl) { b.y = fl - h; b.fly = false; sfx('crush'); this.shake = 10; this.bossDaze(b); } } }
      } else { // The Hush
        b.shield = true; b.fly = true;
        if (b.ph === 0) { // fade out, relocate
          b.alpha = Math.max(0, 1 - b.t / 16); if (b.t === 16) { for (let k = 0; k < 14; k++) { b.x = ar0 + 30 + Math.random() * 240 - w / 2; if (!this.coveredAt(b.x, fl - h, w)) break; } b.y = fl - h - 34 - Math.random() * 24; } if (b.t > 16) b.alpha = Math.min(1, (b.t - 16) / 16); if (b.t > 34) { b.ph = 1; b.t = 0; }
        } else if (b.ph === 1) { b.d = Math.sign((p.x + 4) - (b.x + w / 2)) || b.d; b.y += Math.sin(b.t * .1) * .4; if (b.t === 30 || b.t === 60 || (b.t === 90 && b.hits >= 2)) { const a = Math.atan2((p.y + 8) - (b.y + 14), (p.x + 4) - (b.x + w / 2)); this.shots.push({ kind: 'orb', home: true, x: b.x + w / 2, y: b.y + 14, vx: Math.cos(a) * 1.2, vy: Math.sin(a) * 1.2 }); sfx('shard'); } if (b.t === 70 && b.hits >= 1 && b.hits !== 3) { this.E.push({ type: 'walker', skin: 4, x: ar0 + (Math.random() < .5 ? 20 : 280), y: fl - 9, w: 10, h: 9, vx: 0, vy: 0, t: 0, dead: 0, dir: Math.random() < .5 ? 1 : -1, oneway: false }); } if (b.hits >= 2 && b.t === 50) { for (const sx of [-1, 1]) this.shots.push({ kind: 'wave', x: b.x + w / 2, y: fl, vx: sx * 1.9 }); } if (b.t > 120) { b.n++; b.ph = b.n % 3 === 2 ? 2 : 0; b.t = 0; } }
        else if (b.ph === 2) { b.open = true; if (b.t > 160) { b.open = false; b.ph = 0; b.t = 0; b.n++; } }
        if (b.open || b.ph === 2) { b.shield = false; }
        else b.shield = true;
        if (p.flare > 0 && b.shield && Math.hypot(b.x + w / 2 - fcx, b.y + h / 2 - fcy) < fr + 46) { b.shield = false; sfx('bhit'); this.flash = 3; this.shake = 10; burst(b.x + w / 2, b.y + h / 2, 26, [C.v2, C.gold, C.w], 3, 30, .02); this.bossDaze(b); }
        if (b.ph === 2 && p.flare > 0 && Math.hypot(b.x + w / 2 - fcx, b.y + h / 2 - fcy) < fr + 46) this.bossDaze(b);
      }
      b.dazed = false;
      if (live && this.hitP(b.x + 2, b.y + 2, w - 4, h - 2)) this.hurt(1, b.x + w / 2, 'boss');
    } else if (b.mode === 'daze') {
      b.dazed = true; b.shield = false; b.vx = 0; b.fly = false; b.open = false;
      if (wid === 4 || wid === 1) { if (b.y + h < fl) b.y += 3; if (b.y + h >= fl) b.y = fl - h; }
      if (b.t % 20 === 0 && wid !== 4) burst(b.x + w / 2, b.y - 2, 2, [C.gold, C.w], .8, 18, 0);
      if (live && this.hitP(b.x + 1, b.y - 2, w - 2, h + 2) && p.vy > 0.5 && (p.y + p.h) - b.y < 12 + p.vy) { this.bossHit(b); p.vy = -8; p.on = false; }
      else if (live && b.t === 60 && b.y + h >= fl - 2 && this.bossCovered(b, w)) this.say('FLARE IT FROM ABOVE');
      else if (live && p.flare > 0 && b.t > 70 && b.y + h >= fl - 2 && this.bossCovered(b, w) && Math.hypot(b.x + w / 2 - (p.x + 4), b.y + h / 2 - (p.y + 8)) < (22 - p.flare) * 1.7 + 6 + 30) { this.bossHit(b); }
      if (b.t > dazeLen) { b.mode = 'attack'; b.t = 0; b.ph = 0; b.n = 0; b.dazed = false; }
    } else if (b.mode === 'hurt') { b.vx = 0; if (b.y + h < fl && wid !== 4 && wid !== 1 && wid !== 3) b.y = Math.min(fl - h, b.y + 3); if (b.t > 60) { b.mode = 'attack'; b.t = 0; b.ph = 0; b.n = 0; } if (b.t === 1 && wid === 1) { } }
    // clamp
    this.bossDraw(b, w, h);
  }
  bossDraw(b, w, h) { }
  bossWall(b) { b.vx = 0; sfx('crush'); this.shake = 12; burst(b.x + (b.d > 0 ? b.dim[0] : 0), b.y + 14, 10, [C.e4, C.g4, C.w], 2, 20, .1); this.bossDaze(b); }
  bossCovered(b, w) { return this.coveredAt(b.x, b.y, w); }
  coveredAt(bx, by, w) { // true when platforms overhead keep a boss at this spot from being stomped from above
    let cov = 0, n = 0; for (let x = bx + 2; x < bx + w - 2; x += 4) { n++; const tx = Math.floor(x / TS); let c = false; for (let ty = Math.max(0, Math.floor((by - 64) / TS)); ty <= Math.floor((by - 2) / TS); ty++) { const k = this.kind(tx, ty); if (k === K.ONEWAY || this.solid(tx, ty)) { c = true; break; } } if (c) cov++; }
    return n > 0 && cov / n > .9;
  }
  bossDaze(b) { b.mode = 'daze'; b.t = 0; b.dazed = true; b.shield = false; }
  bossHit(b) {
    b.hp--; b.hits++; this.hitstop = 6; haptic(110); b.hurt = 40; b.mode = 'hurt'; b.t = 0; b.dazed = false; sfx('bhit'); this.shake = 14; this.flash = 2;
    burst(b.x + b.dim[0] / 2, b.y + 8, 24, [C.gold, C.w, C.r4], 3.5, 34, .03);
    this.lit = this.lit; setLayer(this.colour());
    if (b.hp <= 0) { this.slowT = 90; b.mode = 'die'; b.t = 0; b.vy = 0; this.state = 'bossdie'; this.stT = 0; sfx('bdie'); this.shots.length = 0; this.flash = 4; this.flashTimer = 0; for (const e of this.E) if (e.type === 'walker' && e.skin === 4 && this.g.wid === 4) { e.dead = 1; } }
  }
  spawnGate() {
    const x = (this.g.arenaX0 + 160), y = this.g.bossSpawn.y; this.E.push({ type: 'gate', x, y, on: true }); this.say('THE BEACON AWAITS'); sfx('beacon');
    this.checkpoint = { x: this.g.arenaX0 + 60, y: 9 * TS };
  }
  // ── clear ──
  startClear(gate) {
    const par = parTime(this.lid)[0]; this.score += Math.max(0, Math.round((par * 2 - this.time) / 6)) + (this.deaths === 0 ? 300 : 0) + (p0 => p0.hearts * 50)(this.p); this.finalScore = this.score;
    this.badges = [this.deaths === 0, this.sparkTotal > 0 && this.sparks >= this.sparkTotal * .75, this.embers.every(Boolean)];
    this.state = 'clear'; this.stT = 0; this.p.vx = 0; this.gate = gate; this.p.anim = 'cheer'; sfx('clear'); this.flash = 4; burst(gate.x, gate.y - 30, 40, [C.gold, C.w, C.r4, C.r5], 4, 50, .03); }
  clearUpdate() {
    const p = this.p; p.anim = this.stT > 20 ? 'cheer' : 'idle'; p.at++; p.vx *= .8; this.moveX(p, p.vx); p.vy += PH.g; this.moveY(p, p.vy);
    if (this.stT === 10 || this.stT === 40 || this.stT === 70) burst(this.gate.x + (Math.random() - .5) * 30, this.gate.y - 30 - Math.random() * 30, 14, [C.gold, C.w], 3, 36, .03);
    if (this.stT > 200 && inp.okP) { this.result(); }
  }
  result() {
    const c = SAVE.cleared[this.lid] || { embers: [false, false, false], sparks: 0, time: 0 };
    const nE = this.embers.map((v, i) => v || c.embers[i]);
    if (this.shard) { SAVE.shards = SAVE.shards || {}; SAVE.shards[this.L.w] = 1; }
    SAVE.cleared[this.lid] = { embers: nE, sparks: Math.max(c.sparks || 0, this.sparks), time: c.time ? Math.min(c.time, this.time) : this.time, score: Math.max(c.score || 0, this.finalScore || 0), badges: (this.badges || []).map((v, i) => v || !!(c.badges && c.badges[i])) };
    saveGame(); Game.levelDone(this.lid, { sparks: this.sparks, embers: this.embers.filter(Boolean).length, time: this.time, deaths: this.deaths });
  }
}
function rect2(b, x, y, w, h) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) b.d[j * b.w + i] = 255; }
