// Deterministic 60 Hz platformer physics. Shared by the browser game and the Node level planner.
(function (root) {
  const T = 48, PW = 26, PH = 40;
  const K = { maxRun: 4.2, accel: .45, airAccel: .34, fric: .6, iceAccel: .07, grav: .55, jump: -11.2, cut: .45, maxFall: 14, djump: -10, dashV: 12, dashT: 10, spring: -17, coyote: 6, buf: 6, updraft: .9, upCap: -5.5 };
  const c = s => s.charCodeAt(0);
  const SOLID = new Uint8Array(256), ONEWAY = new Uint8Array(256), HAZ = new Uint8Array(256);
  for (const s of '#BCIV><zx') SOLID[c(s)] = 1; ONEWAY[c('=')] = 1; ONEWAY[c('m')] = 1; ONEWAY[c('J')] = 1; ONEWAY[c('M')] = 1; for (const s of '^~v') HAZ[c(s)] = 1;
  function makeWorld(rows) {
    const H = rows.length, W = rows[0].length, g = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g[y * W + x] = rows[y].charCodeAt(x);
    return { W, H, g };
  }
  const tile = (w, tx, ty) => tx < 0 || tx >= w.W ? 35 : ty < 0 ? 46 : ty >= w.H ? 46 : w.g[ty * w.W + tx];
  function newPlayer(x, y) { return { x, y, vx: 0, vy: 0, on: false, coy: 0, buf: 0, air: 0, canDash: true, dashT: 0, face: 1, cut: false, ice: false, dead: false, ev: [], t: 0 }; }
  function step(w, p, i, ab) {
    p.ev.length = 0; p.t++;
    ab = ab || {};
    if (i.jp) p.buf = K.buf; else if (p.buf > 0) p.buf--;
    if (i.r - i.l) p.face = i.r - i.l;
    // dash
    if (ab.dash && i.d && p.dashT <= 0 && p.canDash) { p.dashT = K.dashT; p.canDash = false; p.ev.push('dash'); }
    if (p.dashT > 0) { p.vx = p.face * K.dashV; p.vy = 0; p.dashT--; }
    else {
      const wt0 = tile(w, Math.floor((p.x + PW / 2) / T), Math.floor((p.y + PH / 2) / T)), inW0 = wt0 === 119 || wt0 === 101; p.sw = inW0; if (wt0 === 101) p.vx = Math.min(p.vx + .12, 3.6);
      const tv = (i.r - i.l) * K.maxRun * (inW0 ? .72 : i.run ? 1.3 : 1) * (i.walk ? .55 : 1) * (p.on && p.st ? .5 : 1), a = p.on ? (p.ice ? K.iceAccel : K.accel) : K.airAccel;
      if (tv === 0) { const f = p.on ? (p.ice ? K.iceAccel * .6 : K.fric) : .1; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }
      else { const d = tv - p.vx; p.vx += Math.abs(d) <= a ? d : Math.sign(d) * a; if (p.on && p.ice === false && Math.sign(d) !== Math.sign(p.vx) && p.vx !== 0) p.vx += Math.sign(d) * .3; }
      // updraft
      const cx = Math.floor((p.x + PW / 2) / T), cy0 = Math.floor((p.y + PH / 2) / T);
      const inUp = tile(w, cx, cy0) === 117;
      p.vy += K.grav * (ab.lowg ? .68 : 1) * (inW0 ? .34 : (i.j && !p.on && Math.abs(p.vy) < 1.6 ? .62 : 1)) - (inUp ? K.updraft : 0);
      if (inW0) { if (p.vy > 2.4) p.vy = 2.4; if (i.jp) { p.vy = -5.4; p.cut = true; p.air = 0; p.ev.push('swim'); } }
      if (inUp && p.vy < K.upCap) p.vy = K.upCap;
      if (p.vy > K.maxFall) p.vy = K.maxFall;
      if (!i.j && p.vy < -4 && !p.cut) { p.vy *= K.cut; p.cut = true; }
      // jumps
      if (p.buf > 0 && !inW0) {
        if (p.coy > 0) { p.vy = K.jump * (p.st ? .82 : 1); p.buf = 0; p.coy = 0; p.cut = false; p.ev.push('jump'); }
        else if (ab.dj && p.air < 1) { p.vy = K.djump; p.air++; p.buf = 0; p.cut = false; p.ev.push('djump'); }
      }
    }
    // X
    const cvv = p.on ? (p.cv || 0) : 0, dxm = p.vx + cvv; p.x += dxm;
    let l = Math.floor(p.x / T), r = Math.floor((p.x + PW - 1) / T), t = Math.floor(p.y / T), b = Math.floor((p.y + PH - 1) / T);
    const lift = col => { const ov = p.y + PH - b * T; if (ov > 0 && ov <= 10 && !SOLID[tile(w, col, b - 1)]) { p.y = b * T - PH; if (p.vy > 0) p.vy = 0; return true; } return false; };
    if (dxm > 0) { for (let ty = t; ty <= b; ty++) if (SOLID[tile(w, r, ty)]) { if (ty === b && p.vy >= 0 && lift(r)) break; p.x = r * T - PW; p.vx = 0; if (p.dashT > 0) p.dashT = 0; break; } }
    else if (dxm < 0) { for (let ty = t; ty <= b; ty++) if (SOLID[tile(w, l, ty)]) { if (ty === b && p.vy >= 0 && lift(l)) break; p.x = (l + 1) * T; p.vx = 0; if (p.dashT > 0) p.dashT = 0; break; } }
    // Y
    const prevBottom = p.y + PH;
    p.y += p.vy;
    l = Math.floor(p.x / T); r = Math.floor((p.x + PW - 1) / T); t = Math.floor(p.y / T); b = Math.floor((p.y + PH - 1) / T);
    let landed = false;
    if (p.vy > 0) {
      for (let tx = l; tx <= r && !landed; tx++) { const cc = tile(w, tx, b); if (SOLID[cc] || (ONEWAY[cc] && prevBottom <= b * T + 1)) { p.y = b * T - PH; landed = true; p.ice = cc === 73; p.cv = cc === 62 ? 1.25 : cc === 60 ? -1.25 : 0; p.st = cc === 122; if (cc === 67) p.ev.push('crumble:' + tx + ':' + b); } }
      if (landed) { if (!p.on) p.ev.push('land'); p.vy = 0; }
    } else if (p.vy < 0) {
      let bonk = false; for (let tx = l; tx <= r; tx++) if (SOLID[tile(w, tx, t)]) { bonk = true; break; }
      if (bonk) {
        let fixed = false; for (const d of [4, -4, 8, -8, 12, -12]) { const nl = Math.floor((p.x + d) / T), nr = Math.floor((p.x + d + PW - 1) / T); let ok = true; for (let tx = nl; tx <= nr; tx++) if (SOLID[tile(w, tx, t)]) ok = false; if (ok && !SOLID[tile(w, nl, b)] && !SOLID[tile(w, nr, b)]) { p.x += d; fixed = true; break; } }
        if (!fixed) { p.y = (t + 1) * T; p.vy = 0; p.cut = true; }
      }
    }
    if (landed) { p.on = true; p.coy = K.coyote; p.air = 0; p.canDash = true; p.cut = false; }
    else { p.on = false; if (p.coy > 0) p.coy--; }
    // springs + hazards
    const fl = Math.floor((p.x + 4) / T), fr = Math.floor((p.x + PW - 5) / T), fy = Math.floor((p.y + PH - 6) / T);
    for (let tx = fl; tx <= fr; tx++) if (tile(w, tx, fy) === 83 && p.vy >= 0 && p.y + PH > fy * T + 20) { p.vy = K.spring; p.on = false; p.coy = 0; p.cut = true; p.air = 0; p.canDash = true; p.ev.push('spring'); }
    const hx0 = Math.floor((p.x + 6) / T), hx1 = Math.floor((p.x + PW - 7) / T), hy0 = Math.floor((p.y + 8) / T), hy1 = Math.floor((p.y + PH - 4) / T);
    for (let ty = hy0; ty <= hy1; ty++) for (let tx = hx0; tx <= hx1; tx++) {
      const cc = tile(w, tx, ty); if (!HAZ[cc]) continue;
      if (cc === 94) { if (p.y + PH - 4 > ty * T + 22) p.dead = true; } else p.dead = true;
    }
    if (p.y > w.H * T + 120) p.dead = true;
    return p;
  }
  const api = { T, PW, PH, K, makeWorld, tile, newPlayer, step, SOLID, ONEWAY, HAZ };
  if (typeof module !== 'undefined') module.exports = api; else root.Phys = api;
})(typeof window !== 'undefined' ? window : globalThis);
