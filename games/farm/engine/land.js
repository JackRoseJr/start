'use strict';
/* The land itself: crisp pads to walk on, natural hills and shores around them, and everything planted there. */
const LOOKS = {
  village: { gr: 1, air: 'pollen', cl: .38 }, hedge: { gr: 1, air: 'pollen', cl: .38 }, city: { gr: .85, air: 'petal', cl: .3 }, dusk: { gr: .8, air: 'firefly' }, slip: { gr: .9, air: 'leaf', cl: .34 }, keep: { rug: '#7d2436', pw: 1.1, fl: 0, wl: 0, air: 'dust' }, drains: { fl: 0, wl: 0, air: 'bubble' }, falls: { gr: .45, air: 'bubble', cl: .2 },
  hive: { gr: .12, air: 'pollen', cl: .15 }, bramble: { gr: .8, air: 'petal', cl: .3 }, thistle: { gr: 1, air: 'leaf', cl: .25 }, wood: { gr: .9, air: 'firefly' }, tube: { fl: 0, wl: 1, air: 'dust' }, isle: { gr: .8, air: 'pollen', cl: .25, beach: 1 }, kiln: { gr: .3, air: 'sand', cl: .2 }, mine: { fl: 1, wl: 3, air: 'dust' }, pass: { gr: 1, air: 'leaf', cl: .45 },
  play: { rug: '#6d2f4a', pw: 1.1, fl: 1, wl: 2, air: 'dust' }, roof: { fl: 1, wl: 1, air: 'spark' }, hill: { gr: .3, air: 'sand', cl: .3 }, opera: { rug: '#5a2038', pw: 1.3, fl: 2, wl: 2, air: 'dust' }, field: { gr: .7, air: 'mail' }, cockle: { gr: .7, air: 'pollen', cl: .25, beach: 1 }, cave: { gr: 0, fl: 0, wl: 3, air: 'bubble' }, wreck: { fl: 1, wl: 1, air: 'bubble' }, cliff: { gr: .8, air: 'pollen', cl: .3, beach: 1 },
  dune: { gr: .05, air: 'sand', cl: .22 }, temple: { rug: '#8a4a2a', pw: 1, fl: 0, wl: 0, air: 'dust' }, oddment: { gr: .85, air: 'firefly' }, topiary: { gr: 1, air: 'petal', cl: .25 }, lamp: { rug: '#b9a0dc', pw: 1.1, fl: 2, wl: 2, air: 'spark' }, palace: { rug: '#a34a78', pw: 1.2, fl: 2, wl: 2, air: 'petal' }, volcano: { gr: 0, air: 'ember' }, void: { fl: 2, wl: 2, air: 'paper' }, count: { rug: '#6a2a30', pw: 1, fl: 0, wl: 1, air: 'paper' }, inside: { rug: '#3f6d78', pw: 1.1, fl: 1, wl: 2, air: 'dust' }
};
const WATER = -2.1;
/* Smooth corner heights for the wild ground, so it rolls and slopes into the water. */
function rollLand(g, liqY, seed) {
  const w = g.w + 1, d = g.d + 1, C = g.C = new Float32Array(w * d).fill(NaN), F = new Uint8Array(w * d), K = (i, j) => i < 0 || j < 0 || i >= g.w || j >= g.d ? 0 : g.K[j * g.w + i];
  for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) { let s = 0, n = 0, out = 0, k1 = 0; for (const [a, b] of [[-1, -1], [0, -1], [-1, 0], [0, 0]]) { const k = K(i + a, j + b); if (k === 2) { s += g.H[(j + b) * g.w + i + a]; n++; } else if (!k) out++; else k1++; } if (!n) continue; let h = s / n; if (out) h = Math.min(h, liqY - .55); C[j * w + i] = h; F[j * w + i] = out ? 2 : k1 ? 1 : 0; }
  for (let q = 0; q < 2; q++) { const S = C.slice(); for (let j = 1; j < d - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; if (F[k] || isNaN(S[k])) continue; let s = 0, n = 0; for (const o of [1, -1, w, -w]) if (!isNaN(S[k + o])) { s += S[k + o]; n++; } C[k] = S[k] * .45 + s / n * .55 + (q ? (hash(i, j, seed) - .5) * .16 : 0); } }
  g.hAt = (x, z) => { const u = x - g.ox, v = z - g.oz, i = clamp(Math.floor(u), 0, g.w - 1), j = clamp(Math.floor(v), 0, g.d - 1), k = j * g.w + i; if (g.K[k] !== 2) return g.H[k]; const a = u - i, b = v - j, q = j * w + i; return lerp(lerp(C[q], C[q + 1], a), lerp(C[q + w], C[q + w + 1], a), b); };
}
/* A small picture of the room from above: where the path runs, where shade gathers, where the shore is. */
function groundMap(g, th, segs, spots, liqY) {
  const r = 6, W0 = g.w * r, D0 = g.d * r, px = new Uint8Array(W0 * D0 * 4), pw = th.pw || 1.35, wet = new Float32Array(W0 * D0), ao = new Float32Array(W0 * D0).fill(1), Hh = (i, j) => i < 0 || j < 0 || i >= g.w || j >= g.d ? -99 : g.H[j * g.w + i];
  for (let b = 0; b < D0; b++) for (let a = 0; a < W0; a++) {
    const u = (a + .5) / r, v = (b + .5) / r, i = Math.floor(u), j = Math.floor(v), k = j * g.w + i, K = g.K[k], o = b * W0 + a; let p = 0;
    if (segs && (K === 1 || th.all && K)) { let d = 99; for (const s of segs) d = Math.min(d, segDist(u + g.ox, v + g.oz, s[0], s[1])); p = clamp(.5 + (pw - d) / 1.8, 0, 1); } px[o * 4] = p * 255;
    if (K && K !== 4) { const h = K === 2 ? g.hAt(u + g.ox, v + g.oz) : g.H[k], x = u - i, z = v - j; let s = 1; for (const [dx, dz, e] of [[-1, 0, x], [1, 0, 1 - x], [0, -1, z], [0, 1, 1 - z], [-1, -1, Math.hypot(x, z)], [1, -1, Math.hypot(1 - x, z)], [-1, 1, Math.hypot(x, 1 - z)]]) { const n = Hh(i + dx, j + dz) - h; if (n > .12) s *= 1 - Math.min(.42, n * .34) * Math.exp(-e * (3.4 - Math.min(1.6, n * .7))); } ao[o] = s; }
    const land = K === 1 || K === 3 || K === 4 || K === 2 && g.hAt(u + g.ox, v + g.oz) > liqY; wet[o] = land ? 1 : 0;
  }
  for (const s of spots) { const R = (s.r || .4) * 1.9, x0 = Math.max(0, Math.floor((s.x - (s.a || 0) - R - g.ox) * r)), x1 = Math.min(W0 - 1, Math.ceil((s.x + (s.a || 0) + R - g.ox) * r)), z0 = Math.max(0, Math.floor((s.z - (s.b || 0) - R - g.oz) * r)), z1 = Math.min(D0 - 1, Math.ceil((s.z + (s.b || 0) + R - g.oz) * r)); for (let b = z0; b <= z1; b++) for (let a = x0; a <= x1; a++) { const dx = Math.max(0, Math.abs((a + .5) / r + g.ox - s.x) - (s.a || 0)), dz = Math.max(0, Math.abs((b + .5) / r + g.oz - s.z) - (s.b || 0)), e = Math.hypot(dx, dz) / R; if (e < 1) ao[b * W0 + a] *= 1 - (s.k || .5) * (1 - e) * (1 - e); } }
  const D1 = new Float32Array(W0 * D0).fill(1e6); for (let o = 0; o < D1.length; o++) { const x = o % W0; if ((x && wet[o] !== wet[o - 1]) || (o >= W0 && wet[o] !== wet[o - W0])) D1[o] = 0; }
  const rel = (o, q, c) => { if (D1[q] + c < D1[o]) D1[o] = D1[q] + c; }; for (let b = 0; b < D0; b++) for (let a = 0; a < W0; a++) { const o = b * W0 + a; if (a) rel(o, o - 1, 1); if (b) { rel(o, o - W0, 1); if (a) rel(o, o - W0 - 1, 1.41); if (a < W0 - 1) rel(o, o - W0 + 1, 1.41); } } for (let b = D0 - 1; b >= 0; b--) for (let a = W0 - 1; a >= 0; a--) { const o = b * W0 + a; if (a < W0 - 1) rel(o, o + 1, 1); if (b < D0 - 1) { rel(o, o + W0, 1); if (a) rel(o, o + W0 - 1, 1.41); if (a < W0 - 1) rel(o, o + W0 + 1, 1.41); } }
  for (let o = 0; o < D1.length; o++) { px[o * 4 + 1] = clamp(ao[o], .3, 1) * 255; px[o * 4 + 2] = clamp(1 - D1[o] / r / (wet[o] ? 1.5 : 2.8), 0, 1) * 255; px[o * 4 + 3] = 255; }
  for (let a = 0; a < W0; a++) for (const b of [0, D0 - 1]) px[(b * W0 + a) * 4 + 2] = 0; for (let b = 0; b < D0; b++) for (const a of [0, W0 - 1]) px[(b * W0 + a) * 4 + 2] = 0;
  const t = new T3.DataTexture(px, W0, D0, T3.RGBAFormat); t.magFilter = t.minFilter = T3.LinearFilter; t.needsUpdate = true; return t;
}
const rgb = c => { const k = col(c); return [k.r, k.g, k.b]; }, mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
function segDist(x, z, a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); }

function terrain(g, th0, seed, segs, colorOf, o = {}) {
  const th = th0, liqY = o.liq == null ? WATER : o.liq; if (!g.hAt) rollLand(g, liqY, seed);
  const land = th.sur === 'land', P = [], N = [], C = [], K = [], I = [], T = rgb(th.top), S = rgb(th.side), W1 = rgb(th.wall || th.side), W2 = rgb(th.wallb || th.side), chk = th.chk && th.chk.map(rgb), w1 = g.w + 1, cor = (i, j) => g.C[j * w1 + i];
  const Kk = (i, j) => i < 0 || j < 0 || i >= g.w || j >= g.d ? 0 : g.K[j * g.w + i], Hh = (i, j) => i < 0 || j < 0 || i >= g.w || j >= g.d ? -99 : g.H[j * g.w + i], V = (x, y, z, n, c, k, d, e) => { P.push(x, y, z); N.push(...n); C.push(...c); K.push(k, d, e); return P.length / 3 - 1; }, Q = (a, b, c, d) => I.push(a, b, c, a, c, d);
  const cn = (i, j) => { const h = cor(i, j), f = (a, b) => { const v = i + a < 0 || j + b < 0 || i + a > g.w || j + b > g.d ? NaN : cor(i + a, j + b); return isNaN(v) ? null : v; }, L = f(-1, 0), R0 = f(1, 0), U = f(0, -1), B = f(0, 1), gx = L != null && R0 != null ? (R0 - L) / 2 : R0 != null ? R0 - h : L != null ? h - L : 0, gz = U != null && B != null ? (B - U) / 2 : B != null ? B - h : U != null ? h - U : 0, l = Math.hypot(gx, 1, gz); return [-gx / l, 1 / l, -gz / l]; };
  const beach = th.beach ? 1 : .35, up = [0, 1, 0];
  for (let j = 0; j < g.d; j++) for (let i = 0; i < g.w; i++) {
    const k = j * g.w + i, h = g.H[k], q = g.K[k]; if (!q) continue; const x = i + g.ox, z = j + g.oz;
    if (q === 2) { // wild ground, 3x3 with a little roll
      const a = cor(i, j), b = cor(i + 1, j), c = cor(i, j + 1), d = cor(i + 1, j + 1), na = cn(i, j), nb = cn(i + 1, j), nc = cn(i, j + 1), nd = cn(i + 1, j + 1), base = colorOf ? colorOf(x + .5, z + .5, i, j, h) : T, n = 2, v = [];
      for (let t = 0; t <= n; t++) for (let s = 0; s <= n; s++) { const u = s / n, w = t / n, y = lerp(lerp(a, b, u), lerp(c, d, u), w), nn = [0, 1, 2].map(m => lerp(lerp(na[m], nb[m], u), lerp(nc[m], nd[m], u), w)); v.push(V(x + u, y, z + w, nn, colorOf ? colorOf(x + u, z + w, i, j, h) : base, 0, 0, beach)); }
      for (let t = 0; t < n; t++) for (let s = 0; s < n; s++) { const e = t * (n + 1) + s; Q(v[e + n + 1], v[e + n + 2], v[e + 1], v[e]); }
    } else {
      const kind = q === 3 ? 5 : q === 4 ? 4 : chk ? 2 : 0, c = colorOf ? colorOf(x + .5, z + .5, i, j, h) : q === 4 ? mul(W1, .5) : q === 3 ? [.34, .17, .07] : chk ? chk[(x + z) & 1] : T, ax = q === 3 ? (Kk(i - 1, j) || Kk(i + 1, j)) && !(Kk(i, j - 1) === 1 || Kk(i, j + 1) === 1) ? 1 : 0 : 0;
      Q(V(x, h, z + 1, up, c, kind, 0, ax), V(x + 1, h, z + 1, up, c, kind, 0, ax), V(x + 1, h, z, up, c, kind, 0, ax), V(x, h, z, up, c, kind, 0, ax));
    }
    for (const [dx, dz] of [[1, 0], [0, 1]]) { // faces we can see
      const nk = Kk(i + dx, j + dz), nh = Hh(i + dx, j + dz), A = dx ? [x + 1, z + 1, i + 1, j + 1] : [x, z + 1, i, j + 1], B = dx ? [x + 1, z, i + 1, j] : [x + 1, z + 1, i + 1, j + 1], n = [dx, 0, dz]; if (q === 2 && (nk === 2 || !nk)) continue;
      const tA = q === 2 ? cor(A[2], A[3]) : h, tB = q === 2 ? cor(B[2], B[3]) : h, deep = q === 4 ? h - 7 : Math.max(h - 7, land ? liqY - 1.2 : -99); let lA = nk === 2 ? cor(A[2], A[3]) : nk ? nh : deep, lB = nk === 2 ? cor(B[2], B[3]) : nk ? nh : deep; if (lA >= tA - .01 && lB >= tB - .01) continue; lA = Math.min(lA, tA); lB = Math.min(lB, tB);
      const face = (yA1, yB1, yA0, yB0, c, kd, d1, d0, e) => Q(V(A[0], yA0, A[1], n, c, kd, d0, e), V(B[0], yB0, B[1], n, c, kd, d0, e), V(B[0], yB1, B[1], n, c, kd, d1, e), V(A[0], yA1, A[1], n, c, kd, d1, e));
      if (q === 4) { const lo = Math.max(nh, h - 7), on = nk === 1; face(h, h, h - .14, h - .14, mul(W1, 1.5), 4, 0, 0, 0); if (on) { face(h - .14, h - .14, lo + .86, lo + .86, W1, 3, h - lo, .86, 0); face(lo + .86, lo + .86, lo + .74, lo + .74, mul(W2, 1.8), 4, 0, 0, 0); face(lo + .74, lo + .74, lo, lo, W2, 3, .74, 0, 0); } else face(h - .14, h - .14, lo, lo, mul(W1, .8), 3, 9, 9, 0); }
      else if (q === 3) face(h, h, h - .2, h - .2, [.22, .11, .05], 4, 0, 0, 0);
      else if (land || !chk) face(tA, tB, lA, lB, colorOf ? S : S, 1, 0, Math.max(tA - lA, tB - lB), th.gr || land && !th.nolip ? 1 : 0);
      else { face(h, h, h - .13, h - .13, mul(chk[0], 1.25), 4, 0, 0, 0); face(h - .13, h - .13, lA, lB, S, 3, 9, 9, 0); }
    }
  }
  const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new T3.Float32BufferAttribute(N, 3)); G.setAttribute('color', new T3.Float32BufferAttribute(C, 3)); G.setAttribute('gk', new T3.Float32BufferAttribute(K, 3)); G.setAttribute('fx', new T3.Float32BufferAttribute(new Float32Array(P.length / 3 * 4), 4)); G.setIndex(new T3.Uint32BufferAttribute(I, 1));
  const spots = o.spots || [], map = Bot ? null : groundMap(g, th, segs, spots, liqY), uG = new T3.Vector4(g.ox, g.oz, 1 / g.w, 1 / g.d), mat = groundMat(map, uG, th), m = new T3.Mesh(G, mat); m.receiveShadow = m.castShadow = true; m.userData.own = 1; mat.shadowSide = T3.DoubleSide;
  const R = new T3.Group(); R.add(m); R.userData = { map, uG, mat };
  // grass
  const den = Bot ? 0 : (th.gr || 0) * (o.grass == null ? 1 : o.grass) * [0, .4, .75, 1][Post.lvl] * (isTouch ? .7 : 1); if (den > 0) {
    const gi = [], gc = [], r = rng(seed * 7 + 1), pw = th.pw || 1.35, onPath = (x, z) => { if (!segs) return false; for (const s of segs) if (segDist(x, z, s[0], s[1]) < pw - .02 + (noise(x * 1.7, z * 1.7, 4) - .5) * .5) return true; return false; }, hid = (x, z) => spots.some(s => s.a ? Math.abs(x - s.x) < s.a && Math.abs(z - s.z) < s.b : Math.hypot(x - s.x, z - s.z) < (s.r || .3) * .4), own = colorOf ? null : T;
    const put = (x, y, z, c, a) => { gi.push(x, y - .015, z, a == null ? r() * TAU : a); gc.push(c[0], c[1], c[2]); };
    for (let j = 0; j < g.d; j++) for (let i = 0; i < g.w; i++) { const k = j * g.w + i, q = g.K[k]; if (q !== 1 && q !== 2) continue; const x0 = i + g.ox, z0 = j + g.oz, c = own || colorOf(x0 + .5, z0 + .5, i, j, g.H[k]), nn = (q === 1 ? 9 : 7) * den * (.55 + .9 * noise(x0 * .5, z0 * .5, 9)); for (let t = 0; t < nn; t++) { if (nn - t < 1 && r() > nn - t) break; const x = x0 + r(), z = z0 + r(), y = q === 2 ? g.hAt(x, z) : g.H[k]; if (q === 2 && (y < liqY + (th.beach ? .75 : .3) || Math.abs(g.hAt(x + .2, z) - g.hAt(x - .2, z)) + Math.abs(g.hAt(x, z + .2) - g.hAt(x, z - .2)) > .42)) continue; if ((q === 1 || o.allPath) && onPath(x, z) || hid(x, z)) continue; put(x, y, z, c); }
      if (q === 1 && den > .3 && !colorOf) for (const [dx, dz] of [[1, 0], [0, 1]]) if (Hh(i + dx, j + dz) < g.H[k] - .1) for (let t = 0; t < 4 * den; t++) { const u = r(), x = dx ? x0 + 1.01 : x0 + u, z = dz ? z0 + 1.01 : z0 + u; if (!onPath(x, z)) put(x, g.H[k], z, c); } }
    const gm = grassMesh(gi, gc); if (gm) R.add(gm);
  }
  return R;
}

/* ---------- planting: each prop is built a few ways once, then repeated cheaply ---------- */
const Plants = { geo: {}, small: { grass: 1, flower: 1, letter: 1, shell: 1, ember: 1 } };
const TINY = { grass: .12, flower: .1, letter: .2, shell: .12, ember: .12, shroom: .22, glow: .16, rock: .42, crag: .95, rockD: .42, cragD: .95, bush: .5, bushA: .5, pine: .6, bramble: .6, autumn: .45, dark: .5, tree: .5, palm: .3, honey: .5, cactus: .3, crystal: .4, basalt: .8, coral: .3, weed: .3, topi: .5, lantern: .2, gear: .4, pipe: .4, books: .35, paper: .35, bone: .3, star: .25, sack: .35, banner: 0, window: 0, torch: .1, portrait0: 0, shelf: .3, porthole: 0, pipeh: 0, cloud: .5 };
class Planter {
  constructor(seed) { this.l = {}; this.r = rng(seed); this.spots = []; this.lamps = []; this.glows = []; this.wins = []; }
  put(name, x, y, z, ry = 0, s = 1, o) { if (!PROP[name]) return; const lm = lampOf(name, x, z, ry, s); if (lm) this.lamps.push(lm);
    const v = o ? 'o' + JSON.stringify(o) : Math.floor(this.r() * 4), key = name + '|' + v; (this.l[key] = this.l[key] || { name, v, o, m: [] }).m.push(new T3.Matrix4().compose(new T3.Vector3(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(0, ry, 0)), new T3.Vector3(s, s, s)));
    const S = SOLID[name], tr = Math.abs(Math.sin(ry)) > .7; if (S && S[0] && S[0] > .5) this.spots.push({ x, z, a: (tr ? S[1] : S[0]) * s * .92, b: (tr ? S[0] : S[1]) * s * .92, r: .45, k: .62 }); else { const q = TINY[name] == null ? .4 : TINY[name]; if (q > .05) this.spots.push({ x, z, r: q * s, k: q < .2 ? .22 : .5 }); }
    const gl = { lantern: [0, 1.32, 0, 2.6, '#ffd98a'], torch: [0, 1.7, .1, 4.2, '#ff8a3a'], glow: [0, .5, 0, .8, '#9ff0c8'], ember: [0, .2, 0, .8, '#ff8a3a'], star: [0, .3, 0, .8, '#ffe9a0'], crystal: [0, .5, 0, .7, '#a8c8ff'] }[name]; if (gl) this.glows.push([x + gl[0] * s, y + gl[1] * s, z + gl[2] * s, gl[3] * s, gl[4], name]); if (name === 'window') this.wins.push([x, y - 1.43, z, ry]);
  }
  flush(root) {
    if (Bot) return; for (const k in this.l) { const e = this.l[k]; let q = Plants.geo[k]; if (!q) { const B = new Batch(), r = rng((typeof e.v === 'number' ? e.v : 1) * 977 + e.name.length * 31 + e.name.charCodeAt(0)); for (const p of PROP[e.name](r, e.o)) B.add(p); if (!B.p.length) continue; q = Plants.geo[k] = B.geo(); } const m = new T3.InstancedMesh(q, MatL, e.m.length); e.m.forEach((M, i) => m.setMatrixAt(i, M)); m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.castShadow = !Plants.small[e.name]; m.receiveShadow = true; m.userData.inst = 1; root.add(m); }
    const H = root.userData.halos = [], fl = []; for (const [x, y, z, s, c, n] of this.glows.slice(0, 40)) { const h = halo(x, y, z, s, c, n === 'torch' ? .8 : .55); root.add(h); if (n === 'torch') { H.push([h, s, x * 3 + z]); fl.push([x, y - s / 4.2 * .18, z, s / 4.2 * .8]); } } if (fl.length) root.add(flames(fl));
    for (const [x, y, z, ry] of this.wins.slice(0, 14)) root.add(sunPatch(x, y, z, ry));
  }
}
/* a soft round of light around lamps and flames */
const halo = (() => { let t; const M = {}; return (x, y, z, s, c, k = .55) => { if (!t) { const n = 64, d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const a = (i % n + .5) / n * 2 - 1, b = (Math.floor(i / n) + .5) / n * 2 - 1, q = Math.max(0, 1 - Math.hypot(a, b)); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = q * q * 255; } t = new T3.DataTexture(d, n, n, T3.RGBAFormat); t.magFilter = t.minFilter = T3.LinearFilter; t.needsUpdate = true; } const id = c + k; const m = M[id] || (M[id] = new T3.SpriteMaterial({ map: t, color: lin(c), transparent: true, opacity: k, depthWrite: false, blending: T3.CustomBlending, blendSrc: T3.SrcAlphaFactor, blendDst: T3.OneFactor, blendSrcAlpha: T3.ZeroFactor, blendDstAlpha: T3.OneFactor })); const p = new T3.Sprite(m); p.position.set(x, y, z); p.scale.setScalar(s); return p; }; })();

/* daylight falling through a window onto the floor */
const sunPatch = (() => { let t, m; return (x, y, z, ry) => { if (!t) { const n = 64, d = new Uint8Array(n * n * 4), e = (v, a, b, k) => clamp((v - a) / k, 0, 1) * clamp((b - v) / k, 0, 1); for (let i = 0; i < n * n; i++) { const a = (i % n + .5) / n, b = (Math.floor(i / n) + .5) / n, q = (e(a, .06, .47, .06) + e(a, .53, .94, .06)) * (e(b, .06, .46, .05) + e(b, .54, .94, .05)); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = q * 255 * (.45 + .55 * b); } t = new T3.DataTexture(d, n, n, T3.RGBAFormat); t.magFilter = t.minFilter = T3.LinearFilter; t.needsUpdate = true; m = new T3.MeshBasicMaterial({ map: t, color: lin('#ffe0a0'), transparent: true, opacity: .3, depthWrite: false, blending: T3.CustomBlending, blendSrc: T3.SrcAlphaFactor, blendDst: T3.OneFactor, blendSrcAlpha: T3.ZeroFactor, blendDstAlpha: T3.OneFactor }); } const p = new T3.Mesh(Life.pg || (Life.pg = new T3.PlaneGeometry(1, 1.9)), m), g = new T3.Group(); p.rotation.x = -Math.PI / 2; p.position.set(.45, .025, 1.55); p.rotation.z = .28; g.add(p); g.position.set(x, y, z); g.rotation.y = ry; g.renderOrder = 2; return g; }; })();

function scatter(g, th, r, segs, put, keep, cols, liqY = WATER) {
  for (let j = 0; j < g.d; j++) for (let i = 0; i < g.w; i++) {
    const k = j * g.w + i, K = g.K[k], x = i + g.ox + .5, z = j + g.oz + .5, h = g.H[k]; if (!K) continue;
    if (K === 2) { const back = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]].some(([a, b]) => { const q = (j + b) * g.w + i + a; return g.K[q] === 1; }), nearFront = [[-1, 0], [0, -1], [-1, -1], [-2, 0], [0, -2], [-2, -2], [-3, -1], [-1, -3]].some(([a, b]) => g.K[(j + b) * g.w + i + a] === 1);
      if (r() < (th.dens || .32) * (nearFront ? .6 : 1)) { const nm = pick(nearFront ? th.small : back || r() < .75 ? th.back : th.small, r), X = x + (r() - .5) * .6, Z = z + (r() - .5) * .6, y = g.hAt(X, Z), sl = Math.abs(g.hAt(X + .4, Z) - g.hAt(X - .4, Z)) + Math.abs(g.hAt(X, Z + .4) - g.hAt(X, Z - .4)), a = r() * TAU, s = nearFront ? .7 : .85 + r() * .4; if (y > liqY + .3 && sl < 2.2) put(nm, X, y - Math.min(.3, sl * .14), Z, a, s); } }
    if (K === 1 && th.sur !== 'room' && !th.nopad) { const near = Math.min(...segs.map(s => segDist(x, z, s[0], s[1]))); if (near > (th.pw || 1.35) + .7 && r() < .22 && !keep(x, z)) { const nm = pick(th.small, r), s = SOLID[nm]; put(nm, x, h, z, r() * TAU, .6 + r() * .25); if (s) cols.push({ x, z, a: .24, b: .24, y: h, h: .5 }); } }
    if (K === 1 && th.sur === 'room') { const kw = g.K[k - 1] === 4, kn = g.K[k - g.w] === 4; if (kw && kn && r() < .5 && !keep(x, z) && th.small) { const nm = pick(th.small, r); put(nm, x, h, z, 0, .8); cols.push({ x, z, a: .36, b: .36, y: h, h: 1 }); }
      else if ((kw || kn) && th.small && r() < .15 && !keep(x, z) && Math.min(...segs.map(s => segDist(x, z, s[0], s[1]))) > 1.7) { const nm = pick(th.small.filter(q => q !== 'seats' && q !== 'letter'), r) || 'crate'; put(nm, x - (kw ? .1 : 0), h, z - (kn ? .1 : 0), kw ? Math.PI / 2 : 0, .8); cols.push({ x, z, a: .34, b: .34, y: h, h: 1 }); }
      if (th.hang && (kw || kn) && (i * 7 + j * 5) % 3 === 0 && !(kw && kn)) { const nm = pick(th.hang, r), tr = nm === 'torch', yy = tr ? h + .1 : h + 1.45; if (!tr || !keep(x, z)) put(nm, kw ? x - .46 : x, yy, kn ? z - .46 : z, kw ? Math.PI / 2 : 0, tr ? .8 : .95); } }
  }
}

/* ---------- a lit stage used by the field, battles, side games and the map ---------- */
function stageScene() {
  const s = new T3.Scene(), hemi = new T3.HemisphereLight(0xffffff, 0x888888, .7), sun = new T3.DirectionalLight(0xffffff, .5), liq = new T3.Mesh(new T3.PlaneGeometry(190, 190), Liq()), air = airPoints();
  liq.rotation.x = -Math.PI / 2; liq.position.y = -2.4; sun.castShadow = true; const n = isTouch ? 1024 : 2048; sun.shadow.mapSize.set(n, n); const c = sun.shadow.camera; c.left = c.bottom = -15; c.right = c.top = 15; c.near = 1; c.far = 60; sun.shadow.bias = -.0012; sun.shadow.normalBias = .035; sun.shadow.radius = 3;
  s.add(hemi, sun, sun.target, liq, air); const U = s.userData = { hemi, sun, liq, air, base: .5, fx: {}, lo: 0 };
  U.look = th0 => {
    const th = th0, a = th.amb || ['#ffffff', '#9a8a98', .7], u = th.sun || ['#fff0d0', .44], L = liq.material.uniforms, room = th.sur === 'room' || th.sur === 'void', dk = th.dark || 0; U.th = th;
    hemi.color.copy(lin(a[0])); hemi.groundColor.copy(lin(a[1])); hemi.intensity = a[2] * (room ? .72 : .5); sun.color.copy(lin(u[0])); sun.intensity = u[1] * (room ? 4.1 : 4.3); U.i0 = [hemi.intensity, sun.intensity]; s.background = lin(room || th.liq[2] > 2 ? th.liq[0] : th.sky); L.a.value.copy(lin(th.liq[0])); L.b.value.copy(lin(th.liq[1])); L.m.value = th.liq[2]; L.sun.value.copy(sun.color).multiplyScalar(1.2); L.lit.value = clamp(u[1] * 1.6, .3, 1); L.dim.value = th.dim || 1; U.lo = th.lo || 0; U.lan = th.lan == null ? dk * .8 : th.lan; U.gob = th.gob; s.environment = Env.of(th);
    U.fx = { cl: th.cl || 0, fog: lin(th.liq[2] === 1 ? '#5a1206' : room || th.liq[2] > 2 ? th.liq[0] : shade(th.liq[0], .8)).multiplyScalar(th.dim || 1), fy: room ? [-.9, 5.5] : [liq.position.y + .55, 2.6], rim: lin(a[0]).lerp(sun.color, .4).multiplyScalar(.7 + dk * .3) };
    const A = AIR[th.air]; air.visible = !!A && !Bot; if (A) { const q = air.material.uniforms; q.col.value.copy(lin(A[0])); q.k.value.set(A[2], A[3], A[4], A[5]); q.glow.value = A[6] * 1.4; air.geometry.setDrawRange(0, A[1]); }
  };
  U.follow = (x, y, z) => { const lo = U.lo; sun.position.set(x - 6 - lo * 4, y + 17 - lo * 5.5, z + 12 - lo * 1.5); FXU.uSunD.value.set((-6 - lo * 4) / (17 - lo * 5.5), (12 - lo * 1.5) / (17 - lo * 5.5)); sun.target.position.set(x, y, z); liq.position.x = x; liq.position.z = z; };
  U.wet = R => { const L = liq.material.uniforms; L.uMap.value = R && R.userData.map || NoiseTex; if (R && R.userData.map) L.uG.value.copy(R.userData.uG); else L.uG.value.set(0, 0, 0, 0); };
  U.prep = (cam, H, pr) => { const f = U.fx; FXU.uCl.value = f.cl || 0; if (f.fog) { FXU.uFogC.value.copy(f.fog); FXU.uFogY.value.set(...f.fy); FXU.uRim.value.copy(f.rim); } Lite.use(U); if (U.gob) FXU.uGob.value.set(U.gob[0], U.gob[1], U.gob[2], 1); else FXU.uGob.value.z = 0; const q = air.material.uniforms; q.c0.value.set(Cam.x, Cam.y, Cam.z); q.px.value = H * pr / (2 * Cam.hh); };
  return s;
}
