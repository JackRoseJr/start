// Keyboard (smoothed), gamepad (Mode 2) and touch sticks -> stick values.
export class Input {
  constructor() {
    this.keys = new Set();
    this.stick = { thr: 0, yaw: 0, pitch: 0, roll: 0 };
    this.k = { thr: 0, yaw: 0, pitch: 0, roll: 0 };
    this.thrAbs = null;      // absolute throttle from a gamepad/touch stick (Angle/Acro)
    this.source = 'keyboard';
    this.touch = { l: null, r: null, lv: [0, 0], rv: [0, 0] };
    this.pressed = [];       // one-shot actions this frame
    this.padPrev = [];
    addEventListener('keydown', (e) => {
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      if (!e.repeat) this.pressed.push({ key: e.key.toLowerCase(), shift: e.shiftKey, code: e.code });
      this.keys.add(e.code); this.source = 'keyboard';
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
  }
  bindTouch(left, right) {
    const bind = (el, side) => {
      const knob = el.querySelector('.knob');
      const set = (e) => {
        const r = el.getBoundingClientRect();
        let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1;
        const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
        this.touch[side + 'v'] = [x, -y];
        knob.style.transform = `translate(${x * r.width / 2 * 0.75}px,${y * r.height / 2 * 0.75}px)`;
        this.source = 'touch';
      };
      el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); this.touch[side] = e.pointerId; set(e); });
      el.addEventListener('pointermove', (e) => { if (this.touch[side] === e.pointerId) set(e); });
      const up = (e) => {
        if (this.touch[side] !== e.pointerId) return;
        this.touch[side] = null;
        // left stick keeps its throttle height in Angle/Acro, like a real radio; everything else springs back
        const keep = side === 'l' && this.holdThrottle;
        this.touch[side + 'v'] = keep ? [0, this.touch.lv[1]] : [0, 0];
        knob.style.transform = keep ? `translate(0px,${-this.touch.lv[1] * el.clientHeight / 2 * 0.75}px)` : '';
      };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    };
    bind(left, 'l'); bind(right, 'r');
  }
  // dt seconds; holdThrottle = Angle/Acro modes (throttle is a level, not a climb rate)
  update(dt, holdThrottle) {
    this.holdThrottle = holdThrottle;
    const K = this.keys, has = (...c) => c.some(x => K.has(x));
    const axis = (pos, neg) => (pos ? 1 : 0) - (neg ? 1 : 0);
    const tgt = {
      thr: axis(has('KeyW'), has('KeyS')),
      yaw: axis(has('KeyD'), has('KeyA')),
      pitch: axis(has('ArrowUp', 'KeyI'), has('ArrowDown', 'KeyK')),
      roll: axis(has('ArrowRight', 'KeyL'), has('ArrowLeft', 'KeyJ')),
    };
    // keys ramp in over ~0.2 s so a tap is a nudge, not a jolt
    for (const a in tgt) {
      const r = tgt[a] === 0 ? 7 : 4.5;
      this.k[a] += (tgt[a] - this.k[a]) * Math.min(1, dt * r);
      if (Math.abs(this.k[a]) < 0.002) this.k[a] = 0;
    }
    let s = { thr: this.k.thr, yaw: this.k.yaw, pitch: this.k.pitch, roll: this.k.roll };
    this.thrAbs = null;

    // gamepad (standard mapping, Mode 2)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = [...pads].find(p => p && p.connected);
    if (gp) {
      const dz = (v) => Math.abs(v) < 0.08 ? 0 : (v - Math.sign(v) * 0.08) / 0.92;
      const ax = gp.axes;
      const g = { thr: -dz(ax[1] || 0), yaw: dz(ax[0] || 0), roll: dz(ax[2] || 0), pitch: -dz(ax[3] || 0) };
      const any = Object.values(g).some(v => Math.abs(v) > 0.02);
      if (any) this.source = 'gamepad';
      if (this.source === 'gamepad') {
        const ex = (v) => v * (0.35 + 0.65 * v * v); // expo
        s = { thr: g.thr, yaw: ex(g.yaw), pitch: ex(g.pitch), roll: ex(g.roll) };
        if (holdThrottle) this.thrAbs = this.stickToThrottle(g.thr);
      }
      const btn = gp.buttons.map(b => b.pressed);
      const map = { 0: 'pad-a', 3: 'pad-y', 4: 'pad-lb', 5: 'pad-rb', 9: 'pad-start', 1: 'pad-b', 2: 'pad-x', 8: 'pad-back' };
      for (const i in map) if (btn[i] && !this.padPrev[i]) this.pressed.push({ key: map[i] });
      this.padHeld = { lt: gp.buttons[6]?.value || 0, rt: gp.buttons[7]?.value || 0 };
      this.padPrev = btn;
    } else this.padHeld = { lt: 0, rt: 0 };

    if (this.source === 'touch') {
      const [lx, ly] = this.touch.lv, [rx, ry] = this.touch.rv;
      s = { thr: ly, yaw: lx * Math.abs(lx), pitch: ry * (0.4 + 0.6 * Math.abs(ry)), roll: rx * (0.4 + 0.6 * Math.abs(rx)) };
      if (holdThrottle) this.thrAbs = this.stickToThrottle(ly);
    }
    this.stick = s;
    return s;
  }
  // centre of a self-centring stick = about hover; full up = full power
  stickToThrottle(y) { const h = this.hoverFrac ?? 0.4; return y >= 0 ? h + y * (1 - h) : h + y * h; }
  take() { const p = this.pressed; this.pressed = []; return p; }
}
