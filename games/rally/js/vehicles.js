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
