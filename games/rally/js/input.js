/* Controllers, steering wheels, keyboard and touch, merged into one set of driving inputs. */
const ACTIONS = [
  ['steer', 'Steer'], ['throttle', 'Throttle'], ['brake', 'Brake / reverse'], ['hand', 'Handbrake'],
  ['up', 'Shift up'], ['down', 'Shift down'], ['cam', 'Next view'], ['cam0', 'Default view'], ['back', 'Look back'], ['reset', 'Recover to road'], ['horn', 'Horn'], ['pause', 'Pause'],
];
const B = i => ({ k: 'b', i });
const DEFAULT_PAD = { steer: { k: 'a', i: 0, s: 1 }, throttle: B(7), brake: B(6), hand: B(1), up: B(5), down: B(4), cam: B(8), cam0: B(12), back: B(0), reset: B(2), horn: B(3), pause: B(9) };
const TAPS = ['up', 'down', 'cam', 'cam0', 'reset', 'horn', 'pause'];
const PAD_NAMES = {
  xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'Select', 'Start', 'L3', 'R3', 'D-pad up', 'D-pad down', 'D-pad left', 'D-pad right', 'Guide'],
  ps: ['Cross', 'Circle', 'Square', 'Triangle', 'L1', 'R1', 'L2', 'R2', 'Create', 'Options', 'L3', 'R3', 'D-pad up', 'D-pad down', 'D-pad left', 'D-pad right', 'PS', 'Touchpad'],
  nin: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', 'Minus', 'Plus', 'L3', 'R3', 'D-pad up', 'D-pad down', 'D-pad left', 'D-pad right', 'Home'],
};
const KEYS = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'stop', KeyS: 'stop', Space: 'hand',
  KeyE: 'up', KeyQ: 'down', KeyC: 'cam', KeyV: 'cam0', KeyH: 'horn', KeyR: 'reset', KeyB: 'back', Escape: 'pause', KeyP: 'pause',
};

const Input = {
  drive: { steer: 0, throttle: 0, brake: 0, hand: 0 }, look: [0, 0], lookBack: false,
  device: 'key', pad: null, padId: '', blocked: false, binds: {}, dead: 0.08, curve: 1.35, rumbleGain: 1,
  held: {}, prev: {}, events: [], menu: [], navT: 0, navDir: '', capture: null, touch: { steer: 0, gas: 0, stop: 0, hand: 0, on: false }, onDevice: null,

  init() {
    addEventListener('keydown', e => {
      if (e.target.matches && e.target.matches('input[type=text]')) return;
      const a = KEYS[e.code]; this.use('key');
      if (this.capture && e.code === 'Escape') { this.capture = null; e.preventDefault(); return; }
      if (a && !e.repeat) { this.held[a] = 1; if (TAPS.includes(a)) this.events.push(a); }
      if (game.driving() && (a || e.code === 'Tab')) e.preventDefault();
      else if (!game.driving()) {
        const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Escape: 'back' }[e.code]; if (m) { this.menu.push(m); e.preventDefault(); }
      }
    });
    addEventListener('keyup', e => { const a = KEYS[e.code]; if (a) this.held[a] = 0; });
    addEventListener('blur', () => { this.held = {}; });
    addEventListener('gamepadconnected', e => { this.use('pad', e.gamepad.id); game.toast(this.short(e.gamepad.id) + ' connected'); });
    addEventListener('gamepaddisconnected', e => { if (e.gamepad.id === this.padId) { game.toast('Controller disconnected'); this.pad = null; if (this.device === 'pad') { this.use('key'); if (game.driving()) game.pause(); } } });
    addEventListener('pointerdown', e => { if (e.pointerType === 'touch') this.use('touch'); });
    try { const f = document.featurePolicy || document.permissionsPolicy; if (f && f.allowsFeature && !f.allowsFeature('gamepad')) this.blocked = true; } catch (e) { /* not supported */ }
  },
  use(d, id) { if (id) this.padId = id; if (this.device !== d) { this.device = d; document.body.dataset.device = d; this.onDevice && this.onDevice(); } },
  short(id) { return (id || 'Controller').replace(/\(.*?\)/g, '').replace(/^[0-9a-f]{4}-[0-9a-f]{4}-/i, '').trim() || 'Controller'; },
  brand() { const i = this.padId; return /054c|dualsense|dualshock|playstation|^wireless controller/i.test(i) ? 'ps' : /057e|nintendo|joy-?con|switch/i.test(i) ? 'nin' : 'xbox'; },
  map() { const b = this.binds[this.padId]; if (!b) return DEFAULT_PAD; const m = Object.assign({}, b), used = i => Object.values(m).some(x => x && x.k === 'b' && x.i === i); for (const a in DEFAULT_PAD) if (!(a in m) && !used(DEFAULT_PAD[a].i)) m[a] = DEFAULT_PAD[a]; return m; },
  label(b) { if (!b) return 'Not set'; if (b.k === 'b') return (this.pad && this.pad.mapping !== 'standard') ? 'Button ' + (b.i + 1) : PAD_NAMES[this.brand()][b.i] || 'Button ' + (b.i + 1); if (this.pad && this.pad.mapping !== 'standard') return 'Axis ' + (b.i + 1); return ['Left stick', 'Left stick up/down', 'Right stick', 'Right stick up/down'][b.i] || 'Axis ' + (b.i + 1); },
  keyLabel: { steer: 'A / D or ← →', throttle: 'W or ↑', brake: 'S or ↓', hand: 'Space', up: 'E', down: 'Q', cam: 'C', cam0: 'V', reset: 'R', back: 'B', horn: 'H', pause: 'Esc or P' },
  prompt(a) { return this.device === 'pad' ? this.label(this.map()[a]) : this.keyLabel[a]; },

  val(p, b) {
    if (!b) return 0;
    if (b.k === 'b') { const x = p.buttons[b.i]; return x ? Math.max(x.value, x.pressed ? 0.001 + x.value : 0) || (x.pressed ? 1 : 0) : 0; }
    const v = p.axes[b.i] || 0; if (b.s) return v * b.s; return clamp((v - b.rest) / (b.end - b.rest), 0, 1);
  },
  shape(v) { const a = Math.abs(v); if (a < this.dead) return 0; return Math.sign(v) * Math.pow(Math.min(1, (a - this.dead) / (0.98 - this.dead)), this.curve); },

  findPad() {
    let list = []; try { list = navigator.getGamepads ? [...navigator.getGamepads()] : []; } catch (e) { this.blocked = true; return null; }
    list = list.filter(p => p && p.connected);
    let best = list.find(p => p.id === this.padId) || list[0] || null;
    for (const p of list) if (p.buttons.some(b => b.pressed) || p.axes.some((a, i) => Math.abs(a) > 0.6 && p.mapping === 'standard')) { best = p; if (this.device !== 'pad' || this.padId !== p.id) this.use('pad', p.id); }
    if (best && !this.padId) this.padId = best.id;
    return best;
  },

  poll(dt) {
    const p = this.pad = this.findPad(), d = this.drive, h = this.held, t = this.touch;
    if (p && this.capture) this.runCapture(p);
    let steer = 0, gas = 0, stop = 0, hand = 0; this.lookBack = !!h.back; this.look = [0, 0];
    if (p && !this.capture) {
      const m = this.map(), std = p.mapping === 'standard';
      steer = this.shape(this.val(p, m.steer)); gas = this.val(p, m.throttle); stop = this.val(p, m.brake); hand = this.val(p, m.hand);
      gas = gas < 0.03 ? 0 : gas; stop = stop < 0.03 ? 0 : stop;
      if (Math.abs(steer) > 0.25 || gas > 0.2 || stop > 0.2) this.use('pad', p.id);
      if (this.val(p, m.back) > 0.5) this.lookBack = true;
      if (std && p.axes.length > 3) { const x = p.axes[2], y = p.axes[3]; if (Math.hypot(x, y) > 0.25) this.look = [x, y]; }
      for (const a of TAPS) { const on = this.val(p, m[a]) > 0.5; if (on && !this.prev[a]) this.events.push(a); this.prev[a] = on; }
      // Menus always use the d-pad, stick, A and B
      const bt = i => p.buttons[i] && p.buttons[i].pressed, ax = p.axes[0] || 0, ay = p.axes[1] || 0;
      const dir = bt(12) || (std && ay < -0.6) ? 'up' : bt(13) || (std && ay > 0.6) ? 'down' : bt(14) || ax < -0.6 ? 'left' : bt(15) || ax > 0.6 ? 'right' : '';
      this.navT -= dt; if (dir !== this.navDir) { this.navDir = dir; if (dir) { this.menu.push(dir); this.navT = 0.38; } } else if (dir && this.navT <= 0) { this.menu.push(dir); this.navT = 0.11; }
      for (const [i, n] of [[0, 'ok'], [1, 'back'], [9, 'start']]) { const on = !!bt(i); if (on && !this.prev['m' + i]) this.menu.push(n); this.prev['m' + i] = on; }
      this.lastAny = p.buttons.some(b => b.pressed);
    }
    // Keyboard steering eases in, so taps give small corrections.
    const ks = (h.right ? 1 : 0) - (h.left ? 1 : 0), cur = this.kSteer || 0, rate = ks === 0 ? 7 : Math.sign(ks) !== Math.sign(cur) && cur ? 9 : 3.1;
    this.kSteer = cur + clamp(ks - cur, -rate * dt, rate * dt); this.kGas = (this.kGas || 0) + clamp((h.gas ? 1 : 0) - (this.kGas || 0), -9 * dt, 6 * dt); this.kStop = (this.kStop || 0) + clamp((h.stop ? 1 : 0) - (this.kStop || 0), -9 * dt, 5 * dt);
    if (Math.abs(this.kSteer) > Math.abs(steer)) steer = this.kSteer;
    gas = Math.max(gas, this.kGas, t.gas); stop = Math.max(stop, this.kStop, t.stop); hand = Math.max(hand, h.hand ? 1 : 0, t.hand); if (Math.abs(t.steer) > Math.abs(steer)) steer = t.steer;
    d.steer = clamp(steer, -1, 1); d.throttle = clamp(gas, 0, 1); d.brake = clamp(stop, 0, 1); d.hand = clamp(hand, 0, 1);
  },
  take() { const e = this.events, m = this.menu; this.events = []; this.menu = []; return { e, m }; },

  /* Remapping: watch for the first button press or big axis move. */
  startCapture(action, done) { const p = this.findPad(); this.capture = { action, done, base: p ? [...p.axes] : [], btn: p ? p.buttons.map(b => b.value) : [], wait: true, t: performance.now() }; },
  runCapture(p) {
    const c = this.capture; if (c.wait) { if (!p.buttons.some(b => b.pressed)) { c.wait = false; c.base = [...p.axes]; c.btn = p.buttons.map(b => b.value); } return; }
    if (performance.now() - c.t > 8000) { this.capture = null; c.done(null); return; }
    let got = null; const std = p.mapping === 'standard';
    if (c.action !== 'steer') { const i = p.buttons.findIndex((b, i) => b.pressed || b.value - (c.btn[i] || 0) > 0.6); if (i >= 0) got = B(i); }
    if (!got) p.axes.forEach((v, i) => { const dv = v - (c.base[i] || 0); if (Math.abs(dv) > 0.55 && !got) { if (c.action === 'steer') got = { k: 'a', i, s: Math.sign(dv) }; else { const end = Math.sign(v) || Math.sign(dv); got = { k: 'a', i, rest: !std ? -end : Math.abs(c.base[i]) < 0.3 ? 0 : c.base[i], end }; } } });
    if (got) { const m = JSON.parse(JSON.stringify(this.map())); if (got.k === 'b') for (const a in m) if (a !== c.action && m[a] && m[a].k === 'b' && m[a].i === got.i) m[a] = m[c.action] && m[c.action].k === 'b' ? m[c.action] : null; m[c.action] = got; this.binds[p.id] = m; this.capture = null; for (const a of [...TAPS, 'm0', 'm1', 'm9']) this.prev[a] = true; c.done(got); }
  },

  rumble(strong, weak, ms, trig = 0) {
    if (this.device !== 'pad' || !this.pad || this.rumbleGain <= 0) return; const now = performance.now(); const pri = strong + weak; if (now < (this.rumEnd || 0) - 25 && pri < (this.rumPri || 0)) return;
    this.rumEnd = now + ms; this.rumPri = pri; const g = this.rumbleGain, a = this.pad.vibrationActuator;
    try {
      if (a && a.playEffect) { const tr = trig > 0 && a.effects && a.effects.includes('trigger-rumble'); const q = a.playEffect(tr ? 'trigger-rumble' : 'dual-rumble', { duration: ms, startDelay: 0, strongMagnitude: clamp(strong * g, 0, 1), weakMagnitude: clamp(weak * g, 0, 1), leftTrigger: 0, rightTrigger: tr ? clamp(trig * g, 0, 1) : 0 }); if (q && q.catch) q.catch(() => {}); }
      else if (this.pad.hapticActuators && this.pad.hapticActuators[0]) this.pad.hapticActuators[0].pulse(clamp(Math.max(strong, weak) * g, 0, 1), ms);
    } catch (e) { /* no motors */ }
  },
};
