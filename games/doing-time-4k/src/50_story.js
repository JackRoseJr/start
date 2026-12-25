/* ==========================================================================
   DOINGTIME - the jail from LockDown, as its own game
   Produced by Jack Orville Rose Jr

   build.py joins LockDown's engine (../lockdown/src) with this file, which
   replaces the title, results, settings and records with jail-only ones and
   adds the shorter sentences, the Hole and the Breakout as their own modes.
   ========================================================================== */
const DT = { o: null, jailFeats: DT_FEAT_IDS.filter(k => FUN_FEATS[k]) };   // DT_FEAT_IDS comes from build.py
const DT_MODES = [
  { id: 'year', n: 'One Year Inside', d: 'Intake, classification, transfers between five jails, work, classes, visits, the parole board, and the day they let you go.', o: {} },
  { id: 'pod', key: 'd2', n: 'Forty-Eight Hours', d: 'Two days, start to finish. The quickest way to learn the place.', o: { days: 2 } },
  { id: 'pod', key: 'd7', n: 'One Week', d: 'Seven days. Long enough to owe somebody.', o: { days: 7 } },
  { id: 'pod', key: 'd14', n: 'Two Weeks', d: 'Fourteen days. Long enough for the crews to learn your name.', o: { days: 14 } },
  { id: 'pod', key: 'hole', n: 'Straight to the Hole', d: 'Three days, and the first one is in segregation. No commissary, no phone, one hour in the cage.', o: { days: 3, hole: 24 } },
  { id: 'breakout', n: 'The Breakout', d: 'Side-on and in the dark: out of the cell, your things from the evidence locker, and the yard door before dawn.', o: {} }
];
MODE_BY_ID.year.n = 'One Year Inside';
MODES.push({ id: 'breakout', n: 'The Breakout', d: DT_MODES[5].d, kind: 'scene', scene: 'NightSortie', coop: 1, more: true }); MODE_BY_ID.breakout = MODES[MODES.length - 1];
TIPS.splice(0, TIPS.length, 'Count is at 11:00 and 16:00. Be in your cell before the doors roll.', 'Soups are money. Money is not money.', 'Say hello to your cellie first. You sleep six feet apart.',
  'The CO desk on tier 1 has the job board and the classes.', 'Thirty clean days take four days off a year.', 'One ticket can cost you more than a month of good behaviour.', 'From your bunk you can do a day, a week, or wait until something happens.',
  'People outside forget you slowly. A call on Sunday helps.', 'Officers remember. Let the heat cool before you try anything.', 'The parole board sits halfway through the year. Bring certificates.', 'Press T to speed the clock up.', 'Never borrow from Brick.', 'Count how many times you bump into the same man. He is counting.', 'Hold block when he winds up. Dodge and hit back for a counter.', 'Hooch is worth more every week you leave it alone.', 'Contraband in your locker is safer than contraband in your pocket.', 'A clean pass brings the heat down.', 'There are 1,000 pieces of contraband in here. Nobody has them all.');

/* ---------- who goes in ---------- */
const dtAdults = () => Object.keys(SURVIVORS).filter(id => num(SURVIVORS[id].age) >= 18);
function dtWho() { const id = Save.s.podWho; return SURVIVORS[id] && num(SURVIVORS[id].age) >= 18 ? id : 'i05'; }
function dtSetWho(id) {
  Save.s.podWho = id;
  Save.data.group = [id]; Save.write();   // you go in on your own
}
function dtWhoMenu() {
  const m = podMenu('Who is going in?', DT_CAST.map(c => ({ id: c.cid, label: c.short, sub: c.age + ', ' + c.job + '. In for ' + c.crime + '.', right: dtWho() === c.cid ? 'YOU' : '', act: () => { dtSetWho(c.cid); Game.pop(); } })), { w: 500, vis: 10, text: 'One hundred people. You play one and serve with the other ninety-nine.' });
  m.sel = Math.max(0, SURV_ORDER.indexOf(dtWho())); const lay = m.layout; m.layout = function () { const L = lay.call(this); L.x = 60; return L; }; const r0 = m.render;
  m.render = function (ctx) { r0.call(this, ctx); const row = this.rows[this.sel]; if (row && row.id) dtCard(ctx, DT_BY[row.id], 590, 50, this.t); };
  return m;
}
/* a booking card: the face, the charge, what he is like */
function dtCard(ctx, c, x, y, t) {
  const w = 310, h = 440; ctx.fillStyle = 'rgba(14,15,17,0.96)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = Look_E(); ctx.fillRect(x, y, w, 4); ctx.fillStyle = '#3a4149'; ctx.fillRect(x + 16, y + 20, w - 32, 196);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1; for (let i = 1; i < 7; i++) { ctx.beginPath(); ctx.moveTo(x + 16, y + 20 + i * 28); ctx.lineTo(x + w - 16, y + 20 + i * 28); ctx.stroke(); }
  if (!R3.portrait(ctx, c, x + 56, y + 20, 198, 196, { yaw: Save.s.reduce ? 0.3 : Math.sin(t * 0.8) * 0.55 })) { ctx.save(); ctx.translate(x + w / 2, y + 110); ctx.scale(3.4, 3.4); ctx.rotate(Math.PI / 2); PodScene.prototype.drawMe.call({ st: null }, ctx, 0, 0, 0, PodScene.prototype.lookOf(c.cid), 0); ctx.restore(); }
  ctx.fillStyle = '#f1ead8'; ctx.fillRect(x + 76, y + 194, w - 152, 32); txt(ctx, c.short.toUpperCase(), x + w / 2, y + 215, 13, G.ink, 'center', { outline: false });
  txt(ctx, c.full + ', ' + c.age, x + 18, y + 250, 12.5, G.white, 'left', { outline: false }); let Y = y + 270; Y += txtWrap(ctx, c.job.charAt(0).toUpperCase() + c.job.slice(1) + '. In for ' + c.crime + '.', x + 18, Y, w - 36, 10.5, G.bone, { outline: false, normal: true }) + 8; Y += txtWrap(ctx, '"' + c.quote + '"', x + 18, Y, w - 36, 10.5, G.dust, { outline: false, normal: true });
  const bar = (n, v, yy) => { txt(ctx, n, x + 18, yy, 10, G.dust, 'left', { outline: false, normal: true }); for (let i = 0; i < 5; i++) { ctx.fillStyle = i < v ? Look_E() : '#33383f'; ctx.fillRect(x + 92 + i * 24, yy - 9, 20, 10); } }; bar('Strength', c.str, y + h - 50); bar('Speed', c.spd, y + h - 30); txt(ctx, DT_TEMPER[c.temper], x + w - 18, y + h - 30, 10.5, c.temper > 2 ? '#ff9a88' : G.bone, 'right', { outline: false });
}

/* ---------- starting a sentence ---------- */
(function () {
  const P = PodScene.prototype;
  P.pickMe = function () { /* chosen on the title screen */ };
  const fresh = P.fresh;
  P.fresh = function (p) {
    const st = fresh.call(this, p), o = DT.o; if (st.year || !o) return st;
    st.sentence = num(o.days, 2) * 1440; st.dtDays = num(o.days, 2); return st;
  };
  const enter = P.enter;
  P.enter = function (p) {
    enter.call(this, p); const st = this.st; if (p.resume || st.year || !DT.o) return; const days = num(DT.o.days, 2);
    // a longer stay needs shakedowns on every day of it, and a chance of a major lockdown each week
    for (let d = 3; d < days; d++) for (let k = 0; k < 2 + Math.floor(Math.random() * 2); k++) st.searchAt.push(d * 1440 - POD.BOOK + 420 + Math.random() * 840);
    st.searchAt.sort((a, b) => a - b);
    if (DT.o.hole) this.toSeg('adseg', DT.o.hole, 'No dayroom for you yet. Segregation first.');
  };
  const intro = P.intro;
  P.intro = function () {
    intro.call(this); const st = this.st; if (st.year || !DT.o) return; const c = this.myCell(), n = num(DT.o.days, 2), F = st.fac || FAC.county;
    Game.note((n === 2 ? 'Forty-eight hours.' : n === 7 ? 'One week.' : n === 14 ? 'Two weeks.' : n + ' days.') + ' ' + F.n.charAt(0).toUpperCase() + F.n.slice(1) + ', cell ' + c.no + '. You came in with nothing.', 8);
  };
  // nothing to skip to: there is no other game outside this one
  const pm = P.pauseMenu;
  P.pauseMenu = function () {
    pm.call(this); const st = this.st, m = Game.ov[Game.ov.length - 1]; if (!m || !Array.isArray(m.rows)) return;
    for (let i = m.rows.length - 1; i >= 0; i--) { const r = m.rows[i]; if (r.label === 'Skip jail') m.rows.splice(i, 1); else if (r.label === 'Switch player') m.rows.splice(i, 1); else if (r.label === 'Save and quit') r.sub = 'Continue from the title screen.'; else if (r.label === 'Quit to the title') r.sub = 'Short sentences are not saved. Only the year is.'; }
    m.rows.splice(Math.max(1, m.rows.length - 1), 0, { label: 'Settings', act: () => { Game.push(settingsOverlay()); } });
    void st;
  };
  const start = Flow.start;
  Flow.start = function (mode, o) {
    o = o || {}; DT.o = null; Save.s.podStart = false; Save.s.jailOff = false; dtSetWho(dtWho());
    if (mode === 'breakout') {
      this.last = { mode, o }; this.chain = null; Game.players.length = 1; Game.padOwner = {}; Save.data.stats.runs++;
      const run = Game.run = Run.create('breakout', { ceasefire: null, count: 4 }), me = run.surv.find(s => s.id === dtWho()) || run.surv[0];
      Game.ov.length = 0;
      lockupBreakout(run, [me.id], { can: 1, battery: 1 }, (esc, res) => { const got = res && res.loot ? lootValue(res.loot) : 0; Flow.modeResult('breakout', { win: esc, score: esc ? 600 + Math.round(got * 10) : 100, lines: esc ? ['Over the yard wall before dawn.', 'What you carried out: ' + got + ' worth.'] : ['They had you back in the cell by breakfast.'] }); });
      return;
    }
    if (mode === 'pod') { if (!o.days) o.days = 2; DT.o = o; this.last = { mode, o }; Game.ov.length = 0; start.call(this, 'pod', o); this.last = { mode, o }; return; }
    return start.call(this, mode, o);
  };
  Flow.again = function () { const l = this.last || { mode: 'year', o: {} }; this.start(l.mode, Object.assign({}, l.o, { cont: false, fresh: l.mode === 'year' })); };
})();

/* ---------- pictures: a tier seen through the bars ---------- */
function dtBackdrop(ctx, t, fid, dim) {
  ctx.fillStyle = '#0b0c0e'; ctx.fillRect(0, 0, W, H);
  if (R3.on() && dtWorld(ctx, t, fid)) { ctx.fillStyle = 'rgba(6,8,12,' + (dim == null ? 0.5 : dim) + ')'; ctx.fillRect(0, 0, W, H); return; }
  try {
    PodMap.build(); const L = Art.layer(1, FAC[fid] || FAC.county, -1), Z = 0.95, k = Save.s.reduce ? 0.3 : 0.5 + 0.5 * Math.sin(t * 0.05);
    ctx.drawImage(L, -k * Math.max(0, POD.MW * Z - W), -(POD.MH * Z - H) * 0.55, POD.MW * Z, POD.MH * Z);
  } catch (e) { /* plain dark is fine */ }
  ctx.fillStyle = 'rgba(6,8,12,' + (dim == null ? 0.5 : dim) + ')'; ctx.fillRect(0, 0, W, H);
  // a searchlight crossing the dayroom
  const a = Save.s.reduce ? 0.4 : (t * 0.06) % 1.4 - 0.2, x = a * W, g = ctx.createRadialGradient(x, H * 0.55, 10, x, H * 0.55, 230);
  g.addColorStop(0, 'rgba(255,236,196,0.20)'); g.addColorStop(1, 'rgba(255,236,196,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
/* the dayroom behind the menus, full of the people who live in it */
let dtCrowd = null;
function dtWorld(ctx, t, fid) {
  PodMap.build(); if (!dtCrowd) { dtCrowd = []; const T = PodMap.tiers[1], cs = DT_CAST.slice(); for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cs[i], cs[j]] = [cs[j], cs[i]]; } for (const o of T.objs) if (o.type === 'table') for (const [x, y] of o.seats) if (Math.random() < 0.75) dtCrowd.push(Object.assign(dtDress({}, cs.pop()), { id: dtCrowd.length, t: 1, x, y, ang: Math.atan2(o.y - y, o.x - x), act: 'sit' })); for (let i = 0; i < 16; i++) dtCrowd.push(Object.assign(dtDress({}, cs.pop()), { id: dtCrowd.length, t: 1, x: 100 + Math.random() * 1200, y: i % 2 ? 176 + Math.random() * 40 : 560 + Math.random() * 40, v: (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 14), walk: 0, act: 'walk' })); }
  const now = t, dt = clamp(now - num(dtCrowd.at, now), 0, 0.1); dtCrowd.at = now; for (const n of dtCrowd) if (n.v) { n.x += n.v * dt; n.walk += Math.abs(n.v) * dt * 0.13; if (n.x < 80 || n.x > 1320) n.v = -n.v; n.ang = n.v > 0 ? 0 : Math.PI; }
  const Z = 1.5, vw = W / Z, vh = H / Z, k = Save.s.reduce ? 0.3 : 0.5 - 0.5 * Math.cos(t * 0.045); DTV.z = Z; DTV.lift = 24 * Z;
  const kk = Save.s.reduce ? 0.4 : 0.5 - 0.5 * Math.cos(t * 0.05), px = lerp(1010, 640, kk); return R3.draw(ctx, { fp: { t: 1, p: [px, 40 + 20 * kk, 500], l: [px - 170, 74 + 20 * kk, 330], fov: 66, hide: true }, fx: { ex: 1.3 }, quiet: true, t: 1, F: FAC[fid] || FAC.county, mine: -1, people: dtCrowd, cos: [], extra: [], me: null, cx: 60 + k * (POD.MW - vw - 120), cy: 150, Z, night: false, hr: 9, shut: false, doors: PodMap.tiers[1].doors });
}
function dtBars(ctx) {
  for (let x = 24; x < W; x += 76) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 12, 0, 9, H);
    const g = ctx.createLinearGradient(x, 0, x + 13, 0); g.addColorStop(0, '#15171b'); g.addColorStop(0.35, '#59606a'); g.addColorStop(0.55, '#3a3f47'); g.addColorStop(1, '#0d0e11'); ctx.fillStyle = g; ctx.fillRect(x, 0, 13, H);
  }
  for (const y of [18, H - 34]) { ctx.fillStyle = '#23262b'; ctx.fillRect(0, y, W, 14); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, y, W, 2); }
}
function dtLogo(ctx, x, y, size) {
  setFont(ctx, size, { serif: true, fixed: true }); ctx.textAlign = 'left'; const w = ctx.measureText('Doing').width;
  for (const [s, dx, c] of [['Doing', 0, G.bone], ['Time', w + size * 0.04, Look_E()]]) { ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillText(s, x + dx + 3, y + 4); ctx.fillStyle = c; ctx.fillText(s, x + dx, y); }
  const tw = w + size * 0.04 + ctx.measureText('Time').width; setFont(ctx, size * 0.34, { serif: true, fixed: true }); ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillText('4K', x + tw + size * 0.09 + 2, y - size * 0.42 + 3); ctx.fillStyle = G.bone; ctx.fillText('4K', x + tw + size * 0.09, y - size * 0.42);
}
function dtTally(ctx, x, y, n, per) {   // five-bar gates scratched in the wall
  ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const gate = Math.floor(i / 5), k = i % 5, gx = x + (gate % per) * 38, gy = y + Math.floor(gate / per) * 28, j = ((i * 37) % 7 - 3) * 0.5; ctx.strokeStyle = 'rgba(225,222,212,' + (0.55 + (i * 13 % 5) * 0.07) + ')'; ctx.beginPath(); if (k < 4) { ctx.moveTo(gx + k * 7 + j, gy); ctx.lineTo(gx + k * 7 - j, gy + 18); } else { ctx.moveTo(gx - 5, gy + 14); ctx.lineTo(gx + 27, gy + 4); } ctx.stroke(); }
  ctx.lineCap = 'butt';
}

/* ---------- title ---------- */
class DTTitle {
  enter() {
    Snd.setTrack('menu'); Snd.tension = 0; Snd.amb.wind = 0.12; Snd.amb.rain = 0; this.t = 0; this.tip = tipOfTheDay(); Parts.clear(); Floaters.clear(); Game.run = null;
    this.fac = FAC_KEYS[Math.floor(Math.random() * FAC_KEYS.length)]; this.pk = Year.peek(); this.old = null;
    try { this.old = !this.pk && localStorage.getItem('ashen-year-1'); } catch (e) { /* no storage */ }
    const newYear = () => { if (!this.pk) return Flow.start('year', { fresh: true }); Game.push(podMenu('A new sentence?', [{ label: 'Keep the year I have', act: () => Game.pop() }, { label: 'Start over', sub: 'Day ' + this.pk.day + ' of your saved year is thrown away.', act: () => { Game.pop(); Flow.start('year', { fresh: true }); } }], { w: 460 })); };
    this.menu = new Menu({ x: 590, y: 150, w: 330, key: 'dt-title', maxRows: 9, rowH: 34, items: [
      { label: 'Continue your year', hidden: () => !this.pk, sub: () => (this.pk ? 'Day ' + this.pk.day + ', ' + (FAC[this.pk.fac] || FAC.county).n + '.' : ''), act: () => Flow.start('year', { cont: true }) },
      { label: 'One Year Inside', sub: 'The full sentence. Saves every morning.', act: newYear },
      { label: 'Other sentences', sub: 'Two days, a week, two weeks, the Hole, the Breakout.', act: () => Game.push(dtModes()) },
      { label: () => 'Who goes in: ' + (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name), sub: () => SURVIVORS[dtWho()].age + ', ' + SURVIVORS[dtWho()].role + '.', act: () => Game.push(dtWhoMenu()) },
      { label: 'Bring your year from LockDown', hidden: () => !this.old, sub: 'Copies the saved year. LockDown keeps its own.', act: () => { try { localStorage.setItem(YEAR_KEY, this.old); } catch (e) { /* full */ } this.old = null; this.pk = Year.peek(); Snd.sfx('unlock'); Game.toast('Year copied', 'Continue it from here.', 'star'); } },
      { label: 'How it works', sub: 'The day, the rules, getting out early.', act: () => Game.push(dtHelp()) },
      { label: 'Records', sub: 'Best scores and jail feats.', act: () => Game.push(dtRecords()) },
      { label: 'Settings', sub: 'The jail, sound, controls, comfort.', act: () => Game.go('Settings', {}, 'blinds') },
      { label: 'Go Fullscreen', hidden: () => !(Input.touch && fsAvailable() && !document.fullscreenElement), act: goFullscreen }
    ] });
  }
  update(dt) { this.t += dt; this.menu.update(dt); }
  // whoever is going in, standing under the lamp
  who(ctx) {
    const g = ctx.createRadialGradient(430, 350, 8, 430, 350, 150); g.addColorStop(0, 'rgba(255,232,190,0.40)'); g.addColorStop(1, 'rgba(255,232,190,0)'); ctx.fillStyle = g; ctx.fillRect(280, 200, 300, 300);
    if (R3.portrait(ctx, DT_BY[dtWho()], 320, 178, 220, 268, { full: true, yaw: Save.s.reduce ? 0.3 : 0.25 + Math.sin(this.t * 0.7) * 0.4 })) return;
    ctx.save(); ctx.translate(430, 352); ctx.scale(3.6, 3.6); ctx.rotate(Math.PI / 2 + (Save.s.reduce ? 0 : Math.sin(this.t * 0.7) * 0.22)); PodScene.prototype.drawMe.call({ st: { fac: FAC[this.fac] } }, ctx, 0, 0, 0, PodScene.prototype.lookOf(dtWho()), 0); ctx.restore();
  }
  render(ctx) {
    dtBackdrop(ctx, this.t, this.fac, 0.05);
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(5,6,9,0.62)'); g.addColorStop(0.45, 'rgba(5,6,9,0.12)'); g.addColorStop(1, 'rgba(5,6,9,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    this.who(ctx); dtLogo(ctx, 48, 132, 78); txt(ctx, 'one year, five jails, a hundred neighbours', 52, 164, 13, G.chalk, 'left', { normal: true, outline: false });
    const day = this.pk ? this.pk.day - 1 : 23, n = Math.min(day, Math.floor(this.t * 40)); dtTally(ctx, 54, 206, Math.min(n, 365), 13);
    if (this.pk) txt(ctx, day + (day === 1 ? ' day down' : ' days down'), 52, 196, 10, Look_E(), 'left', { outline: false });
    txt(ctx, (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name).toUpperCase(), 430, 460, 12, G.bone, 'center', { outline: false });
    this.menu.render(ctx); drawTip(ctx, this.tip, H - 12);
    txt(ctx, 'Produced by Jack Orville Rose Jr', 52, H - 44, 10, G.pewter, 'left', { normal: true, outline: false });
    if (!Save.ok) txt(ctx, 'playing without storage: nothing will be saved', W - 20, H - 44, 9, G.fog, 'right', { normal: true });
    Render.post(ctx, {});
  }
}
function dtModes() {
  return podMenu('Other sentences', DT_MODES.slice(1).map(m => ({ label: m.n, sub: m.d, right: Save.data.scores[m.key || m.id] != null ? 'BEST ' + Save.data.scores[m.key || m.id] : '', act: () => (m.id === 'bignight' ? Game.push(BIG.menu()) : Flow.start(m.id, Object.assign({ key: m.key }, m.o))) })).concat([
    { label: 'Which jail: ' + (Save.s.podFac && FAC[Save.s.podFac] ? FAC[Save.s.podFac].n : 'a different one each time'), sub: 'Press to pick. The year always starts at County, then moves you around.', act: () => { Game.pop(); Game.push(dtJails()); } }, { label: 'Back', act: () => Game.pop() }]), { w: 640 });
}
function dtJails() {
  const set = v => () => { Save.s.podFac = v; Save.write(); Game.pop(); Game.push(dtModes()); };
  return podMenu('Which jail?', [{ label: 'A different one each time', act: set(null) }].concat(FAC_KEYS.map(k => ({ label: FAC[k].n.charAt(0).toUpperCase() + FAC[k].n.slice(1), sub: FAC[k].d.length > 92 ? FAC[k].d.slice(0, FAC[k].d.lastIndexOf('.', 92) + 1) || FAC[k].d.slice(0, 90) + '...' : FAC[k].d, right: Save.s.podFac === k ? 'PICKED' : '', act: set(k) }))), { w: 640 });
}
function dtHelp() {
  const row = (label, sub) => ({ label, sub, act: () => {} });
  return podMenu('How it works', [
    { head: 'CONTROLS' }, row('Move: WASD, arrows or left stick', 'E talks and uses. Tab: pockets and people. T: clock speed. Esc: pause.'), row('On a phone', 'Use the on-screen stick and buttons, or turn on Mobile Mode.'),
    { head: 'THE DAY' }, row('06:30 to 22:00 the doors are open', 'Count at 11:00 and 16:00, lockdown at 22:00. Be in your cell or it is a ticket.'), row('Tier 1 is the dayroom', 'Commissary, phone, hot water, chow, War tables, the CO desk, the gym and the visiting door.'),
    row('Do time from your bunk', 'In the year you can skip a day, a week, or until something happens. Your routine fills the days.'),
    { head: 'GETTING OUT SOONER' }, row('Good time', 'Every thirty clean days take four days off. Tickets put days back.'), row('Programs', 'GED takes off twenty days. Six others take off five to ten each.'), row('Custody', 'Reviews every thirty days. Lower custody means better jails, jobs and contact visits.'), row('The parole board', 'Sits on day 183. Certificates, clean days and people waiting for you all count.'),
    { head: 'GETTING BY' }, row('Soups are money', 'Trade, cook, win at War, or work a shift. Owing people is how trouble starts.'), row('Respect and heat', 'Respect keeps people off you. Heat is how closely the officers are watching.'),
    { head: 'THE YARD' }, row('Rec is 13:00 and 18:30', 'Through the gym on tier 1, then the green door on the right. Pull-ups, laps on the clock, hoops and actual sky.'),
    { head: 'THE BIG NIGHT' }, row('Stay out of the torches', 'The eye at the top shows how close you are to being seen. Full means run.'), row('Hold C to crouch.  Shift runs, loudly.', 'Low behind a table is out of sight. Climb into a laundry cart to disappear, unless he watched you do it.'), row('F throws soap', 'Every officer in earshot goes to look at it. Officers find soap fascinating.'), row('In the full year', 'Somebody will come to you about a plan, four months in. Prep buys you soap and second chances on the night.'),
    { head: 'FIGHTS' }, row('Bumping into people', 'Short fuses may swing the first time. Anyone will if you keep doing it. Counts cool off after a few hours.'), row('E or click: jab.  F: heavy.  Hold C: block.  Space: dodge.', 'Phones get four buttons. A red ring means he is winding up: block it or dodge it.'), row('Officers', 'They are always on the way. Finish before they arrive, or it is a ticket and maybe the Hole.'), row('Start one yourself', 'Talk to him and pick Start a fight. Turn fights down or off in Settings.'),
    { head: 'CONTRABAND' }, row('1,000 items to find', 'Make them at the workbench by your bunk, trade for them, or win them. Your book keeps count for good.'), row('Parts', 'Scrounge twice a day from the workbench, or trade. Everyone carries something different each day.'), row('Things that take time', 'Hooch, carvings and painted decks run for days in your locker, even while you skip time.'), row('Searches', 'Pockets get emptied and lockers get tossed. Cut a hiding hole to halve what they find.'),
    { label: 'Back', act: () => Game.pop() }], { w: 660, vis: 11 });
}
function dtRecords() {
  const d = Fun.d, got = DT.jailFeats.filter(k => d.feats[k]).length, r = [{ head: 'BEST SCORES' }];
  for (const m of DT_MODES) { const v = Save.data.scores[m.key || m.id]; r.push({ label: m.n, right: v != null ? String(v) : '-', act: () => {} }); }
  r.push({ head: 'CONTRABAND' }, { label: 'The contraband book', sub: 'Everything you have had your hands on, in every sentence.', right: ViceBook.load().size + ' OF 1,000', act: () => PodScene.prototype.vBook.call({}) });
  r.push({ head: 'JAIL FEATS  ' + got + ' OF ' + DT.jailFeats.length }); for (const k of DT.jailFeats) r.push({ label: FUN_FEATS[k].n, sub: FUN_FEATS[k].d, right: d.feats[k] ? 'DONE' : '', act: () => {} });
  r.push({ label: 'Back', act: () => Game.pop() }); return podMenu('Records', r, { w: 600, vis: 11 });
}

/* ---------- the end of a sentence ---------- */
class DTResults {
  enter(o) {
    this.o = o; this.t = 0; Snd.setTrack(o.win ? 'ending' : 'defeat'); Snd.tension = 0; Snd.sting(o.win ? 'good' : 'bad'); Parts.clear(); Floaters.clear(); this.fac = Save.s.podFac || 'county'; this.best = o.best; Fun.stamp = null;
    const l = Flow.last, m = l && DT_MODES.find(q => q.id === l.mode && (q.key || '') === ((l.o && l.o.key) || '')); this.m = m; if (m && m.key) { this.best = Save.score(m.key, num(o.score)); Save.write(); }
    this.menu = new Menu({ x: 600, y: 330, w: 300, key: '', noSub: true, items: [{ label: 'Go again', act: () => Flow.again() }, { label: 'Title', act: () => Game.go('Title', {}, 'flicker') }] });
  }
  update(dt) { this.t += dt; Fun.stamp = null; this.menu.update(dt); }
  render(ctx) {
    const o = this.o; dtBackdrop(ctx, this.t, this.fac, o.win ? 0.35 : 0.65); if (!o.win) dtBars(ctx);
    ctx.fillStyle = 'rgba(12,13,16,0.93)'; ctx.fillRect(40, 40, 520, 440); ctx.fillStyle = Look_E(); ctx.fillRect(40, 40, 520, 4);
    txt(ctx, o.win ? (o.mode === 'breakout' || (Flow.last && Flow.last.mode === 'bignight') ? 'OVER THE FENCE' : 'RELEASED') : 'BACK IN THE CELL', 64, 92, 30, G.bone, 'left', { outline: false, serif: true }); txt(ctx, this.m ? this.m.n : (o.title || ''), 64, 116, 12, G.dust, 'left', { outline: false, normal: true });
    let y = 152; for (const l of o.lines || []) y += txtWrap(ctx, l, 64, y, 470, 12.5, G.paper, { outline: false, normal: true }) + 8;
    txt(ctx, 'Score  ' + num(o.score) + (this.best ? '   new best' : ''), 64, Math.max(y + 18, 430), 17, Look_E(), 'left', { outline: false });
    txtWrap(ctx, o.win ? 'They give you your own clothes in a paper bag. The gate takes a long time to open.'.replace(/^.*$/, q => Flow.last && Flow.last.mode === 'bignight' ? 'You walk to the bus stop in orange. The driver looks at you, looks at the road, and says nothing. Good driver.' : q) : 'The door rolls shut. Same bunk, same wall, same clock.', 600, 250, 300, 13, G.bone, { normal: true });
    this.menu.render(ctx); Render.post(ctx, {});
  }
}

/* ---------- settings: the jail first, and nothing that belongs to LockDown ---------- */
function hookDT() {
  SCENES.Title = DTTitle; SCENES.Results = DTResults;
  const si = settingsItems, drop = /^(Gentle Story|Unsettling shadows|Fireflies|Saved games|Arcade extras|Jail when caught|Start every mode in the pod|Site variety|Back)$/;
  settingsItems = function () {
    const all = si.apply(this, arguments), name = i => (typeof i.label === 'function' ? i.label() : i.label), jail = [], rest = [];
    for (const i of all) { const n = name(i); if (drop.test(n) || (i.type === 'head' && /^(ARCADE EXTRAS|THE POD)/.test(n))) continue; if (/^(Jail|Pod clock|Pod minimap|First-day checklist)$/.test(n)) { i.label = { Jail: 'Which jail (short sentences)', 'Pod clock': 'Jail clock', 'Pod minimap': 'Minimap' }[n] || n; jail.push(i); } else { if (/^Save all to a file/.test(n)) i.sub = 'Downloads one file with your year, settings, scores and feats.'; if (/^Erase all/.test(n)) { i.sub = 'Your year, scores, feats and settings. Press twice.'; const a = i.act; i.act = it => { const was = it.armed; a(it); if (was) Year.wipe(); }; } rest.push(i); } }
    const sv = () => Save.write(), ch = (label, sub, key, def, map, after) => ({ type: 'choice', label, sub, choices: Object.keys(map), get: () => Save.s[key] || def, set: v => { Save.s[key] = v; sv(); if (after) after(); }, fmt: v => map[v] });
    jail.push(ch('Graphics', '3D needs a graphics chip. Classic is the flat drawing, for slow machines.', 'dtGfx', '3d', { '3d': '3D', '2d': 'Classic' }), ch('Picture', 'Automatic picks the best your computer can hold. High is as sharp as your screen. 4K is always 3840 x 2160.', 'dtPic', 'auto', { auto: 'Automatic', ultra: '4K', high: 'High', medium: 'Medium', low: 'Low' }), ch('View', '22 views, from top-down to first person to a security camera. V or Select on a pad changes it while you play.', 'dtView', 'chase', Object.fromEntries(FPV_VIEWS)), ch('Camera', 'How close it follows you.', 'dtZoom', 'normal', { far: 'Far', normal: 'Normal', close: 'Close' }), ch('Inmates start fights', 'You can still start your own when this is off.', 'dtFights', 'some', { off: 'Off', some: 'Sometimes', often: 'Often' }));
    jail.sort((a, b) => /Which/.test(b.label) - /Which/.test(a.label));
    return [{ type: 'head', label: 'THE JAIL' }, { label: () => 'Who goes in: ' + (SURVIVORS[dtWho()].short || SURVIVORS[dtWho()].name), sub: 'For the next sentence. A year already started keeps who it has.', act: () => Game.push(dtWhoMenu()) }].concat(jail, rest);
  };
}
/* ==========================================================================
   FIGHTS - real ones, with hands. Produced by Jack Orville Rose Jr
   Bump into a man with a short fuse and he swings. Bump into anyone often
   enough and he does too. You can also start one, or stand your ground.
   E jab   F heavy   C block   Space dodge   move with WASD   Esc back down
   ========================================================================== */
const DTF = { on: null };
const DTF_SAY = {
  start: ['That is it.', 'You did that on purpose.', 'Hands. Now.', 'Last time you bump me.', 'Come on then!', 'I warned you.'], first: ['Are you BLIND?', 'Wrong man. Wrong day.', 'Oh, you want some?', 'Nobody touches me.'], you: ['You sure about this?', 'Alright. Alright!', 'Bad idea.', 'Finally.'],
  crowd: ['OHHH!', 'Get him!', 'Hands up!', 'Two soups on the big one!', 'Watch the left!', 'Stay on him!', 'Somebody is getting the hole!', 'Move your feet!', 'Again! Again!', 'CO is coming!'], hit: ['Oof.', 'Lucky.', 'That all?', 'Ow. OW.', 'Hah!'], over: ['It is over! It is over!', 'Man down!', 'Told you!', 'Pay up.']
};
Object.assign(FUN_FEATS, { f_first: { n: 'Squared Up', d: 'Get into your first fight.' }, f_win: { n: 'Last Man Standing', d: 'Win a fight by knockout.' }, f_five: { n: 'Nobody Bumps You', d: 'Win five fights in one sentence.' }, f_clean: { n: 'Untouched', d: 'Win a fight without being hit.' }, f_fuse: { n: 'Short Fuse', d: 'Beat a man with a short fuse.' }, f_fast: { n: 'Before the Whistle', d: 'Win with the officers less than three seconds away.' } });
DT.jailFeats.push('f_first', 'f_win', 'f_five', 'f_clean', 'f_fuse', 'f_fast');
const dtPick = a => a[Math.floor(Math.random() * a.length)];
const dtStat = n => DT_BY[n.cid] || { str: 3, spd: 3, temper: 1, bw: 1 };

class DTFight {
  constructor(sc, n, why) {
    const st = sc.st, me = st.me, A = dtStat({ cid: me.id }), B = dtStat(n); this.sc = sc; this.n = n; this.why = why; this.t = 0; this.end = null; this.fx = []; this.shake = 0; this.dust = []; this.slow = 0; this.keys = true;
    this.me = { me: true, o: me, c: A, hp: clamp(num(st.health, 100), 25, 100), max: 100, sta: 100, s: 'idle', st: 0, inv: 0, side: 0, ctr: 0, hits: 0, taken: 0 };
    const hp = 64 + B.str * 13 + B.temper * 5 + (n.role ? 14 : 0); this.him = { o: n, c: B, hp, max: hp, sta: 100, s: 'idle', st: 0, inv: 0, side: 0, ctr: 0, hits: 0, taken: 0, think: 0.8, plan: 'close' };
    // an officer is always on the way
    const co = st.cos.slice().sort((a, b) => (a.t === me.t ? 0 : 1) - (b.t === me.t ? 0 : 1) || Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0]; this.co = co; this.coT = co ? clamp((co.t === me.t ? Math.hypot(co.x - me.x, co.y - me.y) / 55 : 14) + 17, 20, 36) : 36;
    this.crowd = st.people.filter(p => p !== n && p.t === me.t && p.act !== 'sleep' && Math.hypot(p.x - me.x, p.y - me.y) < 330).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y)).slice(0, 9);
    this.home = this.crowd.map(p => ({ x: p.x, y: p.y })); this.crowd.forEach((p, i) => { p.path = []; p.seat = null; p.ringA = i / Math.max(1, this.crowd.length) * TAU + 0.3; });
    n.path = []; n.seat = null; n.hunt = 0; n.act = 'idle'; me.ang = Math.atan2(n.y - me.y, n.x - me.x); n.ang = me.ang + Math.PI; this.cx = (me.x + n.x) / 2; this.cy = (me.y + n.y) / 2;
    n.bub = { text: dtPick(why === 'you' ? DTF_SAY.you : why === 'first' ? DTF_SAY.first : DTF_SAY.start), t: 2 }; Game.noteS = null; Snd.sting('warn'); Snd.sfx('thud');
  }
  pose(f) { const D = { jab: 0.3, heavy: f.me ? 0.62 : 0.8, hit: 0.3, dodge: 0.32, down: 0.9 }; f.o.pose = this.end && f === this.end.up ? { k: 'win', p: 0 } : f.s === 'idle' ? { k: f.block ? 'block' : 'guard', p: 0 } : { k: f.s, p: f.st / (D[f.s] || 0.3), s: f.side }; }
  go(f, s) { f.s = s; f.st = 0; f.done = false; }
  hitTest(a, b, r) { return Math.hypot(a.o.x - b.o.x, a.o.y - b.o.y) < r; }
  land(a, b, heavy) {
    if (b.inv > 0) { b.ctr = 0.7; this.pop('MISSED', b.o, '#bfe0ff'); return; } const dx = b.o.x - a.o.x, dy = b.o.y - a.o.y, d = Math.hypot(dx, dy) || 1; let dmg = heavy ? 11 + a.c.str * 2.3 : 4 + a.c.str * 0.9; dmg *= 0.88 + Math.random() * 0.24; if (a.sta < 12) dmg *= 0.6; let t = heavy ? 'CRACK' : dtPick(['POP', 'TAP', 'THWACK']);
    if (a.ctr > 0) { dmg *= 1.5; t = 'COUNTER!'; a.ctr = 0; } if (b.s === 'heavy' && !b.done) { dmg *= 1.25; }
    if (b.block) { dmg *= heavy ? 0.42 : 0.16; b.sta = Math.max(0, b.sta - (heavy ? 30 : 9)); t = 'BLOCKED'; Snd.sfx('thud', { v: 0.3 }); if (b.sta <= 0) { b.block = false; t = 'GUARD BROKEN'; this.go(b, 'hit'); } } else { b.side = Math.random() < 0.5 ? 1 : 0; this.go(b, 'hit'); b.taken++; Snd.sfx('thud', { v: heavy ? 1 : 0.6 }); if (heavy) { Snd.sfx('swing'); this.slow = 0.09; } if (b.me) Input.haptic(heavy ? 60 : 25); }
    a.hits++; b.hp = Math.max(0, b.hp - dmg); this.shake = Math.max(this.shake, heavy ? 7 : 2.6); this.pop(t, b.o, b.block ? '#c8d0d8' : heavy ? '#ffb04a' : '#ffffff', heavy ? 13 : 9); const k = (heavy ? 17 : 6) * (b.block ? 0.5 : 1); this.push(b, dx / d * k, dy / d * k);
    for (let i = 0; i < (heavy ? 16 : 8); i++) { const an = Math.random() * TAU, v = 30 + Math.random() * (heavy ? 130 : 70); this.dust.push({ x: b.o.x - dx / d * 7, y: b.o.y - dy / d * 7 - 19, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 25, t: 0.28 + Math.random() * 0.3, c: Math.random() < 0.5 ? '#fff4d6' : '#ffc56a' }); } this.star = { x: b.o.x - dx / d * 6, y: b.o.y - dy / d * 6 - 21, t: 0.13, r: heavy ? 17 : 9, a: Math.random() * TAU };
    if (b.hp <= 0) this.ko(a, b); else if (b === this.him && !b.block && ++b.combo >= 3) { b.combo = 0; b.fed = Math.random() < 0.25 + b.c.spd * 0.1 ? 'dodge' : b.c.temper >= 2 ? 'swing' : 'cover'; } else if (Math.random() < 0.16) b.o.bub && b.o !== this.n ? 0 : b === this.him ? (this.n.bub = { text: dtPick(DTF_SAY.hit), t: 1.3 }) : 0;
  }
  push(f, dx, dy) { const sc = this.sc, t = sc.st.me.t; for (let i = 0; i < 4; i++) { if (!sc.hit(t, f.o.x + dx / 4, f.o.y, 11)) f.o.x += dx / 4; if (!sc.hit(t, f.o.x, f.o.y + dy / 4, 11)) f.o.y += dy / 4; } }
  pop(s, o, c, px) { this.fx.push({ s, x: o.x + (Math.random() - 0.5) * 14, y: o.y - 36, t: 0, c, px: px || 8 }); }
  ko(a, b) { if (this.end) return; this.go(b, 'down'); this.end = { k: a.me ? 'win' : 'lose', t: 0, up: a }; this.slow = 0.5; this.shake = 10; Snd.sting(a.me ? 'good' : 'bad'); this.crowd.forEach(p => { if (Math.random() < 0.6) p.bub = { text: dtPick(DTF_SAY.over), t: 2 }; }); }
  stop(k) { if (!this.end) this.end = { k, t: 0 }; }
  update(dt0) {
    const sc = this.sc, st = sc.st, me = this.me, him = this.him; let dt = dt0; if (this.slow > 0) { this.slow -= dt0; dt = dt0 * 0.18; } this.t += dt; this.shake = Math.max(0, this.shake - dt0 * 22); for (const f of this.fx) f.t += dt0; this.fx = this.fx.filter(f => f.t < 0.9); for (const q of this.dust) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 190 * dt; } this.dust = this.dust.filter(q => q.t > 0); if (this.star && (this.star.t -= dt0) <= 0) this.star = null;
    if (this.n.bub && (this.n.bub.t -= dt0) <= 0) this.n.bub = null;
    this.ring(dt);
    if (this.end) { this.end.t += dt0; for (const f of [me, him]) { f.st += dt; if (f.s !== 'down' && f.s !== 'idle' && f.st > 0.4) this.go(f, 'idle'); f.block = false; this.pose(f); } const skip = Input.menu.ok || Input.ptr.click; if (this.end.t > (this.end.k === 'win' || this.end.k === 'lose' ? 2 : 1.1) || (skip && this.end.t > 0.7)) this.finish(); return; }
    const P = Input.state(['main']), pr = P.press, go = this.t > 0.55;
    if ((Input.menu.back && Input.last !== 'pad') || pr.pause) { this.yield(); return; }
    for (const f of [me, him]) { f.st += dt; f.inv = Math.max(0, f.inv - dt); f.ctr = Math.max(0, f.ctr - dt); if (f.s === 'idle') f.sta = Math.min(100, f.sta + dt * (f.block ? 9 : 24)); this.step(f, f === me ? him : me); }
    // you
    let mx = P.mx, my = P.my; const len = Math.hypot(mx, my); if (len > 1) { mx /= len; my /= len; }
    me.block = go && me.s === 'idle' && !!(P.held.crouch || P.held.light || Input.tHeld.crouch) && me.sta > 3;
    // a press that lands a moment early still counts, and a punch carries you a half step in
    const ask = pr.jump || (pr.inv && Input.last === 'pad') ? 'dodge' : pr.use ? 'heavy' : pr.interact || (Input.ptr.click && Input.last !== 'touch') ? 'jab' : null; if (ask) me.q = { k: ask, t: 0.28 }; else if (me.q && (me.q.t -= dt) <= 0) me.q = null;
    if (go && me.s === 'idle' && me.q && (!me.block || me.q.k !== 'jab' || ask)) { const k = me.q.k; me.q = null; me.block = false; if (k === 'dodge') this.dodge(me, mx, my); else { const ex = him.o.x - me.o.x, ey = him.o.y - me.o.y, e = Math.hypot(ex, ey) || 1; if (e > 30 && e < 64) this.push(me, ex / e * Math.min(11, e - 28), ey / e * Math.min(11, e - 28)); this.throw(me, k); } }
    if (me.s === 'idle' || me.s === 'jab') { const sp = (me.block ? 34 : me.s === 'jab' ? 30 : 74 + me.c.spd * 7) * dt; this.move(me, mx * sp, my * sp, len > 0.1); }
    if (me.s === 'dodge') this.move(me, me.dx * 190 * dt, me.dy * 190 * dt);
    if (go) this.ai(dt); if (him.s === 'dodge') this.move(him, him.dx * 190 * dt, him.dy * 190 * dt);
    // keep them apart and facing
    const dx = him.o.x - me.o.x, dy = him.o.y - me.o.y, d = Math.hypot(dx, dy) || 1; if (d < 23) { const k = (23 - d) / 2; this.push(me, -dx / d * k, -dy / d * k); this.push(him, dx / d * k, dy / d * k); } me.o.ang = Math.atan2(dy, dx); him.o.ang = me.o.ang + Math.PI; this.cx = (me.o.x + him.o.x) / 2; this.cy = (me.o.y + him.o.y) / 2; this.pose(me); this.pose(him);
    if (d > 190) { this.far = num(this.far) + dt; if (this.far > 0.8) this.stop('ran'); } else this.far = 0;
    // the whistle
    this.coT -= dt; const co = this.co; if (co && this.coT < 4) { if (!this.coIn) { this.coIn = true; Snd.sfx('bell'); if (co.t !== st.me.t || Math.hypot(co.x - this.cx, co.y - this.cy) > 330) { co.t = st.me.t; const s = this.cx > 700 ? -1 : 1; co.x = clamp(this.cx + s * 300, 30, POD.MW - 30); co.y = clamp(this.cy + 40, 150, 610); } co.path = []; co.bub = { text: dtPick(['BREAK IT UP!', 'ON THE GROUND!', 'HEY! HEY!']), t: 3 }; } const ex = this.cx - co.x, ey = this.cy - co.y, e = Math.hypot(ex, ey) || 1; if (e > 44) { const v = Math.max(80, (e - 40) / Math.max(0.3, this.coT)) * dt; co.x += ex / e * v; co.y += ey / e * v; co.path = [{ x: co.x, y: co.y }]; co.walk = num(co.walk) + dt * 12; } co.ang = Math.atan2(ey, ex); }
    if (this.coT <= 0) { Snd.sting('bad'); this.stop('broken'); }
  }
  move(f, dx, dy, w) { const sc = this.sc, t = sc.st.me.t; if (!sc.hit(t, f.o.x + dx, f.o.y, 11)) f.o.x += dx; if (!sc.hit(t, f.o.x, f.o.y + dy, 11)) f.o.y += dy; const v = Math.hypot(dx, dy); if (v > 0.05) { f.o.walk = num(f.o.walk) + v * 0.13; if (!f.me) f.o.act = 'walk'; } else if (!f.me) f.o.act = 'idle'; void w; }
  throw(f, k) { const cost = k === 'jab' ? 7 : 20; if (f.sta < cost * 0.6) { if (f.me) this.pop('TIRED', f.o, '#9fb0c0', 7); return; } f.sta = Math.max(0, f.sta - cost); f.side ^= 1; this.go(f, k); Snd.sfx('swing', { v: k === 'jab' ? 0.4 : 0.8 }); }
  dodge(f, mx, my) { if (f.sta < 12) return; f.sta -= 16; const a = f.o.ang; let x = mx, y = my; if (Math.hypot(x, y) < 0.2) { x = -Math.cos(a); y = -Math.sin(a); } const l = Math.hypot(x, y) || 1; f.dx = x / l; f.dy = y / l; f.side = y > 0 ? 1 : 0; f.inv = 0.3; this.go(f, 'dodge'); Snd.sfx('step'); }
  step(f, b) {
    const q = 1 + (f.c.spd - 3) * 0.05;
    if (f.s === 'jab') { if (!f.done && f.st > 0.1 / q) { f.done = true; if (this.hitTest(f, b, 38)) this.land(f, b, false); } if (f.st > 0.3 / q) this.go(f, 'idle'); }
    else if (f.s === 'heavy') { const w = (f.me ? 0.4 : 0.52) / q; if (!f.done && f.st > w) { f.done = true; const a = f.o.ang; this.push(f, Math.cos(a) * 9, Math.sin(a) * 9); if (this.hitTest(f, b, 43)) this.land(f, b, true); } if (f.st > w + 0.26) this.go(f, 'idle'); }
    else if (f.s === 'hit') { if (f.st > 0.27) this.go(f, 'idle'); } else if (f.s === 'dodge') { if (f.st > 0.3) this.go(f, 'idle'); }
  }
  ai(dt) {
    const f = this.him, me = this.me, dx = me.o.x - f.o.x, dy = me.o.y - f.o.y, d = Math.hypot(dx, dy) || 1, T = f.c.temper, S = f.c.spd; f.think -= dt; if (f.s !== 'idle') return; if (!(f.combo >= 0)) f.combo = 0; if (me.s === 'hit') f.combo = 0;
    // nobody stands there and takes four in a row
    if (f.fed) { const k = f.fed; f.fed = null; if (k === 'dodge') { this.dodge(f, -dy / d * (Math.random() < 0.5 ? 1 : -1), dx / d); f.plan = 'heavy'; f.think = 0.35; return; } if (k === 'swing') { f.inv = 0.12; this.throw(f, Math.random() < 0.6 ? 'jab' : 'heavy'); f.plan = 'jab'; f.n = 2; f.think = 0.6; return; } f.plan = 'cover'; f.think = 0.55; }
    // he sees a big one coming
    if (me.s === 'heavy' && !me.done && !f.saw) { f.saw = true; const r = Math.random(); if (r < 0.16 + S * 0.06) { this.dodge(f, -dy / d * (Math.random() < 0.5 ? 1 : -1), dx / d); return; } if (r < 0.42 + S * 0.05) { f.block = true; f.think = 0.5; f.plan = 'cover'; } } if (me.s !== 'heavy') f.saw = false;
    if (f.think <= 0) { const r = Math.random(), tired = f.sta < 26, hurt = f.hp < f.max * 0.3; f.block = false; if (tired || (hurt && r < 0.3 && T < 3)) { f.plan = r < 0.5 ? 'cover' : 'back'; f.think = 0.5 + Math.random() * 0.5; } else if (d > 36) { f.plan = r < 0.8 ? 'close' : 'circle'; f.think = 0.25 + Math.random() * 0.3; } else if (r < 0.5 + T * 0.05) { f.plan = 'jab'; f.n = 1 + Math.floor(Math.random() * (1 + S * 0.5)); } else if (r < 0.7 + T * 0.05) f.plan = 'heavy'; else if (r < 0.88) { f.plan = 'cover'; f.think = 0.35 + Math.random() * 0.4; } else { f.plan = 'circle'; f.think = 0.5; } f.dir = Math.random() < 0.5 ? 1 : -1; }
    const v = (56 + S * 9 + T * 4) * dt; if (f.plan === 'close') this.move(f, dx / d * v, dy / d * v); else if (f.plan === 'back') this.move(f, -dx / d * v * 0.7, -dy / d * v * 0.7); else if (f.plan === 'circle') this.move(f, (-dy / d * f.dir * 0.8 + (d > 34 ? dx / d : 0) * 0.5) * v, (dx / d * f.dir * 0.8 + (d > 34 ? dy / d : 0) * 0.5) * v); else if (f.plan === 'cover') f.block = f.sta > 4;
    else if (f.plan === 'jab') { if (d < 37) { this.throw(f, 'jab'); if (--f.n <= 0) { f.plan = 'circle'; f.think = [0.6, 0.45, 0.32, 0.2][T] + Math.random() * 0.25; } } else this.move(f, dx / d * v, dy / d * v); } else if (f.plan === 'heavy') { this.throw(f, 'heavy'); f.plan = 'back'; f.think = [0.8, 0.62, 0.48, 0.34][T]; }
  }
  ring(dt) { const t = this.sc.st.me.t; this.crowd.forEach((p, i) => { const r = 92 + (i % 3) * 13, x = clamp(this.cx + Math.cos(p.ringA) * r, 22, POD.MW - 22), y = clamp(this.cy + Math.sin(p.ringA) * r * 0.82, 22, POD.MH - 22), dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (p.bub && (p.bub.t -= dt) <= 0) p.bub = null; if (d > 7 && !this.sc.hit(t, p.x + dx / d * 3, p.y + dy / d * 3, 9)) { const v = Math.min(d, 105 * dt); p.x += dx / d * v; p.y += dy / d * v; p.walk = num(p.walk) + dt * 10; p.act = 'walk'; p.pose = null; p.ang = Math.atan2(dy, dx); } else { p.act = 'idle'; p.ang = Math.atan2(this.cy - p.y, this.cx - p.x); p.pose = { k: (i + Math.floor(this.t * 0.6)) % 3 === 0 ? 'cheer' : i % 2 ? 'shout' : 'cheer', p: 0 }; if (!p.bub && Math.random() < dt * 0.22) p.bub = { text: dtPick(DTF_SAY.crowd), t: 1.5 }; } }); }
  yield() { const sc = this.sc; Game.push(podMenu('Back down?', [{ label: 'Keep fighting', act: () => Game.pop() }, { label: 'Hands down. "I am done."', sub: 'He gets the win and everyone sees it. Respect -4.', act: () => { Game.pop(); this.stop('yield'); } }], { w: 440 })); void sc; }
  finish() {
    const sc = this.sc, st = sc.st, n = this.n, k = this.end.k, B = this.him.c, first = n.name.split(' ')[0]; DTF.on = null; const i = Game.ov.indexOf(this); if (i >= 0) Game.ov.splice(i, 1); st.me.pose = null; n.pose = null; n.act = 'idle'; n.confCD = 30; n.hunt = 0; n.bumpN = 0; n.wait = 12; for (const p of this.crowd) { p.pose = null; p.act = 'idle'; p.wait = 2 + Math.random() * 15; } const co = this.co; if (co) { co.path = []; co.wait = 8; co.chase = false; }
    st.health = clamp(Math.round(Math.max(this.me.hp, k === 'lose' ? 18 : 8)), 8, 100); st.hunger = clamp(st.hunger - 5, 0, 100); st.stats.fights = num(st.stats.fights) + 1; if (st.year) st.year.stats.fights++; Fun.feat('f_first'); const seen = k === 'broken' || (k !== 'yield' && k !== 'ran' && this.coT < 6); let text;
    if (k === 'win') {
      const r = 5 + B.str + B.temper + (n.role ? 6 : 0); st.respect += r; st.mood = clamp(st.mood + 6, 0, 100); st.stats.fw = num(st.stats.fw) + 1; n.fl = num(n.fl) + 1; const sore = Math.random() < 0.3 + B.temper * 0.08; n.anger = sore ? 2.4 : 0; n.resp += sore ? -2 : 4; if (sore) n.grudge = true; text = this.n.name + ' is on the floor. Respect +' + r + '.' + (sore ? ' He is not going to forget it.' : ' He nods at you from down there. Fair is fair.');
      Fun.feat('f_win'); Fun.feat('p_scrap'); if (st.stats.fw >= 5) Fun.feat('f_five'); if (!this.me.taken) Fun.feat('f_clean'); if (B.temper >= 3) Fun.feat('f_fuse'); if (this.coT < 3) Fun.feat('f_fast'); const vs = Object.keys(n.inv).filter(q => PODI[q] && n.inv[q] > 0); if (vs.length && Math.random() < 0.35) { const q = dtPick(vs); podAdd(n.inv, q, -1); podAdd(st.inv, q, 1); text += ' Something fell out of his pocket: ' + PODI[q].n.toLowerCase() + '.'; }
    } else if (k === 'lose') { st.respect = Math.max(0, st.respect - 3); st.mood = clamp(st.mood - 14, 0, 100); st.stats.fl = num(st.stats.fl) + 1; n.fw = num(n.fw) + 1; n.anger = 0; n.resp += 1; text = 'You wake up looking at the ceiling. ' + first + ' is gone. Respect -3.'; }
    else if (k === 'yield') { st.respect = Math.max(0, st.respect - 4); st.mood = clamp(st.mood - 6, 0, 100); n.anger = 0.5; text = 'You put your hands down. ' + first + ' laughs, and it spreads. Respect -4.'; }
    else if (k === 'ran') { st.respect = Math.max(0, st.respect - 6); n.anger = 2.6; text = 'You ran. The whole tier watched you do it. Respect -6, and ' + first + ' is still angry.'; }
    else { n.anger = 1.5; st.respect += 2; text = 'Officers pull you apart. Nobody won.'; }
    Game.banner(text, k === 'win' ? 'star' : 'warn', 7); if (st.pol) Pol.rec(st, 'You fought ' + n.name + ' and ' + (k === 'win' ? 'won' : k === 'lose' ? 'lost' : k === 'ran' ? 'ran' : k === 'yield' ? 'gave up' : 'it was broken up') + '.', n.crew, k === 'win' ? -12 : k === 'lose' ? -5 : -2, n, k === 'win' ? 'you put him on the floor' : k === 'ran' ? 'you ran from him' : 'you fought him');
    if (seen) { const h0 = num(st.heat); st.heat = clamp(h0 + 34, 0, 100); Game.lastWarn = 'Fighting on the tier.'; if (h0 >= 45 || Math.random() < 0.22) { sc.goHole(k === 'broken' ? 8 : 6, 'Fighting on the tier.'); } else st.flags.writeups = num(st.flags.writeups) + 1; } else st.heat = clamp(num(st.heat) + 9, 0, 100);
  }
  render(ctx) {
    const sc = this.sc, me = sc.st.me, Z = DTV.z, vw = W / Z, vh = H / Z, cx = clamp(me.x - vw / 2, Math.min(0, POD.MW - vw), Math.max(0, POD.MW - vw)), cy = clamp(me.y - vh / 2 - 10, -50, POD.MH - vh + 40); ctx.save(); if (this.shake > 0 && !Save.s.reduce) ctx.translate((Math.random() - 0.5) * this.shake, (Math.random() - 0.5) * this.shake); ctx.scale(Z, Z); ctx.translate(-cx, -cy);
    const f = this.him; if (f.s === 'heavy' && !f.done) { const k = clamp(f.st / 0.5, 0, 1); ctx.strokeStyle = 'rgba(255,80,50,' + (0.4 + 0.6 * k) + ')'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(f.o.x, f.o.y + 8, 34 - 17 * k, 24 - 12 * k, 0, 0, TAU); ctx.stroke(); txt(ctx, '!', f.o.x, f.o.y - 36, 15, '#ff6a4a', 'center', { fixed: true }); }
    for (const q of this.dust) { ctx.globalAlpha = clamp(q.t * 4, 0, 1); ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, 1.5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    if (this.star) { const s = this.star; ctx.fillStyle = '#fff6dc'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = s.a + i / 16 * TAU, r = i % 2 ? s.r * 0.36 : s.r; ctx.lineTo(s.x + Math.cos(a) * r, s.y + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#ff9a3a'; ctx.lineWidth = 1.2; ctx.stroke(); }
    for (const q of this.fx) { ctx.globalAlpha = clamp((0.9 - q.t) * 3, 0, 1); txt(ctx, q.s, q.x, q.y - q.t * 22, q.px * (1 + Math.max(0, 0.12 - q.t) * 3), q.c, 'center', { fixed: true }); } ctx.globalAlpha = 1; ctx.restore();
    this.bar(ctx, this.me, me.name.toUpperCase(), 24, false); this.bar(ctx, f, this.n.name.toUpperCase(), W - 24, true);
    const left = Math.max(0, Math.ceil(this.coT)), hot = left <= 5; ctx.fillStyle = hot ? 'rgba(150,30,24,0.92)' : 'rgba(14,15,17,0.86)'; ctx.fillRect(W / 2 - 62, 18, 124, 34); txt(ctx, 'OFFICERS', W / 2, 31, 8.5, hot ? '#ffd0c4' : G.dust, 'center', { outline: false }); txt(ctx, this.coIn ? 'HERE' : left + 's', W / 2, 47, 14, hot && Math.sin(Game.time * 12) > 0 ? '#ffffff' : '#ffc94a', 'center', { outline: false });
    if (this.t < 0.75 && !this.end) txt(ctx, 'FIGHT', W / 2, H * 0.36, 54 + (0.75 - this.t) * 60, '#fff3da', 'center', { serif: true, fixed: true }); if (this.end && this.end.t > 0.25) { const L = { win: 'DOWN HE GOES', lose: 'LIGHTS OUT', broken: 'BROKEN UP', ran: 'YOU RAN', yield: 'HANDS DOWN' }[this.end.k]; txt(ctx, L, W / 2, H * 0.34, 44, this.end.k === 'win' ? Look_E() : '#fff3da', 'center', { serif: true, fixed: true }); }
    if (Input.last !== 'touch' && !this.end) { const s = '[' + Input.glyph('interact') + '] jab    [' + Input.glyph('use') + '] heavy    hold [' + Input.glyph('crouch') + '] block    [' + Input.glyph('jump') + '] dodge    [Esc] back down'; setFont(ctx, 10); const w = ctx.measureText(s).width + 30; ctx.fillStyle = 'rgba(14,15,17,0.8)'; ctx.fillRect(W / 2 - w / 2, H - 36, w, 24); txt(ctx, s, W / 2, H - 20, 10, G.bone, 'center', { outline: false, normal: true }); }
  }
  bar(ctx, f, name, x, right) {
    const w = 270, k = f.hp / f.max, X = right ? x - w : x, c = f.me ? DT_BY[this.sc.st.me.id] : DT_BY[this.n.cid]; f.show = f.show == null ? k : f.show + (k - f.show) * 0.08; ctx.fillStyle = 'rgba(14,15,17,0.86)'; ctx.fillRect(X - 8, 14, w + 16, 64); const px = right ? X + w - 50 : X, bx = right ? X : X + 58, bw = w - 58; ctx.fillStyle = '#2a2e34'; ctx.fillRect(px, 20, 50, 52); if (c) dtFace(ctx, c, px, 20, 50, 52, { F: this.sc.st.fac, yaw: right ? -0.5 : 0.5, pose: f.s === 'hit' ? { k: 'hit', p: 0.2 } : null });
    txt(ctx, name, right ? bx + bw : bx, 31, 11, G.white, right ? 'right' : 'left', { outline: false }); ctx.fillStyle = '#34181a'; ctx.fillRect(bx, 37, bw, 13); const fill = (v, col) => { ctx.fillStyle = col; ctx.fillRect(right ? bx : bx + 0, 37, bw * v, 13); }; fill(f.show, '#f3e2c0'); fill(k, k < 0.3 ? '#e04a3a' : right ? '#d97a34' : '#69b36f'); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(bx, 37, bw * k, 3); ctx.fillStyle = '#22262c'; ctx.fillRect(bx, 54, bw, 6); ctx.fillStyle = f.sta < 20 ? '#8c6a3a' : '#6fa8dc'; ctx.fillRect(bx, 54, bw * f.sta / 100, 6); txt(ctx, f.me ? 'Wind' : DT_TEMPER[f.c.temper], right ? bx + bw : bx, 71, 7.5, G.dust, right ? 'right' : 'left', { outline: false, normal: true });
  }
}
(function () {
  const P = PodScene.prototype;
  P.dtFight = function (n, why) { const st = this.st; if (DTF.on || st.seg || st.inf || this.sleeping || n.t !== st.me.t || st.me.t >= 7 || (this.curVisit && this.curVisit() && st.me.t === 9)) return false; this.cook = null; this.act = null; n.met || this.meet(n); DTF.on = new DTFight(this, n, why); Game.ov.length = 0; Game.push(DTF.on); DTF.on.fight = true; return true; };
  P.scuffle = function (n) { this.dtFight(n, 'ground'); };
  // bumping: how much a man takes depends on his fuse, and he remembers for a few hours
  const bump = P.bump, conf = P.confront;
  P.bump = function (n, k) {
    const st = this.st, mode = Save.s.dtFights || 'some', c = DT_BY[n.cid], T = c ? c.temper : 1; if (DTF.on) return; if (st.t - num(n.bumpAt, -1e9) > 300) n.bumpN = 0; n.bumpAt = st.t; n.bumpN = num(n.bumpN) + k;
    this._noConf = true; try { bump.call(this, n, k); } finally { this._noConf = false; } if (mode === 'off' || Game.ov.length || this.phase().id !== 'open') { if (n.anger >= 3 && n.confCD <= 0 && !Game.ov.length) conf.call(this, n); return; }
    const fuse = (mode === 'often' ? [3, 2, 1, 1] : [5, 4, 3, 2])[T] + (n.resp >= 12 ? 2 : 0), snap = T === 3 ? (mode === 'often' ? 0.9 : 0.55) : T === 2 ? (mode === 'often' ? 0.4 : 0.15) : 0;
    if (n.bumpN >= fuse || Math.random() < snap * (n.resp >= 12 ? 0.3 : 1)) { const first = n.bumpN <= 1; n.bub = { text: dtPick(first ? DTF_SAY.first : DTF_SAY.start), t: 2 }; this.dtFight(n, first ? 'first' : 'bump'); } else if (fuse - n.bumpN <= 1) { n.bub = { text: dtPick(['One more. I dare you.', 'That is your last free one.', 'Touch me again.']), t: 2.6 }; }
  };
  P.confront = function (n) {
    if (this._noConf || DTF.on) return; const c = DT_BY[n.cid], mode = Save.s.dtFights || 'some'; if (mode !== 'off' && c && c.temper >= 2 && Math.random() < (n.grudge ? 0.75 : 0.35) && this.phase().id === 'open') { n.grudge = false; if (this.dtFight(n, 'bump')) return; }
    conf.call(this, n); const m = Game.ov[Game.ov.length - 1]; if (m && Array.isArray(m.rows)) for (const r of m.rows) if (r.label === 'Stand your ground') { r.label = 'Fight him'; r.sub = DT_TEMPER[c ? c.temper : 1] + '. ' + dtSize(c) + ' Officers come running.'; }
  };
  // you can throw the first punch
  const talk = P.talk;
  P.talk = function (n) {
    const st3 = () => this.st.fac; talk.call(this, n); const m = Game.ov[Game.ov.length - 1], c = DT_BY[n.cid]; if (!m || !m.choose || m.dtf) return; m.dtf = true; m.who = c; const row = { label: 'Start a fight', sub: c ? DT_TEMPER[c.temper] + '. ' + dtSize(c) + (num(n.fw) + num(n.fl) ? ' You are ' + num(n.fl) + '-' + num(n.fw) + ' against him.' : '') : '', dis: this.phase().id !== 'open' ? 'Not during count.' : num(this.st.health, 100) < 30 ? 'You can barely stand.' : false, act: () => { Game.pop(); n.anger = Math.max(num(n.anger), 2); this.dtFight(n, 'you'); } };
    dtAddRows(m, r => r.concat([row])); const rd = m.render;
    m.render = function (ctx) { rd.call(this, ctx); if (!c) return; const L = this.layout(), w = 150, x = L.x - w - 10, y = L.y; ctx.fillStyle = 'rgba(14,15,17,0.96)'; ctx.fillRect(x, y, w, 222); ctx.fillStyle = Look_E(); ctx.fillRect(x, y, w, 3); ctx.fillStyle = '#3a4149'; ctx.fillRect(x + 8, y + 11, w - 16, 128); dtFace(ctx, c, x + 11, y + 11, 128, 128, { F: st3(), yaw: -0.35 }); let Y = y + 156; txt(ctx, c.full.length > 22 ? c.short : c.full, x + 9, Y, 10, G.white, 'left', { outline: false }); txtWrap(ctx, c.age + '. ' + c.job.charAt(0).toUpperCase() + c.job.slice(1) + '. In for ' + c.crime + '.', x + 9, Y + 14, w - 16, 8.5, G.dust, { outline: false, normal: true }); };
  };
  const hud = P.hud; P.hud = function () { if (DTF.on) return; return hud.apply(this, arguments); };
  // the touch pad turns into fists
  const ok = Touch.ok, lay = Touch.layout, dr = Touch.draw; Touch.ok = function () { const top = Game.ov[Game.ov.length - 1]; if (!top || !top.fight) return ok.call(this); const o = Game.ov; Game.ov = []; try { return ok.call(this); } finally { Game.ov = o; } };
  Touch.layout = function () { lay.call(this); if (!DTF.on) return; const pause = this.btns.find(b => b.id === 'pause'), u = this.unit(), s = clamp(68 * u * clamp(num(Save.s.btnSize, 1), 0.7, 1.4), 50, 112), m = Math.max(10, 12 * u), B = [pause].filter(Boolean), L = !!Save.s.lefty, add = (id, act, label, cx, cy, z, o) => { const X = L ? W - cx : cx; B.push(Object.assign({ id, act, label, x: X - z / 2, y: cy - z / 2, s: z, cx: X, cy }, o || {})); }; const rx = W - m - s / 2, ry = H - m - s / 2; add('f1', 'interact', 'JAB', rx, ry, s, { big: true }); add('f2', 'use', 'HEAVY', rx, ry - s - m, s * 0.9); add('f3', 'crouch', 'BLOCK', rx - s - m, ry, s * 0.9); add('f4', 'jump', 'DODGE', rx - s - m, ry - s - m, s * 0.82); this.btns = B; }; void dr;
})();
/* a face in a box, whichever graphics are on */
function dtFace(ctx, c, x, y, w, h, o) { if (R3.portrait(ctx, c, x, y, w, h, o)) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(w / 46, w / 46); ctx.rotate(Math.PI / 2); PodScene.prototype.drawMe.call({ st: { fac: o && o.F } }, ctx, 0, 0, 0, PodScene.prototype.lookOf(c.cid), 0); ctx.restore(); }
function dtSize(c) { if (!c) return ''; const s = c.str >= 5 ? 'Very strong' : c.str === 4 ? 'Strong' : c.str === 3 ? 'Average build' : c.str === 2 ? 'Not strong' : 'Frail', q = c.spd >= 5 ? ', very quick' : c.spd === 4 ? ', quick' : c.spd <= 1 ? ', slow' : ''; return s + q + '.'; }
/* ==========================================================================
   THE STORE BEHIND THE STORE - exactly 1,000 pieces of vice and contraband.
   Make them at your bunk, let them age in your locker, or trade a man for
   them. Officers take what they find. Produced by Jack Orville Rose Jr
   Everything here is make-believe: names, parts and prices, no real methods.
   ========================================================================== */
const VICE = [], VICE_FAM = [], VICE_KEY = 'doingtime4k-book';
const VMAT = 'paper:Rolling paper:1|leaf:Loose tobacco:2|fruit:Fruit scraps:1|start:Hooch starter:3|bag:Sealed bag:1|card:Card stock:1|soot:Soot ink:2|dye:Drink-mix dye:1|thread:Unravelled thread:1|cloth:Bedsheet strip:1|bar:Block of soap:1|mash:Paper pulp:1|wire:Copper wire:3|cell:Half-dead battery:3|guts:Radio guts:4|glue:Oatmeal glue:1|wax:Floor wax:1|foil:Gum foil:1|plast:Melted spoon plastic:2|string:Guitar string:3|sponge:Cut sponge:1|jar:Empty jar:1|pencil:Golf pencil:1|bead:Toothpaste beads:1|button:Shirt button:1|mint:Crushed mints:1|grease:Hair grease:1|spice:Kitchen spice:2|wood:Chair splinter:1|sweet:Saved-up sugar:1'.split('|').map(s => { const [id, n, v] = s.split(':'); return { k: 'm_' + id, n, v: +v }; });
/* id | name | base price | what it is | parts | bases (name=part) | variants (pattern = price x, extra part, hours) | types who carry it */
(function () {
  const F = (id, n, v, d, parts, bases, vars, who, use, noMake) => VICE_FAM.push({ id, n, v, d, parts: parts.split(' ').filter(Boolean), bases: bases.split('|').map(s => { const [a, p] = s.split('='); return { n: a, p: p || null }; }), vars: vars.split('|').map(s => { const [t, x, p, h] = s.split('='); return { t, x: +x, p: p || null, h: +h || 0 }; }), who: who.split(' '), use, noMake: !!noMake, items: [] });
  F('smoke', 'Smokes', 4, 'Rolled on a Bible-thin page, sold by the stick.', 'paper leaf', 'Tier Two|Red Dog|Yard Gold|Midnight Count|Dockside|Cherry=fruit|Menthol=mint|Clove=spice|Honey=sweet|Kitchen Blend=spice|Long Walk|Old Judge|Sweet Georgia=sweet|Sundown|Black Coffee=grease|Number Nine', '{} roll-up=1==0.5|Twin-pack of {}=1.9=paper=1|{} cigarillo=2.6=leaf=2|Hand-rolled {} cigar=4=leaf=12|Cured {} cigar=7=jar=96', 'trader gambler quiet', 'smoke');
  F('hooch', 'Hooch', 6, 'Goes into the locker as a bag of nothing. The longer you leave it, the better it gets, and the more it smells.', 'fruit start bag', 'Orange|Apple|Grape|Peach|Pineapple|Cherry|Mixed Berry|Fruit Cocktail|Lemon|Cranberry|Raisin|Pear|Plum|Banana|Tomato|Ketchup|Honey Bun=sweet|Maple=sweet|Ginger=spice|Cinnamon=spice|Cola=sweet|Root Beer=sweet|Hot Pepper=spice|Candy Cane=mint', 'Raw {} hooch=0.7==12|Three-day {} hooch=1.2==72|One-week {} hooch=2==168|Two-week {} hooch=3.2==336|One-month {} hooch=6==720|Ninety-day {} reserve=12==2160', 'joker trader homesick', 'hooch');
  F('wake', 'Wake-ups', 3, 'For people who would rather not be asleep for this.', 'foil sweet', 'Black Tar Coffee|Mocha Mud|Night Shift|Double Count|Fireball=spice|Mint Jolt=mint|Cinnamon Kick=spice|Cherry Rush=fruit|Desk Officer|Warden\'s Regret', '{} shot=1==0.3|{} brick=1.8=foil=1|{} syrup=2.4=jar=8|{} concentrate=4=jar=48', 'chatty joker', 'wake');
  F('deck', 'Card decks', 5, 'Fifty-two reasons to be in debt.', 'card glue', 'Plain|Skull|Rose=dye|Raven|Dragon=dye|Lighthouse|Saints|Motorcycle|Mermaid=dye|Wolf|Cathedral|Dice|Tiger=dye|Lucky Seven|Moon and Stars|Officers and Inmates', 'Homemade {} deck=1=pencil=3|Waxed {} deck=1.7=wax=8|Hand-painted {} deck=3=soot=30|Marked {} deck=4.5=soot=48', 'gambler joker', 'bet');
  F('dice', 'Dice', 3, 'Rattle them in a cup with a sock in it.', 'glue', 'Soap=bar|Pulp=mash|Wax=wax|Sugar=sweet|Plastic=plast|Button=button|Wood=wood|Toothpaste=bead|Foil=foil|Bread=sweet', 'Pair of {} dice=1=pencil=1|Polished {} dice=1.8=grease=6|Inlaid {} dice=3.2=bead=24|Loaded {} dice=5=wire=30', 'gambler trader', 'bet');
  F('slip', 'Betting slips', 3, 'Somebody on tier two is running a book. Pays, or does not, when you cash it.', 'pencil', 'Sunday Football|Title Fight|Derby Day|World Series|Cockroach Derby|Yard Basketball|War Table|Chess Match|Push-up Contest|Chow Roulette|Weather|Who Cries First', '{} slip=1=paper=0.2|{} parlay=2.2=paper=0.4|{} long shot=3.6=card=0.6', 'gambler chatty', 'slip');
  F('ink', 'Ink', 4, 'A thimble of colour. Skin work needs one.', 'soot', 'Jet Black|Slate=mash|Navy=dye|Royal Blue=dye|Teal=dye|Forest=dye|Lime=dye|Yellow=dye|Orange=dye|Brick Red=dye|Crimson=dye|Pink=dye|Violet=dye|Brown=grease|White=bead|Silver=foil', 'Cap of {} ink=1==2|Settled {} ink=2.4=jar=72', 'quiet joker', 'ink');
  F('flash', 'Tattoo flash', 5, 'A drawing to wear. Use it with a cap of ink.', 'paper pencil', 'Swallow|Anchor|Spider Web|Clock With No Hands|Rose|Dagger|Panther|Praying Hands|Compass|Skull|Ship|Eagle|Snake|Koi|Horseshoe|Dice Pair|Mama|Barbed Heart|Five Dots|Lighthouse|Owl|Wolf|Phoenix|Playing Card', 'Pencilled {} flash=1==1|{} stencil=1.6=wax=3|Shaded {} flash=2.4=soot=12|Master {} sheet=4.4=soot=48', 'quiet chatty homesick', 'flash');
  F('gear', 'Gadgets', 9, 'Anything with a battery in it is against the rules.', 'wire cell', 'Pocket Radio=guts|Earpiece=guts|Reading Light=foil|Desk Fan=plast|Cup Warmer=foil|Tiny Speaker=guts|Alarm Buzzer=guts|Mood Lamp=dye|Hand-Crank Charger=plast|Burner Phone=guts|Music Player=guts|Pocket TV=guts', 'Broken {}=0.5==1|Patched {}=1=wire=8|Rebuilt {}=1.9=plast=36|Factory-sealed {}=4=guts=120', 'trader joker', 'gear');
  F('mag', 'Magazines', 4, 'Handed cell to cell until the staples give out.', '', 'Muscle Cars|Hot Rod Monthly|Pin-Up Parade|Beach Calendar|True Crime Weekly|Fight Night|Big Bass|Guitar Gods|Monster Trucks|Tattoo Review|Racing Form|Scandal Sheet', '{}, dog-eared=0.7|{}, spring issue=1.1|{}, summer issue=1.4|{}, winter issue=1.4|{}, banned issue=2.6|{}, collector\'s copy=5', 'homesick chatty quiet', 'read', true);
  F('wear', 'Threads', 5, 'State issue, improved.', 'thread cloth', 'Boxer Shorts|Headband=sponge|Beanie|Bathrobe|Slippers|Wristband=sponge|Do-Rag|Muscle Shirt|Neck Scarf|Pillowcase Bag|Gloves|Pressed Uniform', 'Plain {}=0.8==4|Dyed {}=1.3=dye=12|Striped {}=1.6=dye=18|Monogrammed {}=2.4=string=36|Quilted {}=3.6=cloth=72', 'trader homesick quiet', 'wear');
  F('scent', 'Cologne and grooming', 3, 'Smelling like somewhere else is worth a lot in here.', 'grease mint', 'Magazine Sample|Pine|Barbershop|Vanilla=sweet|Citrus=fruit|Sandalwood=wood|Leather|Ocean=dye|Campfire=soot|Visiting Day', 'Dab of {} scent=1==0.5|{} hair pomade=1.6=wax=6|{} soap-on-a-rope=2=bar=12|Bottle of {} cologne=4=jar=60', 'chatty homesick', 'groom');
  F('carve', 'Carvings', 4, 'Hours and hours, and then a thing that was not there before.', '', 'Chess Set|Rose|Race Car|Praying Hands|Elephant|Skull|Dove|Motorcycle|Turtle|Castle|Guitar|Jewelry Box|Eagle|Sailing Ship|Dragon|Picture Frame', 'Soap {}=1=bar=10|Paper-pulp {}=1.3=mash=24|Matchwood {}=2=wood=48|Foil-wrapped {}=2.5=foil=60|Painted and waxed {}=4.5=wax=120', 'homesick quiet', 'art');
  F('bite', 'Kitchen contraband', 4, 'Left the kitchen in somebody\'s sock.', '', 'Fried Chicken=spice|Steak=spice|Cheeseburger=grease|Bacon=grease|Pizza Slice=spice|Cinnamon Roll=sweet|Fresh Onion|Real Egg|Block of Butter|Grilled Cheese=grease|Meatball Sub=spice|Apple Pie=fruit|Garlic Bread=spice|Catfish=spice|Peach Cobbler=fruit|Officer\'s Lunch', 'Smuggled {}=1=bag=1|Reheated {}=1.3=foil=2|Double {}=2=bag=3|{} feast=3.6=spice=6', 'trader homesick', 'food');
  F('candy', 'Bootleg candy', 2, 'Boiled down, coloured and cut with a library card.', 'sweet', 'Cherry Glass=fruit|Lemon Glass=fruit|Mint Glass=mint|Cinnamon Glass=spice|Coffee Fudge=foil|Peanut Brittle=grease|Sour Dust=dye|Blue Tongue=dye', '{} chip=1==1|Bag of {}=1.8=bag=3|{} lollipop=2.2=paper=5|Gift tin of {}=4=jar=12', 'joker homesick chatty', 'food');
  F('pass', 'Passes and favors', 6, 'A piece of paper that makes an officer look at something else.', 'paper pencil', 'Extra Phone|Library|Late Shower|Medical|Kitchen Detail|Laundry|Chapel|Yard', 'Smudged {} pass=1==2|Clean {} pass=2=soot=12|Signed and stamped {} pass=4=soot=40', 'trader chatty', 'pass');
  F('charm', 'Lucky charms', 4, 'They do not work. Everyone has one.', 'thread', 'Rabbit\'s Foot=cloth|Four-Leaf Clover=dye|Saint Medal=foil|Penny Ring=wire|Wishbone=wood|Evil Eye=bead', '{} charm=1==3|{} necklace=1.8=string=16|Blessed {}=3.5=wax=72', 'quiet gambler homesick', 'charm');
  VICE_FAM.push({ id: 'mat', n: 'Parts', v: 1, d: 'What everything else is made out of.', parts: [], bases: [], vars: [], who: ['trader', 'quiet', 'joker'], use: 'mat', items: [] });
  const add = (k, o) => { PODI[k] = o; VICE.push(k); o.vf.items.push(k); };
  VICE_FAM.forEach((f, fi) => {
    if (f.id === 'mat') { for (const m of VMAT) add(m.k, { n: m.n, v: m.v, vice: 1, vf: f, mat: 1, d: f.d }); return; }
    f.bases.forEach((b, i) => f.vars.forEach((q, j) => { const need = {}, inc = p => { if (p) need['m_' + p] = num(need['m_' + p]) + 1; }; f.parts.forEach(inc); inc(b.p); inc(q.p); add('v' + fi + '_' + i + '_' + j, { n: q.t.replace('{}', b.n), v: Math.max(1, Math.round(f.v * q.x)), vice: 1, contra: 1, vf: f, b: i, q: j, hrs: q.h, need: f.noMake ? null : need, d: f.d }); }));
  });
})();
Object.assign(FUN_FEATS, { v_first: { n: 'Under the Mattress', d: 'Get your first piece of contraband.' }, v_make: { n: 'Idle Hands', d: 'Make ten things at your bunk.' }, v_brew: { n: 'Patience', d: 'Let a batch of hooch sit for a month.' }, v_tat: { n: 'Permanent Record', d: 'Get a tattoo.' }, v_50: { n: 'The Other Store', d: 'Find 50 of the 1,000 items.' }, v_250: { n: 'Warehouse', d: 'Find 250 of the 1,000 items.' }, v_1000: { n: 'One of Everything', d: 'Find all 1,000 items.' } });
DT.jailFeats.push('v_first', 'v_make', 'v_brew', 'v_tat', 'v_50', 'v_250', 'v_1000');
const ViceBook = {
  s: null,
  load() { if (this.s) return this.s; let a = []; try { a = JSON.parse(localStorage.getItem(VICE_KEY) || '[]'); } catch (e) { a = []; } this.s = new Set((Array.isArray(a) ? a : []).filter(k => PODI[k] && PODI[k].vice)); return this.s; },
  mark(k) { const s = this.load(); if (s.has(k)) return; s.add(k); try { localStorage.setItem(VICE_KEY, JSON.stringify([...s])); } catch (e) { /* no storage */ } if (!this.quiet) Fun.pop('NEW: ' + PODI[k].n + '  (' + s.size + ' of 1,000)', true); if (PODI[k].contra) Fun.feat('v_first'); if (s.size >= 50) Fun.feat('v_50'); if (s.size >= 250) Fun.feat('v_250'); if (s.size >= 1000) Fun.feat('v_1000'); }
};
const ViceNow = { st: null };
{ const add0 = podAdd; podAdd = function (o, k, n) { add0(o, k, n); if (n > 0 && PODI[k] && PODI[k].vice && ViceNow.st && ViceNow.st.inv === o) ViceBook.mark(k); }; }
const viceIn = (o, hot) => Object.keys(o || {}).filter(k => PODI[k] && PODI[k].vice && (!hot || PODI[k].contra) && o[k] > 0);
const viceNeed = p => Object.keys(p.need || {}).map(k => (p.need[k] > 1 ? p.need[k] + ' ' : '') + PODI[k].n.toLowerCase()).join(', ');
const viceTime = h => h < 1 ? Math.round(h * 60) + ' min' : h < 48 ? h + (h === 1 ? ' hour' : ' hours') : Math.round(h / 24) + ' days';
/* ---------- what everyone else is holding: it changes daily ---------- */
{
  const deals0 = podDeals;
  podDeals = function (st, n) {
    const day = podClock(st).day; if (n.deals && n.dealDay === day) return n.deals; for (const k of viceIn(n.inv)) if (!n.keepV || !n.keepV[k]) delete n.inv[k];
    const out = deals0(st, n), r = new RNG(hashStr('vice' + n.id + ':' + day + ':' + st.seed)), mark = clamp(1.25 - st.respect / 150 - n.resp / 120, 0.75, 1.3), role = n.role, like = VICE_FAM.filter(f => f.who.includes(n.type) || (role === 'lou' && /deck|dice|slip/.test(f.id)) || role === 'quill'), cnt = role === 'quill' ? 6 : n.type === 'trader' ? 4 : 3;
    for (let i = 0; i < cnt; i++) { const f = r.chance(0.68) && like.length ? r.pick(like) : r.pick(VICE_FAM), k = r.pick(f.items), p = PODI[k]; if (out.some(d => d.give === k)) continue; const g = p.mat ? r.i(1, 3) : 1; let want = r.pick(['ramen', 'ramen', 'stamps', 'coffee']), wn = Math.max(1, Math.round(p.v * g * mark / PODI[want].v)); podAdd(n.inv, k, g); out.push({ give: k, gn: g, want, wn, contra: !!p.contra, vice: 1 }); }
    n.sold = 0; return out;
  };
}
/* ---------- the workbench ---------- */
(function () {
  const P = PodScene.prototype;
  const has = (st, p) => Object.keys(p.need).every(k => podN(st.inv, k) + podN(st.stash, k) >= p.need[k]);
  const take = (st, p) => { for (const k in p.need) { const a = Math.min(podN(st.inv, k), p.need[k]); if (a) podAdd(st.inv, k, -a); if (p.need[k] - a) podAdd(st.stash, k, -(p.need[k] - a)); } };
  const room = st => 6 + (st.hole2 ? 4 : 0);
  const age = (st, b) => (st.t - b.t0) / 60;
  P.vDone = function (b) { const st = this.st; if (!b.hooch) return age(st, b) >= b.h ? b.k : null; const f = PODI[b.k].vf; let q = -1; f.vars.forEach((v, i) => { if (age(st, b) >= v.h) q = i; }); return q < 0 ? null : f.items[PODI[b.k].b * f.vars.length + q]; };
  P.vMake = function (k) {
    const st = this.st, p = PODI[k]; st.brews = st.brews || []; if (!has(st, p)) return; take(st, p); const hooch = p.vf.id === 'hooch';
    if (p.hrs < 2) { st.t += Math.round(p.hrs * 60); podAdd(st.inv, k, 1); this.vMade(1); Snd.sfx('pickup'); Game.note(p.n + ', made by hand in ' + viceTime(p.hrs) + '.', 3); } else { st.brews.push({ k, t0: st.t, h: p.hrs, hooch }); Snd.sfx('box'); Game.note(hooch ? 'The bag goes to the back of the locker. Take it out whenever you like: the longer it sits, the better it is.' : p.n + ' is started. Ready in ' + viceTime(p.hrs) + ', and it keeps going while you do time.', 4.5); }
    if (Math.random() < 0.07) { st.heat = clamp(num(st.heat) + 5, 0, 100); Fun.pop('An officer slowed down outside your cell. Heat +5'); }
  };
  P.vMade = function (n) { const st = this.st; st.stats.made = num(st.stats.made) + n; if (st.stats.made >= 10) Fun.feat('v_make'); };
  P.workbench = function () {
    const st = this.st; st.brews = st.brews || [];
    const rows = () => { const ck = podClock(st), r = [{ label: 'Make something', sub: 'Pick from everything that can be made by hand.', act: () => this.vFams() }, { label: 'Use or enjoy something', sub: viceIn(st.inv, true).length + ' kinds of contraband in your pockets.', dis: viceIn(st.inv, true).length ? false : 'Your pockets are clean.', act: () => this.vUseMenu() },
      { label: 'Scrounge for parts', sub: 'An hour of laundry carts, bins and broken chairs. Twice a day.', right: (2 - num(st.day['scr' + ck.day])) + ' left', dis: num(st.day['scr' + ck.day]) >= 2 ? 'You have picked this place clean today.' : this.phase().id !== 'open' ? 'Not during count.' : false, act: () => this.vScrounge(ck) },
      { label: 'The contraband book', sub: 'Everything you have ever had your hands on.', right: ViceBook.load().size + ' of 1,000', act: () => this.vBook() }];
      if (!st.hole2) r.push({ label: 'Cut a hiding hole behind the locker', sub: 'Four more things on the go, and searches find half as much. Uses 2 chair splinter, 2 floor wax.', dis: podN(st.inv, 'm_wood') >= 2 && podN(st.inv, 'm_wax') >= 2 ? false : 'You need 2 chair splinter and 2 floor wax in your pockets.', act: () => { podAdd(st.inv, 'm_wood', -2); podAdd(st.inv, 'm_wax', -2); st.hole2 = 1; Snd.sfx('unlock'); Game.note('Slow, quiet work. You wax over the dust.', 3); } });
      r.push({ head: 'ON THE GO  ' + st.brews.length + ' OF ' + room(st) }); if (!st.brews.length) r.push({ label: 'Nothing in the locker yet', sub: 'Hooch, carvings and painted decks take days. They keep going while you do time.', act: () => {} });
      for (const b of st.brews) { const d = this.vDone(b), p = PODI[b.k], a = age(st, b); let sub, right; if (b.hooch) { const f = p.vf, nx = f.vars.find(v => v.h > a); sub = (d ? 'Take it now: worth ' + PODI[d].v + ' soups.' : 'Not drinkable yet.') + (nx ? ' Next stage in ' + viceTime(Math.max(1, Math.ceil(nx.h - a))) + '.' : ' As good as it gets.'); right = d ? 'TAKE' : Math.floor(a) + 'h'; } else { sub = d ? 'Finished.' : viceTime(Math.max(1, Math.ceil(b.h - a))) + ' to go.'; right = d ? 'TAKE' : Math.floor(a / b.h * 100) + '%'; }
        r.push({ label: b.hooch ? (d ? PODI[d].n : p.vf.bases[p.b].n + ' hooch, still working') : p.n, sub, right, dis: d ? false : 'Not ready yet.', act: () => { st.brews.splice(st.brews.indexOf(b), 1); podAdd(st.inv, d, 1); this.vMade(1); Snd.sfx('pickup'); if (b.hooch && a >= 720) Fun.feat('v_brew'); } }); }
      return r; };
    Game.push(podMenu('Workbench', rows, { w: 600, vis: 10, right: () => hhmm(podClock(st).m) }));
  };
  P.vScrounge = function (ck) { const st = this.st; st.day['scr' + ck.day] = num(st.day['scr' + ck.day]) + 1; st.t += 60; const got = {}; for (let i = 0; i < 7; i++) { const m = dtPick(VMAT); got[m.k] = num(got[m.k]) + 1; } const b0 = ViceBook.load().size; ViceBook.quiet = true; for (const k in got) podAdd(st.inv, k, got[k]); ViceBook.quiet = false; const nw = ViceBook.load().size - b0; if (nw) Fun.pop(nw + ' NEW IN THE BOOK  (' + (b0 + nw) + ' of 1,000)', true); Snd.sfx('box'); Game.note('You come back with ' + podList(got).toLowerCase() + '.', 5); if (Math.random() < 0.12) { st.heat = clamp(num(st.heat) + 8, 0, 100); Fun.pop('Somebody saw you in the laundry cart. Heat +8'); } };
  P.vFams = function () { const st = this.st; Game.push(podMenu('Make something', () => VICE_FAM.filter(f => !f.noMake && f.id !== 'mat').map(f => { const n = f.items.filter(k => has(st, PODI[k])).length; return { label: f.n, sub: f.d, right: n ? n + ' ready' : '', act: () => this.vBases(f) }; }), { w: 640, vis: 11 })); };
  P.vBases = function (f) { const st = this.st, L = f.vars.length; if (f.id === 'hooch') { return Game.push(podMenu('Start a batch', () => f.bases.map((b, i) => { const k = f.items[i * L], p = PODI[k]; return { label: b.n + ' hooch', sub: 'Needs ' + viceNeed(p) + '.', right: has(st, p) ? 'READY' : '', dis: !has(st, p) ? 'You need ' + viceNeed(p) + '.' : st.brews.length >= room(st) ? 'No room left in the locker.' : false, act: () => this.vMake(k) }; }), { w: 600, vis: 11, text: 'One batch, six stages: raw, three days, one week, two weeks, one month, ninety days.' })); }
    Game.push(podMenu(f.n, () => f.bases.map((b, i) => { const ks = f.items.slice(i * L, i * L + L), n = ks.filter(k => has(st, PODI[k])).length; return { label: b.n, sub: L + ' ways to make it, worth ' + PODI[ks[0]].v + ' to ' + PODI[ks[L - 1]].v + ' soups.', right: n ? n + ' ready' : '', act: () => Game.push(podMenu(b.n, () => ks.map(k => { const p = PODI[k]; return { label: p.n, sub: 'Needs ' + viceNeed(p) + '.  Takes ' + viceTime(p.hrs) + '.', right: 'Worth ' + p.v, dis: !has(st, p) ? 'You need ' + viceNeed(p) + '.' : p.hrs >= 2 && st.brews.length >= room(st) ? 'No room left in the locker.' : false, act: () => this.vMake(k) }; }), { w: 600, right: () => f.n })) }; }), { w: 560, vis: 11, text: f.d })); };
  P.vBook = function () { const s = ViceBook.load(); Game.push(podMenu('The contraband book', () => VICE_FAM.map(f => ({ label: f.n, sub: f.d, right: f.items.filter(k => s.has(k)).length + ' of ' + f.items.length, act: () => Game.push(podMenu(f.n, f.items.map(k => ({ label: s.has(k) ? PODI[k].n : '- - - - -', sub: s.has(k) ? 'Worth ' + PODI[k].v + (PODI[k].v === 1 ? ' soup.' : ' soups.') : PODI[k].need ? 'Can be made, or traded for.' : 'Only by trading, or lying around.', right: s.has(k) ? 'FOUND' : '', act: () => {} })), { w: 560, vis: 11 })) })), { w: 640, vis: 11, right: () => s.size + ' of 1,000' })); };
  P.vUseMenu = function () { const st = this.st; Game.push(podMenu('Contraband', () => viceIn(st.inv, true).sort((a, b) => PODI[b].v - PODI[a].v).map(k => ({ label: PODI[k].n, right: 'x' + st.inv[k], sub: VUSE[PODI[k].vf.use].d, act: () => { const r = VUSE[PODI[k].vf.use].f(this, st, k, PODI[k]); if (r === false) return; if (!viceIn(st.inv, true).length) Game.pop(); } })), { w: 560, vis: 11, right: () => 'Mood ' + Math.round(st.mood) })); };
  const mood = (st, n) => { st.mood = clamp(st.mood + n, 0, 100); }, eat = (st, k) => podAdd(st.inv, k, -1), M = (p, a, b) => Math.round(clamp(a + Math.sqrt(p.v) * b, 0, 45));
  const seen = (sc, st, h) => { const c = st.cos.find(q => q.t === st.me.t && Math.hypot(q.x - st.me.x, q.y - st.me.y) < 170); if (c) { st.heat = clamp(num(st.heat) + h, 0, 100); c.bub = { text: 'What is that?', t: 2.5 }; Fun.pop('An officer noticed. Heat +' + h); } };
  const daily = (st, k, what) => { const key = 'vu' + k + podClock(st).day; if (st.day[key]) { Fun.pop('You already ' + what + ' that today.'); return false; } st.day[key] = 1; return true; };
  const VUSE = {
    smoke: { d: 'Smoke it. Mood up, officers can smell it.', f: (sc, st, k, p) => { eat(st, k); const m = M(p, 4, 4); mood(st, m); st.health = clamp(num(st.health, 100) - 1, 5, 100); seen(sc, st, 8); Snd.sfx('sip'); Fun.pop('MOOD +' + m); } },
    hooch: { d: 'Drink it. Big mood, rough morning.', f: (sc, st, k, p) => { eat(st, k); const m = M(p, 8, 4); mood(st, m); st.health = clamp(num(st.health, 100) - (p.q === 0 ? 9 : 4), 5, 100); st.hang = podClock(st).day + 1; seen(sc, st, 14); Snd.sfx('sip'); Fun.pop('MOOD +' + m + (p.q === 0 ? '. That was not ready.' : '')); } },
    wake: { d: 'Drink it. A little mood, and you shake off being hurt.', f: (sc, st, k, p) => { eat(st, k); const m = M(p, 3, 2); mood(st, m); st.health = clamp(num(st.health, 100) + 4, 5, 100); Snd.sfx('sip'); Fun.pop('MOOD +' + m + '  HEALTH +4'); } },
    food: { d: 'Eat it before anyone smells it.', f: (sc, st, k, p) => { eat(st, k); const h = M(p, 8, 8), m = M(p, 3, 3); st.hunger = clamp(st.hunger + h, 0, 100); mood(st, m); Snd.sfx('sip'); Fun.pop('HUNGER +' + h + '  MOOD +' + m); } },
    read: { d: 'Read it. Once a day, and you keep it.', f: (sc, st, k, p) => { if (!daily(st, k, 'read')) return false; st.t += 20; const m = M(p, 3, 2); mood(st, m); Snd.sfx('page'); Fun.pop('MOOD +' + m); } },
    gear: { d: 'Switch it on. Once a day, and you keep it.', f: (sc, st, k, p) => { if (!daily(st, k, 'used')) return false; if (p.q === 0) { Snd.sfx('deny'); Fun.pop('It buzzes once and dies. It still sells.'); return; } const m = M(p, 3, 2.4); mood(st, m); seen(sc, st, 16); Snd.sfx('chime'); Fun.pop('MOOD +' + m); } },
    wear: { d: 'Put it on for the day. Mood and a little respect.', f: (sc, st, k, p) => { if (!daily(st, k, 'wore')) return false; const r = p.q >= 3 ? 2 : 1; mood(st, M(p, 2, 1.5)); st.respect += r; Snd.sfx('pickup'); Fun.pop('LOOKING SHARP  RESPECT +' + r); } },
    groom: { d: 'Use it. People stand a little closer.', f: (sc, st, k, p) => { eat(st, k); mood(st, M(p, 4, 2)); let n = 0; for (const q of st.people) if (q.t === st.me.t && q.met && Math.hypot(q.x - st.me.x, q.y - st.me.y) < 260) { q.resp += 1 + p.q; n++; } Snd.sfx('sip'); Fun.pop('YOU SMELL LIKE OUTSIDE' + (n ? '  ' + n + ' PEOPLE LIKE YOU MORE' : '')); } },
    art: { d: 'Put it on the shelf. Mood and respect, for good.', f: (sc, st, k, p) => { eat(st, k); st.shelf = num(st.shelf) + 1; const r = 2 + p.q; st.respect += r; mood(st, M(p, 4, 2)); Snd.sfx('box'); Game.note(p.n + ' goes on the shelf. ' + st.shelf + (st.shelf === 1 ? ' piece' : ' pieces') + ' up there now. Respect +' + r + '.', 3.5); } },
    charm: { d: 'Wear it. Anyone near you cools off.', f: (sc, st, k, p) => { if (!daily(st, k, 'wore')) return false; mood(st, 3 + p.q * 2); for (const q of st.people) if (q.t === st.me.t && num(q.anger) > 0) q.anger = Math.max(0, q.anger - 0.5 - p.q * 0.5); Snd.sfx('chime'); Fun.pop('FEELING LUCKY'); } },
    pass: { d: 'Show it to an officer. Brings the heat down.', f: (sc, st, k, p) => { eat(st, k); if (p.q === 0 && Math.random() < 0.25) { st.heat = clamp(num(st.heat) + 12, 0, 100); Snd.sfx('deny'); Fun.pop('"Whose handwriting is this?" Heat +12'); return; } const h = [10, 20, 40][p.q]; st.heat = Math.max(0, num(st.heat) - h); delete st.flags.noshop; Snd.sfx('page'); Fun.pop('HEAT -' + h); } },
    slip: { d: 'Cash it and see. Long shots pay the most.', f: (sc, st, k, p) => { eat(st, k); const odds = [0.5, 0.27, 0.14][p.q], pay = Math.round(p.v * [1.9, 3.4, 6.5][p.q]); if (Math.random() < odds) { podAdd(st.inv, 'ramen', pay); Snd.sfx('chime'); Fun.pop('IT CAME IN: +' + pay + ' SOUPS', true); } else { Snd.sfx('deny'); Fun.pop('Not today. The slip goes in the toilet.'); } } },
    ink: { d: 'Needs tattoo flash. Use the flash and it takes a cap of ink.', f: () => { Fun.pop('Use a piece of tattoo flash: it takes a cap of ink.'); return false; } },
    flash: { d: 'Wear it for good. Takes a cap of ink and two hours.', f: (sc, st, k, p) => { const inks = viceIn(st.inv, true).filter(q => PODI[q].vf.id === 'ink').sort((a, b) => PODI[a].v - PODI[b].v); if (!inks.length) { Snd.sfx('deny'); Fun.pop('You need a cap of ink.'); return false; } eat(st, k); podAdd(st.inv, inks[0], -1); st.t += 120; st.tats = (st.tats || []).concat(p.vf.bases[p.b].n); const r = 2 + p.q * 2; st.respect += r; st.health = clamp(num(st.health, 100) - 3, 5, 100); seen(sc, st, 12); Fun.feat('v_tat'); Snd.sfx('chime'); Game.note('The ' + p.vf.bases[p.b].n.toLowerCase() + ' takes two hours. You do not make a sound. Respect +' + r + '.', 4); } },
    bet: { d: 'Run a game with it. Better gear, better odds.', f: (sc, st, k, p) => { if (podN(st.inv, 'ramen') < 1) { Fun.pop('You have no soups to bet.'); return false; } if (!daily(st, k, 'ran a game with')) return false; const n = podN(st.inv, 'ramen'), win = 0.48 + p.q * 0.06, go = b => () => { Game.pop(); st.t += 30; if (Math.random() < win) { podAdd(st.inv, 'ramen', b); Snd.sfx('chime'); Fun.pop('YOU WIN ' + b + ' SOUPS', true); } else { podAdd(st.inv, 'ramen', -b); Snd.sfx('deny'); Fun.pop('You lose ' + b + ' soups.'); if (p.q === 3 && Math.random() < 0.3) { const a = st.people.find(q => q.t === st.me.t && q.act !== 'sleep'); if (a) { a.anger = 3; a.confCD = 4; Game.note(a.name + ' turns your ' + p.n.toLowerCase() + ' over in his hand. He knows.', 4); } } } };
      Game.push(podMenu('Run a game', [2, 5, 10, 20].map(b => ({ label: 'Put up ' + b + ' soups', dis: n < b ? 'You have ' + n + '.' : false, act: go(b) })), { w: 380, text: 'Your odds with ' + p.n.toLowerCase() + ': ' + Math.round(win * 100) + '%.' + (p.q === 3 ? ' If someone works it out, he will be angry.' : ''), onClose: () => { delete st.day['vu' + k + podClock(st).day]; } })); } },
    mat: { d: 'A part.', f: () => false }
  };
  // where you find it: the bunk, and your pockets
  const bk = P.bunk; P.bunk = function () { bk.call(this); const m = Game.ov[Game.ov.length - 1], st = this.st; if (!m || !m.rows) return; const n = (st.brews || []).filter(b => this.vDone(b)).length; m.rows.splice(1, 0, { label: 'Workbench', sub: 'Make, brew, use and keep contraband.' + (n ? ' ' + n + ' ready to take.' : ''), act: () => { Game.pop(); this.workbench(); } }); };
  const pk = P.pockets; P.pockets = function () { pk.call(this); const m = Game.ov[Game.ov.length - 1]; if (!m) return; const st = this.st, a = { label: 'Use contraband', sub: viceIn(st.inv, true).length + ' kinds on you.   Book: ' + ViceBook.load().size + ' of 1,000', act: () => { Game.pop(); if (viceIn(st.inv, true).length) this.vUseMenu(); else this.vBook(); } }; dtAddRows(m, r => [a].concat(r)); };
  // selling: anyone will buy, and people pay more for what they like
  const tr = P.trade;
  P.trade = function (n) {
    tr.call(this, n); const m = Game.ov[Game.ov.length - 1], st = this.st; if (!m || !m.rows || m.title !== 'Trade with ' + n.name) return;
    const mk = () => { const ks = viceIn(st.inv).sort((a, b) => PODI[b].v - PODI[a].v); if (!ks.length) return []; return [{ head: 'SELL HIM YOUR OWN   ' + (3 - num(n.sold)) + ' LEFT TODAY' }].concat(ks.map(k => { const p = PODI[k], f = p.vf.who.includes(n.type), pay = Math.max(1, Math.round(p.v * (f ? 1.15 : 0.75))); return { label: 'Sell ' + p.n, right: '+' + pay + (pay === 1 ? ' soup' : ' soups'), sub: f ? 'He wants this kind of thing.' : 'He will take it off your hands.', dis: num(n.sold) >= 3 ? 'He has spent what he is going to spend today.' : false, act: () => { n.sold = num(n.sold) + 1; podAdd(st.inv, k, -1); podAdd(st.inv, 'ramen', pay); podAdd(n.inv, k, 1); st.stats.trades++; n.resp += 1; Snd.sfx('box'); Fun.pop('SOLD: +' + pay + ' SOUPS', true); } }; })); };
    dtAddRows(m, r => r.concat(mk()));
  };
  const upd = P.update;
  P.update = function (dt) { const st = this.st; ViceNow.st = st; upd.call(this, dt); const ck = podClock(st); if (st.hang && ck.day >= st.hang && ck.m >= 390) { st.hang = 0; mood(st, -6); Game.note('Your head is a drum. Somebody is playing it.', 3); } };
  // ---------- officers find things ----------
  P.vSearch = function (rate, pockets) {
    const st = this.st, lost = []; const r = rate * (st.hole2 ? 0.5 : 1); if (pockets) for (const k of viceIn(st.inv, true)) if (Math.random() < 0.7) { lost.push(k); delete st.inv[k]; } for (const k of viceIn(st.stash, true)) if (Math.random() < r) { lost.push(k); delete st.stash[k]; }
    const b0 = (st.brews || []).length; st.brews = (st.brews || []).filter(b => Math.random() > r * (b.hooch ? 0.7 : 0.35)); const bl = b0 - st.brews.length; if (!lost.length && !bl) return 0;
    st.heat = clamp(num(st.heat) + 10, 0, 100); st.flags.writeups = num(st.flags.writeups) + 1; mood(st, -6); const names = lost.slice(0, 3).map(k => PODI[k].n.toLowerCase()).join(', ') + (lost.length > 3 ? ' and ' + (lost.length - 3) + ' more' : ''); Game.banner('They found contraband: ' + [names, bl ? bl + (bl === 1 ? ' thing' : ' things') + ' you were making' : ''].filter(Boolean).join(', and ') + '. Written up.', 'warn', 6); Snd.sting('bad'); return lost.length + bl;
  };
  const sk = P.shakedown; P.shakedown = function (ck) { const st = this.st, f = st.flags['shk' + ck.day]; sk.call(this, ck); if (!f && st.flags['shk' + ck.day]) this.vSearch(0.3, st.me.t === st.cell.t); };
  if (P.simDay) { const sd = P.simDay; P.simDay = function (d) { const r = sd.apply(this, arguments); if (Math.random() < 0.035) this.vSearch(0.3, false); return r; }; }
  const gh = P.goHole; if (gh) P.goHole = function () { for (const k of viceIn(this.st.inv, true)) delete this.st.inv[k]; return gh.apply(this, arguments); };
  const tf = P.transfer; if (tf) P.transfer = function () { const st = this.st; st.brews = []; st.hole2 = 0; for (const o of [st.inv, st.stash]) for (const k of viceIn(o, true)) if (Math.random() < 0.35) delete o[k]; return tf.apply(this, arguments); };
})();
if (DEBUG) window.__vice = { VICE, VICE_FAM, ViceBook, ViceNow, viceIn };
/* ==========================================================================
   THE LAW - DoingTime's charges, judge, lawyers, law library, motions, hearings,
   and the Inmate Handbook (a hundred rules of jail, played for laughs).
   A random charge is drawn from the hundred real-statute oddities in lawdata.js.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
const LAW = LAW_CHARGES.map((c, i) => ({ i, jur: c[0], t: c[1], max: c[2], cite: c[3], fl: c[4], note: c[5] }));
const LAW_CATS = { INTAKE: 'Intake', COUNT: 'Counts and schedule', MONEY: 'Money and the commissary', MAIL: 'Mail and phones', LEGAL: 'Legal stuff', HEALTH: 'Health', FOOD: 'Food', DISC: 'Discipline and searches', FACILITY: 'The building', PEOPLE: 'People' };
const LAW_JUDGES = ['Judge Beatrice Holloway-Pym', 'Judge Rufus T. Calloway', 'Judge Maxine Obuya-Bell', 'Judge Walter "Gavel" Pruitt', 'Judge Dolores Finch', 'Judge Harold Bumble, who has "seen it all, twice"', 'Judge Tamsin Okoro, who is also on the phone', 'Judge Gus Mendelbaum, here until his lunch'];
const LAW_LAWYERS = [
  { n: 'Dale Pruitt, public defender', s: 1, q: 'Dale has 212 other clients, and one of them is also named Dale. He is fairly sure you are not him.' },
  { n: 'Priya Venkataraman, public defender', s: 3, q: 'Priya arrives with a coffee, a banana and a folder labelled "YOU". She is awake. This is a good start.' },
  { n: 'Morty Glass, public defender', s: 2, q: 'Morty wears a tie with a sandwich on it. He says it is "just a regular tie".' },
  { n: 'Odessa Quinn, public defender', s: 4, q: 'Odessa reads the whole file in front of you. She says "huh" four times, which she says is a legal strategy.' },
  { n: 'Ferris Plunkett, public defender', s: 2, q: 'Ferris is mostly sure about the law. He is mostly sure about a lot of things.' },
  { n: 'Gloria Banerjee, public defender', s: 5, q: 'Gloria has never lost a case about stamps. She says it quietly, like a prayer.' }
];
const LAW_PRIVATE = { n: 'Dexter Hollis-Smythe, Esq. (private)', s: 5, q: 'Dexter has a pen that costs more than your bail. He clicks it. The click is billable.' };
const LAW_GENERIC = [
  ['They never gave you a speedy trial. Your case has been sitting longer than the fruit bowl in the clerk\'s office.', 'speedy trial'],
  ['The rule of lenity: if a law is unclear, it goes to the defendant. This law reads like a hostage note.', 'lenity'],
  ['Void for vagueness. The statute defines the crime using four words nobody can define, including "the".', 'vagueness'],
  ['No mens rea. They have to prove you meant it. You did not mean it. You did not even mean the stamp.', 'no intent'],
  ['Wrong venue. The crime happened in one county and they charged you in the one with the better parking.', 'venue'],
  ['Defective paperwork. Your charge sheet is signed "Dave" and has a coffee ring on the date.', 'bad paperwork'],
  ['Your lawyer slept through the preliminary hearing. Technically that is an issue. The snoring is in the transcript.', 'sleeping counsel'],
  ['Statute of limitations. You count the years on your fingers, then on a second pair of fingers. It is close.', 'limitations'],
  ['Excessive punishment. The Eighth Amendment frowns at this. It frowns in a very dignified way.', 'excessive sentence'],
  ['Lesser included offense. They could have charged you with something smaller and less embarrassing, and chose not to.', 'lesser offense'],
  ['Entrapment. The sting was run by a man in a fake moustache who offered you the thing four times.', 'entrapment'],
  ['Preemption. A bigger law says the smaller law is not the boss of you. You like this a lot.', 'preemption'],
  ['Jurisdiction. The arresting officer was 20 feet over the line. He was also on his lunch break, in uniform, at a fair.', 'jurisdiction'],
  ['First Amendment. You have the right to say a thing, and also to do a thing that looks a lot like saying it.', 'free speech'],
  ['Selective prosecution. Of 400 people who did this, they picked you. The other 399 had better hats.', 'selective prosecution'],
  ['Clerical error. The file says you were arrested on a day that does not exist. Wednesday the 32nd.', 'clerical error']
];
const LAW_SLIPS = ['The library will "get back to you".', 'The librarian takes your slip and files it under "later".', 'The slip goes into a box. The box goes into another box.'];

(function () {
  const P = PodScene.prototype, R = Math.random, cl = v => clamp(v, 0, 100), pick = a => a[Math.floor(R() * a.length)], ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const log = (st, t, d) => { const y = st.year; y.log.push({ d: d || y.cur, t }); if (y.log.length > 500) y.log.splice(0, y.log.length - 500); };
  const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
  const days = n => n + (n === 1 ? ' day' : ' days');
  const termText = n => n >= 36500 ? 'life' : n >= 365 && n % 365 === 0 ? (n / 365) + (n === 365 ? ' year' : ' years') : n >= 60 ? Math.round(n / 30) + ' months' : days(n);
  const L = st => st.year && st.year.law;

  /* the hundred in here with you are each in for one of the hundred charges, the way it should be */
  for (let i = 0; i < DT_CAST.length; i++) { const c = DT_CAST[i]; c.crime = lc(LAW[i % LAW.length].t); if (SURVIVORS[c.cid]) SURVIVORS[c.cid].bio = 'In for ' + c.crime + '. "' + c.quote + '"'; }

  /* ---------- the year runs on the term you were given ---------- */
  Year.relDay = function (y) {
    let r = (y.term || 365) + 1 - y.good + y.lost; if (y.law && y.law.out) r = Math.min(r, y.law.out); if (y.parole.state === 'granted') r = Math.min(r, y.parole.date); return Math.max(2, r);
  };
  const fx = (st, s, d, quiet) => {
    const y = st.year; for (const t of s.split(' ')) { if (!t) continue; const k = t[0], v = parseFloat(t.slice(1)); if (!v) continue;
      if (k === 'm') st.mood = cl(st.mood + v); else if (k === 'b') st.books = Math.max(0, st.books + v); else if (k === 'h') st.health = cl(num(st.health, 100) + v); else if (k === 'g') y.good += v; else if (k === 'l') y.lost += v; else if (k === 'r') st.respect = num(st.respect) + v; }
  };
  function ensure(st) {
    const y = st.year; if (!y || y.law) return; const c = LAW[Math.floor(R() * LAW.length)];
    y.law = { c: c.i, fin: [], slip: 0, auto: 0, hearing: null, cool: {}, deal: 0, out: 0, lv: 0, lvDay: 0, ret: 0, free: 0, seen: {}, fam: 0, arr: 1, judge: LAW_JUDGES[0], lawyer: LAW_LAWYERS[1], plea: '', won: 0 };
    y.term = num(y.term) || 365; y.lawOld = 1;
  }
  const fr = P.fresh;
  P.fresh = function (p) {
    const st = fr.call(this, p), y = st.year; if (!y || y.law) return st;
    const c = LAW[Math.floor(R() * LAW.length)], term = c.max >= 365 ? 365 : Math.max(30, Math.round(c.max * (0.6 + 0.4 * R())));
    y.term = term; y.parole.day = Math.max(8, Math.round(term / 2));
    y.law = { c: c.i, fin: [], slip: 0, auto: 0, hearing: null, cool: {}, deal: 0, out: 0, lv: 0, lvDay: ri(3, 5), ret: 0, free: 0, seen: {}, fam: 0, arr: 0, judge: pick(LAW_JUDGES), lawyer: pick(LAW_LAWYERS), plea: '', won: 0 };
    y.log[0] = { d: 1, t: 'Charged with ' + lc(c.t) + '. Sentenced to ' + termText(term) + '. Booked into County for intake.' };
    for (const r of LAW_RULES) if (r[1] === 'o') { y.law.seen[r[2]] = 1; fx(st, r[5], 1); y.log.push({ d: 1, t: 'Intake: ' + r[2] + '. ' + r[3] }); }
    this.yearRelease(st); return st;
  };
  const wl = (y) => { const c = LAW[y.law.c]; return c; };

  /* ---------- the arraignment ---------- */
  P.lawArraign = function () {
    const st = this.st, y = st.year, l = y.law, c = wl(y); l.arr = 1;
    const spk = [
      '"The defendant is charged with ' + lc(c.t) + '. Does the defendant understand that this is a real thing a real person wrote down?"',
      '"Ah. ' + c.t + '. I have not had one of these since I was a clerk. Bailiff, find me the book."',
      '"The people say you did it. I say I would like to be at lunch. Let us get through this together."'
    ];
    const flag = c.fl.includes('U') ? '\n\nSomething about this charge makes the prosecutor wince.' : c.fl.includes('N') ? '\n\nThe prosecutor looks up the law too, and then looks up the ceiling.' : '';
    const go = (what, txt, f) => () => { Game.pop(); l.plea = what; if (f) f(); Game.note(txt, 7); Snd.sfx('thud'); };
    Game.push(podMenu('Arraignment: The State vs. You', [
      { head: 'THE CHARGE' }, { label: c.t, sub: c.jur + (c.cite ? ', ' + c.cite : '') + '.  Up to ' + termText(c.max) + '.  You are sentenced to ' + termText(y.term) + '.', act: () => {} },
      { head: 'HOW DO YOU PLEAD?' },
      { label: 'Not guilty', sub: 'Gives you time to research the law. This is the plan.', act: go('not guilty', 'Not guilty. The judge writes "OK" on a napkin. Your lawyer is ' + l.lawyer.n + '.') },
      { label: 'Guilty, but with feelings', sub: 'Knocks 10 percent off your term. Closes the dismissal door.', act: go('guilty', 'The judge knocks 10 percent off. The door to dismissal is shut with a small, sad click.', () => { const cut = Math.round(y.term * 0.1); y.term -= cut; l.deal = 1; log(st, 'Pleaded guilty, with feelings. ' + days(cut) + ' off.'); }) },
      { label: 'No contest', sub: 'You say "I will not argue". The judge says "that is the spirit".', act: go('no contest', 'No contest. The judge nods the way a man nods at a small dog.') }
    ], { w: 640, vis: 9, text: l.judge + ' peers over the bench. ' + pick(spk) + flag }));
    log(st, 'Arraigned before ' + l.judge + '. Lawyer: ' + l.lawyer.n + '.');
  };
  const intro = P.intro;
  P.intro = function () { intro.call(this); const st = this.st; if (st.year && st.year.law && !st.year.law.arr) this.lawArraign(); };

  /* ---------- odds ---------- */
  const lawWeight = f => f.w * (f.sh ? 1 : 0.6);
  function odds(st, kind) {
    const y = st.year, l = y.law, c = wl(y); let w = 0, n = l.fin.length; for (const f of l.fin) w += lawWeight(f);
    const lawy = (l.ret ? LAW_PRIVATE : l.lawyer).s * 0.018 + (l.ret ? 0.05 : 0);
    if (kind === 'dismiss') return l.deal ? 0 : Math.min(0.88, 0.02 + w + lawy);
    if (kind === 'reduce') return Math.min(0.85, 0.2 + w * 0.6 + lawy);
    if (kind === 'habeas') return l.deal || n < 3 ? 0 : Math.min(0.6, 0.03 + w * 0.5 + lawy * 0.5);
    if (kind === 'clem') return y.clean < 20 ? 0 : Math.min(0.5, 0.04 + y.clean / 500 + (n >= 6 ? 0.04 : 0));
    return 0;
  }
  const word = p => p <= 0 ? 'Not available' : p < 0.08 ? 'Hopeless' : p < 0.22 ? 'Slim' : p < 0.42 ? 'Fair' : p < 0.65 ? 'Good' : 'Very good';

  /* ---------- the law library ---------- */
  function newFinding(st, src) {
    const y = st.year, l = y.law, c = wl(y), have = new Set(l.fin.map(f => f.id)); let f;
    if (!have.has('stat')) {
      const k = c.fl.includes('U') ? 'u' : c.fl.includes('N') ? 'n' : c.fl.includes('O') ? 'o' : 's';
      const t = 'You find the statute (' + (c.cite || c.jur) + '). The maximum is ' + termText(c.max) + '. ' + (k === 'u' ? 'PLOT TWIST: courts have thrown this law out as unconstitutional. This is your whole case. You do a small dance in the stacks.' : k === 'n' ? 'PLOT TWIST: ' + (c.note || 'it is almost never used') + '. This is a real argument, and a funny one.' : k === 'o' ? 'It is older than the stapler and has not been used since people wore wigs. The judge will have to be told it exists.' : 'It is a perfectly real law. You read it three times and it does not get better.');
      f = { id: 'stat', t, k, w: k === 'u' ? 0.46 : k === 'n' ? 0.3 : k === 'o' ? 0.18 : 0.05, lab: 'The statute' };
    } else {
      const rest = LAW_GENERIC.filter((g, i) => !have.has('g' + i)); if (!rest.length) return null; const g = pick(rest), i = LAW_GENERIC.indexOf(g);
      f = { id: 'g' + i, t: g[0], k: 'g', w: 0.07, lab: g[1] };
    }
    f.sh = 0; f.d = podClock(st).day; if (src) f.t = src + ' ' + f.t; l.fin.push(f); return f;
  }
  P.lawFind = function (src, quiet) {
    const st = this.st, f = newFinding(st, src); if (!f) { if (!quiet) Game.note('You have read every book. You now know more law than the judge, and he knows it.', 5); return null; }
    log(st, 'Law research: ' + f.lab + '.'); Fun.pop('FOUND: ' + f.lab.toUpperCase()); return f;
  };
  P.lawLibrary = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day;
    Game.push(podMenu('The law library', () => {
      const r = [];
      if (!l.slip) r.push({ label: 'Fill out a request slip (a "kite")', sub: 'The library gets back to you in one to three days.', act: () => { l.slip = d + ri(1, 3); Snd.sfx('paper'); Game.note(pick(LAW_SLIPS), 5); Game.pop(); this.lawLibrary(); } });
      else if (d >= l.slip) r.push({ label: 'Go to the law library', sub: 'Two hours with a book that has a chain on it.', act: () => { l.slip = 0; st.t += 120; Game.pop(); this.lawFind(); this.lawLibrary(); } });
      else r.push({ label: 'Your slip is in the box', sub: 'Back on day ' + l.slip + ' (' + Year.fmt(y, l.slip) + ').  Use Do time to wait.', act: () => {} });
      r.push({ label: 'Research on your routine: ' + (l.auto ? 'ON' : 'OFF'), sub: 'On days you skip, you file slips and read, about one finding every few days.', act: () => { l.auto = l.auto ? 0 : 1; } });
      r.push({ head: 'WHAT YOU HAVE FOUND   ' + l.fin.length + ' OF ' + (1 + LAW_GENERIC.length) });
      if (!l.fin.length) r.push({ label: 'Nothing yet.', sub: 'The first slip is the hardest.', act: () => {} });
      for (const f of l.fin) r.push({ label: f.lab, sub: f.t, right: f.sh ? 'LAWYER HAS' : '', act: () => {} });
      return r;
    }, { w: 700, vis: 11, text: 'Charge: ' + wl(y).t + '. You: "I am my own best lawyer." Everyone else: "Yeah, and that is the problem."' }));
  };

  /* ---------- motions and hearings ---------- */
  P.lawMotions = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day;
    const row = (kind, label, sub, fee, need) => {
      const p = odds(st, kind), cool = num(l.cool[kind]) > d, lock = l.hearing || cool || p <= 0 || (need && l.fin.length < need), fe = l.ret || l.free ? 0 : fee;
      return { label, sub: sub + (cool ? '  They said no. Try again after day ' + l.cool[kind] + '.' : '') + (l.hearing ? '  One at a time: a hearing is already set.' : ''), right: lock ? '' : word(p).toUpperCase() + (fe ? '  $' + fe : ''),
        dis: lock ? (p <= 0 && l.deal ? 'The plea deal closed this door.' : need && l.fin.length < need ? 'Needs ' + need + ' findings.' : kind === 'clem' && y.clean < 20 ? 'Needs 20 clean days.' : false) || (cool ? 'Too soon.' : l.hearing ? 'A hearing is already set.' : 'Not available.') : false,
        act: () => { if (st.books < fe) { Snd.sfx('deny'); Fun.pop('You need $' + fe + ' on your books.'); return; } st.books -= fe; l.hearing = { kind, day: d + ri(6, 12) }; log(st, 'Filed ' + ({ dismiss: 'a motion to dismiss', reduce: 'a motion to reduce the sentence', habeas: 'a habeas petition', clem: 'a clemency petition' })[kind] + '. Hearing on day ' + l.hearing.day + '.'); Snd.sfx('paper'); Game.pop(); Game.note('Filed. Hearing on ' + Year.fmt(y, l.hearing.day, true) + '. Do not be late. You are in jail. You will not be.', 6); } };
    };
    Game.push(podMenu('File a motion', () => [
      row('dismiss', 'Motion to dismiss', 'Throw the whole thing out. Needs your best research.', 5, 1),
      row('reduce', 'Reduce the sentence', 'A smaller number with the same words.', 5, 2),
      row('habeas', 'Habeas corpus', 'The big one. Latin for "have the body". It is you. You are the body.', 10, 3),
      row('clem', 'Ask for clemency', 'Beg the governor, politely and in writing.', 0, 0),
      { head: 'OR' },
      { label: 'Take the plea deal', sub: l.lv ? 'The prosecutor offers a quarter off the rest. No more dismissal. No more habeas.' : 'You need to talk to your lawyer first.', right: l.deal ? 'DONE' : '', dis: l.deal ? 'You already did.' : !l.lv ? 'See your lawyer first.' : false,
        act: () => { const cut = Math.round(Math.max(0, y.term - d) * 0.25); y.term -= cut; l.deal = 1; log(st, 'Took the plea deal. ' + days(cut) + ' off, door to dismissal shut.'); Game.pop(); Game.note('You sign. The prosecutor shakes your hand with two fingers. ' + days(cut) + ' off.', 6); } }
    ], { w: 640, vis: 9, text: 'Your lawyer: ' + (l.ret ? LAW_PRIVATE.n : l.lawyer.n) + (l.ret || l.free ? '. Filing is free when a lawyer files it.' : '. You file it yourself: the clerk charges a fee, and a look.') }));
  };
  P.lawHearing = function (auto) {
    const st = this.st, y = st.year, l = y.law, h = l.hearing; if (!h) return; const d = podClock(st).day, p = odds(st, h.kind), win = R() < p; l.hearing = null; l.cool[h.kind] = d + 14;
    const name = ({ dismiss: 'Motion to dismiss', reduce: 'Motion to reduce', habeas: 'Habeas corpus', clem: 'Clemency' })[h.kind];
    let end = '', text;
    if (win) {
      l.won++;
      if (h.kind === 'reduce') { const cut = Math.max(2, Math.round(Math.max(0, y.term - d) * (0.2 + R() * 0.15))); y.term -= cut; end = days(cut) + ' off your sentence.'; text = '"Granted," says the judge, in a voice that suggests it was a toss-up. ' + end; }
      else { l.out = d + 2; end = 'You are going home in two days, once the paperwork finds a pen.'; text = h.kind === 'clem' ? 'The governor pardons you. He also pardons a turkey, and gets the two photos mixed up. ' + end : '"Dismissed," says ' + l.judge + '. Somebody in the back goes "whoa". ' + end; Fun.feat('law_out'); }
      log(st, name + ' granted. ' + end); st.mood = cl(st.mood + 25); Snd.sfx('chime');
    } else {
      text = ({ dismiss: '"Denied," says ' + l.judge + ', who has already looked at the clock.', reduce: '"Denied." The judge says it in Latin to make it sound smarter.', habeas: '"Denied. And the body is ordered to stay where it is."', clem: 'The governor writes "no" on a sticky note. The sticky note is lovely.' })[h.kind] + ' You can try again after day ' + (d + 14) + '.';
      log(st, name + ' denied.'); st.mood = cl(st.mood - 8); Snd.sfx('deny');
    }
    if (!auto) Game.push(podMenu('The hearing: ' + name, [{ label: win ? 'Walk out, taller' : 'Walk out, with dignity', sub: 'Back to the tier.', act: () => Game.pop() }], { w: 600, text: text + '   (Your chances were ' + word(p).toLowerCase() + '.)' }));
  };

  /* ---------- your lawyer ---------- */
  P.lawyerVisit = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, lw = l.ret ? LAW_PRIVATE : l.lawyer; l.lv++; l.lvDay = 0; st.t += 30; log(st, 'Lawyer visit from ' + lw.n + '.', d);
    const done = () => { l.lvDay = d + ri(18, 26); };
    Game.push(podMenu('Attorney room: ' + lw.n, () => [
      { label: 'How is my case?', sub: 'Your lawyer, honestly.', act: () => { const p = Math.max(odds(st, 'dismiss'), 0); Game.note('"Dismissal odds: ' + word(p).toLowerCase() + '. ' + (l.fin.length < 3 ? 'Research more, please. I read slowly and bill quickly.' : l.deal ? 'The deal closed that door.' : 'You are doing real work. I almost wrote it down.') + '"', 8); } },
      { label: 'Hand over your research', sub: l.fin.filter(f => !f.sh).length + ' findings the lawyer has not seen. Shared ones count in full.', dis: l.fin.some(f => !f.sh) ? false : 'Nothing new to hand over.', act: () => { for (const f of l.fin) f.sh = 1; Game.note('"Wait, you found THIS? I will file it. I might even cite you."', 6); } },
      { label: 'File a motion through your lawyer', sub: 'No filing fee.', act: () => { l.free = 1; Game.pop(); done(); this.lawMotions(); } },
      { label: 'Ask about the plea deal', sub: 'A quarter off the rest, and the door to dismissal shuts.', dis: l.deal ? 'Taken.' : false, act: () => { Game.pop(); done(); this.lawMotions(); } },
      { label: l.ret ? 'You have a private lawyer' : 'Hire a private lawyer', sub: 'A retainer of $40. Dexter bills in six-minute chunks and in tears.', right: l.ret ? 'HIRED' : '$40', dis: l.ret ? false : st.books < 40 ? 'You need $40 on your books.' : false, act: () => { if (l.ret) return; st.books -= 40; l.ret = 1; Game.note('"Dexter Hollis-Smythe. Do not talk to anyone, not even your cellie. Especially not your cellie."', 7); log(st, 'Hired a private lawyer.'); } },
      { label: 'Leave', sub: 'The door buzzes. It has never once been on time.', act: () => { l.free = 0; done(); Game.pop(); } }
    ], { w: 660, vis: 8, text: lw.q }));
  };
  P.lawyerAuto = function (d) { const st = this.st, l = st.year.law; l.lv++; l.lvDay = d + ri(18, 26); for (const f of l.fin) f.sh = 1; log(st, 'Lawyer visit: they read your notes and said "huh".', d); };

  /* ---------- your case ---------- */
  P.lawCase = function () {
    const st = this.st, y = st.year, l = y.law, c = wl(y), d = podClock(st).day, lw = l.ret ? LAW_PRIVATE : l.lawyer;
    Game.push(podMenu('Your case', () => [
      { label: c.t, sub: c.jur + (c.cite ? ', ' + c.cite : '') + '.  Max ' + termText(c.max) + '.  You got ' + termText(y.term) + '.  Plea: ' + (l.plea || 'not yet entered') + '.', act: () => {} },
      { label: 'Law library', sub: l.fin.length + ' findings.' + (l.slip ? (d >= l.slip ? '  Your slip is back!' : '  Slip back on day ' + l.slip + '.') : ''), act: () => { Game.pop(); this.lawLibrary(); } },
      { label: 'File a motion', sub: l.hearing ? 'Hearing set for ' + Year.fmt(y, l.hearing.day, true) + '.' : 'Dismiss, reduce, habeas, clemency, or take a plea.', right: l.hearing ? 'DAY ' + l.hearing.day : '', act: () => { Game.pop(); this.lawMotions(); } },
      { label: 'Your lawyer: ' + lw.n, sub: l.lvDay ? 'Next visit around day ' + l.lvDay + '.' : 'Visit pending.', act: () => {} },
      { label: 'Request a lawyer visit', sub: 'Mail a note. They come in two to four days.', dis: l.lvDay && l.lvDay <= d + 4 ? 'Already coming.' : false, act: () => { l.lvDay = d + ri(2, 4); Game.note('You mail a note. The lawyer gets it between a lunch and a nap.', 5); Game.pop(); this.lawCase(); } },
      { label: 'The Inmate Handbook', sub: Object.keys(l.seen).length + ' of 100 rules seen.', act: () => { Game.pop(); this.lawHandbook(); } }
    ], { w: 680, vis: 8, text: 'Judge: ' + l.judge + '.  Day ' + d + ' of ' + (Year.relDay(y) - 1) + '.' + (l.out ? '  Dismissed. Going home on day ' + l.out + '.' : '') }));
  };

  /* ---------- the Inmate Handbook: the hundred rules ---------- */
  P.lawHandbook = function () {
    const st = this.st, l = st.year.law;
    Game.push(podMenu('The Inmate Handbook', () => Object.keys(LAW_CATS).map(k => {
      const rs = LAW_RULES.filter(r => r[0] === k), n = rs.filter(r => l.seen[r[2]]).length;
      return { label: LAW_CATS[k], sub: n + ' of ' + rs.length + ' rules seen.', right: n === rs.length ? 'DONE' : '', act: () => { Game.pop(); this.lawHandbookCat(k); } };
    }).concat([{ label: 'Back', act: () => { Game.pop(); this.lawCase(); } }]), { w: 560, vis: 11, text: 'A hundred rules of jail, none of which you were told. Some are standing conditions. The rest are things that happen to you on the way through the year, and each one you see gets added here.' }));
  };
  P.lawHandbookCat = function (k) {
    const st = this.st, l = st.year.law;
    Game.push(podMenu(LAW_CATS[k], () => LAW_RULES.filter(r => r[0] === k).map(r => ({ label: l.seen[r[2]] ? r[2] : '???', sub: l.seen[r[2]] ? r[3] : 'You have not run into this one yet.', right: r[1] === 'o' ? 'INTAKE' : r[1] === 'r' ? 'ALWAYS' : '', act: () => {} })).concat([{ label: 'Back', act: () => { Game.pop(); this.lawHandbook(); } }]), { w: 760, vis: 11 }));
  };
  /* what actually happens: every dawn the Handbook rolls its dice */
  const led = P.yearLedger;
  P.yearLedger = function (d) {
    led.call(this, d); const st = this.st, y = st.year, l = y.law; if (!l) return;
    for (const r of LAW_RULES) if (r[1] === 'r') { l.seen[r[2]] = 1; fx(st, r[5], d); }
    let n = 0; const order = LAW_RULES.filter(r => r[1] === 'd').sort(() => R() - 0.5);
    for (const r of order) if (n < 2 && R() < r[4] * 1.6) {
      n++; fx(st, r[5], d); const first = !l.seen[r[2]]; l.seen[r[2]] = 1; log(st, r[2] + ': ' + r[3], d);
      if (first && !this._skip && Game.scene === this) Game.note('HANDBOOK: ' + r[2] + '. ' + r[3], 6);
    }
    if (l.auto && !l.slip) l.slip = d + ri(1, 3);
    if (l.auto && l.slip && d >= l.slip && !l.hearing && l.fin.length < 1 + LAW_GENERIC.length) { l.slip = 0; const f = newFinding(st); if (f) log(st, 'You researched the law on your own time: ' + f.lab + '.', d); }
    if (l.out && d >= l.out) { /* dismissal takes effect through relDay */ }
    if (l.lvDay === 0 && l.lv === 0) l.lvDay = d + 3;
  };
  const dtm = P.doTime; P.doTime = function (k) { this._skip = 1; try { dtm.call(this, k); } finally { this._skip = 0; } };

  /* ---------- the hooks into Year mode ---------- */
  const de = P.dueEvent;
  P.dueEvent = function (d) {
    const ev = de.call(this, d); if (ev) return ev; const l = L(this.st); if (!l) return null;
    if (l.hearing && d >= l.hearing.day) return 'hearing'; if (l.lvDay && d >= l.lvDay) return 'lawyer'; return null;
  };
  const ae = P.autoEvent;
  P.autoEvent = function (ev, d) { if (ev === 'hearing') return this.lawHearing(true); if (ev === 'lawyer') return this.lawyerAuto(d); return ae.call(this, ev, d); };
  const ne = P.nextEvents;
  P.nextEvents = function (d) { const r = ne.call(this, d), l = L(this.st); if (l && l.hearing) r.push([l.hearing.day, 'Court hearing']); if (l && l.lvDay) r.push([l.lvDay, 'Lawyer visit']); return r.filter(e => e[0] >= d).sort((a, b) => a[0] - b[0]); };
  const up = P.update;
  P.update = function (dt) {
    up.call(this, dt); const st = this.st; if (Game.scene !== this || !L(st)) return; const l = L(st), ck = podClock(st), ph = this.phase();
    if (Game.ov.length || st.seg || st.inf || st.me.t > 6 || ph.id !== 'open' || ck.m < 600 || (this.curVisit && this.curVisit())) return;
    if (l.hearing && ck.day >= l.hearing.day) this.lawHearing(); else if (l.lvDay && ck.day >= l.lvDay && ck.day > 2) this.lawyerVisit();
  };
  // menus: Your year, and the pause menu
  const yb = P.yearBook;
  P.yearBook = function () { yb.call(this); const m = Game.ov[Game.ov.length - 1]; if (!m || !m.rows || !L(this.st)) return; dtAddRows(m, r => [{ label: 'Your case', sub: 'The charge, the law library, motions, your lawyer, the Handbook.', act: () => { Game.pop(); this.lawCase(); } }].concat(r)); };
  const pm = P.pauseMenu;
  P.pauseMenu = function () {
    pm.call(this); const m = Game.ov[Game.ov.length - 1]; if (!m || !Array.isArray(m.rows) || !L(this.st)) return;
    const i = m.rows.findIndex(r => r.label === 'Your year'); m.rows.splice(i < 0 ? 1 : i + 1, 0, { label: 'Your case', sub: 'Research the law, file motions, see your lawyer. The way out is paper.', act: () => { Game.pop(); this.lawCase(); } });
  };
  // visits: family can look things up for you
  const vt = P.visitTalk;
  P.visitTalk = function (v) {
    vt.call(this, v); const st = this.st, m = Game.ov[Game.ov.length - 1]; if (!L(st) || !m || !m.rows) return;
    dtAddRows(m, r => { if (v.used && !v.used.law && 5 - v.topics > 0) r = r.concat([{ label: 'Ask them to look up the law', sub: 'They go to a real library. With internet.', act: () => {
      v.used.law = 1; v.topics++; st.t += 10; const who = st.outside[v.k], l = L(st); l.fam++; const f = this.lawFind(who.name + ' went to the library and wrote this on a napkin:', true);
      Game.note(f ? '"I wrote it down. I ate half the napkin because I was nervous." Done: a new finding.' : '"I looked and looked. I think you know it all now."', 7); who.bond = clamp(who.bond + 3, 0, 100); } }]); return r; });
  };
})();
/* ==========================================================================
   THE BREAKOUT (day 120), TRUSTEE STATUS, THE ROADSIDE TRASH CREW and
   THE HOOCH RECIPE BOOK (100 recipes). Produced by Jack Orville Rose Jr
   ========================================================================== */
Object.assign(FUN_FEATS, {
  law_out: { n: 'Paper Beats Rock', d: 'Get out by winning in court.' }, escape: { n: 'The Great Escape (Yours)', d: 'Break out and make it.' }, trusty: { n: 'Trusted With Scissors', d: 'Become a trustee.' },
  trash: { n: 'Highway Hero', d: 'Work ten roadside trash shifts.' }, hooch100: { n: 'Sommelier of the Tier', d: 'Know twenty-five hooch recipes.' }
});
DT.jailFeats.push('law_out', 'escape', 'trusty', 'trash', 'hooch100');
const HB_BASES = ['Orange', 'Apple', 'Grape', 'Peach', 'Pineapple', 'Cherry', 'Mixed Berry', 'Fruit Cocktail', 'Lemon', 'Cranberry', 'Raisin', 'Pear', 'Plum', 'Banana', 'Tomato', 'Ketchup', 'Honey Bun', 'Maple', 'Ginger', 'Root Beer'];
const HB_JOKES = ['Tastes like a sunrise that lost a fight.', 'The bag puffs up like a proud pigeon.', 'Smells like grapes that have seen things.', 'Sweet, then sour, then a long hallway of regret.', 'Pineapple was a bold choice, and the bag knows it.', 'Cherry, cough syrup and confidence.', 'Berries, hope and a rubber glove.', 'A can of fruit cocktail, reborn.', 'Lemon says "ow" for you.', 'Tart enough to file a complaint.', 'Raisins that were once grapes and are now the boss.', 'Pear-fect. Do not tell anyone you said that.', 'Plum, a word that is funnier every day.', 'The banana has been mashed into silence.', 'Tomato. Do not ask. It is a legal recipe.', 'Ketchup. Please. Go away. It works though.', 'Honey bun, bread heel and a prayer.', 'Maple, the one the guards almost like.', 'Ginger gives it a kick. The kick has a lawyer.', 'Root beer, which is somehow the worst idea and the best.'];
const HB_STYLES = [
  { n: 'Sunday {b}', h: 72, v: 3, c: 1, x: 'two cups of juice, a sugar packet, a bread heel, and warm water from the sink' },
  { n: '{b} Back-Tier', h: 168, v: 5, c: 2, x: 'the same, plus a ketchup packet for "color" and a sock to strain it, a clean one, mostly' },
  { n: 'Lights-Out {b}', h: 336, v: 8, c: 3, x: 'a double batch hidden behind the toilet, in a bag inside a bag inside a bag' },
  { n: "The Warden's {b} Mistake", h: 720, v: 13, c: 4, x: 'a month of patience, a towel to keep it warm, and the nerve to open it' },
  { n: "Grandpa's {b} Reserve", h: 1440, v: 22, c: 5, x: 'ninety days, a locker nobody checks, and a promise you will not tell your mother' }
];
const HB_PUNORD = {};
const HB_RECIPES = []; for (let s = 0; s < HB_STYLES.length; s++) for (let b = 0; b < HB_BASES.length; b++) { const S = HB_STYLES[s], B = HB_BASES[b]; HB_RECIPES.push({ i: HB_RECIPES.length, n: S.n.replace('{b}', B), h: S.h, v: S.v + (b % 4), c: S.c, s, b, t: B.toLowerCase() + ', ' + S.x + '. ' + HB_JOKES[b] }); }
(function () {
  const P = PodScene.prototype, R = Math.random, cl = v => clamp(v, 0, 100), pick = a => a[Math.floor(R() * a.length)], ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const log = (st, t, d) => { const y = st.year; y.log.push({ d: d || y.cur, t }); if (y.log.length > 500) y.log.splice(0, y.log.length - 500); };
  const LL = st => st.year && st.year.law;
  const ESC = LAW_ESCAPES;
  const room = st => 6 + (st.hole2 ? 4 : 0);

  /* ---------- the breakout: four months in, someone comes to you ---------- */
  const BO_STAGES = [
    { t: 'Stage one: out of the cell. The door "forgets" to lock. Your cellie coughs a signal. It is the cough of a man who has never been to a play.', a: [['Sneak out low and slow', 0.05], ['Trust the "distraction" in the next cell', 0]] },
    { t: 'Stage two: the hard part. It is time to do the {n}. The plan says one thing. Your heart says a rhyming thing.', a: [['Follow the plan exactly', 0.05], ['Improvise. Confidently', null]] },
    { t: 'Stage three: outside! There is grass, and a dog, and a surprising amount of sky. Somewhere, a siren is warming up.', a: [['Run toward the lights', 0], ['Hide in the bushes until morning', 0.04]] }
  ];
  function boStart(st, d) {
    const l = LL(st), e = pick(ESC), who = pick(DT_CAST); l.bo = { id: ESC.indexOf(e), who: who.short, state: 'wait', night: 0, ready: 0, did: {} }; return { e, who };
  }
  P.boBrief = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, { e, who } = boStart(st, d);
    log(st, who + ' pulled you aside about a breakout.', d);
    Game.push(podMenu('Psst. Over here.', [
      { label: 'I am in', sub: 'Tonight is not the night. The night is a week away. You prepare.', act: () => { Game.pop(); l.bo.state = 'joined'; l.bo.night = d + 7; log(st, 'Joined the breakout: the ' + e[0] + '.', d); Game.note('"Good. Seven days. Gather supplies, scout the route, bribe somebody. Look natural. You do not look natural."', 8); } },
      { label: 'No thanks, I have a whole thing going on', sub: 'The plan happens without you. Probably.', act: () => { Game.pop(); l.bo.state = 'declined'; Game.note('"Your loss, pal. Do not come asking for a ride."', 5); } },
      { label: 'Tell an officer', sub: 'Ten days of good time. The tier will know. Tiers always know.', act: () => { Game.pop(); l.bo.state = 'snitched'; y.good += 10; st.respect = num(st.respect) - 15; st.mood = cl(st.mood - 8); log(st, 'Told an officer about the breakout. +10 days good time. The tier is not talking to you.', d); Game.note('The officer shakes your hand with two fingers. +10 days of good time. Nobody will share a table with you for a week.', 8); } }
    ], { w: 680, vis: 6, text: who + ' sidles up, looking at a wall like it is a menu. "I am doing the ' + e[0] + ' (' + e[1] + '). ' + e[2] + ' I need one more guy. You in?"' }));
  };
  const readyOdds = l => Math.min(0.95, 0.5 + 0.06 * l.bo.ready);
  P.boPrep = function () {
    const st = this.st, y = st.year, l = y.law, b = l.bo, d = podClock(st).day, e = ESC[b.id], step = (k, label, sub, cost, hrs, ok) => ({ label, sub, right: b.did[k + d] ? 'DONE TODAY' : cost || '', dis: b.did[k + d] ? 'Once a day. You are not THAT sneaky.' : ok === false ? 'You cannot afford it.' : false, act: () => { b.did[k + d] = 1; st.t += hrs || 0; b.ready = Math.min(6, b.ready + 1); Snd.sfx('pickup'); Game.pop(); this.boPrep(); } });
    Game.push(podMenu('The breakout: ' + e[0], () => [
      step('sup', 'Gather supplies', 'Three soups of "supplies". Nobody asks what for.', '3 soups', 30, podN(st.inv, 'ramen') >= 3 ? true : false),
      step('sco', 'Scout the route', 'Walk past the same door four times and look at the ceiling.', '90 minutes', 90),
      step('bri', 'Bribe a guard', 'Fifteen dollars to someone who "was not looking anyway".', '$15', 10, st.books >= 15 ? true : false),
      step('nch', 'Practice your nonchalant face', 'You practice looking bored. You look like a man holding a secret in his mouth.', '30 minutes', 30),
      step('pln', 'Go over the plan one more time', e[2], '', 20),
      { label: 'Readiness: ' + b.ready + ' of 6', sub: 'Odds of each stage tonight: about ' + Math.round(readyOdds(l) * 100) + ' percent. Night is on day ' + b.night + '.', act: () => {} }
    ].map(r => { if (r.label === 'Gather supplies' && !r.dis) { const a = r.act; r.act = () => { podAdd(st.inv, 'ramen', -3); a(); }; } if (r.label === 'Bribe a guard' && !r.dis) { const a = r.act; r.act = () => { st.books -= 15; if (R() < 0.15) { st.heat = clamp(num(st.heat) + 12, 0, 100); Fun.pop('The guard took the money and laughed. Heat +12'); } a(); }; } return r; }), { w: 700, vis: 8, text: 'The ' + e[0] + ' (' + e[1] + '): ' + e[2] }));
  };
  P.boNight = function (auto) {
    const st = this.st, y = st.year, l = y.law, b = l.bo, d = podClock(st).day, e = ESC[b.id]; b.state = 'done';
    const fin = (win) => {
      if (win) { y.escaped = 1; l.out = d + 1; Fun.feat('escape'); log(st, 'YOU ESCAPED. The ' + e[0] + ' worked.', d); st.mood = 100; Snd.sfx('chime'); }
      else { y.term = num(y.term, 365) + 45; y.lost += 15; st.mood = cl(st.mood - 25); st.respect = num(st.respect) + 2; log(st, 'Caught during the breakout. 45 days added.', d); Snd.sfx('deny'); }
    };
    if (auto) { let ok = true; for (let i = 0; i < 3; i++) if (R() > readyOdds(l) - 0.06) ok = false; fin(ok); return; }
    const stage = i => {
      if (i === 3) { fin(true); Game.push(podMenu('YOU WIN', [{ label: 'Walk away from the building, slowly, with your head up', act: () => Game.pop() }], { w: 660, text: 'You made it out. There is a bus stop. There is a bench. It is the best bench in the world. Your own version of the ' + e[0] + ' (' + e[1] + ') is now a story the tier tells for years, and you win the game. A judge somewhere is furious about the paperwork. Produced by Jack Orville Rose Jr.' })); return; }
      const S = BO_STAGES[i];
      Game.push(podMenu('Breakout night, stage ' + (i + 1) + ' of 3', S.a.map(a => ({ label: a[0], sub: a[1] === null ? 'Could be genius. Could be a disaster.' : a[1] > 0 ? 'Safer.' : 'Neutral.', act: () => {
        Game.pop(); const dd = a[1] === null ? (R() < 0.5 ? 0.14 : -0.16) : a[1], p = Math.max(0.1, Math.min(0.95, readyOdds(l) + dd));
        if (R() < p) { Snd.sfx('pickup'); stage(i + 1); } else { fin(false); Game.push(podMenu('CAUGHT', [{ label: 'Walk back, with a blanket', act: () => Game.pop() }], { w: 620, text: pick(['A flashlight finds you. "Nice try," says the officer, kindly.', 'The siren goes. The siren is very proud of itself.', 'Your cellie sold you out for a honey bun.', 'You trip on something. It is the same something every time.']) + ' Caught. 45 days added, 15 good days lost. Your cellie says "I told you to practice the face."' })); }
      } })), { w: 680, vis: 6, text: S.t.replace('{n}', e[0]) + '  (Readiness ' + b.ready + '. Stage odds about ' + Math.round(readyOdds(l) * 100) + '%.)' }));
    };
    stage(0);
  };

  /* ---------- trustee ---------- */
  P.trusteeMenu = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, t = l.tr = l.tr || { s: 'none', day: 0, retry: 0, f0: 0 };
    const shifts = y.job ? num(y.job.shifts) : 0, okClean = y.clean >= 45, okJob = shifts >= 15, okWait = num(t.retry) <= d;
    Game.push(podMenu('Trustee status', [
      { label: t.s === 'trusty' ? 'You ARE a trustee' : t.s === 'pending' ? 'Review on day ' + t.day : 'Apply to be a trustee', sub: t.s === 'trusty' ? 'Two dollars a day, extra good time, and the keys to the supply closet (just the closet).' : t.s === 'pending' ? 'The committee meets. It has four members and one stapler.' : 'The committee asks if you can be trusted. You say "yes" in your most trustworthy voice.',
        right: t.s === 'trusty' ? 'TRUSTY' : '', dis: t.s === 'trusty' || t.s === 'pending' ? false : !okClean ? 'Needs 45 clean days (you have ' + y.clean + ').' : !okJob ? 'Needs 15 job shifts (you have ' + shifts + ').' : !okWait ? 'They said no. Try again on day ' + t.retry + '.' : false,
        act: () => { if (t.s === 'none' || t.s === 'denied') { t.s = 'pending'; t.day = d + 7; log(st, 'Applied for trustee status.'); Game.pop(); Game.note('Application filed. The committee reviews it on ' + Year.fmt(y, t.day, true) + '. Wear a clean shirt, if you own one.', 6); } } },
      { head: 'WHAT IT TAKES' }, { label: '45 days without a ticket', right: okClean ? 'OK' : y.clean + '/45', act: () => {} }, { label: '15 shifts at a job', right: okJob ? 'OK' : shifts + '/15', act: () => {} },
      { head: 'WHAT YOU GET' }, { label: '$2 a day on your books, and more good time', sub: 'One extra day of good time every eight days. A trustee also gets first pick on the trash crew.', act: () => {} },
      { label: 'What you lose it for', sub: 'Any fight. The committee has a very short list and you are on the front of it.', act: () => {} }
    ], { w: 660, vis: 9, text: 'A trustee is an inmate the staff trusts to carry the keys to nothing important. It is an honor. They have a certificate and a binder.' }));
  };
  P.trusteeReview = function (auto) {
    const st = this.st, y = st.year, t = LL(st).tr, d = podClock(st).day, p = Math.min(0.9, 0.5 + y.clean / 300 + (y.job ? 0.05 : 0)), win = R() < p;
    if (win) { t.s = 'trusty'; t.f0 = num(y.stats.fights); t.since = d; Fun.feat('trusty'); log(st, 'Made trustee.', d); st.mood = cl(st.mood + 15); }
    else { t.s = 'denied'; t.retry = d + 21; log(st, 'Trustee committee said no. Try again in three weeks.', d); st.mood = cl(st.mood - 6); }
    if (!auto) Game.push(podMenu('The trustee committee', [{ label: win ? 'Accept the certificate' : 'Leave, with your head high and your hands empty', act: () => Game.pop() }], { w: 600, text: win ? 'The chairman hands you a certificate and a pen that works. "Do not lose either." You hold the pen like a trophy.' : 'The chairman says "not yet" in the tone of a man who has said it to many. Try again in three weeks.' }));
  };

  /* ---------- the roadside trash crew ---------- */
  const FINDS = [['A shoe. Just one. You wonder about the other.', 'm1'], ['A tire. A WHOLE tire. The crew cheers.', 'm2'], ['A wallet with $9 and a note: "KEEP IT". You turn it in. +1 good day.', 'm3 g1'], ['A toddler waves at you from a car. You wave back like the Queen.', 'm5'], ['A dollar blown against a fence. Lucky.', 'b1 m1'], ['A nice hat. The supervisor says no. You say yes with your face.', 'm1'], ['A snake. The whole crew becomes very polite to it.', 'm-1'], ['A mattress. On the highway. Do not ask.', 'm1'], ['A sandwich in a bag. Nobody eats it. Everybody looks at it.', 'm1'], ['A sunburn. Bring a hat next time.', 'h-2'], ['A kind man hands out lemonade over the fence. Best day of the month.', 'm6 h1'], ['A single flip-flop with a dolphin on it. Your new friend.', 'm2'], ['A chicken. It escapes. It is better at it than most.', 'm3'], ['An hour of air, trees and not hearing "COUNT".', 'm4 h1']];
  P.crewMenu = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day; l.cr = l.cr || { on: 0, n: 0 };
    Game.push(podMenu('Roadside trash crew', [
      { label: l.cr.on ? 'You are on the crew. Quit?' : 'Sign up for the crew', sub: l.cr.on ? 'Quit and stay home with the TV and the count.' : 'Two mornings a week. Orange vest. Grabber stick. State sunshine. $1 a shift and a bag lunch.', right: l.cr.on ? 'ON' : '', dis: !l.cr.on && d < 8 ? 'You have to be here a week first, and know where the bathroom is.' : false, act: () => { l.cr.on = l.cr.on ? 0 : 1; log(st, l.cr.on ? 'Signed up for the roadside trash crew.' : 'Quit the roadside trash crew.'); Game.pop(); this.crewMenu(); } },
      { label: 'Shifts worked: ' + l.cr.n, sub: 'Ten shifts earns the Highway Hero badge. A trustee also earns an extra day of good time every third shift.', act: () => {} }
    ], { w: 640, vis: 6, text: 'Out of the building! You wear an orange vest and carry a stick with a claw. A man in a truck waves at you like you are the parade.' }));
  };

  /* ---------- the hooch recipe book ---------- */
  function know(st) { const l = LL(st); if (!l.rk) { l.rk = []; const pool = HB_RECIPES.filter(r => r.s === 0).sort(() => R() - 0.5).slice(0, 6); for (const r of pool) l.rk.push(r.i); } return l.rk; }
  P.hoochBook = function () {
    const st = this.st, y = st.year, l = y.law, d = podClock(st).day, rk = know(st); st.recs = st.recs || []; const age = b => (st.t - b.t0) / 60;
    Game.push(podMenu('Hooch recipe book', () => {
      const r = [], full = (st.brews || []).length + st.recs.length >= room(st);
      r.push({ head: 'IN THE LOCKER  ' + ((st.brews || []).length + st.recs.length) + ' OF ' + room(st) });
      if (!st.recs.length) r.push({ label: 'No recipe batches going', sub: 'Start one below. They keep going while you do time.', act: () => {} });
      for (const b of st.recs.slice()) { const rc = HB_RECIPES[b.r], ready = age(b) >= rc.h; r.push({ label: rc.n, sub: ready ? 'Ready. Sell it to the tier for ' + rc.v + ' soups or drink it.' : 'Ready in about ' + Math.max(1, Math.ceil((rc.h - age(b)) / 24)) + ' day(s).', right: ready ? 'READY' : '', dis: ready ? false : 'Not ready yet.', act: () => { st.recs.splice(st.recs.indexOf(b), 1); podAdd(st.inv, 'ramen', rc.v); Snd.sfx('chime'); Game.note(rc.n + ' sold: +' + rc.v + ' soups.', 3); Game.pop(); this.hoochBook(); } }); if (ready) r.push({ label: '    Drink it instead', sub: 'Big mood. Rough morning.', act: () => { st.recs.splice(st.recs.indexOf(b), 1); st.mood = cl(st.mood + 8 + rc.s * 3); st.health = cl(num(st.health, 100) - 3 - rc.s); st.hang = d + 1; Snd.sfx('chime'); Game.note('You drink the ' + rc.n + '. It tastes like victory and a little like a lunchbox.', 5); Game.pop(); this.hoochBook(); } }); }
      r.push({ head: 'RECIPES YOU KNOW  ' + rk.length + ' OF 100' });
      r.push({ label: 'Ask around for a recipe', sub: 'Costs one soup. Somebody on the tier always has a cousin with a method.', dis: d === num(l.askDay) ? 'Once a day. Everyone is tired of your questions.' : podN(st.inv, 'ramen') < 1 ? 'You need a soup.' : rk.length >= 100 ? 'You know them all. You are the tier\'s sommelier.' : false, act: () => { l.askDay = d; podAdd(st.inv, 'ramen', -1); const un = HB_RECIPES.filter(x => !rk.includes(x.i)), nw = pick(un.filter(x => x.s <= 1 + Math.floor(d / 60)).length ? un.filter(x => x.s <= 1 + Math.floor(d / 60)) : un); rk.push(nw.i); if (rk.length >= 25) Fun.feat('hooch100'); Game.note('A man leans in: "The ' + nw.n + '. Never write it down." You write it down.', 6); Game.pop(); this.hoochBook(); } });
      for (const x of HB_RECIPES) if (rk.includes(x.i)) { const ok = podN(st.inv, 'ramen') >= x.c; r.push({ label: x.n, sub: x.c + ' soups. Ready in ' + (x.h >= 48 ? Math.round(x.h / 24) + ' days' : x.h + ' hours') + '. Sells for about ' + x.v + '. ' + x.t, right: ok && !full ? 'START' : '', dis: full ? 'The locker is full.' : !ok ? 'You need ' + x.c + ' soups.' : false, act: () => { podAdd(st.inv, 'ramen', -x.c); st.recs.push({ r: x.i, t0: st.t }); Snd.sfx('box'); if (R() < 0.07) { st.heat = clamp(num(st.heat) + 5, 0, 100); Fun.pop('An officer slowed down outside your cell. Heat +5'); } Game.note('The ' + x.n + ' goes to the back of the locker.', 4); Game.pop(); this.hoochBook(); } }); }
      return r;
    }, { w: 780, vis: 11, text: 'A hundred recipes, five grades, twenty flavors. You start with a handful. The rest you learn from people who swear they did not tell you.' }));
  };

  /* ---------- the case menu gets the new doors ---------- */
  const lc = P.lawCase;
  P.lawCase = function () {
    lc.call(this); const st = this.st, m = Game.ov[Game.ov.length - 1]; if (!m || !m.rows) return;
    dtAddRows(m, r => { const l = LL(st), b = l.bo, t = l.tr || { s: 'none' }, add = [];
      if (b && b.state === 'joined') add.push({ label: 'The breakout: ' + ESC[b.id][0], sub: 'Night is on day ' + b.night + '. Readiness ' + b.ready + ' of 6.', right: 'PLAN', act: () => { Game.pop(); this.boPrep(); } });
      add.push({ label: 'Trustee status', sub: t.s === 'trusty' ? 'You are a trustee.' : t.s === 'pending' ? 'Review on day ' + t.day + '.' : 'Earn the keys to a closet.', right: t.s === 'trusty' ? 'TRUSTY' : '', act: () => { Game.pop(); this.trusteeMenu(); } });
      add.push({ label: 'Roadside trash crew', sub: l.cr && l.cr.on ? 'You are on the crew (' + l.cr.n + ' shifts).' : 'Sign up for the sunshine.', act: () => { Game.pop(); this.crewMenu(); } });
      add.push({ label: 'Hooch recipe book', sub: know(st).length + ' of 100 recipes known.', act: () => { Game.pop(); this.hoochBook(); } });
      return r.concat(add); });
  };

  /* ---------- the calendar: events, daily ---------- */
  const de = P.dueEvent;
  P.dueEvent = function (d) {
    const ev = de.call(this, d); if (ev) return ev; const st = this.st, l = LL(st); if (!l) return null;
    if (!l.bo && d >= 120 && Year.relDay(st.year) > d + 12) return 'breakout';
    if (l.bo && l.bo.state === 'joined' && d >= l.bo.night) return 'bonight';
    if (l.tr && l.tr.s === 'pending' && d >= l.tr.day) return 'trustee';
    return null;
  };
  const ae = P.autoEvent;
  P.autoEvent = function (ev, d) {
    if (ev === 'breakout') { boStart(this.st, d); LL(this.st).bo.state = 'declined'; log(this.st, 'A man mentioned a breakout. You were busy serving your time.', d); return; }
    if (ev === 'bonight') return this.boNight(true); if (ev === 'trustee') return this.trusteeReview(true); return ae.call(this, ev, d);
  };
  const ne = P.nextEvents;
  P.nextEvents = function (d) { const r = ne.call(this, d), l = LL(this.st); if (l && l.tr && l.tr.s === 'pending') r.push([l.tr.day, 'Trustee review']); if (l && l.bo && l.bo.state === 'joined') r.push([l.bo.night, 'The breakout']); return r.filter(e => e[0] >= d).sort((a, b) => a[0] - b[0]); };
  const up = P.update;
  P.update = function (dt) {
    up.call(this, dt); const st = this.st; if (Game.scene !== this || !LL(st)) return; const l = LL(st), ck = podClock(st), ph = this.phase();
    if (Game.ov.length || st.seg || st.inf || st.me.t > 6 || ph.id !== 'open' || ck.m < 600 || (this.curVisit && this.curVisit())) return;
    const ev = this.dueEvent(ck.day);
    if (ev === 'breakout') this.boBrief(); else if (ev === 'bonight') this.boNight(false); else if (ev === 'trustee') this.trusteeReview(false);
  };
  /* a pun every morning, in a different order every sentence */
  const punFor = (y, d) => { const l = y.law; if (!l.ps) l.ps = 1 + Math.floor(R() * 1e6); if (!HB_PUNORD[l.ps]) { const r = Art.rng(l.ps), a = LAW_PUNS.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } HB_PUNORD[l.ps] = a; } return LAW_PUNS[HB_PUNORD[l.ps][(d - 2 + 100000) % LAW_PUNS.length]]; };
  const ym = P.yearMorning;
  P.yearMorning = function (d, quiet) {
    ym.call(this, d, quiet); const st = this.st, l = LL(st); if (!l || quiet || d < 2 || l.pd === d || Game.ov.length || Game.scene !== this) return; l.pd = d;
    Game.push(podMenu('Morning pun  -  day ' + d, [{ label: 'Groan', sub: 'Then get on with your day.', act: () => Game.pop() }], { w: 660, text: punFor(st.year, d) }));
  };
  /* every dawn: trustee pay, the trash crew, the locker */
  const led = P.yearLedger;
  P.yearLedger = function (d) {
    led.call(this, d); const st = this.st, y = st.year, l = y.law; if (!l) return; const note = (t) => { if (!this._skip && Game.scene === this) Game.note(t, 5); };
    const t = l.tr; if (t && t.s === 'trusty') { st.books += 2; st.mood = cl(st.mood + 1); if ((d - num(t.since)) % 8 === 7) y.good += 1; if (num(y.stats.fights) > num(t.f0)) { t.s = 'denied'; t.retry = d + 28; log(st, 'Lost trustee status after a fight. The certificate went back in the binder.', d); note('You lost trustee status. The committee is "disappointed, not surprised".'); } }
    const c = l.cr; if (c && c.on && (d % 7 === 2 || d % 7 === 4)) { c.n++; const f = pick(FINDS); st.books += 1; for (const tk of f[1].split(' ')) { const k = tk[0], v = parseFloat(tk.slice(1)); if (k === 'm') st.mood = cl(st.mood + v); else if (k === 'h') st.health = cl(num(st.health, 100) + v); else if (k === 'b') st.books += v; else if (k === 'g') y.good += v; }
      if (t && t.s === 'trusty' && c.n % 3 === 0) y.good += 1; log(st, 'Trash crew: ' + f[0], d); if (c.n >= 10) Fun.feat('trash'); }
  };
})();
/* DoingTime: the daily routine. Mandatory chow, rec call, the commissary window with
   things handed across the counter, and a guide to your cell.   Produced by Jack Orville Rose Jr */
(() => {
  const P = PodScene.prototype;
  { const d = Object.getOwnPropertyDescriptor(POD, 'RATE'); if (d && d.get) Object.defineProperty(POD, 'RATE', { get: () => d.get.call(POD) / 5, configurable: true }); } // a day is five times longer: 8 minutes of play became 40 (the speed setting still scales it)
  const MEALS = [['Breakfast', 390, 450], ['Lunch', 720, 780], ['Dinner', 1050, 1110]];
  const mealAt = m => MEALS.find(r => m >= r[1] && m < r[2]) || null;
  const rr = (ctx, x, y, w, h, r, fill, stroke) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } };
  const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------------- things you can be handed ---------------- */
  const ICON = { ramen: '#e0a23a', chips: '#d9653f', sausage: '#a8453a', cheese: '#e8c84a', tortilla: '#d8c090', honeybun: '#c98a3c', pb: '#b07a45', candy: '#6a3f2a', coffee: '#4a3a30', hotsauce: '#c0392b', stamps: '#5b8fd6', soap: '#cfe3ee', apple: '#c9423a', tray: '#9aa4ad' };
  const SHORT = { ramen: 'RAMEN', chips: 'CHIPS', sausage: 'SAUSAGE', cheese: 'CHEESE', tortilla: 'TORTS', honeybun: 'HONEY', pb: 'PB', candy: 'CANDY', coffee: 'COFFEE', hotsauce: 'HOT', stamps: 'STAMPS', soap: 'SOAP' };
  const CO_SAYS = {
    ramen: ['Ramen. The currency of champions.', 'Ramen. It is basically money you can eat.'], chips: ['Chips. Crunch quietly.', 'Chips. Count is at four, keep it down.'],
    sausage: ['Summer sausage. It is always summer in here.', 'Sausage. Do not ask what is in it.'], cheese: ['Cheese squeeze. A classic.', 'Cheese from a tube. We have standards, just not high ones.'],
    tortilla: ['Tortillas. Somebody is making burritos.', 'Tortillas. I did not see a thing.'], honeybun: ['Honey bun. Bold.', 'A honey bun. Treat yourself.'], pb: ['Peanut butter. Spoon not included.', 'Peanut butter. Fingers are free.'],
    candy: ['Candy bar. Sharing is not required.', 'Candy bar. Hide it from your cellie.'], coffee: ['Instant coffee. Hot tap is on tier 1.', 'Coffee. Now you are a morning person.'], hotsauce: ['Hot sauce. Makes the tray taste like something.', 'Hot sauce. For the beans. For everything.'],
    stamps: ['Stamps. Someone still writes letters.', 'Stamps. Mom will be thrilled.'], soap: ['Soap. Good call.', 'Soap. Your cellie sends thanks.']
  };
  const hue = k => { let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) % 360; return 'hsl(' + h + ',48%,52%)'; };
  const colOf = k => ICON[k] || hue(k), labOf = k => SHORT[k] || (PODI[k] ? PODI[k].n : k).toUpperCase().slice(0, 7);
  const pickOf = a => a[Math.floor(Math.random() * a.length)];

  /* ---------------- the commissary window ---------------- */
  function drawCommissary(ctx, m, st) {
    const x0 = 480, y0 = 40, w = W - 480 - 20, h = H - 80; if (w < 260) return;
    rr(ctx, x0, y0, w, h, 8, '#14171b', '#3a4048');
    // the wall and the opening
    const wx = x0 + 14, wy = y0 + 14, ww = w - 28, wh = 206;
    rr(ctx, wx, wy, ww, wh, 4, '#2a2f35'); rr(ctx, wx + 6, wy + 6, ww - 12, wh - 12, 3, '#3c3426');
    // back shelves with the stock
    const items = POD_SHOP.slice(0, 12), cols = 6, cw = (ww - 36) / cols; ctx.fillStyle = '#5a4630'; ctx.fillRect(wx + 8, wy + 66, ww - 16, 5); ctx.fillRect(wx + 8, wy + 128, ww - 16, 5);
    const slot = i => ({ x: wx + 18 + (i % cols) * cw + cw / 2, y: wy + (i < cols ? 54 : 116) });
    items.forEach((k, i) => { const s = slot(i), c = colOf(k), gone = m.anims.some(a => a.k === k && a.t < 0.25); if (!gone) { rr(ctx, s.x - 14, s.y - 20, 28, 22, 3, c); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(s.x - 14, s.y - 6, 28, 8); txt(ctx, SHORT[k] || k, s.x, s.y + 5, 5.5, '#fff', 'center', { outline: false }); } });
    // the officer behind the glass
    const cx = x0 + w * 0.72, cy = wy + 160, bob = Math.sin(m.t * 2) * 1.2; ctx.fillStyle = '#243a6a'; rr(ctx, cx - 26, cy - 22 + bob, 52, 62, 8, '#243a6a'); ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(cx, cy - 36 + bob, 15, 0, 7); ctx.fill(); ctx.fillStyle = '#1b2740'; ctx.fillRect(cx - 17, cy - 52 + bob, 34, 9); ctx.fillStyle = '#d9b84a'; ctx.fillRect(cx - 6, cy - 6 + bob, 12, 8);
    ctx.fillStyle = '#222'; ctx.fillRect(cx - 7, cy - 38 + bob, 3, 3); ctx.fillRect(cx + 4, cy - 38 + bob, 3, 3); ctx.fillRect(cx - 5, cy - 30 + bob, 10, 2);
    // the arm that carries the order
    const cur = m.anims.find(a => a.t < 0.95);
    if (cur) { const p = cur.pos(slot, wx, wy, ww); ctx.strokeStyle = '#243a6a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 14, cy - 6 + bob); ctx.lineTo(p.x + 10, p.y + 2); ctx.stroke(); ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(p.x + 10, p.y + 2, 5, 0, 7); ctx.fill(); }
    // window mesh and bars
    ctx.strokeStyle = 'rgba(170,185,200,.35)'; ctx.lineWidth = 1; for (let x = wx + 8; x < wx + ww - 8; x += 12) { ctx.beginPath(); ctx.moveTo(x, wy + 6); ctx.lineTo(x, wy + wh - 6); ctx.stroke(); }
    txt(ctx, 'COMMISSARY', x0 + w / 2, wy - 1, 9, '#ffe9b0', 'center', { outline: false });
    // the counter
    const cy2 = wy + wh + 2; rr(ctx, wx - 4, cy2, ww + 8, 20, 3, '#8e6a42'); ctx.fillStyle = '#6e5233'; ctx.fillRect(wx - 4, cy2 + 14, ww + 8, 6); ctx.fillStyle = '#c3cad1'; ctx.fillRect(wx + ww * 0.1, cy2 + 2, ww * 0.8, 3);
    // your pockets
    const py = cy2 + 34, ph = y0 + h - py - 12; rr(ctx, wx, py, ww, ph, 5, '#1c2026', '#3a4048'); txt(ctx, 'YOUR POCKETS', wx + 10, py + 14, 8.5, '#c9ced4', 'left', { outline: false }); txt(ctx, 'Books: $' + st.books, wx + ww - 10, py + 14, 9, '#ffe9b0', 'right', { outline: false });
    const pc = (ww - 20) / cols, pocket = i => { i = Math.min(i, 12); return { x: wx + 10 + (i % cols) * pc + pc / 2, y: py + 40 + Math.floor(i / cols) * 52 }; }, base = items.length, others = POD_SHOP.slice(base).reduce((a, k) => a + podN(st.inv, k), 0);
    items.forEach((k, i) => { const s = pocket(i), n = podN(st.inv, k), fl = m.anims.some(a => a.k === k && a.t > 1.3 && a.t < 1.9); rr(ctx, s.x - 20, s.y - 18, 40, 40, 5, fl ? '#3d4a2c' : '#262b32', fl ? '#9be36a' : '#3a4048'); rr(ctx, s.x - 10, s.y - 12, 20, 16, 2, colOf(k)); txt(ctx, labOf(k), s.x, s.y + 14, 5, n ? '#e8ecef' : '#6a7078', 'center', { outline: false }); txt(ctx, 'x' + n, s.x, s.y - 20, 7.5, n ? '#ffe9b0' : '#555b62', 'center', { outline: false }); });
    { const s = pocket(12), fl = m.anims.some(a => POD_SHOP.indexOf(a.k) >= base && a.t > 1.3 && a.t < 1.9); rr(ctx, s.x - 20, s.y - 18, 40, 40, 5, fl ? '#3d4a2c' : '#262b32', fl ? '#9be36a' : '#3a4048'); rr(ctx, s.x - 10, s.y - 12, 20, 16, 2, '#8a6ad8'); txt(ctx, 'OTHER', s.x, s.y + 14, 5, others ? '#e8ecef' : '#6a7078', 'center', { outline: false }); txt(ctx, 'x' + others, s.x, s.y - 20, 7.5, others ? '#ffe9b0' : '#555b62', 'center', { outline: false }); }
    // the flying items
    for (const a of m.anims) { const p = a.pos(slot, wx, wy, ww, pocket, items); if (a.t > 1.6) continue; const c = colOf(a.k), s = p.s; ctx.save(); ctx.globalAlpha = a.t > 1.35 ? 1 - (a.t - 1.35) / 0.25 : 1; ctx.translate(p.x, p.y); ctx.rotate(p.r); rr(ctx, -14 * s, -11 * s, 28 * s, 22 * s, 3, c, '#00000055'); txt(ctx, labOf(a.k), 0, 3 * s, 5.5 * s, '#fff', 'center', { outline: false }); ctx.restore();
      if (a.t > 1.05 && a.t < 1.5) { const q = (a.t - 1.05) / 0.45; ctx.strokeStyle = 'rgba(255,233,176,' + (1 - q) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 8 + q * 22, 0, 7); ctx.stroke(); txt(ctx, '+1 ' + PODI[a.k].n, p.x, p.y - 20 - q * 22, 9, 'rgba(190,255,150,' + (1 - q) + ')', 'center', { outline: false }); } }
    // what the officer says
    if (m.say && m.sayT > 0) { const a = Math.min(1, m.sayT); ctx.globalAlpha = a; rr(ctx, cx - 190, wy + 10, 150, 40, 6, '#f6f1e2'); txtWrap(ctx, m.say, cx - 182, wy + 24, 136, 8.5, '#222', { outline: false, normal: true, lh: 1.25 }); ctx.globalAlpha = 1; }
  }

  P.shop = function () {
    const st = this.st; let m = null;
    m = podMenu('Commissary', () => POD_SHOP.map(k => ({ label: PODI[k].n, right: '$' + PODI[k].$, sub: 'In your pockets: ' + podN(st.inv, k), dis: st.books < PODI[k].$ ? 'Not enough on your books. Call home, or mop.' : (m && m.anims.some(a => a.t < 0.9) ? 'One at a time. The officer has two hands.' : false), act: () => {
      st.books -= PODI[k].$; podAdd(st.inv, k, 1); Snd.sfx('can'); m.say = pickOf(CO_SAYS[k] || ['Next.']); m.sayT = 3.2; m.sayDur = 3.2;
      m.anims.push({ k, t: 0, pos(slot, wx, wy, ww, pocket, items) { const i = POD_SHOP.indexOf(k), s0 = slot(i % 12), pk = pocket ? pocket(i) : { x: s0.x, y: s0.y }, cnt = wy + 206 - 14, t = this.t;
        if (t < 0.35) { const q = ease(t / 0.35); return { x: lerp(s0.x, wx + ww * 0.62, q), y: lerp(s0.y - 8, cnt - 4, q) - Math.sin(q * Math.PI) * 18, s: 1, r: q * 0.15 }; }
        if (t < 0.95) { const q = ease((t - 0.35) / 0.6); return { x: lerp(wx + ww * 0.62, pk.x, q), y: cnt - 4 + Math.sin(q * 6) * 0.8, s: 1, r: 0.15 * (1 - q) }; }
        const q = ease((t - 0.95) / 0.4), bounce = q > 0.9 ? Math.sin((q - 0.9) * 31) * 2 : 0; return { x: pk.x, y: lerp(cnt - 4, pk.y - 2, q) + bounce, s: lerp(1, 0.78, q), r: 0 }; } });
    } })), { w: 440, vis: 10, right: () => 'Books: $' + st.books, text: st.books ? null : 'Your books are empty. The phone on tier 1 is free once a day: call home. The desk CO pays for mopping.' });
    m.anims = []; m.say = 'What can I get you?'; m.sayT = 4;
    const lay = m.layout; m.layout = function () { const L = lay.call(this); L.x = 20; return L; };
    const upd = m.update; m.update = function (dt) { for (const a of this.anims) a.t += dt; this.anims = this.anims.filter(a => a.t < 2); this.sayT -= dt; upd.call(this, dt); };
    const ren = m.render; m.render = function (ctx) { ren.call(this, ctx); drawCommissary(ctx, this, st); };
    Game.push(m);
  };

  /* ---------------- chow delivered through the door slot ---------------- */
  const TRAYS = { Breakfast: ['Oatmeal-adjacent paste, one boiled egg, a carton of milk with feelings.', 'A pancake the shape of Ohio, and juice. Mostly juice.'], Lunch: ['Bologna sandwich, an apple, and a cookie that has seen things.', 'Sack lunch: sandwich, chips, apple. The apple is the star.'], Dinner: ['Beans, cornbread, something brown. The brown is the surprise.', 'Chicken-style patty on a bun. The style is doing a lot of work.'] };
  function slotOverlay(sc, meal) {
    const st = sc.st, line = pickOf(TRAYS[meal] || TRAYS.Lunch);
    const o = { t: 0, update(dt) { this.t += dt; const I = Input.menu; if ((this.t > 0.7 && (I.ok || I.back || Input.ptr.click)) || this.t > 3.6) { Game.pop(); } },
      render(ctx) {
        const t = this.t, cx = W / 2, cy = H / 2; ctx.fillStyle = 'rgba(0,0,0,.72)'; ctx.fillRect(0, 0, W, H);
        const dx = cx - 150, dy = cy - 210, dw = 300, dh = 340; rr(ctx, dx, dy, dw, dh, 6, '#59626c', '#2a2f35'); for (let i = 0; i < 9; i++) { ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(dx + 8, dy + 12 + i * 44, dw - 16, 2); }
        rr(ctx, cx - 28, dy + 36, 56, 70, 3, '#1a2026'); rr(ctx, cx - 24, dy + 40, 48, 62, 2, '#8fb4c8'); txt(ctx, 'CELL ' + (sc.myCell().no || ''), cx, dy + 130, 10, '#e8ecef', 'center', { outline: false });
        const sy = dy + 230; rr(ctx, cx - 64, sy - 12, 128, 24, 3, '#14171b'); rr(ctx, cx - 62, sy + 4, 124, 8, 2, '#8a9199');
        // the flap
        const open = ease(Math.min(t / 0.4, 1)) * (t < 2.4 ? 1 : 1 - ease((t - 2.4) / 0.4)); rr(ctx, cx - 62, sy + 8 + open * 5, 124, 6, 2, '#6c747d');
        // the tray travels through
        const q = ease((t - 0.35) / 1.4); if (t > 0.35) { const tx = lerp(cx + 230, cx, q), ty = sy - 2 + (t > 1.7 ? ease((t - 1.7) / 0.7) * 90 : 0), tw = lerp(130, 100, q); ctx.save(); ctx.globalAlpha = t > 1.9 ? Math.max(0, 1 - (t - 1.9) / 0.6) : 1; rr(ctx, tx - tw / 2, ty - 8, tw, 18, 3, '#9aa4ad', '#555'); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#c9a45a', '#a8453a', '#7aa34e', '#e8dfc8'][i]; ctx.fillRect(tx - tw / 2 + 6 + i * (tw - 12) / 4, ty - 5, (tw - 12) / 4 - 3, 10); } ctx.restore();
          if (t < 1.7) { ctx.strokeStyle = '#243a6a'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 330, sy - 20); ctx.lineTo(tx + 58, ty); ctx.stroke(); ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.arc(tx + 58, ty, 7, 0, 7); ctx.fill(); } }
        txt(ctx, 'LOCKDOWN CHOW', cx, dy - 16, 14, '#ffd98a', 'center'); ctx.globalAlpha = Math.min(1, Math.max(0, (t - 1.2) / 0.5)); txtWrap(ctx, meal + ': ' + line, cx - 160, dy + dh + 22, 320, 10, '#f2ead8', { outline: false, normal: true, lh: 1.35 }); ctx.globalAlpha = 1;
        txt(ctx, '+ hunger', cx, dy + dh + 80, 10, '#9be36a', 'center', { outline: false });
      } };
    return o;
  }

  const LINES_MISS = ['The officer on the chow line: "You missed chow. The beans were not that bad."', 'You slept through chow and the whole tier noticed. Somebody ate your cornbread.', 'Missed meal. The tray went to a man named Dennis. Dennis is thriving.', 'You skipped chow. Chow noticed. Chow is taking it personally.'];
  function routine(sc) {
    const st = sc.st; if (!st || !st.me || !st.cell) return;
    const R = st.dtr || (st.dtr = { call: {}, res: {}, miss: 0, rec: {} }), ck = podClock(st), m = ck.m, day = ck.day, ph = sc.phase();
    const locked = !!st.major || !!st.seg || ph.id === 'lock' || !!ph.locked, meal = mealAt(m);
    if (meal) {
      const key = day + meal[0], ate = !!st.day['meal' + day + meal[0]];
      if (ate && !R.res[key]) R.res[key] = 'ate';
      if (!R.res[key] && locked && !st.released) { // lockdown: it comes to you
        R.res[key] = 'slot'; st.day['meal' + day + meal[0]] = 1; st.day['sack' + day + meal[0]] = 1; st.hunger = clamp(st.hunger + 30, 0, 100); st.stats = st.stats || {}; st.stats.slot = (st.stats.slot || 0) + 1;
        if (!sc.sleeping && st.me.t <= 5) Game.push(slotOverlay(sc, meal[0])); else Game.note(meal[0] + ' comes through the door slot. You are not awake for the ceremony.', 3);
      } else if (!R.call[key] && !R.res[key]) { R.call[key] = 1; Game.banner('CHOW CALL: ' + meal[0] + '. Attendance is mandatory. Follow the green beacon.', 'bell', 6); Snd.sfx('bell'); }
      else if (R.call[key] === 1 && !R.res[key] && m >= meal[2] - 12) { R.call[key] = 2; Game.banner('LAST CALL for ' + meal[0] + '. Walk, do not run.', 'warn', 4); }
    }
    for (const r of MEALS) { const key = day + r[0]; if (m >= r[2] && m < r[2] + 90 && !R.res[key] && R.call[key]) { R.res[key] = 'miss'; R.miss++; st.mood = clamp(st.mood - 6, 0, 100); Game.banner(pickOf(LINES_MISS), 'warn', 5);
        if (R.miss % 3 === 0 && st.year) { st.year.lost = (st.year.lost || 0) + 2; Game.banner('Three missed meals: "failure to report". 2 days of good time lost. Chow is attendance.', 'warn', 6); } else Game.note('Missed meals: ' + R.miss + '. Every third one costs good time.', 4); } }
    // rec call
    const rec = !!ph.rec, rk = day + (m < 960 ? 'a' : 'b');
    if (rec && !R.rec[rk]) { R.rec[rk] = 1; if (!sc.sleeping) { Game.banner('REC TIME: gym and yard are open for two hours. Hoops, iron, the track, actual sky. Green beacon.', 'star', 6); Snd.sfx('bell'); } }
  }
  const up = P.update; P.update = function (dt) { up.call(this, dt); try { routine(this); } catch (e) { if (!P._rerr) { P._rerr = 1; console.warn('routine', e); } } };

  /* ---------------- the guide: a beacon over your cell and a trail on the floor ---------------- */
  const G3 = { init: false, trail: [], last: { k: '', t: 0, x: 0, y: 0, path: [] } };
  function arrowTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#ffd24a'; x.shadowColor = '#fff3b0'; x.shadowBlur = 8; x.beginPath(); x.moveTo(14, 8); x.lineTo(34, 8); x.lineTo(54, 32); x.lineTo(34, 56); x.lineTo(14, 56); x.lineTo(34, 32); x.closePath(); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function labelTex(text, col) { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d'); x.fillStyle = 'rgba(10,12,16,.82)'; x.beginPath(); x.roundRect ? x.roundRect(4, 6, 248, 52, 12) : x.rect(4, 6, 248, 52); x.fill(); x.strokeStyle = col; x.lineWidth = 3; x.stroke(); x.fillStyle = '#fff'; x.font = '600 28px ' + CFG.fonts.type; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 128, 33); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
  function makeBeacon(col) {
    const g = new THREE.Group(), mat = (o) => RX.tint(new THREE.MeshBasicMaterial(Object.assign({ color: col, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }, o)), col, 0.9);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.4, 60, 16, 1, true), mat({ opacity: 0.3, blending: THREE.AdditiveBlending })); beam.position.y = 30;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(3.4), mat({ opacity: 0.95 })); gem.position.y = 50;
    const ring = new THREE.Mesh(new THREE.RingGeometry(9, 12.5, 40), mat({ opacity: 0.8 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.9;
    const sp = new THREE.Sprite(RX.tint(new THREE.SpriteMaterial({ map: labelTex('', '#fff'), transparent: true, depthTest: false, toneMapped: false }), '#ffffff', 0.8)); sp.scale.set(36, 9, 1); sp.position.y = 57; sp.renderOrder = 20;
    g.add(beam, gem, ring, sp); g.userData = { beam, gem, ring, sp, text: '' }; g.visible = false; return g;
  }
  function wpInit(r) {
    G3.init = true; const sc = r.sc; G3.cell = makeBeacon('#ffd24a'); G3.ev = makeBeacon('#5dffa0'); G3.st = makeBeacon('#7fd8ff'); sc.add(G3.cell, G3.ev, G3.st);
    const tex = arrowTex(), geo = new THREE.PlaneGeometry(9, 9);
    for (let i = 0; i < 46; i++) { const grp = new THREE.Group(), mm = new THREE.Mesh(geo, RX.tint(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }), '#ffffff', 0.7)); mm.renderOrder = 3; mm.rotation.x = -Math.PI / 2; mm.position.y = 1.1; grp.add(mm); grp.visible = false; sc.add(grp); G3.trail.push(grp); }
  }
  function setBeacon(b, label, col, x, y, tm) {
    const u = b.userData; if (label == null) { b.visible = false; return; } b.visible = true; b.position.set(x, 0, y);
    if (u.text !== label) { u.text = label; if (u.sp.material.map) u.sp.material.map.dispose(); u.sp.material.map = labelTex(label, col); u.sp.material.needsUpdate = true; }
    u.gem.position.y = 49 + Math.sin(tm * 2.4) * 1.6; { const mp = Game.scene && Game.scene.st && Game.scene.st.me, d = mp ? Math.hypot(mp.x - x, mp.y - y) : 999; b.visible = d > 58; } u.gem.rotation.y = tm * 1.6; const k = 1 + 0.14 * Math.sin(tm * 3); u.ring.scale.set(k, k, 1); u.beam.material.opacity = 0.13 + 0.05 * Math.sin(tm * 2.2);
  }
  function wp(r, o) {
    if (!r.sc || !RX.stuff) return; if (!G3.init) wpInit(r);
    const sc = Game.scene, hide = () => { G3.cell.visible = G3.ev.visible = G3.st.visible = false; for (const t of G3.trail) t.visible = false; };
    if (!(sc instanceof PodScene) || !sc.st || !sc.st.me || !o.me || o.t > 6 || sc.sneak || DTF.on) return hide();
    const st = sc.st, tm = Game.time || 0, t = o.t, ct = st.cell.t, cell = sc.myCell(), objs = PodMap.tiers[t].objs || [], ph = sc.phase(), ck = podClock(st);
    // the beacon over your cell
    if (t === ct && cell) setBeacon(G3.cell, 'YOUR CELL ' + (cell.no || ''), '#ffd24a', cell.cx != null ? cell.cx : cell.spot.x, cell.cy != null ? cell.cy : cell.spot.y, tm); else setBeacon(G3.cell, null);
    // the thing you are supposed to be at right now
    let ev = null; const meal = mealAt(ck.m);
    if (meal && !st.day['meal' + ck.day + meal[0]] && ph.id === 'open' && !st.major) ev = { label: 'CHOW: ' + meal[0].toUpperCase(), type: 'chow', tier: 1 }; else if (ph.rec) ev = { label: 'REC: GYM, YARD', type: 'gymdoor', tier: 1 };
    let evPos = null, goal = null, stairs = null;
    if (ev && t === ev.tier) { const ob = objs.find(z => z.type === ev.type); if (ob) evPos = ob; }
    setBeacon(G3.ev, evPos ? ev.label : null, '#5dffa0', evPos && evPos.x, evPos && evPos.y, tm);
    // where the trail leads
    const to = ev && ev.tier !== t ? ev.tier : ct; // something to get to, on some tier
    if (t === 6) goal = objs.find(z => z.type === 'gymdoor') || null; else if (t === to) goal = ev && t === ev.tier ? objs.find(z => z.type === ev.type) : (cell ? { x: cell.spot.x, y: cell.spot.y } : null); else stairs = objs.find(z => z.type === (to > t ? 'up' : 'down')) || null;
    if (stairs) goal = stairs;
    setBeacon(G3.st, stairs ? (to > t ? 'STAIRS UP' : 'STAIRS DOWN') : null, '#7fd8ff', stairs && stairs.x, stairs && stairs.y, tm);
    if (Save.s.dtGuide === false || !goal) { for (const g of G3.trail) g.visible = false; return; }
    const L = G3.last, key = t + '|' + Math.round(goal.x) + '|' + Math.round(goal.y), moved = Math.hypot(o.me.x - L.x, o.me.y - L.y);
    if (L.k !== key || moved > 24 || tm - L.t > 1.2 || tm < L.t) { L.k = key; L.t = tm; L.x = o.me.x; L.y = o.me.y; try { L.path = PodMap.path(t, o.me.x, o.me.y, goal.x, goal.y) || []; } catch (e) { L.path = []; } }
    const pts = [{ x: o.me.x, y: o.me.y }, ...L.path], sp = 30, off = (tm * 22) % sp; let dist = off + 20, i = 0, seg = 0, used = 0;
    // walk the polyline and drop an arrow every `sp` units
    let segLen = 0, ax = 0, ay = 0, bx = 0, by = 0; const loadSeg = n => { ax = pts[n].x; ay = pts[n].y; bx = pts[n + 1].x; by = pts[n + 1].y; segLen = Math.hypot(bx - ax, by - ay); };
    if (pts.length > 1) { loadSeg(0); let pos = dist; while (used < G3.trail.length) { while (seg < pts.length - 2 && pos > segLen) { pos -= segLen; seg++; loadSeg(seg); } if (pos > segLen) break; const q = segLen ? pos / segLen : 0, x = lerp(ax, bx, q), y = lerp(ay, by, q), a = Math.atan2(by - ay, bx - ax), g = G3.trail[used++]; g.visible = true; g.position.set(x, 0, y); g.rotation.y = -a; g.children[0].material.opacity = 0.12 + 0.42 * Math.max(0, 1 - used / 26); pos += sp; } }
    for (; used < G3.trail.length; used++) G3.trail[used].visible = false; void i;
  }
  const d0 = R3.draw; R3.draw = function (ctx, o) { try { wp(this, o); } catch (e) { if (!G3.err) { G3.err = 1; console.warn('guide', e); } } return d0.call(this, ctx, o); };
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.code !== 'KeyG') return; const sc = Game.scene; if (!sc || !(sc instanceof PodScene) || !sc.st || !sc.st.me || Game.ov.length) return; Save.s.dtGuide = Save.s.dtGuide === false; Save.write(); Game.note('Floor guide ' + (Save.s.dtGuide === false ? 'OFF' : 'ON') + '. [G] toggles the arrows to your cell. The beacons stay.', 3); });
})();
/* ==========================================================================
   THE FACE OF IT - type, panels, menus and a screen you can see past.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
CFG.fonts.type = '"Barlow Semi Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif'; CFG.fonts.serif = '"Saira Stencil One", "Stencil", "Arial Black", Impact, sans-serif';
setFont = function (ctx, size, o) { o = o || {}; const k = (o.fixed ? 1 : textScale()) * (o.serif ? 0.94 : 1.13), f = Math.max(6, size * k); ctx.font = (o.serif ? '400 ' : o.normal ? '400 ' : '600 ') + f.toFixed(1) + 'px ' + (o.serif ? CFG.fonts.serif : CFG.fonts.type); };
const HX = {
  A: '#f0a53c', ink: 'rgba(9,11,14,', hit: 0, seen: {},
  pane(ctx, x, y, w, h, a, line) { ctx.fillStyle = this.ink + (a == null ? 0.66 : a) + ')'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 3); ctx.fill(); if (line !== false) { ctx.fillStyle = line || this.A; ctx.fillRect(x, y + 2, 2.5, h - 4); } },
  key(ctx, k, x, y, s) { s = s || 10; setFont(ctx, s, { fixed: true }); const w = Math.max(s * 1.7, ctx.measureText(k).width + s * 0.9); ctx.fillStyle = '#f4efe2'; ctx.beginPath(); ctx.roundRect(x, y - s * 1.18, w, s * 1.66, 3); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 1, y + s * 0.32, w - 2, 1.4); txt(ctx, k, x + w / 2, y, s, '#14161a', 'center', { outline: false, fixed: true }); return w; },
  bar(ctx, x, y, w, v, c, icon) { txt(ctx, icon, x, y + 5.5, 8.5, '#c9c4b6', 'left', { outline: false }); const bx = x + 42; ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(bx, y, w, 5); const k = clamp(v / 100, 0, 1), low = v < 25; ctx.fillStyle = low ? (Math.sin(Game.time * 7) > 0 ? '#ff5b48' : '#c23a2c') : c; ctx.fillRect(bx, y, w * k, 5); },
  /* where a place on the map lands on the screen */
  spot(sc, x, y, h) { const f = FPV.last; if (FPV.on() && f && R3.fcam) { const v = this._v || (this._v = new THREE.Vector3()), c = R3.fcam; v.set(x, h, y).applyMatrix4(c.matrixWorldInverse); const back = v.z > -1; if (back) v.z = -1; v.applyMatrix4(c.projectionMatrix); let X = (v.x * 0.5 + 0.5) * W, Y = (-v.y * 0.5 + 0.5) * H; if (back) X = X > W / 2 ? W + 99 : -99; return [X, Y, back]; } const me = sc.st.me, Z = DTZ(), vw = W / Z, vh = H / Z, cx = clamp(me.x - vw / 2, Math.min(0, POD.MW - vw), Math.max(0, POD.MW - vw)), cy = clamp(me.y - vh / 2 - 10, -50, POD.MH - vh + 40); return [(x - cx) * Z, (y - cy - h * DTV.K) * Z, false]; },
  mark(ctx, sc, tx, ty, tt, label, col) {
    const me = sc.st.me, T = PodMap.tiers[me.t]; if (tt !== me.t) { if (me.t > 5 || tt > 5) return; const o = T.objs.find(z => z.type === (tt > me.t ? 'up' : 'down')); if (!o) return; tx = o.x; ty = o.y; label += tt > me.t ? ' (UP)' : ' (DOWN)'; }
    const p = this.spot(sc, tx, ty, 40), x = clamp(p[0], 46, W - 46), y = clamp(p[1], 74, H - 96), off = x !== p[0], d = Math.hypot(tx - me.x, ty - me.y) / 24, b = Math.sin(Game.time * 4) * 2; ctx.save(); ctx.translate(x, y + b); ctx.rotate(off ? (p[0] > W / 2 ? 0 : Math.PI) : Math.PI / 2); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(-7, -10); ctx.lineTo(-7, 10); ctx.fill(); ctx.fillStyle = col || this.A; ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-5, -7.4); ctx.lineTo(-5, 7.4); ctx.fill(); ctx.restore(); txt(ctx, label + '  ' + Math.round(d) + 'm', clamp(x, 80, W - 80), y - 15 + b, 9, '#fff', 'center', { lw: 3 });
  },
  map(ctx, sc, x0, y0, mw) {
    const st = sc.st, me = st.me, T = PodMap.tiers[me.t], k = mw / POD.MW, mh = POD.MH * k, pt = (x, y, c, s) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x0 + x * k, y0 + y * k, s, 0, TAU); ctx.fill(); }; ctx.fillStyle = this.ink + '0.6)'; ctx.beginPath(); ctx.roundRect(x0 - 4, y0 - 4, mw + 8, mh + 8, 4); ctx.fill();
    ctx.fillStyle = 'rgba(225,222,210,0.26)'; for (const q of T.solid) if (q.x >= 0 && q.y >= 0 && q.x < POD.MW && q.y < POD.MH) ctx.fillRect(x0 + q.x * k, y0 + q.y * k, Math.max(1, q.w * k), Math.max(1, q.h * k)); if (me.t === st.cell.t) { const c = sc.myCell(); ctx.fillStyle = 'rgba(240,165,60,0.35)'; ctx.fillRect(x0 + c.x0 * k, y0 + c.y0 * k, (c.x1 - c.x0) * k, (c.y1 - c.y0) * k); }
    for (const o of T.objs) if (/^(up|down|chow|window|phone|tap|gymdoor|ydoor|yarddoor|vdoor)$/.test(o.type)) pt(o.x, o.y, o.type === 'up' || o.type === 'down' ? '#7fe0a0' : 'rgba(255,255,255,0.65)', 1.5); for (const n of st.people) if (n.t === me.t && num(n.anger) >= 2) pt(n.x, n.y, n.anger >= 3 ? '#ff4a38' : this.A, 1.7); for (const c of st.cos) if (c.t === me.t) pt(c.x, c.y, '#7fb0ff', 2); if (st.mop) for (const s of st.mop.spots) if (!s.done && s.t === me.t) pt(s.x, s.y, '#9fe0ff', 2); if (sc.seek && sc.seek.t === me.t) pt(sc.seek.x, sc.seek.y, '#fff', 2.2);
    ctx.save(); ctx.translate(x0 + me.x * k, y0 + me.y * k); ctx.rotate(FPV.on() ? FPV.yaw : num(me.ang)); ctx.fillStyle = 'rgba(240,165,60,0.22)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 22, -0.6, 0.6); ctx.fill(); ctx.fillStyle = this.A; ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(-3.4, -3.4); ctx.lineTo(-3.4, 3.4); ctx.fill(); ctx.restore(); return mh;
  },
  where(st) { const t = st.me.t; return t === 10 ? 'THE YARD' : t <= 5 ? 'TIER ' + t : (typeof podTierName === 'function' ? podTierName(t) : 'TIER ' + t).toUpperCase(); },
  todo(st) { const f = st.flags, d = st.stats, L = [['Call home', 'phones, tier 1', Object.keys(st.day).some(k => /^ph/.test(k))], ['Buy something', 'commissary, tier 1', num(f.spent) > 0 || st.books < 0], ['Meet three people', 'walk up and press E', d.met >= 3], ['Cook in your cell', 'your bunk', d.cooked > 0], ['Play a game of War', 'any table, tier 1', d.warW + d.warL > 0]]; return L; }
};
(() => {
  const P = PodScene.prototype, titles = r => (r >= 60 ? 'SHOT-CALLER' : r >= 35 ? 'RESPECTED' : r >= 15 ? 'KNOWN' : 'NEW FACE');
  P.hud = function (ctx, st, ph, ck) {
    if (DTF.on || this.sneak) return; const A = HX.A, me = st.me, T0 = { outline: false }, shade = (x, y, w, h, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, w); g.addColorStop(0, 'rgba(6,8,11,' + a + ')'); g.addColorStop(1, 'rgba(6,8,11,0)'); ctx.save(); ctx.translate(x, y); ctx.scale(1, h / w); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.fillRect(x - w, y - w, w * 2, w * 2); ctx.restore(); };
    // ---- the clock
    shade(20, 10, 330, 150, 0.72); shade(W - 10, 10, 330, 130, 0.66); txt(ctx, hhmm(ck.m), 18, 44, 34, '#fbf5e6', 'left', { outline: false, serif: true, fixed: true });
    const lab = ph.n.replace('REC TIME  ·  GYM OPEN', 'REC: GYM AND YARD').replace('DAYROOM OPEN - ', '').replace('DAYROOM OPEN', 'DOORS OPEN'); const lx = (setFont(ctx, 34, { serif: true, fixed: true }), ctx.measureText(hhmm(ck.m)).width) + 28; txt(ctx, lab, lx, 28, 10.5, ph.locked ? '#ff8a6a' : A, 'left', T0); txt(ctx, HX.where(st) + '  ·  ' + (st.fac ? st.fac.short : 'COUNTY').toUpperCase(), lx, 43, 9, '#d9d3c3', 'left', { outline: false, normal: true });
    const left = Math.max(0, st.sentence - st.t); let dl = 'Day ' + ck.day; if (st.year) { const rel = Year.relDay(st.year); dl += ' of ' + (rel - 1) + '  ·  out ' + Year.fmt(st.year, rel); } else dl += '  ·  ' + Math.floor(left / 60) + 'h ' + String(Math.floor(left % 60)).padStart(2, '0') + 'm left'; txt(ctx, dl, 19, 60, 9.5, '#cfc9ba', 'left', { outline: false, normal: true }); if (this.ff > 1) txt(ctx, 'CLOCK x' + this.ff, 19, 73, 8.5, A, 'left', T0);
    // ---- what matters now, one line each
    const N = [], v = this.curVisit && this.curVisit(), D = st.disc; if (st.released) N.push(['You are free. Walk out the sally port.', '#8ff0a0']);
    if (st.seg) N.push([(st.seg.kind === 'adseg' ? 'Ad-seg' : 'Solitary') + ': ' + Math.max(0, Math.ceil((st.seg.until - st.t) / 60)) + 'h left' + (this.segWait ? ' (waiting)' : ''), '#ff9a88']);
    if (v) { const who = st.outside[v.k]; N.push([v.state === 'called' ? who.name + ' is here to see you. Visiting door, tier 1. ' + Math.max(0, Math.ceil(v.until - st.t)) + ' min' : v.state === 'live' ? (v.seated ? who.name + ': ' + Math.max(0, Math.ceil(v.until - st.t)) + ' min left' : 'Go to ' + (v.kind === 'contact' ? 'table ' : 'booth ') + (v.booth + 1)) : 'Visit over. Back to the pod.', '#ffd98a']); }
    if (st.mop) { const n = st.mop.spots.filter(s => !s.done).length; N.push(['Mop job: ' + n + ' spill' + (n === 1 ? '' : 's') + ' left', '#9fe0ff']); }
    if (st.plots) { const live = st.plots.list.filter(q => q.state === 'live'); if (live.length) N.push(['Today: ' + live.map(q => PLOTS[q.i].n + ' (' + (q.A.name || '').split(' ')[0] + ')').join(', '), '#f0dfa8']); }
    if (D) { const r = []; if (D.noComm > st.t) r.push('commissary'); if (D.noPhone > st.t) r.push('phone'); if (D.noRec > st.t) r.push('rec'); const op = D.tickets.filter(x => !x.done).length; if (r.length) N.push(['No ' + r.join(', no '), '#ff9a88']); if (op) N.push([op + ' ticket' + (op > 1 ? 's' : '') + ' waiting on a hearing', '#ff9a88']); }
    const soon = ph.soon || ph.grace || (ph.id === 'lock' && !ph.locked); if (!this.sleeping && Save.s.podTodo !== false && ck.day <= 2 && !soon) { const L = HX.todo(st), n = L.filter(z => z[2]).length, q = L.find(z => !z[2]); if (q) N.push(['First day ' + (n + 1) + '/5: ' + q[0] + '  (' + q[1] + ')', '#e9e4d6']); }
    let y = this.ff > 1 ? 88 : 80; for (const [s, c] of N.slice(0, 4)) { const f = dtFit(ctx, s, 9.5, 262); setFont(ctx, 9.5); const w = ctx.measureText(f).width + 18; HX.pane(ctx, 16, y - 10.5, w, 15.5, 0.55, c); txt(ctx, f, 24, y, 9.5, c, 'left', T0); y += 19; }
    // ---- you
    const rx = W - 190; txt(ctx, '$' + st.books, W - 18, 32, 21, '#fbf5e6', 'right', { outline: false, serif: true, fixed: true }); txt(ctx, titles(st.respect) + '  ' + st.respect, rx, 24, 10.5, A, 'left', T0); const h = num(st.heat); if (h >= 1) txt(ctx, 'HEAT ' + Math.round(h), rx, 37, 9, h >= 60 ? '#ff6a55' : '#ffb46a', 'left', T0); else if (st.year) txt(ctx, dtFit(ctx, YCUSTODY[st.year.custody].s + (st.year.job ? ', ' + YJOBS[st.year.job.id].n : ''), 9, 110), rx, 37, 9, '#cfc9ba', 'left', { outline: false, normal: true });
    HX.bar(ctx, rx, 46, 130, st.hunger, '#e8c069', 'FOOD'); HX.bar(ctx, rx, 57, 130, st.mood, '#8fc4e8', 'MOOD'); HX.bar(ctx, rx, 68, 130, num(st.health, 100), '#8fd49a', 'HEALTH');
    // ---- map and pockets
    if (Save.s.podMap !== false && !(Input.touch && Input.last === 'touch')) { const mw = 132, mh = POD.MH * mw / POD.MW; HX.map(ctx, this, W - mw - 18, H - mh - 18, mw); if (me.t !== st.cell.t && me.t <= 5) txt(ctx, 'CELL: TIER ' + st.cell.t, W - 18, H - mh - 26, 8.5, A, 'right', { lw: 3 }); }
    const it = Object.keys(st.inv).filter(k => PODI[k]); if (it.length) { let x = 16; const yy = H - 14; for (const k of it.slice(0, 6)) { const s = st.inv[k] + '  ' + PODI[k].n; setFont(ctx, 9); const w = ctx.measureText(s).width + 14; if (x + w > 330) break; HX.pane(ctx, x, yy - 11, w, 16, 0.5, false); txt(ctx, s, x + 7, yy, 9, '#efe9da', 'left', T0); x += w + 4; } if (it.length > 6) txt(ctx, '+' + (it.length - 6), x + 2, yy, 9, '#cfc9ba', 'left', { lw: 3 }); }
    // ---- where to go
    if (!this.sleeping) { const c = this.myCell(); if (soon && !st.released && !(me.t === c.t && this.inCell(me.x, me.y, c))) HX.mark(ctx, this, c.spot.x, c.spot.y, c.t, 'YOUR CELL', '#ffb03a'); if (st.mop && !soon) { const sp = st.mop.spots.filter(s => !s.done).sort((a, b) => (a.t === me.t ? 0 : 1) - (b.t === me.t ? 0 : 1) || Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0]; if (sp) HX.mark(ctx, this, sp.x, sp.y, sp.t, 'SPILL', '#9fe0ff'); } if (this.seek && !soon) HX.mark(ctx, this, this.seek.x, this.seek.y, this.seek.t, this.seek.name.split(' ')[0].toUpperCase(), '#fff'); if (st.released) HX.mark(ctx, this, 24, 390, 1, 'WAY OUT', '#8ff0a0'); }
    if (st.late) { const k = 0.5 + 0.5 * Math.sin(Game.time * 9), g = ctx.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H); g.addColorStop(0, 'rgba(208,50,36,0)'); g.addColorStop(1, 'rgba(208,50,36,' + (0.25 + 0.3 * k) + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); txt(ctx, 'GET IN YOUR CELL', W / 2, 120, 25, '#ff7a62', 'center', { serif: true, lw: 5 }); }
    HX.prompt(ctx, this); if (this.sleeping) { ctx.fillStyle = 'rgba(4,6,14,0.5)'; ctx.fillRect(0, 0, W, H); txt(ctx, hhmm(ck.m), W / 2, H / 2, 54, '#f4efe2', 'center', { serif: true, outline: false }); txt(ctx, 'asleep, mostly', W / 2, H / 2 + 26, 12, '#cfd6e6', 'center', { outline: false, normal: true }); }
  };
  HX.prompt = function (ctx, sc) {
    const T0 = { outline: false }; if (sc.cook) { const k = sc.cook.p / sc.cook.need, w = 270, x = W / 2 - w / 2, y = H - 100; HX.pane(ctx, x, y, w, 40, 0.8); txt(ctx, 'Cooking ' + PODI[sc.cook.r.id].n + '. Hold it.', x + 14, y + 17, 11, '#fff', 'left', T0); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(x + 14, y + 25, w - 28, 6); ctx.fillStyle = HX.A; ctx.fillRect(x + 14, y + 25, (w - 28) * k, 6); return; }
    const a = sc.act; if (!a || sc.sleeping || Game.ov.length) return; const l = a.label; setFont(ctx, 12.5); const kw = Math.max(20, 12), w = ctx.measureText(l).width + kw + 34, x = W / 2 - w / 2, y = H - 92; HX.pane(ctx, x, y, w, 28, 0.78, false); const g = HX.key(ctx, Input.glyph('interact'), x + 10, y + 18.5, 11); txt(ctx, l, x + 18 + g, y + 18.8, 12.5, '#fff', 'left', T0); if (a.hold && sc.hold > 0) { ctx.fillStyle = HX.A; ctx.fillRect(x, y + 26, w * sc.hold / a.hold, 2.5); }
  };
  /* names and words over people: the near ones, and never on top of the clock */
  FPV.overlay = function (ctx, sc) {
    const f = this.last, cam = R3.fcam, st = sc.st; if (!f || !cam) return; const v = new THREE.Vector3(), t = st.me.t, near = sc.act && sc.act.who;
    const pr = (x, y, z) => { v.set(x, z, y).project(cam); return v.z < 1 && v.z > -1 ? [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H] : null; }, L = [], bub = [];
    for (const n of st.people.concat(st.cos)) { if (n.t !== t || n.act === 'sleep') continue; const d = Math.hypot(n.x - f.p[0], n.y - f.p[2]); if (d < 440 && d > 8) L.push([d, n]); } L.sort((a, b) => a[0] - b[0]); const used = [];
    for (const [d, n] of L) { const p = pr(n.x, n.y + 7, 47 * num((n.look || {}).bh, 1)); if (!p || p[0] < -60 || p[0] > W + 60) continue; if (n.bub && n.bub.text) { if (bub.length < (DTF.on ? 2 : 3) && d < 330) bub.push([n, p]); continue; } if (!(n.met || n.co || n === near || /^CO /.test(n.name || '')) || d > (n === near ? 440 : 230)) continue; const co = /^CO /.test(n.name || ''), a = clamp(1.25 - d / 230, 0.2, 1), y = p[1]; if (used.some(u => Math.abs(u[0] - p[0]) < 54 && Math.abs(u[1] - y) < 10)) continue; used.push([p[0], y]); ctx.globalAlpha = a; txt(ctx, n.name || '', p[0], y, 9, co ? '#a8ccff' : num(n.anger) >= 2 ? '#ff9a88' : '#f6f1e4', 'center', { lw: 2.6, fixed: true }); ctx.globalAlpha = 1; }
    for (const [n, p] of bub) HX.say(ctx, n.bub.text, clamp(p[0], 90, W - 90), clamp(p[1] - 6, 130, H - 110)); if (sc.myBub) { const p = f.hide ? [W / 2, H - 110] : pr(st.me.x, st.me.y + 7, 50); if (p) HX.say(ctx, sc.myBub.text, clamp(p[0], 90, W - 90), clamp(p[1], 130, H - 100), true); }
    if (f.hide) { ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(W / 2, H / 2, 1.8, 0, TAU); ctx.fill(); } if (f.rec) { ctx.fillStyle = 'rgba(120,180,150,0.06)'; ctx.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 3) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, y, W, 1); } txt(ctx, f.rec + '   REC', 40, H - 62, 11, '#ff6a5a', 'left'); if (Math.sin(Game.time * 4) > 0) { ctx.fillStyle = '#ff3a2a'; ctx.beginPath(); ctx.arc(28, H - 66, 4, 0, TAU); ctx.fill(); } }
  };
  HX.say = function (ctx, s, x, y, mine) { const L = wrapText(ctx, s, 170, 9.5, { normal: true }); let w = 0; for (const l of L) w = Math.max(w, ctx.measureText(l).width); w += 16; const h = L.length * 13 * textScale() + 9; ctx.fillStyle = mine ? '#ffdf9e' : '#f7f2e6'; ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h - 7, w, h, 6); ctx.fill(); ctx.shadowBlur = 0; ctx.beginPath(); ctx.moveTo(x - 5, y - 8); ctx.lineTo(x + 5, y - 8); ctx.lineTo(x, y - 1); ctx.fill(); L.forEach((l, i) => txt(ctx, l, x, y - h + 6 + i * 13 * textScale(), 9.5, '#1b1d21', 'center', { outline: false, normal: true })); };
  UI.bubble = function (ctx, s, x, y, a) { ctx.save(); ctx.globalAlpha *= a == null ? 1 : a; HX.say(ctx, String(s), clamp(x, 90, W - 90), y); ctx.restore(); };
  /* menus: one dark sheet, the row you are on in amber */
  const pm0 = podMenu;
  podMenu = function (title, items, o) {
    o = o || {}; const m = pm0(title, items, o); m.o2 = o; m.render = function (ctx) {
      const L = this.layout(), T0 = { outline: false }, k = Save.s.reduce ? 1 : Ease.outCubic(clamp(this.t / 0.16, 0, 1)); ctx.fillStyle = 'rgba(5,6,9,' + 0.62 * k + ')'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 12);
      ctx.fillStyle = 'rgba(17,19,23,0.97)'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(L.x, L.y, L.w, L.h, 5); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = HX.A; ctx.fillRect(L.x, L.y, L.w, 3); txt(ctx, this.title, L.x + 18, L.y + 31, 19, '#fbf5e6', 'left', { outline: false, serif: true }); if (o.right) txt(ctx, o.right(), L.x + L.w - 18, L.y + 29, 12, HX.A, 'right', T0);
      if (o.text) txtWrap(ctx, o.text, L.x + 18, L.y + 54, L.w - 36, 11, '#cdc7b8', { outline: false, normal: true, lh: 1.4 });
      for (let i = this.scroll; i < Math.min(this.rows.length, this.scroll + L.vis); i++) { const r = this.rows[i], y = L.y0 + (i - this.scroll) * L.rh; if (r.head) { txt(ctx, r.head, L.x + 18, y + 23, 10, HX.A, 'left', T0); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(L.x + 18, y + 28, L.w - 36, 1); continue; }
        const on = i === this.sel; if (on) { ctx.fillStyle = HX.A; ctx.beginPath(); ctx.roundRect(L.x + 8, y + 1.5, L.w - 16, L.rh - 3, 3); ctx.fill(); } else if ((i - this.scroll) % 2) { ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fillRect(L.x + 8, y + 1.5, L.w - 16, L.rh - 3); }
        const c = on ? '#17130a' : r.dis ? '#6e6f70' : '#f3eee0', rw = r.right ? (setFont(ctx, 11), ctx.measureText(r.right).width + 14) : 0, mw = L.w - 40 - rw; txt(ctx, dtFit(ctx, r.label, 12.5, mw), L.x + 18, y + (r.sub ? 15.5 : 22), 12.5, c, 'left', T0); if (r.sub) txt(ctx, dtFit(ctx, r.sub, 9.8, r.right ? mw : L.w - 38), L.x + 18, y + 28.5, 9.8, on ? 'rgba(23,19,10,0.8)' : '#9f9c93', 'left', { outline: false, normal: true }); if (r.right) txt(ctx, r.right, L.x + L.w - 18, y + 22, 11, on ? '#17130a' : HX.A, 'right', T0); }
      if (this.rows.length > L.vis) { const q = L.vis / this.rows.length; ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(L.x + L.w - 5, L.y0, 3, L.vis * L.rh); ctx.fillStyle = HX.A; ctx.fillRect(L.x + L.w - 5, L.y0 + (this.scroll / this.rows.length) * L.vis * L.rh, 3, q * L.vis * L.rh); }
      txt(ctx, o.foot || '[' + Input.glyph('interact') + '] choose     [' + (Input.last === 'pad' ? 'B' : 'Esc') + '] back', L.x + L.w / 2, L.y + L.h - 9, 9, '#8f8c84', 'center', { outline: false, normal: true }); ctx.restore();
    }; return m;
  };
  Menu.prototype.render = function (ctx) {
    const v = this.vis(), rh = this.rowH * textScale(), h = this.height(), x = this.x, y = this.y, w = this.w, T0 = { outline: false }; if (!this.o.bare) { ctx.fillStyle = 'rgba(12,14,17,0.82)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill(); ctx.fillStyle = HX.A; ctx.fillRect(x, y, w, 2.5); } if (this.title) txt(ctx, this.title, x + 18, y + 29, 18, '#fbf5e6', 'left', { serif: true, outline: false });
    const y0 = y + (this.title ? 40 : 14), cw = (w - 20) / this.cols; this.rects = [];
    for (let i = 0; i < v.length; i++) {
      const row = Math.floor(i / this.cols) - this.scroll, col = i % this.cols; if (row < 0 || row >= this.maxRows) { this.rects[i] = null; continue; } const it = v[i], k = Ease.outCubic(clamp((this.t - row * 0.03) / 0.22, 0, 1)), rx = x + 10 + col * cw - (1 - k) * 24, ry = y0 + row * rh, on = i === this.sel; this.rects[i] = { x: x + 10 + col * cw, y: ry, w: cw - 4, h: rh - 2 }; ctx.globalAlpha = k; const label = typeof it.label === 'function' ? it.label() : it.label, dis = it.dis && it.dis();
      if (it.type === 'head') { txt(ctx, label, rx + 8, ry + rh * 0.72, 10.5, HX.A, 'left', T0); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(rx + 8, ry + rh - 3, cw - 22, 1); ctx.globalAlpha = 1; continue; } if (it.type === 'text') { txt(ctx, label, rx + 8, ry + rh * 0.7, 11, '#a9a69c', 'left', { normal: true, outline: false }); ctx.globalAlpha = 1; continue; }
      if (on) { if (this.hy == null || Save.s.reduce || this.cols > 1) this.hy = ry; else this.hy += (ry - this.hy) * Math.min(1, (Game.rdt || 0.016) * 18); const hy = Math.abs(this.hy - ry) < 0.5 ? ry : this.hy; ctx.fillStyle = HX.A; ctx.beginPath(); ctx.roundRect(rx, hy + 1, cw - 4, rh - 3, 3); ctx.fill(); }
      const fg = on ? '#17130a' : dis ? '#6e6f70' : '#f3eee0'; txt(ctx, label, rx + 10, ry + rh * 0.68, 13.5, fg, 'left', T0);
      if (it.type === 'slider') { const mn = it.min == null ? 0 : it.min, mx = it.max == null ? 1 : it.max, q = (it.get() - mn) / (mx - mn), sx = this.rects[i].x + this.rects[i].w * 0.55, sw = this.rects[i].w * 0.4; ctx.fillStyle = on ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.16)'; ctx.fillRect(sx, ry + rh * 0.45, sw, 4); ctx.fillStyle = on ? '#17130a' : HX.A; ctx.fillRect(sx, ry + rh * 0.45, sw * q, 4); ctx.beginPath(); ctx.arc(sx + sw * q, ry + rh * 0.45 + 2, 5.5, 0, TAU); ctx.fill(); }
      else if (it.type === 'toggle') txt(ctx, it.get() ? 'On' : 'Off', rx + cw - 16, ry + rh * 0.68, 12, on ? fg : it.get() ? HX.A : '#8f8c84', 'right', T0); else if (it.type === 'choice') txt(ctx, '<  ' + (it.fmt ? it.fmt(it.get()) : it.get()) + '  >', rx + cw - 16, ry + rh * 0.68, 12, on ? fg : HX.A, 'right', T0); else if (it.right) txt(ctx, typeof it.right === 'function' ? it.right() : it.right, rx + cw - 16, ry + rh * 0.68, 11.5, on ? fg : HX.A, 'right', T0); ctx.globalAlpha = 1;
    }
    const rows = Math.ceil(v.length / this.cols); if (rows > this.maxRows) { const top = y0, sh = this.maxRows * rh; ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x + w - 6, top, 3, sh); ctx.fillStyle = HX.A; ctx.fillRect(x + w - 6, top + sh * this.scroll / rows, 3, sh * this.maxRows / rows); }
    const it = v[this.sel], sub = it && (typeof it.sub === 'function' ? it.sub() : it.sub); if (sub && !this.o.noSub) { const L = wrapText(ctx, sub, w - 30, 11, { normal: true }), sh = L.length * 15.5 * textScale() + 12, up = y + h + 6 + sh > H - 4 ? y - sh - 6 : y + h + 6; HX.pane(ctx, x, up, w, sh, 0.8); L.forEach((l, i) => txt(ctx, l, x + 15, up + 17 + i * 15.5 * textScale(), 11, '#e6e0d0', 'left', { outline: false, normal: true })); }
  };
  /* notes, banners and toasts */
  const hd0 = hookDT;
  hookDT = function () {
    hd0.apply(this, arguments); SCENES.Settings.prototype.render = function (ctx) { dtBackdrop(ctx, this.t, this.fac || (this.fac = 'county'), 0.45); this.menu.render(ctx); }; const nt = Game.note, rp = Render.post; Game.note = function (t, d) { const q = this.scene && this.scene.sneak; if (q && !q.talk) return; return nt.call(this, t, d); }; const rn = Game.render; Game.render = function () { const v = rn.apply(this, arguments); RX.again(); return v; }; const rz = Render.resize; Render.resize = function () { const q = Save.s && Save.s.quality; if (Save.s && Save.s.dtGfx !== '2d') { this.resScale = 1; Save.s.quality = 'high'; } try { return rz.apply(this, arguments); } finally { if (Save.s) Save.s.quality = q; RX.bx = null; } }; Render.post = function (ctx, o) { if (R3.on()) { Parts.draw(ctx, true); return; } return rp.call(this, ctx, o); };
    const chain = Game.renderCommon; Game.renderCommon = function (ctx) {
      const k0 = [this.noteS, this.bannerS, this.toasts, this.padLostT, this.iris]; this.noteS = this.bannerS = this.iris = null; this.toasts = []; this.padLostT = 0; try { chain.call(this, ctx); } finally { [this.noteS, this.bannerS, this.toasts, this.padLostT, this.iris] = k0; }
      const T0 = { outline: false }, b = this.bannerS, n = this.noteS; if (this.iris) { const k = 1 - this.iris.t / 0.35; ctx.strokeStyle = 'rgba(255,255,255,' + (1 - k) + ')'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(this.iris.x, this.iris.y, 70 * (1 - k) + 16, 0, TAU); ctx.stroke(); }
      if (b) { const L = wrapText(ctx, b.text, 330, 12), a = clamp(b.t * 3, 0, 1); let w = 0; for (const l of L) w = Math.max(w, ctx.measureText(l).width); w += 34; const h = L.length * 17 * textScale() + 12, x = W / 2 - w / 2, y = 14, c = b.icon === 'warn' ? '#ff7a5a' : b.icon === 'star' ? '#ffd24a' : HX.A; ctx.globalAlpha = a; HX.pane(ctx, x, y, w, h, 0.82, false); ctx.fillStyle = c; ctx.fillRect(x, y, w, 2.5); L.forEach((l, i) => txt(ctx, l, W / 2, y + 20 + i * 17 * textScale(), 12, '#fff', 'center', T0)); ctx.globalAlpha = 1; }
      if (n && Save.s.subtitles) { const full = wrapText(ctx, n.text, 470, 12, { normal: true }), a = clamp(Math.min(n.t * 5, (n.max - n.t) * 3), 0, 1); let w = 0; for (const l of full) w = Math.max(w, ctx.measureText(l).width); w += 34; const lh = 17 * textScale(), h = full.length * lh + 13, touch = Input.touch && Input.last === 'touch' && Input.wantControls, x = W / 2 - w / 2, y = touch ? 124 : H - 16 - h - (Game.scene instanceof PodScene && Game.scene.act && !Game.ov.length ? 96 : 0); ctx.globalAlpha = a; HX.pane(ctx, x, y, w, h, 0.8); let c = n.st.n; full.forEach((l, i) => { txt(ctx, l.slice(0, Math.max(0, c)), x + 17, y + 19 + i * lh, 12, '#f7f1e2', 'left', { outline: false, normal: true }); c -= l.length + 1; }); ctx.globalAlpha = 1; }
      this.toasts.forEach((to, i) => { const k = Ease.outBack(clamp(to.t / 0.3, 0, 1)) * clamp((3.8 - to.t) / 0.3, 0, 1), x = W - 252 * k - 10, y = 92 + i * 46; HX.pane(ctx, x, y, 244, 40, 0.88); const s = to.sub || to.text2 || ''; txt(ctx, dtFit(ctx, to.title || to.text || '', 12.5, 220), x + 14, y + (s ? 17 : 25), 12.5, '#fff', 'left', T0); if (s) txt(ctx, dtFit(ctx, s, 10, 220), x + 14, y + 32, 10, '#c9c4b6', 'left', { outline: false, normal: true }); });
      if (this.padLostT > 0) { HX.pane(ctx, W / 2 - 160, 200, 320, 44, 0.9); txt(ctx, 'Controller disconnected.', W / 2, 227, 13, '#fff', 'center', T0); }
    };
  };
})();
/* ==========================================================================
   THE FIGHT, UP CLOSE - a camera at your shoulder, weight behind the punches.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
(() => {
  const D = DTFight.prototype, land0 = D.land, ko0 = D.ko, up0 = D.update, rd0 = D.render, fin0 = D.finish, w2 = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return a + d * t; };
  /* you in front on the left, him facing you, the crowd behind him */
  DTFight.cam = function (F) {
    const f = DTF.on, me = f.me.o, him = f.him.o, dt = Math.min(0.05, Game.rdt || 0.016), t = f.sc.st.me.t; if (!f.cx3) { for (const n of f.sc.st.people) if (n !== f.n) n.bub = null; f.cy3 = me.ang + 0.98; f.cx3 = [f.cx, f.cy]; f.cr = 150; f.ck = 1; } const end = f.end; if (end) f.cy3 += dt * 0.5; else f.cy3 = w2(f.cy3, me.ang + 0.98, Math.min(1, dt * 1.7)); const k = Math.min(1, dt * 6); f.cx3[0] = lerp(f.cx3[0], f.cx, k); f.cx3[1] = lerp(f.cx3[1], f.cy, k);
    const d = Math.hypot(me.x - him.x, me.y - him.y), slow = f.slow > 0, r = end ? 74 : clamp(74 + d * 0.66, 86, 160) - (slow ? 14 : 0); f.cr = lerp(f.cr, r, Math.min(1, dt * (slow ? 10 : 3))); const Y = f.cy3, c = Math.cos(Y), s = Math.sin(Y), x = f.cx3[0], z = f.cx3[1] + 7, hy = end ? 20 : 27, to = [x - c * f.cr, hy + (end ? 14 : 13), z - s * f.cr]; const q = RX.clip(t, [x, hy, z], to, false); f.ck = q < f.ck ? lerp(f.ck, q, Math.min(1, dt * 18)) : lerp(f.ck, q, Math.min(1, dt * 2.5)); F.yaw = Y; return { p: [lerp(x, to[0], f.ck), lerp(hy + 14, to[1], f.ck), lerp(z, to[2], f.ck)], l: [x + c * 6, hy - (end ? 6 : 1), z + s * 6], fov: 48 + (f.shake > 5 ? 2 : 0), yaw: Y, hide: false, skip: f.cr * f.ck * 0.86, keep: him, t };
  };
  D.land = function (a, b, heavy) {
    const inv = b.inv > 0, block = b.block; land0.call(this, a, b, heavy); if (inv) return; const dx = a.o.x - b.o.x, dy = a.o.y - b.o.y, d = Math.hypot(dx, dy) || 1, L = this.d3 || (this.d3 = []); RX.shake = Math.max(RX.shake, Save.s.reduce ? 0 : heavy ? 2.1 : block ? 0.4 : 0.8); if (b.me && !block) this.hurt = heavy ? 1 : 0.55; if (heavy && !block) this.slow = 0.13; this.combo = a.me ? (this.comboT > 0 ? this.combo + 1 : 1) : 0; if (a.me) this.comboT = 1.3;
    const px = b.o.x + dx / d * 7, py = b.o.y + 7 + dy / d * 7; for (let i = 0; i < (heavy ? 26 : 12); i++) { const an = Math.random() * TAU, v = 20 + Math.random() * (heavy ? 95 : 55); L.push({ x: px, y: py, h: 34, vx: Math.cos(an) * v, vy: Math.sin(an) * v, vh: 10 + Math.random() * 70, t: 0.3 + Math.random() * 0.4, m: 0.7, c: block ? '#cfe0f0' : Math.random() < 0.5 ? '#fff2cc' : '#ffb44e', s: 1 + Math.random() * 1.6 }); } this.star3 = { x: px, y: py, h: 35, t: 0.16, r: heavy ? 46 : 24, a: Math.random() * TAU, c: block ? '#bcd4ea' : '#fff6dc' };
  };
  D.ko = function (a, b) { ko0.call(this, a, b); if (!Save.s.reduce) this.slow = 1.1; RX.shake = 3; };
  D.update = function (dt) { this.hurt = Math.max(0, num(this.hurt) - dt * 2.2); this.comboT = Math.max(0, num(this.comboT) - dt); for (const q of this.d3 || []) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.h += q.vh * dt; q.vh -= 210 * dt; if (q.h < 1) { q.h = 1; q.vh *= -0.3; q.vx *= 0.5; q.vy *= 0.5; } } if (this.d3) this.d3 = this.d3.filter(q => q.t > 0); if (this.star3 && (this.star3.t -= dt) <= 0) this.star3 = null; up0.call(this, dt); };
  D.finish = function () { fin0.call(this); FPV.active = true; RX.dist = null; };
  const plate = (ctx, f, name, x, right, c, F) => {
    const w = 262, k = f.hp / f.max, X = right ? x - w : x, T0 = { outline: false }; f.show = f.show == null ? k : f.show + (k - f.show) * 0.06; ctx.save(); ctx.fillStyle = 'rgba(9,11,14,0.78)'; ctx.beginPath(); if (right) { ctx.moveTo(X + 14, 14); ctx.lineTo(X + w + 8, 14); ctx.lineTo(X + w + 8, 66); ctx.lineTo(X, 66); } else { ctx.moveTo(X - 8, 14); ctx.lineTo(X + w - 14, 14); ctx.lineTo(X + w, 66); ctx.lineTo(X - 8, 66); } ctx.fill(); ctx.restore();
    const px = right ? X + w - 44 : X, bx = right ? X + 18 : X + 52, bw = w - 70; if (c) { ctx.fillStyle = '#3a4149'; ctx.fillRect(px, 18, 44, 44); dtFace(ctx, c, px, 18, 44, 44, { F, yaw: right ? -0.5 : 0.5, pose: f.s === 'hit' ? { k: 'hit', p: 0.2 } : null }); }
    txt(ctx, name, right ? bx + bw : bx, 31, 14, '#fbf5e6', right ? 'right' : 'left', { outline: false, serif: true }); const bar = (v, col, y, h) => { ctx.fillStyle = col; ctx.fillRect(right ? bx + bw * (1 - v) : bx, y, bw * v, h); }; ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(bx, 37, bw, 12); bar(f.show, '#fff0d0', 37, 12); bar(k, k < 0.3 ? '#e8452f' : right ? '#ef8a2e' : '#58b96a', 37, 12); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(bx, 53, bw, 4); bar(f.sta / 100, f.sta < 20 ? '#a0713a' : '#7db8ee', 53, 4);
  };
  D.render = function (ctx) {
    if (!FPV.on() || !R3.fcam) return rd0.call(this, ctx); const sc = this.sc, st = sc.st, f = this.him, S = (x, y, h) => HX.spot(sc, x, y, h), sz = (x, y) => { const p = FPV.last.p; return clamp(110 / Math.max(20, Math.hypot(x - p[0], y - p[2])), 0.4, 2.4); };
    if (f.s === 'heavy' && !f.done) { const k = clamp(f.st / 0.5, 0, 1), p = S(f.o.x, f.o.y + 7, 28), z = sz(f.o.x, f.o.y); ctx.strokeStyle = 'rgba(255,74,44,' + (0.4 + 0.6 * k) + ')'; ctx.lineWidth = 3 + k * 2; ctx.beginPath(); ctx.arc(p[0], p[1], (120 - 78 * k) * z, 0, TAU); ctx.stroke(); }
    for (const q of this.d3 || []) { const p = S(q.x, q.y, q.h); if (p[2]) continue; ctx.globalAlpha = clamp(q.t * 4, 0, 1); ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(p[0], p[1], q.s * sz(q.x, q.y), 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
    if (this.star3) { const s = this.star3, p = S(s.x, s.y, s.h), r0 = s.r * sz(s.x, s.y) * (1.3 - s.t * 2); ctx.globalAlpha = clamp(s.t * 9, 0, 1); ctx.fillStyle = s.c; ctx.beginPath(); for (let i = 0; i < 18; i++) { const a = s.a + i / 18 * TAU, r = i % 2 ? r0 * 0.3 : r0 * (0.8 + (i * 7 % 5) * 0.09); ctx.lineTo(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r); } ctx.fill(); ctx.globalAlpha = 1; }
    const put = []; for (const q of [...this.fx].reverse()) { const p = S(q.x, q.y + 43, 52 + q.t * 16); if (p[2]) continue; p[1] = Math.max(98, p[1]); for (const o of put) if (Math.abs(o[0] - p[0]) < (o[2] + q.s.length * q.px) * 0.62 && Math.abs(o[1] - p[1]) < 28) p[1] = o[1] + 30; put.push([p[0], p[1], q.s.length * q.px]); ctx.globalAlpha = clamp((0.9 - q.t) * 3, 0, 1); txt(ctx, q.s, p[0], Math.max(112, p[1] + 14), q.px * 1.9 * (1 + Math.max(0, 0.12 - q.t) * 4), q.c, 'center', { fixed: true, serif: true, lw: 5 }); } ctx.globalAlpha = 1;
    if (this.hurt > 0) { const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H); g.addColorStop(0, 'rgba(200,20,10,0)'); g.addColorStop(1, 'rgba(200,20,10,' + 0.6 * this.hurt + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (this.end || this.slow > 0.3) { ctx.fillStyle = '#000'; ctx.fillRect(0, H - 34, W, 34); }
    plate(ctx, this.me, st.me.name.toUpperCase(), 24, false, DT_BY[st.me.id], st.fac); plate(ctx, f, this.n.name.toUpperCase().slice(0, 18), W - 24, true, DT_BY[this.n.cid], st.fac);
    const left = Math.max(0, Math.ceil(this.coT)), hot = left <= 5; txt(ctx, this.coIn ? 'HERE' : String(left), W / 2, 50, 32, hot ? (Math.sin(Game.time * 12) > 0 ? '#fff' : '#ff5a44') : '#ffd98a', 'center', { serif: true, fixed: true, lw: 5 }); txt(ctx, 'OFFICERS', W / 2, 20, 9.5, hot ? '#ffb0a0' : '#e6e0d0', 'center', { lw: 3 });
    if (this.combo > 1 && this.comboT > 0) txt(ctx, this.combo + ' HITS', 40, 120, 26 + Math.max(0, this.comboT - 1.15) * 60, '#ffd24a', 'left', { serif: true, fixed: true, lw: 5 });
    if (this.t < 0.75 && !this.end) txt(ctx, 'FIGHT', W / 2, H * 0.4, 84 + (0.75 - this.t) * 90, '#fff3da', 'center', { serif: true, fixed: true, lw: 9 }); if (this.end && this.end.t > 0.25) { const L = { win: 'DOWN HE GOES', lose: 'LIGHTS OUT', broken: 'BROKEN UP', ran: 'YOU RAN', yield: 'HANDS DOWN' }[this.end.k]; txt(ctx, L, W / 2, H * 0.32, 64, this.end.k === 'win' ? '#ffb53a' : '#fff3da', 'center', { serif: true, fixed: true, lw: 8 }); }
    if (Input.last !== 'touch' && !this.end && this.t < 9) { const K = [['interact', 'jab'], ['use', 'heavy'], ['crouch', 'block'], ['jump', 'dodge']]; let x = W / 2 - 150; ctx.globalAlpha = clamp(9 - this.t, 0, 1); for (const [a, l] of K) { const w = HX.key(ctx, a === 'jump' && Input.last === 'pad' ? 'Y' : Input.glyph(a), x, H - 16, 10.5); txt(ctx, l, x + w + 6, H - 15.5, 12, '#fff', 'left', { lw: 3 }); x += w + 58; } ctx.globalAlpha = 1; }
  };
})();
/* ==========================================================================
   REC IN THE YARD - the door at the end of the gym leads outside. Pull-ups,
   laps against the clock, hoops, and a town to look at.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
POD_PLACES[10] = 'THE YARD';
Object.assign(FUN_FEATS, { yd_out: { n: 'Actual Sky', d: 'Step out into the yard.' }, yd_pull: { n: 'Kiss the Bar', d: 'Do fifteen pull-ups in one go.' }, yd_lap: { n: 'Going Nowhere Fast', d: 'Run a lap of the yard in under fourteen seconds.' }, yd_big: { n: 'The Big Night', d: 'Get over the fence.' }, yd_ghost: { n: 'Never Here', d: 'Escape a jail without one officer raising the alarm.' }, yd_five: { n: 'All Five', d: 'Escape from every jail.' } }); DT.jailFeats.push('yd_out', 'yd_pull', 'yd_lap', 'yd_big', 'yd_ghost', 'yd_five');
(() => {
  const b0 = PodMap.build; PodMap.build = function () { b0.call(this); if (this.tiers[10]) return; Yard.map(); this.tiers[6].objs.push({ type: 'yarddoor', x: 1376, y: 380 }); };
  { const Q = PodScene.prototype, e0 = Q.enter; Q.enter = function (p) { e0.call(this, p); if (!p.resume && this.st.me.t === this.st.cell.t) this.st.me.ang = this.myCell().top ? Math.PI / 2 : -Math.PI / 2; FPV.active = false; RX.dist = null; }; }
  const P = PodScene.prototype, cl = v => clamp(v, 0, 100), say = (n, t) => { n.bub = { text: t, t: 2.6 }; };
  const oval = k => { const x0 = 330, y0 = 250, w = 540, h = 270, r = 90, s1 = w - 2 * r, s2 = h - 2 * r, q = Math.PI / 2 * r, L = 2 * s1 + 2 * s2 + 4 * q; let d = ((k % 1) + 1) % 1 * L; const seg = [[s1, u => [x0 + r + u, y0, 0]], [q, u => { const a = -Math.PI / 2 + u / r; return [x0 + w - r + Math.cos(a) * r, y0 + r + Math.sin(a) * r, a + Math.PI / 2]; }], [s2, u => [x0 + w, y0 + r + u, Math.PI / 2]], [q, u => { const a = u / r; return [x0 + w - r + Math.cos(a) * r, y0 + h - r + Math.sin(a) * r, a + Math.PI / 2]; }], [s1, u => [x0 + w - r - u, y0 + h, Math.PI]], [q, u => { const a = Math.PI / 2 + u / r; return [x0 + r + Math.cos(a) * r, y0 + h - r + Math.sin(a) * r, a + Math.PI / 2]; }], [s2, u => [x0, y0 + h - r - u, -Math.PI / 2]], [q, u => { const a = Math.PI + u / r; return [x0 + r + Math.cos(a) * r, y0 + r + Math.sin(a) * r, a + Math.PI / 2]; }]]; for (const [l, f] of seg) { if (d <= l) return f(d); d -= l; } return seg[0][1](0); };
  P.yardIn = function () {
    const st = this.st, me = st.me; me.t = 10; me.x = 700; me.y = 655; me.ang = -Math.PI / 2; this.view = 10; this.fade = 1; FPV.yaw = -Math.PI / 2; RX.dist = null; Snd.sfx('creak'); Fun.feat('yd_out'); const ck = podClock(st); if (!st.day['yard' + ck.day]) { st.day['yard' + ck.day] = 1; st.mood = cl(st.mood + 8); Game.note(dtPick(['The door opens and there it is. Sky. Nobody has stolen it.', 'Fresh air. It smells of cut grass and somebody else having a barbecue.', 'You stand still for a second. Everybody does, the first second.']) + ' +8 mood.', 5); }
    const pool = st.people.filter(n => (n.t === 6 || n.t === 1) && !n.sleeping && !n.role && !(st.court || []).includes(n.id) && !n.hunt && num(n.anger) < 3).slice(0, 60); for (let i = pool.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const spots = [].concat([0, 1, 2, 3, 4].map(i => ({ k: 'jog', u: i / 5 + Math.random() * 0.1, v: 0.030 + Math.random() * 0.018 })), [[1040, 330], [1130, 300], [1080, 400], [1160, 420]].map(p => ({ k: 'ball', p })), [[446, 164], [716, 164], [930, 164], [980, 654]].map(p => ({ k: 'sit', p, a: Math.PI / 2 })), [[590, 347], [625, 413]].map((p, i) => ({ k: 'sit', p, a: i ? -Math.PI / 2 : Math.PI / 2 })), [[190, 252]].map(p => ({ k: 'pull', p })), [[250, 300], [256, 330], [300, 590], [1330, 400], [880, 600], [905, 612]].map(p => ({ k: 'stand', p, a: Math.random() * TAU })));
    st.yard = []; spots.forEach((s, i) => { const n = pool[i]; if (!n) return; n.t = 10; n.path = []; n.seat = null; n.wait = 1e6; n.yk = s; n.act = 'idle'; if (s.p) { n.x = s.p[0]; n.y = s.p[1]; } if (s.a != null) n.ang = s.a; st.yard.push(n.id); });
  };
  P.yardOut = function (kick) {
    const st = this.st, me = st.me; for (const id of st.yard || []) { const n = st.people[id]; if (!n) continue; n.t = kick ? 1 : 6; n.x = kick ? 1180 + Math.random() * 100 : 1200 + Math.random() * 120; n.y = kick ? 600 + Math.random() * 60 : 300 + Math.random() * 160; n.wait = Math.random() * 12; n.yk = null; n.pose = null; n.act = 'idle'; } st.yard = null; this.lap = null; if (kick) { me.t = 1; me.x = 1240; me.y = 700; } else { me.t = 6; me.x = 1330; me.y = 380; me.ang = Math.PI; FPV.yaw = Math.PI; } this.view = me.t; this.fade = 1; RX.dist = null; Snd.sfx('creak');
  };
  P.yardTick = function (dt) {
    const st = this.st, me = st.me, ph = this.phase(); if (me.t !== 10) { if (st.yard) this.yardOut(true), me.t = me.t === 10 ? 1 : me.t; return; } if (!st.yard) this.yardIn(); if (!ph.rec) { Game.note('The horn. Yard is closed. Everyone files in, squinting.', 4); return this.yardOut(true); }
    const lk = (n, x, y) => { n.ang = Math.atan2(y - n.y, x - n.x); }; const B = this.yb || (this.yb = { h: 0, t: 1, f: 0, x: 1040, y: 330, z: 20 }), court = [];
    for (const id of st.yard) { const n = st.people[id], s = n && n.yk; if (!s || n.t !== 10) continue; if (n.bub && (n.bub.t -= dt) <= 0) n.bub = null; if (n.path.length) continue; const near = Math.hypot(me.x - n.x, me.y - n.y);
      if (s.k === 'jog') { if (near < 26 || Game.ov.length) { n.act = 'idle'; continue; } s.u += s.v * dt; const [x, y, a] = oval(s.u); n.x = x + Math.sin(a) * -((id % 3) - 1) * 16; n.y = y + Math.cos(a) * ((id % 3) - 1) * 16; n.ang = a; n.act = 'walk'; n.walk = num(n.walk) + dt * 11; if (!n.bub && near < 120 && Math.random() < dt * 0.06) say(n, dtPick(['On your left.', 'Lap nine. Or two.', 'They cannot stop me. I am going in a circle.', 'My knees are doing life.'])); }
      else if (s.k === 'pull') { s.c = num(s.c) + dt * 0.75; const p = s.c % 1; n.act = 'idle'; n.ang = Math.PI / 2; if (this.pulling) { n.x = 118; n.y = 226; n.ang = 0; n.pose = { k: 'cheer', p: 0 }; } else { n.x = s.p[0]; n.y = 228; n.pose = { k: 'pull', p: Math.max(0, Math.sin(p * Math.PI)) }; } }
      else if (s.k === 'sit') { n.act = 'sit'; n.pose = null; n.ang = s.a; if (!n.bub && near < 150 && Math.random() < dt * 0.05) say(n, dtPick(['That cloud looks like parole.', 'Free sun. Only free thing in here.', 'I can see my house. Cannot. But I say it.', 'Somebody over there is mowing. Listen.'])); }
      else if (s.k === 'ball') { court.push(n); } else { n.act = 'idle'; if (near < 50) lk(n, me.x, me.y); } }
    if (court.length > 1) { B.t -= dt; const h = court[B.h % court.length]; if (B.f > 0) { B.f -= dt * (B.shot ? 0.9 : 1.6); const k = 1 - Math.max(0, B.f); B.x = lerp(B.x0, B.x1, k); B.y = lerp(B.y0, B.y1, k); B.z = lerp(24, B.shot ? 49 : 24, k) + Math.sin(k * Math.PI) * (B.shot ? 34 : 12); if (B.f <= 0 && B.shot) { B.shot = false; Snd.sfx('thud', { v: 0.15 }); const g = court[Math.random() * court.length | 0]; if (Math.random() < 0.5) say(h, dtPick(['Wet.', 'Off the glass. Meant that.', 'Foul! That was a foul!'])); B.h = court.indexOf(g); B.f = 1; B.x0 = 1090; B.y0 = 240; B.x1 = g.x; B.y1 = g.y; } } else { B.x = h.x + Math.cos(num(h.ang)) * 9; B.y = h.y + 7 + Math.sin(num(h.ang)) * 9; B.z = 6 + Math.abs(Math.sin(Game.time * 7)) * 17; if (B.t <= 0) { B.t = 1 + Math.random() * 1.6; B.f = 1; B.x0 = B.x; B.y0 = B.y; if (Math.random() < 0.4) { B.shot = true; B.x1 = 1090; B.y1 = 234; } else { const o = (B.h + 1 + (Math.random() * (court.length - 1) | 0)) % court.length; B.h = o; B.x1 = court[o].x; B.y1 = court[o].y + 7; } } }
      for (const n of court) { if (n.tx == null || Math.random() < dt * 0.5) { n.tx = 1020 + Math.random() * 200; n.ty = 260 + Math.random() * 220; } const dx = n.tx - n.x, dy = n.ty - n.y, d = Math.hypot(dx, dy); if (d > 6) { n.x += dx / d * 62 * dt; n.y += dy / d * 62 * dt; n.act = 'walk'; n.walk = num(n.walk) + dt * 10; n.ang = Math.atan2(dy, dx); } else { n.act = 'idle'; lk(n, B.x, B.y); } } }
    // laps: round the four cones, against the clock
    const L = this.lap; if (L) { L.t += dt; const c = YARD.cones[(L.i + 1) % 4]; if (Math.hypot(c[0] - me.x, c[1] - me.y) < 62) { L.i = (L.i + 1) % 4; Snd.sfx('tick'); if (L.i === 1) this.lapDone(); } if (L.t > 60) this.lap = null; }
  };
  P.lapDone = function () { const st = this.st, L = this.lap, t = L.t, ck = podClock(st), k = 'lap' + ck.day, best = num(Save.data.scores.dtLap, 999); st.day[k] = num(st.day[k]) + 1; const pay = st.day[k] <= 4; if (pay) { st.mood = cl(st.mood + 3); st.health = cl(num(st.health, 100) + 2); st.hunger = cl(st.hunger - 2); } let s = 'Lap: ' + t.toFixed(1) + ' seconds.'; if (t < best) { Save.data.scores.dtLap = +t.toFixed(2); Save.write(); s += best < 999 ? ' New best!' : ' Now beat it.'; Snd.sting('good'); if (pay) st.respect += 1; } else { s += ' Best is ' + best.toFixed(1) + '.'; Snd.sfx('chime'); } if (t < 14) Fun.feat('yd_lap'); Game.note(s + (pay ? ' +3 mood, +2 health.' : ' Your legs have stopped sending thanks.'), 3.5); L.t = 0; };
  /* pull-ups: press at the top of the swing. It gets faster. So does your heart. */
  P.pullups = function () {
    const sc = this, st = this.st, me = st.me, A = dtStat({ cid: me.id }), o = { t: 0, p: 0, n: 0, miss: 0, sp: 0.62, good: 0, over: false, fl: 0, msg: 'Press when the marker is in the green.',
      update(dt) { this.t += dt; this.fl = Math.max(0, this.fl - dt * 3); const I = Input.menu, P1 = Input.state(['main']).press, hit = I.ok || P1.interact || P1.jump || Input.ptr.click; if (this.over) { me.pose = null; if (this.t > 0.8 && (hit || I.back)) this.close(); return; } this.p += dt * this.sp; if (this.p >= 1) { if (!this.good) this.bad('Too slow.'); this.p -= 1; this.good = 0; } const h = Math.sin(clamp(this.p, 0, 1) * Math.PI); this.hh = lerp(num(this.hh), this.good || this.p < 0.5 ? h : h * 0.6, Math.min(1, dt * 14)); me.pose = { k: 'pull', p: this.hh }; me.x = YARD.bars.x; me.y = 228; me.ang = Math.PI / 2; if (hit && this.t > 0.3) { if (this.good) return; const z = this.zone(); if (Math.abs(this.p - 0.5) < z) { this.good = 1; this.n++; this.fl = 1; this.sp = Math.min(1.75, 0.62 + this.n * 0.045); Snd.sfx(this.n % 5 ? 'step' : 'chime'); RX.shake = 0.25; } else this.bad(this.p < 0.5 ? 'Early.' : 'Late.'); } if (I.back) this.end(); },
      zone() { return Math.max(0.055, 0.135 + A.str * 0.008 - this.n * 0.0035); }, bad(m) { this.good = 1; this.miss++; this.msg = m; Snd.sfx('deny'); if (this.miss >= 3) this.end(); },
      end() { this.over = true; this.t = 0; const ck = podClock(st), k = 'pull' + ck.day, first = !st.day[k], best = num(Save.data.scores.dtPull); st.day[k] = 1; const r = first ? Math.min(6, Math.floor(this.n / 4)) : 0; st.respect += r; st.health = cl(num(st.health, 100) + (first ? 4 : 0)); st.hunger = cl(st.hunger - 3); if (this.n > best) { Save.data.scores.dtPull = this.n; Save.write(); } if (this.n >= 15) Fun.feat('yd_pull'); this.msg = this.n + ' pull-up' + (this.n === 1 ? '' : 's') + '.' + (this.n > best && best ? ' New best!' : ' Best: ' + Math.max(best, this.n) + '.') + (r ? '  Respect +' + r + '.' : ''); Snd.sting(this.n >= 8 ? 'good' : 'bad'); },
      close() { Game.pop(); sc.pulling = false; sc.cam3 = null; me.pose = null; me.y = 280; RX.dist = null; },
      render(ctx) { const w = 420, x = W / 2 - w / 2, y = H - 92, z = this.zone(); txt(ctx, String(this.n), W * 0.27, 230, 96 + this.fl * 26, this.fl > 0 ? '#ffd24a' : '#fff8e8', 'center', { serif: true, fixed: true, lw: 8 }); if (!this.over) { HX.pane(ctx, x - 14, y - 12, w + 28, 46, 0.72, false); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(x, y, w, 12); ctx.fillStyle = '#58b96a'; ctx.fillRect(x + (0.5 - z) * w, y, z * 2 * w, 12); ctx.fillStyle = '#fff'; ctx.fillRect(x + clamp(this.p, 0, 1) * w - 2, y - 5, 4, 22); } txt(ctx, this.msg, W / 2, this.over ? H - 70 : y + 28, this.over ? 18 : 10.5, '#fff', 'center', { lw: 3 }); for (let i = 0; i < 3; i++) txt(ctx, 'X', W * 0.27 - 22 + i * 22, 262, 17, i < this.miss ? '#ff5a44' : 'rgba(255,255,255,0.25)', 'center', { serif: true, lw: 3 }); if (this.over) { HX.key(ctx, Input.glyph('interact'), W / 2 - 34, H - 38, 11); txt(ctx, 'drop', W / 2, H - 37.5, 12, '#fff', 'left', { lw: 3 }); } } };
    this.pulling = true; for (const id of st.yard || []) { const n = st.people[id]; if (n && n.yk && n.yk.k === 'pull') { n.x = 118; n.y = 226; n.ang = 0; n.pose = { k: 'cheer', p: 0 }; } } Game.noteS = null; this.act = null; this.cam3 = () => { const a = Math.sin(Game.time * 0.25) * 0.35 + 1.25; return { p: [190 + Math.cos(a) * 96, 30, 236 + Math.sin(a) * 96], l: [190, 40, 236], fov: 50 }; }; Game.push(o);
  };
  const fa = P.findAct;
  P.findAct = function () {
    const st = this.st, me = st.me, ph = this.phase(), ck = podClock(st), D = st.disc || {}, O = PodMap.tiers[me.t].objs, near = (ty, r) => O.find(o => o.type === ty && Math.hypot(o.x - me.x, o.y - me.y) < r); if (st.seg) return fa.call(this);
    if (me.t === 6 && near('yarddoor', 56)) return ph.rec && !(D.noRec > st.t) ? { label: 'Go out to the yard', fn: () => this.yardIn() } : { label: 'The yard is closed', fn: () => Fun.pop('Rec is 13:00 and 18:30.') };
    if (me.t === 10) { const a = fa.call(this); if (near('ydoor', 60)) return { label: 'Back inside', fn: () => this.yardOut() }; if (near('pullup', 46)) return { label: 'Pull-ups', fn: () => this.pullups() }; if (near('dips', 44)) return { label: 'Dips', hold: 1.2, fn: () => { const k = 'dip' + ck.day; st.day[k] = num(st.day[k]) + 1; if (st.day[k] > 3) return Fun.pop('Your arms have left the building.'); st.mood = cl(st.mood + 3); st.health = cl(num(st.health, 100) + 3); st.respect += 1; Fun.pop('DIPS  +3 MOOD  +3 HEALTH', true); } }; if (near('yhoop', 50)) return { label: 'Shoot around', fn: () => Game.push(this.shootOverlay(null)) }; if (near('track', 46) && !this.lap) return { label: 'Run a lap against the clock', fn: () => { this.lap = { t: 0, i: 1 }; this.act = null; Snd.sfx('bell'); Game.note('Round the cones. Hold sprint. You are running from nothing, very quickly.', 3.5); } }; if (me.y < 58) return { label: 'Look at the town', fn: () => { const k = 'town' + ck.day; if (!st.day[k]) { st.day[k] = 1; st.mood = cl(st.mood + 6); } Game.note(dtPick(['A bus goes by. Everyone on it is looking at a phone. You wave anyway.', 'The water tower says GREYWATER. It has said it all year. You respect the commitment.', 'Somebody is hanging out washing. Two shirts and a towel. You watch the whole thing.', 'A dog trots along the outside of the fence, stops, looks at you, and keeps going. Fair.', 'You can see the road out. It is a very ordinary road.']), 6); } }; return a; }
    return fa.call(this);
  };
  // officers carry torches after dark
  const beam = (c, k) => { const a = num(c.ang) + Math.sin(Game.time * 1.3 + (c.x | 0) % 7) * 0.12; return { p: [c.x + Math.cos(a) * 8, 26, c.y + 7 + Math.sin(a) * 8], d: [Math.cos(a), -0.16, Math.sin(a)], r: 260, a: 0.36, c: [1.9 * k, 1.75 * k, 1.35 * k], v: 0.085 }; };
  P.beams3 = function (t, night) { if (this.sneak) return this.sneak.beams(t); return night ? this.st.cos.filter(c => c.t === t).slice(0, 6).map(c => beam(c, 1)) : []; }; P.beamOf = beam;
  P.fx3 = function () { if (this.sneak) return this.sneak.fx(); const st = this.st; return { red: num(st.health, 100) < 25 ? 0.25 : 0, alarm: st.late || (st.pol && st.pol.brawl && st.me.t === 1) ? 0.7 : 0 }; };
  /* the ball, in both courts */
  const mesh = () => { if (!RX.ball) { const b = new Build6(), o = { su: 9, r: 1 }; b.add(new THREE.SphereGeometry(4.6, 40, 28), 0, 0, 0, '#c4622c', 'leather', 0, 0, 0, null, o); for (const [rx, ry] of [[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]]) b.add(new THREE.TorusGeometry(4.58, 0.09, 6, 64), 0, 0, 0, '#1c1512', 'rubber', rx, ry); for (const q of [-1, 1]) b.add(new THREE.TorusGeometry(3.4, 0.09, 6, 48), q * 3.06, 0, 0, '#1c1512', 'rubber', 0, Math.PI / 2, 0); RX.ball = new THREE.Group(); b.into(RX.ball, { cast: true }); R3.sc.add(RX.ball); } return RX.ball; }, d0 = R3.draw;
  R3.draw = function (ctx, o) { if (this.r && RX.up && RX.stuff) { const b = mesh(), sc = Game.scene, st = sc && sc.st; b.visible = false; if (st && o.t === 10 && sc.yb && st.yard && !sc.sneak) { b.visible = true; b.position.set(sc.yb.x, sc.yb.z, sc.yb.y); b.rotation.x += 0.15; } else if (st && o.t === 6 && st.ball && o.fp) { b.visible = true; b.position.set(st.ball.x, 14 + num(st.ball.z), st.ball.y + 7); } } return d0.call(this, ctx, o); };
  const hud = P.hud; P.hud = function (ctx, st, ph, ck) { hud.call(this, ctx, st, ph, ck); const L = this.lap; if (L && st.me.t === 10 && !this.sneak) { txt(ctx, L.t.toFixed(1), W / 2, 60, 44, '#ffd24a', 'center', { serif: true, fixed: true, lw: 6 }); const c = YARD.cones[(L.i + 1) % 4]; HX.mark(ctx, this, c[0], c[1], 10, 'CONE', '#ffb03a'); } };
  // fights can happen outside too
  const df = P.dtFight; P.dtFight = function (n, why) { const me = this.st.me; if (me.t !== 10) return df.call(this, n, why); me.t = n.t = 6; try { return df.call(this, n, why); } finally { me.t = n.t = 10; if (DTF.on) { DTF.on.crowd = this.st.people.filter(p => p !== n && p.t === 10 && Math.hypot(p.x - me.x, p.y - me.y) < 330).slice(0, 9); DTF.on.home = DTF.on.crowd.map(p => ({ x: p.x, y: p.y })); DTF.on.crowd.forEach((p, i) => { p.path = []; p.ringA = i / 9 * TAU + 0.3; }); } } };
  const up = P.update; P.update = function (dt) { if (RX.busy() && FPV.on() && !Game.ov.length) return; if (this.sneak) { FPV.look(this, dt); this.blink += dt; this.fade = Math.max(0, this.fade - dt * 1.8); return this.sneak.update(dt); } if (!this.sleeping && !Game.ov.length && !(this.st && this.st.seg) && Input.state(['main']).press.sw) { this.pockets(); return; } up.call(this, dt); if (Game.scene === this && !this.sleeping && this.st && !this.st.released) this.yardTick(dt); };
  const rd = P.render; P.render = function (ctx) { if (Game.ov.length && this.fade > 0 && !Game.trans) this.fade = Math.max(0, this.fade - (Game.rdt || 0.016) * 2); if (FPV.on() || this.sneak) return this.artRender(ctx); return rd.call(this, ctx); };
  // signs for the new door
})();
/* ==========================================================================
   THE BIG NIGHT - you, a spoon, some soap, and five jails full of torches.
   The tier, the dayroom, the gym, the yard, the fence.
   Walk is quiet, sprint is not. Crouch behind the tables. Throw soap.
   Produced by Jack Orville Rose Jr
   ========================================================================== */
const BIG = { keys: ['county', 'riverside', 'northgate', 'armoury', 'harbour'], open(i) { return i === 0 || !!num(Save.data.scores['bn_' + this.keys[i - 1]]) || !!num(Save.data.scores['bn_' + this.keys[i]]); } };
const BIG_SAY = {
  huh: ['Hm?', 'Who is there?', 'What was that?', 'Hello?', 'I heard that.'], see: ['HEY!', 'STOP RIGHT THERE!', 'RUNNER!', 'I SEE YOU!', 'YOU! ORANGE!'], lost: ['Where did he go?', 'He was RIGHT there.', 'Nothing. Rats.', 'I need a new job.', 'Control, it was nothing. Again.'], soap: ['Is that... soap?', 'Why is there soap.', 'Lavender?', 'Somebody dropped the soap.'], idle: ['Quiet night.', 'Four more hours.', 'I should have been a dentist.', 'Did I lock the gym?', 'La la la, doing my rounds.', 'My torch is a loyal friend.'],
  caught: ['"Nice try," says the officer, kindly, and walks you back.', 'You are walked back to where you started. He holds the door for you. It is humiliating.', '"Where were you going?" You say "the bathroom". There is a bathroom in your cell.', 'He is not even angry. He is just disappointed.', 'You are caught. Somebody on tier three starts a slow clap.']
};
class BigNight {
  constructor(sc, o) {
    const st = sc.st; this.sc = sc; this.o = o; this.lv = o.lv || 1; this.t = 0; this.stage = -1; this.sus = 0; this.alarms = 0; this.caughtN = 0; this.lives = o.lives || 3; this.soap0 = this.soap = o.soap == null ? 3 : o.soap; this.fl = []; this.rings = []; this.shots = []; this.wind = 1; this.limit = 600; this.alarm = 0;
    this.keep = { t: st.t, cos: st.cos, me: { t: st.me.t, x: st.me.x, y: st.me.y }, people: st.people.map(n => [n.t, n.x, n.y, n.act, n.wait, n.pose]) }; sc.sneak = this; sc.act = null; sc.cook = null; sc.sleeping = false; Game.noteS = Game.bannerS = null;
    const abs = POD.BOOK + st.t; st.t = Math.ceil((abs - 130) / 1440) * 1440 + 130 - POD.BOOK; for (const n of st.people) { const c = sc.cellOf(n), b = c.bunk[n.b]; n.t = c.t; n.x = b.x; n.y = b.y; n.path = []; n.act = 'sleep'; n.pose = null; n.bub = null; n.seat = null; }
    this.group = new THREE.Group(); this.build3(); Snd.setTrack('danger'); Snd.tension = 0.25; this.next();
  }
  say(t, d) { this.talk = true; Game.note(t, d); this.talk = false; }
  /* ---------- the route ---------- */
  setup() {
    const sc = this.sc, st = sc.st, lv = this.lv, ct = st.cell.t, G = (path, o) => Object.assign({ path, i: 0 }, o || {}), loop = [[230, 178], [700, 178], [1200, 178], [1240, 382], [1200, 584], [700, 584], [230, 584], [200, 382]], rot = (a, k) => a.slice(k).concat(a.slice(0, k)), N = [];
    if (ct > 1) { const c = sc.myCell(); N.push({ n: 'THE TIER', t: ct, s: [c.spot.x, c.spot.y, c.top ? Math.PI / 2 : -Math.PI / 2], goal: { x: 1320, y: 424, r: 62, label: 'STAIRS', act: 'Down the stairs' }, say: 'Your door is open. The spoon did that. Get to the stairs at the end of the tier. Stay out of the light.', carts: [[c.dx > 700 ? 330 : 1040, c.top ? 584 : 178], [760, c.top ? 178 : 584], [1200, 300]], g: [G(rot(loop, c.top ? 5 : 1))].concat(lv > 1 ? [G(rot(loop, c.top ? 2 : 5).reverse())] : [], lv > 3 ? [G([[1240, 300], [1240, 480]])] : []) }); }
    N.push({ n: 'THE DAYROOM', t: 1, s: ct > 1 ? [1290, 430, Math.PI] : [sc.myCell().spot.x, sc.myCell().spot.y, sc.myCell().top ? Math.PI / 2 : -Math.PI / 2], item: { x: 140, y: 392, r: 52, label: 'KEYS', act: 'Lift the keys', hold: 1.1, got: 'You have the gym keys. They jingle. Of course they jingle.' }, goal: { x: 1240, y: 736, r: 58, label: 'GYM DOOR', act: 'Unlock the gym', hold: 1.2, need: 'Locked. The keys are on the officers\' desk, across the room.' }, say: 'The keys to the gym are on the CO desk, on the far side. Tables are good for hiding under. That is their second job.', carts: [[330, 250], [980, 590], [1190, 560]], g: [G([[260, 420], [260, 250], [420, 250], [260, 250], [260, 560]], { slow: 1 }), G([[560, 385], [960, 385], [960, 540], [380, 540], [380, 385]])].concat(lv > 2 ? [G([[1160, 250], [1160, 640], [1000, 640], [1000, 220]])] : [], lv > 4 ? [G([[420, 190], [1120, 190]], { slow: 1 })] : []) });
    N.push({ n: 'THE GYM', t: 6, s: [700, 680, -Math.PI / 2], item: { x: 110, y: 380, r: 60, label: 'BOLT CUTTERS', act: 'Take the bolt cutters', hold: 1.2, got: 'Bolt cutters, under the weights. Exactly where Big Roscoe said. He wants one honey bun. For life.' }, goal: { x: 1368, y: 380, r: 60, label: 'YARD DOOR', act: 'Out to the yard', hold: 1, need: 'Outside there is a fence. You will want the bolt cutters first. Under the weights.' }, say: 'Bolt cutters are hidden with the weights on the left. The yard door is on the right. The floor squeaks if you run.', carts: [[420, 640], [900, 220], [1150, 620], [250, 200]], g: [G([[400, 380], [1000, 380], [1000, 560], [400, 560]])].concat(lv > 1 ? [G([[1240, 180], [1240, 600]])] : [], lv > 3 ? [G([[220, 160], [220, 620], [560, 620]])] : []) });
    const cut = [[430, 34], [860, 34], [1130, 34]][Math.random() * 3 | 0]; N.push({ n: 'THE YARD', t: 10, s: [700, 672, -Math.PI / 2], goal: { x: cut[0], y: cut[1], r: 46, label: 'CUT HERE', act: 'Cut the fence', hold: 6, keep: true, loud: true }, say: 'Two towers, two lights. Cut the fence where the wire is thin. It takes a while and it is not a quiet job.', carts: [[330, 640], [905, 560], [560, 180], [1190, 150]], lights: true, g: [G([[300, 120], [1080, 120], [1080, 170], [300, 170]])].concat(lv > 2 ? [G([[930, 420], [930, 620], [420, 620], [280, 420]])] : [], lv > 4 ? [G([[1180, 560], [1310, 560], [1310, 200]])] : []) });
    return N;
  }
  next() { if (!this.S) this.S = this.setup(); this.stage++; const s = this.S[this.stage]; if (!s) return this.win(); this.load(s); this.say(s.say, 7); this.title = 2.6; Snd.sfx('unlock'); }
  load(s) {
    const st = this.sc.st, me = st.me; me.t = s.t; me.x = s.s[0]; me.y = s.s[1]; me.ang = s.s[2]; me.pose = null; me.walk = 0; this.sc.view = s.t; this.sc.fade = 1; FPV.yaw = s.s[2]; FPV.pitch = 0; RX.dist = null; this.s = s; this.have = !s.item; this.held = 0; this.cut = 0; this.hide = null; this.sus = 0; this.alarm = 0; this.shots = []; this.rings = []; this.still = 0; this.sorry = 1.2;
    const names = ['CO Brandt', 'CO Tully', 'CO Marsh', 'CO Ibsen']; this.g = s.g.map((g, i) => ({ id: 'g' + i, name: names[i % 4], co: true, t: s.t, x: g.path[0][0], y: g.path[0][1], ang: 0, walk: 0, path: [], way: g.path, i: 1, wait: 0.6 + i * 0.5, slow: g.slow, st: 'walk', sus: 0, sweep: Math.random() * 9, route: [], look: { style: ['short', 'grey', 'bald', 'buzz'][i % 4], bw: 1 + (i % 2) * 0.14, bh: 1.02, hairL: 20, skin: [24, 40, [58, 44, 36, 62][i % 4]] } })); st.cos = this.g; this.L = s.lights ? [0, 1].map(i => ({ i, x: i ? 1000 : 400, y: 400, u: i * 0.5, lock: 0 })) : [];
    if (!this.carts) return; for (let i = 0; i < 4; i++) { const c = s.carts[i], m = this.carts[i]; m.visible = !!c; if (c) m.position.set(c[0], 0, c[1] + 4); } const it = s.item; this.kit.visible = !!it; if (it) { this.kit.position.set(it.x + (s.t === 1 ? 0 : 6), s.t === 1 ? 19 : 4, s.t === 1 ? 352 : it.y); this.kit.children.forEach((c, i) => { c.visible = (i === 0) === (s.t === 1); }); } this.hole.visible = s.t === 10; if (s.t === 10) this.hole.position.set(s.goal.x, 0, 12);
  }
  build3() {
    const g = this.group, B = () => new Build6(), mk = b => { const q = new THREE.Group(); b.into(q, R3.mat); g.add(q); return q; }; R3.init(); if (!RX.stuff) return RX.got.then(() => { if (this.sc.sneak === this) { this.build3(); this.load(this.s); } }); this.carts = [0, 1, 2, 3].map(i => {
      const b = B(), st = { m: 0.95 }, cv = ['#7f8f96', '#8a8474', '#6f8394', '#8d8f88'][i]; for (const x of [-20, 20]) for (const z of [-12, 12]) { b.cyl(x, 17, z, 0.8, 24, '#b4b9b9', 'steel', null, Object.assign({ seg: 12 }, st)); b.cyl(x, 2.2, z, 2.2, 1.4, '#1b1d1f', 'rubber', null, { ax: 'z', seg: 22 }); b.box(x, 4.2, z, 1.6, 2.2, 2.6, '#9da2a2', 'steel', st); } for (const y of [5.6, 28.6]) { for (const z of [-12, 12]) b.cyl(0, y, z, 0.8, 41, '#b4b9b9', 'steel', null, Object.assign({ ax: 'x', seg: 12 }, st)); for (const x of [-20, 20]) b.cyl(x, y, 0, 0.8, 25, '#b4b9b9', 'steel', null, Object.assign({ ax: 'z', seg: 12 }, st)); }
      b.soft(0, 17.4, 0, 38.6, 22.4, 23, 3, cv, 'linen', 0, 0, { r: 1 }); for (const z of [-12.3, 12.3]) b.box(0, 27.8, z, 39, 2.4, 0.7, cv, 'linen', { b: 0.3 }); b.pipe([[-20, 29, -9], [-27, 33, -9], [-27, 33, 9], [-20, 29, 9]], 0.8, '#b4b9b9', 'steel', Object.assign({ seg: 10 }, st)); const R = Art.rng(60 + i), cs = ['#c4702c', '#d9d6ca', '#b8642a', '#c9cdcc', '#8696a0', '#d0cabb']; for (let k = 0; k < 9; k++) b.soft(-13 + (k % 3) * 13 + R() * 3, 29 + (k % 2) * 1.6, -7 + (k / 3 | 0) * 7 + R() * 2, 14 + R() * 4, 5.4, 10 + R() * 3, 2.4, cs[k % 6], 'linen', R() * 3, 1.6); return mk(b); });
    const k = this.kit = new THREE.Group(); { const b = B(), o = { m: 1, r: 0.8 }; b.add(new THREE.TorusGeometry(3, 0.28, 10, 40), 0, 1, 0, '#c9cdcd', 'steel', Math.PI / 2, 0, 0, null, o); for (const [a, c] of [[0.2, '#c2a04a'], [0.8, '#b9bdbd'], [1.5, '#c2a04a'], [2.3, '#b9bdbd']]) { const x = Math.cos(a), z = Math.sin(a), at = r => [x * r, 1, z * r]; b.cyl(...at(4.2), 1.25, 0.32, c, 'steel', null, Object.assign({ seg: 20 }, o)); b.box(...at(6.8), 4.4, 0.32, 0.8, c, 'steel', Object.assign({ ry: -a, b: 0.06 }, o)); b.box(x * 8.4 - z * 0.6, 1, z * 8.4 + x * 0.6, 1.1, 0.32, 0.9, c, 'steel', Object.assign({ ry: -a, b: 0.06 }, o)); } const q = new THREE.Group(); b.into(q, R3.mat); k.add(q); }
    { const b = B(), o = { m: 1, r: 0.8 }; for (const s of [-1, 1]) { b.pipe([[-20, 2, s * 6.4], [-12, 2, s * 5], [-2, 2, s * 1.6], [2, 2, s * -0.6]], 0.95, '#a32a20', 'rubber', { seg: 12 }); b.pipe([[-4, 2, s * 2.4], [2, 2, s * -0.4]], 1.1, '#8d9292', 'steel', Object.assign({ seg: 10 }, o)); b.box(6, 2, s * 1.3, 8, 1.5, 2, '#8d9292', 'steel', Object.assign({ ry: s * 0.12, b: 0.3 }, o)); } b.cyl(2, 2, 0, 1.4, 2.6, '#6d7272', 'steel', null, Object.assign({ seg: 20 }, o)); const q = new THREE.Group(); b.into(q, R3.mat); k.add(q); } g.add(k);
    { const b = B(); for (let i = 0; i < 7; i++) b.pipe([[-15 + i * 5, 2, (i % 2) * 2 - 1], [-17 + i * 5.4, 16, 2 + (i % 3)], [-15 + i * 5 + (i % 2 ? 4 : -4), 33, 0]], 0.4, '#ffb53a', 'glow', { seg: 5, em: 'on', e: 0.5 }); this.hole = mk(b); } this.soapM = [0, 1, 2, 3].map(() => { const b = B(); b.box(0, 0, 0, 5.2, 2.2, 3.4, '#e9c3c9', 'plaster', { b: 0.9, r: 0.5 }); const q = mk(b); q.visible = false; return q; });
    this.ringM = [0, 1, 2, 3].map(() => { const m = RX.flat(new THREE.RingGeometry(0.95, 1, 72), '#ffd98a', 0.8); m.rotation.x = -Math.PI / 2; m.visible = false; g.add(m); return m; }); R3.sc.add(g);
  }
  /* ---------- eyes and ears ---------- */
  tall(q) { return q.x < 0 || q.y < 0 || q.x >= 1382 || (q.h > 100 || (q.w > 60 && q.h > 60 && this.s.t === 10)); }
  clear(ax, ay, bx, by, low) {
    const t = this.s.t, dx = bx - ax, dy = by - ay, hit = q => { let lo = 0, hi = 1; for (const [s, d, a, b] of [[ax, dx, q.x, q.x + q.w], [ay, dy, q.y, q.y + q.h]]) { if (Math.abs(d) < 1e-6) { if (s < a || s > b) return false; } else { let p = (a - s) / d, r = (b - s) / d; if (p > r) { const z = p; p = r; r = z; } lo = Math.max(lo, p); hi = Math.min(hi, r); } } return lo < hi && hi > 0.02 && lo < 0.98; };
    for (const q of PodMap.tiers[t].solid) { if (q.w > 800 && t <= 5 && t > 1 && q.y > 100 && q.y < 600) continue; if (q.h === 8 && t <= 5) continue; const T = this.tall(q); if ((T || low) && hit(q)) return false; } if (low) for (const c of this.s.carts) if (hit({ x: c[0] - 22, y: c[1] - 14, w: 44, h: 28 })) return false; return true;
  }
  /* how clearly he sees you, per second */
  sees(g) {
    const me = this.sc.st.me; if (this.hide && g.st !== 'chase') return 0; if (this.hide && num(this.hideSeen) <= 0) return 0; const dx = me.x - g.x, dy = me.y - g.y, d = Math.hypot(dx, dy), R = 246 + this.lv * 9; if (d > R) return 0; let da = Math.atan2(dy, dx) - g.face; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; const cone = Math.abs(da) < 0.44, side = Math.abs(da) < 1.15 && d < 95, near = d < (this.low ? 24 : 44); if (!cone && !near && !side) return 0; if (!this.clear(g.x, g.y, me.x, me.y, this.low)) return 0; let k = near ? 2.6 : cone ? lerp(2.5, 0.5, d / R) : 0.55; if (this.low) k *= 0.62; if (this.still > 0.6 && !near) k *= 0.8; if (g.st === 'chase') k = Math.max(k, 1.5); return k * (0.84 + this.lv * 0.05);
  }
  noise(x, y, r, why) { this.rings.push({ x, y, r, t: 0 }); for (const g of this.g) { if (g.st === 'chase') continue; const d = Math.hypot(g.x - x, g.y - y); if (d < r) { g.st = 'check'; g.tx = x; g.ty = y; g.route = null; g.wait = 0.45; g.why = why; if (!g.bub) g.bub = { text: dtPick(BIG_SAY.huh), t: 1.6 }; if (why !== 'soap') g.sus = Math.max(g.sus, 0.25); } } }
  walk(g, x, y, v, dt) {
    if (!g.route || g.rx !== x || g.ry !== y) { g.rx = x; g.ry = y; try { g.route = PodMap.path(this.s.t, g.x, g.y, x, y) || []; } catch (e) { g.route = [{ x, y }]; } g.stuck = 0; } const q = g.route[0]; g.path = []; if (!q) return true; const dx = q.x - g.x, dy = q.y - g.y, d = Math.hypot(dx, dy), s = v * dt; if (d <= s + 0.5) { g.x = q.x; g.y = q.y; g.route.shift(); return !g.route.length; } g.x += dx / d * s; g.y += dy / d * s; g.walk = num(g.walk) + dt * v * 0.085; g.path = [q]; let da = Math.atan2(dy, dx) - g.ang; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; g.ang += da * Math.min(1, dt * 6); return false;
  }
  guard(g, dt) {
    const me = this.sc.st.me, lv = this.lv, k = this.sees(g), v0 = (g.slow ? 46 : 58) + lv * 4; if (g.bub && (g.bub.t -= dt) <= 0) g.bub = null; g.sweep += dt; g.face = g.ang + (g.st === 'walk' && !g.path.length ? Math.sin(g.sweep * 1.5) * 0.9 : g.st === 'check' && g.at ? Math.sin(g.sweep * 2.1) * 1.3 : Math.sin(g.sweep * 1.1) * 0.16);
    if (k > 0) { g.sus = Math.min(1, g.sus + k * dt); g.lx = me.x; g.ly = me.y; g.lost = 0; } else { g.lost = num(g.lost) + dt; if (g.st !== 'chase') g.sus = Math.max(0, g.sus - dt * (g.st === 'walk' ? 0.32 : 0.1)); }
    if (g.st !== 'chase' && g.sus >= 1) { g.st = 'chase'; g.route = null; g.bub = { text: dtPick(BIG_SAY.see), t: 2 }; if (!this.alarm) { this.alarms++; Snd.sting('warn'); Snd.sfx('bell'); RX.shake = 0.8; } this.alarm = 1; for (const h of this.g) if (h !== g && h.st !== 'chase' && Math.hypot(h.x - g.x, h.y - g.y) < 420) { h.st = 'check'; h.tx = me.x; h.ty = me.y; h.route = null; h.wait = 0.3; } }
    if (g.st === 'chase') { if (g.lost > 2.8 + lv * 0.25) { g.st = 'check'; g.tx = g.lx; g.ty = g.ly; g.route = null; g.wait = 0; g.sus = 0.5; return; } this.walk(g, Math.round(g.lx / 12) * 12, Math.round(g.ly / 12) * 12, 132 + lv * 5, dt); if (Math.hypot(me.x - g.x, me.y - g.y) < 21 && !(this.hide && num(this.hideSeen) <= 0)) this.caught(g); return; }
    if (g.st === 'check') { if ((g.wait -= dt) > 0) { g.at = true; g.ang += clamp(((Math.atan2(g.ty - g.y, g.tx - g.x) - g.ang + Math.PI * 3) % TAU) - Math.PI, -dt * 4, dt * 4); g.path = []; if (g.done && g.wait < 0.1) { g.done = false; g.st = 'walk'; g.at = false; g.route = null; g.bub = { text: dtPick(g.why === 'soap' ? BIG_SAY.soap : BIG_SAY.lost), t: 2 }; g.why = null; } return; } g.at = false; if (this.walk(g, g.tx, g.ty, v0 * 1.35, dt)) { g.wait = 2.6; g.done = true; g.at = true; } return; }
    if ((g.wait -= dt) > 0) { g.path = []; return; } const w = g.way[g.i % g.way.length]; if (this.walk(g, w[0], w[1], v0, dt)) { g.i++; g.wait = 0.7 + Math.random() * 1.5; if (!g.bub && Math.random() < 0.16) g.bub = { text: dtPick(BIG_SAY.idle), t: 2.4 }; } if (g.sus > 0.35) { g.st = 'check'; g.tx = g.lx; g.ty = g.ly; g.route = null; g.wait = 0.8; g.bub = { text: dtPick(BIG_SAY.huh), t: 1.5 }; Snd.sfx('rise', { d: 0.3 }); }
  }
  tower(L, dt) {
    const me = this.sc.st.me, sp = 0.052 + this.lv * 0.007; if (L.lock > 0) { L.lock -= dt; L.x = lerp(L.x, me.x, Math.min(1, dt * 1.25)); L.y = lerp(L.y, me.y, Math.min(1, dt * 1.25)); } else { L.u += dt * sp; const a = L.u * TAU, x = (L.i ? 960 : 440) + Math.sin(a) * 340, y = 360 + Math.sin(a * 2 + L.i) * 235; L.x = lerp(L.x, x, Math.min(1, dt * 1.6)); L.y = lerp(L.y, y, Math.min(1, dt * 1.6)); }
    const d = Math.hypot(L.x - me.x, L.y - me.y); if (d < 54 && !this.hide) { this.lit = Math.min(1, num(this.lit) + dt * (this.low ? 0.75 : 1.25)); if (this.lit > 0.4) L.lock = 1.6; if (this.lit >= 1) { this.lit = 0.6; if (!this.alarm) { this.alarms++; Snd.sfx('bell'); Snd.sting('warn'); } this.alarm = 1; for (const g of this.g) if (g.st !== 'chase') { g.st = 'chase'; g.sus = 1; g.lx = me.x; g.ly = me.y; g.lost = 0; g.route = null; } } }
  }
  /* ---------- one tick ---------- */
  update(dt) {
    const sc = this.sc, st = sc.st, me = st.me, s = this.s; if (this.over) { this.over.t += dt; if (this.over.t > 1.4) this.finish(); return; } this.t += dt; this.title = Math.max(0, num(this.title) - dt); this.sorry = Math.max(0, num(this.sorry) - dt); this.hideSeen = Math.max(0, num(this.hideSeen) - dt); this.lit = Math.max(0, num(this.lit) - dt * 0.35); for (const r of this.rings) r.t += dt; this.rings = this.rings.filter(r => r.t < 0.9);
    const P = Input.state(['main']), pr = P.press; if (pr.pause || (Input.menu.back && Input.last !== 'pad')) return this.pause(); if (this.t > this.limit) { Game.banner('The sun comes up. So do two hundred officers.', 'warn', 5); return this.lose('Dawn got there first.'); }
    let mx = P.mx, my = P.my; const len = Math.hypot(mx, my); if (len > 1) { mx /= len; my /= len; } if (Input.last === 'touch') { if (pr.crouch) this.tLow = !this.tLow; } else this.tLow = false; this.low = (Input.last === 'touch' ? !!this.tLow : !!P.held.crouch) || !!this.hide; const run = !!P.held.sprint && !this.low && len > 0.3 && this.wind > 0.05 && !this.puff; this.wind = clamp(this.wind + dt * (run ? -0.2 : 0.17), 0, 1); if (this.wind <= 0.05) this.puff = true; if (this.wind > 0.4) this.puff = false;
    if (this.hide) { if (pr.interact || pr.use || pr.jump || len > 0.6 && this.hide.t > 0.4) { me.x = this.hide.x0; me.y = this.hide.y0; this.hide = null; Snd.sfx('creak'); } else this.hide.t += dt; } else if (len > 0.08) {
      const v = (this.low ? 56 : run ? 176 : 104) * dt, nx = me.x + mx * v, ny = me.y + my * v; if (!this.hit(nx, me.y)) me.x = nx; if (!this.hit(me.x, ny)) me.y = ny; me.ang = Math.atan2(my, mx); me.walk = num(me.walk) + dt * (this.low ? 5.5 : run ? 14 : 9); this.still = 0; this.stepT = num(this.stepT) - dt; if (this.stepT <= 0) { this.stepT = run ? 0.27 : this.low ? 0.7 : 0.46; Snd.sfx('step', { v: run ? 0.9 : this.low ? 0.12 : 0.35 }); if (run) this.noise(me.x, me.y, (s.t === 6 ? 215 : 175) + this.lv * 6); else if (!this.low) this.noise(me.x, me.y, 34); } } else this.still += dt; me.pose = this.hide ? null : this.low ? { k: 'sneak', p: 0 } : null;
    // soap
    if (pr.use && !this.hide) { if (this.soap > 0) { this.soap--; const a = FPV.on() ? FPV.yaw : me.ang, c = Math.cos(a), n = Math.sin(a); let r = 190; while (r > 30 && !this.clear(me.x, me.y, me.x + c * r, me.y + n * r, false)) r -= 12; this.shots.push({ x0: me.x, y0: me.y, x1: clamp(me.x + c * r, 20, 1380), y1: clamp(me.y + n * r, 20, 740), t: 0 }); Snd.sfx('whoosh'); me.ang = a; } else { Snd.sfx('deny'); Fun.pop('Out of soap.'); } } for (const q of this.shots) { if (q.t < 1) { q.t += dt * 1.7; if (q.t >= 1) { Snd.sfx('clatter'); this.noise(q.x1, q.y1, 270, 'soap'); } } }
    // things in reach
    let act = null; const at = (o, r) => Math.hypot(o.x - me.x, o.y - me.y) < r, I = s.item, G = s.goal; if (!this.hide) { for (const c of s.carts) if (Math.hypot(c[0] - me.x, c[1] - me.y) < 50) act = { label: 'Climb in with the laundry', fn: () => { const seen = this.g.some(g => g.st === 'chase' && this.sees(g) > 0); this.hide = { x0: me.x, y0: me.y, t: 0 }; this.hideSeen = seen ? 6 : 0; me.x = c[0]; me.y = c[1]; Snd.sfx('creak'); if (seen) this.say('He watched you climb in. He is still watching.', 2.5); } }; if (I && !this.have && at(I, I.r)) act = { label: I.act, hold: I.hold, fn: () => { this.have = true; this.kit.visible = false; Snd.sfx('pickup'); Snd.sting('good'); this.say(I.got, 4.5); if (s.t === 1) this.noise(me.x, me.y, 90); } }; if (at(G, G.r)) act = this.have ? { label: G.act, hold: G.hold, keep: G.keep, loud: G.loud, fn: () => this.next() } : { label: 'Locked', dead: G.need }; } else act = { label: 'Climb out', out: true };
    sc.act = act; if (act && act.hold) { if (P.held.interact || Input.tHeld.interact) { if (!act.keep) this.held += dt; else this.cut += dt; sc.hold = act.keep ? this.cut : this.held; if (act.loud) { this.snip = num(this.snip) - dt; if (this.snip <= 0) { this.snip = 0.85; Snd.sfx('snip'); this.noise(me.x, me.y, 150 + this.lv * 8); } } if (sc.hold >= act.hold) { this.held = 0; sc.hold = 0; act.fn(); return; } } else { this.held = 0; sc.hold = act.keep ? this.cut : 0; } } else { sc.hold = 0; this.held = 0; if (act && pr.interact && !act.out) { if (act.dead) { Snd.sfx('deny'); this.say(act.dead, 4); } else act.fn(); } }
    if (this.s !== s || this.over) return; if (this.sorry <= 0) for (const g of this.g) { this.guard(g, dt); if (this.s !== s || this.over || this.sorry > 0) return; } else for (const g of this.g) g.face = g.ang; for (const L of this.L) this.tower(L, dt);
    const chase = this.g.some(g => g.st === 'chase'); this.sus = Math.max(0, num(this.lit), ...this.g.map(g => g.sus)); if (this.alarm) { this.alarm = chase ? 1 : Math.max(0, this.alarm - dt * 0.25); this.siren = num(this.siren) - dt; if (chase && this.siren <= 0) { this.siren = 1.7; Snd.sfx('bell'); } } Snd.tension = lerp(num(Snd.tension), chase ? 1 : 0.25 + this.sus * 0.6, Math.min(1, dt * 2)); this.hb = num(this.hb) - dt; if (this.sus > 0.3 && this.hb <= 0) { this.hb = lerp(1, 0.42, this.sus); Snd.sfx('heart'); }
  }
  hit(x, y) { const sc = this.sc, t = this.s.t, d = t <= 5 && t === sc.st.cell.t ? sc.myCell().door : null; for (const q of sc.solids(t)) if (q !== d && x + 11 > q.x && x - 11 < q.x + q.w && y + 11 > q.y && y - 11 < q.y + q.h) return true; for (const c of this.s.carts) if (x + 9 > c[0] - 23 && x - 9 < c[0] + 23 && y + 9 > c[1] - 15 && y - 9 < c[1] + 15) return true; return false; }
  caught() {
    this.caughtN++; this.lives--; Snd.sfx('thud'); Snd.sting('bad'); RX.shake = 2; Input.haptic && Input.haptic(80); if (this.lives <= 0) return this.lose(dtPick(BIG_SAY.caught)); this.say(dtPick(BIG_SAY.caught) + '  ' + this.lives + (this.lives === 1 ? ' try' : ' tries') + ' left.', 5.5); this.load(this.s); this.sorry = 2.2;
  }
  win() { this.over = { win: true, t: 0 }; Snd.sting('good'); Snd.sfx('chime'); this.sc.fade = 0; }
  lose(why) { this.over = { win: false, t: 0, why }; Snd.sting('bad'); }
  end() { const sc = this.sc, st = sc.st, k = this.keep; R3.sc.remove(this.group); this.group.traverse(m => { if (m.geometry) m.geometry.dispose(); }); sc.sneak = null; sc.act = null; sc.hold = 0; st.cos = k.cos; st.t = k.t; Object.assign(st.me, k.me); st.me.pose = null; st.people.forEach((n, i) => { const q = k.people[i]; if (q) [n.t, n.x, n.y, n.act, n.wait, n.pose] = q; }); sc.view = st.me.t; sc.fade = 1; Snd.tension = 0; Snd.setTrack('sortie'); RX.dist = null; if (document.pointerLockElement) document.exitPointerLock(); }
  finish() { const r = { win: this.over.win, time: this.t, alarms: this.alarms, caught: this.caughtN, why: this.over.why, soap: this.soap }; this.end(); if (r.win) { Fun.feat('yd_big'); if (!r.alarms && !r.caught) Fun.feat('yd_ghost'); } this.o.done(r); }
  pause() { Game.push(podMenu('The Big Night', [{ label: 'Keep going', act: () => Game.pop() }, { label: 'Start this part again', sub: 'Costs a try. You have ' + this.lives + '.', dis: this.lives < 2 ? 'That was your last one.' : false, act: () => { Game.pop(); this.lives--; this.load(this.s); } }, { label: 'How to be a shadow', sub: 'Crouch behind tables. Sprint is loud. Soap makes a noise somewhere else. Laundry carts are cosy.', act: () => { } }, { label: 'Settings', act: () => Game.push(settingsOverlay()) }, { label: 'Give up', sub: 'Walk back to your cell with your hands up.', act: () => { Game.pop(); this.lose('You walked back. Nobody will ever know. Everybody knows.'); } }], { w: 480 })); }
  /* ---------- light and glass ---------- */
  fx() { return { alarm: this.alarm > 0 ? this.alarm : 0, red: this.alarm > 0.5 ? 0.3 : this.sus * 0.16, dark: 1, ex: this.s.t === 10 ? 1.1 : 1.25 }; }
  beams(t) { const o = []; if (t !== this.s.t) return o; for (const L of this.L) { const T = YARD.towers[L.i], p = [T[0], 186, T[1] + 32], d = [L.x - p[0], -186, L.y - p[2]], n = Math.hypot(...d); o.push({ p, d: d.map(v => v / n), r: 1700, a: Math.atan(56 / n), c: this.lit > 0.4 && L.lock > 0 ? [6.4, 3.6, 2.4] : [4.6, 4.4, 3.8], v: 0.045 }); } for (const g of this.g) { const a = g.face == null ? g.ang : g.face, k = g.st === 'chase' ? 1.5 : 1; o.push({ p: [g.x + Math.cos(a) * 8, 27, g.y + 7 + Math.sin(a) * 8], d: [Math.cos(a), -0.15, Math.sin(a)], r: 330, a: 0.42, c: g.st === 'chase' ? [3.4, 1.5, 1.1] : g.sus > 0.35 ? [3, 2.3, 1.1] : [2.4 * k, 2.25 * k, 1.8 * k], v: 0.13 }); } return o; }
  draw3(o) {
    const me = this.sc.st.me; if (this.hide) o.me = null; else if (o.me) o.me.pose = me.pose; const tm = Game.time; if (this.kit && this.kit.visible) this.kit.rotation.y = tm; if (!this.soapM || !this.ringM) return; this.soapM.forEach((m, i) => { const q = this.shots[this.shots.length - 1 - i]; m.visible = !!q; if (q) { const k = Math.min(1, q.t); m.position.set(lerp(q.x0, q.x1, k), lerp(26, 1.4, k) + Math.sin(k * Math.PI) * 34, lerp(q.y0, q.y1, k)); m.rotation.set(k < 1 ? k * 9 : 0, k * 7, 0); } }); this.ringM.forEach((m, i) => { const r = this.rings[this.rings.length - 1 - i]; m.visible = !!r && r.r > 60; if (m.visible) { const k = Ease.outCubic(r.t / 0.9); m.position.set(r.x, 1.4, r.y + 5); m.scale.setScalar(Math.max(1, r.r * k)); m.material.uniforms.opacity.value = 1 - k; } });
  }
  hud(ctx) {
    const sc = this.sc, T0 = { outline: false }, s = this.s, left = Math.max(0, this.limit - this.t); if (this.over) { const k = clamp(this.over.t * 1.4, 0, 1); ctx.fillStyle = 'rgba(' + (this.over.win ? '255,240,210,' : '0,0,0,') + k + ')'; ctx.fillRect(0, 0, W, H); txt(ctx, this.over.win ? 'OUT' : 'BACK TO BED', W / 2, H / 2 + 24, 90, this.over.win ? '#1a1206' : '#fff3da', 'center', { serif: true, outline: false, fixed: true }); return; }
    // the eye: how close you are to being seen
    const u = this.sus, ex = W / 2, ey = 34, open = 3 + u * 9, col = this.alarm > 0.5 ? '#ff4a36' : u > 0.35 ? '#ffb53a' : u > 0.02 ? '#fff' : 'rgba(255,255,255,0.45)'; ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(ex - 22, ey); ctx.quadraticCurveTo(ex, ey - open * 2, ex + 22, ey); ctx.quadraticCurveTo(ex, ey + open * 2, ex - 22, ey); ctx.stroke(); if (u > 0.02) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ex, ey, 2 + u * 5, 0, TAU); ctx.fill(); } txt(ctx, this.hide ? (num(this.hideSeen) > 0 ? 'HE SAW YOU GET IN' : 'HIDDEN') : this.alarm > 0.5 ? 'RUN' : u > 0.35 ? 'SUSPICIOUS' : this.low ? 'LOW' : '', ex, ey + 28, 11, col, 'center', { lw: 3 });
    txt(ctx, s.n, 18, 42, 26, '#fbf5e6', 'left', { serif: true, fixed: true, lw: 4 }); txt(ctx, !this.have ? 'Get the ' + s.item.label.toLowerCase() : s.goal.label === 'CUT HERE' ? 'Cut the fence' : 'Reach the ' + s.goal.label.toLowerCase(), 19, 60, 11.5, HX.A, 'left', { lw: 3 }); txt(ctx, 'DAWN IN ' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'), W - 18, 36, 17, left < 60 ? '#ff7a62' : '#fbf5e6', 'right', { serif: true, fixed: true, lw: 4 }); txt(ctx, 'TRIES ' + this.lives + '     SOAP ' + this.soap, W - 18, 55, 11, '#e9e4d6', 'right', { lw: 3 });
    if (this.wind < 0.98) { ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(ex - 40, 74, 80, 4); ctx.fillStyle = this.puff ? '#ff7a62' : '#8fd4ff'; ctx.fillRect(ex - 40, 74, 80 * this.wind, 4); }
    for (const g of this.g) { if (g.sus < 0.06 && g.st === 'walk') continue; const p = HX.spot(sc, g.x, g.y + 7, 56), off = p[2] || p[0] < 20 || p[0] > W - 20, x = clamp(p[0], 34, W - 34), y = clamp(p[1], 96, H - 110), c = g.st === 'chase' ? '#ff4a36' : '#ffb53a'; txt(ctx, g.st === 'chase' ? '!' : '?', x, y, off ? 26 : 30, c, 'center', { serif: true, fixed: true, lw: 5 }); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y - 10, 19, 0, TAU); ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 10, 19, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(g.sus, 0, 1)); ctx.stroke(); }
    const tg = this.have ? s.goal : s.item; HX.mark(ctx, sc, tg.x, tg.y, s.t, tg.label, '#8ff0a0'); if (Save.s.podMap !== false && !(Input.touch && Input.last === 'touch')) { const mw = 150, x0 = W - mw - 18, y0 = H - POD.MH * mw / POD.MW - 18, k = mw / POD.MW; HX.map(ctx, sc, x0, y0, mw); for (const g of this.g) { const a = num(g.face, g.ang); ctx.fillStyle = g.st === 'chase' ? 'rgba(255,80,60,0.45)' : 'rgba(255,230,160,0.3)'; ctx.beginPath(); ctx.moveTo(x0 + g.x * k, y0 + g.y * k); ctx.arc(x0 + g.x * k, y0 + g.y * k, 262 * k, a - 0.44, a + 0.44); ctx.fill(); } for (const L of this.L) { ctx.strokeStyle = '#fff6d8'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x0 + L.x * k, y0 + L.y * k, 54 * k, 0, TAU); ctx.stroke(); } for (const c of s.carts) { ctx.fillStyle = '#7fc4ee'; ctx.fillRect(x0 + c[0] * k - 2, y0 + c[1] * k - 1.4, 4, 2.8); } ctx.fillStyle = '#8ff0a0'; ctx.beginPath(); ctx.arc(x0 + tg.x * k, y0 + tg.y * k, 2.6, 0, TAU); ctx.fill(); }
    HX.prompt(ctx, sc); if (Input.last !== 'touch' && this.t < 26) { let x = 18; ctx.globalAlpha = clamp((26 - this.t) / 3, 0, 1); for (const [a, l] of [['crouch', 'crouch'], ['sprint', 'run (loud)'], ['use', 'throw soap']]) { const w = HX.key(ctx, Input.glyph(a), x, H - 20, 10); txt(ctx, l, x + w + 6, H - 19.5, 11, '#fff', 'left', { lw: 3 }); setFont(ctx, 11); x += w + 20 + ctx.measureText(l).width; } ctx.globalAlpha = 1; }
    if (this.title > 0) { const a = clamp(Math.min(this.title * 2, (2.6 - this.title) * 4), 0, 1); ctx.globalAlpha = a; txt(ctx, s.n, W / 2, H * 0.42, 66, '#fff3da', 'center', { serif: true, fixed: true, lw: 8 }); ctx.globalAlpha = 1; } void T0;
  }
}
(() => {
  const P = PodScene.prototype, d0 = R3.draw, hud = P.hud; R3.draw = function (ctx, o) { const sc = Game.scene; if (sc && sc.sneak && o.fp) sc.sneak.draw3(o); return d0.call(this, ctx, o); }; P.hud = function (ctx, st, ph, ck) { if (this.sneak) return this.sneak.hud(ctx); return hud.call(this, ctx, st, ph, ck); };
  // as its own mode, one jail at a time
  DT_MODES.splice(1, 0, { id: 'bignight', n: 'The Big Night', d: 'Break out in person. Torches, tables, towers and a bar of soap. Five jails, each one harder.', o: {} }); MODES.push({ id: 'bignight', n: 'The Big Night', d: DT_MODES[1].d, kind: 'scene', scene: 'Pod', coop: 1, more: true }); MODE_BY_ID.bignight = MODES[MODES.length - 1];
  const rank = r => (!r.win ? 0 : r.alarms === 0 && r.caught === 0 ? 3 : r.caught === 0 ? 2 : 1); BIG.stars = n => ['', 'OUT', 'CLEAN', 'GHOST'][n];
  BIG.menu = () => podMenu('The Big Night', BIG.keys.map((k, i) => { const b = num(Save.data.scores['bn_' + k]), g = num(Save.data.scores['bg_' + k]); return { label: (i + 1) + '.  ' + FAC[k].n.charAt(0).toUpperCase() + FAC[k].n.slice(1), sub: BIG.open(i) ? ['Two torches at a time. Sleepy ones.', 'They walk in opposite directions here.', 'Bright walls, extra eyes in the dayroom.', 'Stone floors, dark corners, more boots.', 'Everybody is awake at Harbour.'][i] : 'Escape from the one before it first.', right: b ? BIG.stars(g) + '  ' + b + ' PTS' : BIG.open(i) ? 'NEW' : 'LOCKED', dis: BIG.open(i) ? false : 'Escape from ' + FAC[BIG.keys[i - 1]].short + ' first.', act: () => { Game.pop(); Flow.start('bignight', { fac: k }); } }; }), { w: 600, text: 'Two in the morning. Your cell door is not quite shut. Get through the tier, the dayroom, the gym and the yard before the sun comes up. Ghost means nobody ever raised the alarm.' });
  const start = Flow.start; Flow.start = function (mode, o) { if (mode !== 'bignight') { DT.big = null; return start.call(this, mode, o); } if (!R3.on()) { Game.toast('The Big Night needs 3D graphics', 'Settings, Graphics, 3D.', 'warn'); return; } const fac = (o && o.fac) || 'county'; start.call(this, 'pod', { days: 2, key: 'bn', fac }); DT.big = { fac }; this.last = { mode, o: { fac } }; };
  const en = P.enter; P.enter = function (p) {
    const big = DT.big && !p.resume ? DT.big : null; en.call(this, p); if (!big) return; const st = this.st, i = BIG.keys.indexOf(big.fac); st.fac = FAC[big.fac]; if (st.cell.t === 1) { st.cell.t = 2; } Game.noteS = Game.bannerS = null; if (st.tips) st.tips.length = 0; Game.ov.length = 0;
    new BigNight(this, { lv: i + 1, lives: 3 + (i > 3), soap: 3 + (i > 2), done: r => { DT.big = null; const g = rank(r), score = r.win ? 500 * (i + 1) + Math.max(0, Math.round((600 - r.time) * 2)) + (g === 3 ? 800 : g === 2 ? 300 : 0) + r.soap * 50 : 50; if (r.win) { Save.score('bn_' + big.fac, score); Save.data.scores['bg_' + big.fac] = Math.max(num(Save.data.scores['bg_' + big.fac]), g); if (BIG.keys.every(k => num(Save.data.scores['bn_' + k]))) Fun.feat('yd_five'); Save.write(); } const mm = Math.floor(r.time / 60) + ':' + String(Math.floor(r.time % 60)).padStart(2, '0'); Flow.modeResult('bignight', { win: r.win, score, lines: r.win ? [FAC[big.fac].n.charAt(0).toUpperCase() + FAC[big.fac].n.slice(1) + ', out in ' + mm + '.', g === 3 ? 'Ghost. Nobody ever raised the alarm. They will find the bed at breakfast.' : g === 2 ? 'Clean. A few raised voices, no hands on you.' : 'Caught ' + r.caught + ' time' + (r.caught === 1 ? '' : 's') + ' on the way. It still counts.', i < 4 && BIG.open(i + 1) ? 'Next: ' + FAC[BIG.keys[i + 1]].n + '.' : 'There are no more jails. You have run out of jails.'] : [r.why || 'Back in the cell by breakfast.', 'You lasted ' + mm + '.'] }); this.lastBig = r; } });
  };
  const lay = Touch.layout; Touch.layout = function () { lay.call(this); const sc = Game.scene; if (!sc || !sc.sneak || Game.ov.length) return; const pause = this.btns.find(b => b.id === 'pause'), u = this.unit(), s = clamp(68 * u * clamp(num(Save.s.btnSize, 1), 0.7, 1.4), 50, 112), m = Math.max(10, 12 * u), B = [pause].filter(Boolean), L = !!Save.s.lefty, add = (id, act, label, cx, cy, z, o) => { const X = L ? W - cx : cx; B.push(Object.assign({ id, act, label, x: X - z / 2, y: cy - z / 2, s: z, cx: X, cy }, o || {})); }, rx = W - m - s / 2, ry = H - m - s / 2; add('f1', 'interact', 'ACT', rx, ry, s, { big: true }); add('f2', 'use', 'SOAP', rx, ry - s - m, s * 0.9); add('f3', 'crouch', sc.sneak.tLow ? 'STAND' : 'LOW', rx - s - m, ry, s * 0.9); add('f4', 'sprint', 'RUN', rx - s - m, ry - s - m, s * 0.82); this.btns = B; };
  const en2 = P.enter; P.enter = function (p) { en2.call(this, p); const t = this.st.tips; if (!p.resume && !this.sneak && t && R3.on()) t.splice(1, 0, 'Look with the mouse (click first), the right stick, or a drag on the right of the screen. [V] or Select changes the camera. The gym on tier 1 leads out to the yard at rec time.'); };
  const ex = P.exit; P.exit = function () { if (this.sneak) this.sneak.end(); return ex.apply(this, arguments); };
  const re = DTResults.prototype.enter; DTResults.prototype.enter = function (o) { re.call(this, o); const l = Flow.last; if (!l || l.mode !== 'bignight') return; const i = BIG.keys.indexOf(l.o.fac); if (o.win && i < 4) this.menu.items.unshift({ label: 'Next jail', act: () => Flow.start('bignight', { fac: BIG.keys[i + 1] }) }); this.menu.items.splice(this.menu.items.length - 1, 0, { label: 'Pick a jail', act: () => Game.push(BIG.menu()) }); this.fac = l.o.fac; };
  // in the year, the night you planned for is a night you have to do
  const bo = P.boNight; P.boNight = function (auto) {
    if (auto || !R3.on()) return bo.call(this, auto); const st = this.st, y = st.year, b = y.law.bo, d = podClock(st).day, e = LAW_ESCAPES[b.id], rd = num(b.ready), log = (t) => { try { y.log.push({ d, t }); } catch (x) { /* no log */ } }; const go = () => { Game.pop(); b.state = 'done'; new BigNight(this, { lv: 1 + Math.min(4, Math.floor(d / 90)), lives: 1 + (rd >= 2) + (rd >= 5), soap: 1 + rd, done: r => { if (r.win) { y.escaped = 1; y.law.out = d + 1; Fun.feat('escape'); st.mood = 100; log('YOU ESCAPED. The ' + e[0] + ' worked.'); Game.push(podMenu('YOU ARE OUT', [{ label: 'Walk away from the building, slowly, with your head up', act: () => { Game.pop(); const fix = q => q.replace(/^(Served \d+ days), .*?\. Out on/, '$1, then left over the fence. Out on'), mr = Flow.modeResult; Flow.modeResult = function (m, r) { Flow.modeResult = mr; r.lines = r.lines.map(fix); r.score += 300; return mr.call(this, m, r); }; this.walkOut(); const m = Game.ov[Game.ov.length - 1]; if (m && m.o2) { m.title = 'OVER THE FENCE'; m.o2.text = fix(m.o2.text); } } }], { w: 640, text: 'There is a bus stop. There is a bench. It is the best bench in the world. Your version of the ' + e[0] + ' is a story the tier will tell for years. A judge somewhere is furious about the paperwork.' })); } else { y.term = num(y.term, 365) + 45; y.lost += 15; st.mood = clamp(st.mood - 25, 0, 100); st.respect = num(st.respect) + 4; log('Caught during the breakout. 45 days added.'); Snd.sfx('deny'); Game.push(podMenu('CAUGHT', [{ label: 'Back to the bunk', act: () => Game.pop() }], { w: 600, text: (r.why || 'So close.') + ' 45 days added, 15 good days lost. But everybody on the tier saw how far you got. Respect +4.' })); } } }); };
    Game.push(podMenu('Tonight', [{ label: 'Go', sub: 'You do this one yourself. ' + (1 + rd) + ' soap, ' + (1 + (rd >= 2) + (rd >= 5)) + ' ' + (rd >= 2 ? 'tries' : 'try') + '. Your prep bought those.', act: go }, { label: 'Roll over and go back to sleep', sub: 'Nobody has to know. The sentence stays what it is.', act: () => { Game.pop(); b.state = 'declined'; log('The night came. You stayed in bed.'); Game.note('You lie there and listen to somebody else\'s big night. It does not go well.', 5); } }], { w: 560, text: 'It is the night of the ' + e[0] + '. The spoon is in the lock. The tier is snoring in four-part harmony.' }));
  };
  // on the front page, near the top
  const te = DTTitle.prototype.enter; DTTitle.prototype.enter = function () { DT.big = null; te.call(this); const it = this.menu.items, i = it.findIndex(q => q.label === 'Other sentences'); it.splice(i, 0, { label: 'The Big Night', sub: 'Break out, in person. Five jails.', act: () => Game.push(BIG.menu()) }); it.find(q => q.label === 'Other sentences').sub = 'Two days, a week, two weeks, the Hole, the old Breakout.'; };
})();
/* ==========================================================================
   HOUSEKEEPING - fonts before the first frame, and the way back to the START
   library when the game was opened from there.   Produced by Jack Orville Rose Jr
   ========================================================================== */
function dtFonts(go0) { const go = () => { go0(); setTimeout(() => { if (R3.on()) R3.init(); }, 0); }; let done = false; const f = () => { if (!done) { done = true; go(); } }; try { Promise.all(['400 20px "Barlow Semi Condensed"', '600 20px "Barlow Semi Condensed"', '400 20px "Saira Stencil One"'].map(q => document.fonts.load(q))).then(f, f); } catch (e) { f(); } setTimeout(f, 2500); }
const Lib = { on: /[?&]library\b/.test(location.search) && window.parent !== window, shown: null, post(t, o) { if (!this.on) return; try { window.parent.postMessage(Object.assign({ type: 'library:' + t }, o || {}), location.origin); } catch (e) { /* not there */ } }, exit() { this.post('exit'); }, back(v) { if (this.shown === v) return; this.shown = v; this.post('back', { show: v }); } };
(() => {
  /* no 3D is the one thing a player has to be told, so it stays on the title for as long as it is true */
  const why3 = () => (Save.s.dtGfx === '2d' ? null : !R3.on() || !R3.init() ? ['3D is off, so this is the flat version of the game', 'Turn on graphics acceleration in your browser settings, close other game tabs, then reload.'] : RX.card() && RX.soft ? ['Your graphics card is not in use, so the picture is at its lowest', 'Turn on graphics acceleration in your browser settings, then reload.'] : null);
  const tr = DTTitle.prototype.render; DTTitle.prototype.render = function (ctx) {
    tr.call(this, ctx); if (!this.no3 && R3.ok === false) this.no3 = why3(); const n = this.no3; if (!n) return; const T0 = { outline: false, normal: true }, x = 48, w = W - 88, y = 20;
    HX.pane(ctx, x, y, w, 46, 0.92); ctx.fillStyle = '#ff7a5a'; ctx.fillRect(x, y, 3, 46); txt(ctx, dtFit(ctx, n[0], 13.5, w - 34), x + 17, y + 20, 13.5, '#fff', 'left', { outline: false }); txt(ctx, dtFit(ctx, n[1], 11.5, w - 34), x + 17, y + 37, 11.5, '#e2dccb', 'left', T0);
  };
  const te = DTTitle.prototype.enter; DTTitle.prototype.enter = function () { te.call(this); this.no3 = why3(); if (Lib.on) this.menu.items.push({ label: 'Exit to library', sub: 'Back to all the games.', act: () => Lib.exit() }); };
  const P = PodScene.prototype, pm = P.pauseMenu; P.pauseMenu = function () { pm.call(this); if (!Lib.on) return; const m = Game.ov[Game.ov.length - 1]; if (m && Array.isArray(m.rows)) m.rows.push({ label: 'Exit to library', sub: this.st.year ? 'Your year is saved first.' : 'Short sentences are not saved.', act: () => { if (this.st.year) try { Year.save(this.st); } catch (e) { /* full */ } Lib.exit(); } }); };
  if (Lib.on) setInterval(() => Lib.back(!(Game.scene instanceof PodScene) || Game.ov.length > 0), 300);
})();

/* ==========================================================================
   SECTION 22: THE GAME OBJECT - scene state machine, overlays, common UI
   Owns the scene manager, event bus wiring, unified input, audio, save,
   RNG and config. Systems talk through the bus and the shared tables.
   ========================================================================== */
const SCENES = { Boot: BootScene, Title: TitleScene, ModeSelect: ModeSelectScene, CharacterPrep: CharacterPrepScene, Cutscene: CutsceneScene, HomeDay: HomeScene,
  NightSortie: SortieScene, NightHome: NightHome, DawnReport: DawnReportScene, Results: ResultsScene, StoryMap: StoryMapScene, Settings: SettingsScene,
  Credits: CreditsScene, Wardrobe: WardrobeScene, Profile: ProfileScene, Ending: EndingScene, Interlude: InterludeScene, Panel: PanelScene, Splash: SplashScene, Listen: ListenScene, Market: MarketScene, After: AfterScene, FieldGuide: FieldGuideScene, WalkMenu: WalkMenuScene, Walk: WalkScene, WalkInterlude: WalkInterludeScene, Unlocked: UnlockedScene };

const Game = {
  time: 0, alpha: 1, scene: null, name: '', run: null, ov: [], toasts: [], noteS: null, bannerS: null, players: [{ dev: 'main', sid: null }], padOwner: {}, p1Dev: 'main',
  trans: null, debug: DEBUG, fps: 60, ms: 16, iris: null, crashed: false, lowT: 0, padLostT: 0, toyNight: false, chimeT: 0, bus: Bus, input: Input, audio: Snd, save: Save, cfg: CFG,
  /* Scene change with a transition: tear, blinds, iris, or lamp flicker. */
  go(name, p, type) {
    if (!SCENES[name]) return;
    const fx = this.scene && this.scene.activeS && this.scene.w ? (this.scene.activeS(0) || {}).sx : null, fy = this.scene && this.scene.activeS && this.scene.w ? ((this.scene.activeS(0) || {}).sy || 300) - 24 : null;
    this.trans = { type: type || 'flicker', t: 0, dur: 0.34, phase: 'out', name, p: p || {}, fx, fy };
    Snd.sfx(type === 'tear' ? 'tear' : 'page');
  },
  switchTo(name, p) {
    if (this.scene && this.scene.exit) this.scene.exit();
    this.ov.length = 0; this.noteS = null; this.bannerS = null; Input.wantControls = false; Input.capture = null;
    this.scene = new SCENES[name](); this.name = name; this.scene.enter(p || {});
  },
  push(o) { this.bannerS = null; this.ov.push(o); }, pop() { this.ov.pop(); },
  toast(title, sub, icon) { if (this.toasts.length > 4) this.toasts.shift(); this.toasts.push({ title, sub: sub || '', icon: icon || 'star', t: 0 }); },
  note(text, dur) { this.noteS = { text, t: 0, max: dur || 4.5, st: { n: 0 } }; },
  banner(text, icon, dur) { this.bannerS = text ? { text, icon: icon || 'warn', t: dur || 4 } : null; },
  onBlur() { Input.clearAll(); if (this.scene instanceof PlayScene && !this.ov.length && !this.trans) this.scene.openPause(); },
  update(dt) {
    Input.beginStep(); this.time += dt;
    Tw.update(dt); Parts.update(dt); Floaters.update(dt);
    for (const sp of Render.laundry) { if (Math.random() < dt * 0.15) sp.kick(FX.r(-30, 30)); sp.step(dt); }
    const tr = this.trans;
    if (tr) { tr.t += dt; if (tr.phase === 'out' && tr.t >= tr.dur) { this.switchTo(tr.name, tr.p); if (this.trans === tr) { tr.phase = 'in'; tr.t = 0; } } else if (tr.phase === 'in' && tr.t >= tr.dur) this.trans = null; }
    if (!(this.trans && this.trans.phase === 'out')) {
      if (this.ov.length) this.ov[this.ov.length - 1].update(dt); else if (this.scene) this.scene.update(dt);
    }
    for (let i = this.toasts.length - 1; i >= 0; i--) { this.toasts[i].t += dt; if (this.toasts[i].t > 3.8) this.toasts.splice(i, 1); }
    if (this.noteS) { const n = this.noteS; n.t += dt; typeOut(n.st, n.text, dt, 50); if (n.t > n.max) this.noteS = null; }
    if (this.bannerS) { this.bannerS.t -= dt; if (this.bannerS.t <= 0) this.bannerS = null; }
    Snd.hope = this.run && /Home|Sortie|Panel|Dawn/.test(this.name) ? Run.avgMorale(this.run) / 100 : this.name === 'Ending' || this.name === 'Credits' ? 0.9 : 0.55;
    if (this.iris) { this.iris.t -= dt; if (this.iris.t <= 0) this.iris = null; }
    this.padLostT = Math.max(0, this.padLostT - dt); this.chimeT -= dt;
    Snd.update(dt);
  },
  render() {
    const ctx = Render.ctx, S = Render.S; ctx.setTransform(S, 0, 0, S, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = G.ink; ctx.fillRect(0, 0, W, H);
    if (this.scene) this.scene.render(ctx);
    for (const o of this.ov) o.render(ctx);
    this.renderCommon(ctx);
    const tr = this.trans; if (tr) Render.transition(ctx, tr.type, tr.phase === 'out' ? Ease.inOutQuad(clamp(tr.t / tr.dur, 0, 1)) : 1 - Ease.inOutQuad(clamp(tr.t / tr.dur, 0, 1)), tr.fx, tr.fy);
    Filters.post(ctx);
    if (this.debug) this.renderDebug(ctx);
  },
  /* Notes (subtitles), hazard banners, keepsake toasts, device hints. Shared by every scene. */
  renderCommon(ctx) {
    const t = this.time;
    if (this.iris) { const k = 1 - this.iris.t / 0.35; ctx.strokeStyle = grey(255, 1 - k); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(this.iris.x, this.iris.y, 70 * (1 - k) + 16, 0, TAU); ctx.stroke(); }
    const b = this.bannerS;
    if (b) { setFont(ctx, 12); const tw = Math.min(620, ctx.measureText(b.text).width + 54), x = W / 2 - tw / 2, y = 92, pulse = 0.5 + 0.5 * Math.sin(t * TAU * 2), a = clamp(b.t * 3, 0, 1);
      ctx.globalAlpha = a; ctx.fillStyle = grey(0, 0.8); rrect(ctx, x, y, tw, 28, 6); ctx.fill(); ctx.strokeStyle = grey(255, 0.45 + pulse * 0.5); ctx.lineWidth = 1.5 + pulse; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
      UI.icon(ctx, b.icon, x + 18, y + 14, 13, G.white); txt(ctx, b.text, x + 34, y + 18, 12, G.white, 'left', { outline: false }); ctx.globalAlpha = 1; }
    const n = this.noteS;
    if (n && Save.s.subtitles) { const shown = n.text.slice(0, n.st.n), lines = wrapText(ctx, n.text, 560, 11.5), h = lines.length * 16 * textScale() + 14, x = 330, y = (Input.touch && Input.last === 'touch' && Input.wantControls) ? 124 : H - 6 - h, a = clamp(Math.min(n.t * 5, (n.max - n.t) * 3), 0, 1);
      ctx.globalAlpha = a; UI.paper(ctx, x, y, 592, h, { seed: 17, jit: 2, plain: true, rot: -0.002 }); txtWrap(ctx, shown, x + 16, y + 20, 560, 11.5, G.ink, { outline: false, lh: 1.38 }); if (shown.length < n.text.length && Math.sin(t * 16) > 0) { ctx.fillStyle = G.ink; ctx.fillRect(x + 578, y + h - 12, 5, 2); } ctx.globalAlpha = 1; }
    this.toasts.forEach((to, i) => { const k = Ease.outBack(clamp(to.t / 0.3, 0, 1)) * clamp((3.8 - to.t) / 0.3, 0, 1), x = W - 250 * k - 6, y = 74 + i * 46;
      UI.paper(ctx, x, y, 244, 40, { seed: 23 + i, jit: 2, plain: true, rot: 0.01 }); if (!Save.s.reduce && to.t < 1.2) { const sx = x - 40 + to.t / 1.2 * 330; ctx.save(); ctx.beginPath(); ctx.rect(x, y, 244, 40); ctx.clip(); const sg = ctx.createLinearGradient(sx - 30, 0, sx + 30, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.55)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sg; ctx.fillRect(sx - 30, y, 60, 40); ctx.restore(); } UI.icon(ctx, to.icon, x + 18, y + 20, 13 * (1 + 0.4 * Math.max(0, 1 - to.t * 3)), G.ink); txt(ctx, to.title, x + 34, y + 17, 11, G.ink, 'left', { outline: false }); if (to.sub) txt(ctx, to.sub.slice(0, 40), x + 34, y + 31, 8.5, G.iron, 'left', { outline: false, normal: true }); });
    if (this.padLostT > 0) { UI.paper(ctx, W / 2 - 230, 200, 460, 60, { seed: 33 }); txt(ctx, 'A hand let go of the controller. Pick it up again?', W / 2, 236, 13, G.ink, 'center', { outline: false }); }
    if (Render.portrait && !(window.MobileMode && window.MobileMode.on)) { UI.paper(ctx, W / 2 - 170, 6, 340, 26, { seed: 34, plain: true, jit: 1.5 }); txt(ctx, 'Rotate your phone for a wider view', W / 2, 24, 11, G.ink, 'center', { outline: false }); }
    if (Save.s.mute) txt(ctx, 'muted (M)', W - 8, 76, 9, G.fog, 'right', { normal: true });
  },
  renderDebug(ctx) {
    const sc = this.scene, w = sc && sc.w, lines = ['FPS ' + Math.round(this.fps) + '  ' + this.ms.toFixed(1) + 'ms  scale ' + Render.S.toFixed(2) + '  q ' + Parts.quality.toFixed(2), 'scene ' + this.name + '  overlays ' + this.ov.length + '  particles ' + Parts.live, 'entities ' + (w ? w.surv.length + w.npcs.length : 0) + '  input ' + Input.last + '  players ' + this.players.length];
    if (w) { for (const s of w.surv) lines.push(s.id + ': ' + s.anim + ' f' + s.f + ' x' + Math.round(s.x) + (s.pl >= 0 ? ' P' + (s.pl + 1) : '')); for (const n of w.npcs.slice(0, 8)) lines.push(n.type + '#' + n.id + ': ' + n.st + ' aw ' + n.aw.toFixed(2)); lines.push('tension ' + num(w.tension).toFixed(2) + '  noise ' + Math.round(w.noiseLvl)); }
    ctx.fillStyle = grey(0, 0.7); ctx.fillRect(W - 250, 120, 244, lines.length * 12 + 10);
    lines.forEach((l, i) => txt(ctx, l, W - 244, 134 + i * 12, 9, G.bone, 'left', { outline: false, normal: true, fixed: true }));
  }
};

/* ==========================================================================
   SECTION 23: EVENT BUS WIRING - audio, UI, achievements, narrator, Director
   ========================================================================== */
function wire() {
  Bus.on('firstInput', () => { Snd.init(); Snd.resume(); });
  Bus.on('toggleMute', () => { Save.s.mute = !Save.s.mute; Snd.applyVol(); Save.write(); });
  Bus.on('toggleDebug', () => { Game.debug = !Game.debug; });
  Bus.on('keyR', () => { if (Game.crashed) location.reload(); });
  Bus.on('note', d => Game.note(d.text, d.dur));
  Bus.on('uiTap', d => Parts.emit('spark', d.x, d.y, 4, { screen: true }));
  // scene-directed events are forwarded to whichever scene is live
  ['openCraft', 'openJournal', 'openCode', 'memory', 'radioScan', 'cardGame', 'catAdopted', 'hazardWarning', 'hazardFixed', 'craftComplete', 'needCritical', 'sortieExit', 'hit', 'goalReached',
    'keepsakeFound', 'survivorDown', 'catPet', 'setpieceDone', 'spotted', 'talkCiv', 'openTuner', 'signalChoice', 'raidLoot', 'censusFound'].forEach(ev => Bus.on(ev, d => { const s = Game.scene; if (s && s.on) s.on(ev, d); }));
  // audio and feel
  Bus.on('itemPickup', d => { Snd.sfx('pickup'); const w = Game.scene && Game.scene.w; if (w && d.s) { Parts.emit('glint', d.s.x, w.entY(d.s) - 44, 2, { sx: 14 }); if (d.s.jz <= 0 && !d.s.cl) { d.s.jv = 70; d.s.jz = 0.1; } } Save.data.stats.loot += d.n || 1; });
  Bus.on('moraleChange', d => { const w = Game.scene && Game.scene.w; if (d.v >= 3 && w && w.surv.indexOf(d.s) >= 0) { Parts.emit('ripple', d.s.x, w.entY(d.s) - 24, 1, { col: d.s.hueC() }); if (Game.chimeT <= 0) { Game.chimeT = 1.5; Snd.sfx('chime'); } } });
  Bus.on('hazardWarning', d => { Snd.sfx('rise', { d: 1.2 }); Snd.sting('warn'); Snd.duck(1.5); if (d.text) Game.banner(d.text, 'warn', 5); if (Game.run) Game.run.threats = num(Game.run.threats) + 1; });
  Bus.on('hazardImpact', d => { Input.rumble(0.7, 300); Input.haptic(40); if (Game.run && d.type && Run.once(Game.run, 'log' + d.type)) Run.log(Game.run, { tremor: 'Shelling close enough to rearrange the furniture.', fire: 'A fire. We are learning what we own by what we carried out.', flood: 'The cellar took on water.', gas: 'The stove gave us a fright.', stair: 'A stair gave way.', sniper: 'The watched street nearly kept one of us.', collapse: 'The platform went into the water behind us.', disease: 'Fever in the flat.', draft: 'The wind tried the flame.' }[d.type] || 'A bad moment.'); });
  Bus.on('spotted', () => { Snd.sting('warn'); Input.rumble(0.5, 200); if (Game.run) Game.run.threats = num(Game.run.threats) + 1; });
  Bus.on('closeCall', () => { Snd.sfx('heart'); });
  Bus.on('heartbeat', d => { Input.rumble(0.25 * d.t, 90); Input.haptic(12); });
  Bus.on('raiderWarning', () => { Snd.sting('warn'); Input.rumble(0.3, 500); });
  Bus.on('raiderImpact', () => { Input.rumble(0.5, 120); if (Game.run) Game.run.threats = num(Game.run.threats) + 1; });
  Bus.on('dayStart', () => { Snd.sfx('page'); });
  Bus.on('dawnStart', () => { Snd.sting('dawn'); Snd.toy = false; });
  Bus.on('nightStart', () => { if (Game.toyNight) { Snd.toy = true; Game.toyNight = false; } });
  Bus.on('weatherChange', d => { Snd.amb.rain = d.weather === 'rain' ? 0.6 : 0; });
  Bus.on('survivorDown', () => { Snd.sting('bad'); Snd.duck(3); });
  Bus.on('survivorLeaves', () => { Snd.sting('bad'); });
  Bus.on('survivorReturns', () => { Snd.sting('good'); });
  Bus.on('ceasefireRumor', () => { Snd.sting('good'); Snd.duck(2); });
  Bus.on('endingTriggered', () => { Snd.duck(3); });
  Bus.on('relationshipChange', d => { const w = Game.scene && Game.scene.w; if (w && d.v > 0 && w.surv.indexOf(d.a) >= 0) Floaters.add('trust', d.a.x, w.entY(d.a) - 66, { life: 1.4 }); });
  Bus.on('choiceMade', () => { Snd.sfx('page'); });
  Bus.on('achievementUnlocked', d => { Snd.sfx('unlock'); Game.toast('Keepsake: ' + ACH[d.id].n, ACH[d.id].d, 'star'); Save.write(); });
  Bus.on('padLost', d => {
    const i = Game.padOwner[d.dev];
    if (i != null) { Game.players.splice(i, 1); Game.padOwner = {}; Game.players.forEach((p, k) => { if (k > 0) Game.padOwner[p.dev] = k; }); if (Game.scene && Game.scene.markActive && Game.scene.w) Game.scene.markActive(); }
    if (i != null || Game.p1Dev === d.dev) { Game.padLostT = 6; if (Game.scene instanceof PlayScene && !Game.ov.length) Game.scene.openPause(); }
  });
  Bus.on('padFound', () => { Game.padLostT = 0; });
  // achievements, shown as Keepsakes
  Bus.on('sortieDone', d => { if (!d.failed && !d.spotted && d.loot > 0) unlock('quiethands'); if (d.full) unlock('spoons'); });
  Bus.on('helped', () => { unlock('neighbor'); Save.data.stats.kind++; });
  Bus.on('catAdopted', () => unlock('whiskers'));
  Bus.on('plantBloom', () => unlock('bloom'));
  Bus.on('musicBox', () => unlock('tune'));
  Bus.on('easter', d => { if (d.id === 'sandwich') unlock('sandwich'); });
  Bus.on('candleLit', () => { if (Game.run && Game.run.mode !== 'candle' && Run.phase(Game.run) >= 1) unlock('lastcandle'); });
  // narrator: small things worth a line in the diary
  Bus.on('theft', () => { if (Game.run) Run.tag(Game.run, 'theft'); });
  Bus.on('distraction', () => { Floaters.add('they went to look', W / 2, 120, { screen: true, life: 1.6 }); });
  Bus.on('lockpicked', () => Snd.sfx('unlock'));
}

/* ==========================================================================
   SECTION 24: MAIN LOOP - fixed 60 Hz update, interpolated render, delta cap,
   auto-pause on blur, adaptive quality, friendly failure screen
   ========================================================================== */
function crash(e) {
  if (Game.crashed) return; Game.crashed = true;
  try { const el = document.getElementById('err'); el.style.display = 'flex'; document.getElementById('errmsg').textContent = DEBUG && e ? String(e && e.stack || e) : ''; el.addEventListener('pointerdown', () => location.reload()); } catch (x) { /* nothing more to do */ }
  if (DEBUG && e) console.error(e);
}
function boot() {
  const canvas = document.getElementById('c');
  hookWorkshop(); hookFun(); hookModes(); hookPod(); hookLook(); hookTouch(); hookVariety(); hookHundred(); hookLife(); hookArt(); hookDT(); Save.load(); Parts.init(); Floaters.init(); Input.init(canvas); Render.init(canvas); wire();
  window.addEventListener('resize', () => Render.resize());
  window.addEventListener('orientationchange', () => setTimeout(() => Render.resize(), 200));
  window.addEventListener('blur', () => Game.onBlur());
  document.addEventListener('visibilitychange', () => { if (document.hidden) Game.onBlur(); });
  window.onerror = (msg, src, line, col, err) => { crash(err || msg); return false; };
  window.addEventListener('unhandledrejection', () => { /* audio resume promises may reject harmlessly */ });
  Game.switchTo('Splash', {});
  try { canvas.focus({ preventScroll: true }); } catch (e) { /* focus is optional */ }
  if (DEBUG) window.__ashen = { Slots, SaveIO, Game, Save, Input, Flow, Run, Render, Bus, Snd, Parts, adviceOverlay, bondsOverlay, adviceFor, MODES, Director, THREADS, momentDialog, useItem, supplyOverlay, craftOverlay, RECIPES, UPGRADES, Polish, Rig, UI, CUTS, V12, LOCS, buildSite: (...a) => buildSite(...a), walkLevel, WALK_STORY, ITEMS, FOES, NPCT, OBJDEF, SaveIO, FREE, itemPicker, TRAIT_NAME, HAZ, settingsItems, KEY_DEFAULT, Glow, SPRITE_LOG, SURVIVORS, CHAPTERS, HAZARDS, ENDINGS: typeof ENDINGS !== "undefined" ? ENDINGS : null };
  const STEP = 1 / CFG.stepHz; let last = 0, acc = 0, fpsAcc = 0, fpsN = 0;
  function frame(now) {
    if (Game.crashed) return;
    requestAnimationFrame(frame);
    try {
      if (!last) last = now;
      let dt = (now - last) / 1000; last = now;
      if (!Number.isFinite(dt) || dt < 0) dt = 0;
      if (dt > CFG.maxDelta) dt = CFG.maxDelta;                 // cap delta after a stall or a hidden tab
      Game.rdt = dt; fpsAcc += dt; fpsN++;
      if (fpsAcc >= 0.5) {
        Game.fps = fpsN / fpsAcc; Game.ms = fpsAcc / fpsN * 1000; fpsAcc = 0; fpsN = 0;
        // adaptive quality: step down if we stay under 45 FPS
        if (Game.fps < 45 && !(R3.on() && R3.r)) { Game.lowT += 0.5; if (Game.lowT >= 3 && (!Render.cheap || Render.resScale > 0.62 || Parts.quality > 0.4)) { Game.lowT = 0; if (!Render.cheap) Render.cheap = true; else { Render.resScale = Math.max(0.6, Render.resScale - 0.15); Parts.quality = Math.max(0.35, Parts.quality - 0.25); Render.resize(); } } } else Game.lowT = Math.max(0, Game.lowT - 0.25);
      }
      Input.pollPads(dt);
      acc += dt; let steps = 0;
      while (acc >= STEP && steps < 6) { Game.update(STEP); acc -= STEP; steps++; }
      if (steps >= 6) acc = 0;
      Game.alpha = (Game.ov.length || Game.trans) ? 1 : clamp(acc / STEP, 0, 1);
      Game.render();
    } catch (e) { crash(e); }
  }
  requestAnimationFrame(frame);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => dtFonts(boot)); else setTimeout(() => dtFonts(boot), 0);   // later files must finish first

})();
