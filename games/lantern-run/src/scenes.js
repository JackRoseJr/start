// Title, realm map, world maps, credits.
function menuNav(sc, n) { if (inp.upP) { sc.sel = (sc.sel + n - 1) % n; sfx('menu'); } if (inp.downP) { sc.sel = (sc.sel + 1) % n; sfx('menu'); } }
function drawHowTo() {
  rect(0, 0, W, H, 255); dither(0, 0, W, H, 255, C.ink, 12); box(14, 10, 292, 160, 1); textC('HOW TO PLAY', 160, 16, C.gold);
  const L = [['MOVE', 'ARROWS OR A/D.  STICK OR D-PAD.'], ['JUMP', keyName(BINDS.jump) + ' OR SPACE.  A OR Y.  HOLD FOR HIGHER.'], ['FLARE', keyName(BINDS.flare) + ' OR J.  B OR X.  LIGHTS LAMPS, STUNS FOES.'], ['RUN', keyName(BINDS.run) + ' OR C.  BUMPERS.  FASTER, FARTHER.'], ['PAUSE', 'ESC OR P.  START.  CONTROLS ARE IN THE MENU.'], ['TOUCH', 'ON-SCREEN BUTTONS: RUN, FLARE, JUMP.']];
  L.forEach((r, i) => { text(r[0], 24, 28 + i * 11, C.gold); text(r[1], 66, 28 + i * 11, C.w); });
  text('TIPS', 24, 98, C.gold);
  ['STOMP ENEMIES FROM ABOVE. CHAIN STOMPS FOR COMBOS.', 'LIGHT LAMPS FOR CHECKPOINTS. FLARE WHEN SAFE.', 'EVERY TRAP FLASHES, SHAKES OR SIGNS BEFORE IT HITS.', 'ASSIST MODE IN OPTIONS GIVES MORE HEARTS AND GRACE.'].forEach((t, i) => text(t, 24, 109 + i * 10, C.s4));
  if ((Game.scene && Game.scene.t >> 5) % 2 === 0) textC('PRESS ENTER', 160, 156, C.b5);
}
function levelOpen(lid) { const L = LEVELS[lid]; if (L.i === 0) return worldOpen(L.w); return !!SAVE.cleared[lid - 1]; }
function worldOpen(w) { return w === 0 || !!SAVE.cleared[w * 4 - 1]; }
function beaconsLit() { let n = 0; for (let w = 0; w < 5; w++) if (SAVE.cleared[w * 4 + 3]) n++; return n; }
function worldDone(w) { let n = 0; for (let i = 0; i < 4; i++) if (SAVE.cleared[w * 4 + i]) n++; return n; }

class Title {
  constructor(toMenu) { this.t = 0; this.sel = 0; this.mode = 'press'; this.confirm = false; setMusic('title', 4); if (toMenu) { this.mode = 'menu'; this.sel = Math.max(0, this.items().indexOf('RECORDS')); } }
  theater() { const a = [['OPENING', () => openingShots()]]; for (let w = 0; w < 5; w++) { if (SAVE.seen['i' + w]) a.push(['WORLD ' + (w + 1) + ' INTRO', () => introShots(w)]); if (SAVE.cleared[w * 4 + 3]) a.push([w < 4 ? 'WORLD ' + (w + 1) + ' FINALE' : 'THE ENDING', () => w < 4 ? outroShots(w) : endingShots()]); } if (SAVE.seen.bonus) a.push(['BONUS', () => bonusShots()]); return a; }
  items() { if (this.mode === 'styles') return STYLES.map(z => z[0]); if (this.mode === 'stest') return Object.keys(TRACKS).map(k => k.toUpperCase()).concat(['BACK']); if (this.mode === 'theater') return this.theater().map(a => a[0]).concat(['BACK']); if (this.mode === 'ctrl') return ['JUMP: ' + (this.wait === 'jump' ? '...' : keyName(BINDS.jump)), 'FLARE: ' + (this.wait === 'flare' ? '...' : keyName(BINDS.flare)), 'RUN: ' + (this.wait === 'run' ? '...' : keyName(BINDS.run)), 'RESET KEYS', 'HOW TO PLAY', 'BACK']; if (this.mode === 'opts') return ['SOUND: ' + (AU.on ? 'ON' : 'OFF'), 'SCREEN SHAKE: ' + (OPT.shake ? 'ON' : 'OFF'), 'ASSIST MODE: ' + (OPT.assist ? 'ON' : 'OFF'), 'LEVEL TIMER: ' + (OPT.timer ? 'ON' : 'OFF'), 'CONTROLS', 'HARD MODE: ' + (!SAVE.cleared[19] ? 'LOCKED' : OPT.hard ? 'ON' : 'OFF'), 'BACK']; const a = [SAVE.started ? 'CONTINUE' : 'NEW GAME']; a.push('STYLE'); if (SAVE.started) { a.push('THEATER'); a.push('SOUND TEST'); a.push('NEW GAME'); a.push(totalEmbers() >= 60 ? 'BONUS STAGE' : 'BONUS ' + totalEmbers() + '/60'); a.push('RECORDS'); } a.push('OPTIONS'); return a; }
  update() {
    this.t++; stepParts(); if (this.noteT > 0) this.noteT--;
    if (this.mode === 'press') { if (inp.okP || inp.jumpP) { audioInit(); setMusic('title', 4); this.mode = 'menu'; sfx('ok'); } return; }
    if (this.confirm) { if (inp.okP) { resetSave(); this.confirm = false; sfx('ok'); Game.newGame(); } if (inp.backP) { this.confirm = false; sfx('no'); } return; }
    if (this.mode === 'howto') { if (inp.okP || inp.backP || inp.jumpP) { this.mode = 'ctrl'; sfx('no'); } return; }
    if (this.wait) return;
    const it = this.items(); menuNav(this, it.length);
    if (this.mode === 'styles') {
      const n = STYLES.length; if (inp.backP) { OPT.style = this.styleWas; applyStyle(OPT.style); this.mode = 'menu'; this.sel = 0; sfx('no'); return; }
      if (inp.leftP) this.sel = (this.sel + n - 8) % n; if (inp.rightP) this.sel = (this.sel + 8) % n;
      if (this.sel !== sty.idx) { applyStyle(this.sel); }
      if (inp.okP) { OPT.style = this.sel; saveOpt(); this.mode = 'menu'; this.sel = 0; this.note = 'STYLE: ' + STYLES[OPT.style][0]; this.noteT = 240; sfx('ok'); }
      return;
    }
    if (this.mode === 'stest') {
      const ks = Object.keys(TRACKS); if (inp.backP) { this.mode = 'menu'; this.sel = 0; setMusic('title', 4); sfx('no'); return; }
      if (inp.okP) { if (this.sel >= ks.length) { this.mode = 'menu'; this.sel = 0; setMusic('title', 4); sfx('no'); } else { setMusic(ks[this.sel], 4); this.note = 'NOW PLAYING: ' + ks[this.sel].toUpperCase(); this.noteT = 400; } }
      return;
    }
    if (this.mode === 'theater') {
      const th = this.theater(); if (inp.backP) { this.mode = 'menu'; this.sel = 0; sfx('no'); return; }
      if (inp.okP) { sfx('ok'); if (this.sel >= th.length) { this.mode = 'menu'; this.sel = 0; } else { const sh = th[this.sel][1]; Game.go(() => new Cutscene(sh(), () => Game.go(() => { const t = new Title(true); t.mode = 'theater'; t.sel = 0; return t; }))); } }
      return;
    }
    if (this.mode === 'ctrl') {
      if (inp.backP) { this.mode = 'opts'; this.sel = 4; sfx('no'); return; }
      if (inp.okP) {
        sfx('ok');
        if (this.sel <= 2) { const act = ['jump', 'flare', 'run'][this.sel]; this.wait = act; this.note = ''; REBIND = code => { this.wait = null; if (code === 'Escape') { this.note = 'CANCELLED'; return; } this.note = setBind(act, code) ? 'SET TO ' + keyName(code) : 'KEY NOT ALLOWED OR IN USE'; sfx(this.note.startsWith('SET') ? 'ok' : 'no'); }; }
        else if (this.sel === 3) { resetBinds(); this.note = 'DEFAULT KEYS RESTORED'; }
        else if (this.sel === 4) this.mode = 'howto';
        else { this.mode = 'opts'; this.sel = 4; }
      }
      return;
    }
    if (this.mode === 'opts') {
      if (inp.backP) { this.mode = 'menu'; this.sel = this.items().length - 1; sfx('no'); return; }
      if (inp.okP) { sfx('ok'); if (this.sel === 0) setSound(!AU.on); else if (this.sel === 1) { OPT.shake = OPT.shake ? 0 : 1; saveOpt(); } else if (this.sel === 2) { OPT.assist = OPT.assist ? 0 : 1; saveOpt(); } else if (this.sel === 3) { OPT.timer = OPT.timer ? 0 : 1; saveOpt(); } else if (this.sel === 4) { this.mode = 'ctrl'; this.sel = 0; this.note = ''; } else if (this.sel === 5) { if (SAVE.cleared[19]) { OPT.hard = OPT.hard ? 0 : 1; OPT.assist = OPT.hard ? 0 : OPT.assist; saveOpt(); } else sfx('no'); } else { this.mode = 'menu'; this.sel = this.items().length - 1; } }
      return;
    }
    if (inp.okP) { const s = it[this.sel]; sfx('ok'); if (s === 'CONTINUE') Game.cont(); else if (s === 'NEW GAME') { if (SAVE.started) this.confirm = true; else Game.newGame(); } else if (s === 'BONUS STAGE') Game.go(() => new Play(20)); else if (s === 'RECORDS') Game.go(() => new Records()); else if (s === 'STYLE') { this.mode = 'styles'; this.styleWas = OPT.style; this.sel = OPT.style; } else if (s === 'THEATER') { this.mode = 'theater'; this.sel = 0; } else if (s === 'SOUND TEST') { this.mode = 'stest'; this.sel = 0; } else if (s.startsWith('BONUS')) sfx('no'); else { this.mode = 'opts'; this.sel = 0; } }
  }
  draw() {
    const t = this.t; GYL = 142; drawVillage(320 + Math.sin(t * .006) * 20, { mode: 'night', tower: 0, lamps: [0, 1, 0, 0], posts: [190, 330, 480, 620], t, winLit: i => (i * 7 + (t >> 6)) % 5 === 0, smoke: true });
    hero(120 - Math.sin(t * .006) * 20, 1, 'idle', t); drawMote(104 - Math.sin(t * .006) * 20, 98 + Math.sin(t * .08) * 4, t);
    for (let i = 0; i < 10; i++) { const x = (hash(i, 9) * 340 + t * .12 * (i % 3 + 1) * .5) % 340 - 10, y = 70 + hash(i, 4) * 60 + Math.sin(t * .03 + i) * 6; if ((t + i * 11 >> 4) % 3) { px(x, y, C.gold); px(x + 1, y, C.r4); } }
    dither(0, 14, W, 56, 255, C.ink, 5);
    const fl = (t >> 3) % 9 === 0 ? C.w : C.gold; textBig('LANTERN', 160 - Math.floor(textBigW('LANTERN', 3) / 2), 18, 3, fl); textBig('RUN', 160 - Math.floor(textBigW('RUN', 3) / 2), 42, 3, C.gold);
    textC('A TALE OF SMALL LIGHTS', 160, 66, C.b5);
    if (this.mode === 'press') { if ((t >> 5) % 2 === 0) textC('PRESS ENTER OR TAP', 160, 112, C.w); textC('PRODUCED BY JACK ORVILLE ROSE JR', 160, 78, C.s4); }
    else if (this.confirm) { box(80, 90, 160, 40); textC('ERASE YOUR SAVE?', 160, 98, C.gold); textC('ENTER = YES   X = NO', 160, 112, C.w); }
    else if (this.mode === 'howto') drawHowTo();
    else if (this.mode === 'styles') { const it = this.items(), vis = 9, st = Math.max(0, Math.min(it.length - vis, this.sel - 4)), sl = it.slice(st, st + vis); box(34, 24, 252, 14 + vis * 11); sl.forEach((q, i) => { const on = st + i === this.sel; text((on ? '> ' : '  ') + q, 44, 31 + i * 11, on ? C.w : C.s4); }); if (st > 0) textC('^', 270, 27, C.gold); if (st + vis < it.length) textC('v', 270, 24 + 14 + vis * 11 - 12, C.gold); textC((this.sel + 1) + '/' + it.length + '  ' + STYLES[this.sel][1], 160, 142, C.b5); textC('LEFT RIGHT JUMP 8  ENTER KEEP  ESC CANCEL', 160, 153, C.s4); }
    else if (this.mode === 'theater' || this.mode === 'stest') { const it = this.items(), vis = 8, st = Math.max(0, Math.min(it.length - vis, this.sel - 3)), sl = it.slice(st, st + vis); box(50, 30, 220, 14 + sl.length * 12); sl.forEach((q, i) => text((st + i === this.sel ? '> ' : '  ') + q, 66, 38 + i * 12, st + i === this.sel ? C.w : C.s4)); if (st > 0) textC('^', 160, 31, C.gold); if (st + vis < it.length) textC('v', 160, 36 + vis * 12 + 8, C.gold); if (this.mode === 'theater') textC('REPLAY ANY SCENE YOU HAVE SEEN', 160, 152, C.b5); else if (!(this.noteT > 0)) textC('ENTER PLAYS A TRACK', 160, 152, C.b5); }
    else { const it = this.items(), bw = (this.mode === 'opts' || this.mode === 'ctrl') ? 150 : 100; const by = this.mode === 'opts' ? 76 : this.mode === 'ctrl' ? 62 : 78; const vis = Math.min(it.length, this.mode === 'menu' ? 6 : 8), st = Math.max(0, Math.min(it.length - vis, this.sel - 2)); box(160 - bw / 2, by, bw, 14 + vis * 12); it.slice(st, st + vis).forEach((s, j) => { const i = st + j; text((i === this.sel ? '> ' : '  ') + s, 160 - bw / 2 + 10, by + 8 + j * 12, i === this.sel ? C.w : C.s4); }); if (st > 0) textC('^', 160, by + 1, C.gold); if (st + vis < it.length) textC('v', 160, by + 14 + vis * 12 - 8, C.gold); if (this.mode === 'opts' && this.sel === 5) textC(SAVE.cleared[19] ? '2 HEARTS, FASTER FOES, SHORTER GRACE' : 'FINISH THE GAME TO UNLOCK', 160, 164, C.b5); if (this.mode === 'opts' && this.sel === 2) textC('MORE HEARTS, LONGER GRACE, FASTER FLARE', 160, 154, C.b5); if (this.mode === 'opts' && this.sel === 3) textC('SHOWS YOUR TIME WHILE YOU PLAY', 160, 154, C.b5); }
    if (this.noteT > 0 && this.mode !== 'ctrl') textC(this.note, 160, 152, C.gold);
    if (this.mode === 'press' || this.mode === 'menu') text('V' + VERSION, 292, 172, C.s4);
    if (this.mode === 'ctrl') textC(this.wait ? 'PRESS A KEY (ESC CANCELS)' : (this.note || 'ENTER TO CHANGE A KEY'), 160, 152, this.wait ? C.gold : C.b5);
    if (!document.getElementById('touch').dataset.on && this.mode !== 'howto') textC('ARROWS MOVE  ' + keyName(BINDS.jump) + ' JUMP  ' + keyName(BINDS.flare) + ' FLARE  ' + keyName(BINDS.run) + ' RUN', 160, 168, C.s4);
    drawParts(0, 0); setPalette(2 + ((t >> 6) % 2 === 0 ? 0 : 0), 0, 0);
  }
}

class RealmMap {
  constructor(sel) { this.t = 0; this.sel = sel !== undefined ? sel : Math.max(0, Math.min(4, beaconsLit() > 4 ? 4 : beaconsLit())); this.pos = REALM.nodes[this.sel].slice(); this.bg = paintRealmMap(); setMusic('realm', 4); this.moving = false; this.msg = 0; }
  update() {
    this.t++; stepParts(); const tg = REALM.nodes[this.sel], dx = tg[0] - this.pos[0], dy = tg[1] - this.pos[1], d = Math.hypot(dx, dy); this.moving = d > 1.5;
    if (this.moving) { this.pos[0] += dx / d * 1.8; this.pos[1] += dy / d * 1.8; }
    if (inp.leftP && this.sel > 0) { this.sel--; sfx('menu'); } if (inp.rightP && this.sel < 4) { this.sel++; sfx('menu'); }
    if (inp.okP && !this.moving) { if (worldOpen(this.sel)) { sfx('ok'); const w = this.sel; Game.enterWorld(w); } else { sfx('no'); this.msg = 60; } }
    if (inp.backP) { sfx('no'); Game.go(() => new Title()); }
    if (this.msg > 0) this.msg--;
  }
  draw() {
    const t = this.t; blit(this.bg, 0, 0);
    for (let i = 0; i < 30; i++) { const x = (hash(i, 5) * 320 + Math.sin(t * .02 + i) * 3), y = hash(i, 6) * 180; if ((t + i * 5 >> 3) % 4 === 0) { px(x, y, C.b4); px(x + 1, y, C.b4); } }
    const N = REALM.nodes; for (let i = 0; i < 4; i++) { const [x0, y0] = N[i], [x1, y1] = N[i + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6); for (let s = 1; s < n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); rect(x - 1, y - 1, 3, 3, C.ink); rect(x, y, 1, 1, worldOpen(i + 1) ? C.gold : C.s3); } }
    // great lantern tower on the north-east isle
    const tw = [286, 52]; circ(tw[0], tw[1] + 12, 16, C.ink); circ(tw[0], tw[1] + 12, 14, C.s3); drawBeacon(tw[0], tw[1] + 12, 4, beaconsLit() >= 5, t, 1); rect(tw[0] - 1, tw[1] + 12, 3, 62, 255);
    for (let w = 0; w < 5; w++) { const [x, y] = N[w], open = worldOpen(w), done = !!SAVE.cleared[w * 4 + 3];
      if (w < 4 || true) { if (done) drawBeacon(x, y + 4, w, true, t, .5); else if (open) { drawBeacon(x, y + 4, w, false, t, .5); } else { rect(x - 6, y - 8, 13, 12, C.ink); rect(x - 5, y - 7, 11, 10, C.s2); rect(x - 3, y - 12, 7, 6, C.ink); rect(x - 2, y - 11, 5, 4, C.s3); rect(x, y - 3, 1, 3, C.ink); } }
      if (w === this.sel && !this.moving) { rect(x - 13, y - 36 + Math.round(Math.sin(t * .15) * 2), 27, 2, 255); }
      text(String(w + 1), x - 2, y + 14, open ? C.w : C.s3);
    }
    drawTiny(this.pos[0], this.pos[1] + 2, t, 1, this.moving); drawMote(this.pos[0] - 9, this.pos[1] - 22 + Math.sin(t * .1) * 3, t);
    const W_ = WORLDS[this.sel]; box(60, 4, 200, 20); textC(worldOpen(this.sel) ? W_.name : '??? LOCKED', 160, 10, worldOpen(this.sel) ? C.gold : C.s3);
    for (let i = 0; i < 5; i++) { const x = 10 + i * 13; rect(x, 150, 9, 12, C.ink); rect(x + 1, 151, 7, 10, SAVE.cleared[i * 4 + 3] ? BEACON_C[i][0] : C.s1); if (SAVE.cleared[i * 4 + 3]) rect(x + 3, 154, 3, 5, C.w); }
    text('BEACONS ' + beaconsLit() + '/5   EMBERS ' + [0,1,2,3,4].reduce((a, w) => a + worldEmbers(w), 0) + '/60' + (bonusHearts() ? '   +' + bonusHearts() + ' HEART' : ''), 10, 166, C.w);
    text('< > CHOOSE   ENTER GO   X BACK', 130, 170, C.s4); if (this.msg > 0) textC('RELIGHT THE PREVIOUS BEACON FIRST', 160, 120, C.r4);
    drawParts(0, 0); setPalette(Math.min(4, 1 + beaconsLit()), 0, 0);
  }
}

const PAR = {};
function parTime(lid) { if (PAR[lid]) return PAR[lid]; const g = genLevel(lid), base = g.cols * 8.65 + (LEVELS[lid].boss ? 1500 : 0); return PAR[lid] = [Math.round(base * 1.2), Math.round(base * 1.6), Math.round(base * 2.4)]; }
function medalFor(lid, time) { if (!time) return 0; const p = parTime(lid); return time <= p[0] ? 3 : time <= p[1] ? 2 : time <= p[2] ? 1 : 0; }
const MEDAL_NAME = ['', 'BRONZE', 'SILVER', 'GOLD'];
function drawMedal(x, y, m) { if (!m) return; const cols = [0, [C.e4, C.e3], [C.s4, C.s3], [C.gold, C.r4]][m]; rect(x + 2, y, 2, 3, C.b3); rect(x + 5, y, 2, 3, C.r3); circ(x + 4, y + 7, 4, C.ink); circ(x + 4, y + 7, 3, cols[0]); px(x + 3, y + 6, C.w); rect(x + 3, y + 8, 3, 1, cols[1]); }
function worldEmbers(w) { let n = 0; for (let i = 0; i < 4; i++) { const c = SAVE.cleared[w * 4 + i]; if (c) n += c.embers.filter(Boolean).length; } return n; }
function fullWorlds() { let n = 0; for (let w = 0; w < 5; w++) if (worldEmbers(w) === 12) n++; return n; }
function baseHearts() { if (OPT.hard && SAVE.cleared[19]) return 2; return Math.min(5, 3 + bonusHearts() + (OPT.assist ? 2 : 0)); }
function trailCol() { if (SAVE.rainbow) return [C.r4, C.gold, C.g4, C.b5, C.v2][(Date.now() >> 7) % 5]; const n = totalEmbers(); return n >= 60 ? C.w : n >= 45 ? C.r4 : n >= 30 ? C.v2 : n >= 15 ? C.b5 : n >= 6 ? C.gold : 0; }
function shardCount() { let n = 0; if (SAVE.shards) for (let w = 0; w < 5; w++) if (SAVE.shards[w]) n++; return n; }
function flareK() { return shardCount() >= 5 ? 1.2 : 1; }
function totalEmbers() { let n = 0; for (let w = 0; w < 5; w++) n += worldEmbers(w); return n; }
function bonusHearts() { const f = fullWorlds(); return f >= 4 ? 2 : f >= 2 ? 1 : 0; }
class WorldMap {
  constructor(w, fromLid) {
    this.w = w; this.W = WORLDS[w]; this.t = 0; this.bg = paintWorldMap(w); this.snow = []; setMusic('realm', 4);
    let first = 0; for (let i = 0; i < 4; i++) if (SAVE.cleared[w * 4 + i]) first = Math.min(3, i + 1);
    this.sel = fromLid !== undefined ? Math.min(3, fromLid % 4) : first; if (fromLid !== undefined && SAVE.cleared[fromLid] && fromLid % 4 < 3) { this.sel = fromLid % 4; this.adv = fromLid % 4 + 1; }
    this.s = this.W.pathIdx[this.sel]; this.moving = false; this.d = 1; this.msg = 0;
  }
  maxOpen() { let m = 0; for (let i = 0; i < 4; i++) if (levelOpen(this.w * 4 + i)) m = i; return m; }
  pos() { const P = this.W.path, i = Math.min(P.length - 2, Math.floor(this.s)), u = this.s - i; return [lerp(P[i][0], P[i + 1][0], u), lerp(P[i][1], P[i + 1][1], u)]; }
  update() {
    this.t++; stepParts(); const tgt = this.W.pathIdx[this.sel];
    if (this.adv !== undefined && this.t > 40) { this.sel = this.adv; this.adv = undefined; sfx('menu'); }
    const P = this.W.path; if (Math.abs(this.s - tgt) > .001) { this.moving = true; const dir = Math.sign(tgt - this.s), i = dir > 0 ? Math.floor(this.s + .0001) : Math.ceil(this.s - .0001) - 1, a = P[Math.max(0, Math.min(P.length - 2, i))], b = P[Math.max(0, Math.min(P.length - 2, i)) + 1], L = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; this.s += dir * Math.min(Math.abs(tgt - this.s), 1.4 / L); this.d = (b[0] - a[0]) * dir >= 0 ? 1 : -1; } else { this.moving = false; this.s = tgt; }
    if (!this.moving) { if (inp.leftP && this.sel > 0) { this.sel--; sfx('menu'); } if (inp.rightP && this.sel < this.maxOpen()) { this.sel++; sfx('menu'); } else if (inp.rightP) { sfx('no'); this.msg = 40; }
      if (inp.okP && this.adv === undefined) { const lid = this.w * 4 + this.sel; if (levelOpen(lid)) { sfx('ok'); Game.go(() => new Play(lid)); } } }
    if (inp.backP) { sfx('no'); Game.go(() => new RealmMap(this.w)); }
    if (this.msg > 0) this.msg--;
    if (this.w === 1 && this.t % 3 === 0) addP(Math.random() * 320, -2, -.3, .7, 260, C.w, 0);
    if (this.w === 2 && this.t % 5 === 0) addP(Math.random() * 320, 182, 0, -.6, 160, Math.random() < .5 ? C.r4 : C.gold, -.003);
    if (this.w === 4 && this.t % 14 === 0) { const n = this.W.nodes[(this.t / 14 | 0) % 4]; addP(n[0] + 10, n[1] - 8, .1, -.4, 60, C.s4, -.004, 2); }
  }
  draw() {
    const t = this.t, w = this.w, W_ = this.W; blit(this.bg, 0, 0);
    if (w === 3) for (let i = 0; i < 4; i++) { const cx = ((i * 110 + t * (.15 + i * .04)) % 420) - 50, cy = 20 + i * 38; for (const [dx, dy, r] of [[0, 0, 7], [9, 2, 8], [19, 3, 6]]) circ(cx + dx, cy + dy, r, C.w); dither(cx - 8, cy + 3, 40, 8, 255, C.b5, 6); }
    // path glow on cleared sections & nodes
    for (let i = 0; i < 4; i++) { const [x, y] = W_.nodes[i], lid = w * 4 + i, done = !!SAVE.cleared[lid], open = levelOpen(lid);
      if (i === 3) { drawBeacon(x, y + 8, w, done, t, .8); }
      else { circ(x, y, 9, C.ink); circ(x, y, 8, done ? C.gold : open ? C.s4 : C.s2); circ(x, y, 5, done ? C.w : open ? C.s3 : C.s1); if (open && !done && (t >> 4) % 2) ring(x, y, 11, C.gold); text(String(i + 1), x - 2, y - 3, done ? C.ink : C.ink, 255); }
      if (!open) { rect(x - 3, y - 14, 7, 5, C.ink); rect(x - 2, y - 13, 5, 3, C.s3); }
    }
    const p = this.pos(); drawTiny(p[0], p[1] + 3, t, this.d, this.moving); drawMote(p[0] - 8 * this.d, p[1] - 22 + Math.sin(t * .1) * 3, t);
    box(8, 4, 304, 20); text('WORLD ' + (w + 1) + ': ' + W_.name, 18, 10, C.gold);
    const lid = w * 4 + this.sel, c = SAVE.cleared[lid]; box(8, 146, 304, 30); text((w + 1) + '-' + (this.sel + 1) + '  ' + LEVELS[lid].name, 18, 152, C.w);
    for (let i = 0; i < 3; i++) { const x = 18 + i * 12; rect(x, 163, 8, 10, C.ink); rect(x + 1, 164, 6, 8, c && c.embers[i] ? C.r3 : C.n2); if (c && c.embers[i]) rect(x + 2, 167, 4, 4, C.gold); }
    text(c ? 'SPARKS ' + c.sparks : (levelOpen(lid) ? 'NEW' : 'LOCKED'), 62, 165, C.b5); if (c) { const md = medalFor(lid, c.time); if (md) { drawMedal(150, 161, md); text(MEDAL_NAME[md], 162, 165, md === 3 ? C.gold : C.s4); } } text('ENTER: PLAY   X: REALM', 192, 165, C.s4);
    if (this.msg > 0) textC('CLEAR THIS LEVEL FIRST', 160, 124, C.r4);
    drawParts(0, 0); setPalette(Math.min(4, 1 + worldDone(w)), 0, 0);
  }
}

function fmtTime(t) { return Math.floor(t / 3600) + ':' + String(Math.floor(t / 60) % 60).padStart(2, '0'); }
class Records {
  constructor() { this.t = 0; setMusic('realm', 3); }
  update() { this.t++; stepParts(); if (inp.backP || inp.okP) { sfx('no'); Game.go(() => new Title(true)); } }
  draw() {
    rect(0, 0, W, H, C.n1); dither(0, 0, W, H, 255, C.v1, 3); box(4, 3, 312, 15); textC('RECORDS', 160, 7, C.gold);
    let medals = 0, golds = 0, time = 0;
    for (let w = 0; w < 5; w++) {
      const y = 22 + w * 25; box(4, y, 312, 23); text(WORLDS[w].name.replace(/^THE /, ''), 10, y + 8, C.w);
      for (let i = 0; i < 4; i++) {
        const lid = w * 4 + i, c = SAVE.cleared[lid], x = 117 + i * 49;
        text((w + 1) + '-' + (i + 1), x, y + 3, C.s4);
        for (let e = 0; e < 3; e++) { rect(x + 20 + e * 5, y + 3, 4, 5, C.ink); rect(x + 21 + e * 5, y + 4, 2, 3, c && c.embers[e] ? C.r4 : C.n2); }
        if (c) { const md = medalFor(lid, c.time); if (md) { medals++; if (md === 3) golds++; } time += c.time || 0; drawMedal(x, y + 9, md); text(fmtTime(c.time), x + 12, y + 14, c.time ? C.w : C.s4); }
        else text('--', x + 12, y + 14, C.n3);
      }
    }
    const bc = SAVE.cleared[20]; box(4, 148, 312, 29); text('EMBERS ' + totalEmbers() + '/60   SHARDS ' + shardCount() + '/5', 10, 153, C.r4); text('MEDALS ' + medals + '/20   GOLD ' + golds, 10, 164, C.w);
    text('TOTAL TIME ' + fmtTime(time), 170, 153, C.b5); text(bc ? 'BONUS CLEARED' : (totalEmbers() >= 60 ? 'BONUS OPEN' : 'BONUS LOCKED'), 170, 164, bc ? C.gold : C.s4);
    drawParts(0, 0); setPalette(4, 0, 0);
  }
}
class Credits {
  constructor() { this.t = 0; setMusic('dawn', 4); this.lines = [['LANTERN RUN', 3], ['', 0], ['A TALE OF SMALL LIGHTS', 1], ['', 0], ['', 0], ['PRODUCED BY', 2], ['JACK ORVILLE ROSE JR', 1], ['', 0], ['STORY AND DESIGN', 2], ['BUILT WITH CLAUDE', 1], ['', 0], ['ART STYLE', 2], ['16-BIT PIXEL RPG', 1], ['FROM THE LEMO-OPUSCAR FILM STYLES', 1], ['99 STYLE PALETTES ADAPTED FROM', 1], ['LEMO-OPUSCAR BY LEMOMO (LEMOLAB)', 1], ['CC BY-NC 4.0   COLOURS CHANGED', 1], ['', 0], ['STAGING METHOD', 2], ['STORYBOARD FIRST, ONE READ AT A TIME', 1], ['AFTER CLAUDEANIMATIONBASE', 1], ['RHYTHM AND PACING RULES', 1], ['AFTER VIDEO-SHOTCRAFT', 1], ['', 0], ['MUSIC AND SOUND', 2], ['SYNTHESISED LIVE, ORIGINAL MELODIES', 1], ['', 0], ['HEROES', 2], ['WICK   MOTE   ELDER EMBER', 1], ['THORNBACK   QUEEN RIME   OLD BASALT', 1], ['HERON GALE   THE HUSH', 1], ['', 0], ['', 0], ['EVERY LAMP YOU LIT', 2], ['MADE THE NEXT ONE EASIER.', 1], ['', 0], ['', 0], ['THE END', 3], ['', 0], ['', 0], ['', 0], ['FAR TO THE NORTH,', 1], ['A NEW LIGHT FLICKERS...', 2], ['', 0], ['WICK WILL RETURN IN', 1], ['THE LONG NIGHT', 3]]; this.len = this.lines.length * 14 + 200; }
  update() { this.t++; stepParts(); if (this.t > this.len + 120 && inp.okP || inp.backP && this.t > 60) Game.go(() => new Title()); }
  draw() {
    const t = this.t; GYL = 142; drawVillage(60, { mode: 'day', tower: 1, lamps: [1, 1, 1, 1], t, winLit: () => true });
    dither(0, 0, W, H, 255, C.ink, 9); const y0 = 180 - t * .55;
    this.lines.forEach(([s, k], i) => { const y = Math.round(y0 + i * 14); if (y < -20 || y > 190) return; if (k === 3) textBig(s, 160 - Math.floor(textBigW(s, 2) / 2), y, 2, C.gold); else textC(s, 160, y, k === 2 ? C.gold : C.w); });
    setPalette(4, 0, 0);
  }
}
