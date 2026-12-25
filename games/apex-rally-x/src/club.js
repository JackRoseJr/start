// Apex Rally X: everything you keep between stages, from TurfWarRally, Street Illegal Rally and Wild & Wonderful!: credits,
// twelve teams with a perk each, nine kinds of tuning parts, set-up, paint, accessories and weapons for every vehicle, the
// warrants, and the county quilt. Produced by Jack Orville Rose Jr
import * as THREE from 'three/webgpu';
import { clamp, hashStr } from './util.js';

export const cr = (n) => Math.round(n).toLocaleString('en-US') + ' cr';
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const CREWS = [
  { id: 'fairway', team: 'Team Fairway', driver: 'Chip Shotwell', co: 'Penny Putter', c1: '#f4f4ee', c2: '#1f7a3a', perk: 'All-rounders: +5% credits, and tyre changes take 2 seconds less', credits: 1.05, tyre: 6 },
  { id: 'clippings', team: 'Clippings Racing', driver: 'Mo Lawnson', co: 'Edgar Edgington', c1: '#3a8f2a', c2: '#f2c230', perk: 'Groundskeepers: +6% grip in the wet and the mud', grip: { wet: 1.06 } },
  { id: 'bunker', team: 'Bunker Busters', driver: 'Sandy Trapp', co: 'Dune Wilder', c1: '#f6c453', c2: '#7a3a1e', perk: 'Sand specialists: +8% grip in desert country', grip: { desert: 1.08 } },
  { id: 'snowplough', team: 'Snowplough Pros', driver: 'Juha Grasskinen', co: 'Lars Lawnberg', c1: '#e3f2fd', c2: '#0d47a1', perk: 'Ice dancers: +8% grip on snow', grip: { snow: 1.08 } },
  { id: 'tarmac', team: 'Tarmac Tee Party', driver: 'Pierre Pelouse', co: 'Chloé Chipshot', c1: '#1a237e', c2: '#ffffff', perk: 'Asphalt artists: +5% grip on tarmac', grip: { tarmac: 1.05 } },
  { id: 'hedge', team: 'Hedge Fund Motorsport', driver: 'Holly Hedges', co: 'Rusty Blades', c1: '#b71c1c', c2: '#212121', perk: 'Bulletproof: 20% less damage from every hit', tough: 1.25 },
  { id: 'divot', team: 'Divot Dynamics', driver: 'Ingrid Iron', co: 'Petra Putt', c1: '#6a1b9a', c2: '#ffd400', perk: 'Big sponsor: +20% credits', credits: 1.2 },
  { id: 'backnine', team: 'Back Nine Brothers', driver: 'Bogey McDrift', co: 'Birdie McDrift', c1: '#1b5e20', c2: '#ff9800', perk: 'Early calls: pace notes arrive sooner', lead: 1.3 },
  { id: 'rough', team: 'Rough Riders', driver: 'Axel Mulch', co: 'Fern Hollis', c1: '#8d6e63', c2: '#263238', perk: 'Rough-road pros: 40% fewer punctures, +4% grip on gravel', puncture: 0.6, grip: { gravel: 1.04 } },
  { id: 'albatross', team: 'Albatross Autosport', driver: 'Kenji Kaddie', co: 'Mei Mashie', c1: '#ffffff', c2: '#d32f2f', perk: 'Night owls: brighter headlights and +3% grip after dark', grip: { night: 1.03 }, lights: 1.6 },
  { id: 'hedgerow', team: 'Hedgerow Privateers', driver: 'Hank Hedgerow', co: 'Greta Greenskeeper', c1: '#c0ca33', c2: '#33691e', perk: 'Underdogs: +10% credits, and tyre changes take half the time', credits: 1.1, tyre: 4 },
  { id: 'fullsend', team: 'Full Send Garage', driver: 'Clint Clippings', co: 'Divot Dan', c1: '#00bfa5', c2: '#ffeb3b', perk: 'Daredevils: +4% engine power, but 10% more damage', power: 1.04, tough: 0.9 },
];
export const MODS = [
  { id: 'engine', name: 'Engine or motor', cost: [1500, 3500, 7000], eff: ['+7% power, +3% top speed', '+14% power, +6% top speed', '+22% power, +10% top speed'] },
  { id: 'turbo', name: 'Turbo or overvolt kit', cost: [1800, 4000, 8000], eff: ['+8% power', '+16% power, slower to build', '+25% power, slowest to build'] },
  { id: 'drivetrain', name: 'Drivetrain', cost: [1200, 3000, 6000], eff: ['Loses 2% less power on the way to the wheels', '4% less', '6% less'] },
  { id: 'tires', name: 'Tyre compound', cost: [1000, 2500, 5000], eff: ['+3% grip', '+6% grip', '+9% grip'] },
  { id: 'suspension', name: 'Suspension', cost: [1200, 3000, 6000], eff: ['+15% travel, softer landings', '+30% travel', '+45% travel'] },
  { id: 'brakes', name: 'Brakes', cost: [800, 2000, 4000], eff: ['+12% braking', '+24% braking', '+36% braking'] },
  { id: 'weight', name: 'Weight reduction', cost: [1000, 2500, 5500], eff: ['−4% weight', '−8% weight', '−12% weight'] },
  { id: 'cooling', name: 'Brake cooling', cost: [700, 1600, 3200], eff: ['Brakes shed heat 20% faster', '40% faster', '65% faster'] },
  { id: 'armor', name: 'Skid plates and armour', cost: [900, 2200, 4500], eff: ['20% less damage', '31% less damage', '41% less damage'] },
];
export const ACCESSORIES = [
  { id: 'lights', name: 'Rally light pod', cost: 400, desc: 'Four lamps up front. Brighter night stages.' }, { id: 'lightbar', name: 'LED light bar', cost: 650, desc: 'A full-width roof bar. Brighter still.' },
  { id: 'rack', name: 'Roof rack and spare', cost: 600, desc: 'One more spare tyre on board.' }, { id: 'bullbar', name: 'Bull bar', cost: 500, desc: 'Tubular front guard, 5% less damage.' },
  { id: 'wing', name: 'Rear wing', cost: 900, desc: 'Looks fast. A little more grip at speed.' }, { id: 'snorkel', name: 'Snorkel', cost: 700, desc: 'For looks, and for deep puddles.' },
  { id: 'flag', name: 'Golf flag antenna', cost: 150, desc: 'A pin flag on a whip. Essential.' }, { id: 'beacon', name: 'Amber beacon', cost: 250, desc: 'A turning amber lamp, like a proper farm vehicle.' },
  { id: 'golfbag', name: 'Golf bag', cost: 180, desc: 'A full set of clubs strapped on the back.' }, { id: 'cooler', name: 'Cooler box', cost: 150, desc: 'Drinks for the service park.' },
  { id: 'mudflaps', name: 'Mud flaps', cost: 200, desc: 'Classic rally mud flaps.' }, { id: 'towhook', name: 'Tow hooks', cost: 120, desc: 'Red hooks front and rear.' }, { id: 'underglow', name: 'Underglow', cost: 800, desc: 'Neon under the chassis in your second colour.' },
];
export const PALETTE = ['#f4f4ee', '#111111', '#7a7f86', '#c62828', '#e53935', '#ff6f00', '#ffb300', '#ffd600', '#c0ca33', '#43a047', '#1b5e20', '#00897b', '#00bcd4', '#1e88e5', '#0d47a1', '#3949ab', '#6a1b9a', '#d81b60', '#f48fb1', '#8d6e63', '#5d4037', '#c8a96a', '#b0bec5', '#263238'];
const COLOUR = ['Cream', 'Black', 'Grey', 'Dark red', 'Red', 'Orange', 'Amber', 'Yellow', 'Lime', 'Green', 'Dark green', 'Teal', 'Cyan', 'Blue', 'Navy', 'Indigo', 'Purple', 'Magenta', 'Pink', 'Tan', 'Brown', 'Sand', 'Silver', 'Slate'];
export const SETUP = {
  gear: ['Gearing', [[-1, 'Short'], [-0.5, 'Shorter'], [0, 'Standard'], [0.5, 'Longer'], [1, 'Long']], 'Short pulls harder. Long goes faster flat out.'],
  diff: ['Differential', [['open', 'Open'], ['lsd', 'Limited slip'], ['locked', 'Locked']], 'Open turns in sharply. Locked finds grip anywhere but pushes wide.'],
  bias: ['Brake balance', [[-0.08, 'Rear'], [-0.04, 'Rearward'], [0, 'Standard'], [0.04, 'Forward'], [0.08, 'Front']], 'To the rear turns the car as you brake. To the front keeps it straight.'],
  steer: ['Steering', [[-1, 'Slow'], [0, 'Standard'], [1, 'Quick']], 'How fast the wheels answer.'],
  springs: ['Springs', [[-1, 'Soft'], [0, 'Standard'], [1, 'Stiff']], 'Soft for bumps, stiff for smooth roads.'],
};
export const PRESETS = { tarmac: ['Tarmac', { gear: 0.5, diff: 'lsd', bias: 0, steer: 1, springs: 1 }], gravel: ['Gravel', { gear: 0, diff: 'lsd', bias: 0, steer: 0, springs: 0 }], snow: ['Snow and ice', { gear: -0.5, diff: 'open', bias: -0.04, steer: 0, springs: -1 }], rough: ['Rough and jumps', { gear: -0.5, diff: 'locked', bias: 0.04, steer: -1, springs: -1 }] };
const STD = () => ({ gear: 0, diff: 'lsd', bias: 0, steer: 0, springs: 0 });

export class Club {
  constructor(store) { this.store = store; this.S = Object.assign({ bank: 1500, crew: 'fairway', cars: {}, law: { w: {}, runs: 0, away: 0, busts: 0, owed: 0 }, quilt: {} }, store.get('club', null) || {}); }
  save() { this.store.set('club', this.S); }
  car(name) { const c = this.S.cars[name] || (this.S.cars[name] = {}); c.mods = c.mods || {}; c.acc = c.acc || {}; c.owned = c.owned || {}; c.setup = Object.assign(STD(), c.setup); c.log = c.log || { km: 0, n: 0, top: 0, wins: 0 }; return c; }
  peek(name) { return this.S.cars[name] ? this.car(name) : { mods: {}, acc: {}, owned: {}, setup: STD(), log: { km: 0, n: 0, top: 0, wins: 0 } }; }
  get crew() { return CREWS.find((c) => c.id === this.S.crew) || CREWS[0]; }
  pay(n) { this.S.bank = Math.max(0, Math.round(this.S.bank + n)); }
  // a level every 15 km in the same vehicle, five at most: each adds 3% credits
  mastery(name) { const km = this.peek(name).log.km, lv = Math.min(5, Math.floor(km / 15)); return { lv, km, next: lv < 5 ? (lv + 1) * 15 : null, k: 1 + lv * 0.03 }; }
  tuned(name) { const c = this.S.cars[name]; return !!c && (Object.values(c.mods || {}).some((v) => v > 0) || Object.entries(Object.assign(STD(), c.setup)).some(([k, v]) => v !== STD()[k])); }
  // the class figures with this vehicle's parts on it. Rivals and par are always worked out from the figures without them
  figures(cls, name) { const m = this.peek(name).mods, su = this.peek(name).setup, lv = (k) => m[k] || 0, o = { ...cls }; o.kw = cls.kw * (1 + [0, 0.07, 0.14, 0.22][lv('engine')]) * (1 + [0, 0.08, 0.16, 0.25][lv('turbo')]) * (this.crew.power || 1); o.mass = cls.mass * (1 - 0.04 * lv('weight')) * (1 + 0.02 * lv('armor')); o.grip = cls.grip * (1 + 0.03 * lv('tires')); o.top = cls.top * (1 + [0, 0.03, 0.06, 0.1][lv('engine')]) * (1 + su.gear * 0.06); if (this.peek(name).acc.wing) o.aero = (cls.aero || 0) + 0.05; return o; }
  // the rest goes on the finished vehicle. where: which of tarmac, gravel, snow, wet, desert and night the stage is
  fit(veh, name, where) {
    const c = this.peek(name), lv = (k) => c.mods[k] || 0, su = c.setup, crew = this.crew, R = veh.R = veh._R0 = veh._R0 || veh.R; const r = veh.R = { ...R };
    if (!veh._g0) { veh._g0 = veh.grip; veh._k0 = [veh.k, veh.kF, veh.kR, veh.c, veh.travel, veh.brakeMax]; } let g = 1; for (const [k, v] of Object.entries(crew.grip || {})) if (where.has(k)) g *= v; veh.grip = veh._g0 * g;
    const sp = 1 + 0.18 * su.springs; veh.k = veh._k0[0] * sp; veh.kF = veh._k0[1] * sp; veh.kR = veh._k0[2] * sp; veh.c = veh._k0[3] * (1 + 0.05 * lv('suspension')) * Math.sqrt(sp); veh.travel = veh._k0[4] * (1 + 0.15 * lv('suspension')); veh.brakeMax = veh._k0[5] * (1 + 0.12 * lv('brakes'));
    r.eff = Math.min(0.99, (R.eff ?? 0.9) * (1 + 0.02 * lv('drivetrain') - 0.02 * su.gear)); r.brakeCap = R.brakeCap * (1 + 0.1 * lv('brakes')); r.brakeCool = (R.brakeCool ?? 1) * [1, 1.2, 1.4, 1.65][lv('cooling')]; r.biasF = clamp(R.biasF + su.bias, 0.4, 0.85); r.steerRate = R.steerRate * (1 + 0.2 * su.steer); const d = { open: 0.35, lsd: 1, locked: 2 }[su.diff] || 1; r.diffF = Math.min(0.9, R.diffF * d); r.diffR = Math.min(0.95, R.diffR * d); if (lv('turbo')) r.boostUp = (R.boostUp || 0.45) * (1 + 0.15 * lv('turbo'));
    r.damageSens = (R.damageSens ?? 1) / ([1, 1.25, 1.45, 1.7][lv('armor')] * (crew.tough || 1) * (c.acc.bullbar ? 1.05 : 1) * (1 + 0.08 * lv('suspension'))); veh.punctureRes = crew.puncture || 1; veh.spareMax = 2 + (c.acc.rack ? 1 : 0); veh.spares = Math.max(veh.spares, veh.spareMax);
  }
  lamps(name) { const a = this.peek(name).acc; return (this.crew.lights || 1) * (a.lights ? 1.35 : 1) * (a.lightbar ? 1.5 : 1); }
  // what a stage pays: by place if there were rivals, less without them
  stagePay(name, pos, clean) { const b = pos ? ([700, 500, 400, 320, 260, 220, 190, 160, 140, 120, 110, 100][pos - 1] || 90) + (clean ? 120 : 0) : 150 + (clean ? 50 : 0); return Math.round(b * (this.crew.credits || 1) * this.mastery(name).k); }
  logStage(name, km, top, won) { const l = this.car(name).log; l.km = +(l.km + km).toFixed(2); l.n++; l.top = Math.max(l.top, Math.round(top * 3.6)); if (won) l.wins++; }

  // ---------- the garage page ----------
  html(def, cls, o) {
    const n = def.name, c = this.peek(n), M = this.mastery(n), bank = this.S.bank, chip = (d, t, on, dis) => `<button class="chip${on ? ' on' : ''}"${dis ? ' disabled' : ''} ${d}>${t}</button>`;
    const mods = MODS.map((m) => { const lv = c.mods[m.id] || 0, next = m.cost[lv]; return `<div class="part"><div><b>${m.name}</b><small>${lv ? m.eff[lv - 1] : 'Standard'}${next ? ` <span>Next: ${m.eff[lv]}</span>` : ''}</small></div><span class="lv" aria-label="Level ${lv} of 3">${[1, 2, 3].map((k) => `<i class="${k <= lv ? 'on' : ''}"></i>`).join('')}</span>${next ? `<button class="chip" data-mod="${m.id}"${bank < next ? ' disabled' : ''}>${cr(next)}</button>` : '<em>Fully built</em>'}</div>`; }).join('');
    const acc = ACCESSORIES.map((a) => { const own = c.owned[a.id], on = c.acc[a.id]; return `<div class="part"><div><b>${a.name}</b><small>${a.desc}</small></div>${own ? chip(`data-acc="${a.id}"`, on ? 'Fitted' : 'Fit it', on) : `<button class="chip" data-acc="${a.id}"${bank < a.cost ? ' disabled' : ''}>${cr(a.cost)}</button>`}</div>`; }).join('');
    const sw = (k) => `<div class="swatches">${PALETTE.map((p, i) => `<button class="sw2${(c.paint || o.stock)[k] === p ? ' on' : ''}" data-paint="${k}" data-c="${p}" style="background:${p}" aria-label="${COLOUR[i]}" title="${COLOUR[i]}"></button>`).join('')}</div>`;
    return `<div class="bank"><b>${cr(bank)}</b><span>Finish stages, outrun the police and sew counties into the quilt to earn more.</span></div>
      <div class="lbl">In the garage</div><p class="gname"><b>${esc(n)}</b> <small>${M.lv ? `Mastery ${M.lv} of 5, +${M.lv * 3}% credits. ` : ''}${c.log.n ? `${c.log.n} stage${c.log.n > 1 ? 's' : ''}, ${c.log.km.toFixed(1)} km${M.next ? `. Next level at ${M.next} km` : ''}.` : 'Not driven yet. Pick another in the Car tab.'}</small></p>
      <div class="lbl">Tuning parts</div><div class="parts">${mods}</div>
      <div class="lbl">Set-up</div><div class="chips">${Object.entries(PRESETS).map(([k, p]) => chip(`data-preset="${k}"`, p[0], JSON.stringify(p[1]) === JSON.stringify({ gear: c.setup.gear, diff: c.setup.diff, bias: c.setup.bias, steer: c.setup.steer, springs: c.setup.springs }))).join('')}</div>
      ${Object.entries(SETUP).map(([k, [t, l, d]]) => `<p class="hint"><b>${t}.</b> ${d}</p><div class="chips">${l.map(([v, x]) => chip(`data-set="${k}" data-v="${v}"`, x, String(c.setup[k]) === String(v))).join('')}</div>`).join('')}
      <div class="lbl">Paint</div>${o.paintable ? `<p class="hint">Main colour</p>${sw(0)}<p class="hint">Second colour</p>${sw(1)}<div class="chips" style="margin-top:8px">${chip('data-paint="team"', 'Team colours')}${chip('data-paint="stock"', 'As it came', !c.paint)}</div>` : '<p class="hint">This one is a ready-made model and keeps the paint it came with.</p>'}
      <div class="lbl">Accessories</div><div class="parts">${acc}</div>
      <div class="lbl">Weapon</div><p class="hint">G, or RB on a controller, fires at the target boards beside the road. It never hits people, and it stays off while the police are out.</p><div class="chips">${[['', o.own ? `As built: ${o.own}` : 'None'], ...(o.own ? [['none', 'None']] : []), ...o.weapons.map((w) => [w, w[0].toUpperCase() + w.slice(1)])].map(([k, t]) => chip(`data-gun="${k}"`, t, (c.gun || '') === k)).join('')}</div>
      <div class="lbl">Team</div><div class="crews">${CREWS.map((t) => `<button class="crew${this.S.crew === t.id ? ' on' : ''}" data-crew="${t.id}"><i style="background:linear-gradient(135deg,${t.c1} 50%,${t.c2} 50%)"></i><span><b>${t.team}</b><small>${t.driver} and ${t.co}</small><small>${t.perk}</small></span></button>`).join('')}</div>`;
  }
  // a click on that page: returns what has to be redone ('car' = build the vehicle again, 'tune' = its figures) or null
  click(b, def, o) {
    const c = this.car(def.name), d = b.dataset; let r = null;
    if (d.mod) { const m = MODS.find((x) => x.id === d.mod), lv = c.mods[m.id] || 0, p = m.cost[lv]; if (!p || this.S.bank < p) return null; this.pay(-p); c.mods[m.id] = lv + 1; r = 'car'; }
    else if (d.acc) { const a = ACCESSORIES.find((x) => x.id === d.acc); if (c.owned[a.id]) c.acc[a.id] = !c.acc[a.id]; else { if (this.S.bank < a.cost) return null; this.pay(-a.cost); c.owned[a.id] = c.acc[a.id] = true; } r = 'car'; }
    else if (d.preset) { c.setup = { ...PRESETS[d.preset][1] }; r = 'car'; }
    else if (d.set) { c.setup[d.set] = isNaN(+d.v) ? d.v : +d.v; r = 'car'; }
    else if (d.paint) { if (d.paint === 'stock') delete c.paint; else if (d.paint === 'team') c.paint = [this.crew.c1, this.crew.c2]; else { c.paint = (c.paint || o.stock).slice(0, 2); c.paint[+d.paint] = d.c; } r = 'car'; }
    else if (d.gun != null) { c.gun = d.gun; r = 'car'; }
    else if (d.crew) { this.S.crew = d.crew; r = 'car'; }
    if (r) this.save(); return r;
  }

  // ---------- warrants: one a place ----------
  get wanted() { return Object.keys(this.S.law.w).length; }
  book(o) { // o: { id, place, stage, car, total, away, heat, pic }
    const B = this.S.law, had = B.w[o.id], first = o.away && !had; let better = false; B.runs++; const tow = Math.min(150, this.S.bank);
    if (o.away) { B.away++; if (!had || o.total > had.r) { better = !!had; B.w[o.id] = { r: o.total, n: o.stage, car: o.car, h: Math.floor(o.heat), pic: o.pic || '', d: Date.now() }; } this.pay(o.total); } else { B.busts++; this.pay(-tow); }
    B.owed = Object.values(B.w).reduce((a, q) => a + q.r, 0); this.save(); return { first, better, had, tow };
  }
  // ---------- the quilt ----------
  sew(county, road, medal, n) { const Q = this.S.quilt, q = Q[county], first = !q, o = q || (Q[county] = { m: 0, d: Date.now(), roads: [] }); if (!o.roads.includes(road)) o.roads.push(road); if (medal > o.m) { o.m = medal; o.best = road; } const k = Object.keys(Q).length; let paid = 0; if (first) { paid = k >= n ? 10000 : 250; this.pay(paid); } this.save(); return { first, paid, n: k }; }
}

// ---------- the quilt, drawn ----------
const CLOTH = [['#17592f', '#4c9560', '#dfe7d2'], ['#14315c', '#5b7fb0', '#ffd400'], ['#b92a18', '#dd6a50', '#f3e3c3'], ['#e3a600', '#ffd95c', '#8a4a10'], ['#a8386b', '#d982a8', '#fbe3ec'], ['#3d7f9f', '#8cc0d4', '#f1f6ef']];
const clothDefs = () => `<defs>${CLOTH.map((c, i) => [`<rect width="16" height="16" fill="${c[0]}"/><path d="M0 0h8v16H0z" fill="${c[1]}" opacity=".55"/><path d="M0 0h16v8H0z" fill="${c[1]}" opacity=".55"/>`, `<rect width="16" height="16" fill="${c[0]}"/><path d="M0 0L16 16H0z" fill="${c[1]}"/>`, `<rect width="16" height="16" fill="${c[0]}"/><circle cx="4" cy="4" r="2.1" fill="${c[2]}"/><circle cx="12" cy="12" r="2.1" fill="${c[2]}"/>`, `<rect width="16" height="16" fill="${c[0]}"/><path d="M8 0L16 8 8 16 0 8z" fill="${c[1]}"/><path d="M8 5L11 8 8 11 5 8z" fill="${c[2]}"/>`, `<rect width="16" height="16" fill="${c[1]}"/><path d="M0 4h16M0 12h16" stroke="${c[0]}" stroke-width="4"/><path d="M0 8h16" stroke="${c[2]}" stroke-width="1"/>`].map((b, j) => `<pattern id="q${i}${j}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(${[0, 0, 0, 0, 45][j]})">${b}</pattern>`).join('')).join('')}</defs>`;
const poly = (p) => { let d = ''; for (let i = 0; i < p.length; i += 2) d += (i ? 'L' : 'M') + p[i] + ' ' + p[i + 1]; return d + 'Z'; };
export function quiltSVG(W, Q, only) { // W: data/wvquilt.json; only: one county, for the result
  const fill = (co) => `url(#q${W.c[co].k}${hashStr(co) % 5})`, names = only ? [only] : Object.keys(W.c); let a = '', b = '', t = '', [x0, y0, x1, y1] = W.w;
  if (only) { const p = W.c[only].p; x0 = y0 = 1e9; x1 = y1 = -1e9; for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); } }
  for (const co of names) { const c = W.c[co], q = only || Q[co], d = poly(c.p); a += `<path class="co${q ? ' sewn' : ''}" data-co="${esc(co)}" d="${d}"${q ? ` style="fill:${fill(co)}"` : ''}><title>${esc(co)} County</title></path>`; if (q) b += `<path class="stitch" d="${d}"/>`; if (only) continue; t += `<text class="${q ? 'sewn' : ''}${co.length * 7.6 < c.l[0] * 2.5 ? '' : ' tight'}" x="${c.l[1]}" y="${c.l[2]}">${esc(co)}</text>`; if (q && q.m > 0) t += `<circle class="ring m${q.m}" cx="${c.l[1]}" cy="${c.l[2] + 17}" r="6"/>`; }
  const m = only ? 5 : 12; return `<svg class="quilt${only ? ' one' : ''}" viewBox="${x0 - m} ${y0 - m} ${x1 - x0 + m * 2} ${y1 - y0 + m * 2}" role="img" aria-label="${only ? esc(only) + ' County' : 'Map of West Virginia by county'}">${clothDefs()}<g>${a}</g><g>${b}</g><g>${t}</g></svg>`;
}

// ---------- accessories, on any vehicle: where the roof, nose and tail are is found by feeling for them ----------
export function fitAccessories(car, acc, col2) {
  const on = Object.keys(acc || {}).filter((k) => acc[k]); if (!on.length) return null; const has = (k) => acc[k], g = new THREE.Group(), d = car.dims, L = d.L, W = d.W, H = d.H, zf = (d.frontZ ?? L / 2) + (d.shift || 0), zr = zf - L, model = car.model; g.name = 'acc';
  car.root.updateMatrixWorld(true); const inv = model.matrixWorld.clone().invert(), ray = new THREE.Raycaster(), o = new THREE.Vector3(), v = new THREE.Vector3(), feel = (x, y, z, dx, dy, dz) => { o.set(x, y, z).applyMatrix4(model.matrixWorld); v.set(dx, dy, dz).transformDirection(model.matrixWorld); ray.set(o, v); const l = ray.intersectObject(model, true).filter((h) => { for (let q = h.object; q; q = q.parent) if (!q.visible || q === g) return false; return true; }); return l.length ? l[0].point.applyMatrix4(inv) : null; };
  const top = (x, z) => { const p = feel(x, H + 3, z, 0, -1, 0); return p ? p.y : null; }; let rz = zf - L * 0.55, ry = -1; for (let k = 0.3; k < 0.8; k += 0.05) { const y = top(0, zf - L * k); if (y != null && y > ry + 0.015) { ry = y; rz = zf - L * k; } } if (ry < 0) ry = H * 0.8;
  const nose = feel(0, clamp(H * 0.35, 0.25, 0.9), zf + 3, 0, 0, -1), tail = feel(0, clamp(H * 0.45, 0.3, 1.1), zr - 3, 0, 0, 1), nz = nose ? nose.z : zf, tz = tail ? tail.z : zr, deck = Math.min(top(0, tz + 0.25) ?? H * 0.6, ry), k = clamp(W / 1.4, 0.55, 1.6);
  const std = (color, r = 0.6, m = 0.1, e = {}) => new THREE.MeshStandardMaterial({ color, roughness: r, metalness: m, ...e }), black = std('#15171a'), chrome = std('#c9ccd1', 0.25, 0.9), lamp = std('#fffbe8', 0.2, 0, { emissive: '#fff2cc', emissiveIntensity: 1.2 }), sec = std(col2, 0.5, 0.1), red = std('#e53935', 0.4, 0.2), G = new THREE.Group(), out = { group: g, spin: null, mats: [] };
  const put = (geo, m, x, y, z, rx = 0, ryy = 0, rzz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ryy, rzz); q.castShadow = true; g.add(q); return q; }, box = (w, h, l, x, y, z, m, rx) => put(new THREE.BoxGeometry(w, h, l), m, x, y, z, rx), rod = (a, b, r, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = B.clone().sub(A), q = put(new THREE.CylinderGeometry(r, r, D.length(), 7), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return q; }; void G;
  if (has('lights')) { const y = Math.min(ry, top(0, nz - 0.35) ?? ry) + 0.12 * k, z = nz - 0.28; box(W * 0.62, 0.05, 0.08, 0, y - 0.09 * k, z, black); for (let i = 0; i < 4; i++) { const x = (i - 1.5) * W * 0.19; put(new THREE.CylinderGeometry(0.085 * k, 0.07 * k, 0.08, 14), black, x, y, z, Math.PI / 2); put(new THREE.CircleGeometry(0.074 * k, 16), lamp, x, y, z + 0.045); } }
  if (has('lightbar')) { box(W * 0.72, 0.09, 0.09, 0, ry + 0.09, rz + 0.18, black); box(W * 0.68, 0.055, 0.02, 0, ry + 0.09, rz + 0.235, lamp); for (const s of [-1, 1]) box(0.04, 0.08, 0.05, s * W * 0.3, ry + 0.03, rz + 0.18, black); }
  if (has('rack')) { const y = ry + 0.1, z = rz - 0.35, l = Math.min(1.1, L * 0.28); for (const s of [-1, 1]) box(0.04, 0.04, l, s * W * 0.33, y, z, black); for (const s of [-1, 0, 1]) box(W * 0.7, 0.035, 0.035, 0, y, z + s * l * 0.45, black); const t = put(new THREE.TorusGeometry(d.r * 0.72, d.r * 0.27, 8, 18), black, -W * 0.08, y + d.r * 0.27, z, Math.PI / 2); t.name = 'spare'; put(new THREE.CylinderGeometry(d.r * 0.42, d.r * 0.42, 0.06, 14), chrome, -W * 0.08, y + d.r * 0.27, z); box(0.17, 0.26, 0.11, W * 0.27, y + 0.15, z, std('#2e7d32')); }
  if (has('bullbar')) { const y0 = clamp(H * 0.16, 0.16, 0.5), y1 = clamp(H * 0.48, 0.42, 1.2), z = nz + 0.1; for (const s of [-1, 1]) rod([s * W * 0.27, y0, z], [s * W * 0.27, y1, z - 0.06], 0.028 * k, chrome); rod([-W * 0.27, y1, z - 0.06], [W * 0.27, y1, z - 0.06], 0.028 * k, chrome); rod([-W * 0.42, (y0 + y1) / 2, z], [W * 0.42, (y0 + y1) / 2, z], 0.028 * k, chrome); }
  if (has('wing')) { const y = Math.max(deck + 0.3 * k, ry * 0.86), z = tz + 0.18; for (const s of [-1, 1]) { rod([s * W * 0.3, deck - 0.05, z + 0.06], [s * W * 0.3, y, z], 0.02, black); box(0.025, 0.2 * k, 0.34 * k, s * W * 0.47, y, z, sec); } box(W * 0.94, 0.03, 0.3 * k, 0, y, z, sec, 0.14); }
  if (has('snorkel')) { const x = W * 0.46; rod([x, deck * 0.8, rz + 0.5], [x, ry + 0.12, rz + 0.22], 0.04 * k, black); box(0.11 * k, 0.1 * k, 0.15 * k, x, ry + 0.18, rz + 0.26, black); }
  if (has('flag')) { const x = -W * 0.38, y = deck + 1.35; rod([x, deck - 0.05, tz + 0.12], [x, y, tz + 0.05], 0.012, chrome); const f = put(new THREE.PlaneGeometry(0.4, 0.24), std('#e8202a', 0.8, 0, { side: THREE.DoubleSide }), x, y - 0.14, tz - 0.15, 0, Math.PI / 2); out.flag = f; }
  if (has('beacon')) { const x = -W * 0.22, q = new THREE.Group(); q.position.set(x, ry + 0.12, rz - 0.05); g.add(q); put(new THREE.CylinderGeometry(0.09, 0.1, 0.05, 14), black, x, ry + 0.03, rz - 0.05); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.13, 14), std('#ff9800', 0.2, 0, { emissive: '#ff8a00', emissiveIntensity: 1.6, transparent: true, opacity: 0.85 })), b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, 0.13), std('#ffffff', 0.2, 0.6, { emissive: '#ffd180', emissiveIntensity: 3 })); q.add(a, b); out.spin = q; }
  if (has('golfbag')) { const q = new THREE.Group(); q.position.set(-W * 0.26, deck * 0.72, tz - 0.1); q.rotation.x = -0.3; g.add(q); const a = (geo, m, x, y, z) => { const e = new THREE.Mesh(geo, m); e.position.set(x, y, z); e.castShadow = true; q.add(e); }; a(new THREE.CylinderGeometry(0.14, 0.12, 0.85, 14), sec, 0, 0.3, 0); a(new THREE.CylinderGeometry(0.146, 0.146, 0.06, 14), black, 0, 0.7, 0); for (let i = 0; i < 4; i++) { const x = (i % 2 - 0.5) * 0.1, z = i < 2 ? -0.04 : 0.05; a(new THREE.CylinderGeometry(0.011, 0.011, 0.3, 6), chrome, x, 0.84 + i * 0.02, z); a(new THREE.BoxGeometry(0.08, 0.035, 0.04), i ? chrome : black, x + 0.03, 0.99 + i * 0.02, z); } }
  if (has('cooler')) { const x = has('golfbag') ? W * 0.16 : 0, y = deck + 0.15, z = tz + 0.3; box(0.46, 0.28, 0.32, x, y, z, std('#1565c0', 0.5)); box(0.48, 0.06, 0.34, x, y + 0.17, z, std('#f5f5f5', 0.4)); box(0.18, 0.035, 0.035, x, y + 0.22, z, black); }
  if (has('mudflaps')) for (const w of car.wheels || []) if (!w.front && w.pivot) { const p = w.pivot.position; box((d.tw || 0.2) * 1.2, d.r * 1.1, 0.02, p.x, d.r * 0.85, p.z - d.r - 0.08, black); }
  if (has('towhook')) for (const [z, s] of [[nz + 0.02, 1], [tz - 0.02, -1]]) put(new THREE.TorusGeometry(0.06, 0.016, 6, 14), red, s * W * 0.25, clamp(H * 0.25, 0.2, 0.5), z, 0, Math.PI / 2);
  if (has('underglow')) { const c = new THREE.Color(col2); const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), r = x.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.6, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); const m = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), color: c.multiplyScalar(1.6), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), p = put(new THREE.PlaneGeometry(W * 1.7, L * 1.25), m, 0, 0.03, (nz + tz) / 2, -Math.PI / 2); p.castShadow = false; }
  model.add(g); out.update = (t) => { if (out.spin) out.spin.rotation.y = t * 7; if (out.flag) out.flag.rotation.y = Math.PI / 2 + Math.sin(t * 9) * 0.22; }; return out;
}

// the highest place along the middle of the roof, where a gun mount goes
export function roofOf(car) {
  const d = car.dims, zf = (d.frontZ ?? d.L / 2) + (d.shift || 0), model = car.model; car.root.updateMatrixWorld(true); const inv = model.matrixWorld.clone().invert(), ray = new THREE.Raycaster(), o = new THREE.Vector3(), v = new THREE.Vector3(0, -1, 0).transformDirection(model.matrixWorld); let y = -1, z = 0;
  for (let k = 0.3; k < 0.8; k += 0.06) { o.set(0, d.H + 3, zf - d.L * k).applyMatrix4(model.matrixWorld); ray.set(o, v); const h = ray.intersectObject(model, true)[0]; if (!h) continue; const p = h.point.applyMatrix4(inv).y; if (p > y + 0.015) { y = p; z = zf - d.L * k; } } return { y: y < 0 ? d.H * 0.8 : y, z };
}
