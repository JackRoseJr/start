// Apex Rally X: the twelve vehicles of Rally!! (a works rally car, five trucks and six everyday cars), built by Rally!!'s own
// model code, which follows below unchanged, and handed to the Apex engine in the shape it expects from a car.
// Splitline Rally's two (a rally hatch and a 1980s motorhome) are already here as Apex's Rally2 hatches and Motorhome class.
// Produced by Jack Orville Rose Jr
import * as THREE from 'three/webgpu';
const V3 = THREE.Vector3, Col = THREE.Color;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function hash2(ix, iz, seed) { let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; }
const box = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const cyl = (r1, r2, h, s, x = 0, y = 0, z = 0) => new THREE.CylinderGeometry(r1, r2, h, s).translate(x, y, z);
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: false }), w, h); return c; }
function mergeGeos(list) {
  let n = 0; const gs = list.map(g => { const h = g.index ? g.toNonIndexed() : g; n += h.attributes.position.count; return h; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Float32Array(n * 3).fill(1);
  let o = 0;
  for (const g of gs) {
    const c = g.attributes.position.count;
    P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) U.set(g.attributes.uv.array, o * 2);
    if (g.attributes.color) C.set(g.attributes.color.array, o * 3);
    o += c;
  }
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', new THREE.BufferAttribute(P, 3)); r.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  r.setAttribute('uv', new THREE.BufferAttribute(U, 2)); r.setAttribute('color', new THREE.BufferAttribute(C, 3));
  return r;
}
function canvasTex(w, h, draw, o = {}) {
  const t = new THREE.CanvasTexture(canvas(w, h, draw));
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = o.aniso || 4; return t;
}

// ------------------------------------------------------------------ Rally!!: vehicles.js
/* Every drivable vehicle: figures in, physics settings out.
   Lengths in metres, mass in kg, power in kW. "cg" is the height of the centre of mass above the ground.
   grip: how well its tyres suit [loose surfaces, tarmac, snow]. fd: share of drive sent to the front wheels. */
const VEHICLES = [
  { id: 'rally', name: 'Works rally car', kind: 'Rally', blurb: 'Four-wheel drive, 400 hp, built for this', mass: 1240, kw: 299, redline: 7600, idle: 1900, top: [15, 23.5, 32.5, 42, 52, 60], fd: 0.42, wb: 2.55, fs: 0.498, track: 0.80, r: 0.325, cg: 0.46, L: 4.15, W: 1.84, H: 1.45, grip: [1, 1, 1], brake: 12.5, cda: 0.62, df: 0.75, arm: 0.2, cyl: 4, turbo: 1, launch: 1 },

  { id: 'pickup', name: 'Full-size pickup', kind: 'Truck', blurb: 'V8 and four-wheel drive. Heavy, but it pulls', style: 'pickup', mass: 2250, kw: 295, redline: 6000, idle: 750, top: [14, 23, 33, 43, 53, 58], fd: 0.42, wb: 3.68, fs: 0.56, track: 0.86, r: 0.41, cg: 0.70, L: 5.85, W: 2.03, H: 1.94, grip: [0.93, 0.80, 0.86], brake: 9.8, cda: 0.95, arm: 0.30, cyl: 8 },
  { id: 'farm', name: 'Old farm truck', kind: 'Truck', blurb: 'Rear-drive and tired. Expect it to slide', style: 'oldpickup', mass: 1720, kw: 118, redline: 4600, idle: 650, top: [12, 21, 32, 44], fd: 0, wb: 2.92, fs: 0.56, track: 0.80, r: 0.37, cg: 0.66, L: 4.85, W: 1.98, H: 1.78, grip: [0.88, 0.72, 0.76], brake: 8, cda: 1.0, arm: 0.30, cyl: 6, soft: 0.8 },
  { id: 'crawler', name: 'Lifted 4x4', kind: 'Truck', blurb: 'Big mud tyres. Shrugs off ditches and banks', style: 'offroad', mass: 1980, kw: 212, redline: 6200, idle: 800, top: [12, 20, 29, 38, 47], fd: 0.5, wb: 2.46, fs: 0.51, track: 0.82, r: 0.44, cg: 0.80, L: 3.95, W: 1.92, H: 2.02, grip: [1.02, 0.70, 0.94], brake: 9, cda: 1.05, arm: 0.30, cyl: 6, rest: 0.42, offroad: 1.25 },
  { id: 'delivery', name: 'Delivery truck', kind: 'Truck', blurb: 'Rear-drive box truck. Your parcels may shift', style: 'box', mass: 3900, kw: 215, redline: 4400, idle: 650, top: [10, 17, 25, 33, 41], fd: 0, wb: 4.0, fs: 0.44, track: 0.88, r: 0.40, cg: 0.92, L: 6.7, W: 2.18, H: 2.95, grip: [0.86, 0.72, 0.76], brake: 8, cda: 2.4, arm: 0.34, cyl: 8 },
  { id: 'coal', name: 'Coal truck', kind: 'Truck', blurb: 'Eleven tonnes of diesel. Brake early', style: 'dump', mass: 11000, kw: 330, redline: 2500, idle: 600, top: [6, 9.5, 14, 19.5, 26, 34], fd: 0, wb: 4.9, fs: 0.38, track: 1.02, r: 0.52, cg: 1.15, L: 7.9, W: 2.5, H: 2.95, grip: [0.92, 0.72, 0.80], brake: 7.5, cda: 4.2, arm: 0.36, cyl: 6, soft: 1.1, rest: 0.4 },

  { id: 'sedan', name: 'Family sedan', kind: 'Everyday', blurb: 'Front-drive, sensible, quicker than it looks', style: 'sedan', mass: 1520, kw: 150, redline: 6600, idle: 700, top: [14, 24, 35, 47, 58], fd: 1, wb: 2.82, fs: 0.61, track: 0.79, r: 0.335, cg: 0.55, L: 4.88, W: 1.84, H: 1.45, grip: [0.86, 0.90, 0.80], brake: 10.5, cda: 0.42, arm: 0.24, cyl: 4 },
  { id: 'compact', name: 'Compact hatchback', kind: 'Everyday', blurb: 'Light, front-drive and 120 hp. Keep it moving', style: 'hatch', mass: 1130, kw: 90, redline: 6500, idle: 750, top: [12.5, 22, 32, 43, 52], fd: 1, wb: 2.54, fs: 0.62, track: 0.74, r: 0.305, cg: 0.54, L: 4.05, W: 1.72, H: 1.50, grip: [0.87, 0.88, 0.81], brake: 10.5, cda: 0.42, arm: 0.24, cyl: 4 },
  { id: 'wagon', name: 'Mountain wagon', kind: 'Everyday', blurb: 'All-wheel drive. The local favourite in winter', style: 'wagon', mass: 1650, kw: 190, redline: 6200, idle: 700, top: [14, 24, 34, 45, 56], fd: 0.5, wb: 2.74, fs: 0.58, track: 0.79, r: 0.35, cg: 0.58, L: 4.86, W: 1.86, H: 1.66, grip: [0.93, 0.87, 0.92], brake: 10.5, cda: 0.50, arm: 0.25, cyl: 4, turbo: 0.4 },
  { id: 'suv', name: 'Crossover SUV', kind: 'Everyday', blurb: 'School run on weekdays, all-wheel drive', style: 'suv', mass: 1790, kw: 172, redline: 6300, idle: 700, top: [13.5, 23, 33, 44, 54], fd: 0.55, wb: 2.70, fs: 0.58, track: 0.80, r: 0.36, cg: 0.66, L: 4.62, W: 1.88, H: 1.70, grip: [0.90, 0.84, 0.88], brake: 10, cda: 0.62, arm: 0.28, cyl: 4 },
  { id: 'van', name: 'Minivan', kind: 'Everyday', blurb: 'Seven seats and more power than you expect', style: 'van', mass: 2040, kw: 214, redline: 6300, idle: 700, top: [14, 24, 34, 45, 55], fd: 1, wb: 3.05, fs: 0.57, track: 0.86, r: 0.35, cg: 0.66, L: 5.15, W: 1.98, H: 1.76, grip: [0.84, 0.84, 0.80], brake: 9.8, cda: 0.62, arm: 0.28, cyl: 6 },
  { id: 'muscle', name: 'Muscle coupe', kind: 'Everyday', blurb: 'Rear-drive V8, 460 hp. Good luck on gravel', style: 'coupe', mass: 1720, kw: 343, redline: 7000, idle: 800, top: [18, 29, 40, 51, 62, 70], fd: 0, wb: 2.72, fs: 0.54, track: 0.81, r: 0.345, cg: 0.51, L: 4.79, W: 1.92, H: 1.38, grip: [0.86, 0.98, 0.74], brake: 11.5, cda: 0.48, arm: 0.22, cyl: 8 },
];

for (const c of VEHICLES) {
  const g = 9.81, m = c.mass;
  c.front = c.wb * (1 - c.fs); c.rear = -c.wb * c.fs; c.radius = c.r; c.rest = c.rest || 0.34; c.travel = c.rest * 0.68; c.scale = m / 1240;
  const sag = 0.085 / (c.soft || 1); c.sag = sag; c.mountY = c.rest + c.r - sag - c.cg;
  c.spring = [c.fs, 1 - c.fs].map(s => m * g * s / 2 / sag);                              // per front wheel, per rear wheel
  c.damp = c.spring.map((k, i) => 2 * (c.style ? 0.5 : 0.63) * Math.sqrt(k * m * [c.fs, 1 - c.fs][i] / 2));
  c.static = m * g / 4; c.arm = c.arm || 0.25;
  c.inertia = [m * (c.L ** 2 + c.H ** 2) / 12 * 0.77, m * (c.L ** 2 + c.W ** 2) / 12 * 0.84, m * (c.W ** 2 + c.H ** 2) / 12];
  c.ratio = c.top.map(v => c.redline * Math.PI / 30 / v);
  c.peak = c.kw * 1000 / (0.87 * 0.83 * c.redline * Math.PI / 30);
  c.fz = c.front + (c.L - c.wb) * (c.style === 'pickup' || c.style === 'oldpickup' ? 0.42 : c.style === 'box' || c.style === 'dump' ? 0.36 : c.style ? 0.46 : 0.51); c.bz = c.fz - c.L;
}
const TQ = [[0, 0.5], [0.26, 0.63], [0.42, 0.92], [0.55, 1], [0.74, 0.96], [0.89, 0.81], [1, 0.65], [1.08, 0]];
const torque = (c, rpm) => { const x = rpm / c.redline; for (let i = 1; i < TQ.length; i++) if (x <= TQ[i][0]) return c.peak * lerp(TQ[i - 1][1], TQ[i][1], (x - TQ[i - 1][0]) / (TQ[i][0] - TQ[i - 1][0])); return 0; };
const PAINTS = [['Barn red', '#a3201c'], ['White', '#eceae4'], ['Midnight blue', '#17315e'], ['Black', '#15171a'], ['Silver', '#a9adb1'], ['Hunter green', '#1f4a33'], ['Safety orange', '#e06a14'], ['Tan', '#b59b72'], ['Sky blue', '#6fa3c7']];


// ------------------------------------------------------------------ Rally!!: carmodel.js
/* The rally car: an original hatchback built from cross-sections, with its own livery.
   Local axes match the physics: x = left, y = up, z = forward. y = 0 is the ground at rest. */
const LIVERIES = [
  { name: 'Works blue', base: '#f3f4f1', a: '#1746d1', b: '#f0452f', num: '7' },
  { name: 'Redline', base: '#e2331f', a: '#ffffff', b: '#14181f', num: '22' },
  { name: 'Lagoon', base: '#0f8f8a', a: '#f5f1e4', b: '#ffcf1f', num: '41' },
  { name: 'Gravel crew', base: '#22262c', a: '#ff7a1a', b: '#f2f2ee', num: '88' },
];

const BODY = {
  zs: 1.28, zr: -1.27, wr: 0.40, wy: 0.325,
  half(z) { let w = 0.875; w -= 0.13 * smooth(1.45, 2.1, z) + 0.05 * smooth(-1.6, -2.05, z); w += 0.055 * Math.exp(-(((z - 1.28) / 0.46) ** 2)) + 0.065 * Math.exp(-(((z + 1.27) / 0.5) ** 2)); return w; },
  belt(z) { const k = [[-2.05, 0.93], [-1.9, 1.0], [-1.4, 1.0], [0.2, 0.96], [0.95, 0.93], [1.45, 0.855], [1.8, 0.765], [1.98, 0.68], [2.1, 0.57]]; for (let i = 1; i < k.length; i++) if (z <= k[i][0]) return lerp(k[i - 1][1], k[i][1], smooth(k[i - 1][0], k[i][0], z) * 0.4 + 0.6 * (z - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return 0.57; },
  sill(z) { let y = 0.2 + 0.2 * smooth(-1.72, -2.0, z) - 0.03 * smooth(1.7, 2.0, z); for (const c of [1.28, -1.27]) { const d = Math.abs(z - c); if (d < 0.4) y = Math.max(y, 0.325 + Math.sqrt(0.16 - d * d)); } return y; },
};

function liveryTexture(L) {
  // Three bands: right side, left side, top.
  return canvasTex(2048, 1536, (g, W) => {
    const H = 512, X = z => (z + 2.05) / 4.15 * W, Y = y => H - y / 1.05 * H;
    const poly = (c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b))); g.fill(); };
    const text = (s, z, y, size, col, sk, flip, font = 'italic 900') => { g.save(); g.translate(X(z), Y(y)); if (flip) g.scale(-1, 1); g.transform(1, 0, sk ? -0.12 : 0, 1, 0, 0); g.font = `${font} ${size}px "Saira Condensed", "Arial Narrow", sans-serif`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore(); };
    const side = flip => {
      g.fillStyle = L.base; g.fillRect(0, 0, W, H);
      poly(L.a, [[-2.05, 1.05], [-0.95, 1.05], [-0.1, 0.55], [2.1, 0.40], [2.1, 0], [-2.05, 0]]);
      poly(L.b, [[-1.02, 1.05], [-0.80, 1.05], [0.02, 0.60], [2.1, 0.445], [2.1, 0.40], [-0.08, 0.535]]);
      poly(L.base, [[-2.05, 0.34], [-0.7, 0.34], [-0.5, 0.24], [2.1, 0.24], [2.1, 0.2], [-2.05, 0.2]]);
      g.strokeStyle = 'rgba(10,14,20,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(X(0.78), Y(0.95)); g.lineTo(X(0.80), Y(0.26)); g.moveTo(X(-0.62), Y(1)); g.lineTo(X(-0.60), Y(0.5)); g.quadraticCurveTo(X(-0.62), Y(0.3), X(-0.5), Y(0.26)); g.lineTo(X(0.8), Y(0.26)); g.stroke();
      g.fillStyle = 'rgba(10,14,20,.7)'; g.fillRect(X(-0.52), Y(0.83), 60, 14);
      // Door plate and number
      const cx = 0.28; g.fillStyle = '#ffffff'; g.fillRect(X(cx) - 125, Y(0.87), 250, 150); g.fillStyle = '#14181f'; g.fillRect(X(cx) - 125, Y(0.87), 250, 26);
      text('RALLY!!', cx, 0.845, 23, '#fff', 0, flip, '700'); text(L.num, cx, 0.705, 122, '#14181f', 1, flip);
      text('NORDVAL', -1.27, 0.86, 92, L.a === '#ffffff' || L.a === '#f5f1e4' ? '#14181f' : '#fff', 1, flip); text('TARN TYRES', 0.12, 0.36, 60, L.a === '#ffffff' || L.a === '#f5f1e4' ? '#14181f' : '#fff', 1, flip, 'italic 800'); text('LUMO', 1.62, 0.6, 58, L.base === '#f3f4f1' ? L.b : '#fff', 1, flip);
    };
    side(false);
    g.save(); g.translate(0, H); side(true); g.restore();
    g.save(); g.translate(0, 2 * H); g.fillStyle = L.base; g.fillRect(0, 0, W, H);
    const top = (z, x) => [X(z), (x + 1) / 2 * H];
    g.fillStyle = L.a; for (const s of [-1, 1]) { g.beginPath(); [[2.15, 0.12], [0.8, 0.5], [0.8, 0.95], [2.15, 0.62]].forEach(([z, x], i) => { const p = top(z, x * s); i ? g.lineTo(...p) : g.moveTo(...p); }); g.fill(); }
    g.fillStyle = L.b; for (const s of [-1, 1]) { g.beginPath(); [[2.15, 0.06], [0.8, 0.42], [0.8, 0.5], [2.15, 0.12]].forEach(([z, x], i) => { const p = top(z, x * s); i ? g.lineTo(...p) : g.moveTo(...p); }); g.fill(); }
    g.save(); g.translate(X(1.28), H / 2); g.rotate(-Math.PI / 2); g.font = 'italic 900 78px "Saira Condensed", "Arial Narrow", sans-serif'; g.fillStyle = '#14181f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L.num, 0, 0); g.restore();
    g.fillStyle = '#15181c'; for (const s of [-1, 1]) g.fillRect(X(1.32), H / 2 + s * 150 - 26, 60, 52);
    g.restore();
  }, { aniso: 8 });
}

/* What every vehicle model shares: dirt, dents, wheels, cockpit and lights. */
class ModelBase {
  constructor(spec, opts) {
    this.C = spec; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body);
    this.dirt = { value: 0 }; this.dirtCol = { value: new Col(opts.dirt || '#8a6a4a') };
  }
  /* Push the skin in around an impact. */
  dent(h) {
    const c = new V3(h.bx, clamp(h.by + this.C.cg, this.C.r, this.C.H * 0.8), h.bz), r = clamp(0.3 + h.dv * 0.055, 0.3, 0.85), k = Math.min(0.24, h.dv * 0.017), v = new V3();
    for (const { g, p: rest } of this.rest) { const p = g.attributes.position; let ch = false; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const d = v.distanceTo(c); if (d > r) continue; const f = (1 - d / r) * k * (0.7 + 0.6 * hash2(Math.round(v.x * 24), Math.round(v.z * 24 + v.y * 90), 3)); const nx = v.x - Math.sign(v.x) * f * (Math.abs(h.bx) > this.C.W * 0.38 ? 1 : 0.25), nz = v.z - Math.sign(c.z) * f * (Math.abs(h.bz) > this.C.L * 0.39 ? 1.2 : 0.1), ny = v.y - f * 0.25; const lim = 0.26, R = i * 3; p.setXYZ(i, clamp(nx, rest[R] - lim, rest[R] + lim), clamp(ny, rest[R + 1] - lim, rest[R + 1] + lim), clamp(nz, rest[R + 2] - lim, rest[R + 2] + lim)); ch = true; } if (ch) { p.needsUpdate = true; g.computeVertexNormals(); } }
    if (h.dv > 5) { const part = h.bz > this.C.L * 0.34 ? 'front' : h.bz < -this.C.L * 0.34 ? 'rear' : null; if (part) { const o = this[part], z = Math.sign(h.bz); o.rotation.z = clamp(o.rotation.z + (h.bx > 0 ? 1 : -1) * h.dv * 0.006, -0.09, 0.09); o.position.z = clamp(o.position.z - z * h.dv * 0.006, -0.12, 0.12); } }
    if (h.dv > 8 && h.bz < -1.2) this.wing.rotation.z = clamp(this.wing.rotation.z + (Math.random() - 0.5) * 0.16, -0.14, 0.14);
  }
  /* Free the graphics memory this model holds. */
  dispose() { const seen = new Set(), kill = x => { if (x && !seen.has(x)) { seen.add(x); x.dispose(); } }; this.root.traverse(o => { if (!o.isMesh) return; kill(o.geometry); for (const m of Array.isArray(o.material) ? o.material : [o.material]) { kill(m.map); kill(m.emissiveMap); kill(m); } }); for (const t of [this.tex, this.tex2, this.dispT, ...(this.faces || [])]) kill(t); if (this.root.parent) this.root.parent.remove(this.root); }
  repair() { for (const { g, p } of this.rest) { g.attributes.position.array.set(p); g.attributes.position.needsUpdate = true; g.computeVertexNormals(); } for (const o of [this.front, this.rear, this.wing]) { o.rotation.set(0, 0, 0); o.position.set(0, 0, 0); } }
  /* pose: {p, q, steer, comp[4], rot[4]} */
  pose(s, brake, dt) {
    this.root.position.set(s.p[0], s.p[1], s.p[2]); this.root.quaternion.set(s.q[0], s.q[1], s.q[2], s.q[3]);
    this.body.position.y = -this.C.cg;
    for (let i = 0; i < 4; i++) { const { hub, spin } = this.wheels[i], f = i < 2; hub.position.set((i & 1 ? -1 : 1) * this.C.track, this.C.mountY - (this.C.rest - Math.min(s.comp[i], this.C.travel + 0.05)), f ? this.C.front : this.C.rear); hub.rotation.y = f ? s.steer : 0; spin.rotation.x = s.rot[i]; }
    if (this.steerW) this.steerW.rotation.z = -s.steer * 3.4 * -1 * -1;
    this.brakeMat.emissiveIntensity = brake ? 3.2 : 0.35;
    if (dt) this.discMat.emissiveIntensity += ((brake && s.v > 14 ? 1.6 : 0) - this.discMat.emissiveIntensity) * dt * 0.9;
  }
  display(gear, kmh) { const g = this.dispC.getContext('2d'); g.fillStyle = '#081018'; g.fillRect(0, 0, 128, 80); g.fillStyle = '#e8f2ff'; g.font = '800 64px "Saira Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(gear, 34, 44); g.font = '700 34px "Saira Condensed", sans-serif'; g.fillText(kmh, 90, 44); this.dispT.needsUpdate = true; }
  view(v) { this.cabin.visible = this.wing.visible = v !== 'inside' && v !== 'bonnet'; this.inner.visible = v === 'inside'; this.deckMat.visible = v !== 'inside'; }
  ghost() { const m = new THREE.MeshBasicMaterial({ color: '#7fd0ff', transparent: true, opacity: 0.2, depthWrite: false }); this.root.traverse(o => { if (o.isMesh) { o.material = m; o.castShadow = false; } }); return this; }
  dirty(m) { const d = this.dirt, c = this.dirtCol; m.onBeforeCompile = s => { s.uniforms.uD = d; s.uniforms.uDc = c;
      s.vertexShader = 'varying vec3 vLp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLp = position;');
      s.fragmentShader = 'varying vec3 vLp; uniform float uD; uniform vec3 uDc; float dh(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*43758.5);}\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float spl = dh(vLp*26.)*.5+dh(vLp*61.)*.3+dh(vLp*11.)*.35; float dk = clamp(uD*(1.35 - vLp.y*1.05 - vLp.z*.16) * (.55+spl) , 0., .93); diffuseColor.rgb = mix(diffuseColor.rgb, uDc, dk);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 1., dk);'); }; return m;}
  cockpit(add, bar, black, hot, cage1) {
    this.inner = new THREE.Group(); this.inner.visible = false; this.body.add(this.inner);
    const dash = new THREE.MeshStandardMaterial({ color: '#2a2e33', roughness: 0.9 }), cage = new THREE.MeshStandardMaterial({ color: '#d9d9d4', roughness: 0.5 });
    add(box(1.5, 0.13, 0.5, 0, 0.925, 0.68), dash, this.inner); add(box(1.6, 0.72, 0.03, 0, 0.52, 0.8), dash, this.inner); add(box(1.6, 0.03, 1.6, 0, 0.3, 0.1), dash, this.inner); add(box(0.44, 0.09, 0.05, 0.36, 1.02, 0.5), dash, this.inner); add(box(0.24, 0.16, 0.04, -0.02, 0.97, 0.42), dash, this.inner);
    add(box(1.3, 0.08, 0.2, 0, 1.40, 0.12), dash, this.inner); for (const s of [-1, 1]) { bar([s * 0.75, 0.86, 0.92], [s * 0.6, 1.4, 0.14], 0.07, 0.06, dash, this.inner); if (cage1) bar([s * 0.70, 0.84, 0.80], [s * 0.565, 1.36, 0.08], 0.035, 0.035, cage, this.inner); add(box(0.05, 0.42, 1.0, s * 0.78, 0.78, 0.1), dash, this.inner); }
    if (cage1) bar([-0.565, 1.35, 0.1], [0.565, 1.35, 0.1], 0.035, 0.035, cage, this.inner);
    this.wheelPivot = new THREE.Group(); this.wheelPivot.position.set(0.36, 0.95, 0.30); this.wheelPivot.rotation.x = 0.35; this.inner.add(this.wheelPivot); this.steerW = new THREE.Group(); this.wheelPivot.add(this.steerW);
    const sw = new THREE.TorusGeometry(0.165, 0.017, 8, 28); add(sw, black, this.steerW, false); add(box(0.31, 0.03, 0.012), black, this.steerW, false); add(box(0.03, 0.16, 0.012, 0, -0.08), black, this.steerW, false); add(box(0.024, 0.05, 0.03, 0, 0.165), hot, this.steerW, false);
    this.dispC = document.createElement('canvas'); this.dispC.width = 128; this.dispC.height = 80; this.dispT = new THREE.CanvasTexture(this.dispC); this.dispT.colorSpace = THREE.SRGBColorSpace; const dm = add(new THREE.PlaneGeometry(0.2, 0.125), new THREE.MeshBasicMaterial({ map: this.dispT }), this.inner, false); dm.position.set(-0.02, 0.975, 0.398); dm.rotation.y = Math.PI;
  }
}
class CarModel extends ModelBase {
  constructor(livery, envMap, opts = {}) {
    super(VEHICLES[0], opts);
    const L = LIVERIES[livery] || LIVERIES[0], tex = liveryTexture(L); this.tex = tex;
    const dirty = m => this.dirty(m);
    const env = { envMap, envMapIntensity: opts.envI ?? 1 };
    const paint = this.paint = dirty(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.32, metalness: 0.12, side: THREE.DoubleSide, ...env }));
    const plain = c => dirty(new THREE.MeshStandardMaterial({ color: c, roughness: 0.38, metalness: 0.1, side: THREE.DoubleSide, ...env }));
    const black = new THREE.MeshStandardMaterial({ color: '#101215', roughness: 0.62, metalness: 0.15, side: THREE.DoubleSide, ...env });
    const glass = new THREE.MeshStandardMaterial({ color: '#0b1014', roughness: 0.06, metalness: 0.45, side: THREE.DoubleSide, envMap, envMapIntensity: (opts.envI ?? 1) * 1.25 });
    const accent = plain(L.a === '#ffffff' || L.a === '#f5f1e4' ? L.b : L.a), basePaint = plain(L.base), hot = plain(L.b);
    this.mats = [paint, black, glass, accent, basePaint, hot];
    const add = (g, m, parent = this.body, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sh; o.receiveShadow = false; parent.add(o); return o; };

    // Lower body
    const zs = []; for (let z = -2.05; z < 2.1; z += 0.05) zs.push(z); zs.push(2.1);
    for (const c of [1.28, -1.27]) for (const s of [-1, 1]) for (const e of [0.4, 0.394, 0.37]) zs.push(c + s * e); zs.sort((a, b) => a - b);
    const P = [], U = [], I = [], ringN = 13;
    const ring = z => {
      const w = BODY.half(z), b = BODY.belt(z), y0 = BODY.sill(z), crown = 0.045 * smooth(2.1, 1.5, z), ym = Math.max(y0 + 0.02, 0.5);
      return [[w * 0.985, y0], [w, ym], [w * 0.985, Math.max(ym + 0.01, b - 0.13)], [w * 0.945, b - 0.03], [w * 0.86, b + 0.008], [w * 0.45, b + crown * 0.8], [0, b + crown]];
    };
    const seams = [0, 3, 3, 9, 9, 12];
    for (const z of zs) {
      const r = ring(z), full = [...r.map(([x, y]) => [x, y]), ...r.slice(0, 6).reverse().map(([x, y]) => [-x, y])];     // left → over the top → right
      const u = (z + 2.05) / 4.15;
      for (const [a, b, band] of [[0, 4, 1], [3, 9, 2], [9, 12, 0]]) for (let k = a; k <= b; k++) {
        const [x, y] = full[Math.min(k, 12)]; P.push(x, y, z);
        const v = band === 2 ? 1 - (2 + (x + 1) / 2) / 3 : 1 - (band + (1 - y / 1.05)) / 3; U.push(u, v);
      }
    }
    const deck = [], per = 5 + 7 + 4, spans = [[0, 4], [5, 11], [12, 15]];
    for (let i = 0; i < zs.length - 1; i++) for (const [a, b] of spans) for (let k = a; k < b; k++) { const o = i * per + k; (a === 5 && zs[i] < 0.86 ? deck : I).push(o, o + per, o + 1, o + 1, o + per, o + per + 1); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); bg.setIndex([...I, ...deck]); bg.addGroup(0, I.length, 0); bg.addGroup(I.length, deck.length, 1); bg.computeVertexNormals();
    // The panel under the cabin is its own material so the in-car view can hide it.
    this.deckMat = dirty(paint.clone()); this.shell = add(bg, [paint, this.deckMat]);
    // End caps
    const face = back => canvasTex(1024, 560, (g, W, H) => {
      const Y = y => H - y / 1.1 * H; g.fillStyle = L.base; g.fillRect(0, 0, W, H); g.fillStyle = L.a; g.fillRect(0, Y(back ? 0.7 : 0.5), W, H); g.fillStyle = L.b; g.fillRect(0, Y(back ? 0.735 : 0.53), W, 16); g.textAlign = 'center'; g.textBaseline = 'middle';
      if (back) { g.fillStyle = '#14181f'; g.fillRect(0, Y(0.905), W, 88); g.fillStyle = '#fff'; g.font = 'italic 900 66px "Saira Condensed", "Arial Narrow", sans-serif'; g.fillText('NORDVAL', W / 2, Y(0.818)); g.fillStyle = L.a === '#ffffff' || L.a === '#f5f1e4' ? '#14181f' : '#fff'; g.font = 'italic 900 58px "Saira Condensed", "Arial Narrow", sans-serif'; for (const s of [-1, 1]) g.fillText(L.num, W / 2 + s * 300, Y(0.6)); }
    });
    this.faces = [face(false), face(true)];
    const cap = (z, m, bulge) => { const r = ring(z), q = [...r, ...r.slice(0, 6).reverse().map(([x, y]) => [-x, y])], p = [], ix = []; const cy = (r[0][1] + r[6][1]) / 2; p.push(0, cy, z + bulge); q.forEach(([x, y]) => p.push(x, y, z)); for (let i = 1; i <= q.length; i++) ix.push(0, i, i % q.length + 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(p.flatMap((v, i) => i % 3 === 0 ? [(1 + Math.sign(z) * v) / 2] : i % 3 === 1 ? [v / 1.1] : []), 2)); g.setIndex(ix); g.computeVertexNormals(); return add(g, m); };
    this.caps = [1, -1].map((s, i) => cap(s > 0 ? 2.1 : -2.05, dirty(new THREE.MeshStandardMaterial({ map: this.faces[i], roughness: 0.34, metalness: 0.1, side: THREE.DoubleSide, ...env })), s * 0.02));

    // Arch lips
    for (const c of [1.28, -1.27]) for (const s of [-1, 1]) { const t = new THREE.TorusGeometry(0.405, 0.032, 6, 22, Math.PI); t.rotateY(Math.PI / 2); t.scale(1.4, 1, 1); t.translate(s * (BODY.half(c) - 0.012), 0.325, c); add(t, accent); const w = new THREE.CylinderGeometry(0.4, 0.4, 0.36, 20, 1, false, 0, Math.PI * 2); w.rotateZ(Math.PI / 2); w.translate(s * 0.62, 0.36, c); add(w, new THREE.MeshBasicMaterial({ color: '#050607', side: THREE.BackSide }), this.body, false); }
    add(box(1.28, 0.12, 3.7, 0, 0.25, 0.1), black);

    // Cabin
    this.cabin = new THREE.Group(); this.body.add(this.cabin);
    const st = [[1.02, 0.925, 0.72], [0.62, 1.16, 0.665], [0.28, 1.345, 0.60], [-0.35, 1.405, 0.592], [-1.0, 1.385, 0.58], [-1.25, 1.33, 0.585], [-1.55, 1.15, 0.64], [-1.86, 0.985, 0.70]];
    const loft = (from, to, inset, m, sides, top) => { const p = [], ix = []; for (let i = from; i <= to; i++) { const [z, y, w] = st[i], b = BODY.belt(z) - 0.02, wb = Math.min(BODY.half(z) * 0.9, 0.79); p.push(wb - inset, b, z, w - inset, y - inset, z, w * 0.5, y + 0.022 - inset, z, 0, y + 0.03 - inset, z, -w * 0.5, y + 0.022 - inset, z, -w + inset, y - inset, z, -wb + inset, b, z); } for (let i = 0; i < to - from; i++) for (let k = 0; k < 6; k++) { if ((k === 0 || k === 5) ? !sides : !top) continue; const o = i * 7 + k; ix.push(o, o + 7, o + 1, o + 1, o + 7, o + 8); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return add(g, m, this.cabin); };
    loft(0, 7, 0.004, glass, true, true); const roof = loft(2, 5, -0.004, basePaint, false, true);
    const bar = (a, b, w, h, m, par = this.cabin) => { const A = new V3(...a), B = new V3(...b), g = new THREE.BoxGeometry(w, h, A.distanceTo(B)); const o = add(g, m, par); o.position.copy(A).add(B).multiplyScalar(0.5); o.up.set(0, 1, 0); o.lookAt(B); return o; };
    for (const s of [-1, 1]) {
      bar([s * 0.742, 0.90, 1.0], [s * 0.605, 1.35, 0.27], 0.055, 0.05, basePaint); bar([s * 0.605, 1.355, 0.3], [s * 0.597, 1.41, -0.35], 0.05, 0.05, basePaint); bar([s * 0.597, 1.41, -0.35], [s * 0.585, 1.38, -1.05], 0.05, 0.05, basePaint);
      bar([s * 0.797, 0.95, -0.42], [s * 0.604, 1.4, -0.36], 0.05, 0.12, black); bar([s * 0.63, 1.33, -1.22], [s * 0.72, 0.97, -1.88], 0.07, 0.06, basePaint);
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([s * 0.605, 1.37, -1.02, s * 0.6, 1.32, -1.28, s * 0.722, 0.96, -1.88, s * 0.795, 0.96, -1.28], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); q.computeVertexNormals(); add(q, accent, this.cabin);
      // Mirrors
      add(box(0.17, 0.11, 0.09, s * 0.9, 1.03, 0.62), accent, this.cabin); add(box(0.12, 0.03, 0.04, s * 0.79, 0.99, 0.62), black, this.cabin);
    }
    add(box(0.4, 0.085, 0.36, 0, 1.445, -0.28), hot, this.cabin); add(box(0.34, 0.055, 0.02, 0, 1.447, -0.095), black, this.cabin);
    const strip = canvasTex(1024, 128, (g, W, H) => { g.fillStyle = L.a === '#ffffff' || L.a === '#f5f1e4' ? L.b : L.a; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = 'italic 900 100px "Saira Condensed", "Arial Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KESTREL OILS', W / 2, H * 0.54); });
    const sg = new THREE.PlaneGeometry(1.16, 0.135); const sm = add(sg, new THREE.MeshStandardMaterial({ map: strip, roughness: 0.4, ...env }), this.cabin, false); sm.position.set(0, 1.325, 0.375); sm.rotation.x = -(Math.PI / 2 - Math.atan2(0.42, 0.74)) + 0; sm.position.y += 0.012; sm.position.z += 0.012; this.tex2 = strip;
    add(cyl(0.006, 0.01, 0.42, 4, 0.2, 1.62, -0.75), black, this.cabin);

    // Aero
    this.wing = new THREE.Group(); this.body.add(this.wing);
    add(box(1.5, 0.028, 0.32, 0, 1.47, -1.72).rotateX(0), accent, this.wing).rotation.x = 0; add(box(1.42, 0.022, 0.2, 0, 1.31, -1.8), black, this.wing);
    for (const s of [-1, 1]) { const e = new THREE.Shape(); e.moveTo(-1.5, 1.52); e.lineTo(-1.98, 1.56); e.lineTo(-2.02, 1.16); e.lineTo(-1.66, 1.2); const g = new THREE.ExtrudeGeometry(e, { depth: 0.025, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(s * 0.76 + 0.012, 0, 0); add(g, hot, this.wing); add(box(0.03, 0.36, 0.22, s * 0.42, 1.2, -1.68), black, this.wing); }
    this.front = new THREE.Group(); this.body.add(this.front);
    add(box(1.66, 0.028, 0.34, 0, 0.17, 2.04), black, this.front); for (const s of [-1, 1]) { add(box(0.02, 0.13, 0.3, s * 0.82, 0.235, 2.03), black, this.front); const c = box(0.2, 0.014, 0.17, s * 0.81, 0.45, 2.0); add(c, hot, this.front); }
    add(box(1.02, 0.15, 0.05, 0, 0.32, 2.1), black, this.front); add(box(0.62, 0.06, 0.05, 0, 0.485, 2.105), black, this.front);
    this.rear = new THREE.Group(); this.body.add(this.rear); add(box(1.02, 0.22, 0.16, 0, 0.35, -2.03), black, this.rear); for (let i = -3; i <= 3; i++) add(box(0.018, 0.17, 0.22, i * 0.14, 0.31, -2.07), black, this.rear);
    const ex = new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12, 1, true); ex.rotateX(Math.PI / 2); ex.translate(-0.38, 0.38, -2.13); add(ex, new THREE.MeshStandardMaterial({ color: '#8b8f94', metalness: 0.9, roughness: 0.3, side: THREE.DoubleSide, ...env }), this.rear);
    for (const s of [-1, 1]) { add(box(0.05, 0.05, 2.0, s * 0.875, 0.2, 0), black); for (const z of [0.82, -1.72]) add(box(0.27, 0.2, 0.014, s * 0.76, 0.24, z), hot); }

    // Lamps
    const lampTex = canvasTex(128, 64, (g) => { g.fillStyle = '#1b2026'; g.fillRect(0, 0, 128, 64); for (const x of [34, 92]) { const r = g.createRadialGradient(x, 32, 2, x, 32, 26); r.addColorStop(0, '#fff'); r.addColorStop(0.6, '#dfe8f2'); r.addColorStop(1, '#5c6b7a'); g.fillStyle = r; g.beginPath(); g.arc(x, 32, 25, 0, 7); g.fill(); } });
    this.lampMat = new THREE.MeshStandardMaterial({ map: lampTex, emissive: '#ffffff', emissiveMap: lampTex, emissiveIntensity: 0.35, roughness: 0.1, side: THREE.DoubleSide, ...env });
    for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(0.4, 0.15, 4, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, s * (0.52 + x * 1), 0.615 + y + (y > 0 ? -0.012 : 0.02) - Math.abs(x + 0.2) * 0.02, 2.075 - (y > 0 ? 0.075 : -0.032) - smooth(0.05, 0.2, x) * 0.05); } g.computeVertexNormals(); add(g, this.lampMat, this.front, false); }
    this.brakeMat = new THREE.MeshStandardMaterial({ color: '#7a0d08', emissive: '#ff1a08', emissiveIntensity: 0.3, roughness: 0.25, ...env });
    for (const s of [-1, 1]) add(box(0.3, 0.13, 0.05, s * 0.62, 0.818, -2.06), this.brakeMat, this.rear, false); add(box(0.5, 0.03, 0.03, 0, 1.355, -1.27), this.brakeMat, this.cabin, false);
    const pl = canvasTex(256, 64, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#14181f'; g.font = '800 50px "Saira Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RLY ' + L.num.padStart(3, '0'), 128, 35); });
    const pm = new THREE.MeshStandardMaterial({ map: pl, roughness: 0.5, ...env }), pr = add(new THREE.PlaneGeometry(0.5, 0.125), pm, this.rear, false); pr.position.set(0, 0.59, -2.085); pr.rotation.y = Math.PI;
    if (opts.night) { this.pod = new THREE.Group(); this.body.add(this.pod); add(box(1.0, 0.2, 0.12, 0, 0.72, 2.0), black, this.pod); const lm = this.podMat = new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff6df', emissiveIntensity: 3 }); for (const x of [-0.375, -0.125, 0.125, 0.375]) { const g = new THREE.CylinderGeometry(0.095, 0.095, 0.03, 16); g.rotateX(Math.PI / 2); g.translate(x, 0.73, 2.075); add(g, lm, this.pod, false); } }

    // Wheels
    const tyre = new THREE.LatheGeometry([[0.205, -0.1], [0.27, -0.112], [0.313, -0.1], [0.325, -0.075], [0.325, 0.075], [0.313, 0.1], [0.27, 0.112], [0.205, 0.1]].map(p => new THREE.Vector2(...p)), 26); tyre.rotateZ(Math.PI / 2);
    const tm = new THREE.MeshStandardMaterial({ color: '#17181a', roughness: 0.95, side: THREE.DoubleSide }), rm = new THREE.MeshStandardMaterial({ color: livery === 3 ? '#ff7a1a' : '#e9e9e4', roughness: 0.4, metalness: 0.35, side: THREE.DoubleSide, ...env });
    const tread = []; for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const b = box(0.085, 0.016, 0.034, s * 0.052, 0.327, 0); b.rotateX((i + (s > 0 ? 0.5 : 0)) / 26 * Math.PI * 2); tread.push(b); }
    const treadG = mergeGeos(tread), rim = [new THREE.CylinderGeometry(0.213, 0.213, 0.19, 24, 1, true).rotateZ(Math.PI / 2)];
    for (let i = 0; i < 6; i++) for (const d of [-0.16, 0.16]) { const b = box(0.03, 0.2, 0.026, 0.07, 0.11, 0); b.rotateX(i / 6 * Math.PI * 2 + d); rim.push(b); } rim.push(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 12).rotateZ(Math.PI / 2).translate(0.06, 0, 0)); const rimG = mergeGeos(rim), disc = new THREE.CylinderGeometry(0.155, 0.155, 0.02, 20).rotateZ(Math.PI / 2);
    this.discMat = new THREE.MeshStandardMaterial({ color: '#6b6f74', metalness: 0.8, roughness: 0.45, emissive: '#ff3a08', emissiveIntensity: 0, ...env });
    this.wheels = [0, 1, 2, 3].map(i => { const hub = new THREE.Group(), spin = new THREE.Group(); hub.add(spin); add(tyre, tm, spin); add(treadG, tm, spin, false); const r = add(rimG, rm, spin); if (i & 1) r.scale.x = -1; add(disc, this.discMat, spin, false); const cal = add(box(0.06, 0.13, 0.08, 0, 0.09, -0.11), hot, hub, false); this.root.add(hub); return { hub, spin }; });

    this.cockpit(add, bar, black, hot, 1);
    this.rest = [bg, ...this.caps.map(c => c.geometry), roof.geometry].map(g => ({ g, p: g.attributes.position.array.slice() })); this.loose = {};
  }
}

/* Pickups, box trucks and ordinary cars, all built from a few measurements.
   Heights are above the ground, z is relative to the axles. Every design is generic: no real make or model. */
const STYLES = {
  // nose height, hood, cowl, belt, tail | cowl z (from front axle), roof front, roof rear, rear glass base (from rear axle), doors
  sedan:     { nose: 0.62, hood: 0.88, cowl: 0.96, belt: 0.95, tail: 1.02, cz: -0.38, rf: -1.22, rr: 0.52, bg: -0.32, doors: 4, sill: 0.24 },
  hatch:     { nose: 0.66, hood: 0.92, cowl: 0.99, belt: 0.97, tail: 1.02, cz: -0.22, rf: -0.98, rr: -0.12, bg: -0.62, doors: 4, sill: 0.24 },
  wagon:     { nose: 0.72, hood: 0.98, cowl: 1.06, belt: 1.05, tail: 1.10, cz: -0.34, rf: -1.12, rr: -0.42, bg: -0.86, doors: 4, sill: 0.33, clad: 1, rails: 1 },
  suv:       { nose: 0.80, hood: 1.06, cowl: 1.12, belt: 1.10, tail: 1.14, cz: -0.32, rf: -1.05, rr: -0.40, bg: -0.80, doors: 4, sill: 0.36, clad: 1, rails: 1 },
  van:       { nose: 0.74, hood: 0.98, cowl: 1.06, belt: 1.05, tail: 1.08, cz: 0.02, rf: -1.0, rr: -0.62, bg: -0.90, doors: 4, sill: 0.27, rails: 1 },
  coupe:     { nose: 0.66, hood: 0.92, cowl: 0.97, belt: 0.95, tail: 1.03, cz: -0.62, rf: -1.36, rr: 0.42, bg: -0.42, doors: 2, sill: 0.22, stripe: 1, spoiler: 1 },
  pickup:    { nose: 1.02, hood: 1.24, cowl: 1.30, belt: 1.28, tail: 1.30, cz: -0.42, rf: -1.10, rr: 0.72, bg: 0.62, doors: 4, sill: 0.46, bed: 1, chrome: 1 },
  oldpickup: { nose: 0.94, hood: 1.10, cowl: 1.14, belt: 1.13, tail: 1.12, cz: -0.46, rf: -0.98, rr: 0.86, bg: 0.78, doors: 2, sill: 0.42, bed: 1, chrome: 1, twotone: 1 },
  offroad:   { nose: 1.10, hood: 1.24, cowl: 1.27, belt: 1.26, tail: 1.26, cz: -0.56, rf: -0.82, rr: -0.50, bg: -0.54, doors: 2, sill: 0.58, boxy: 1, spare: 1, snorkel: 1, flares: 1 },
  box:       { nose: 0.98, hood: 1.18, cowl: 1.30, belt: 1.26, tail: 1.02, cz: 0.10, rf: -0.52, cab: -1.55, roofH: 2.12, doors: 2, sill: 0.42, cargo: 'box', chrome: 0 },
  dump:      { nose: 1.36, hood: 1.62, cowl: 1.72, belt: 1.62, tail: 1.05, cz: -0.62, rf: -0.94, cab: -2.05, roofH: 2.62, doors: 2, sill: 0.62, cargo: 'dump', chrome: 1, boxy: 1 },
};
class RoadModel extends ModelBase {
  constructor(spec, paint, envMap, opts = {}) {
    super(spec, opts);
    const C = spec, S = STYLES[C.style], lite = !!opts.lite, col = PAINTS[paint][1], env = { envMap, envMapIntensity: opts.envI ?? 1 }, F = C.front, B = C.rear, fz = C.fz, bz = C.bz, HW = C.W / 2, RA = C.r + (C.r > 0.38 ? 0.09 : 0.07);
    const dirty = m => this.dirty(m), std = (c, r = 0.6, m = 0.1, e) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: m, side: THREE.DoubleSide }, env, e));
    const black = std('#141619', 0.7), glass = std('#0c1115', 0.06, 0.45), plain = dirty(std(col, 0.34, 0.22)), chrome = std('#c9ccd0', 0.18, 0.92), steel = std('#8f9296', 0.45, 0.7), dark = std('#22262a', 0.8), hot = std('#c22a1c', 0.5);
    const add = (g, m, parent = this.body, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = sh; parent.add(o); return o; };
    const bar = (a, b, w, h, m, par = this.cabin) => { const A = new V3(...a), Q = new V3(...b), o = add(new THREE.BoxGeometry(w, h, A.distanceTo(Q)), m, par); o.position.copy(A).add(Q).multiplyScalar(0.5); o.lookAt(Q); return o; };
    this.cabin = new THREE.Group(); this.front = new THREE.Group(); this.rear = new THREE.Group(); this.wing = new THREE.Group(); this.body.add(this.cabin, this.front, this.rear, this.wing);

    const cargo = S.cargo, cowlZ = F + S.cz, roofF = F + S.rf, roofR = cargo ? F + S.cab + 0.12 : S.bed ? F + S.rf - (S.doors === 4 ? 1.62 : 0.86) : B + S.rr, backZ = cargo ? F + S.cab : S.bed ? roofR - 0.16 : B + S.bg, H = S.roofH || C.H, sb = cargo ? backZ - 0.05 : bz;   // sb: where the painted shell ends
    const curve = (k, z) => { for (let i = 1; i < k.length; i++) if (z <= k[i][0]) return lerp(k[i - 1][1], k[i][1], smooth(k[i - 1][0], k[i][0], z) * 0.35 + 0.65 * (z - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[k.length - 1][1]; };
    const belt = z => curve([[sb, S.bed ? S.tail : S.tail - 0.06], [sb + 0.12, S.tail], [backZ, S.bed || cargo ? S.belt : S.tail], [(cowlZ + backZ) / 2, S.belt], [cowlZ, S.cowl], [fz - 0.32, S.hood], [fz - 0.07, lerp(S.nose, S.hood, 0.6)], [fz, S.nose]], z);
    const half = z => { let w = HW - 0.035; w -= (S.boxy ? 0.05 : 0.13) * smooth(fz - 0.55, fz, z) + (S.bed || S.boxy || cargo ? 0.02 : 0.08) * smooth(sb + 0.4, sb, z); if (!cargo) for (const c of [F, B]) w += 0.03 * Math.exp(-(((z - c) / 0.5) ** 2)); return w; };
    const axles = cargo ? [F] : [F, B], sill = z => { let y = S.sill + 0.12 * smooth(sb + 0.35, sb, z) + 0.05 * smooth(fz - 0.4, fz, z); for (const c of axles) { const d = Math.abs(z - c); if (d < RA) y = Math.max(y, C.r + Math.sqrt(RA * RA - d * d) * (S.boxy ? 1.03 : 1)); } return y; };

    // Side paint: door lines, handles, cladding
    const X0 = sb, XL = fz - sb, sideTex = !lite && canvasTex(1024, 512, (g, W, T) => {
      const X = z => (z - X0) / XL * W, Y = y => T - y / 1.9 * T; g.fillStyle = col; g.fillRect(0, 0, W, T);
      if (S.twotone) { g.fillStyle = '#e9e4d6'; g.fillRect(0, Y(S.belt - 0.12), W, Y(S.sill + 0.12) - Y(S.belt - 0.12)); g.fillStyle = 'rgba(210,210,210,.9)'; g.fillRect(0, Y(S.belt - 0.12), W, 4); g.fillRect(0, Y(S.sill + 0.12), W, 4); }
      if (S.clad) { g.fillStyle = '#1c1f22'; g.fillRect(0, Y(S.sill + 0.16), W, T); for (const c of axles) { g.beginPath(); g.ellipse(X(c), Y(C.r), (RA + 0.09) / XL * W, (RA + 0.09) / 1.9 * T, 0, 0, 7); g.fill(); } }
      g.strokeStyle = 'rgba(8,10,14,.75)'; g.lineWidth = 3; const front = cowlZ - 0.12, n = S.doors / 2, end = Math.max(cargo ? backZ + 0.06 : S.bed ? backZ + 0.02 : B + RA * 0.72, n === 1 && !cargo && !S.bed ? front - 1.45 : -99), y0 = Y(S.sill + 0.05), y1 = Y(S.belt);
      for (let i = 0; i <= n; i++) { const z = lerp(front, end, i / n); g.beginPath(); g.moveTo(X(z), y1); if (i === n && n > 1 && !S.bed && !cargo) { g.lineTo(X(z - 0.1), Y(S.belt - 0.35)); g.lineTo(X(z + 0.22), y0); } else g.lineTo(X(z), y0); g.stroke(); if (i) { g.fillStyle = S.chrome ? '#d5d8db' : 'rgba(10,12,15,.65)'; g.fillRect(X(z + 0.08), Y(S.belt - 0.13), 0.17 / XL * W, 7); } }
      if (S.bed) { g.beginPath(); g.moveTo(X(backZ - 0.03), y1); g.lineTo(X(backZ - 0.03), y0); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(0, Y(S.belt - 0.03), W, 4); g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, Y(S.belt - 0.24), W, 3);
      if (cargo === 'dump') { g.fillStyle = '#fff'; g.font = '800 30px "Saira Condensed", sans-serif'; g.textAlign = 'center'; g.save(); g.translate(X((front + end) / 2), Y(S.belt - 0.42)); if (0) g.scale(-1, 1); g.restore(); }
    }, { aniso: 8 });
    const paintM = this.paint = lite ? plain : dirty(std('#ffffff', 0.34, 0.2, { map: sideTex })); if (!lite) this.tex = sideTex;
    const zs = [], stp = lite ? 0.34 : 0.055; for (let z = sb; z < fz; z += stp) zs.push(z); zs.push(fz); for (const c of axles) for (const q of [-1, 1]) for (const e of lite ? [1, 0.7] : [1, 0.985, 0.92, 0.75]) zs.push(c + q * RA * e); zs.sort((a, b) => a - b);
    const ring = z => { const w = half(z), b = belt(z), y0 = sill(z), crown = (S.boxy ? 0.02 : 0.05) * smooth(fz, fz - 0.6, z), ym = clamp(lerp(S.sill, b, 0.42), y0 + 0.015, b - 0.12); return [[w * 0.985, y0], [w, ym], [w * 0.99, Math.max(ym + 0.01, b - 0.12)], [w * (S.boxy ? 0.985 : 0.955), b - 0.025], [w * (S.boxy ? 0.95 : 0.88), b + 0.006], [w * 0.45, b + crown * 0.8], [0, b + crown]]; };
    const P = [], U = [], I = [], deck = [], per = 16, spans = [[0, 4], [5, 11], [12, 15]];
    for (const z of zs) { const r = ring(z), full = [...r, ...r.slice(0, 6).reverse().map(([x, y]) => [-x, y])]; for (const [a, b, top] of [[0, 4, 0], [3, 9, 1], [9, 12, 0]]) for (let k = a; k <= b; k++) { const [x, y] = full[Math.min(k, 12)]; P.push(x, y, z); U.push((z - X0) / XL, top ? 0.985 : y / 1.9); } }
    for (let i = 0; i < zs.length - 1; i++) for (const [a, b] of spans) for (let k = a; k < b; k++) { const o = i * per + k; if (a === 5 && S.bed && zs[i] < backZ - 0.12 && zs[i + 1] < backZ - 0.02 && zs[i] > bz + 0.05 && k > 5 && k < 10) continue; (a === 5 && zs[i] < cowlZ - 0.1 && !(S.bed && zs[i] < backZ - 0.15) ? deck : I).push(o, o + per, o + 1, o + 1, o + per, o + per + 1); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); bg.setIndex([...I, ...deck]); bg.addGroup(0, I.length, 0); bg.addGroup(I.length, deck.length, 1); bg.computeVertexNormals(); this.deckMat = lite ? plain : dirty(std(col, 0.34, 0.2)); this.shell = add(bg, [paintM, this.deckMat]);

    // Nose and tail
    const face = back => canvasTex(512, 384, (g, W, T) => {
      const X = x => W / 2 + x / (HW * 2.02) * W, Y = y => T - y / 1.9 * T, rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(X(x), Y(y), w / (HW * 2.02) * W, h / 1.9 * T); }; g.fillStyle = col; g.fillRect(0, 0, W, T); if (S.clad) rect(-HW, S.sill + 0.2, HW * 2, 1, '#1c1f22'); if (S.twotone) rect(-HW, S.nose - 0.1, HW * 2, 0.4, '#e9e4d6');
      if (back) { if (!S.bed) { rect(-HW * 0.62, S.tail - 0.24, HW * 1.24, 0.012, 'rgba(0,0,0,.55)'); } else { rect(-HW * 0.86, S.tail - 0.02, HW * 1.72, 0.012, 'rgba(0,0,0,.6)'); rect(-0.12, S.tail - 0.12, 0.24, 0.07, '#1a1d20'); } return; }
      const gh = S.nose - S.sill, big = S.chrome || S.boxy ? 0.62 : 0.34, y = S.nose - (big > 0.5 ? 0.08 : 0.10), h = gh * big, w = HW * (S.style === 'offroad' ? 1.0 : 1.12); if (S.chrome) rect(-w / 2 - 0.03, y + 0.03, w + 0.06, h + 0.06, '#cfd3d6'); rect(-w / 2, y, w, h, '#0e1012');
      if (C.style === 'offroad') for (let i = 0; i < 7; i++) rect(-w / 2 + (i + 0.5) * w / 7 - 0.012, y, 0.05, h, col); else if (S.chrome) for (let i = 1; i < 4; i++) rect(-w / 2, y - h * i / 4 + 0.012, w, 0.024, '#cfd3d6'); else for (let i = 1; i < 5; i++) rect(-w / 2, y - h * i / 5, w, 0.008, '#3a3f44');
      if (big < 0.5) rect(-HW * 0.62, S.sill + 0.17, HW * 1.24, 0.12, '#0e1012');
    });
    const cap = (z, back) => { const r = ring(z), q = [...r, ...r.slice(0, 6).reverse().map(([x, y]) => [-x, y])], y0 = S.sill + (back ? 0.12 : 0.05); q[0] = [q[0][0], y0]; q[12] = [q[12][0], y0]; const p = [0, (y0 + r[6][1]) / 2, z + (back ? -0.02 : 0.03)], u = [0.5, p[1] / 1.9], ix = []; q.forEach(([x, y]) => { p.push(x, y, z); u.push(0.5 + (back ? -1 : 1) * x / (HW * 2.02), y / 1.9); }); for (let i = 1; i <= 13; i++) ix.push(0, i, i % 13 + 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return add(g, lite ? plain : dirty(std('#ffffff', 0.4, 0.15, { map: face(back) }))); };
    this.caps = [cap(fz, false), cap(sb, true)];
    const bump = S.chrome ? chrome : S.clad || S.boxy || cargo ? dark : plain, bh = S.chrome || S.boxy ? 0.2 : 0.17;
    const nw = half(fz) * 2 + (S.chrome || S.boxy ? 0.1 : 0.03), tw = half(sb) * 2 + (S.chrome || S.boxy ? 0.06 : 0.02), slim = S.chrome || S.boxy ? 0.05 : 0; add(box(nw, bh, 0.12, 0, S.sill + 0.06, fz - 0.01 + slim), bump, this.front); if (!cargo) add(box(tw, bh, 0.12, 0, S.sill + 0.13, bz + 0.015 - slim), bump, this.rear); if (!lite && !cargo) add(box(0.32, 0.15, 0.012, 0, S.bed || S.spare ? S.sill + 0.14 : S.tail - 0.36, S.bed || S.spare ? bz - 0.1 : bz - 0.03), std('#e9ebee', 0.5), this.rear, false);
    if (!lite) { for (const s of [-1, 1]) add(box(0.3, 0.07, 0.02, s * HW * 0.62, S.sill + 0.06, fz + 0.045 + slim), black, this.front, false); add(box(0.52, 0.12, 0.012, 0, S.sill + 0.06, fz + 0.052 + slim), std('#e9ebee', 0.5), this.front, false); }
    add(box(C.W * 0.66, 0.14, C.L * 0.86, 0, S.sill + 0.02, (fz + bz) / 2), black);

    // Lamps
    this.lampMat = std('#f4f7fa', 0.1, 0.1, { emissive: '#ffffff', emissiveIntensity: 0.35 }); this.brakeMat = std('#7a0d08', 0.25, 0, { emissive: '#ff1a08', emissiveIntensity: 0.3 });
    const round = C.style === 'offroad' || C.style === 'oldpickup', lx = half(fz) - (S.chrome || S.boxy ? 0.19 : 0.23), ly = S.nose - (S.boxy || S.chrome ? 0.20 : 0.10);
    for (const s of [-1, 1]) {
      if (round) { const g = new THREE.CylinderGeometry(0.105, 0.105, 0.05, lite ? 8 : 18); g.rotateX(Math.PI / 2); g.translate(s * lx, ly, fz + 0.02); add(g, this.lampMat, this.front, false); }
      else { const lw = S.chrome ? 0.26 : 0.40, lh = S.chrome ? 0.22 : 0.12, g = box(lw, lh, 0.07, 0, 0, 0); if (!S.boxy) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { if (p.getX(i) * s > 0) p.setXYZ(i, p.getX(i), p.getY(i) + 0.025, p.getZ(i) - 0.05); } } g.translate(s * lx, ly, fz + 0.012); add(g, this.lampMat, this.front, false); }
      const tz = cargo ? bz + 0.02 : bz - 0.012, tall = S.bed || C.style === 'suv' || C.style === 'wagon' || C.style === 'van' || S.boxy || cargo; add(box(tall ? 0.13 : 0.36, tall ? 0.3 : 0.13, 0.05, s * (cargo ? HW - 0.14 : half(bz) - (tall ? 0.075 : 0.19)), cargo ? 0.74 : S.tail - (tall ? 0.24 : 0.17), tz), this.brakeMat, this.rear, false);
    }

    // Cabin
    const wb = z => Math.min(half(z) * 0.93, HW - 0.07), rw = S.boxy || cargo ? HW - 0.13 : HW - (C.style === 'coupe' ? 0.33 : 0.27), st = [[cowlZ, belt(cowlZ) - 0.01, wb(cowlZ) * 0.96], [lerp(cowlZ, roofF, 0.55), lerp(belt(cowlZ), H, 0.6), lerp(wb(cowlZ), rw, 0.6)], [roofF, H - 0.045, rw], [lerp(roofF, roofR, 0.5), H, rw], [roofR, H - (S.boxy || S.bed || cargo ? 0.02 : 0.05), rw * 0.985], [lerp(roofR, backZ, 0.55), lerp(H - 0.05, belt(backZ), 0.5), lerp(rw, wb(backZ), 0.45)], [backZ, belt(backZ) - 0.01, wb(backZ) * 0.95]];
    const loft = (from, to, ins, m, sides, top) => { const p = [], ix = []; for (let i = from; i <= to; i++) { const [z, y, w] = st[i], b = belt(z) - 0.02, w0 = wb(z); p.push(w0 - ins, b, z, w - ins, y - ins, z, w * 0.5, y + 0.024 - ins, z, 0, y + 0.03 - ins, z, -w * 0.5, y + 0.024 - ins, z, -w + ins, y - ins, z, -w0 + ins, b, z); } for (let i = 0; i < to - from; i++) for (let k = 0; k < 6; k++) { if ((k === 0 || k === 5) ? !sides : !top) continue; const o = i * 7 + k; ix.push(o, o + 7, o + 1, o + 1, o + 7, o + 8); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return add(g, m, this.cabin); };
    loft(0, 6, 0.004, glass, true, true); const roof = loft(2, 4, -0.006, plain, false, true);
    for (const s of [-1, 1]) {
      const e = i => [s * (st[i][2] + 0.002), st[i][1], st[i][0]]; bar([s * wb(cowlZ) * 0.97, belt(cowlZ), cowlZ], e(2), 0.06, 0.055, plain); bar(e(2), e(3), 0.05, 0.05, plain); bar(e(3), e(4), 0.05, 0.05, plain); bar(e(4), [s * wb(backZ) * 0.96, belt(backZ), backZ], 0.07, 0.07, plain);
      // Door pillars, and the solid panel at the back
      const front = cowlZ - 0.12, wide = !S.bed && !cargo, mid = S.doors === 4 ? lerp(front, S.bed ? backZ : B + RA * 0.72, 0.5) : null, px = z => rw + 0.004; if (mid !== null) bar([s * wb(mid) * 1.0, belt(mid) - 0.02, mid], [s * px(mid), H - 0.02, mid + 0.02], 0.045, 0.10, black);
      if (wide) { const z1 = Math.max(roofR + (C.style === 'sedan' || C.style === 'coupe' ? 0.12 : 0.05), backZ + 0.2), z0 = Math.min(z1, roofR), q = new THREE.BufferGeometry(), yR = H - 0.03; q.setAttribute('position', new THREE.Float32BufferAttribute([s * (rw + 0.008), yR, z1, s * (rw + 0.006), st[4][1] - 0.01, z0 - 0.01, s * (wb(backZ) + 0.006), belt(backZ) - 0.01, backZ, s * (wb(z1 + 0.12) + 0.006), belt(z1) - 0.01, z1 + 0.12], 3)); q.setIndex([0, 1, 2, 0, 2, 3]); q.computeVertexNormals(); add(q, plain, this.cabin); }
      if (C.style === 'wagon' || C.style === 'suv' || C.style === 'van' || C.style === 'offroad') { const z = B + 0.42; bar([s * wb(z), belt(z) - 0.02, z], [s * (rw + 0.004), H - 0.02, z + 0.06], 0.045, 0.12, plain); }
      const big = C.kind === 'Truck'; add(box(big ? 0.12 : 0.17, big ? 0.24 : 0.12, 0.1, s * (HW + (big ? 0.14 : 0.06)), S.cowl + (big ? 0.18 : 0.08), cowlZ - 0.3), big ? black : plain, this.cabin); add(box(big ? 0.2 : 0.12, 0.03, 0.04, s * (HW - 0.02), S.cowl + 0.06, cowlZ - 0.3), black, this.cabin, false);
      if (S.rails) bar([s * (rw - 0.03), H + 0.055, roofF - 0.2], [s * (rw - 0.03), H + 0.05, roofR + 0.1], 0.03, 0.03, dark);
      // Arches
      for (const c of axles) { if (!lite) { const t = new THREE.TorusGeometry(RA + 0.01, S.flares ? 0.06 : 0.024, 6, 20, Math.PI); t.rotateY(Math.PI / 2); t.scale(S.flares ? 2.0 : 1.2, 1, 1); t.translate(s * (half(c) - (S.flares ? -0.02 : 0.012)), C.r, c); add(t, S.clad || S.flares ? dark : S.chrome ? chrome : plain); } const w = new THREE.CylinderGeometry(RA, RA, 0.4, lite ? 10 : 18, 1); w.rotateZ(Math.PI / 2); w.translate(s * (HW - 0.27), C.r + 0.02, c); add(w, lite ? black : new THREE.MeshBasicMaterial({ color: '#050607', side: THREE.BackSide }), this.body, false); }
      add(box(0.27, C.r * 0.7, 0.014, s * (HW - 0.17), C.r * 0.78, B - RA - 0.05), black);
    }

    // Load areas and extras
    const y0 = S.sill;
    if (S.bed) {
      const z0 = bz + 0.07, z1 = backZ - 0.09, L = z1 - z0, zc = (z0 + z1) / 2, fl = S.belt - 0.5, w = HW * 0.89, bedM = dark; add(box(w * 2 - 0.02, 0.03, L, 0, fl, zc), bedM); for (const s of [-1, 1]) add(box(0.03, 0.52, L, s * (w - 0.015), fl + 0.25, zc), bedM); add(box(w * 2, 0.52, 0.04, 0, fl + 0.25, z0), bedM); add(box(w * 2, 0.52, 0.04, 0, fl + 0.25, z1), bedM);
      if (!lite && C.style === 'pickup') { const t = add(box(w * 1.7, 0.36, 0.42, 0, S.belt - 0.13, z1 - 0.25), std('#b9bdc1', 0.3, 0.85)); t.name = 'toolbox'; }
      if (C.style === 'oldpickup') { const hay = std('#c9a64e', 0.95); for (const [x, z, y] of [[-0.42, z0 + 0.5, 0], [0.42, z0 + 0.55, 0], [-0.4, z0 + 1.25, 0], [0.42, z0 + 1.2, 0], [0.02, z0 + 0.85, 0.4]]) add(box(0.78, 0.4, 0.46, x, fl + 0.22 + y, z), hay); }
    }
    if (cargo) {
      add(box(0.9, 0.2, backZ - bz + 0.6, 0, C.r * 1.55, (backZ + bz) / 2 + 0.2), black); add(box(C.W - 0.1, 0.14, 0.1, 0, C.r + 0.12, bz + 0.03), dark, this.rear);
      const z1 = backZ - 0.16, z0 = bz + 0.03, zc = (z0 + z1) / 2, L = z1 - z0;
      if (cargo === 'box') {
        const fl = 1.0, hh = C.H - fl, tex = !lite && canvasTex(1024, 512, (g, W, T) => { g.fillStyle = '#f1f0ea'; g.fillRect(0, 0, W, T); g.fillStyle = col; g.fillRect(0, T * 0.74, W, T * 0.10); g.font = 'italic 900 150px "Saira Condensed", "Arial Narrow", sans-serif'; g.textAlign = 'center'; g.fillText('HILLTOP', W / 2, T * 0.42); g.font = '700 58px "Saira Condensed", "Arial Narrow", sans-serif'; g.fillStyle = '#23272c'; g.fillText('PARCEL SERVICE', W / 2, T * 0.62); g.fillStyle = 'rgba(0,0,0,.10)'; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 2, T); }); const sm = lite ? std('#efeee8', 0.5) : dirty(std('#ffffff', 0.5, 0.05, { map: tex })), pm = lite ? sm : dirty(std('#efeee8', 0.5, 0.05)); if (tex) this.tex2 = tex;
        const bx = new THREE.BoxGeometry(C.W, hh, L); const o = new THREE.Mesh(bx, [sm, sm, pm, dark, pm, pm]); o.position.set(0, fl + hh / 2, zc); o.castShadow = true; this.cabin.add(o); for (const s of [-1, 1]) { add(box(0.04, hh, 0.05, s * (HW - 0.01), fl + hh / 2, z0 - 0.01), steel, this.cabin); } for (let i = 1; i < 6; i++) add(box(C.W - 0.16, 0.012, 0.02, 0, fl + hh * i / 6, z0 - 0.012), steel, this.cabin, false);
      } else {
        const fl = 1.32, hh = 1.35, bedP = dirty(std('#3b3f45', 0.6, 0.35)), p = []; const q = (a, b, c, d) => p.push(...a, ...b, ...c, ...a, ...c, ...d), wl = HW - 0.12, wt = HW; const A = s => [[s * wl, fl, z0], [s * wl, fl, z1], [s * wt, fl + hh, z1 + 0.02], [s * wt, fl + hh, z0 - 0.02]]; q(...A(1)); q(...A(-1)); const [a, b, c, d] = A(1), [e, f, g, h] = A(-1); q(b, f, g, c); q(a, e, h, d); q(a, b, f, e); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); geo.computeVertexNormals(); add(geo, bedP, this.cabin);
        for (const s of [-1, 1]) { for (let i = 0; i <= 6; i++) { const z = lerp(z0, z1, i / 6); bar([s * (wl + 0.03), fl, z], [s * (wt + 0.03), fl + hh, z], 0.07, 0.07, bedP); } bar([s * (wt + 0.02), fl + hh, z0], [s * (wt + 0.02), fl + hh, z1], 0.1, 0.1, plain); }
        add(box(C.W, 0.08, 0.95, 0, fl + hh + 0.02, z1 + 0.42), plain, this.cabin);
        const coal = new THREE.PlaneGeometry(wt * 1.96, L, lite ? 3 : 12, lite ? 4 : 18); coal.rotateX(-Math.PI / 2); const cp = coal.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i) / wt, z = cp.getZ(i) / L * 2; cp.setY(i, fl + hh - 0.22 + 0.42 * Math.max(0, 1 - x * x * 0.9) * Math.max(0, 1 - z * z * 0.85) + (Math.abs(x) < 0.95 ? hash2(i, 3, 9) * 0.10 : 0)); } coal.translate(0, 0, zc); coal.computeVertexNormals(); add(coal, new THREE.MeshStandardMaterial({ color: '#0d0e10', roughness: 0.5, flatShading: true, envMap, envMapIntensity: 0.5 }), this.cabin);
        for (const s of [-1, 1]) { add(cyl(0.065, 0.065, 1.7, lite ? 6 : 12, s * (HW - 0.18), 2.15, backZ - 0.09), chrome, this.cabin); const t = new THREE.CylinderGeometry(0.27, 0.27, 0.85, lite ? 8 : 16); t.rotateX(Math.PI / 2); t.translate(s * (HW - 0.24), 0.78, F - 1.5); add(t, chrome); } for (const x of [-0.6, 0, 0.6]) add(box(0.12, 0.06, 0.08, x, H + 0.04, roofF - 0.05), std('#ff9a1f', 0.4, 0, { emissive: '#ff8a10', emissiveIntensity: 0.8 }), this.cabin, false);
      }
    }
    if (S.spare) { const t = new THREE.CylinderGeometry(C.r * 0.95, C.r * 0.95, 0.26, lite ? 10 : 22); t.rotateX(Math.PI / 2); t.translate(0.18, 1.12, bz - 0.17); add(t, black, this.rear); add(box(C.W * 0.62, 0.1, 0.12, 0, H + 0.08, roofF - 0.12), black, this.cabin); for (const x of [-0.42, -0.14, 0.14, 0.42]) add(box(0.2, 0.09, 0.03, x, H + 0.08, roofF - 0.045), this.lampMat, this.cabin, false); const g = new THREE.CylinderGeometry(0.06, 0.06, 0.62, 10); g.rotateZ(Math.PI / 2); g.translate(0, S.sill + 0.06, fz + 0.17); add(g, std('#9b1d14', 0.5), this.front); }
    if (S.snorkel && !lite) bar([HW + 0.01, S.hood - 0.05, F - 0.42], [HW - 0.06, H + 0.05, cowlZ - 0.1], 0.07, 0.07, black);
    if (S.stripe && !lite) for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(0.26, 1, 1, 16), p = g.attributes.position; const strip = (za, zb, f) => { const q = g.clone(), a = q.attributes.position; for (let i = 0; i < a.count; i++) { const z = lerp(za, zb, a.getY(i) + 0.5), x = a.getX(i) + s * 0.22; a.setXYZ(i, x, f(z) + 0.012, z); } q.computeVertexNormals(); add(q, std(col === '#eceae4' ? '#17315e' : '#efece4', 0.35, 0.1), this.body, false); }; strip(cowlZ, fz - 0.04, z => belt(z) + 0.05 * smooth(fz, fz - 0.6, z) * 0.95); strip(bz + 0.03, backZ, z => belt(z) + 0.05); void p; }
    if (S.spoiler) { add(box(C.W * 0.78, 0.03, 0.22, 0, S.tail + 0.17, bz + 0.16), plain, this.wing); for (const s of [-1, 1]) add(box(0.05, 0.14, 0.14, s * 0.55, S.tail + 0.09, bz + 0.17), plain, this.wing); }

    // Wheels
    const k = C.r / 0.325, ww = (C.kind === 'Truck' ? 0.28 : 0.21) / 0.224, tm = std('#17181a', 0.95), seg = lite ? 10 : 26, tyre = new THREE.LatheGeometry([[0.215, -0.1], [0.27, -0.112], [0.313, -0.1], [0.325, -0.075], [0.325, 0.075], [0.313, 0.1], [0.27, 0.112], [0.215, 0.1]].map(p => new THREE.Vector2(...p)), seg); tyre.rotateZ(Math.PI / 2); tyre.scale(ww, k, k);
    const old = C.style === 'oldpickup' || cargo, rimM = std(old ? '#dedbd2' : C.style === 'coupe' || C.style === 'offroad' ? '#2a2d31' : '#c3c7cb', 0.35, 0.6), rp = [new THREE.CylinderGeometry(0.216, 0.216, 0.17, lite ? 10 : 22, 1, true).rotateZ(Math.PI / 2)]; const spk = lite ? 0 : old ? 0 : 5; for (let i = 0; i < spk; i++) for (const d of [-0.13, 0.13]) rp.push(box(0.03, 0.2, 0.034, 0.06, 0.11, 0).rotateX(i / spk * Math.PI * 2 + d)); rp.push(new THREE.CylinderGeometry(old || lite ? 0.2 : 0.06, old || lite ? 0.2 : 0.06, 0.05, 14).rotateZ(Math.PI / 2).translate(old ? 0.03 : 0.055, 0, 0)); if (old) rp.push(new THREE.CylinderGeometry(0.075, 0.09, 0.08, 10).rotateZ(Math.PI / 2).translate(0.07, 0, 0)); const rimG = mergeGeos(rp); rimG.scale(ww, k, k);
    const tg = []; if (!lite && C.kind === 'Truck') for (let i = 0; i < 22; i++) for (const s of [-1, 1]) tg.push(box(0.10, 0.02, 0.045, s * 0.056, 0.329, 0).rotateX((i + (s > 0 ? 0.5 : 0)) / 22 * Math.PI * 2)); const treadG = tg.length ? mergeGeos(tg).scale(ww, k, k) : null;
    this.discMat = std('#6b6f74', 0.45, 0.8, { emissive: '#ff3a08', emissiveIntensity: 0 }); const disc = new THREE.CylinderGeometry(0.15 * k, 0.15 * k, 0.02, 16).rotateZ(Math.PI / 2);
    this.wheels = [0, 1, 2, 3].map(i => { const hub = new THREE.Group(), spin = new THREE.Group(), sd = i & 1 ? -1 : 1; hub.add(spin); add(tyre, tm, spin); if (treadG) add(treadG, tm, spin, false); const r = add(rimG, rimM, spin); r.scale.x = sd; if (!lite) add(disc, this.discMat, spin, false); if (cargo && i > 1) { const t2 = add(tyre, tm, spin); t2.position.x = -sd * 0.31; } this.root.add(hub); return { hub, spin }; });

    if (!lite) {
      this.cockpit(add, bar, black, hot, 0); this.inner.position.set(0, S.cowl + 0.21 - 1.17, cowlZ - 0.85 + 0.13); this.eye = [0.36, S.cowl + 0.21 - C.cg, cowlZ - 0.85]; this.hoodEye = [0, S.cowl + 0.13 - C.cg, cowlZ - 0.1];
      this.rest = [bg, ...this.caps.map(c => c.geometry), roof.geometry].map(g => ({ g, p: g.attributes.position.array.slice() }));
    }
  }
}
/* One flattened, low-detail copy for parked vehicles. Painted parts take their colour per copy. */
function parkedGeo(spec) {
  const m = new RoadModel(spec, 0, null, { lite: true }), list = [], mark = new Col(PAINTS[0][1]).getHexString(); m.pose({ p: [0, 0, 0], q: [0, 0, 0, 1], steer: 0, comp: [spec.sag, spec.sag, spec.sag, spec.sag], rot: [0, 0, 0, 0], v: 0 }, false, 0); m.root.updateMatrixWorld(true);
  m.root.traverse(o => { if (!o.isMesh) return; const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()); g.applyMatrix4(o.matrixWorld); const mt = Array.isArray(o.material) ? o.material[0] : o.material, n = g.attributes.position.count, c = new Float32Array(n * 3), k = mt.color, paint = k.getHexString() === mark; for (let i = 0; i < n; i++) paint ? c.set([2, 2, 2], i * 3) : c.set([k.r, k.g, k.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); list.push(g); });
  const g = mergeGeos(list); g.translate(0, spec.cg, 0); return g;
}
function makeModel(spec, paint, envMap, opts) { return spec.style ? new RoadModel(spec, paint, envMap, opts) : new CarModel(Math.min(paint, LIVERIES.length - 1), envMap, opts); }


// ------------------------------------------------------------------ the bridge to the Apex engine
ModelBase.prototype.dirty = function (m) { return m; }; // Apex Rally X has its own mud, laid over every car the same way
const ENG = { 4: 'i4', 6: 'v6t', 8: 'v8' };
let done = null;
export function registerMore(CLASSES, CARS) {
  if (done) return done;
  CLASSES.k_road = { ...CLASSES.ct, key: 'k_road', like: 'ct', name: 'Road Car', era: 'Everyday West Virginia' };
  CLASSES.k_truck = { ...CLASSES.pk, key: 'k_truck', like: 'pk', name: 'Truck', era: 'Working trucks' };
  let n = 0;
  for (const v of VEHICLES) {
    const cls = v.kind === 'Rally' ? 'r2' : v.kind === 'Truck' ? 'k_truck' : 'k_road', drive = v.fd >= 0.99 ? 'FWD' : v.fd <= 0.01 ? 'RWD' : 'AWD';
    const paint = PAINTS[(n * 3) % PAINTS.length][1];
    CARS.push({ name: v.name, cls, style: { pickup: 'pickup', oldpickup: 'pickup', offroad: 'pickup', box: 'van', dump: 'van', van: 'van', coupe: 'coupe', sedan: 'sedan', wagon: 'wagon', suv: 'suv' }[v.style] || 'hatch',
      colors: [v.style ? paint : '#f2f2f2', '#22262b', '#ffffff'], pattern: 'classic', num: 280 + n, rim: '#222222', more: 'rally', rallyId: v.id, paint: (n * 3) % PAINTS.length, desc: v.blurb, kind: v.kind, drive,
      own: { mass: Math.min(v.mass, 5200), kw: v.kw * (v.mass > 5200 ? 5200 / v.mass * 1.25 : 1), top: v.top[v.top.length - 1], grip: v.grip[0], drive, gears: v.top.length, engine: v.mass > 3000 ? 'i6d' : ENG[v.cyl] || 'i4', pitch: v.mass > 3000 ? 0.6 : 1, aero: v.df ? 0.15 : 0, antilag: !!v.launch, steer: v.mass > 3000 ? 0.82 : 1 } });
    n++;
  }
  return (done = { added: n });
}
export const isMoreCar = (def) => !!(def && def.more);
export function buildMoreCar(def, opts = {}) {
  const C = VEHICLES.find((v) => v.id === def.rallyId), M = makeModel(C, def.paint || 0, null, { envI: 1 });
  const root = new THREE.Group(), model = new THREE.Group(); root.add(model);
  const zmid = (C.front + C.rear) / 2, r = C.r, wb = C.wb;
  // Rally!! measures from the centre of mass; the Apex engine from the road, midway between the axles
  M.pose({ p: [0, 0, 0], q: [0, 0, 0, 1], steer: 0, comp: [C.sag, C.sag, C.sag, C.sag], rot: [0, 0, 0, 0], v: 0 }, false, 0);
  M.root.position.set(0, C.cg, -zmid); model.add(M.root);
  const wheels = [];
  for (let i = 0; i < 4; i++) { const { hub, spin } = M.wheels[i], front = i < 2, left = !(i & 1); model.add(hub); hub.position.set((left ? 1 : -1) * C.track, r, (front ? C.front : C.rear) - zmid); hub.userData.wheel = true; wheels.push({ pivot: hub, spin, front, left, baseY: r }); }
  M.root.traverse((o) => { if (o.isMesh) { o.castShadow = !opts.ghost; o.receiveShadow = !opts.ghost; } });
  if (M.inner) M.inner.visible = false;
  const cogH = C.cg, shift = ((opts.fwdBias ?? 0.5) - 0.5) * wb;
  model.position.set(0, -cogH, -shift);
  const pod = new THREE.Group(); pod.visible = false; model.add(pod);
  const headMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff6e0', emissiveIntensity: 0.8 });
  const tailMat = M.brakeMat || new THREE.MeshStandardMaterial({ color: '#3a0505', emissive: '#ff1a10', emissiveIntensity: 0.6 });
  if (opts.ghost) { const gm = new THREE.MeshBasicMaterial({ color: '#8fdcff', transparent: true, opacity: 0.26, depthWrite: false }); root.traverse((o) => { if (o.isMesh) { o.material = gm; o.castShadow = false; o.receiveShadow = false; } }); }
  return { root, model, wheels, pod, headMat, tailMat, details: 0, rearDetails: 0, fromRally: true,
    steer: M.steerW ? (a) => { M.steerW.rotation.z = -a; } : undefined, dash: M.steerW ? () => {} : undefined,
    dims: { L: C.L, W: C.W, H: C.H, r, tw: C.kind === 'Truck' ? 0.28 : 0.21, track: C.track * 2, wb, cogH, shift, frontZ: C.fz - zmid - shift, frontY: C.H * 0.42 - cogH } };
}
