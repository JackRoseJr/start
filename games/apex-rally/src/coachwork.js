// Coachwork: the bodies of the rally cars.
// Each body is one smooth skin stretched over cross-sections taken along the car, with the wheel arches cut into it,
// flared wings, a glasshouse with set-in glass and pillars, lamps and grilles that follow the curve of the nose and
// tail, a crew in the cabin, rally wheels, wing, scoop, mirrors and a painted livery.
// Axes: x left, y up (0 = the ground under the wheels), z forward.
import * as THREE from 'three/webgpu';
import { makeCanvas } from './util.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// deck: the top line of the lower body, [along the car 0 rear..1 front, share of the height]; gh: glasshouse, along the
// car: rear glass foot, rear glass head, windscreen head, windscreen foot; bp: middle pillar; kF, kR: how square the
// nose and the tail are; face: what the front looks like
export const COACH = {
  hatch: { deck: [[0, .63], [.015, .7], [.2, .725], [.66, .725], [.72, .715], [.88, .655], [.97, .595], [1, .52]], gh: [.03, .15, .5, .71], bp: .39, bot: .14, kF: .74, kR: .84, face: 'slim' },
  smallhatch: { deck: [[0, .62], [.015, .69], [.2, .71], [.66, .71], [.72, .7], [.88, .65], [.97, .6], [1, .53]], gh: [.02, .1, .5, .7], bp: .37, bot: .14, kF: .76, kR: .86, face: 'slim' },
  sedan: { deck: [[0, .63], [.012, .72], [.2, .74], [.7, .72], [.86, .67], [.97, .61], [1, .53]], gh: [.17, .31, .56, .73], bp: .455, bot: .14, kF: .78, kR: .84, face: 'slim' },
  wagon: { deck: [[0, .62], [.012, .7], [.2, .715], [.7, .71], [.86, .66], [.97, .61], [1, .53]], gh: [.025, .09, .57, .73], bp: .47, bp2: .26, bot: .14, kF: .78, kR: .86, face: 'slim' },
  coupe: { deck: [[0, .65], [.012, .74], [.3, .75], [.66, .72], [.85, .66], [.97, .58], [1, .48]], gh: [.12, .39, .56, .71], bp: .42, bot: .14, kF: .76, kR: .82, face: 'slim' },
  wedge: { deck: [[0, .68], [.012, .79], [.3, .81], [.6, .75], [.8, .67], [.95, .55], [1, .43]], gh: [.26, .43, .56, .76], bp: .44, bot: .14, kF: .84, kR: .9, face: 'round' },
  super: { deck: [[0, .68], [.012, .8], [.3, .83], [.5, .79], [.76, .69], [.93, .55], [1, .41]], gh: [.24, .44, .56, .77], bp: .44, bot: .12, kF: .68, kR: .84, face: 'slim' },
  boxy: { deck: [[0, .63], [.012, .71], [.25, .73], [.68, .72], [.9, .69], [.985, .66], [1, .61]], gh: [.09, .2, .55, .69], bp: .39, bot: .15, kF: .9, kR: .9, face: 'round' },
  kei: { deck: [[0, .57], [.012, .62], [.74, .62], [.86, .595], [.97, .55], [1, .48]], gh: [.012, .045, .64, .79], bp: .37, bot: .12, kF: .82, kR: .88, face: 'round' },
  suv: { deck: [[0, .6], [.012, .655], [.7, .655], [.86, .62], [.97, .575], [1, .5]], gh: [.02, .075, .6, .74], bp: .47, bp2: .25, bot: .15, kF: .82, kR: .88, face: 'truck' },
  pickup: { deck: [[0, .56], [.008, .6], [.45, .6], [.76, .6], [.84, .585], [.96, .555], [1, .49]], gh: [.4, .43, .68, .78], bp: .53, bed: [.022, .385], bot: .16, kF: .86, kR: .94, face: 'truck' },
  trophy: { deck: [[0, .57], [.01, .62], [.45, .63], [.76, .63], [.86, .6], [.96, .55], [1, .48]], gh: [.4, .43, .67, .78], bp: .53, bed: [.022, .385], bot: .25, kF: .8, kR: .92, face: 'truck' },
  buggy: { deck: [[0, .56], [.03, .63], [.42, .66], [.68, .64], [.9, .55], [1, .43]], gh: [.29, .37, .55, .7], bp: .41, bot: .21, kF: .66, kR: .8, face: 'round' },
  van: { deck: [[0, .49], [.008, .52], [.8, .52], [.88, .5], [.97, .43], [1, .36]], gh: [.006, .014, .77, .9], bp: .62, panel: true, bot: .1, kF: .82, kR: .94, face: 'truck' },
};

// ---------- skins: indexed points with one smooth set of normals, shared out to the pieces that use them ----------
class Skin {
  constructor() { this.p = []; this.f = []; }
  v(x, y, z) { this.p.push(x, y, z); return this.p.length / 3 - 1; }
  tri(a, b, c, m, ua, ub, uc) { this.f.push([a, b, c, m, ua, ub, uc]); }
  quad(a, b, c, d, m, uv) { this.tri(a, b, c, m, uv && uv[0], uv && uv[1], uv && uv[2]); this.tri(a, c, d, m, uv && uv[0], uv && uv[2], uv && uv[3]); }
  // the faces of each piece as its own geometry; points in the same place share a normal unless the crease is sharp
  build() {
    const P = this.p, n = P.length / 3, F = this.f, fn = new Float32Array(F.length * 3), rep = new Int32Array(n), seen = new Map();
    for (let i = 0; i < n; i++) { const k = Math.round(P[i * 3] * 2000) + ',' + Math.round(P[i * 3 + 1] * 2000) + ',' + Math.round(P[i * 3 + 2] * 2000); const s = seen.get(k); if (s === undefined) { seen.set(k, i); rep[i] = i; } else rep[i] = s; }
    const at = Array.from({ length: n }, () => null);
    F.forEach(([a, b, c], k) => {
      const ax = P[b * 3] - P[a * 3], ay = P[b * 3 + 1] - P[a * 3 + 1], az = P[b * 3 + 2] - P[a * 3 + 2], bx = P[c * 3] - P[a * 3], by = P[c * 3 + 1] - P[a * 3 + 1], bz = P[c * 3 + 2] - P[a * 3 + 2];
      fn[k * 3] = ay * bz - az * by; fn[k * 3 + 1] = az * bx - ax * bz; fn[k * 3 + 2] = ax * by - ay * bx;
      for (const v of [a, b, c]) { const r = rep[v]; (at[r] || (at[r] = [])).push(k); }
    });
    const out = {};
    F.forEach(([a, b, c, m, ua, ub, uc], k) => {
      const l0 = Math.hypot(fn[k * 3], fn[k * 3 + 1], fn[k * 3 + 2]); if (l0 < 1e-9) return;
      const o = out[m] || (out[m] = { p: [], n: [], u: [] });
      [[a, ua], [b, ub], [c, uc]].forEach(([v, u]) => {
        let x = 0, y = 0, z = 0;
        for (const h of at[rep[v]]) { const l = Math.hypot(fn[h * 3], fn[h * 3 + 1], fn[h * 3 + 2]) || 1, d = (fn[h * 3] * fn[k * 3] + fn[h * 3 + 1] * fn[k * 3 + 1] + fn[h * 3 + 2] * fn[k * 3 + 2]) / l / l0; if (d > 0.6) { x += fn[h * 3]; y += fn[h * 3 + 1]; z += fn[h * 3 + 2]; } }
        const l = Math.hypot(x, y, z) || 1; o.p.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); o.n.push(x / l, y / l, z / l); o.u.push(u ? u[0] : 0, u ? u[1] : 0);
      });
    });
    const geos = {};
    for (const [m, o] of Object.entries(out)) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(o.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(o.u, 2)); geos[m] = g; }
    return geos;
  }
}

// ---------- small fittings, merged into one mesh per material ----------
const _up = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3(), _q = new THREE.Quaternion();
class Fit {
  constructor() { this.parts = {}; this.count = 0; }
  put(mat, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z);
    const h = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(h.attributes)) if (!['position', 'normal', 'uv'].includes(k)) h.deleteAttribute(k);
    (this.parts[mat] = this.parts[mat] || []).push(h); this.count++;
  }
  box(mat, w, h, d, x, y, z, rx, ry, rz) { this.put(mat, new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz); }
  cyl(mat, r, h, x, y, z, rx, ry, rz, seg = 10, r2 = r) { this.put(mat, new THREE.CylinderGeometry(r2, r, h, seg), x, y, z, rx, ry, rz); }
  ball(mat, r, x, y, z, sx = 1, sy = 1, sz = 1, a = 14, b = 10) { const g = new THREE.SphereGeometry(r, a, b); g.scale(sx, sy, sz); this.put(mat, g, x, y, z); }
  tube(mat, a, b, r = 0.018, seg = 7) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (len < 1e-4) return;
    const g = new THREE.CylinderGeometry(r, r, len, seg); _q.setFromUnitVectors(_up, _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize()); g.applyQuaternion(_q);
    this.put(mat, g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  }
  // a flat outline in the y-z plane given a thickness across the car
  plate(mat, pts, t, x) {
    const s = new THREE.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }); g.translate(0, 0, -t / 2); g.rotateY(-Math.PI / 2); this.put(mat, g, x, 0, 0);
  }
  build(model, mats) { for (const [k, list] of Object.entries(this.parts)) { const m = new THREE.Mesh(mergeGeometries(list), mats[k]); m.castShadow = !/glow|tail|head|drl|glass/.test(k); m.name = 'fit-' + k; if (/^(seat|suit|belt|glove|helmet|visor|cage|screen|carbon|disc|caliper)$/.test(k)) m.userData.rallyPart = true; model.add(m); } }
}

// ---------- the livery ----------
const FONT = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';
export function livery(def, doors, clear = 1) { // clear: how far forward the door number may reach before the front arch
  const S = 2048, cv = makeCanvas(S, S), c = cv.getContext('2d'), [c1, c2, c3] = def.colors;
  c.fillStyle = c1; c.fillRect(0, 0, S, S);
  const lum = (h) => { const k = new THREE.Color(h); return k.r * 0.3 + k.g * 0.6 + k.b * 0.1; };
  const ink = lum(c1) > 0.25 ? '#15161a' : '#f4f4f2';
  const side = (y0, h, mir) => {
    c.save(); c.beginPath(); c.rect(0, y0, S, h); c.clip();
    const X = u => (mir ? 1 - u : u) * S, Y = v => y0 + (1 - v) * h;
    const path = (p, fill) => { c.beginPath(); c.moveTo(X(p[0][0]), Y(p[0][1])); for (let i = 1; i < p.length; i++) { const q = p[i]; if (q.length === 2) c.lineTo(X(q[0]), Y(q[1])); else c.bezierCurveTo(X(q[0]), Y(q[1]), X(q[2]), Y(q[3]), X(q[4]), Y(q[5])); } c.closePath(); c.fillStyle = fill; c.fill(); };
    switch (def.pattern) {
      case 'swoosh':
        path([[0, 0], [0, .5], [.25, .52, .42, .1, .7, .16], [.85, .19, .95, .4, 1, .62], [1, 0]], c2);
        path([[0, .5], [.25, .52, .42, .1, .7, .16], [.85, .19, .95, .4, 1, .62], [1, .7], [.95, .47, .85, .26, .7, .23], [.42, .17, .27, .6, 0, .58]], c3);
        path([[0, .66], [.2, .68, .36, .38, .52, .32], [.36, .43, .22, .75, 0, .73]], c2); break;
      case 'stripes':
        path([[0, .34], [1, .34], [1, .5], [0, .5]], c2); path([[0, .54], [1, .54], [1, .6], [0, .6]], c3); path([[0, .26], [1, .26], [1, .3], [0, .3]], c3); break;
      case 'split':
        path([[0, 0], [0, 1], [.3, 1], [.52, 0]], c2); path([[.3, 1], [.34, 1], [.56, 0], [.52, 0]], c3); path([[.38, 1], [.395, 1], [.615, 0], [.6, 0]], c2); break;
      case 'chevron':
        for (let k = 0; k < 4; k++) { const o = .02 + k * .115; path([[o, 0], [o + .16, .5], [o, 1], [o + .07, 1], [o + .23, .5], [o + .07, 0]], k % 2 ? c3 : c2); }
        path([[.72, 0], [.86, .3], [1, .34], [1, 0]], c2); break;
      default:
        path([[0, .42], [1, .42], [1, .62], [0, .62]], c2); path([[0, .62], [1, .62], [1, .665], [0, .665]], c3); path([[0, .375], [1, .375], [1, .42], [0, .42]], c3);
    }
    // darker towards the sill
    const g = c.createLinearGradient(0, Y(0), 0, Y(.2)); g.addColorStop(0, 'rgba(0,0,0,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, Y(.2), S, Y(0) - Y(.2));
    // shut lines: a dark gap with a thin catch of light beside it
    const line = (pts) => { for (const [w, st, dx] of [[5, 'rgba(8,8,10,.8)', 0], [2, 'rgba(255,255,255,.22)', 4]]) { c.lineWidth = w; c.strokeStyle = st; c.beginPath(); pts.forEach(([u, v], i) => i ? c.lineTo(X(u) + dx, Y(v)) : c.moveTo(X(u) + dx, Y(v))); c.stroke(); } };
    if (doors) for (let k = 0; k < doors.length - 1; k++) {
      const a = doors[k] + .004, b = doors[k + 1] - .004; line([[a, 1], [a, .2], [a + .012, .13], [b - .012, .13], [b, .2], [b, 1]]);
      const x0 = X(a + .014), x1 = X(a + .05), hx = Math.min(x0, x1); c.fillStyle = 'rgba(12,12,14,.9)'; c.beginPath(); c.roundRect(hx, Y(.8), Math.abs(x1 - x0), 17, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(hx + 6, Y(.8) + 3, Math.abs(x1 - x0) - 12, 2);
    }
    const text = (t, u, v, px, fill, a = 'center', w = 800, it = 'italic ') => { c.fillStyle = fill; c.font = `${it}${w} ${px}px ${FONT}`; c.textAlign = a; c.textBaseline = 'middle'; c.fillText(t, X(u), Y(v)); };
    // number plate on the door
    const du = Math.min(clear, doors ? (doors[0] + doors[doors.length - 1]) / 2 : .5), pw = 250, ph = 218, nx = X(du) - pw / 2, ny = Y(.5) - ph / 2;
    c.fillStyle = '#f7f7f4'; c.beginPath(); c.roundRect(nx, ny, pw, ph, 14); c.fill(); c.fillStyle = '#15161a'; c.beginPath(); c.roundRect(nx, ny, pw, 46, [14, 14, 0, 0]); c.fill();
    c.fillStyle = '#fff'; c.font = `800 32px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('APEX RALLY', nx + pw / 2, ny + 25);
    c.fillStyle = '#111'; c.font = `900 165px ${FONT}`; c.fillText(String(def.num), nx + pw / 2, ny + 137);
    // names on the wings and sills (all invented)
    text('TORVIK TYRES', .4, .085, 40, '#f4f4f2', 'center', 700, ''); text('HALDEN OIL', .605, .085, 40, '#f4f4f2', 'center', 700, '');
    text('LUMEN', .08, .84, 60, ink);
    // fuel flap
    if (!mir) { c.lineWidth = 3; c.strokeStyle = 'rgba(8,8,10,.6)'; c.beginPath(); c.arc(X(.17), Y(.78), 30, 0, 7); c.stroke(); }
    c.restore();
  };
  const h = S * .375; side(0, h, false); side(h, h, true);
  // from above: a wide band with pinstripes, the number on the roof, bonnet shut line
  const y0 = S * .75, hh = S * .25, ty = v => y0 + v * hh;
  if (def.pattern === 'split') { c.fillStyle = c2; c.beginPath(); c.moveTo(0, y0); c.lineTo(S * .34, y0); c.lineTo(S * .5, y0 + hh); c.lineTo(0, y0 + hh); c.fill(); c.fillStyle = c3; c.beginPath(); c.moveTo(S * .34, y0); c.lineTo(S * .36, y0); c.lineTo(S * .52, y0 + hh); c.lineTo(S * .5, y0 + hh); c.fill(); }
  else { c.fillStyle = c2; c.fillRect(0, ty(.35), S, hh * .3); c.fillStyle = c3; c.fillRect(0, ty(.31), S, hh * .022); c.fillRect(0, ty(.668), S, hh * .022); }
  c.save(); c.translate(S * .33, ty(.5)); c.rotate(-Math.PI / 2); c.fillStyle = '#f7f7f4'; c.beginPath(); c.roundRect(-92, -88, 184, 176, 12); c.fill(); c.fillStyle = '#111'; c.font = `900 170px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(def.num), 0, 10); c.restore();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

let MESH = null, TREAD = null;
function meshTex() {
  if (MESH) return MESH; const cv = makeCanvas(128, 128), c = cv.getContext('2d'); c.fillStyle = '#2b2d31'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#030304';
  for (let r = 0; r < 8; r++) for (let k = -1; k < 8; k++) { const x = k * 16 + (r % 2) * 8 + 8, y = r * 16 + 8; c.beginPath(); for (let a = 0; a < 6; a++) { const q = a * Math.PI / 3 + Math.PI / 6; a ? c.lineTo(x + Math.cos(q) * 7.4, y + Math.sin(q) * 7.4) : c.moveTo(x + Math.cos(q) * 7.4, y + Math.sin(q) * 7.4); } c.fill(); }
  MESH = new THREE.CanvasTexture(cv); MESH.colorSpace = THREE.SRGBColorSpace; MESH.wrapS = MESH.wrapT = THREE.RepeatWrapping; MESH.anisotropy = 4; return MESH;
}
function wallTex() { // tyre sidewall and tread, wrapped round: u along the tread, v across from one wall to the other
  if (TREAD) return TREAD; const cv = makeCanvas(1024, 128), c = cv.getContext('2d'); c.fillStyle = '#1a1a1b'; c.fillRect(0, 0, 1024, 128); c.fillStyle = '#6d6d6a'; c.font = `700 15px ${FONT}`; c.textBaseline = 'middle';
  for (let k = 0; k < 2; k++) { c.fillText('T O R V I K', 60 + k * 512, 15); c.fillText('G R A V E L', 316 + k * 512, 15); c.save(); c.scale(1, -1); c.fillText('T O R V I K', 60 + k * 512, -113); c.fillText('G R A V E L', 316 + k * 512, -113); c.restore(); }
  TREAD = new THREE.CanvasTexture(cv); TREAD.colorSpace = THREE.SRGBColorSpace; TREAD.wrapS = THREE.RepeatWrapping; TREAD.anisotropy = 4; return TREAD;
}
function plateTex(text) {
  const cv = makeCanvas(256, 60), c = cv.getContext('2d'); c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, 256, 60); c.fillStyle = '#1b1b1b'; c.font = `800 44px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 128, 33);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function bannerTex(def) {
  const cv = makeCanvas(1024, 96), c = cv.getContext('2d'); c.fillStyle = def.colors[1]; c.fillRect(0, 0, 1024, 96); const k = new THREE.Color(def.colors[1]); c.fillStyle = k.r * .3 + k.g * .6 + k.b * .1 > .3 ? '#111' : '#fff'; c.font = `italic 900 78px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(def.name.toUpperCase(), 512, 52);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// ---------- wheels ----------
function rallyWheel(st, side, M, variant) {
  const { r, tw } = st, spin = new THREE.Group(), pivot = new THREE.Group(), R = r * 0.67, w = tw / 2, K = new Fit(), P = new Fit();
  const prof = [[R, -w * .86], [R + .012, -w * .97], [r * .8, -w * 1.03], [r * .91, -w * 1.0], [r * .965, -w * .9], [r * .985, -w * .6], [r * .985, w * .6], [r * .965, w * .9], [r * .91, w * 1.0], [r * .8, w * 1.03], [R + .012, w * .97], [R, w * .86]].map(([a, b]) => new THREE.Vector2(a, b));
  const tg = new THREE.LatheGeometry(prof, 40); tg.rotateZ(Math.PI / 2); K.put('tire', tg);
  // gravel tread: staggered blocks right round the tyre
  const nb = 26; for (let k = 0; k < nb; k++) for (let q = 0; q < 4; q++) { const a = (k + (q % 2) * .5) / nb * Math.PI * 2, g = new THREE.BoxGeometry(tw * .19, .016, r * .15); g.translate((q - 1.5) * tw * .235, r * .988, 0); g.rotateX(a); K.put('block', g); }
  // rim: barrel, outer lip, spokes, centre
  const o = side, bar = new THREE.CylinderGeometry(R * .985, R * .93, tw * .9, 32, 1, true); bar.rotateZ(Math.PI / 2 * -o); K.put('barrel', bar);
  const lip = new THREE.TorusGeometry(R * .985, .013, 7, 40); lip.rotateY(Math.PI / 2); K.put('rim', lip, o * w * .86);
  const ns = [8, 10, 5, 7][variant % 4], twin = ns === 5;
  for (let k = 0; k < ns; k++) for (const e of twin ? [-1, 1] : [0]) {
    // each spoke tapers outwards and dishes in towards the hub
    const s = new THREE.Shape(), wi = twin ? .017 : .027, wo = twin ? .013 : .019; s.moveTo(-wi, r * .1); s.lineTo(wi, r * .1); s.lineTo(wo, R * .99); s.lineTo(-wo, R * .99); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: .022, bevelEnabled: true, bevelSize: .005, bevelThickness: .006, bevelSegments: 1 }); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = clamp((y - r * .1) / (R - r * .1), 0, 1); p.setZ(i, p.getZ(i) + t * t * .035); if (twin) p.setX(i, p.getX(i) + e * (.012 + t * .045)); }
    g.computeVertexNormals(); g.rotateZ(k * Math.PI * 2 / ns); g.rotateY(o * Math.PI / 2); K.put('rim', g, o * w * .36);
  }
  K.cyl('rim', r * .19, .05, o * w * .52, 0, 0, 0, 0, Math.PI / 2, 20); K.cyl('dark', r * .1, .03, o * w * .74, 0, 0, 0, 0, Math.PI / 2, 14);
  for (let k = 0; k < 5; k++) { const a = k * Math.PI * .4; K.cyl('nut', .012, .03, o * w * .74, Math.sin(a) * r * .145, Math.cos(a) * r * .145, 0, 0, Math.PI / 2, 6); }
  K.build(spin, { tire: M.tire, block: M.block, barrel: M.barrel, rim: M.rim, dark: M.trim, nut: M.nut });
  // brakes behind the spokes
  P.cyl('disc', r * .54, .03, -o * w * .12, 0, 0, 0, 0, Math.PI / 2, 28); P.cyl('hub', r * .2, .07, -o * w * .1, 0, 0, 0, 0, Math.PI / 2, 14);
  { const g = new THREE.TorusGeometry(r * .46, .042, 6, 8, 1.1); g.scale(1, 1, 1.3); g.rotateZ(.35); g.rotateY(Math.PI / 2); P.put('caliper', g, -o * w * .1); }
  P.build(pivot, { disc: M.disc, hub: M.trim, caliper: M.caliper }); pivot.add(spin); return { pivot, spin };
}

// ---------- the car ----------
export function buildCoach(model, def, st, B, opts) {
  const { L, W, H, r, tw } = st, lift = 0.07, zF = L / 2, zR = -L / 2, zu = u => (u - .5) * L, track = W - tw * .95;
  const wheelZ = [zu(st.ru), zu(st.fu)], cy = r - lift + .035, Ra = r + .062, bot = B.bot * H, hw = W / 2 * .905, cF = Math.min(.5, L * .115), cR = Math.min(.36, L * .085), rs = .085 * Math.min(1.3, H / 1.4), tall = H > 1.7;
  const cn = (h) => new THREE.Color(h), phys = (o) => new THREE.MeshPhysicalMaterial({ roughness: .34, metalness: .05, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .95, ...o }), std = (o) => new THREE.MeshStandardMaterial(o);
  const doors = B.panel ? [B.bp, .85] : B.bp2 ? [B.bp2 + .02, B.bp, B.gh[3] - .015] : [B.bp, B.gh[3] - .01];
  const M = {
    paint: phys({ map: opts.ghost ? null : livery(def, doors, st.fu - Ra / L - .085), color: '#eeeeee' }), plain: phys({ color: cn(def.colors[0]).multiplyScalar(.93) }), accent: phys({ color: def.colors[1] }), accent2: phys({ color: def.colors[2] }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#0e151b', roughness: .04, metalness: .1, envMapIntensity: 1.25, clearcoat: 1, clearcoatRoughness: .02, transparent: true, opacity: .66 }),
    lens: new THREE.MeshPhysicalMaterial({ color: '#a9b7c2', roughness: .03, metalness: 0, envMapIntensity: 1.4, clearcoat: 1, transparent: true, opacity: .22, depthWrite: false }),
    trim: std({ color: '#141518', roughness: .5, metalness: .25 }), black: std({ color: '#050506', roughness: .95 }), well: std({ color: '#0a0a0b', roughness: 1, side: THREE.DoubleSide }), gloss: phys({ color: '#0b0c0e', roughness: .15 }),
    carbon: std({ color: '#1b1d20', roughness: .32, metalness: .45 }), chrome: std({ color: '#d7dade', roughness: .16, metalness: 1 }), mesh: std({ map: meshTex(), roughness: .65, metalness: .3 }),
    head: std({ color: '#ffffff', emissive: '#fff4dc', emissiveIntensity: .8, roughness: .1 }), tail: std({ color: '#3a0505', emissive: '#ff1a10', emissiveIntensity: .6, roughness: .2 }), amber: std({ color: '#d9760a', emissive: '#6a3000', emissiveIntensity: .5, roughness: .25 }),
    cage: std({ color: '#c3c7cc', roughness: .4, metalness: .6 }), seat: std({ color: '#1b1c20', roughness: .9 }), suit: std({ color: cn(def.colors[1]).lerp(cn('#3a3d45'), .35), roughness: .85 }), belt: std({ color: def.colors[2], roughness: .8 }), glove: std({ color: '#202126', roughness: .9 }), helmet: phys({ color: '#f1f1ee' }), visor: phys({ color: '#0a0d12', roughness: .06 }),
    tire: std({ map: wallTex(), roughness: .93 }), block: std({ color: '#161617', roughness: .97 }), barrel: std({ color: '#24252a', roughness: .5, metalness: .7, side: THREE.DoubleSide }), rim: std({ color: def.rim, roughness: .28, metalness: .7 }), nut: std({ color: def.colors[1], roughness: .35, metalness: .5 }), disc: std({ color: '#75777c', roughness: .3, metalness: .95 }), caliper: std({ color: '#d61d1d', roughness: .35, metalness: .2 }),
    inner: std({ color: '#16171a', roughness: .7, metalness: .1 }), liner: std({ color: '#1c1d21', roughness: .95 }), plate: std({ map: plateTex('APX ' + def.num), roughness: .5 }), banner: std({ map: bannerTex(def), roughness: .5 }),
  };
  // ---- the shape of the lower body, as functions
  const D = B.deck, topAt = (z) => { const u = clamp(z / L + .5, 0, 1); let k = 0; while (k < D.length - 2 && u > D[k + 1][0]) k++; const t = (u - D[k][0]) / (D[k + 1][0] - D[k][0]); // smooth curve through the points
    const s = (i) => { const a = D[Math.max(0, i - 1)], b = D[Math.min(D.length - 1, i + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); }, h = D[k + 1][0] - D[k][0], lim = 3 * (D[k + 1][1] - D[k][1]) / h, m = (i) => lim === 0 ? 0 : clamp(s(i) / lim, 0, 1) * lim, t2 = t * t, t3 = t2 * t;
    return ((2 * t3 - 3 * t2 + 1) * D[k][1] + (t3 - 2 * t2 + t) * h * m(k) + (-2 * t3 + 3 * t2) * D[k + 1][1] + (t3 - t2) * h * m(k + 1)) * H; };
  const planAt = (z) => { const a = clamp((z - (zF - cF)) / cF, 0, 1), b = clamp((zR + cR - z) / cR, 0, 1); return (1 - (1 - B.kF) * Math.pow(a, 2.3)) * (1 - (1 - B.kR) * Math.pow(b, 2.6)); };
  const beltY = topAt(zu(.45)), midY = lerp(bot, beltY, .42), flareA = W / 2 + .028 - hw;
  const flare = (z, y) => { let f = 0; for (const wz of wheelZ) { const q = Math.hypot(z - wz, Math.max(0, y - cy) * 1.04) / Ra; f = Math.max(f, 1 - smooth(1.06, 1.62, q)); } return f * flareA; };
  // half-width of the side at a height: a little tuck-under, tumblehome above, a waist crease
  const sideX = (z, y) => { const up = clamp((y - midY) / (beltY - midY), 0, 1.3), dn = clamp((midY - y) / (midY - bot), 0, 1.2); return hw * planAt(z) * (1 - .045 * up * up - .05 * dn * dn) + .012 * Math.exp(-Math.pow((y - lerp(bot, beltY, .74)) / .035, 2)) * planAt(z) + flare(z, y) * lerp(.55, 1, planAt(z)); };
  const edgeY = (z) => { let e = topAt(z); for (const wz of wheelZ) { const d = z - wz, R2 = Ra + .1; if (Math.abs(d) < R2) e = Math.max(e, cy + Math.sqrt(R2 * R2 - d * d)); } return e; };
  const botAt = (z) => bot + .05 * Math.pow(clamp((zR + .5 - z) / .5, 0, 1), 1.5) + .02 * Math.pow(clamp((z - zF + .35) / .35, 0, 1), 2);

  // ---- the skin: stations along the car, each a full section from one sill over the top to the other
  const zs = new Set(), add = (z) => zs.add(+clamp(z, zR, zF).toFixed(4)), arch = [];
  for (let k = 0; k <= 8; k++) { add(zR + cR * (1 - Math.cos(k / 8 * Math.PI / 2))); add(zF - cF * (1 - Math.cos(k / 8 * Math.PI / 2))); }
  for (const wz of wheelZ) { const N = 20; for (let k = 0; k <= N; k++) add(wz - Ra * Math.cos(k / N * Math.PI)); arch.push(+(wz - Ra).toFixed(4), +(wz + Ra).toFixed(4)); for (const e of [1.12, 1.28, 1.48, 1.7]) { add(wz - Ra * e); add(wz + Ra * e); } }
  for (let k = 1; k < 22; k++) add(lerp(wheelZ[0] + Ra * 1.7, wheelZ[1] - Ra * 1.7, k / 22));
  const bed = B.bed && B.bed.map(u => +zu(u).toFixed(4)); if (bed) bed.forEach(add);
  const Z = []; for (const z of [...zs].sort((a, b) => a - b)) { if (Z.length && z - Z[Z.length - 1].z < .006 && !arch.includes(z) && !(bed && bed.includes(z))) continue; const e = arch.indexOf(z); if (e >= 0) { Z.push({ z, in: e % 2 === 1 }); Z.push({ z, in: e % 2 === 0 }); } else { let inside = false; for (const wz of wheelZ) if (Math.abs(z - wz) < Ra) inside = true; if (bed && z === bed[0]) { Z.push({ z, in: inside, b: false }, { z, in: inside, b: true }); } else if (bed && z === bed[1]) { Z.push({ z, in: inside, b: true }, { z, in: inside, b: false }); } else Z.push({ z, in: inside, b: !!bed && z > bed[0] && z < bed[1] }); } }
  const NS = 11, NA = 4, ND = 7, half = NS + NA + ND, S = new Skin(), rows = [], dMax = Math.max(...D.map(d => d[1])) * H;
  const section = ({ z, in: inside, b: inBed }) => {
    let y0 = botAt(z); if (inside) for (const wz of wheelZ) { const d = z - wz; if (Math.abs(d) <= Ra + 1e-3) y0 = Math.max(y0, cy + Math.sqrt(Math.max(0, Ra * Ra - d * d))); }
    const e = edgeY(z), d = topAt(z), ys = Math.max(y0 + .012, e - rs), pts = [];
    for (let i = 0; i < NS; i++) { const y = lerp(y0, ys, i / (NS - 1)); pts.push([sideX(z, y), y]); }
    const xs = pts[NS - 1][0]; for (let i = 1; i <= NA; i++) { const a = i / NA * Math.PI / 2; pts.push([xs - rs * 1.25 * (1 - Math.cos(a)), ys + (e - ys) * Math.sin(a)]); }
    const xe = pts[pts.length - 1][0];
    for (let i = 1; i <= ND; i++) { const t = i / ND, x = xe * (1 - t), q = x / xe; let y = d + (e - d) * Math.pow(q, 3) + .028 * (1 - q * q) * Math.min(1, planAt(z)); if (inBed) { const fl = .5 * H * .62; y = q > .84 ? e : Math.min(y, Math.max(fl, r * 1.55)); } pts.push([inBed && i === 1 ? xe * .86 : inBed && i === 2 ? xe * .855 : x, inBed && i === 1 ? e : y]); }
    return pts;
  };
  const uvS = (x, y, z, top) => { const u = z / L + .5, v = clamp((y - bot) / (dMax - bot), 0, 1); return top ? [u, .25 * clamp(.5 - x / W, .01, .99)] : x < 0 ? [u, .625 + .372 * v + .002] : [1 - u, .25 + .372 * v + .002]; };
  for (const s of Z) { const h = section(s), row = []; for (let i = 0; i < h.length; i++) row.push(S.v(h[i][0], h[i][1], s.z)); for (let i = h.length - 2; i >= 0; i--) row.push(S.v(-h[i][0], h[i][1], s.z)); rows.push(row); }
  const gz = B.gh.map(zu), inHouse = (x, z) => z > gz[0] + .1 && z < gz[3] - .12 && Math.abs(x) < hw * .84, nP = rows[0].length;
  for (let k = 0; k < rows.length - 1; k++) for (let i = 0; i < nP - 1; i++) {
    const a = rows[k][i], b = rows[k + 1][i], c = rows[k + 1][i + 1], d = rows[k][i + 1], P = S.p, j = Math.min(i, nP - 2 - i), top = j >= NS + 1, mx = (P[a * 3] + P[c * 3]) / 2, mz = (P[a * 3 + 2] + P[c * 3 + 2]) / 2;
    if (top && inHouse(mx, mz)) continue;
    const U = (q) => uvS(P[q * 3], P[q * 3 + 1], P[q * 3 + 2], top); const isBed = Z[k].b && Z[k + 1].b && j >= NS + NA + 1;
    S.quad(a, d, c, b, isBed ? 'trim' : 'paint', [U(a), U(d), U(c), U(b)]);
  }
  // nose and tail: rows across from side to side, bowed gently outwards
  const bowF = .055, bowR = .03, cap = (row, z, dir, bow) => {
    const NC = 14, prev = []; const h = Math.floor(nP / 2); let last = null;
    for (let i = 0; i <= h; i++) { const a = row[i], b = row[nP - 1 - i], x = S.p[a * 3], y = S.p[a * 3 + 1], line = [a]; for (let q = 1; q < NC; q++) { const t = q / NC, xx = x * (1 - 2 * t); line.push(S.v(xx, y, z + dir * bow * (1 - Math.pow(1 - 2 * t, 2)) * Math.min(1, x / (hw * .5)))); } line.push(b);
      if (last) for (let q = 0; q < NC; q++) { const uv = (v) => [clamp(S.p[v * 3 + 2] / L + .5, .004, .996), .125]; const A = last[q], Bq = last[q + 1], C = line[q + 1], E = line[q]; if (dir > 0) S.quad(A, E, C, Bq, 'plain', [uv(A), uv(E), uv(C), uv(Bq)]); else S.quad(A, Bq, C, E, 'plain', [uv(A), uv(Bq), uv(C), uv(E)]); }
      last = line; }
  };
  cap(rows[rows.length - 1], zF, 1, bowF); cap(rows[0], zR, -1, bowR);
  // wheel wells: a dark liner from the edge of each arch inwards, and a thin black lip round it
  for (let k = 0; k < rows.length - 1; k++) if (Z[k].in && Z[k + 1].in) for (const s of [0, nP - 1]) {
    const a = rows[k][s], b = rows[k + 1][s], P = S.p, sg = s ? -1 : 1, q = (v, dx, dy, dz) => S.v(P[v * 3] + sg * dx, P[v * 3 + 1] + dy, P[v * 3 + 2] + dz);
    S.quad(q(a, 0, 0, 0), q(b, 0, 0, 0), q(b, -tw - .14, .01, 0), q(a, -tw - .14, .01, 0), 'well');
    const wz = wheelZ[Math.abs(Z[k].z - wheelZ[0]) < Ra + .01 ? 0 : 1], out = (v) => { const dz = P[v * 3 + 2] - wz, dy = P[v * 3 + 1] - cy, l = Math.hypot(dz, dy) || 1, z2 = P[v * 3 + 2] + dz / l * .03, y2 = P[v * 3 + 1] + Math.max(0, dy / l) * .03; return S.v(sg * (sideX(z2, y2) + .007), y2, z2); }, ia = q(a, .007, 0, 0), ib = q(b, .007, 0, 0), oa = out(a), ob = out(b);
    if (sg > 0) S.quad(ia, oa, ob, ib, 'trim'); else S.quad(ia, ib, ob, oa, 'trim');
  }

  // each well is closed off on its inner side
  wheelZ.forEach((wz) => { for (const sg of [1, -1]) { const x = sg * (track / 2 - tw / 2 - .1), c = S.v(x, cy - .1, wz); let last = null; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI, v = S.v(x, cy + Math.sin(a) * (Ra + .02), wz + Math.cos(a) * (Ra + .02)); if (last !== null) S.tri(c, last, v, 'well'); last = v; } } });

  // ---- glasshouse: rings from the waist to the roof, each going from the middle of the windscreen round to the back
  const wBase = hw * .93, wTop = wBase * (tall ? .87 : .8), roofY = H - .012, y0g = beltY - .035, bpz = zu(B.bp), bp2z = B.bp2 ? zu(B.bp2) : null;
  const lev = [0, .1, .3, .5, .7, .88, .95, 1], ring = (t) => {
    const bow = .02 * Math.sin(Math.PI * t), zf = lerp(gz[3], gz[2], t) + bow * 1.4, zb = lerp(gz[0], gz[1], t) - bow, w = lerp(wBase, wTop, Math.pow(t, 1.35)) - (t > .9 ? (t - .9) * .35 : 0), y = lerp(y0g, roofY, t) - (t === 1 ? 0 : 0), pA = .075, pC = B.bp2 || tall ? .1 : .17, o = [];
    const push = (x, z, m) => o.push([x, y, z, m]), fz = (x) => zf - .15 * Math.pow(x / w, 2);
    for (let k = 0; k <= 6; k++) push((w - pA) * k / 6, fz((w - pA) * k / 6), k < 6 ? 'glass' : 'pil');         // windscreen
    push(w - .018, fz(w) - .012, 'pil'); push(w, fz(w) - .055, 'pil'); const za = Math.max(fz(w) - .1, bpz + .06); push(w, za, 'side'); // corner pillar
    for (let k = 1; k <= 4; k++) push(w, lerp(za, bpz + .045, k / 4), k < 4 ? 'side' : 'post');
    push(w, bpz - .045, bp2z !== null ? 'side' : 'side2'); const zc = Math.min(zb + pC, bpz - .1);
    if (bp2z !== null) { for (let k = 1; k <= 3; k++) push(w, lerp(bpz - .045, bp2z + .04, k / 3), k < 3 ? 'side' : 'post'); push(w, bp2z - .04, 'side2'); for (let k = 1; k <= 3; k++) push(w, lerp(bp2z - .04, Math.min(zb + pC, bp2z - .06), k / 3), k < 3 ? 'side2' : 'pil'); }
    else for (let k = 1; k <= 4; k++) push(w, lerp(bpz - .045, zc, k / 4), k < 4 ? 'side2' : 'pil');
    push(w, zb + .05, 'pil'); push(w - .03, zb + .012, 'pil'); const wr = w - (tall ? .09 : .12); for (let k = 0; k <= 5; k++) push(wr * (1 - k / 5), zb - .03 * (1 - Math.pow((1 - k / 5), 2)), 'rear');
    return o;
  };
  const G = new Skin(), rg = lev.map(t => ring(t)), nR = rg[0].length, inset = .008;
  const gv = (sg) => rg.map(q => q.map(([x, y, z]) => G.v(sg * x, y, z)));
  for (const sg of [1, -1]) {
    const V = gv(sg);
    for (let l = 0; l < lev.length - 1; l++) for (let i = 0; i < nR - 1; i++) {
      const m0 = rg[l][i][3], band = lev[l] >= .1 - 1e-6 && lev[l + 1] <= .88 + 1e-6; let m = 'roofp';
      const solid = (B.panel && (m0 === 'side2')) || (tall && B.panel && m0 === 'rear' && false);
      if (m0 === 'post') m = 'gloss'; else if (m0 === 'pil') m = 'roofp'; else if (band && !solid) m = 'glass'; else if (!solid && lev[l + 1] <= .1 + 1e-6) m = 'gloss'; else if (!solid && lev[l] >= .88 - 1e-6 && lev[l + 1] <= .95 + 1e-6 && m0 !== 'glass') m = 'gloss';
      const a = V[l][i], b = V[l][i + 1], c = V[l + 1][i + 1], d = V[l + 1][i], P = G.p, U = (q) => uvS(sg * .4, dMax, P[q * 3 + 2], false), uv = m === 'roofp' ? [U(a), U(b), U(c), U(d)] : null;
      if (sg > 0) G.quad(a, b, c, d, m === 'roofp' ? 'plain' : m, uv); else G.quad(a, d, c, b, m === 'roofp' ? 'plain' : m, uv && [uv[0], uv[3], uv[2], uv[1]]);
    }
    // roof: the last ring drawn in to the middle, crowned
    const top = rg[lev.length - 1], cz = (gz[1] + gz[2]) / 2, rf = [V[lev.length - 1]]; for (const k of [.965, .8, .5, .22]) rf.push(top.map(([x, y, z]) => G.v(sg * x * k, y + .012 + .02 * (1 - k * k), cz + (z - cz) * (k > .9 ? k : lerp(k, 1, .0)))));
    const mid = G.v(0, roofY + .034, cz);
    for (let l = 0; l < rf.length; l++) for (let i = 0; i < nR - 1; i++) { const a = rf[l][i], b = rf[l][i + 1], P = G.p, U = (q) => uvS(P[q * 3], 0, P[q * 3 + 2], true); if (l === rf.length - 1) { if (sg > 0) G.tri(a, b, mid, 'paint', U(a), U(b), U(mid)); else G.tri(a, mid, b, 'paint', U(a), U(mid), U(b)); } else { const c = rf[l + 1][i + 1], d = rf[l + 1][i]; if (sg > 0) G.quad(a, b, c, d, 'paint', [U(a), U(b), U(c), U(d)]); else G.quad(a, d, c, b, 'paint', [U(a), U(d), U(c), U(b)]); } }
  }
  const meshOf = (geos) => { for (const [k, g] of Object.entries(geos)) { const m = new THREE.Mesh(g, M[k]); m.castShadow = k !== 'glass'; m.receiveShadow = k === 'paint' || k === 'plain'; if (k === 'glass') m.renderOrder = 2; m.name = 'shell-' + k; m.userData.shell = true; model.add(m); } };
  for (const f of G.f.slice()) if (f[3] !== 'glass') G.f.push([f[0], f[2], f[1], 'liner', null, null, null]); // the inside of the roof and pillars
  meshOf(S.build()); meshOf(G.build());

  // ---- things laid on the nose and tail: x-z outline of the body at a height, walked from the middle round the corner
  const K = new Fit(), X = new Skin();
  const outline = (dir, dist, y) => { // dist: metres along the surface from the centre line
    const z0 = dir > 0 ? zF : zR, bow = dir > 0 ? bowF : bowR, cw = sideX(z0, Math.min(y, edgeY(z0) - rs * .5)); if (dist <= cw) return [dist, z0 + dir * bow * (1 - Math.pow(dist / cw, 2))];
    let x = cw, z = z0, left = dist - cw; for (let k = 0; k < 60; k++) { const z2 = z - dir * .012, x2 = sideX(z2, y), l = Math.hypot(x2 - x, z2 - z); if (l >= left) return [lerp(x, x2, left / l), lerp(z, z2, left / l)]; left -= l; x = x2; z = z2; } return [x, z]; };
  const patch = (dir, sg, d0, d1, lo, hi, mat, off = .005, nu = 10, nv = 3, uvk = 0) => { // lo, hi: height as a function of 0..1 along it
    const g = []; for (let i = 0; i <= nu; i++) { const t = i / nu, d = lerp(d0, d1, t), col = []; for (let j = 0; j <= nv; j++) { const y = lerp(lo(t), hi(t), j / nv), a = outline(dir, Math.abs(d), y), b = outline(dir, Math.abs(d) + .01, y), sd = d < 0 ? -1 : 1; let nx = -(b[1] - a[1]) * dir, nz = (b[0] - a[0]) * dir; const l = Math.hypot(nx, nz) || 1; nx = nx / l; nz = nz / l; col.push(X.v(sg * sd * (a[0] + nx * off), y, a[1] + nz * off)); } g.push(col); }
    const flip = (dir > 0) === (sg > 0); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = g[i][j], b = g[i + 1][j], c = g[i + 1][j + 1], d = g[i][j + 1], U = uvk ? (v) => [X.p[v * 3] * uvk, X.p[v * 3 + 1] * uvk] : null, uv = U && [U(a), U(b), U(c), U(d)]; if (flip) X.quad(a, b, c, d, mat, uv); else X.quad(a, d, c, b, mat, uv && [uv[0], uv[3], uv[2], uv[1]]); } };
  const on = (dir, sg, d, y, off = 0) => { const a = outline(dir, d, y), b = outline(dir, d + .02, y), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) * dir / l, nz = (b[0] - a[0]) * dir / l; return { x: sg * (a[0] + nx * off), z: a[1] + nz * off, ry: Math.atan2(sg * nx, nz) }; };
  const lamp = (mat, dir, sg, d, y, rad, off, h = .02, seg = 20) => { const q = on(dir, sg, d, y, off), g = new THREE.CylinderGeometry(rad, rad, h, seg); g.rotateX(Math.PI / 2); g.rotateY(q.ry); K.put(mat, g, q.x, y, q.z); };
  const hoop = (mat, dir, sg, d, y, rad, t, off) => { const q = on(dir, sg, d, y, off), g = new THREE.TorusGeometry(rad, t, 7, 24); g.rotateY(q.ry); K.put(mat, g, q.x, y, q.z); };
  const nT = topAt(zF), nB = botAt(zF), nh = nT - nB, fy = (t) => nB + nh * t, cwF = sideX(zF, fy(.5)), C = (v) => () => v;
  const tT = topAt(zR), tB = botAt(zR), th = tT - tB, ry = (t) => tB + th * t, cwR = sideX(zR, ry(.6)), s2 = [1, -1];
  // front
  if (B.face === 'slim') for (const s of s2) {
    const a = cwF * .6, b = cwF + .3, lo = (t) => fy(lerp(.68, .8, t)), hi = (t) => fy(.93) + lerp(0, .075, t * t) * (nh / .5);
    patch(1, s, a, b, (t) => lo(t) - .012, (t) => hi(t) + .01, 'gloss', .005, 16, 3); patch(1, s, a + .02, b - .03, (t) => hi(t) - .026, (t) => hi(t) - .006, 'head', .011, 16, 1);
    for (const d of [.1, .22]) { hoop('chrome', 1, s, a + d, fy(.79), .042, .006, .012); lamp('head', 1, s, a + d, fy(.79), .034, .009); }
    patch(1, s, a + .01, b - .01, lo, hi, 'lens', .02, 16, 3); patch(1, s, b - .1, b - .035, (t) => lo(1) + .004, (t) => lo(1) + .02, 'amber', .012, 4, 1);
    // corner ducts with a bright blade
    patch(1, s, cwF * .74, cwF + .1, (t) => fy(.12), (t) => fy(lerp(.5, .56, t)), 'mesh', .006, 8, 2, 9); patch(1, s, cwF * .74, cwF * .74 + .02, C(fy(.12)), C(fy(.52)), 'accent', .02, 1, 1); patch(1, s, cwF * .72, cwF + .11, C(fy(.09)), C(fy(.12)), 'trim', .018, 8, 1);
  }
  if (B.face === 'round') for (const s of s2) {
    const y = fy(.74), rr = Math.min(.088, nh * .2), wide = cwF > .62; patch(1, s, 0, cwF * .97, C(y - rr * 1.22), C(y + rr * 1.22), 'black', .005, 12, 2);
    patch(1, s, 0, cwF * .97, C(y + rr * 1.22), C(y + rr * 1.22 + .014), 'chrome', .012, 12, 1); patch(1, s, 0, cwF * .97, C(y - rr * 1.22 - .014), C(y - rr * 1.22), 'chrome', .012, 12, 1);
    for (const d of wide ? [cwF * .82, cwF * .82 - rr * 2.15] : [cwF * .76]) { lamp('chrome', 1, s, d, y, rr * .98, .01, .03); lamp('head', 1, s, d, y, rr * .78, .02, .03); hoop('trim', 1, s, d, y, rr, .009, .026); }
    for (let k = 0; k < 5; k++) patch(1, s, 0, cwF * .82 - rr * (wide ? 3.3 : 1.2), C(y - rr + k * rr * .5), C(y - rr + k * rr * .5 + .006), 'trim', .014, 5, 1);
    patch(1, s, cwF * .9, cwF + .04, C(fy(.4)), C(fy(.48)), 'amber', .01, 5, 1); patch(1, s, 0, cwF * .62, C(fy(.08)), C(fy(.34)), 'mesh', .006, 8, 2, 9);
  }
  if (B.face === 'truck') for (const s of s2) {
    const a = cwF * .62, b = cwF + .14, y1 = fy(.93), y2 = fy(.62); patch(1, s, a, b, C(y2), C(y1), 'gloss', .006, 10, 2); for (const d of [.075, .2]) { lamp('chrome', 1, s, a + d, (y1 + y2) / 2, Math.min(.07, (y1 - y2) * .42), .012, .02); lamp('head', 1, s, a + d, (y1 + y2) / 2, Math.min(.055, (y1 - y2) * .34), .02, .02); }
    patch(1, s, a + .01, b - .02, C(y1 - .02), C(y1 - .006), 'head', .012, 10, 1); patch(1, s, b - .07, b - .01, C(y2 + .01), C(y1 - .03), 'amber', .012, 3, 1); patch(1, s, a, b, C(y2), C(y1), 'lens', .034, 10, 2);
    patch(1, s, 0, a - .03, C(fy(.5)), C(y1), 'mesh', .006, 8, 2, 7); for (const v of [.6, .72, .84]) patch(1, s, 0, a - .03, C(fy(v)), C(fy(v) + .022), 'trim', .02, 8, 1);
    patch(1, s, 0, cwF + .2, C(fy(-.02)), C(fy(.36)), 'trim', .035, 14, 2); lamp('chrome', 1, s, cwF * .72, fy(.18), .06, .045, .02); lamp('head', 1, s, cwF * .72, fy(.18), .046, .052, .02);
  }
  if (B.face === 'slim') { for (const s of s2) { patch(1, s, 0, cwF * .57, (t) => fy(.7), (t) => fy(.9) - t * .012, 'mesh', .006, 8, 2, 9); patch(1, s, 0, cwF * .58, C(fy(.68)), C(fy(.7)), 'chrome', .014, 8, 1); patch(1, s, 0, cwF * .68, (t) => fy(.08), (t) => fy(lerp(.5, .42, t)), 'mesh', .006, 8, 2, 9); patch(1, s, 0, cwF * .68, C(fy(.27)), C(fy(.3)), 'trim', .02, 8, 1); } lamp('chrome', 1, 1, 0, fy(.81), .036, .016, .012, 6); }
  // splitter, front plate, tow strap
  for (const s of s2) { const y = nB - .008; for (let k = 0; k < 14; k++) { const a = outline(1, lerp(0, cwF + .28, k / 14), nB + .02), b = outline(1, lerp(0, cwF + .28, (k + 1) / 14), nB + .02), e = .05, f = (p, o) => { const l = Math.hypot(p[0], .9) || 1; return [s * (p[0] + p[0] / l * o), p[1] + .9 / l * o]; }, A = f(a, e), Bb = f(b, e), Ai = f(a, -.12), Bi = f(b, -.12), v = (q, yy) => X.v(q[0], yy, q[1]); if (s > 0) { X.quad(v(Ai, y + .014), v(A, y + .014), v(Bb, y + .014), v(Bi, y + .014), 'carbon'); X.quad(v(A, y), v(Bb, y), v(Bb, y + .014), v(A, y + .014), 'carbon'); } else { X.quad(v(Ai, y + .014), v(Bi, y + .014), v(Bb, y + .014), v(A, y + .014), 'carbon'); X.quad(v(A, y), v(A, y + .014), v(Bb, y + .014), v(Bb, y), 'carbon'); } } }
  { const q = new THREE.PlaneGeometry(.44, .1); K.put('plate', q, 0, fy(B.face === 'round' ? .45 : B.face === 'truck' ? .16 : .6), zF + bowF + (B.face === 'truck' ? .045 : .016)); }
  K.box('accent', .035, .1, .012, cwF * .45, fy(.12), zF + bowF + .02, .2);
  // tail: lamps wrapping the corners, black panel, plate, bumper insert, diffuser, exhaust
  for (const s of s2) {
    if (tall) { const y1 = ry(.95), y2 = ry(.45); patch(-1, s, cwR - .1, cwR + .07, C(y2), C(y1), 'gloss', .006, 8, 3); patch(-1, s, cwR - .085, cwR + .055, C(y2 + .1), C(y1 - .02), 'tail', .012, 8, 2); patch(-1, s, cwR - .085, cwR + .055, C(y2 + .015), C(y2 + .085), 'amber', .012, 8, 1); }
    else if (B.face === 'round') { patch(-1, s, cwR * .5, cwR * .97, C(ry(.62)), C(ry(.86)), 'black', .006, 8, 2); for (const d of [.62, .85]) { lamp('tail', -1, s, cwR * d, ry(.74), th * .1, .012, .02); hoop('chrome', -1, s, cwR * d, ry(.74), th * .115, .006, .016); } }
    else { const lo = (t) => ry(lerp(.7, .66, t)), hi = (t) => ry(.92) + t * .012; patch(-1, s, cwR * .46, cwR + .2, lo, hi, 'gloss', .006, 14, 3); patch(-1, s, cwR * .49, cwR + .175, (t) => lo(t) + .02, (t) => lo(t) + .042, 'tail', .012, 14, 1); patch(-1, s, cwR * .49, cwR + .175, (t) => hi(t) - .042, (t) => hi(t) - .02, 'tail', .012, 14, 1); patch(-1, s, cwR + .15, cwR + .175, (t) => lo(1) + .02, (t) => hi(1) - .02, 'tail', .012, 2, 1); patch(-1, s, cwR * .5, cwR * .62, (t) => ry(.77), (t) => ry(.83), 'head2', .012, 3, 1); patch(-1, s, cwR * .47, cwR + .19, lo, hi, 'lens', .02, 14, 2); }
    patch(-1, s, 0, cwR + .12, C(ry(-.02)), C(ry(.24)), 'trim', .012, 12, 2); patch(-1, s, cwR * .7, cwR + .05, C(ry(.28)), C(ry(.4)), 'mesh', .006, 6, 2, 9); if (!B.bed) patch(-1, s, 0, cwR * .9, C(ry(.6)), C(ry(.6) + .005), 'black', .004, 8, 1);
    for (let k = 0; k < 3; k++) K.plate('carbon', [[zR + .3, tB + .01], [zR - .035, ry(.17)], [zR - .035, tB - .035], [zR + .3, tB - .03]], .008, s * cwR * (.14 + k * .21));
    K.cyl('chrome', .043, .16, s * cwR * .56, ry(.1), zR - .035, Math.PI / 2, 0, 0, 20); K.cyl('black', .036, .162, s * cwR * .56, ry(.1), zR - .036, Math.PI / 2, 0, 0, 16);
  }
  { const q = new THREE.PlaneGeometry(.44, .1); q.rotateY(Math.PI); K.put('plate', q, 0, ry(tall ? .3 : .46), zR - bowR - .014); }
  K.box('accent', .035, .1, .012, -cwR * .35, ry(.2), zR - bowR - .02, -.2);

  // ---- on the bonnet and roof: patches that follow the panel
  const deckY = (x, z) => { const e = edgeY(z), d = topAt(z), xe = sideX(z, e - rs) - rs * 1.25, q = clamp(Math.abs(x) / xe, 0, 1); return d + (e - d) * q * q * q + .028 * (1 - q * q) * Math.min(1, planAt(z)); };
  const lay = (mat, x0, x1, za, zb, off, nx = 4, nz = 4) => { const g = []; for (let i = 0; i <= nx; i++) { const col = []; for (let j = 0; j <= nz; j++) { const x = lerp(x0, x1, i / nx), z = lerp(za, zb, j / nz); col.push(X.v(x, deckY(x, z) + off, z)); } g.push(col); } for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) X.quad(g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j], mat); };
  const cowl = gz[3], bon = zF - cowl;
  if (!B.panel && bon > .6) {
    for (const s of s2) { const x0 = s > 0 ? .14 : -.4, x1 = x0 + .26; for (let k = 0; k < 4; k++) { const z = cowl + bon * .34 + k * .062; lay('black', x0, x1, z, z + .034, .003, 3, 1); K.box('carbon', .27, .006, .03, (x0 + x1) / 2, deckY((x0 + x1) / 2, z) + .014, z + .036, -.28); }
      K.cyl('chrome', .015, .012, s * hw * .62, deckY(hw * .62, zF - cF * .75) + .008, zF - cF * .75, 0, 0, 0, 12); K.cyl('accent', .03, .006, s * hw * .62, deckY(hw * .62, zF - cF * .75) + .004, zF - cF * .75, 0, 0, 0, 14); }
    // bonnet shut line, across at the windscreen and down each side
    lay('black', -hw * .8, hw * .8, cowl + .085, cowl + .092, .002, 10, 1); for (const s of s2) lay('black', s * hw * .8 - .003, s * hw * .8 + .003, cowl + .09, zF - .1, .002, 1, 14);
  }
  // wipers
  if (!tall || B.panel) for (const s of s2) { const x = s * .3 + .1, y = beltY + .055, z = cowl - .02; K.tube('trim', [x + .1, y - .03, z + .04], [x - .22, y + .035, z - .045], .006); K.box('black', .46, .012, .012, x - .17, y + .045, z - .05, .1, 0, -.07); }
  // sunstrip with the car's name across the top of the windscreen
  { const t0 = .74, t1 = .86, n = 10, g = []; for (let i = 0; i <= n; i++) { const col = []; for (const t of [t0, t1]) { const q = ring(t), w = q[8][0], x = lerp(w - .09, -(w - .09), i / n), zf = q[0][2] - .15 * Math.pow(x / w, 2); col.push(X.v(x, q[0][1] + .004, zf + .006)); } g.push(col); } for (let i = 0; i < n; i++) X.quad(g[i][0], g[i + 1][0], g[i + 1][1], g[i][1], 'banner', [[1 - i / n, 0], [1 - (i + 1) / n, 0], [1 - (i + 1) / n, 1], [1 - i / n, 1]].map(([u, v]) => [1 - u, v])); }
  // roof: scoop, aerials
  const rz0 = gz[1], rz1 = gz[2];
  if (st.scoop) { const z = lerp(rz0, rz1, .72), y = roofY + .03, sc = new THREE.Shape(); sc.moveTo(-.02, 0); sc.lineTo(.17, 0); sc.lineTo(.17, .062); sc.quadraticCurveTo(.05, .075, -.02, .05); sc.quadraticCurveTo(-.2, .03, -.34, -.002); sc.closePath(); const g = new THREE.ExtrudeGeometry(sc, { depth: .3, bevelEnabled: true, bevelSize: .008, bevelThickness: .012, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, -.15); g.rotateY(-Math.PI / 2); K.put('plain', g, 0, y - .008, z); K.box('black', .27, .044, .01, 0, y + .026, z + .176); K.box('plain', .012, .05, .02, 0, y + .026, z + .174); }
  K.cyl('trim', .004, .5, hw * .3, H + .24, rz0 + .28, -.25, 0, 0, 5); K.ball('trim', .02, hw * .3, H + .02, rz0 + .34); K.plate('trim', [[rz0 + .12, H + .015], [rz0 + .3, H + .015], [rz0 + .14, H + .075]], .02, 0);
  // door mirrors: a rounded shell on a foot
  for (const s of s2) { const z = gz[3] - .3, y = beltY + .08, x = wBase + .085, e = (v, q) => Math.sign(v) * Math.pow(Math.abs(v), q);
    const g = new THREE.SphereGeometry(1, 20, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, e(p.getX(i), .62) * .092, e(p.getY(i), .62) * .056, p.getZ(i) < -.1 ? -.008 : e(p.getZ(i), .85) * .062); g.computeVertexNormals(); K.put('plain', g, s * x, y, z);
    K.box('gloss', .16, .094, .006, s * x, y, z - .009); K.box('chrome', .148, .082, .004, s * x, y, z - .013); K.box('trim', .1, .022, .05, s * (wBase + .01), y - .045, z + .012, 0, 0, s * .35); }
  // side skirts, mudflaps
  for (const s of s2) { const z0 = wheelZ[0] + Ra + .05, z1 = wheelZ[1] - Ra - .05; for (let k = 0; k < 10; k++) { const za = lerp(z0, z1, k / 10), zb = lerp(z0, z1, (k + 1) / 10), xa = sideX(za, bot + .02), xb = sideX(zb, bot + .02), v = (x, y, z) => X.v(s * x, y, z); const Q = [[v(xa - .04, bot + .035, za), v(xa + .022, bot + .02, za), v(xb + .022, bot + .02, zb), v(xb - .04, bot + .035, zb)], [v(xa + .022, bot - .03, za), v(xb + .022, bot - .03, zb), v(xb + .022, bot + .02, zb), v(xa + .022, bot + .02, za)]]; if (s > 0) { X.quad(Q[0][0], Q[0][3], Q[0][2], Q[0][1], 'trim'); X.quad(Q[1][0], Q[1][3], Q[1][2], Q[1][1], 'trim'); } else { X.quad(...Q[0], 'trim'); X.quad(...Q[1], 'trim'); } }
    for (const wz of wheelZ) K.box('accent', tw * 1.02, .27, .012, s * track / 2, bot + .02, wz - Ra - .035, .06); }
  // tray under the car
  K.box('black', hw * 1.62, .03, L * .9, 0, bot + .02, 0); K.box('black', hw * 1.1, .3, .03, 0, cy + .1, wheelZ[1] + .02); K.box('black', hw * 1.1, .3, .03, 0, cy + .1, wheelZ[0] + .02);
  // ---- wings
  const foil = (mat, chord, th2, span, y, z, tilt) => { const s = new THREE.Shape(); s.moveTo(chord / 2, 0); s.quadraticCurveTo(chord * .35, th2, 0, th2 * .8); s.quadraticCurveTo(-chord * .3, th2 * .5, -chord / 2, .004); s.quadraticCurveTo(-chord * .2, -th2 * .25, chord * .3, -th2 * .4); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: span, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, -span / 2); g.rotateY(-Math.PI / 2); K.put(mat, g, 0, y, z, 0); if (tilt) { const h = K.parts[mat][K.parts[mat].length - 1]; h.translate(0, -y, -z); h.rotateX(tilt); h.translate(0, y, z); } };
  const wing = st.wing, bz = B.gh[1] < .2 ? gz[1] - .06 : zR + .2;
  if (wing === 'big') {
    const y = B.gh[1] < .2 ? H + .055 : H * .95, z = B.gh[1] < .2 ? Math.max(gz[1] - .13, zR + .1) : zR + .12, sp = W * .93, foot = B.gh[1] < .2 ? roofY : deckY(.3, z + .05);
    foil('carbon', .36, .035, sp, y, z, .12); foil('accent', .17, .022, sp, y + .105, z - .15, .42);
    for (const s of s2) { K.plate('carbon', [[z + .22, y - .045], [z + .16, y + .05], [z - .1, y + .17], [z - .27, y + .19], [z - .27, y + .02], [z - .1, y - .07]], .012, s * sp / 2); K.plate('trim', [[z + .16, y + .01], [z - .06, y + .01], [z + .02, foot - .02], [z + .2, foot - .02]], .016, s * .3); }
  } else if (wing === 'small') foil('plain', .3, .034, wTop * 1.9, roofY + .022, gz[1] - .1, .1);
  else if (wing === 'boot') { const y = tT + (H - tT) * .36, z = zR + .2; foil('plain', .27, .032, W * .82, y, z, .12); for (const s of s2) { K.plate('plain', [[z + .14, y - .03], [z + .1, y + .05], [z - .16, y + .06], [z - .16, y - .04]], .012, s * W * .41); K.plate('trim', [[z + .07, y], [z - .06, y], [z - .04, tT - .02], [z + .12, tT - .02]], .02, s * W * .27); } }
  else if (wing === 'lip') foil('carbon', .16, .024, W * .7, topAt(zR + .08) + .035, zR + .07, .25);

  // ---- cabin: tub, dash, cage, seats and the crew. The driver's head is where the driver's-eye camera sits.
  const zc = (wheelZ[0] + wheelZ[1]) / 2 + ((opts.fwdBias ?? .5) - .5) * (wheelZ[1] - wheelZ[0]), eyeY = H * .74, eyeZ = zc - .15, floor = bot + .05, ex = Math.min(.36, wTop - .2), top = roofY - .05;
  { const t = new THREE.BoxGeometry(hw * 1.7, beltY - floor - .02, gz[3] - gz[0] - .2); t.scale(1, 1, 1); const i = t.index.array; for (let k = 0; k < i.length; k += 3) { const a = i[k]; i[k] = i[k + 1]; i[k + 1] = a; } const n = t.attributes.normal; for (let k = 0; k < n.count; k++) n.setXYZ(k, -n.getX(k), -n.getY(k), -n.getZ(k)); const h = t.toNonIndexed(), pos = h.attributes.position, keep = { p: [], n: [], u: [] }; for (let k = 0; k < pos.count; k += 3) { if (h.attributes.normal.getY(k) < -.5) continue; for (let q = 0; q < 3; q++) { keep.p.push(pos.getX(k + q), pos.getY(k + q), pos.getZ(k + q)); keep.n.push(h.attributes.normal.getX(k + q), h.attributes.normal.getY(k + q), h.attributes.normal.getZ(k + q)); keep.u.push(0, 0); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(keep.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(keep.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(keep.u, 2)); K.put('seat', g, 0, (floor + beltY) / 2, (gz[0] + gz[3]) / 2); }
  const dz = Math.min(gz[3] - .3, eyeZ + .78), dy = Math.min(beltY - .02, eyeY - .24);
  K.box('inner', wBase * 1.86, .15, .3, 0, dy - .06, dz + .08); { const z1 = gz[3] - .06, z0 = dz + .02, y1 = beltY + .012, y0 = dy + .012; for (let k = 0; k < 4; k++) { const a = lerp(z0, z1, k / 4), b = lerp(z0, z1, (k + 1) / 4), f = (t) => lerp(y0, y1, smooth(0, 1, t)), w = (z) => wBase * .96 - (z > gz[3] - .2 ? .1 : 0), v = (x, y, z) => X.v(x, y, z); X.quad(v(-w(a), f(k / 4), a), v(-w(b), f((k + 1) / 4), b), v(w(b), f((k + 1) / 4), b), v(w(a), f(k / 4), a), 'liner'); } } K.box('gloss', .3, .1, .02, ex, dy + .078, dz - .02, -.25); K.box('inner', .2, .08, .05, ex, dy + .03, dz + .01); { const g = new THREE.PlaneGeometry(.26, .082); g.rotateY(Math.PI); K.put('dash', g, ex, dy + .08, dz - .042, -.25); } K.box('inner', .22, .13, .03, 0, dy + .02, dz - .08, -.2); K.box('screen', .17, .08, .01, 0, dy + .022, dz - .098, -.2); K.box('inner', .2, .4, .5, 0, floor + .18, dz - .25);
  K.tube('chrome', [.14, floor + .25, dz - .34], [.17, dy - .02, dz - .27], .013); K.ball('accent', .026, .17, dy - .02, dz - .27); K.tube('chrome', [.06, floor + .25, dz - .5], [.09, dy - .04, dz - .42], .016);
  if (!B.panel || true) { const cx = wBase - .1, tx = wTop - .09, zm = Math.max(eyeZ - .36, gz[1] + .08), zfz = gz[2] - .06; const T2 = (a, b, q = .021) => K.tube('cage', a, b, q);
    for (const s of s2) { T2([s * cx, floor, zm], [s * tx, top, zm]); T2([s * cx, beltY - .06, gz[3] - .3], [s * tx, top, zfz]); T2([s * tx, top, zm], [s * tx, top, zfz]); T2([s * cx, floor + .1, zm], [s * cx, beltY - .1, gz[3] - .34], .018); T2([s * cx, beltY - .12, zm], [s * cx, floor + .12, gz[3] - .4], .018); T2([s * tx * .95, top - .02, zm], [s * cx * .85, beltY - .1, Math.min(zm, Math.max(zm - .65, gz[0] + .16))], .018); }
    T2([-tx, top, zm], [tx, top, zm]); T2([-tx, top, zfz], [tx, top, zfz]); T2([-tx, top, zm], [cx, floor + .3, zm], .018); T2([tx, top, zm], [-cx, floor + .3, zm], .018); }
  const arms = [], turn = new THREE.Group(), hold = new THREE.Group(); hold.add(turn); model.add(hold);
  for (const [x, drive] of [[ex, true], [-ex, false]]) {
    const hy = eyeY, hz = eyeZ; // head
    const back = (w, h, d, y, z, rx) => K.box('seat', w, h, d, x, y, z, rx); back(.44, .1, .46, hy - .66, hz + .08); back(.4, .66, .09, hy - .3, hz - .2, .16); for (const b of s2) { K.box('seat', .06, .42, .17, x + b * .215, hy - .4, hz - .12, .16); K.box('seat', .05, .2, .2, x + b * .16, hy - .02, hz - .19, .1); }
    // helmet, visor, neck, torso, arms, thighs
    K.ball(drive ? 'helmet' : 'helmet', .132, x, hy, hz, 1, 1.06, 1.12, 20, 14); { const g = new THREE.SphereGeometry(.136, 18, 6, Math.PI * .1, Math.PI * .8, Math.PI * .37, Math.PI * .2); g.scale(1, 1.06, 1.12); K.put('visor', g, x, hy, hz); } { const g = new THREE.SphereGeometry(.1345, 20, 3, 0, Math.PI * 2, Math.PI * .16, Math.PI * .09); g.scale(1, 1.06, 1.12); K.put('accent', g, x, hy, hz); }
    K.cyl('suit', .06, .1, x, hy - .15, hz - .01, 0, 0, 0, 10); K.ball('suit', .2, x, hy - .38, hz - .04, .98, 1.12, .66, 16, 10); K.ball('suit', .19, x, hy - .55, hz + .02, .92, .6, .8, 14, 8);
    for (const b of s2) { K.box('belt', .045, .42, .012, x + b * .08, hy - .36, hz + .092, .04); const sh = [x + b * .2, hy - .24, hz - .03], el = drive ? [x + b * .27, hy - .43, hz + .2] : [x + b * .25, hy - .47, hz + .13], ha = [x + b * .09, hy - .42, hz + .31]; K.ball('suit', .07, ...sh); K.tube('suit', sh, el, .052, 10); K.ball('suit', .052, ...el); if (drive) arms.push({ b, el }); else { K.tube('suit', el, ha, .042, 10); K.ball('glove', .047, ...ha); } K.tube('suit', [x + b * .1, hy - .58, hz + .1], [x + b * .13, hy - .54, hz + .5], .075, 10); K.tube('suit', [x + b * .13, hy - .54, hz + .5], [x + b * .12, floor + .08, hz + .82], .055, 10); }
    if (drive) { const T = new Fit(); T.put('seat', new THREE.TorusGeometry(.165, .016, 8, 28)); T.box('carbon', .3, .035, .015, 0, 0, .005); T.box('carbon', .035, .16, .015, 0, -.08, .008); T.box('accent', .02, .034, .034, 0, .165, 0); for (const b of s2) T.ball('glove', .045, b * .158, .01, -.012); T.build(turn, M); hold.position.set(x, hy - .3, hz + .45); hold.rotation.x = -.3; K.tube('inner', [x, hy - .31, hz + .47], [x, dy - .08, dz], .025); }
    else { K.box('helmet', .3, .012, .22, x, hy - .41, hz + .33, .5); }
  }
  // the driver's forearms follow the wheel; the panel ahead of him shows speed, gear and revs
  const fore = arms.map((a) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.036, .048, 1, 10), M.suit); m.castShadow = true; m.userData.rallyPart = true; model.add(m); return { ...a, m }; }), h1 = new THREE.Vector3(), h2 = new THREE.Vector3();
  const steer = (ang) => { turn.rotation.z = -clamp(ang, -1.5, 1.5); hold.updateMatrix(); turn.updateMatrix(); for (const f of fore) { h1.set(f.b * .158, .01, -.012).applyMatrix4(turn.matrix).applyMatrix4(hold.matrix); h2.set(...f.el); f.m.position.addVectors(h1, h2).multiplyScalar(.5); h1.sub(h2); f.m.scale.set(1, h1.length(), 1); f.m.quaternion.setFromUnitVectors(_up, h1.normalize()); } }; steer(0);
  const dcv = makeCanvas(256, 80), dc = dcv.getContext('2d'), dtex = new THREE.CanvasTexture(dcv); dtex.colorSpace = THREE.SRGBColorSpace; let last = '';
  const dash = (spd, gear, rev) => { const k = spd + '|' + gear + '|' + Math.round(rev * 24); if (k === last) return; last = k; dc.fillStyle = '#04070a'; dc.fillRect(0, 0, 256, 80); for (let i = 0; i < 24; i++) { dc.fillStyle = i < rev * 24 ? (i > 20 ? '#ff3020' : i > 16 ? '#ffb020' : '#38d878') : '#15202a'; dc.fillRect(8 + i * 10, 6, 8, 13); } dc.fillStyle = '#e8f4ff'; dc.textBaseline = 'middle'; dc.font = `800 54px ${FONT}`; dc.textAlign = 'right'; dc.fillText(spd, 118, 52); dc.fillStyle = '#ffb020'; dc.font = `900 60px ${FONT}`; dc.textAlign = 'center'; dc.fillText(gear, 206, 52); dtex.needsUpdate = true; }; dash('0', 'N', 0);
  M.dash = new THREE.MeshBasicMaterial({ map: dtex, color: '#cccccc' });
  meshOf2(X.build());
  M.head2 = std({ color: '#e8eaec', roughness: .15, metalness: .2 }); M.screen = std({ color: '#0c1a26', emissive: '#2f86c8', emissiveIntensity: .55, roughness: .3 });
  function meshOf2(geos) { for (const [k, g] of Object.entries(geos)) { const m = new THREE.Mesh(g, null); m.name = 'lay-' + k; m.userData.k = k; m.castShadow = k === 'carbon'; if (k === 'lens') m.renderOrder = 3; model.add(m); } }
  for (const k of ['liner', 'seat', 'suit', 'belt', 'glove', 'helmet', 'visor', 'cage', 'screen', 'dash', 'gloss', 'black', 'well', 'disc', 'inner']) if (M[k]) M[k].userData.clean = true; // mud never gets in here
  model.children.forEach(m => { if (m.userData.k) m.material = M[m.userData.k]; });
  K.build(model, M);

  // ---- wheels
  const wheels = [], variant = [...def.name].reduce((a, c) => a + c.charCodeAt(0), 0);
  for (const [z, front] of [[wheelZ[1], true], [wheelZ[0], false]]) for (const side of [1, -1]) { const w = rallyWheel(st, side, M, variant); w.pivot.position.set(side * track / 2, r, z); model.add(w.pivot); wheels.push({ ...w, front, left: side > 0, baseY: r }); }

  // night light pod on the bonnet: four round lamps on a bar
  const pod = new THREE.Group(), Q = new Fit(); { const z = zF - .16, y = topAt(zF - .16) + .1; Q.box('carbon', W * .62, .03, .05, 0, y - .07, z); for (let k = 0; k < 4; k++) { const x = (k - 1.5) * W * .165; Q.cyl('carbon', .1, .09, x, y, z, Math.PI / 2, 0, 0, 22, .1); Q.cyl('chrome', .092, .02, x, y, z + .045, Math.PI / 2, 0, 0, 22); Q.cyl('head', .078, .012, x, y, z + .056, Math.PI / 2, 0, 0, 22); } Q.build(pod, M); } pod.visible = false; model.add(pod);
  return { steer, dash, moving: [hold, ...fore.map(f => f.m)], wheels, pod, headMat: M.head, tailMat: M.tail, count: K.count, rear: 40, frontY: fy(.8), frontZ: zF - .02, fz: wheelZ[1], rz: wheelZ[0], track };
}
