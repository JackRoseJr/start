// Seeded level generator. Every segment is built inside the physics envelope (jump ≈ 3.5 tiles high, ≈ 3.3 tiles far):
// gaps ≤ 3 tiles, rises ≤ 2 tiles, bridge platforms ≤ 1 tile rise and ≤ 2 tiles apart, so any seed is completable.
function genBonus(lid) {
  const cols = 132, rng = rngS(4242), g = { cols, t: new Uint8Array(cols * ROWS), ents: [], lid, wid: 3, idx: 0, boss: false, bonus: true, dark: false, wind: false, lava: false, arenaX0: 0, spawn: { x: 3 * TS, y: 9 * TS }, lamps: [], emberN: 0 };
  const T = g.t, set = (x, y, k) => { if (x >= 0 && x < cols && y >= 0 && y < ROWS) T[y * cols + x] = k; }, ent = e => { g.ents.push(e); return e; };
  const ground = (x0, x1, gh) => { for (let x = x0; x < x1; x++) for (let y = gh; y < ROWS; y++) set(x, y, K.GROUND); };
  const R = (a, b) => a + Math.floor(rng() * (b - a + 1));
  ground(0, 10, 9); let x = 10, row = 9, prevRow = 9, prevEnd = 10, n = 0, emb = 0;
  while (x < cols - 22) {
    const tgt = Math.round(7 + 2.2 * Math.sin(n * .45 + 1)), dRow = n === 0 ? 0 : Math.max(-1, Math.min(1, tgt - row)), nr = Math.max(5, Math.min(9, row + dRow)), gap = Math.abs(nr - row) >= 1 ? R(1, 2) : R(1, 2), w = (n % 8 === 7) ? 4 : R(2, 3);
    const px = x + gap; for (let i = 0; i < w; i++) set(px + i, nr, K.ONEWAY);
    // sparks arcing over the gap
    for (let i = 0; i < 3; i++) { const u = (i + 1) / 4; ent({ type: 'spark', x: (x + u * (gap + 1)) * TS + 8, y: (Math.min(row, nr) * TS) - 18 - 8 * Math.sin(u * Math.PI) }); }
    if (n % 8 === 7) { ent({ type: 'lamp', x: (px + 2) * TS, y: nr * TS, lit: false }); g.lamps.push(px + 2); }
    else if (n % 10 === 4 && emb < 3) { ent({ type: 'ember', x: (px + w / 2) * TS, y: nr * TS - 50, id: emb }); emb++; }
    row = nr; x = px + w; n++;
  }
  while (emb < 3) { ent({ type: 'ember', x: (x - 3 - emb * 2) * TS, y: row * TS - 50, id: emb }); emb++; }
  ground(x + 2, cols, row); ent({ type: 'lamp', x: (x + 4) * TS + 8, y: row * TS, lit: false }); g.lamps.push(x + 4);
  ent({ type: 'gate', x: (cols - 6) * TS + 8, y: row * TS }); g.goalX = (cols - 6) * TS + 8;
  // a long bridge of sparks into the gate
  for (let i = 0; i < 6; i++) ent({ type: 'spark', x: (x + 8 + i * 2) * TS, y: row * TS - 12 });
  g.ents = g.ents.filter(e => e.type !== 'spark' || (e.y > 0 && T[Math.max(0, Math.min(ROWS - 1, Math.floor(e.y / TS))) * cols + Math.floor(e.x / TS)] === K.AIR));
  return g;
}
const LORE = [
  ['MOSS GREW OVER THIS LAMP. SOMEONE KEPT IT LIT ANYWAY.', 'A BOOT PRINT, VERY OLD. THE LAMPLIGHTER WENT THIS WAY.', 'THE HUSH CAME THROUGH HERE. EVEN THE FLOWERS WENT QUIET.'],
  ['QUEEN RIME SANG HERE ONCE. THE ICE STILL HUMS.', 'A SCARF, FROZEN TO THE FENCE. IT WAS NEVER COLLECTED.', 'THE SNOW KEEPS EVERY FOOTPRINT. COUNT THE OLD ONES.'],
  ['BASALT CARVED THIS TUNNEL BY EAR, ONE TAP AT A TIME.', 'THE LAVA REMEMBERS A LULLABY. LISTEN CLOSELY.', 'A BELL, CRACKED IN HALF. IT RANG FOR SUPPER ONCE.'],
  ['GALE DELIVERED MESSAGES HERE. THE MAILBOXES ARE EMPTY NOW.', 'THE WIND CARRIES SOMEONE ELSE\'S SONG. HUM ALONG.', 'A KITE, TANGLED IN THE RAILS. SOMEONE WAS HAVING FUN.'],
  ['THE STAIR WAS BUILT SO NO ONE WOULD CLIMB ALONE.', 'EVERY STEP HERE WAS ONCE A LAMP. COUNT THE DARK ONES.', 'THE HUSH WAS A LAMPLIGHTER TOO. THIS WAS ITS POST.']
];
function genLevel(lid) {
  if (LEVELS[lid].bonus) return genBonus(lid);
  const L = LEVELS[lid], wid = L.w, idx = L.i, rng = rngS(9100 + lid * 131), diff = lid / 19;
  const introN = { 1: 3, 2: 2, 4: 2, 5: 2, 6: 1, 8: 3, 9: 1, 10: 2, 12: 3, 13: 2, 14: 2, 16: 2, 17: 2, 18: 2 }[lid] || 0;
  const nominal = L.boss ? 86 : (lid === 0 ? 120 : 100 + idx * 20 + wid * 8 + introN * 15), cols = L.boss ? nominal : nominal + 18;
  const g = { cols, t: new Uint8Array(cols * ROWS), ents: [], lid, wid, idx, boss: L.boss, dark: wid === 2 && (idx === 1 || idx === 2), wind: wid === 3 && (idx === 1 || idx === 2), lava: wid === 2 || (wid === 4 && false), arenaX0: 0, spawn: { x: 3 * TS, y: 0 }, lamps: [], emberN: 0 };
  const T = g.t, set = (x, y, k) => { if (x >= 0 && x < cols && y >= 0 && y < ROWS) T[y * cols + x] = k; };
  const R = (a, b) => a + Math.floor(rng() * (b - a + 1)), pick = a => a[Math.floor(rng() * a.length)], chance = p => rng() < p;
  const baseK = (wid === 1 && idx < 2) ? K.ICE : K.GROUND; const GHMAX = (wid === 2) ? 9 : 10;
  const ground = (x0, x1, gh, k = baseK) => { for (let x = x0; x < x1; x++) for (let y = gh; y < ROWS; y++) set(x, y, k); };
  const ent = e => { g.ents.push(e); return e; };
  const sparkLine = (x0, y0, n, dx = 16, dy = 0) => { for (let i = 0; i < n; i++) ent({ type: 'spark', x: x0 + i * dx, y: y0 + i * dy }); };
  const sparkArc = (xc, yb, w, h) => { for (let i = 0; i < 5; i++) { const u = i / 4, y = yb - 4 * h * u * (1 - u); ent({ type: 'spark', x: xc - w / 2 + u * w, y }); } };
  const endLen = L.boss ? 64 : nominal;
  let x = 0, gh = 9, flat = 0, lastLamp = 0, emberDone = 0, vaultId = 0, finalDone = false, loreDone = false;
  ground(0, 10, gh); x = 10; flat = 10;
  let emberAt = [.22, .5, .78].map(f => Math.floor(endLen * f));
  const lampEvery = Math.floor(endLen / (L.boss ? 2.2 : 4.1));
  const cs = (rowGh) => rowGh * TS;                    // surface y px
  const gapMax = (baseK === K.ICE) ? 2 : 3;
  const enemyZone = (x0, n, gh_) => {
    const cnt = 1 + Math.floor(diff * 2.2 * rng() + .5);
    for (let i = 0; i < cnt && i < n / 2.5; i++) {
      const ex = (x0 + 2 + Math.floor((n - 3) * (i + .5) / cnt)) * TS + 8, kind = (wid === 3 || chance(.3)) && wid !== 4 && chance(.5) ? 'bat' : (wid === 2 && chance(.4) ? 'jumper' : 'walker');
      if (lid >= 12 && wid !== 4 && chance(.22)) { ent({ type: 'swoop', x: ex + 60, y: cs(gh_) - 30, skin: WORLDS[wid].bat }); continue; }
      if (kind === 'bat') ent({ type: 'bat', x: ex, y: cs(gh_) - 36 - R(0, 20), skin: WORLDS[wid].bat, ph: rng() * 6 });
      else if (kind === 'walker' && lid >= 5 && chance(.25)) ent({ type: 'walker', x: ex, y: cs(gh_), skin: WORLDS[wid].walker, dir: chance(.5) ? 1 : -1, spiny: true });
      else if (kind === 'walker' && lid >= 2 && chance(.2)) ent({ type: 'walker', x: ex, y: cs(gh_), skin: WORLDS[wid].walker, dir: chance(.5) ? 1 : -1, armor: true });
      else if (kind === 'walker' && lid >= 8 && chance(.25)) ent({ type: 'walker', x: ex, y: cs(gh_), skin: WORLDS[wid].walker, dir: chance(.5) ? 1 : -1, fast: true });
      else ent({ type: kind, x: ex, y: cs(gh_), skin: WORLDS[wid].walker, dir: chance(.5) ? 1 : -1 });
    }
  };
  const seg = {
    flat() { const n = R(3, 6 + Math.floor(diff * 3)); ground(x, x + n, gh); if (chance(.35)) sparkLine((x + 1) * TS + 8, cs(gh) - 12, Math.min(n - 1, 4)); x += n; flat += n; },
    gap() {
      if (flat < 3) return seg.flat();
      const w = Math.max(1, Math.min(gapMax, 1 + Math.floor(rng() * (gapMax * (.55 + .5 * diff)) + .5)));
      const ngh = gh + pick([0, 0, 1, -1].filter(v => !(w === 3 && v < 0) && gh + v <= GHMAX && gh + v >= 6));
      if (g.lava) for (let i = 0; i < w; i++) { set(x + i, ROWS - 1, K.LAVA); }
      sparkArc((x + w / 2) * TS, cs(Math.min(gh, ngh)) - 14, w * TS, 1.1); if (w >= 3) ent({ type: 'gem', x: (x + w / 2) * TS, y: cs(Math.min(gh, ngh)) - 30 });
      x += w; gh = ngh; flat = 0; const n = Math.max(3, R(5, 7) - Math.round(diff * 3)); ground(x, x + n, gh);
      if (lid >= 4 && n >= 5 && chance(.3 + diff * .3)) ent({ type: 'walker', x: (x + Math.floor(n * .65)) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 });
      x += n; flat = n;
    },
    step() {
      const up = chance(.5) ? 1 : -1, h = R(1, 2); let ngh = gh - up * h; if (ngh < 6 || ngh > GHMAX) ngh = gh + up * h; if (ngh < 6 || ngh > GHMAX) return seg.flat();
      gh = ngh; const n = R(3, 6); ground(x, x + n, gh); x += n; flat = n;
    },
    bridge() {
      if (flat < 3) return seg.flat();
      const n = R(2, 3), crumb = wid === 3 && chance(.5) && idx > 0, pk = crumb ? K.CRUMBLE : K.ONEWAY;
      const es = [], ws = []; let total = 0; for (let k = 0; k < n; k++) { es.push(R(1, 2)); ws.push(crumb ? R(1, 2) : R(2, 3)); total += es[k] + ws[k]; } const eEnd = R(1, 2); total += eEnd;
      if (g.lava) for (let i = 0; i < total; i++) set(x + i, ROWS - 1, K.LAVA);
      let xx = x, r = gh;
      for (let k = 0; k < n; k++) { xx += es[k]; r = Math.max(gh - 1, Math.min(gh + 1, r + pick([-1, 0, 0, 1]))); for (let i = 0; i < ws[k]; i++) set(xx + i, r, pk); sparkLine((xx + .5) * TS, cs(r) - 14, ws[k], TS); xx += ws[k]; }
      x += total; ground(x, x + 4, gh); x += 4; flat = 4;
    },
    spikes() {
      if (flat < 3) return seg.flat();
      const n = R(1, 2 + (diff > .4 ? 1 : 0)); ground(x, x + n + 4, gh);
      for (let i = 0; i < n; i++) set(x + 2 + i, gh - 1, K.SPIKE);
      sparkArc((x + 2 + n / 2) * TS, cs(gh) - 28, (n + 1) * TS, 1.3); if (n >= 2) ent({ type: 'gem', x: (x + 2 + n / 2) * TS, y: cs(gh) - 40 });
      x += n + 4; flat = 2;
    },
    fork() { // low road: safe but slow; high road: narrow platforms with gems and a bat - both lead forward
      if (flat < 3) return seg.flat();
      const n = R(13, 16); ground(x, x + n, gh); const hr = gh - 3;
      let gi = 0; for (let px = x + 2; px < x + n - 4; px += 6) { set(px, hr, K.ONEWAY); set(px + 1, hr, K.ONEWAY); set(px + 2, hr, K.ONEWAY); sparkLine((px + .5) * TS + 4, cs(hr) - 14, 2); if (gi++ % 2 === 0) ent({ type: 'gem', x: (px + 1.5) * TS + 8, y: cs(hr) - 18 }); }
      if (diff > .25) ent({ type: 'bat', x: (x + n / 2) * TS, y: cs(hr) - 22, skin: WORLDS[wid].bat, ph: rng() * 6 });
      if (diff > .1) ent({ type: 'walker', x: (x + Math.floor(n * .4)) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: 1 });
      x += n; flat += n;
    },
    enemies() { const n = R(7, 10); ground(x, x + n, gh); enemyZone(x, n, gh); x += n; flat += n; },
    ledge() { // reward: platforms staircase (rises of 2) to a high ledge, ember on top
      const n = 10; ground(x, x + n, gh); const bx = x + 1;
      set(bx, gh - 2, K.ONEWAY); set(bx + 1, gh - 2, K.ONEWAY);
      set(bx + 4, gh - 4, K.ONEWAY); set(bx + 5, gh - 4, K.ONEWAY);
      set(bx + 7, gh - 6, K.ONEWAY); set(bx + 8, gh - 6, K.ONEWAY); set(bx + 9, gh - 6, K.ONEWAY);
      sparkLine((bx + 4.5) * TS, cs(gh - 4) - 12, 1);
      return { x: x, n, ex: (bx + 8) * TS + 8, ey: cs(gh - 6) - 14, after: () => { x += n; flat += n; } };
    },
    springLedge() {
      const n = 9; ground(x, x + n, gh); ent({ type: 'spring', x: (x + 2) * TS + 8, y: cs(gh) });
      for (let i = 0; i < 4; i++) set(x + 5 + i, gh - 6, K.ONEWAY);
      if (lid >= 2) ent({ type: 'walker', x: (x + 7) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 });
      return { x, n, ex: (x + 6.5) * TS + 8, ey: cs(gh - 6) - 14, after: () => { x += n; flat += n; } };
    },
    hole() { // small pit with floating tile (ember nest) - kept for variety
      seg.step();
    }
  };
  const wsp = {
    icicles() { const n = R(7, 10); ground(x, x + n, gh); for (let i = 0; i < 2 + Math.floor(diff * 2); i++) { const ix = (x + 2 + Math.floor((n - 3) * (i + .5) / (2 + Math.floor(diff * 2)))) * TS + 8; ent({ type: 'icicle', x: ix, y: cs(gh) - TS * 5, y0: cs(gh) - TS * 5, ph: R(0, 60) }); } x += n; flat += n; },
    geyser() { const n = R(8, 11); ground(x, x + n, gh); const c = 1 + (diff > .6 ? 1 : 0); for (let i = 0; i < c; i++) ent({ type: 'geyser', x: (x + 3 + i * 4) * TS, y: cs(gh), ph: R(0, 160), cyc: 200 }); x += n; flat += n; },
    mplat() {
      if (flat < 3) return seg.flat();
      const horiz = chance(.65), w = horiz ? R(6, 8) : 6;
      if (g.lava) for (let i = 0; i < w; i++) set(x + i, ROWS - 1, K.LAVA);
      if (horiz) ent({ type: 'mplat', x: x * TS, y: cs(gh), ax: x * TS, bx: (x + w - 3) * TS, sp: .7, w: 3 * TS, dir: 1, mode: 'h', wait: lid >= 12 && chance(.5), ease: diff > .6 && chance(.5), ph: R(0, 6) });
      else ent({ type: 'mplat', x: (x + 1.5) * TS, y: cs(gh), ay: cs(gh) + 28, by: cs(gh) - 28, sp: .45, w: 3 * TS, dir: 1, mode: 'v', ax: (x + 1.5) * TS });
      x += w; ground(x, x + 4, gh); x += 4; flat = 4;
    },
    crumbs() {
      if (flat < 3) return seg.flat();
      const n = R(3, 5), gs = []; let total = 0; for (let k = 0; k <= n; k++) { gs.push(R(1, 2)); total += gs[k] + (k < n ? 2 : 0); }
      if (g.lava) for (let i = 0; i < total; i++) set(x + i, ROWS - 1, K.LAVA);
      let xx = x, r = gh;
      for (let k = 0; k < n; k++) { xx += gs[k]; r = Math.max(gh - 1, Math.min(gh + 1, r + pick([-1, 0, 1]))); set(xx, r, K.CRUMBLE); set(xx + 1, r, K.CRUMBLE); sparkLine((xx + 1) * TS, cs(r) - 14, 1); xx += 2; }
      x += total; ground(x, x + 4, gh); x += 4; flat = 4;
    },
    conveyor() { const n = R(7, 10), d = pick([K.CONV_R, K.CONV_L]); for (let i = 0; i < n; i++) { set(x + i, gh, d); for (let y = gh + 1; y < ROWS; y++) set(x + i, y, K.GROUND); } sparkLine((x + 2) * TS, cs(gh) - 14, 3, TS); if (chance(.5)) for (let i = 0; i < 2; i++) set(x + 3 + i * 2, gh - 1, K.SPIKE); x += n; flat += n; ground(x, x + 3, gh); x += 3; flat = 3; },
    crusher() { const n = R(9, 12); ground(x, x + n, gh); const c = 2 + (diff > .8 ? 1 : 0); for (let i = 0; i < c; i++) ent({ type: 'crusher', x: (x + 2 + i * 3) * TS, yTop: cs(gh) - TS * 4 - 20, yRest: cs(gh) - TS * 4 - 16, floor: cs(gh), ph: i * 55 + R(0, 20), cyc: 170 }); x += n; ground(x, x + 3, gh); x += 3; flat = 3; },
    saw() { const n = R(9, 12); ground(x, x + n, gh); ent({ type: 'saw', x: (x + 4) * TS, y: cs(gh) - 9, ax: (x + 2) * TS, bx: (x + n - 2) * TS, sp: 1.1 + diff * .5, dir: 1 }); x += n; flat += n; },
    tunnel(intro) {
      if (flat < 3 || gh < 6) return seg.flat();
      const n = intro ? 10 : R(14, 18), top = gh - 4; ground(x, x + n, gh);
      for (let i = 0; i < n; i++) for (let y = 0; y <= top; y++) set(x + i, y, K.GROUND);
      if (!intro) { let i = 3, alt = 0; while (i < n - 4) {
        const k = (alt++ % 3 === 1 && lid >= 6) ? 'cs' : (lid >= 4 && alt % 3 === 2 ? 'sp' : 'sk');
        if (k === 'cs') { const w = 32; ent({ type: 'cspike', x: (x + i) * TS, y: (top + 1) * TS, w }); sparkLine((x + i) * TS + 8, cs(gh) - 12, 2); i += 4; }
        else if (k === 'sp') { set(x + i, gh - 1, K.SPIKE); sparkArc((x + i + .5) * TS, cs(gh) - 24, 2 * TS, .6); i += 4; }
        else { ent({ type: 'walker', x: (x + i) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 }); i += 5; } } }
      else sparkLine((x + 2) * TS + 8, cs(gh) - 12, 5);
      x += n; flat += n;
    },
    pend(intro) {
      if (flat < 3) return seg.flat();
      const n = intro ? 10 : R(12, 15), c = intro ? 1 : 2 + (diff > .55 ? 1 : 0); ground(x, x + n, gh);
      for (let i = 0; i < c; i++) ent({ type: 'pend', x: (x + 4 + i * 4.5) * TS + 8, y: cs(gh) - 56, len: 46, amp: 1.1, per: intro ? 230 : 200 - Math.round(diff * 20), ph: i * 61 });
      sparkLine((x + 2) * TS, cs(gh) - 12, 3); if (!intro && diff > .4) ent({ type: 'gem', x: (x + 4 + (c - 1) * 2.2) * TS + 8, y: cs(gh) - 30 });
      x += n; flat += n;
    },
    rotbar(intro) {
      if (flat < 3) return seg.flat();
      const n = intro ? 10 : R(12, 15), c = intro ? 1 : 1 + (diff > .7 ? 1 : 0); ground(x, x + n, gh);
      for (let i = 0; i < c; i++) ent({ type: 'rotbar', x: (x + 5 + i * 6) * TS + 8, y: cs(gh) - 30, r: 26, w: (i % 2 ? -1 : 1) * (intro ? .022 : .028), a0: i * 1.6 });
      sparkLine((x + 1) * TS, cs(gh) - 12, 3); x += n; flat += n;
    },
    turret(intro) {
      if (flat < 3) return seg.flat();
      const lob = !intro && lid >= 9 && chance(.45);
      if (!lob) {
        const n = intro ? 14 : R(14, 16); ground(x, x + n, gh);
        set(x + 5, gh - 1, K.BLOCK); // a crate to take cover behind
        ent({ type: 'turret', x: (x + n - 3) * TS + 8, y: cs(gh), dir: -1, mode: (!intro && lid >= 13 && chance(.4)) ? 'roll' : 'line', per: intro ? 130 : 120, ph: 0, rng: 190 });
        sparkLine((x + 8) * TS, cs(gh) - 12, 3); x += n; flat += n;
      } else {
        const n = 16; ground(x, x + n, gh); for (let i = 7; i < 12; i++) for (let y = gh - 2; y < gh; y++) set(x + i, y, K.GROUND);
        ent({ type: 'turret', x: (x + 10) * TS + 8, y: cs(gh - 2), dir: -1, mode: 'lob', per: 140, ph: 0, rng: 200, hi: 1 });
        sparkArc((x + 9.5) * TS, cs(gh - 2) - 24, 5 * TS, .8); ent({ type: 'gem', x: (x + 9.5) * TS, y: cs(gh - 2) - 40 }); if (lid >= 2 && chance(.6)) ent({ type: 'heart', x: (x + 8) * TS, y: cs(gh - 2) - 36 });
        x += n; flat += n;
      }
    },
    flood(intro) {
      if (flat < 3) return seg.flat();
      const n = intro ? 12 : R(15, 19), dep = 4; ground(x, x + n, gh);
      ent({ type: 'zone', kind: 'water', x: x * TS, y: cs(gh) - dep * TS, w: n * TS, h: dep * TS, gy: cs(gh), cur: intro ? 0 : pick([0, 0, .25, -.25]) });
      if (!intro) for (let i = 0; i < 1 + Math.floor(diff * 3); i++) ent({ type: 'urchin', x: (x + 5 + i * 5) * TS, y0: cs(gh) - 11, amp: 9, per: 220, ph: i * 80 });
      sparkLine((x + 2) * TS, cs(gh) - 40, Math.min(8, n - 4)); if (!intro) ent({ type: 'gem', x: (x + n - 3) * TS, y: cs(gh) - 12 });
      x += n; flat += n;
    },
    lowg(intro) {
      if (flat < 3) return seg.flat();
      const x0 = x; const n0 = intro ? 4 : 5; ground(x, x + n0, gh); x += n0;
      const gaps = intro ? 1 : 2; for (let k = 0; k < gaps; k++) { const w = intro ? 4 : 5; sparkArc((x + w / 2) * TS, cs(gh) - 60, w * TS, 1.8); if (g.lava) for (let i = 0; i < w; i++) set(x + i, ROWS - 1, K.LAVA); if (!intro && k === 0) ent({ type: 'gem', x: (x + w / 2) * TS, y: cs(gh) - 82 }); x += w; ground(x, x + 5, gh); x += 5; }
      ent({ type: 'zone', kind: 'lowg', x: (x0 + 2) * TS, y: 0, w: (x - x0 - 3) * TS, h: ROWS * TS, gy: cs(gh) });
      flat = 5;
    },
    rev(intro) {
      if (flat < 3) return seg.flat();
      const n = intro ? 8 : 11; ground(x, x + n + 4, gh);
      ent({ type: 'zone', kind: 'rev', x: (x + 2) * TS, y: 0, w: n * TS, h: ROWS * TS, gy: cs(gh) });
      sparkLine((x + 4) * TS, cs(gh) - 12, Math.min(6, n - 3)); if (!intro) { set(x + 7, gh - 1, K.SPIKE); sparkArc((x + 7.5) * TS, cs(gh) - 24, 2 * TS, .6); }
      x += n + 4; flat = 4;
    },
    mud(intro) {
      if (flat < 3) return seg.flat();
      const n = intro ? 8 : R(8, 12); ground(x, x + n, gh); for (let i = 0; i < n; i++) set(x + i, gh, K.MUD);
      sparkLine((x + 2) * TS, cs(gh) - 12, 4); if (!intro && diff > .2) ent({ type: 'walker', x: (x + n - 3) * TS, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 });
      if (!intro && chance(.5)) { set(x + 4, gh - 1, K.SPIKE); }
      x += n; flat += n;
    },
    chase(intro) {
      if (flat < 3) return seg.flat();
      const x0 = x, len = intro ? 22 : R(26, 32); let gd = 0;
      while (x < x0 + len && gd++ < 40) { const k = pick(intro ? ['flat', 'flat', 'gap'] : ['flat', 'gap', 'gap', 'step', 'spikes']); const b = x; seg[k](); if (x === b) seg.flat(); flat = Math.max(flat, 3); }
      ent({ type: 'chase', x0: (x0 + 1) * TS, x1: x * TS, sp: intro ? .8 : .9 + diff * .15 });
      pad(5); ent({ type: 'lamp', x: (x - 2) * TS + 8, y: cs(gh), lit: false }); g.lamps.push(x - 2); lastLamp = x;
    },
    vault(intro) {
      if (flat < 3) return seg.flat();
      const n = intro ? 20 : R(22, 26), id = ++vaultId; ground(x, x + n, gh);
      ent({ type: 'switch', x: (x + 3) * TS + 8, y: cs(gh), id, time: 480 });
      ent({ type: 'door', col: x + n - 5, r0: gh - 4, r1: gh - 1, id, time: 480 });
      sparkLine((x + 5) * TS, cs(gh) - 12, 6); if (!intro && diff > .3) ent({ type: 'walker', x: (x + 12) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 });
      ent({ type: 'gem', x: (x + n - 2) * TS, y: cs(gh) - 14 });
      x += n; flat += n;
    },
    fchain(intro) {
      if (flat < 3) return seg.flat();
      const k = intro ? 2 : R(3, 4); pad(2); const x0 = x;
      for (let i = 0; i < k; i++) { ent({ type: 'fplat', x: (x + 1) * TS, y: cs(gh), w: 3 * TS }); sparkLine((x + 1.5) * TS, cs(gh) - 14, 2); if (g.lava) for (let j = 0; j < 5; j++) set(x + j, ROWS - 1, K.LAVA); x += 5; }
      ground(x, x + 4, gh); x += 4; flat = 4;
    },
    secretpit(intro) {
      if (flat < 3) return seg.flat();
      const w = 5; ground(x, x + 1, gh); // keep the lip, then a pit with a visible floor, a spring and gems
      for (let i = 1; i < w - 1; i++) { set(x + i, ROWS - 1, K.GROUND); }
      ent({ type: 'spring', x: (x + 2) * TS + 8, y: (ROWS - 1) * TS, big: false }); ent({ type: 'gem', x: (x + 1) * TS + 8, y: (ROWS - 1) * TS - 12 }); ent({ type: 'gem', x: (x + 3) * TS + 8, y: (ROWS - 1) * TS - 12 });
      sparkArc((x + 2.5) * TS, cs(gh) - 40, 4 * TS, 1.6);
      ground(x + w, x + w + 6, gh); x += w + 6; flat = 6;
    },
    plant(intro) { const n = intro ? 10 : 13; ground(x, x + n, gh); const k = intro ? 1 : 2; for (let i = 0; i < k; i++) ent({ type: 'plant', x: (x + 4 + i * 6) * TS + 8, y: cs(gh), ph: i * 70 + R(0, 40), h: 0 }); sparkLine((x + 1) * TS + 8, cs(gh) - 14, 3); if (chance(.5)) ent({ type: 'heart', x: (x + 7) * TS + 8, y: cs(gh) - 50 }); x += n; flat += n; },
    breather() { const n = R(4, 6); ground(x, x + n, gh); sparkLine((x + 1) * TS + 8, cs(gh) - 12, n - 2); x += n; flat += n; }
  };
  // weights per world / level
  const GIM = { 1: [['tunnel', 3]], 2: [['secretpit', 2.5], ['fchain', 2.5]], 4: [['mud', 4]], 5: [['flood', 5], ['mud', 1]], 6: [['tunnel', 3.5], ['plant', 2.5]], 8: [['chase', 2.5]], 9: [['tunnel', 3], ['turret', 3]], 10: [['turret', 3], ['plant', 3]], 12: [['lowg', 3.5], ['fchain', 2]], 13: [['rev', 2.5], ['turret', 2.5]], 14: [['fchain', 4], ['chase', 1.5], ['plant', 2]], 16: [['pend', 4], ['rotbar', 3]], 17: [['vault', 3.5], ['rev', 2.5]], 18: [['rotbar', 3], ['turret', 3], ['pend', 2]] };
  const HARD = new Set(['spikes', 'enemies', 'saw', 'crusher', 'geyser', 'icicles', 'pend', 'rotbar', 'turret', 'chase', 'fchain', 'mplat', 'crumbs', 'tunnel', 'flood', 'vault', 'lowg', 'rev']);
  const pickSeg = () => {
    const base = [['flat', 3], ['gap', 4 + diff * 3], ['step', 3], ['bridge', 2 + diff * 2], ['spikes', 2 + diff * 2], ['enemies', 3 + diff * 3], ['fork', lid >= 1 ? 2 + diff * 2 : 0]];
    if (wid === 0) { if (idx === 0) return pick(['flat', 'flat', 'gap', 'step', 'enemies', 'spikes']); if (idx === 2) base.push(['bridge', 4], ['gap', 3]); }
    if (wid === 1) { base.push(['icicles', idx === 2 ? 5 : 1.5], ['step', 2]); if (idx === 1) base.push(['gap', 3]); }
    if (wid === 2) { base.push(['geyser', idx === 2 ? 5 : 2], ['gap', 3], ['bridge', 2]); }
    if (wid === 3) { base.push(['mplat', 3.5], ['crumbs', idx > 0 ? 3.5 : 0.4], ['bridge', 3], ['gap', 2]); }
    if (wid === 4) { base.push([idx === 0 ? 'saw' : 'conveyor', 3], [idx === 2 ? 'crusher' : 'saw', idx === 2 ? 5 : 1.5], ['conveyor', idx === 1 ? 5 : 1.5]); }
    if (GIM[lid]) base.push(...GIM[lid].map(([n, w]) => [n, w * 2.4]));
    let tot = 0; for (const [, w] of base) tot += w; let r = rng() * tot; for (const [n, w] of base) { r -= w; if (r <= 0) return n; } return 'flat';
  };
  // ── teaching: safe intro bays (a new idea gets a safe first meeting) ──
  const sgn = (c, text) => ent({ type: 'sign', x: c * TS + 8, y: cs(gh), text });
  const pad = n => { ground(x, x + n, gh); x += n; flat += n; };
  const BAYS = {
    plant() { pad(4); sgn(x - 2, 'PLANTS POP UP ON A BEAT. WAIT, THEN RUN PAST.'); wsp.plant(true); },
    shelly() { pad(4); sgn(x - 2, 'ARMORED ONES: STOMP, THEN KICK THE SHELL.'); pad(8); ent({ type: 'walker', x: (x - 4) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1, armor: true }); pad(4); ent({ type: 'walker', x: (x + 2) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 }); pad(8); },
    spike() { pad(4); sgn(x - 2, 'SPIKES HURT. JUMP OVER THEM.'); pad(3); ground(x, x + 9, gh); set(x + 4, gh - 1, K.SPIKE); sparkArc((x + 4.5) * TS, cs(gh) - 28, 3 * TS, 1.3); x += 9; flat = 4; },
    bat() { pad(4); sgn(x - 2, 'BATS FLY AT YOU. STOMP OR FLARE (X).'); pad(8); ent({ type: 'bat', x: (x - 3) * TS, y: cs(gh) - 42, skin: WORLDS[wid].bat, ph: 0 }); pad(4); },
    spring() { pad(4); sgn(x - 2, 'SPRINGS LAUNCH YOU HIGH.'); ground(x, x + 9, gh); ent({ type: 'spring', x: (x + 2) * TS + 8, y: cs(gh) }); for (let i = 0; i < 4; i++) set(x + 5 + i, gh - 6, K.ONEWAY); sparkLine((x + 5) * TS + 8, cs(gh - 6) - 14, 4, TS); x += 9; flat = 4; },
    ice() { pad(3); sgn(x - 1, 'ICE IS SLIPPERY. START STOPPING EARLY.'); pad(8); },
    spiny() { pad(4); sgn(x - 2, 'SPIKY ONES HURT TO STOMP. USE FLARE (X).'); pad(10); ent({ type: 'walker', x: (x - 5) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1, spiny: true }); pad(5); },
    icicle() { pad(4); sgn(x - 2, 'ICICLES FALL WHEN YOU WALK UNDER.'); pad(9); ent({ type: 'icicle', x: (x - 4) * TS + 8, y: cs(gh) - TS * 5, y0: cs(gh) - TS * 5, ph: 0 }); pad(5); },
    lava() { pad(4); sgn(x - 2, 'LAVA! DO NOT FALL IN.'); pad(3); ground(x, x + 1, gh); for (let i = 0; i < 1; i++) { x += 0; } set(x + 1, ROWS - 1, K.LAVA); sparkArc((x + 1) * TS, cs(gh) - 14, TS, 1.1); x += 1; ground(x, x + 8, gh); x += 8; flat = 8; },
    jumper() { pad(4); sgn(x - 2, 'HOPPERS LEAP AT YOU. WAIT, THEN STOMP.'); pad(10); ent({ type: 'jumper', x: (x - 5) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 }); pad(5); },
    dark() { sgn(4, 'IT IS DARK. LIGHT THE LAMPS TO SEE.'); },
    geyser() { pad(4); sgn(x - 2, 'GEYSERS WARN BEFORE THEY ERUPT.'); pad(10); ent({ type: 'geyser', x: (x - 5) * TS, y: cs(gh), ph: 90, cyc: 200 }); pad(4); },
    mplat() { pad(3); sgn(x - 1, 'RIDE THE MOVING PLATFORM.'); pad(2); wsp.mplat(); },
    swoop() { pad(4); sgn(x - 2, 'WATCH THE EDGE. SOMETHING IS COMING!'); pad(10); ent({ type: 'swoop', x: (x - 2) * TS, y: cs(gh) - 30, skin: WORLDS[wid].bat }); pad(5); },
    wind() { sgn(4, 'WIND PUSHES YOU. JUMP WITH CARE.'); },
    crumble() { pad(3); sgn(x - 1, 'CLOUDS CRUMBLE. DO NOT STAND STILL.'); pad(2); wsp.crumbs(); },
    saw() { pad(3); sgn(x - 1, 'SAWS PATROL. TIME YOUR JUMP.'); pad(2); wsp.saw(); },
    conveyor() { pad(3); sgn(x - 1, 'BELTS PUSH YOU ALONG.'); pad(2); wsp.conveyor(); },
    crusher() { pad(4); sgn(x - 2, 'WAIT FOR THE CRUSHER TO RISE.'); ground(x, x + 12, gh); ent({ type: 'crusher', x: (x + 6) * TS, yTop: cs(gh) - TS * 4 - 20, yRest: cs(gh) - TS * 4 - 16, floor: cs(gh), ph: 0, cyc: 170 }); x += 12; ground(x, x + 4, gh); x += 4; flat = 4; },
    tunnel() { pad(3); sgn(x - 1, 'LOW CEILING. KEEP YOUR JUMPS SHORT.'); pad(2); wsp.tunnel(true); },
    pend() { pad(3); sgn(x - 1, 'BLADES SWING. WAIT FOR A GAP.'); pad(2); wsp.pend(true); },
    rotbar() { pad(3); sgn(x - 1, 'THE BAR SPINS. CROSS WHILE IT IS UP HIGH.'); pad(2); wsp.rotbar(true); },
    turret() { pad(3); sgn(x - 1, 'IT FLASHES BEFORE IT FIRES. HIDE BEHIND THE CRATE.'); pad(2); wsp.turret(true); },
    flood() { pad(3); sgn(x - 1, 'WATER. HOLD JUMP TO SWIM. AIR IS LIMITED.'); pad(2); wsp.flood(true); },
    lowg() { pad(3); sgn(x - 1, 'LOW GRAVITY AHEAD. JUMPS GO HIGHER AND FARTHER.'); pad(2); wsp.lowg(true); },
    rev() { pad(3); sgn(x - 1, 'THE CONTROLS FLIP INSIDE THE PURPLE ZONE.'); pad(2); wsp.rev(true); },
    mud() { pad(3); sgn(x - 1, 'MUD SLOWS YOU DOWN. JUMP LESS HIGH.'); pad(2); wsp.mud(true); },
    chase() { pad(3); sgn(x - 1, 'RUN! DO NOT STOP WHEN THE FLAMES COME.'); pad(2); wsp.chase(true); },
    vault() { pad(3); sgn(x - 1, 'STEP ON THE SWITCH. THE DOOR OPENS FOR 8 SECONDS.'); pad(2); wsp.vault(true); },
    fchain() { pad(3); sgn(x - 1, 'THESE PLATFORMS FALL. KEEP MOVING.'); pad(2); wsp.fchain(true); },
    secretpit() { pad(3); sgn(x - 1, 'A WIDE PIT. DROP IN: THE SPRING BOUNCES YOU OUT.'); pad(2); wsp.secretpit(true); },
    opener() {
      // a safe first screen: signs teach jump, run and flare; a critter shows the first jump
      ground(x, 30, gh); x = 30; flat = 30;
      sgn(3, 'PRESS JUMP (Z). HOLD IT TO JUMP HIGHER.'); sgn(11, 'HOLD SHIFT TO RUN FASTER.'); sgn(18, 'X FLARES: LIGHT LAMPS, SCARE ENEMIES.');
      sparkArc(8 * TS, cs(gh) - 16, 3 * TS, 1); sparkLine(14 * TS + 8, cs(gh) - 12, 3);
      sgn(23, 'GAPS: JUMP EARLY. THE SPARKS SHOW THE ARC.');
      const gx = 33; ground(x, gx, gh); x = gx; set(gx, ROWS - 1, K.AIR); // first gap: one tile wide, a wide landing beyond it
      sparkArc((gx + .5) * TS, cs(gh) - 14, 3 * TS, 1.1);
      ent({ type: 'critter', x: 28 * TS, y: cs(gh), hx: (gx + 5) * TS, jx: gx * TS - 12 });
      x = gx + 1; ground(x, x + 9, gh); x += 9; flat = 9;
      sgn(x + 2, 'STOMP ENEMIES FROM ABOVE.'); ground(x, x + 12, gh); ent({ type: 'walker', x: (x + 8) * TS + 8, y: cs(gh), skin: WORLDS[wid].walker, dir: -1 }); x += 12; flat = 12;
      ent({ type: 'lamp', x: (x + 1) * TS + 8, y: cs(gh), lit: false }); g.lamps.push(x + 1); lastLamp = x;
    }
  };
  const INTRO = { 0: ['opener'], 1: ['spike', 'bat', 'tunnel'], 2: ['spring', 'secretpit', 'shelly'], 4: ['ice', 'mud'], 5: ['spiny', 'flood'], 6: ['icicle', 'plant'], 8: ['lava', 'jumper', 'chase'], 9: ['dark'], 10: ['geyser', 'turret'], 12: ['mplat', 'swoop', 'lowg'], 13: ['wind', 'rev'], 14: ['crumble', 'fchain'], 16: ['saw', 'pend'], 17: ['conveyor', 'vault'], 18: ['crusher', 'rotbar'] };
  if (!L.boss && INTRO[lid]) for (const b of INTRO[lid]) { BAYS[b](); if (b !== 'dark' && b !== 'wind') pad(3); }
  g.xAfterIntro = x; if (x > 20) emberAt = [.2, .48, .74].map(f => x + Math.floor((endLen - 20 - x) * f)); let guard = 0, lastSeg = '';
  while (x < endLen - 14 && guard++ < 400) {
    // reward segments for embers
    if (emberDone < 3 && x >= emberAt[emberDone] && flat >= 2) {
      if (gh < 8) gh = 9;
      const sp = (wid === 3 || chance(.4)) && wid !== 4 ? seg.springLedge() : seg.ledge();
      ent({ type: 'ember', x: sp.ex, y: sp.ey, id: emberDone }); sp.after(); emberDone++; flat = 3; continue;
    }
    if (!loreDone && !L.boss && lid > 0 && x >= endLen * .4 && flat >= 4 && x < endLen - 60) { loreDone = true; pad(2); ent({ type: 'sign', x: (x - 1) * TS + 8, y: cs(gh), text: LORE[wid][idx % 3], lore: true }); pad(2); }
    if (x - lastLamp > lampEvery && flat >= 3) { const lx = x - 2; ent({ type: 'lamp', x: lx * TS + 8, y: cs(gh), lit: false }); g.lamps.push(lx); lastLamp = x; }
    if (!finalDone && !L.boss && lid > 0 && x >= endLen - 54 && flat >= 2) { // final gauntlet: everything the level taught, one after another, with a lamp just before it
      finalDone = true; ent({ type: 'lamp', x: (x + 1) * TS + 8, y: cs(gh), lit: false }); g.lamps.push(x + 1); lastLamp = x; pad(3);
      const wh = { 1: ['icicles'], 2: ['geyser'], 3: ['mplat', 'crumbs'], 4: ['saw', 'crusher'] }[wid] || [], pool = [...new Set([...(GIM[lid] || []).map(a => a[0]), ...wh, 'spikes', 'enemies'])];
      for (let k = 0; k < 3 && x < endLen - 10; k++) { const nm = pick(pool), b = x; (seg[nm] || wsp[nm])(); if (x === b) seg.flat(); pad(2); }
      lastSeg = 'finale'; continue;
    }
    let s = pickSeg(); if (s === lastSeg && s !== 'flat' && s !== 'enemies') s = 'flat';
    if (HARD.has(lastSeg) && HARD.has(s) && chance(.55)) s = 'breather';
    lastSeg = s;
    const f = seg[s] || wsp[s]; const before = x; const r = f(); if (x === before) { seg.flat(); s += '!'; } (g.segLog = g.segLog || []).push(s);
  }
  while (emberDone < 3) { if (gh < 8) gh = 9; const sp = seg.ledge(); ent({ type: 'ember', x: sp.ex, y: sp.ey, id: emberDone }); sp.after(); emberDone++; }
  // approach end
  if (!L.boss) {
    g.endCols = Math.min(cols, Math.max(nominal, x + 14)); ground(x, g.endCols, gh); ent({ type: 'lamp', x: (x + 1) * TS + 8, y: cs(gh), lit: false }); g.lamps.push(x + 1);
    ent({ type: 'gate', x: (g.endCols - 6) * TS + 8, y: cs(gh) }); g.goalX = (g.endCols - 6) * TS + 8;
  } else {
    ground(x, 64, gh); if (gh !== 9) { /* ramp back to arena floor with steps */ }
    // lead-in to arena floor (row 9)
    for (let xx = x; xx < 64; xx++) { for (let y = 0; y < ROWS; y++) set(xx, y, K.AIR); ground(xx, xx + 1, 9); }
    ent({ type: 'lamp', x: 60 * TS + 8, y: cs(9), lit: false }); g.lamps.push(60);
    ground(64, cols, 9);
    g.arenaX0 = 65 * TS; g.arenaX1 = cols * TS; g.doorCol = 64;
    for (let y = 0; y < 9; y++) set(cols - 1, y, K.GROUND);
    for (let y = 0; y < 8; y++) set(cols - 1, y, K.GROUND);
    // arena platforms
    const plat = (a, w, r) => { for (let i = 0; i < w; i++) set(a + i, r, K.ONEWAY); };
    if (wid === 0) { plat(69, 3, 6); plat(78, 3, 6); }
    if (wid === 1) { plat(68, 3, 6); plat(76, 3, 6); plat(72, 3, 4); }
    if (wid === 2) { plat(69, 3, 6); plat(79, 3, 6); }
    if (wid === 3) { plat(68, 3, 7); plat(75, 3, 5); plat(81, 3, 7); }
    if (wid === 4) { plat(68, 3, 6); plat(73, 4, 4); plat(79, 3, 6); }
    g.bossSpawn = { x: (cols - 6) * TS, y: cs(9) };
    ent({ type: 'boss', kind: wid, x: g.bossSpawn.x, y: g.bossSpawn.y });
  }
  // power-up: a flask of lantern oil on a flat stretch near the middle of every regular level
  if (!L.boss) {
    const top2 = c => { for (let y = 0; y < ROWS; y++) { const k = T[y * cols + c]; if (k !== K.AIR) return k === K.GROUND || k === K.ICE ? y : -1; } return -1; };
    for (let c0 = Math.floor(nominal * .45); c0 < Math.floor(nominal * .8); c0++) {
      const gy = top2(c0); if (gy < 6) continue; let ok = true; for (let c = c0; c <= c0 + 3 && ok; c++) if (top2(c) !== gy) ok = false;
      if (ok && !g.ents.some(e => e.type !== 'spark' && Math.abs(e.x - (c0 + 1.5) * TS) < 40)) { ent({ type: 'oil', x: (c0 + 1.5) * TS, y: gy * TS - 14 }); break; }
    }
  }
  // secret: a Moon Shard above a spring, in the third level of each world
  if (idx === 2 && !L.boss) {
    const top = c => { for (let y = 0; y < ROWS; y++) { const k = T[y * cols + c]; if (k !== K.AIR) return k === K.GROUND || k === K.ICE ? y : -1; } return -1; };
    let best = -1;
    for (let c0 = Math.floor(cols * .3); c0 < Math.floor(cols * .85) - 8; c0++) {
      const gy = top(c0); if (gy < 7 || gy > 9) continue; let ok = true;
      for (let c = c0; c <= c0 + 11 && ok; c++) if (top(c) !== gy) ok = false;
      for (let c = c0 + 1; c <= c0 + 8 && ok; c++) for (let y = 0; y < gy && ok; y++) if (T[y * cols + c] !== K.AIR) ok = false;
      if (ok && !g.ents.some(e => e.type !== 'spark' && e.type !== 'lamp' && e.x > (c0 - 1) * TS && e.x < (c0 + 12) * TS)) { best = c0; break; }
    }
    if (best < 0) { ent({ type: 'spring', x: TS + 8, y: 9 * TS, big: true }); ent({ type: 'shard', x: TS + 8, y: 9 * TS - 108 }); g.shardAt = 1; }
    else { const gy = top(best), sx = (best + 2) * TS + 8; g.ents = g.ents.filter(e => !(e.type === 'spark' && e.x > (best + 1) * TS && e.x < (best + 9) * TS));
      ent({ type: 'spring', x: sx, y: gy * TS, big: true }); ent({ type: 'shard', x: sx, y: gy * TS - 108 }); g.shardAt = best; }
  }
  // find spawn
  g.spawn = { x: 3 * TS, y: cs(9) };
  // sparks sanity: drop those inside solids
  g.ents = g.ents.filter(e => e.type !== 'spark' || (T[Math.max(0, Math.min(ROWS - 1, Math.floor(e.y / TS))) * cols + Math.floor(e.x / TS)] === K.AIR));
  if (!L.boss && g.endCols && g.endCols < cols) { const ec = g.endCols, T2 = new Uint8Array(ec * ROWS); for (let y = 0; y < ROWS; y++) for (let xx = 0; xx < ec; xx++) T2[y * ec + xx] = T[y * cols + xx]; g.t = T2; g.cols = ec; }
  else g.cols = cols;
  // secret room: a warp pad (press UP) in the second level of each world leads to a low-gravity gem vault past the end of the level
  if (!L.boss && idx === 1) {
    const ec = g.cols, rc = ec + 72, rs = ec + 40, T3 = new Uint8Array(rc * ROWS), Tn = g.t;
    for (let y = 0; y < ROWS; y++) for (let xx = 0; xx < ec; xx++) T3[y * rc + xx] = Tn[y * ec + xx];
    const s3 = (xx, y, k) => { if (xx >= 0 && xx < rc && y >= 0 && y < ROWS) T3[y * rc + xx] = k; };
    for (let xx = rs - 1; xx <= rs + 28; xx++) { for (let y = 9; y < ROWS; y++) s3(xx, y, K.GROUND); for (let y = 0; y < 3; y++) s3(xx, y, K.GROUND); }
    for (let y = 0; y < ROWS; y++) { s3(rs - 1, y, K.GROUND); s3(rs + 28, y, K.GROUND); }
    for (let i = 0; i < 4; i++) { s3(rs + 5 + i * 6, 6, K.ONEWAY); s3(rs + 6 + i * 6, 6, K.ONEWAY); s3(rs + 7 + i * 6, 6, K.ONEWAY); }
    for (let i = 0; i < 3; i++) { s3(rs + 8 + i * 6, 4, K.ONEWAY); s3(rs + 9 + i * 6, 4, K.ONEWAY); }
    const topc = c => { for (let y = 0; y < ROWS; y++) { const k = Tn[y * ec + c]; if (k !== K.AIR) return k === K.GROUND || k === K.ICE ? y : -1; } return -1; };
    let oc = -1, oy = 9;
    for (const [lo, hi] of [[.3, .75], [.12, .9]]) { if (oc >= 0) break;
    for (let c0 = Math.floor(ec * lo); c0 < Math.floor(ec * hi); c0++) { const gy = topc(c0); if (gy < 6) continue; let ok = true; for (let c = c0; c <= c0 + 4 && ok; c++) if (topc(c) !== gy) ok = false; const wx = (c0 + 2) * TS; if (ok && !g.ents.some(e => (e.type !== 'spark' && Math.abs(e.x - wx) < 48) || (e.type === 'zone' && wx > e.x - 24 && wx < e.x + e.w + 24) || (e.type === 'chase' && wx > e.x0 - 40 && wx < e.x1 + 40) || (e.type === 'door' && Math.abs(e.col * TS - wx) < 80))) { oc = c0; oy = gy; break; } } }
    if (oc >= 0) {
      const ox = (oc + 2) * TS + 8, oyy = oy * TS;
      ent({ type: 'warp', x: ox, y: oyy, tx: (rs + 4) * TS, ty: 9 * TS, id: lid });
      ent({ type: 'warp', x: (rs + 1) * TS + 8, y: 9 * TS, tx: ox + 28, ty: oyy, ret: 1, id: lid });
      for (let k = 1; k <= 3; k++) ent({ type: 'spark', x: ox, y: oyy - 22 - k * 9 });
      for (let k = 0; k < 12; k++) ent({ type: 'gem', x: (rs + 4 + k * 2) * TS + 8, y: (k % 3 === 0 ? 9 * TS - 46 : k % 3 === 1 ? 6 * TS - 18 : 4 * TS - 18) });
      ent({ type: 'oil', x: (rs + 14) * TS + 8, y: 9 * TS - 14 });
      ent({ type: 'zone', kind: 'lowg', x: rs * TS, y: 0, w: 28 * TS, h: ROWS * TS, gy: 9 * TS });
      g.t = T3; g.cols = rc; g.secretAt = oc;
    }
  }
  return g;
}
