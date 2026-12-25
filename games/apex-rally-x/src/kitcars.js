// Apex Rally X: the garage the other rally games shared. 400 machines came with TurfWarRally, OffCourseRally,
// Street Illegal Rally and Wild & Wonderful!: golf carts, mowers, karts, side-by-sides, tractors, a century of cars,
// motorbikes, pedal bikes, balancers, hoverboards, tanks and the modern rally classes. Forty of the modern ones are the
// same cars Apex Rally already has, so those keep Apex's own bodies; the other 360 are built here by the kit's own
// builders (kit/*.js) and given the shape the Apex engine expects from a car, so the same physics, cameras, replays and
// ghosts drive them. Produced by Jack Orville Rose Jr
import * as THREE from 'three/webgpu';

const Kit = () => (typeof window !== 'undefined' && window.RallyKit) || {};
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ---- classes: [key, name, era, the Apex class whose springs and aero it borrows, style, engine sound]
const KCLS = [
  ['k_cart', 'Golf Cart', 'Fairway flyers', 'ka', 'hatch'], ['k_mower', 'Mower', 'Riding mowers', 'ka', 'pickup'], ['k_kart', 'Fun Kart', 'Karts from the shed', 'ka', 'hatch'],
  ['k_utv', 'Side-by-side', 'Long-travel fun', 'bg', 'trophy'], ['k_quad', 'Quad Bike', 'Four wheels, no doors', 'bg', 'trophy'], ['k_dune', 'Dune Buggy', 'Sand and air', 'bg', 'trophy'],
  ['k_scoot', 'Mobility Scooter', 'Tiny and determined', 'ka', 'hatch'], ['k_trac', 'Compact Tractor', 'Slow, heavy, unstoppable', 'fm', 'pickup'], ['k_works', 'Works Vehicle', 'Should be at work', 'vn', 'van'],
  ['k_kei', 'Mini Truck', 'Narrow and tall', 'kc', 'pickup'], ['k_tuk', 'Tuk-tuk', 'Three wheels', 'kc', 'van'], ['k_sled', 'Snowmobile', 'Ski and track', 'bg', 'hatch'], ['k_monster', 'Mini Monster', 'Enormous tyres', 'st', 'trophy'],
  ['k_early', 'Cars 1900-1929', 'Tall and thin-tyred', 'cl', 'sedan'], ['k_mid', 'Cars 1930-1954', 'Long wings, big lamps', 'cl', 'sedan'], ['k_late', 'Cars 1955-1970', 'Chrome, fins and power', 'mc', 'coupe'],
  ['k_moto', 'Classic Motorbike', 'Two wheels, no rider', 'mb', 'hatch'], ['k_pedal', 'Pedal Bike', 'Light and quiet', 'mb', 'hatch'], ['k_bal', 'Balancer', 'Turns on the spot', 'ka', 'hatch'], ['k_hov', 'Hoverboard', 'Some have wheels', 'ka', 'hatch'],
  ['k_tank', 'Tank', 'Tracks and a turret', 'wk', 'van'], ['k_arm', 'Carrier and Scout', 'Wheels or tracks', 'wk', 'van'], ['k_big', 'Artillery and Support', 'Long guns and lorries', 'wk', 'van'],
  ['k_r3', 'Rally3', 'The first rung', 'r2', 'hatch'], ['k_rx', 'Rallycross', 'Short, loud, sideways', 'r1', 'hatch'], ['k_raid', 'Rally Raid', 'Across the desert', 'tt', 'trophy'],
];
const GUEST = { 'Golf carts': 'k_cart', Mowers: 'k_mower', 'Go-karts': 'k_kart', 'Side-by-sides': 'k_utv', 'Quad bikes': 'k_quad', 'Dune buggies': 'k_dune', 'Mobility scooters': 'k_scoot', Tractors: 'k_trac',
  'Airport and works': 'k_works', 'Mini trucks': 'k_kei', 'Tuk-tuks': 'k_tuk', Snowmobiles: 'k_sled', 'Mini monster trucks': 'k_monster', Motorhomes: 'rv' };
const MODERN = { Rally1: 'r1', Rally2: 'r2', Rally3: 'k_r3', Rally4: 'r4', 'Group B': 'gb', 'Group A': 'ga', Rallycross: 'k_rx', 'Rally raid': 'k_raid', 'Trophy trucks': 'tt', Pickups: 'pk', SUVs: 'sv', Estates: 'wg', Supercars: 'sc', Electric: 'ev' };
// the kit's engine sounds, as the engines Apex Rally builds cylinder by cylinder: [engine, pitch]
const SOUND = { single: ['i3', 0.75], pedal: ['ev', 0.5], steam: ['i3', 0.5], moto2: ['i3', 1.5], twin: ['i3', 0.9], vtwin: ['i3', 0.8], ptwin: ['i3', 1.1], moto4: ['i4', 1.5], early4: ['i4', 0.7], four: ['i4', 1], six: ['v6t', 0.9],
  flat6: ['f4', 1], straight8: ['v8', 0.8], v8: ['v8', 1], v12: ['v10', 0.85], diesel: ['i4d', 0.8], electric: ['ev', 1.5], hover: ['ev', 2.2], jet: ['ev', 0.7] };

function classOf(s) {
  if (s.heavy) return /tanks/i.test(s.group) ? 'k_tank' : /carriers|vehicles|scouts/i.test(s.group) ? 'k_arm' : 'k_big';
  if (s.modern) return MODERN[s.group] || 'r2';
  if (s.guest) return GUEST[s.cat] || 'k_cart';
  if (s.body === 'moto') return 'k_moto'; if (s.body === 'bike') return 'k_pedal'; if (s.body === 'segway') return 'k_bal'; if (s.body === 'hover') return 'k_hov';
  return s.year < 1930 ? 'k_early' : s.year < 1955 ? 'k_mid' : 'k_late';
}

// Real-world figures to rally figures. Slow machines are sped up enough to be fun on a stage (a real golf cart does
// 25 km/h); anything already quick keeps its real numbers.
function figures(s) {
  const float = (s.f || []).includes('float');
  const mass = s.heavy ? Math.round(Math.min(4500, 600 + s.kg * 0.055 + (s.tons < 10 ? s.kg * 0.2 : 0))) : Math.round(Math.max(150, s.kg + (s.small ? 70 : 0)));
  const real = (s.hp || 1) * 745.7 / Math.max(60, s.kg), wkg = s.heavy ? 36 + Math.min(34, (s.hp / s.tons) * 0.6) : Math.max(real, 46 + 0.5 * real);
  const kmh = s.kmh || 60, top = clamp((kmh < 150 ? 62 + 0.6 * kmh : kmh) / 3.6, 18, 86);
  const drive = s.drive === 'fwd' ? 'FWD' : s.drive === 'rwd' ? 'RWD' : 'AWD';
  const [engine, pitch] = SOUND[s.sound] || SOUND.four;
  return { mass, kw: +(mass * wkg / 1000).toFixed(1), top: +top.toFixed(1), grip: clamp((s.grip || 0.95) * (float ? 0.9 : 1), 0.6, 1.2), drive, gears: clamp(s.gears || 4, 1, 7), engine, pitch,
    aero: s.modern ? undefined : 0, antilag: false, steer: s.heavy ? 0.85 : s.small ? 1.15 : 1 };
}

let registered = null;
// Adds the kit's classes and machines to the game's own lists. Safe to call once the kit scripts have run.
export function registerKit(CLASSES, CARS) {
  if (registered) return registered;
  const K = Kit(); const out = { added: 0, same: 0, ok: !!(K.CLASSIC_LIST && K.buildClassic) };
  registered = out; if (!out.ok) return out;
  for (const [key, name, era, like, style] of KCLS) { const b = CLASSES[like]; CLASSES[key] = { ...b, key, like, name, era, kitStyle: style }; }
  const have = new Set(CARS.map((c) => c.name));
  const list = [...K.CLASSIC_LIST.all, ...(K.HEAVY_LIST || [])];
  let num = 300;
  for (const s of list) {
    if (have.has(s.name)) { out.same++; continue; } // Apex Rally's own version of this car stays
    const cls = classOf(s), C = CLASSES[cls]; if (!C) continue;
    const f = figures(s), own = { ...f };
    if (f.aero === undefined) delete own.aero;
    // a modern rally car in an Apex class runs to that class's rules, so the field stays level
    const inApex = !cls.startsWith('k_') && cls !== 'rv';
    CARS.push({ name: s.name, cls, style: s.style || C.kitStyle || 'hatch', colors: [s.c1 || '#cccccc', s.c2 || '#333333', '#ffffff'], pattern: s.pattern || 'classic', num: s.num || num++, rim: '#222222',
      kit: s.id, heavy: !!s.heavy, year: s.year || 0, desc: s.desc || '', kind: s.kind || '', own: inApex ? null : own, drive: f.drive });
    have.add(s.name); out.added++;
  }
  return out;
}
export const isKitCar = (def) => !!(def && def.kit);
// a guest machine's shape lives in its own file (kit/vehicles/<id>.js): fetch it before the machine is built
export const kitLoad = (def) => { const K = Kit(); return def && def.kit && K.guestById && K.guestById[def.kit] && K.guestLoad ? K.guestLoad(def.kit) : Promise.resolve(); };
export const kitReady = (def) => { const K = Kit(); return !(def && def.kit && K.guestById && K.guestById[def.kit]) || !!(K.guestReady && K.guestReady(def.kit)); };
export const kitSpec = (id) => { const K = Kit(); return (K.CLASSIC_LIST && K.CLASSIC_LIST.all.find((s) => s.id === id)) || (K.HEAVY_LIST || []).find((s) => s.id === id) || null; };
// the class a car runs as: its class, with the car's own figures over the top
export const classFor = (def, CLASSES) => { const c = CLASSES[def.cls]; return def && def.own ? { ...c, ...def.own, key: c.like || c.key } : c.like ? { ...c, key: c.like } : c; };

// ---- materials: one set per car
const shared = {};
function materials(s, ghost) {
  if (ghost) { const gm = new THREE.MeshBasicMaterial({ color: '#8fdcff', transparent: true, opacity: 0.26, depthWrite: false }); return { all: gm, mat: () => gm, head: gm, tail: gm }; }
  const std = (color, roughness, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
  const sh = (k, f) => shared[k] || (shared[k] = f());
  const M = {
    paint: std(s.c1 || '#cccccc', s.heavy ? 0.8 : 0.42, s.heavy ? 0.1 : 0.25, { side: THREE.DoubleSide }), trim: std(s.c2 || '#333333', 0.55, 0.15, { side: THREE.DoubleSide }), accent: std(s.c2 || '#d1192a', 0.5, 0.1),
    chrome: sh('chrome', () => std('#d9dde2', 0.18, 1)), brass: sh('brass', () => std('#d2a544', 0.25, 1)), black: sh('black', () => std('#16181b', 0.7, 0.1)), rubber: sh('rubber', () => std('#17181a', 0.92, 0)),
    glass: sh('glass', () => std('#22323c', 0.06, 0.2, { transparent: true, opacity: 0.66, side: THREE.DoubleSide })), seat: sh('seat', () => std('#6b3a22', 0.65)), wood: sh('wood', () => std('#9a6a3a', 0.7)),
    white: sh('white', () => std('#f2f2ee', 0.8)), dark: sh('dark', () => std('#33363a', 0.5, 0.5)), glow: sh('glow', () => new THREE.MeshBasicMaterial({ color: '#35e0ff' })),
    head: std('#ffffff', 0.3, 0, { emissive: '#fff6e0', emissiveIntensity: 0.8 }), tail: std('#3a0505', 0.4, 0, { emissive: '#ff1a10', emissiveIntensity: 0.6 }),
  };
  let tread = null;
  if (s.tracked) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#2b2d30'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#15171a'; g.fillRect(0, 0, 64, 14); g.fillStyle = '#4a4d52'; g.fillRect(4, 20, 24, 26); g.fillRect(36, 20, 24, 26);
    tread = new THREE.CanvasTexture(c); tread.wrapS = tread.wrapT = THREE.RepeatWrapping; tread.colorSpace = THREE.SRGBColorSpace; M.track = new THREE.MeshStandardMaterial({ map: tread, roughness: 0.8, metalness: 0.3, side: THREE.DoubleSide }); }
  return { mat: (n) => M[n] || M.black, head: M.head, tail: M.tail, tread };
}

// Builds one kit machine in the shape buildCar gives: { root, model, wheels[4], pod, headMat, tailMat, dims, ... }
export function buildKitCar(def, opts = {}) {
  const K = Kit(), s = kitSpec(def.kit);
  const mats = materials(opts.paint ? { ...s, c1: opts.paint[0], c2: opts.paint[1] } : s, opts.ghost); // paint: a colour from the garage, or a police car
  const b = (s.heavy ? K.buildHeavy : K.buildClassic)(THREE, s, mats.mat);
  const root = new THREE.Group(), model = new THREE.Group(); root.add(model);
  const body = new THREE.Group(); model.add(body); body.add(b.body);
  b.body.traverse((o) => { if (o.isMesh) { o.castShadow = !opts.ghost; o.receiveShadow = !opts.ghost; } });
  const ws = b.wheels || [], real = ws.filter((w) => w.r > 0.02);
  const four = !s.small && !s.heavy && !s.tracked && real.length >= 4;
  const r = clamp(real.length ? real.reduce((a, w) => a + w.r, 0) / real.length : (s.wheelR || 0.2), 0.12, 0.7);
  const L = s.L, W = s.W, H = s.H;
  let zF = (s.WB || L * 0.6) / 2, zR = -zF, track = Math.max(0.62, W * 0.84);
  const wheels = [];
  if (four) {
    const fr = real.filter((w) => w.front), re = real.filter((w) => !w.front);
    if (fr.length && re.length) {
      zF = Math.max(...fr.map((w) => w.z)); zR = Math.min(...re.map((w) => w.z));
      const span = (l) => l.length > 1 ? Math.max(...l.map((w) => w.x)) - Math.min(...l.map((w) => w.x)) : 0;
      track = Math.max(0.62, (span(fr) + span(re)) / 2 || track);
    }
    const used = new Set();
    for (const front of [true, false]) for (const left of [true, false]) {
      // the outermost wheel at each corner drives the physics; any others (six-wheelers) ride with the body
      const c = real.filter((w) => w.front === front && (w.side > 0) === left && !used.has(w)).sort((a, q) => front ? q.z - a.z : a.z - q.z)[0];
      const pivot = new THREE.Group(); pivot.userData.wheel = true;
      if (c) { used.add(c); pivot.position.set(c.x, r, c.z); c.group.position.set(0, c.r - r, 0); pivot.add(c.group); wheels.push({ pivot, spin: c.spin, front, left, baseY: r }); }
      else { pivot.position.set((left ? 1 : -1) * track / 2, r, front ? zF : zR); wheels.push({ pivot, spin: new THREE.Group(), front, left, baseY: r }); }
      model.add(pivot);
    }
    for (const w of ws) if (!used.has(w) && !w.group.parent) body.add(w.group);
  } else {
    // bikes, balancers, hoverboards, three-wheelers and tracked machines: four unseen wheels do the driving, and the
    // machine's own wheels are turned and steered to match
    for (const w of ws) if (!w.group.parent) body.add(w.group);
    if (b.fork && !b.fork.parent) body.add(b.fork);
    if (real.length >= 2) { const zs = real.map((w) => w.z); if (Math.max(...zs) - Math.min(...zs) > 0.5) { zF = Math.max(...zs); zR = Math.min(...zs); } }
    for (const front of [true, false]) for (const left of [true, false]) {
      const pivot = new THREE.Group(); pivot.position.set((left ? 1 : -1) * track / 2, r, front ? zF : zR); pivot.visible = false; model.add(pivot);
      wheels.push({ pivot, spin: new THREE.Group(), front, left, baseY: r });
    }
  }
  const wb = Math.max(0.9, zF - zR), mid = (zF + zR) / 2;
  const cogH = def.cogH || clamp(0.16 + H * (s.heavy ? 0.16 : 0.2), 0.26, 1.0);
  const tw = clamp(r * 0.62, 0.1, 0.42);
  const shift = ((opts.fwdBias ?? 0.5) - 0.5) * wb;
  // the engine wants the origin midway between the axles
  body.position.z = -mid; for (const w of wheels) w.pivot.position.z -= mid;
  model.position.set(0, -cogH, -shift);
  const pod = new THREE.Group(); pod.visible = false; model.add(pod);
  const front = L / 2 + (s.zc || 0) - mid;
  const out = {
    root, model, wheels, pod, headMat: mats.head, tailMat: mats.tail, details: b.details || 0, rearDetails: b.rear || 0, fromKit: true, kit: b,
    dims: { L, W, H, r, tw, track, wb, cogH, shift, frontZ: front - shift, frontY: clamp(H * 0.42, 0.25, 1.4) - cogH },
  };
  if (!four || b.lean || b.steering || b.radar || b.hover || mats.tread) {
    // what moves on its own: free wheels, forks, a leaning frame, tracks, a radar dish
    const st = { travel: 0, lean: 0 }, baseY = -cogH;
    out.pose = (veh, dt, steer) => {
      const u = veh.speed || 0, k = 1 - Math.exp(-7 * dt); st.travel += u * dt;
      if (!four) {
        let sag = 0; for (const w of wheels) sag += w.pivot.position.y - r; model.position.y = baseY + sag / 4;
        for (const w of ws) { if (w.r > 0.02 && w.spin) w.spin.rotation.x = st.travel / w.r; if (w.front && !b.fork && !s.tracked && w.group) w.group.rotation.y = steer; }
        if (b.fork) b.fork.rotation.y = steer * 1.1;
      }
      if (b.lean) { const lat = clamp(u * u * Math.tan(steer) / wb, -9, 9), t = clamp(Math.atan(lat / 9.81) * b.lean, -0.75, 0.75); st.lean += (t - st.lean) * k; body.rotation.z = st.lean; }
      if (b.hover) body.position.y = 0.05 + Math.sin(st.travel * 0.4 + performance.now() * 0.004) * 0.02;
      if (b.crank && Math.abs(u) > 0.3) b.crank.rotation.x += Math.min(Math.abs(u) / 3.2, 11) * dt;
      if (b.steering) b.steering.rotation.z = -steer * 4;
      if (mats.tread) mats.tread.offset.y = (mats.tread.offset.y + u * dt * 5) % 1;
      if (b.radar) b.radar.rotation.y += dt * 1.6;
    };
  }
  return out;
}
