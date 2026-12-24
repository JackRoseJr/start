// Quadcopter: rigid-body physics with four motors, flight controller modes,
// battery, wind and ground effect. Body axes: +x right, +y up, -z forward.
import * as THREE from 'three';

const G = 9.80665;
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export const CRAFT = {
  cam: {
    name: 'Camera drone', mass: 0.895, arm: 0.175, propR: 0.12, tw: 2.7,
    I: [0.0052, 0.0094, 0.0050], tau: 0.05, kQ: 0.016, cd: [0.020, 0.045, 0.026],
    rotorDrag: 0.30, wh: 77, cells: 4, vmax: [15, 21], tilt: [25, 35], vz: [5, 6], vdn: [4, 6],
    rate: { kp: 14, ki: 3, kd: 0.18 }, att: 7.5, yawRate: 100, acroRate: 300, fpvTilt: 0,
    note: '895 g, 2.7 : 1 thrust to weight, 77 Wh. Holds position when you let go.',
  },
  fpv: {
    name: '5-inch FPV', mass: 0.65, arm: 0.155, propR: 0.0635, tw: 6.5,
    I: [0.0016, 0.0028, 0.0017], tau: 0.022, kQ: 0.012, cd: [0.018, 0.04, 0.022],
    rotorDrag: 0.12, wh: 28.9, cells: 6, vmax: [18, 26], tilt: [35, 50], vz: [7, 9], vdn: [5, 7],
    rate: { kp: 28, ki: 5, kd: 0.25 }, att: 10, yawRate: 220, acroRate: 670, fpvTilt: 25,
    note: '650 g, 6.5 : 1 thrust to weight, 6S 1300 mAh. Flown in Acro by most pilots.',
  },
};
export const MODES = ['Normal', 'Sport', 'Angle', 'Acro'];

export class Drone {
  constructor(spec) {
    this.setSpec(spec);
    this.pos = v3(); this.vel = v3(); this.q = new THREE.Quaternion(); this.w = v3(); // body rates
    this.motor = [0, 0, 0, 0]; // rotor speed fraction 0..1
    this.mode = 0; this.armed = false; this.landed = true; this.crashed = null;
    this.home = v3(); this.homeYaw = 0;
    this.rInt = v3(); this.vInt = v3(); this.prevErr = v3();
    this.throttleHold = 0; // Angle/Acro keyboard throttle
    this.auto = null; // 'takeoff' | 'land' | 'rth'
    this.energy = spec.wh; this.temp = -6; this.rho = 1.3;
    this.wind = v3(); this.windBase = 5; this.windDir = v3(-0.93, 0, 0.36); // blowing toward WSW (from ENE)
    this.t = 0; this.thrust = 0; this.gimbal = -12; this.powerNow = 0;
    this.ge = 1; this.agl = 0; this.groundY = 0;
  }
  setSpec(spec) {
    this.spec = spec;
    this.Tmax = spec.mass * G * spec.tw / 4;
    this.a = spec.arm / Math.SQRT2;
  }
  reset(p, yaw) {
    this.pos.copy(p); this.vel.set(0, 0, 0); this.w.set(0, 0, 0);
    this.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    this.motor.fill(0); this.armed = false; this.landed = true; this.crashed = null; this.auto = null;
    this.rInt.set(0, 0, 0); this.vInt.set(0, 0, 0); this.prevErr.set(0, 0, 0);
    this.home.copy(p); this.homeYaw = yaw; this.cap = this.spec.wh * this.coldFactor(); this.energy = this.cap; this.throttleHold = 0;
    this.gimbal = -12;
  }
  coldFactor() { return this.temp >= 15 ? 1 : Math.max(0.62, 1 - (15 - this.temp) * 0.012); }
  get battery() { return Math.max(0, this.energy / (this.cap || this.spec.wh)); }
  get voltage() {
    const soc = this.battery, c = this.spec.cells;
    const ocv = 3.3 + 0.9 * soc - 0.25 * Math.exp(-soc * 14) + 0.1 * soc * soc; // per cell
    const sag = this.powerNow / (c * 3.7) * 0.012 * (1 + Math.max(0, -this.temp) * 0.02);
    return c * Math.max(3.0, ocv - sag);
  }
  yaw() { const f = v3().set(0, 0, -1).applyQuaternion(this.q); return Math.atan2(-f.x, -f.z); } // 0 = north, + = left (CCW)
  heading() { let h = -this.yaw() * 180 / Math.PI; return (h % 360 + 360) % 360; } // compass degrees

  // env: { groundAt(x,z)->{y, water}, collide(x,y,z)->hit|null, temp, wind }
  // input: { thr, yaw, pitch, roll } in -1..1 (pitch +1 = forward)
  step(dt, input, env) {
    if (this.crashed) { this.motor.fill(0); this.powerNow = 0; return; }
    const s = this.spec, I = s.I;
    this.t += dt;
    // air density from altitude and the season's temperature
    const Tk = 273.15 + this.temp - 0.0065 * Math.max(this.pos.y, 0);
    const p = 101325 * Math.pow(1 - 2.25577e-5 * Math.max(this.pos.y, 0), 5.25588);
    this.rho = p / (287.05 * Tk);
    const rhoR = this.rho / 1.225;

    // ground under the drone
    const gnd = env.groundAt(this.pos.x, this.pos.z);
    this.groundY = gnd.y; this.agl = this.pos.y - gnd.y;

    // wind: log profile over snow + gusts
    const z = Math.max(this.agl, 0.5);
    const prof = Math.log(z / 0.01) / Math.log(10 / 0.01);
    const tt = this.t;
    const gust = 0.28 * this.windBase * (Math.sin(tt * 0.71) * 0.5 + Math.sin(tt * 1.93 + 1.3) * 0.3 + Math.sin(tt * 4.1 + 0.4) * 0.2);
    const sw = this.windBase * Math.min(prof, 1.9) + gust;
    this.wind.copy(this.windDir).multiplyScalar(sw);
    this.wind.y = 0.15 * this.windBase * Math.sin(tt * 1.37 + 2.0) * Math.min(1, this.agl / 20);

    const R = new THREE.Matrix4().makeRotationFromQuaternion(this.q);
    const up = v3().setFromMatrixColumn(R, 1);

    // ---- flight controller ----
    let Tcol, wd = v3();
    const mode = this.mode;
    const gps = mode <= 1 || this.auto;
    const ws = gps ? (this.auto ? 0 : mode) : 0;
    if (!this.armed) { Tcol = 0; }
    else if (gps) {
      // desired velocity in the heading frame
      const yaw = this.yaw();
      let vd = v3();
      let yawCmd = input.yaw;
      if (this.auto === 'takeoff') { vd.set(0, 2.0, 0); if (this.agl > 1.2) this.auto = null; }
      else if (this.auto === 'land') { vd.set(0, -(this.agl > 8 ? 3 : 1.2), 0); }
      else if (this.auto === 'rth') { vd = this.rthVelocity(env); yawCmd = 0; }
      else {
        const vmax = s.vmax[ws];
        const fx = input.roll * vmax, fz = -input.pitch * vmax;
        vd.set(fx * Math.cos(yaw) + fz * Math.sin(yaw), 0, -fx * Math.sin(yaw) + fz * Math.cos(yaw));
        vd.y = input.thr > 0 ? input.thr * s.vz[ws] : input.thr * s.vdn[ws];
        // vision sensor style floor: slow descent near the ground
        if (this.agl < 4 && vd.y < 0) vd.y *= Math.max(0.3, this.agl / 4);
      }
      const ev = v3().subVectors(vd, this.vel);
      this.vInt.addScaledVector(ev, dt); this.vInt.clampLength(0, 4);
      const acc = v3(ev.x * 2.2 + this.vInt.x * 0.7, ev.y * 3.2 + this.vInt.y * 1.2, ev.z * 2.2 + this.vInt.z * 0.7);
      const tilt = s.tilt[ws] * Math.PI / 180;
      const hmax = Math.tan(tilt) * G;
      const hl = Math.hypot(acc.x, acc.z); if (hl > hmax) { acc.x *= hmax / hl; acc.z *= hmax / hl; }
      acc.y = Math.max(-0.7 * G, Math.min(acc.y, 1.2 * G));
      const want = v3(acc.x, acc.y + G, acc.z);
      const zd = want.clone().normalize();
      Tcol = s.mass * want.length() / Math.max(0.5, up.dot(zd)) * (1 / Math.max(0.6, this.ge * rhoR)) ;
      this.attitudeTo(zd, -yawCmd * s.yawRate * Math.PI / 180, R, wd);
    } else if (mode === 2) {
      // Angle: stick -> tilt, throttle -> collective
      const tilt = s.tilt[1] * Math.PI / 180;
      const yaw = this.yaw();
      const fx = input.roll * Math.tan(tilt), fz = -input.pitch * Math.tan(tilt);
      const zd = v3(fx * Math.cos(yaw) + fz * Math.sin(yaw), 1, -fx * Math.sin(yaw) + fz * Math.cos(yaw)).normalize();
      Tcol = this.throttleCurve(input) * this.Tmax * 4;
      this.attitudeTo(zd, -input.yaw * s.yawRate * Math.PI / 180, R, wd);
    } else {
      // Acro: stick -> body rates (Betaflight-like super rate)
      const rc = (x) => { const r = s.acroRate * Math.PI / 180, sr = 0.7; return x * r * 0.3 / (1 - Math.abs(x) * sr); };
      // stick forward = nose down (-x), right = roll right (-z), yaw right (-y)
      wd.set(-rc(input.pitch), -rc(input.yaw), -rc(input.roll));
      Tcol = this.throttleCurve(input) * this.Tmax * 4;
    }

    // ---- rate controller -> torques ----
    const ew = v3().subVectors(wd, this.w);
    this.rInt.addScaledVector(ew, dt); this.rInt.clampLength(0, 2);
    const de = v3().subVectors(ew, this.prevErr).divideScalar(dt); this.prevErr.copy(ew);
    const k = s.rate;
    const tau = v3(
      I[0] * (k.kp * ew.x + k.ki * this.rInt.x + k.kd * de.x * 0.02),
      I[1] * (k.kp * 0.8 * ew.y + k.ki * this.rInt.y),
      I[2] * (k.kp * ew.z + k.ki * this.rInt.z + k.kd * de.z * 0.02));

    // ---- mixer (X frame) ----
    const a = this.a, kQ = s.kQ, Tm = this.Tmax;
    let T = [
      Tcol / 4 + tau.x / (4 * a) + tau.z / (4 * a) - tau.y / (4 * kQ), // FR (ccw)
      Tcol / 4 + tau.x / (4 * a) - tau.z / (4 * a) + tau.y / (4 * kQ), // FL (cw)
      Tcol / 4 - tau.x / (4 * a) - tau.z / (4 * a) - tau.y / (4 * kQ), // RL (ccw)
      Tcol / 4 - tau.x / (4 * a) + tau.z / (4 * a) + tau.y / (4 * kQ), // RR (cw)
    ];
    if (this.armed) {
      const mx = Math.max(...T), mn = Math.min(...T);
      if (mx > Tm) { const d = mx - Tm; T = T.map(t => t - d); }
      if (Math.min(...T) < Tm * 0.03) { const d = Tm * 0.03 - Math.min(...T); T = T.map(t => t + d); }
    }
    // battery limits available thrust as it sags; empty battery = forced descent
    const avail = this.battery > 0.0 ? Math.min(1, 0.72 + this.voltage / (this.spec.cells * 4.2) * 0.3) : 0.35;
    const motorK = Math.exp(-dt / s.tau);
    let thrustSum = 0, power = 0;
    const Tact = [0, 0, 0, 0];
    // ground effect (Cheeseman & Bennett)
    const zr = Math.max(this.agl, s.propR * 1.1);
    this.ge = Math.min(1.35, 1 / (1 - (s.propR / (4 * zr)) ** 2));
    for (let i = 0; i < 4; i++) {
      const cmd = this.armed ? Math.sqrt(Math.max(0, Math.min(T[i], Tm)) / Tm) * avail : 0;
      this.motor[i] = cmd + (this.motor[i] - cmd) * motorK;
      const ti = Tm * this.motor[i] ** 2 * rhoR * this.ge;
      Tact[i] = ti; thrustSum += ti;
      power += Math.pow(ti, 1.5) / Math.sqrt(2 * this.rho * Math.PI * s.propR ** 2) / 0.55;
    }
    this.thrust = thrustSum;
    this.powerNow = power + (this.armed ? 9 : 2);
    this.energy -= this.powerNow * dt / 3600;

    // ---- forces ----
    const F = v3().copy(up).multiplyScalar(thrustSum);
    F.y -= s.mass * G;
    const vrel = v3().subVectors(this.vel, this.wind);
    const Rinv = R.clone().transpose();
    const vb = vrel.clone().applyMatrix4(Rinv);
    const spin = (this.motor[0] + this.motor[1] + this.motor[2] + this.motor[3]) / 4;
    const Fb = v3(
      -s.rotorDrag * spin * vb.x - 0.5 * this.rho * s.cd[0] * Math.abs(vb.x) * vb.x,
      -0.5 * this.rho * s.cd[1] * Math.abs(vb.y) * vb.y,
      -s.rotorDrag * spin * vb.z - 0.5 * this.rho * s.cd[2] * Math.abs(vb.z) * vb.z);
    F.add(Fb.applyMatrix4(R));
    // torques from motors
    const M = v3(
      a * (Tact[0] + Tact[1] - Tact[2] - Tact[3]),
      -kQ * (Tact[0] + Tact[2] - Tact[1] - Tact[3]),
      a * (Tact[0] + Tact[3] - Tact[1] - Tact[2]));
    M.addScaledVector(this.w, -0.0025 * (1 + spin)); // aerodynamic rate damping
    // gyroscopic term
    const Iw = v3(I[0] * this.w.x, I[1] * this.w.y, I[2] * this.w.z);
    M.sub(v3().crossVectors(this.w, Iw));

    if (this.landed && (!this.armed || thrustSum < s.mass * G * 0.98)) {
      this.vel.set(0, 0, 0); this.w.set(0, 0, 0);
      this.levelOnGround(dt);
      this.pos.y = gnd.y + 0.09;
      return;
    }
    this.landed = false;
    this.vel.addScaledVector(F, dt / s.mass);
    this.w.x += M.x / I[0] * dt; this.w.y += M.y / I[1] * dt; this.w.z += M.z / I[2] * dt;
    this.pos.addScaledVector(this.vel, dt);
    const dq = new THREE.Quaternion(this.w.x * dt / 2, this.w.y * dt / 2, this.w.z * dt / 2, 1);
    this.q.multiply(dq).normalize();

    // ---- contact ----
    const g2 = env.groundAt(this.pos.x, this.pos.z);
    const bottom = this.pos.y - 0.09;
    const hit = env.collide(this.pos.x, this.pos.y, this.pos.z);
    if (hit) { this.crash(hit); return; }
    if (bottom < g2.y) {
      if (g2.water) { this.crash('water'); return; }
      const upNow = v3(0, 1, 0).applyQuaternion(this.q);
      const vs = -this.vel.y, hs = Math.hypot(this.vel.x, this.vel.z);
      if (vs > 3.2 || hs > 4 || upNow.y < 0.75) { this.crash(vs > 3.2 ? 'hard' : 'tip'); return; }
      this.pos.y = g2.y + 0.09; this.vel.set(0, 0, 0); this.w.set(0, 0, 0);
      this.landed = true; this.vInt.set(0, 0, 0); this.rInt.set(0, 0, 0);
      if (this.auto === 'land' || this.auto === 'rth') { this.auto = null; this.armed = false; }
    }
  }
  throttleCurve(input) {
    if (input.thrAbs != null) return input.thrAbs;
    return this.throttleHold;
  }
  attitudeTo(zd, yawRate, R, out) {
    // body-frame tilt error between current up and desired up
    const Rinv = R.clone().transpose();
    const zb = zd.clone().applyMatrix4(Rinv); // desired up in body frame
    const err = v3(0, 1, 0).cross(zb);        // rotation axis * sin(angle)
    const k = this.spec.att;
    out.set(err.x * k, yawRate, err.z * k);
  }
  levelOnGround(dt) {
    const y = this.yaw();
    const target = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), y);
    this.q.slerp(target, Math.min(1, dt * 6));
  }
  crash(kind) {
    this.crashed = kind; this.armed = false; this.auto = null; this.landed = true;
    this.motor.fill(0);
  }
  rthVelocity(env) {
    const toHome = v3().subVectors(this.home, this.pos); toHome.y = 0;
    const d = toHome.length();
    const cruise = this.spec === CRAFT.fpv ? 14 : 12;
    if (this.rthAlt == null) this.rthAlt = this.pos.y;
    const vd = v3();
    if (d > 3) {
      if (this.pos.y < this.rthAlt - 2) { vd.y = 5; return vd; }
      toHome.normalize().multiplyScalar(Math.min(cruise, d * 0.5 + 0.5));
      vd.copy(toHome); vd.y = (this.rthAlt - this.pos.y) * 0.8;
      return vd;
    }
    vd.set(0, -(this.agl > 8 ? 3 : 1.2), 0);
    return vd;
  }
  startRTH(env) {
    // climb above the highest ground on the straight line home, at least 100 m over the launch point
    let top = this.home.y + 100;
    for (let i = 0; i <= 64; i++) {
      const x = this.pos.x + (this.home.x - this.pos.x) * i / 64, z = this.pos.z + (this.home.z - this.pos.z) * i / 64;
      top = Math.max(top, env.groundAt(x, z).y + 45);
    }
    this.rthAlt = Math.max(top, this.pos.y);
    this.auto = 'rth';
  }
}

// ---------------- visual model ----------------
export function buildDroneModel(kind) {
  const g = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b2e31, roughness: 0.45, metalness: 0.1 });
  const grey = new THREE.MeshStandardMaterial({ color: kind === 'fpv' ? 0x1a1a1a : 0x7c8186, roughness: 0.5, metalness: 0.15 });
  const accent = new THREE.MeshStandardMaterial({ color: kind === 'fpv' ? 0xd63a23 : 0x9aa0a6, roughness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.05, metalness: 0.3 });
  const s = kind === 'fpv' ? 0.85 : 1;
  const arm = kind === 'fpv' ? 0.155 : 0.175;
  // body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.085 * s, 0.06 * s, 0.21 * s), grey);
  body.castShadow = true; g.add(body);
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.07 * s, 0.02, 0.15 * s), accent); top.position.y = 0.04 * s; g.add(top);
  if (kind === 'fpv') {
    const cam = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), dark); cam.position.set(0, 0.01, -0.11); g.add(cam);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.09), dark); ant.position.set(0, 0.06, 0.1); ant.rotation.x = 0.6; g.add(ant);
  } else {
    const gim = new THREE.Group(); gim.position.set(0, -0.03, -0.1);
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.025, 0.02), dark); gim.add(yoke);
    const camb = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.045), dark); camb.position.set(0, -0.02, -0.01); gim.add(camb);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 20), glass); lens.rotation.x = Math.PI / 2; lens.position.set(0, -0.02, -0.036); gim.add(lens);
    g.add(gim); g.userData.gimbal = gim;
  }
  const props = [];
  const pos = [[1, -1], [-1, -1], [-1, 1], [1, 1]]; // FR FL RL RR (x, z)
  const spin = [1, -1, 1, -1];
  const blurMat = new THREE.MeshBasicMaterial({ color: 0x1b1d20, transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide });
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x222426, roughness: 0.5, transparent: true });
  const leds = [];
  pos.forEach(([px, pz], i) => {
    const x = px * arm / Math.SQRT2, z = pz * arm / Math.SQRT2;
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.012, arm * 0.95), grey);
    a.position.set(x / 2, 0, z / 2); a.lookAt(x, 0, z); a.castShadow = true; g.add(a);
    const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.014 * s + 0.002, 0.016 * s + 0.002, 0.03, 16), dark);
    mot.position.set(x, 0.012, z); mot.castShadow = true; g.add(mot);
    const r = kind === 'fpv' ? 0.0635 : 0.12;
    const prop = new THREE.Group(); prop.position.set(x, 0.03, z);
    for (let b = 0; b < (kind === 'fpv' ? 3 : 2); b++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(r * 2 * 0.95, 0.002, 0.016), bladeMat);
      bl.rotation.y = b * Math.PI * 2 / (kind === 'fpv' ? 3 : 2); bl.position.x = 0; prop.add(bl);
      bl.geometry.translate(0, 0, 0);
    }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 32), blurMat.clone()); disc.rotation.x = -Math.PI / 2; prop.add(disc);
    g.add(prop); props.push({ obj: prop, disc, dir: spin[i] });
    // legs under the front motors (camera drone), LEDs under arms
    if (kind !== 'fpv') {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.06, 0.008), dark); leg.position.set(x, -0.04, z); g.add(leg);
    }
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), new THREE.MeshBasicMaterial({ color: pz < 0 ? 0xff2a1a : 0x22ff55 }));
    led.position.set(x, -0.008, z); g.add(led); leds.push(led);
  });
  g.userData.props = props; g.userData.leds = leds; g.userData.blades = bladeMat;
  return g;
}

export function animateDroneModel(model, drone, dt, t) {
  const { props, leds } = model.userData;
  props.forEach((p, i) => {
    const w = drone.motor[i];
    p.obj.rotation.y += p.dir * w * 260 * dt * (w > 0.05 ? 1 : 0);
    p.disc.material.opacity = Math.min(0.42, w * 0.9);
  });
  model.userData.blades.opacity = 1 - Math.min(0.85, Math.max(0, (Math.max(...drone.motor) - 0.08) * 3));
  const blink = (t % 1.2) < 0.12;
  leds.forEach((l, i) => { l.visible = i < 2 ? true : blink || !drone.armed; });
  if (model.userData.gimbal) {
    // gimbal stays level with the horizon and pitches to the set angle
    const inv = drone.q.clone().invert();
    const yawQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), drone.yaw());
    const pitchQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), drone.gimbal * Math.PI / 180);
    model.userData.gimbal.quaternion.copy(inv.multiply(yawQ).multiply(pitchQ));
  }
}
