/* Car physics: one rigid body on four sprung wheels, with loose-surface tyres.
   Body axes: x = left, y = up, z = forward. Runs at a fixed 240 Hz. No graphics in here. */

const STEP = 1 / 240;
class Car {
  constructor(stage, spec) {
    const CAR = this.C = spec || VEHICLES[0]; this.stage = stage;
    this.p = [0, 0, 0]; this.v = [0, 0, 0]; this.q = [0, 0, 0, 1]; this.w = [0, 0, 0];
    this.R = new Float64Array(9);
    this.wheels = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sz]) => ({
      lx: sx * CAR.track, lz: sz > 0 ? CAR.front : CAR.rear, front: sz > 0, side: sx,
      c: 0, N: 0, on: false, spin: 0, rot: 0, slip: 0, surf: stage.surf, lat: 0, x: 0, y: 0, z: 0, omega: 0,
    }));
    this.input = { steer: 0, throttle: 0, brake: 0, hand: 0 };
    this.assist = { steer: 1, stability: 1, traction: 0 };
    this.auto = true;
    this.colliders = null;
    this.proj = { i: 0, lat: 0, s: 0 }; this.tmp = { i: 0, lat: 0, s: 0 };
    this.reset(20, 0);
    this.damage = 0; this.hits = [];
  }

  reset(s, lat) {
    const st = this.stage, i = clamp(Math.round(s / DS), 0, st.n - 1), h = st.H[i];
    const x = st.X[i] + st.RX[i] * lat, z = st.Z[i] + st.RZ[i] * lat;
    this.hint = i;
    const pitch = -Math.atan2(st.Y[Math.min(st.n - 1, i + 1)] - st.Y[Math.max(0, i - 1)], 2 * DS);
    const cy = Math.cos(h / 2), sy = Math.sin(h / 2), cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2);
    this.q = [cy * sp, sy * cp, -sy * sp, cy * cp];
    this.p = [x, st.height(x, z, i, this.tmp) + this.C.cg, z];
    this.v = [0, 0, 0]; this.w = [0, 0, 0];
    this.gear = 1; this.rpm = this.C.idle; this.shiftT = 0; this.steer = 0; this.air = 0; this.flip = 0;
    this.speed = 0; this.fwd = 0; this.beta = 0; this.slide = 0; this.load = 0; this.landed = 0; this.boost = 0;
    for (const w of this.wheels) { w.c = 0.08; w.spin = 0; w.slip = 0; w.omega = 0; }
    st.project(x, z, i, this.proj);
    this.matrix();
  }

  matrix() {
    const [x, y, z, w] = this.q, R = this.R;
    R[0] = 1 - 2 * (y * y + z * z); R[3] = 2 * (x * y + z * w); R[6] = 2 * (x * z - y * w);
    R[1] = 2 * (x * y - z * w); R[4] = 1 - 2 * (x * x + z * z); R[7] = 2 * (y * z + x * w);
    R[2] = 2 * (x * z + y * w); R[5] = 2 * (y * z - x * w); R[8] = 1 - 2 * (x * x + y * y);
  }

  shift(d) {
    const g = clamp(this.gear + d, -1, this.C.top.length), to = g === 0 ? (d > 0 ? 1 : -1) : g;
    if (to === this.gear || this.shiftT > 0.02) return false;
    if (to === -1 && this.fwd > 3) return false;
    if (d < 0 && to > 0 && this.fwd * this.C.ratio[to - 1] * 30 / Math.PI > this.C.redline * 1.09) return false;
    this.gear = to; this.shiftT = 0.09; this.shifted = d; return true;
  }

  autoShift(inp) {
    if (this.shiftT > 0) return;
    if (this.gear === -1) { if (inp.throttle > 0.1 && this.fwd > -1.5 && inp.brake < 0.1) this.shift(1); return; }
    const spd = Math.max(0, this.fwd), red = this.C.redline, rpmAt = g => spd * this.C.ratio[g - 1] * 30 / Math.PI;
    if (this.gear < this.C.top.length && rpmAt(this.gear) > red * 0.928 && this.air < 0.15) this.shift(1);
    else if (this.gear > 1 && rpmAt(this.gear) < red * (inp.brake > 0.2 ? 0.6 : 0.51) && rpmAt(this.gear - 1) < red * 0.855) this.shift(-1);
    // Reverse only after the brake has been held at a standstill for a moment.
    this.still = Math.abs(this.fwd) < 0.8 && inp.brake > 0.3 && inp.throttle < 0.1 ? (this.still || 0) + STEP : 0;
    if (this.gear === 1 && this.still > 0.35) this.shift(-1);
  }

  /* Push the car at a world point; the arm is taken from the centre of mass. */
  push(fx, fy, fz, rx, ry, rz) {
    this.F[0] += fx; this.F[1] += fy; this.F[2] += fz;
    this.T[0] += ry * fz - rz * fy; this.T[1] += rz * fx - rx * fz; this.T[2] += rx * fy - ry * fx;
  }

  step(hold) {
    const dt = STEP, st = this.stage, R = this.R, p = this.p, v = this.v, w = this.w, C = this.C, M = C.scale;
    let { steer: si, throttle, brake, hand } = this.input;
    const F0 = this.F || (this.F = [0, 0, 0]), T0 = this.T || (this.T = [0, 0, 0]); F0[0] = F0[2] = T0[0] = T0[1] = T0[2] = 0; F0[1] = -C.mass * 9.81;
    const Xx = R[0], Xy = R[3], Xz = R[6], Yx = R[1], Yy = R[4], Yz = R[7], Zx = R[2], Zy = R[5], Zz = R[8];
    const fwd = v[0] * Zx + v[1] * Zy + v[2] * Zz, left = v[0] * Xx + v[1] * Xy + v[2] * Xz;
    this.fwd = fwd; this.speed = Math.hypot(v[0], v[1], v[2]);
    this.hint = st.project(p[0], p[2], this.hint, this.proj).i;

    if (this.auto) this.autoShift(this.input);
    if (this.shiftT > 0) this.shiftT -= dt;
    // In reverse the pedals swap over, as players expect.
    if (this.gear === -1 && this.auto) { const t = throttle; throttle = brake; brake = t; }

    // Steering: less lock at speed, and the help leans the wheels into a slide.
    const beta = Math.abs(fwd) > 4 ? Math.atan2(left, Math.abs(fwd)) : 0;   // + = sliding left
    this.beta = beta;
    const lock = lerp(0.62, 0.17, smooth(3, 46, Math.abs(fwd)));
    let target = -si * lock;                                                 // + steer = left
    if (fwd > 4) target += clamp(beta, -0.6, 0.6) * (0.35 + 0.45 * this.assist.steer) * (hand > 0.3 ? 0.35 : 1);
    target = clamp(target, -0.68, 0.68);
    if (this.damage > 0.45) target += (this.damage - 0.45) * 0.05;
    this.steer += clamp(target - this.steer, -(M > 1.3 ? 4.4 : 5.5) * dt, (M > 1.3 ? 4.4 : 5.5) * dt);

    // Engine
    const gear = this.gear, ratio = gear > 0 ? C.ratio[gear - 1] : -C.ratio[0];
    let spinAvg = 0; for (const wh of this.wheels) spinAvg += wh.spin * (wh.front ? C.fd : 1 - C.fd) / 2;
    const roadRpm = Math.abs(fwd + spinAvg * Math.sign(ratio)) * Math.abs(ratio) * 30 / Math.PI;
    let rpmT = Math.max(roadRpm, C.idle + throttle * C.redline * (hold ? 0.51 : 0.24));
    if (hold && throttle > 0.9) rpmT += Math.sin(performance.now() * 0.05) * C.redline * 0.02;
    if (this.shiftT > 0) rpmT = Math.max(C.idle, roadRpm);
    this.rpm += (Math.min(rpmT, C.redline * 1.04) - this.rpm) * Math.min(1, dt * 26);
    const cut = this.shiftT > 0 || roadRpm > C.redline * 1.02 ? 0 : 1;
    this.boost += ((throttle * cut) - this.boost) * dt * 7;
    let drive = torque(C, this.rpm) * ratio * throttle * cut * (1 - 0.25 * clamp(this.damage - 0.3, 0, 1)) * (0.75 + 0.25 * this.boost) * 0.9;
    if (throttle < 0.05 && Math.abs(fwd) > 2) drive -= Math.sign(fwd) * Math.min(1500 * M, 0.128 * C.peak * Math.abs(ratio));
    if (hand > 0.4) drive *= 0.35;                                           // clutch in with the handbrake

    let grounded = 0, slipMax = 0, load = 0;
    const tmp = this.tmp;
    for (const wh of this.wheels) {
      const ax = Xx * wh.lx + Yx * C.mountY + Zx * wh.lz, ay = Xy * wh.lx + Yy * C.mountY + Zy * wh.lz, az = Xz * wh.lx + Yz * C.mountY + Zz * wh.lz;
      const wx = p[0] + ax, wy = p[1] + ay, wz = p[2] + az;
      let g = st.height(wx, wz, this.hint, tmp);
      const lat = tmp.lat, idx = tmp.i, surf = st.surfaceAt(lat, idx);
      const e = 0.35;
      const gx = st.height(wx + e, wz, idx, tmp), gz = st.height(wx, wz + e, idx, tmp);
      if (this.fwd > 3) g += surf.rough * (noise2(wx * 0.45, wz * 0.45, 11) + 0.5 * noise2(wx * 1.3, wz * 1.3, 12));
      let nx = -(gx - g) / e, nz = -(gz - g) / e; const nl = 1 / Math.sqrt(nx * nx + 1 + nz * nz);
      nx = clamp(nx * nl, -0.6, 0.6); nz = clamp(nz * nl, -0.6, 0.6); const ny = Math.sqrt(1 - Math.min(0.75, nx * nx + nz * nz));
      const dn = Yx * nx + Yy * ny + Yz * nz;
      wh.surf = surf; wh.lat = lat;
      let c = 0;
      if (dn > 0.25) c = C.rest + C.radius - (wy - g) * ny / dn;
      const was = wh.c; wh.on = c > 0;
      if (c <= 0) {
        wh.c = Math.max(0, was - 2.2 * dt); wh.N = 0; wh.slip *= 0.96;
        wh.spin += (throttle * 9 * cut - wh.spin) * dt * 4;
        wh.omega = (fwd + wh.spin) / C.radius; wh.rot += wh.omega * dt; continue;
      }
      c = Math.min(c, 0.55);
      const cd = clamp((c - was) / dt, -4, 4); wh.c = c;
      const ax2 = wh.front ? 0 : 1; let N = C.spring[ax2] * c + C.damp[ax2] * (cd > 0 ? 0.95 : 1.05) * cd;
      if (c > C.travel) N += M * (130000 * (c - C.travel) + (cd > 0 ? 3500 * cd : 0));
      N = clamp(N, 0, 42000 * M); wh.N = N; load += N; grounded++;
      const len = C.rest + C.radius - c;
      const rx = ax - Yx * len, ry = ay - Yy * len, rz = az - Yz * len;
      wh.x = p[0] + rx; wh.y = p[1] + ry; wh.z = p[2] + rz;
      const vx = v[0] + w[1] * rz - w[2] * ry, vy = v[1] + w[2] * rx - w[0] * rz, vz = v[2] + w[0] * ry - w[1] * rx;
      const sa = wh.front ? this.steer : 0, cs = Math.cos(sa), sn = Math.sin(sa);
      let fx = Zx * cs + Xx * sn, fy = Zy * cs + Xy * sn, fz = Zz * cs + Xz * sn;
      const fd = fx * nx + fy * ny + fz * nz; fx -= fd * nx; fy -= fd * ny; fz -= fd * nz;
      const fl = 1 / Math.max(1e-4, Math.hypot(fx, fy, fz)); fx *= fl; fy *= fl; fz *= fl;
      const sx = ny * fz - nz * fy, sy = nz * fx - nx * fz, szz = nx * fy - ny * fx;   // left along the ground
      const lon = vx * fx + vy * fy + vz * fz, lt = vx * sx + vy * sy + vz * szz;

      // Tyre. Load sensitivity keeps the car honest when weight shifts.
      const type = surf === SURF.tarmac ? 1 : surf === SURF.snow || surf === SURF.ice || surf === SURF.deep || surf === SURF.neve ? 2 : 0;
      const mu = surf.mu * C.grip[type] * (C.offroad && surf === st.offSurf ? C.offroad : 1) * (1.06 - 0.046 * N / C.static), D = Math.max(mu, 0.2) * N;
      const share = (wh.front ? C.fd : 1 - C.fd) / 2;
      const bs = (wh.front ? 0.6 : 0.4) / 2;
      let Fx, Fy;
      if (hand > 0.3 && !wh.front && !hold) {
        const sp = Math.hypot(lon, lt) + 0.6, k = D * 0.8;
        Fx = -k * lon / sp; Fy = -k * lt / sp * 0.92; wh.spin = -lon; wh.slip = Math.min(1, sp / 8);
      } else {
        let want = drive * share, stop = brake * C.brake * C.mass * bs;
        if (this.assist.traction) want = clamp(want, -D * 1.02, D * 1.02);
        if (stop) want -= stop * clamp(lon / 0.8, -1, 1);
        want -= surf.drag * N * clamp(lon / 2, -1, 1) * 1.0;
        const u = want / (D + 1);
        const alpha = Math.atan2(lt, Math.abs(lon) + 0.9);
        let k = 1;
        if (Math.abs(u) > 1) {
          Fx = D * Math.sign(u) * 0.94; k = Math.max(0.52, 0.72 - 0.2 * (Math.abs(u) - 1));
          const goal = u > 0 ? Math.min(11, (u - 1) * 14) : Math.max(-Math.abs(lon) * 0.85, u * 3);
          wh.spin += ((lon >= -1 ? goal : -goal) - wh.spin) * Math.min(1, dt * 9);
        } else { Fx = want; k = Math.sqrt(1 - 0.62 * u * u); wh.spin += (0 - wh.spin) * Math.min(1, dt * 14); }
        Fy = -D * Math.sin(1.38 * Math.atan(surf.B * alpha)) * k;
        wh.slip = clamp(Math.abs(alpha) * 1.8 * Math.min(1, Math.abs(lon) / 6) + Math.abs(wh.spin) / 12, 0, 1);
      }
      if (hold) { Fx = -clamp(lon * 6000 * M, -D, D); Fy = -clamp(lt * 6000 * M, -D, D); }
      slipMax = Math.max(slipMax, wh.slip);
      wh.omega = (lon + wh.spin) / C.radius; wh.rot += wh.omega * dt;
      this.push(nx * N, ny * N, nz * N, rx, ry, rz);
      // Side force acts a little above the ground, so the car leans but rarely trips over itself.
      const lift = Math.max(0, C.cg - C.arm);
      this.push(fx * Fx + sx * Fy, fy * Fx + sy * Fy, fz * Fx + szz * Fy, rx + Yx * lift, ry + Yy * lift, rz + Yz * lift);
    }
    this.slide = slipMax; this.load = load;
    const wasAir = this.air;
    if (grounded === 0) this.air += dt;
    else { if (wasAir > 0.18) { this.landed = wasAir; this.landHit = Math.abs(v[1]); } this.air = 0; }
    this.grounded = grounded;

    // Aero
    const sp = this.speed;
    const cd = C.cda; this.F[0] -= cd * sp * v[0]; this.F[1] -= cd * sp * v[1]; this.F[2] -= cd * sp * v[2];
    if (grounded && C.df) { const df = C.df * fwd * fwd; this.F[0] -= Yx * df; this.F[1] -= Yy * df; this.F[2] -= Yz * df; }

    // Angular help, in body axes
    let wx = w[0] * Xx + w[1] * Xy + w[2] * Xz, wy = w[0] * Yx + w[1] * Yy + w[2] * Yz, wz = w[0] * Zx + w[1] * Zy + w[2] * Zz;
    let tx = this.T[0] * Xx + this.T[1] * Xy + this.T[2] * Xz, ty = this.T[0] * Yx + this.T[1] * Yy + this.T[2] * Yz, tz = this.T[0] * Zx + this.T[1] * Zy + this.T[2] * Zz;
    if (grounded >= 2) {
      const gain = this.assist.stability, Y = C.inertia[1] / 1750;
      ty -= wy * (900 + 900 * gain) * Y;
      // Past a big slide angle, ease the nose back toward the direction of travel.
      if (gain && fwd > 6 && hand < 0.3) { const over = Math.abs(beta) - (C.fd ? 0.34 : 0.2); if (over > 0) ty += Math.sign(beta) * over * 15000 * gain * Y * (C.fd ? 1 : 1.5); }
    } else if (grounded === 0) {
      const I0 = C.inertia[0] / 1500, I2 = C.inertia[2] / 560; tx -= wx * 2600 * I0; tz -= wz * 1500 * I2; ty -= wy * 500 * I0;
      const vh = Math.hypot(v[0], v[2]);
      if (Yy > 0.5) {
        const wantP = clamp(Math.atan2(v[1], Math.max(vh, 5)) * 0.55, -0.2, 0.14), pitch = Math.asin(clamp(Zy, -1, 1));
        tx += (pitch - wantP) * 9000 * I0; tz += clamp(-Xy, -1, 1) * 3500 * I2;
      }
    }

    // Body scraping the ground (rolls, hard landings)
    if (this.air > 0 || Yy < 0.75 || grounded < 3) for (let k = 0; k < 8; k++) {
      const hw2 = C.W * 0.435, bx = (k & 1 ? hw2 : -hw2) * (k & 4 ? 0.72 : 1), by = k & 4 ? C.H - C.cg - 0.07 : C.r - C.cg, bz = (k & 2 ? C.fz - 0.22 : C.bz + 0.2) * (k & 4 ? 0.5 : 1);
      const rx = Xx * bx + Yx * by + Zx * bz, ry = Xy * bx + Yy * by + Zy * bz, rz = Xz * bx + Yz * by + Zz * bz;
      const g = st.height(p[0] + rx, p[2] + rz, this.hint, tmp), d = g - p[1] - ry;
      if (d <= 0) continue;
      const vx = v[0] + w[1] * rz - w[2] * ry, vy = v[1] + w[2] * rx - w[0] * rz, vz = v[2] + w[0] * ry - w[1] * rx;
      const N = clamp((d * 90000 - vy * 5200) * M, 0, 60000 * M), vt = Math.hypot(vx, vz) + 0.4;
      const Fx = -vx / vt * N * 0.5, Fz = -vz / vt * N * 0.5;
      tx += 0; this.F[0] += Fx; this.F[1] += N; this.F[2] += Fz;
      const Tx = ry * Fz - rz * N, Ty = rz * Fx - rx * Fz, Tz = rx * N - ry * Fx;
      tx += Tx * Xx + Ty * Xy + Tz * Xz; ty += Tx * Yx + Ty * Yy + Tz * Yz; tz += Tx * Zx + Ty * Zy + Tz * Zz;
      if (vy < -4) this.hurt(-vy * 0.4, bx, by, bz);
    }

    // Integrate
    const I = C.inertia, im = dt / C.mass;
    v[0] += this.F[0] * im; v[1] += this.F[1] * im; v[2] += this.F[2] * im;
    wx += (tx - (I[2] - I[1]) * wy * wz) / I[0] * dt; wy += (ty - (I[0] - I[2]) * wz * wx) / I[1] * dt; wz += (tz - (I[1] - I[0]) * wx * wy) / I[2] * dt;
    wx = clamp(wx, -7, 7); wy = clamp(wy, -5, 5); wz = clamp(wz, -8, 8);
    w[0] = Xx * wx + Yx * wy + Zx * wz; w[1] = Xy * wx + Yy * wy + Zy * wz; w[2] = Xz * wx + Yz * wy + Zz * wz;
    p[0] += v[0] * dt; p[1] += v[1] * dt; p[2] += v[2] * dt;
    const q = this.q, h = dt / 2, [a, b, c, d] = q;
    q[0] += h * (w[0] * d + w[1] * c - w[2] * b); q[1] += h * (w[1] * d + w[2] * a - w[0] * c);
    q[2] += h * (w[2] * d + w[0] * b - w[1] * a); q[3] += h * (-w[0] * a - w[1] * b - w[2] * c);
    const l = 1 / Math.hypot(q[0], q[1], q[2], q[3]); for (let i = 0; i < 4; i++) q[i] *= l;
    this.matrix();
    this.collide();

    if (R[4] < 0.35 && this.speed < 3.5) this.flip += dt; else this.flip = 0;
  }

  hurt(dv, bx, by, bz) {
    if (!(dv >= 0.7)) return;
    if (dv > 2.2) this.damage = Math.min(1, this.damage + (dv - 2.2) ** 1.25 * 0.011 / Math.min(2, Math.sqrt(this.C.scale)));
    // Only the hardest knock since the last frame is worth showing.
    const h = this.hits[0]; if (!h) this.hits.push({ dv, bx, by, bz }); else if (dv > h.dv) { h.dv = dv; h.bx = bx; h.by = by; h.bz = bz; }
  }

  /* One-off knock along (nx,nz) at body point (bx,bz). */
  impulse(nx, nz, bx, bz, bounce, fric) {
    const R = this.R, v = this.v, w = this.w;
    const rx = R[0] * bx + R[2] * bz, rz = R[6] * bx + R[8] * bz;
    const vx = v[0] + w[1] * rz, vz = v[2] - w[1] * rx, vn = vx * nx + vz * nz;
    if (vn >= 0) return 0;
    const m = 1 / this.C.mass, iy = 1 / this.C.inertia[1];
    const arm = rz * nx - rx * nz, j = -(1 + bounce) * vn / (m + arm * arm * iy);
    let ix = nx * j, iz = nz * j;
    const tx = -nz, tz = nx, vt = vx * tx + vz * tz, jt = clamp(-vt * this.C.mass * 0.6, -fric * j, fric * j);
    ix += tx * jt; iz += tz * jt;
    v[0] += ix * m; v[2] += iz * m; w[1] += (rz * ix - rx * iz) * iy * 0.7;
    this.hurt(-vn, bx, 0.1, bz);
    return -vn;
  }

  collide() {
    const st = this.stage, p = this.p, R = this.R, i = this.hint, hw = st.hw, W = this.C.W / 2, zf = this.C.fz - 0.05, zb = this.C.bz + 0.05;
    // Guard rails
    if (st.hasWalls && (st.wallL[i] || st.wallR[i])) for (let k = 0; k < 4; k++) {
      const bx = k & 1 ? W - 0.03 : 0.03 - W, bz = k & 2 ? zf : zb;
      const x = p[0] + R[0] * bx + R[2] * bz, z = p[2] + R[6] * bx + R[8] * bz;
      const o = st.project(x, z, i, this.tmp), side = Math.sign(o.lat), over = Math.abs(o.lat) - hw - 0.75;
      if (over > 0 && over < 2.2 && (side > 0 ? st.wallR : st.wallL)[o.i] && p[1] < st.Y[o.i] + 1.5) {
        const nx = -st.RX[o.i] * side, nz = -st.RZ[o.i] * side;
        p[0] += nx * over; p[2] += nz * over;
        if (this.impulse(nx, nz, bx, bz, 0.12, 0.22) > 0.3) this.scrape = 1;
      }
    }
    // Snowbanks: soft shove back toward the road, good for leaning on
    if (st.def.banks) {
      const over = Math.abs(this.proj.lat) - hw + 0.35;
      if (over > 0 && over < 3 && this.air < 0.05) {
        const s = Math.sign(this.proj.lat), nx = -st.RX[i] * s, nz = -st.RZ[i] * s, v = this.v;
        const vn = v[0] * nx + v[2] * nz, a = (Math.min(over, 1.4) * 11 - Math.min(0, vn) * 2.2) * STEP;
        v[0] += nx * a; v[2] += nz * a; this.bank = Math.min(1, over);
      }
    }
    // Trees, rocks, posts
    if (this.colliders) {
      const list = this.colliders.get((Math.floor(p[0] / 16) + 4096) * 8192 + Math.floor(p[2] / 16) + 4096);
      if (list) for (const c of list) {
        if (c.gone || p[1] > c.y + c.h) continue;
        const dx = c.x - p[0], dz = c.z - p[2];
        if (dx * dx + dz * dz > (this.C.L / 2 + 1 + c.r) ** 2) continue;
        // Closest point on the car's footprint
        const lx = dx * R[0] + dz * R[6], lz = dx * R[2] + dz * R[8];
        const qx = clamp(lx, 0.05 - W, W - 0.05), qz = clamp(lz, zb, zf);
        let ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez);
        if (d >= c.r) continue;
        if (d < 1e-4) { if (W - Math.abs(lx) < this.C.L / 2 - Math.abs(lz)) { ex = Math.sign(lx) || 1; ez = 0; } else { ex = 0; ez = Math.sign(lz) || 1; } d = -Math.max(0.05, Math.min(W - Math.abs(lx), this.C.L / 2 - Math.abs(lz))); }
        else { ex /= d; ez /= d; }
        const nx = -(R[0] * ex + R[2] * ez), nz = -(R[6] * ex + R[8] * ez);
        if (c.soft) { c.gone = 1; c.kick = [this.v[0], this.v[2]]; this.v[0] *= 0.985; this.v[2] *= 0.985; this.softHit = c; continue; }
        p[0] += nx * (c.r - d); p[2] += nz * (c.r - d);
        this.impulse(nx, nz, qx, qz, 0.18, 0.3);
      }
    }
  }
}

/* Demo driver: follows the racing line. Also sets the reference times. */
class Driver {
  constructor(car, commit) { this.car = car; this.v = car.stage.speedProfile(commit, car.C); this.out = { steer: 0, throttle: 0, brake: 0, hand: 0 }; }
  update() {
    const c = this.car, st = c.stage, s = c.proj.s, spd = c.speed;
    const at = Math.min(st.n - 1, Math.round((s + 5 + spd * 0.42) / DS));
    const tx = st.X[at] + st.RX[at] * st.line[at] - c.p[0], tz = st.Z[at] + st.RZ[at] * st.line[at] - c.p[2];
    const R = c.R, lx = tx * R[0] + tz * R[6], lz = tx * R[2] + tz * R[8];
    const o = this.out;
    const err = Math.atan2(lx, lz) - c.beta * 0.75, lock = lerp(0.62, 0.17, smooth(3, 46, spd));
    o.steer = clamp(-(err * 1.5 - c.w[1] * 0.06) / lock, -1, 1);
    const want = Math.min(this.v[Math.min(st.n - 1, c.proj.i + 2)], this.v[Math.min(st.n - 1, c.proj.i + 2 + (spd * 0.12 | 0))]);
    const wide = clamp((Math.abs(c.proj.lat) - st.hw) / 5, 0, 0.6), d = want * (1 - wide) - spd; // lift when running wide
    o.throttle = clamp(d * 0.5 + 0.25, 0, 1) * (Math.abs(c.beta) > 0.45 ? 0.4 : 1); o.brake = clamp(-d * 0.35 - 0.1, 0, 1);
    if (s > st.finishS + 20) { o.throttle = 0; o.brake = 0.7; }
    return o;
  }
}

/* Sends the demo driver down the stage to find a fair benchmark for this vehicle, surface and road. */
function benchmark(stage, spec) {
  const c = new Car(stage, spec), d = new Driver(c, 1); let t = 0, stuck = 0, n = 0; const splits = [];
  c.reset(24, 0);
  while (t < 900 && c.proj.s < stage.finishS) {
    if (n++ % 4 === 0) Object.assign(c.input, d.update());
    c.step(); t += STEP; if (splits.length < 2 && c.proj.s > stage.splits[splits.length]) splits.push(t);
    stuck = c.speed < 1 && t > 4 ? stuck + STEP : 0;
    if (stuck > 2 || c.flip > 1.5) { c.reset(c.proj.s + 4, 0); t += 5; stuck = 0; c.resets = (c.resets || 0) + 1; }
  }
  return { t, splits, resets: c.resets || 0, off: c.damage };
}
