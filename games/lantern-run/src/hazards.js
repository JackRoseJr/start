// Hazards and special zones: pendulums, rotating bars, turrets, spikes, urchins, flame chase, switches and doors,
// falling platforms, water / low-gravity / reversed-control zones.
function pendPos(e, t) { const a = e.amp * Math.sin(6.2832 * (t + e.ph) / e.per); return { a, x: e.x + Math.sin(a) * e.len, y: e.y + Math.cos(a) * e.len }; }
function rotAng(e, t) { return e.a0 + e.w * t; }
// circles [x, y, r] that a hazard covers at time t (the test bot also uses this to look ahead)
function hazCircles(e, t) {
  if (e.type === 'pend') { const q = pendPos(e, t); return [[q.x, q.y, 6]]; }
  if (e.type === 'rotbar') { const a = rotAng(e, t), c = [], ca = Math.cos(a), sa = Math.sin(a); for (let r = 6; r <= e.r; r += 6) c.push([e.x + ca * r, e.y + sa * r, 4]); return c; }
  if (e.type === 'urchin') return [[e.x, e.y0 + Math.sin(6.2832 * (t + e.ph) / e.per) * e.amp, 6]];
  return [];
}
function plantH(e, t) { const c = (t + e.ph) % 200; if (c < 80) return 0; if (c < 110) return 3 + ((c % 6) < 3 ? 1 : 0); if (c < 118) return 3 + (c - 110) * 2; if (c < 170) return 19; if (c < 200) return Math.max(0, 19 - (c - 170) * 1.2); return 0; }
const HAZ_INIT = {
  fplat(o) { o.y0 = o.y; o.st = 'idle'; o.t = 0; o.vy = 0; o.h = 8; o.dx = 0; o.dy = 0; },
  turret(o) { o.t = 0; o.warn = 0; },
  plant(o) { o.h = 0; o.stun = 0; if (o.ph === undefined) o.ph = 0; },
  chase(o) { o.st = 'idle'; o.wx = 0; },
  switch(o) { o.on = 0; },
};
Play.prototype.circHit = function (cx, cy, r) {
  const p = this.p, x0 = p.x + 1, x1 = p.x + p.w - 1, y0 = p.y + 3, y1 = p.y + p.h, nx = Math.max(x0, Math.min(cx, x1)), ny = Math.max(y0, Math.min(cy, y1));
  return (nx - cx) * (nx - cx) + (ny - cy) * (ny - cy) < r * r;
};
Play.prototype.initHaz = function () {
  this.doors = this.E.filter(e => e.type === 'door'); for (const d of this.doors) { d.closed = true; d.open = 0; d.timer = 0; }
  this.zones = this.E.filter(e => e.type === 'zone'); this.bul = []; this.zone = null; this.rev = false; this.noBack = false;
};
Play.prototype.zoneUpdate = function () {
  const p = this.p, cx = p.x + 4, cy = p.y + 8; let z = null;
  for (const e of this.zones) if (cx >= e.x && cx < e.x + e.w && cy >= e.y && cy < e.y + e.h) { z = e; break; }
  if (z !== this.zone) { const old = this.zone; this.zone = z; if (z && !z.seen) { z.seen = 1; this.say(z.kind === 'water' ? 'WATER: PRESS JUMP TO SWIM. WATCH YOUR AIR.' : z.kind === 'lowg' ? 'LOW GRAVITY' : 'CONTROLS REVERSED HERE', 100); if (z.kind === 'rev') sfx('no'); } if (old && old.kind === 'water') p.air = 480; }
  this.rev = !!(z && z.kind === 'rev');
};
Play.prototype.updBul = function (live, fr, fcx, fcy) {
  const p = this.p, cam = this.cam;
  for (let i = this.bul.length - 1; i >= 0; i--) {
    const b = this.bul[i]; b.t++; if (b.g) b.vy += b.g; b.x += b.vx; b.y += b.vy;
    let dead = b.t > 420 || b.x < cam.x - 90 || b.x > cam.x + 410 || b.y > ROWS * TS;
    if (!dead && this.solid(Math.floor(b.x / TS), Math.floor(b.y / TS))) {
      dead = true; burst(b.x, b.y, 6, [C.r4, C.gold, C.s4], 1.6, 16, .08);
      if (b.lob && live && Math.abs(p.x + 4 - b.x) < 12 && Math.abs(p.y + 16 - b.y) < 14) this.hurt(1, b.x, 'bolt');
    }
    if (!dead && live && !b.roll && p.flare > 0 && Math.hypot(b.x - fcx, b.y - fcy) < fr + 4) { dead = true; burst(b.x, b.y, 6, [C.gold, C.w], 1.5, 14); sfx('stomp'); this.score += 20; }
    if (!dead && live && (b.roll ? this.circHit(b.x, b.y, 7) : this.hitP(b.x - 3, b.y - 3, 6, 6))) { dead = !b.roll; this.hurt(1, b.x, b.roll ? 'boulder' : 'bolt'); }
    if (!dead && !b.roll) for (const e of this.E) if ((e.type === 'walker' || e.type === 'jumper' || e.type === 'bat') && !e.dead && Math.abs(e.x + e.w / 2 - b.x) < 9 && Math.abs(e.y + e.h / 2 - b.y) < 9) { this.kill(e, 'flare'); dead = true; break; }
    if (dead) this.bul.splice(i, 1);
  }
};
const HAZ_UPD = {
  plant(e, live) {
    const p = this.p; if (e.stun > 0) { e.stun--; e.h = 0; return; }
    e.h = plantH(e, this.t); const c = (this.t + e.ph) % 200; if (c === 80 && Math.abs(e.x - p.x) < 140) sfx('tick');
    if (live && e.h > 6 && this.hitP(e.x - 5, e.y - e.h, 10, e.h)) this.hurt(1, e.x, 'plant');
    if (live && p.flare > 0 && e.h > 0) { const fr = ((22 - p.flare) * 1.7 + 6) * flareK() * (p.oil ? 1.25 : 1); if (Math.hypot(e.x - (p.x + 4), e.y - e.h / 2 - (p.y + 8)) < fr + 8) { e.stun = 260; this.score += 60; burst(e.x, e.y - e.h, 8, [C.gold, C.r4, C.g4], 2, 20, .05); sfx('stomp'); } }
  },
  heart(e, live) { const p = this.p; if (!e.got && live && Math.abs(e.x - (p.x + 4)) < 12 && Math.abs(e.y - (p.y + 8)) < 16) { e.got = true; if (p.hearts < p.maxH) { p.hearts++; this.say('+1 HEART'); } else { this.score += 100; this.say('HEARTS FULL. +100'); } sfx('oil'); this.flash = 1; burst(e.x, e.y, 12, [C.r4, C.w, C.gold], 2.5, 26, .02); this.E.splice(this.E.indexOf(e), 1); } },
  pend(e, live) { const q = pendPos(e, this.t); e.bx = q.x; e.by = q.y; if (live && this.circHit(q.x, q.y, 6)) this.hurt(1, q.x, 'pend'); },
  rotbar(e, live) { e.ang = rotAng(e, this.t); if (live) for (const c of hazCircles(e, this.t)) if (this.circHit(c[0], c[1], c[2])) { this.hurt(1, c[0], 'rotbar'); break; } },
  urchin(e, live) { e.cy = e.y0 + Math.sin(6.2832 * (this.t + e.ph) / e.per) * e.amp; if (live && this.circHit(e.x, e.cy, 6)) this.hurt(1, e.x, 'urchin'); },
  cspike(e, live) { if (live && this.hitP(e.x + 2, e.y, e.w - 4, 7)) this.hurt(1, e.x + e.w / 2, 'cspike'); },
  wspike(e, live) { if (live && this.hitP(e.x, e.y, 5, e.h)) this.hurt(1, e.x, 'wspike'); },
  turret(e, live) {
    const p = this.p; if (e.stun > 0) { e.stun--; e.warn = 0; return; }
    if (live && p.flare > 0) { const fr = ((22 - p.flare) * 1.7 + 6) * flareK() * (p.oil ? 1.25 : 1); if (Math.hypot(e.x - (p.x + 4), e.y - 6 - (p.y + 8)) < fr + 10) { e.stun = 200; burst(e.x, e.y - 8, 10, [C.gold, C.w], 2, 20, .03); sfx('stomp'); this.say('STUNNED BY THE FLARE', 60); return; } }
    e.t++; const c = (e.t + e.ph) % e.per, dx = p.x + 4 - e.x, inR = Math.abs(dx) < e.rng && dx * e.dir > 0;
    e.warn = inR && c > e.per - 30 ? (c - (e.per - 30)) / 30 : 0;
    if (inR && c === e.per - 30) sfx('tick');
    if (live && inR && c === 0) {
      const mx = e.x + e.dir * 8, my = e.y - (e.hi ? 12 : 7);
      if (e.mode === 'lob') { const T = 70, g = .1, lx = p.x + 4, ly = p.y + 16; e.lx = lx; e.ly = ly; this.bul.push({ x: mx, y: my, vx: (lx - mx) / T, vy: (ly - my) / T - .5 * g * T, g, t: 0, lob: 1 }); }
      else if (e.mode === 'roll') this.bul.push({ x: mx, y: e.y - 7, vx: e.dir * .95, vy: 0, t: 0, roll: 1 });
      else this.bul.push({ x: mx, y: my, vx: e.dir * 1.25, vy: 0, t: 0 });
      sfx('shoot'); burst(mx, my, 4, [C.gold, C.r4], 1.2, 10, 0);
    }
  },
  chase(e, live) {
    const p = this.p;
    if (e.st === 'idle') { if (live && p.x > e.x0 && p.x < e.x1 - 40) { e.st = 'run'; e.wx = Math.max(this.cam.x - 12, p.x - 128); this.noBack = true; this.say('RUN! THE FLAMES ARE COMING!', 90); sfx('chase'); } }
    else if (e.st === 'run') {
      if (live) e.wx += e.sp; if (live && p.x + 4 < e.wx + 8) { this.die('fire'); return; }
      if (e.wx > e.x1) { e.st = 'done'; this.noBack = false; this.say('THE FLAMES DIE OUT', 70); }
    }
  },
  warp(e, live) {
    const p = this.p; const pp = this.pPos || p; e.near = live && (p.on || this.pOnPrev) && Math.abs(pp.x + 4 - e.x) < 12 && Math.abs(pp.y + 16 - e.y) < 5;
    if (e.near && inp.upP) {
      p.x = e.tx - 4; p.y = e.ty - 16; p.vx = p.vy = 0; p.jb = 0; p.coy = 0; p.ride = null; this.cam.x = Math.max(0, Math.min(this.cols * TS - 320, p.x - 140)); this.flash = 3; sfx('lamp'); burst(p.x + 4, p.y + 8, 16, [C.v2, C.w, C.b5], 3, 26, .02);
      if (!e.ret && !this.vaultSeen) { this.vaultSeen = true; this.score += 250; SAVE.secrets = SAVE.secrets || {}; if (!SAVE.secrets[this.lid]) { SAVE.secrets[this.lid] = 1; saveGame(); } this.say('SECRET ROOM! LOW GRAVITY. GRAB THE GEMS!', 120); }
    }
  },
  switch(e, live) {
    const p = this.p; if (e.on > 0) e.on--;
    if (live && p.on && Math.abs(p.x + 4 - e.x) < 9 && Math.abs(p.y + p.h - e.y) < 5) {
      if (e.on === 0) { sfx('switch'); this.say('THE DOOR IS OPEN. HURRY!', 80); burst(e.x, e.y - 3, 8, [C.gold, C.w], 1.5, 18, .02); }
      e.on = e.time; for (const d of this.doors) if (d.id === e.id) { d.closed = false; d.timer = e.time; }
    }
  },
  door(d, live) {
    const p = this.p;
    if (!d.closed) {
      d.timer--; if (d.timer > 0 && d.timer < 100 && d.timer % 25 === 0) sfx('tick');
      if (d.timer <= 0) { const inside = p.x + p.w > d.col * TS - 1 && p.x < (d.col + 1) * TS + 1 && p.y < (d.r1 + 1) * TS && p.y + p.h > d.r0 * TS; if (inside) d.timer = 5; else { d.closed = true; sfx('thud'); this.shake = 5; burst(d.col * TS + 8, d.r1 * TS + 8, 8, [C.s4, C.w], 1.5, 16, .1); } }
    }
    d.open = Math.max(0, Math.min(1, d.open + (d.closed ? -.07 : .07)));
  },
  fplat(e, live) {
    const p = this.p;
    if (e.st === 'idle') { e.dy = 0; if (p.ride === e) { e.st = 'shake'; e.t = 0; } }
    else if (e.st === 'shake') { e.t++; if (e.t === 1) sfx('crumble'); if (e.t > 34) { e.st = 'fall'; e.t = 0; e.vy = 0; } }
    else if (e.st === 'fall') { e.t++; e.vy = Math.min(5, e.vy + .3); e.y += e.vy; e.dy = e.vy; if (e.t > 70) { e.st = 'gone'; e.t = 0; e.dy = 0; } }
    else if (e.st === 'gone') { e.t++; if (e.t > 150 && Math.abs((p.x + 4) - (e.x + e.w / 2)) > 30) { e.st = 'idle'; e.y = e.y0; e.dy = 0; burst(e.x + e.w / 2, e.y, 6, [C.w, C.s4], 1, 14, 0); } }
  },
};
// ── drawing ──
function circS(x, y, r, c) { circ(Math.round(x), Math.round(y), r, c); }
Play.prototype.drawHaz = function (cx, cy, t, lights) {
  for (const e of this.E) {
    if (e.type === 'plant') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy), hh = Math.round(e.h || 0), sh = (e.h > 0 && e.h < 8) ? ((this.t >> 1) % 2 ? 1 : -1) : 0;
      if (hh > 0) { rect(x - 1 + sh, y - hh, 3, hh, C.ink); rect(x + sh, y - hh, 1, hh, C.g3); if (hh > 7) { rect(x - 5 + sh, y - 8, 4, 2, C.g3); rect(x + 2 + sh, y - 6, 4, 2, C.g3); circS(x + sh, y - hh, 7, C.ink); circS(x + sh, y - hh, 6, C.r3); circS(x + sh, y - hh, 3, C.r1); for (let k = -3; k <= 3; k += 2) { px(x + sh + k, y - hh - 6, C.gold); px(x + sh + k, y - hh + 5, C.gold); } px(x + sh - 2, y - hh - 1, C.w); px(x + sh + 2, y - hh - 1, C.w); } else { rect(x - 2 + sh, y - hh - 1, 5, 2, C.g4); } }
      rect(x - 7, y - 6, 14, 6, C.ink); rect(x - 6, y - 5, 12, 4, C.s3); rect(x - 6, y - 5, 12, 1, C.s4); continue;
    }
    if (e.type === 'pend') {
      if (e.x < cx - 70 || e.x > cx + 390) continue;
      const q = pendPos(e, this.t), ax = Math.round(e.x - cx), ay = Math.round(e.y - cy), bx = q.x - cx, by = q.y - cy;
      rect(ax - 6, ay - 5, 12, 5, C.ink); rect(ax - 5, ay - 4, 10, 3, C.s2);
      for (let k = 1; k < 12; k++) { const u = k / 12; const qx = Math.round(ax + (bx - ax) * u), qy = Math.round(ay + (by - ay) * u); px(qx, qy, C.w); px(qx, qy + 1, C.s3); }
      circS(bx, by, 9, C.ink); circS(bx, by, 7, C.r2); circS(bx, by, 5, C.r3); circS(bx, by, 2, C.gold);
      for (let k = 0; k < 8; k++) { const a = k * .785 + this.t * .05; px(Math.round(bx + Math.cos(a) * 9), Math.round(by + Math.sin(a) * 9), C.gold); px(Math.round(bx + Math.cos(a) * 8), Math.round(by + Math.sin(a) * 8), C.r4); }
      lights.push({ x: bx, y: by, r: 16 });
    } else if (e.type === 'rotbar') {
      if (e.x < cx - 70 || e.x > cx + 390) continue;
      const hx = Math.round(e.x - cx), hy = Math.round(e.y - cy), a = rotAng(e, this.t), ca = Math.cos(a), sa = Math.sin(a);
      rect(hx - 1, 0, 2, Math.max(0, hy - 3), C.s1);
      for (let r = -8; r <= e.r; r += 2) { const bx = hx + ca * r, by = hy + sa * r; rect(Math.round(bx) - 2, Math.round(by) - 2, 5, 5, C.ink); }
      for (let r = -8; r <= e.r; r += 2) { const bx = hx + ca * r, by = hy + sa * r; rect(Math.round(bx) - 1, Math.round(by) - 1, 3, 3, r < 0 ? C.s3 : r > e.r - 9 ? C.r4 : C.r3); }
      { const tx = hx + ca * e.r, ty = hy + sa * e.r; circS(tx, ty, 6, C.ink); circS(tx, ty, 5, C.r3); circS(tx, ty, 2, C.gold); lights.push({ x: tx, y: ty, r: 16 }); }
      circS(hx, hy, 4, C.ink); circS(hx, hy, 2, C.s4);
    } else if (e.type === 'urchin') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = e.x - cx, y = (e.cy === undefined ? e.y0 : e.cy) - cy;
      for (let k = 0; k < 8; k++) { const a = k * .785 + this.t * .02; rect(Math.round(x + Math.cos(a) * 7) - 1, Math.round(y + Math.sin(a) * 7) - 1, 2, 2, C.r4); }
      circS(x, y, 6, C.ink); circS(x, y, 5, C.v1); circS(x, y, 2, C.v2); px(Math.round(x) - 2, Math.round(y) - 2, C.w);
    } else if (e.type === 'cspike') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy);
      for (let i = 0; i < e.w; i += 4) for (let j = 0; j < 7; j++) { const w = Math.max(0, 4 - Math.floor(j * .6)); rect(x + i + (4 - w) / 2 | 0, y + j, w, 1, j > 4 ? C.r4 : C.s3); }
      rect(x, y - 1, e.w, 1, C.ink);
    } else if (e.type === 'wspike') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy);
      for (let j = 0; j < e.h; j += 4) for (let i = 0; i < 5; i++) { const h = Math.max(0, 4 - Math.floor((4 - i) * .8)); rect(x + i, y + j + (4 - h) / 2 | 0, 1, h, i < 2 ? C.r4 : C.s3); }
    } else if (e.type === 'turret') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy), d = e.dir, mx = x + d * 8, my = y - (e.hi ? 12 : 7);
      rect(x - 6, y - 12, 12, 12, C.ink); rect(x - 5, y - 11, 10, 10, C.s3); rect(x - 5, y - 11, 10, 2, C.s4); rect(x - d * 2 - 1, y - 8, 3, 3, C.r4); px(x - d * 2, y - 7, C.gold); lights.push({ x, y: y - 6, r: 18 });
      rect(d < 0 ? x - 11 : x + 5, y - 10, 6, 5, C.ink); rect(d < 0 ? x - 10 : x + 6, y - 9, 4, 3, C.s3);
      if (e.stun > 0) { for (let k = 0; k < 3; k++) px(Math.round(x + Math.cos(this.t * .15 + k * 2.1) * 6), y - 15 + Math.round(Math.sin(this.t * .15 + k * 2.1) * 2), C.b5); }
      if (e.warn > 0) { const bl = (this.t >> 1) % 2; circS(mx, my + (e.hi ? 4 : 0), 2 + Math.round(e.warn * 3), bl ? C.gold : C.r4); lights.push({ x: mx, y: my, r: 20 }); if (e.mode === 'lob' && e.ly) { }
      }
      if (e.mode === 'lob' && this.bul.some(b => b.lob) === false && e.warn > 0) { const lx = Math.round(this.p.x + 4 - cx), ly = Math.round(this.p.y + 16 - cy); if ((this.t >> 2) % 2) { px(lx - 2, ly - 2, C.r4); px(lx + 2, ly - 2, C.r4); px(lx, ly, C.r4); px(lx - 2, ly + 2, C.r4); px(lx + 2, ly + 2, C.r4); } }
    } else if (e.type === 'warp') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy) - 13, a = this.t * .09;
      for (let k = 0; k < 14; k++) { const r = 4 + (k % 7), an = a * (k % 2 ? 1 : -1) + k * .9; px(Math.round(x + Math.cos(an) * r * .75), Math.round(y + Math.sin(an) * r * 1.35), k % 3 === 0 ? C.w : k % 3 === 1 ? C.v2 : C.b5); }
      dither(x - 9, y - 15, 18, 30, 255, e.ret ? C.gold : C.v1, 3, 0, this.t >> 3); lights.push({ x, y, r: 26 });
      if (e.near) text('UP', x - 5, y - 24 + Math.round(Math.sin(this.t * .15) * 2), C.gold);
    } else if (e.type === 'switch') {
      if (e.x < cx - 40 || e.x > cx + 360) continue;
      const x = Math.round(e.x - cx), y = Math.round(e.y - cy), on = e.on > 0;
      rect(x - 8, y - 3, 16, 3, C.ink); rect(x - 7, y - (on ? 3 : 5), 14, on ? 2 : 3, on ? C.g4 : C.r4); rect(x - 7, y - (on ? 3 : 5), 14, 1, on ? C.w : C.gold);
      if (!on) { const bob = Math.round(Math.sin(this.t * .12) * 2); text('!', x - 2, y - 16 + bob, C.gold); }
    } else if (e.type === 'door') {
      if (e.col * TS < cx - 40 || e.col * TS > cx + 360) continue;
      const x = Math.round(e.col * TS - cx), y0 = Math.round(e.r0 * TS - cy), full = (e.r1 - e.r0 + 1) * TS, vis = Math.round(full * (1 - e.open));
      rect(x - 1, y0 - 4, 18, 4, C.ink); rect(x, y0 - 3, 16, 2, C.s3);
      if (vis > 0) { rect(x + 1, y0, 14, vis, C.ink); for (let i = 0; i < 4; i++) rect(x + 2 + i * 4, y0, 2, vis, C.s4); for (let j = 0; j < vis; j += 8) rect(x + 2, y0 + j, 12, 1, C.s1); const sy = y0 + vis - 6; for (let i = 0; i < 14; i += 4) { rect(x + 1 + i, sy, 2, 6, C.r4); rect(x + 3 + i, sy, 2, 6, C.gold); } }
      if (!e.closed && e.timer > 0) { const tm = e.time || 480; const w = Math.max(0, Math.min(14, Math.round(14 * e.timer / tm))); rect(x, y0 - 9, 16, 4, C.ink); rect(x + 1, y0 - 8, w, 2, e.timer < 100 && (this.t >> 2) % 2 ? C.r4 : C.gold); }
    } else if (e.type === 'fplat') {
      if (e.st === 'gone' || e.x < cx - 60 || e.x > cx + 380) continue;
      const x = Math.round(e.x - cx + (e.st === 'shake' ? ((this.t >> 1) % 2 ? 1 : -1) : 0)), y = Math.round(e.y - cy);
      rect(x, y, e.w, 7, C.ink); rect(x + 1, y + 1, e.w - 2, 5, C.e3); rect(x + 1, y + 1, e.w - 2, 2, C.e4); for (let i = 4; i < e.w - 3; i += 7) px(x + i, y + 4, C.r3);
      if (e.st === 'shake') for (let i = 3; i < e.w - 2; i += 5) px(x + i, y + 7, C.s4);
    } else if (e.type === 'chase' && e.st === 'run') {
      const sx = Math.round(e.wx - cx);
      if (sx > -30) { rect(0, 0, Math.max(0, sx - 6), H, C.r1); for (let y = 0; y < H; y += 3) { const w = 7 + Math.round(Math.sin(this.t * .25 + y * .45) * 3 + Math.sin(this.t * .13 + y * .9) * 2); rect(sx - w, y, w + 8, 3, C.r2); rect(sx - w + 3, y, w + 3, 3, C.r3); if ((y + (this.t >> 1)) % 9 < 3) rect(sx + 2, y, 5, 3, C.r4); if ((y + this.t) % 11 < 2) rect(sx + 6, y, 3, 3, C.gold); } lights.push({ x: sx, y: 90, r: 120 }); }
    }
  }
  for (const b of this.bul) {
    const x = Math.round(b.x - cx), y = Math.round(b.y - cy);
    if (b.roll) { const a = this.t * .12; circS(x, y, 8, C.ink); circS(x, y, 7, C.s3); circS(x, y, 5, C.s2); for (let k = 0; k < 4; k++) px(Math.round(x + Math.cos(a + k * 1.57) * 4), Math.round(y + Math.sin(a + k * 1.57) * 4), C.s4); px(x - 3, y - 3, C.w); continue; }
    rect(x - 3, y - 1, 7, 3, C.ink); rect(x - 1, y - 3, 3, 7, C.ink); rect(x - 2, y, 5, 1, C.r4); rect(x, y - 2, 1, 5, C.r4); px(x, y, C.gold); lights.push({ x, y, r: 14 });
    if (b.lob) { const gy = b.gy; }
  }
};
// foreground washes for zones (drawn over everything except the HUD)
Play.prototype.drawZones = function (cx, cy, t) {
  for (const e of this.zones) {
    if (e.x > cx + 330 || e.x + e.w < cx - 10) continue;
    const x0 = Math.round(e.x - cx), y0 = Math.round(e.y - cy), w = e.w, h = e.h, gy = Math.round(e.gy - cy);
    const post = (px0, col) => { rect(px0, gy - 26, 2, 26, C.ink); rect(px0 + 2, gy - 26, 7, 5, C.ink); rect(px0 + 2, gy - 25, 6, 3, col); };
    if (e.kind === 'water') {
      dither(Math.max(0, x0), y0, Math.min(w, 330 - x0 + 10), h, 255, C.b3, 5, 0, t >> 3);
      for (let i = Math.max(0, x0); i < Math.min(320, x0 + w); i += 2) { const wy = y0 + Math.round(Math.sin((i + t * 1.5) * .22) * 1.2); px(i, wy, C.b5); if (i % 4 === 0) px(i, wy + 1, C.b4); }
      for (let k = 0; k < Math.floor(w / 30); k++) { const bx = x0 + 10 + k * 30 + (k * 17 % 13), by = y0 + h - ((t * .6 + k * 23) % h); if (bx > 0 && bx < 320) { px(Math.round(bx), Math.round(by), C.b5); } }
      if (e.cur) for (let k = 0; k < 6; k++) { const sx = x0 + ((k * 61 + t * 1.3 * Math.sign(e.cur)) % w + w) % w, sy = y0 + 10 + (k * 23) % (h - 14); if (sx > 0 && sx < 316) { hline(Math.round(sx), Math.round(sy), 7, C.b5); } }
      post(x0 - 2, C.b4); post(x0 + w - 4, C.b4);
    } else if (e.kind === 'lowg') {
      dither(Math.max(0, x0), 0, Math.min(w, 330 - x0 + 10), H, 255, C.v1, 2, 0, 0);
      for (let k = 0; k < Math.floor(w / 22); k++) { const sx = x0 + 6 + k * 22 + (k * 7 % 9), sy = 20 + ((k * 53 + (t >> 1)) % 130), tw = (t + k * 9) % 40 < 6; if (sx > 0 && sx < 318) { px(Math.round(sx), Math.round(sy), tw ? C.w : C.v2); if (tw) { px(Math.round(sx) - 1, Math.round(sy), C.v2); px(Math.round(sx) + 1, Math.round(sy), C.v2); } } }
      post(x0 - 2, C.v2); post(x0 + w - 4, C.v2);
    } else if (e.kind === 'rev') {
      dither(Math.max(0, x0), 0, Math.min(w, 330 - x0 + 10), H, 255, C.r2, 2, 0, 0);
      for (let i = 0; i < w; i += 20) { const ax = x0 + i + 6 - Math.round((t >> 2) % 6); if (ax > 0 && ax < 310) { px(ax, gy - 9, C.gold); px(ax + 1, gy - 10, C.gold); px(ax + 1, gy - 8, C.gold); px(ax + 2, gy - 11, C.gold); px(ax + 2, gy - 7, C.gold); px(ax + 6, gy - 9, C.gold); px(ax + 7, gy - 10, C.gold); px(ax + 7, gy - 8, C.gold); px(ax + 8, gy - 11, C.gold); px(ax + 8, gy - 7, C.gold); } }
      post(x0 - 2, C.r4); post(x0 + w - 4, C.r4);
    }
  }
};

Play.prototype.respawnHaz = function () {
  const p = this.p; this.bul.length = 0; this.noBack = false; this.zone = null; this.rev = false; p.air = 480;
  for (const e of this.E) if (e.type === 'chase') {
    if (p.x < e.x0 - 4) e.st = 'idle';
    else if (p.x < e.x1 - 40 && e.st !== 'done') { this.cam.x = Math.max(0, p.x - 140); e.st = 'run'; e.wx = p.x - 128; this.noBack = true; }
  }
  for (const d of this.doors) { d.closed = true; d.timer = 0; }
};

const TIPS = { plant: 'PLANTS POP UP ON A BEAT. WAIT FOR THEM TO SINK.', spike: 'SPIKES: JUMP OVER THEM. A SHORT HOP IS ENOUGH.', fall: 'MISSED THE JUMP? JUMP EARLIER, OR HOLD RUN.', lava: 'LAVA IS DEADLY. LAND ON PLATFORMS.', fire: 'THE FLAMES CATCH YOU IF YOU STOP. KEEP RUNNING.', saw: 'SAWS: JUMP OVER WHEN IT TURNS AWAY.', crusher: 'WAIT UNTIL THE CRUSHER RISES, THEN GO.', geyser: 'GEYSERS FLASH BEFORE THEY ERUPT.', pend: 'WAIT FOR THE BLADE TO SWING AWAY.', rotbar: 'CROSS WHILE THE BAR IS UP HIGH.', bolt: 'JUMP THE BOLT, OR BLOCK IT WITH A FLARE.', boulder: 'JUMP OVER THE BOULDER.', enemy: 'STOMP FROM ABOVE, OR USE THE FLARE (X).', spiny: 'SPINY ENEMIES HURT TO STOMP. USE THE FLARE.', icicle: 'ICICLES SHAKE BEFORE THEY FALL.', air: 'YOU RAN OUT OF AIR. SWIM UP TO BREATHE.', urchin: 'URCHINS BOB UP AND DOWN. SWIM OVER THEM.', cspike: 'KEEP JUMPS SHORT UNDER CEILING SPIKES.', wspike: 'JUMP EARLY AT SPIKED WALLS.', boss: 'WATCH FOR THE WARNING MARKS ON THE GROUND.' };
