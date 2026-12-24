// Camera and framing: Dutch tilt, handheld shake, breathing sway, push-ins and dolly zooms,
// a narrowing field of view, found-footage framing, long locked-off takes, and a thing that
// stays just at the edge of the frame. It runs after the game has placed the camera each frame and
// only *adds* to it, so gameplay (what you can see, what is looking at you) never depends on it.
import * as A from './audio.js';

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const noise = (t, s) => Math.sin(t * 1.0 + s * 12.9) * 0.5 + Math.sin(t * 2.31 + s * 7.7) * 0.3 + Math.sin(t * 4.9 + s * 3.3) * 0.2;

export const CAM_DEFAULTS = reduced => ({ tilt: !reduced, shake: !reduced, sway: !reduced, push: !reduced, tunnel: true, edge: true, statics: true, footage: 'auto' });

export function createCinema(C) {
  const { THREE, camera, player, scene, spot, params } = C;
  const pr = C.prefs, R = C.rng || Math.random, rr = (a, b) => a + R() * (b - a);
  const el = id => document.getElementById(id);
  const dom = { box: el('cam'), tc: el('cam-tc'), label: el('cam-label'), skip: el('cam-skip'), focus: el('cam-focus'), canvas: el('view') };

  let T = 0, zone = 'main', th = 0, prevTh = 0, tilt = 0, tiltEv = 0, tiltEvT = 0, tiltNext = rr(70, 130), fov = camera.fov, lastFov = camera.fov;
  const out = { frozen: false };

  const zoneOf = () => { const x = player.pos.x; return x < 95 ? 'main' : x < 150 ? 'hall' : x < 195 ? 'corr' : 'room'; };
  const BASE_FOV = { main: 74, hall: 70, corr: 64, room: 82 };

  // ---------------------------------------------------------------- 78 push-ins and dolly zooms
  const push = { on: false, t: 0, dur: 12, hold: 2.5, amp: 15, next: rr(70, 120) };
  const dolly = { on: false, t: 0, dur: 3.4, dist: 1.8, next: rr(120, 200) };
  const DOLLY_D = 7;                                                         // the distance of the thing that keeps its size
  function pushOffset(dt) {
    if (!pr.push) { push.on = false; return 0; }
    if (!push.on) { push.next -= dt; if (push.next <= 0 && !player.sprint && !st.on) { push.on = true; push.t = 0; push.dur = rr(9, 15); push.amp = rr(11, 17); push.hold = rr(1.5, 3); } return 0; }
    push.t += dt; const e = push.t;
    if (e < push.dur) { const u = e / push.dur; return push.amp * u * u * (3 - 2 * u); }
    if (e < push.dur + push.hold) return push.amp;
    const r = (e - push.dur - push.hold) / 0.5;                              // released in half a second: a snap
    if (r >= 1) { push.on = false; push.next = rr(90, 170) * (1.4 - 0.7 * th); return 0; }
    return push.amp * (1 - r * r);
  }
  function punch() { if (!pr.push || dolly.on || st.on) return; dolly.on = true; dolly.t = 0; dolly.dist = (R() < 0.6 ? 1 : -1) * rr(1.2, 1.9); dolly.dur = rr(2.8, 3.8); tiltEvStart(); }
  out.punch = punch;

  // ---------------------------------------------------------------- 76 Dutch angles
  function tiltEvStart() { if (!pr.tilt) return; tiltEv = (R() < 0.5 ? -1 : 1) * rr(0.08, 0.15); tiltEvT = rr(5, 9); }

  // ---------------------------------------------------------------- 79 found footage (overlay, focus hunting)
  const ft = { ep: false, end: 0, next: rr(60, 100), glitch: 0, tc0: 0, hunt: 0, huntNext: rr(5, 11), huntDur: 1 };
  const pad = (n, w = 2) => String(Math.floor(n)).padStart(w, '0');
  function footageOn() { return st.on || pr.footage === 'on' || (pr.footage === 'auto' && ft.ep); }
  function footageStep(dt) {
    if (pr.footage === 'auto' && !st.on) {
      if (!ft.ep && T > ft.next && zone !== 'corr') { ft.ep = true; ft.end = T + rr(26, 44); ft.glitch = 0.35; ft.tc0 = T; }
      else if (ft.ep && T > ft.end) { ft.ep = false; ft.next = T + rr(150, 250); ft.glitch = 0.3; }
    } else if (pr.footage !== 'auto' && ft.ep) ft.ep = false;
    const on = footageOn();
    if (dom.box) {
      dom.box.classList.toggle('hidden', !on && ft.glitch <= 0);
      dom.box.classList.toggle('on', on); dom.box.classList.toggle('glitch', ft.glitch > 0); dom.box.classList.toggle('cctv', st.on);
      if (on) {
        const t = Math.max(0, T - (st.on ? st.t0 : ft.tc0)), f = Math.floor((t % 1) * 30), s = Math.floor(t) % 60, m = Math.floor(t / 60) % 60, h = Math.floor(t / 3600);
        const txt = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`; if (dom.tc.textContent !== txt) dom.tc.textContent = txt;
        const lb = st.on ? st.label : (zone === 'main' ? 'CAM 1' : zone === 'hall' ? 'CAM 2' : zone === 'corr' ? 'CAM 3' : 'CAM 4'); if (dom.label.textContent !== lb) dom.label.textContent = lb;
        dom.skip.style.display = st.on ? '' : 'none';
        // the autofocus hunting for something: a small box wandering, the picture breathing out of focus
        ft.huntNext -= dt; if (ft.huntNext <= 0 && ft.hunt <= 0) { ft.hunt = 0.001; ft.huntDur = rr(0.7, 1.3); ft.huntNext = rr(5, 13); }
        let blur = 0; if (ft.hunt > 0) { ft.hunt += dt; const u = ft.hunt / ft.huntDur; if (u >= 1) ft.hunt = 0; else blur = Math.sin(Math.PI * u) * 1.5; }
        if (dom.canvas) dom.canvas.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : '';
        dom.focus.style.transform = `translate(${(noise(T * 0.8, 3) * 16).toFixed(1)}px, ${(noise(T * 0.7, 4) * 10).toFixed(1)}px) scale(${(1 + (ft.hunt > 0 ? 0.25 * Math.sin(ft.hunt * 6) : 0)).toFixed(2)})`;
      } else if (dom.canvas && dom.canvas.style.filter) dom.canvas.style.filter = '';
    }
    ft.glitch = Math.max(0, ft.glitch - dt);
  }

  // ---------------------------------------------------------------- 80 long locked-off takes
  const st = { on: false, t: 0, t0: 0, dur: 24, pos: [0, 0, 0], tgt: [0, 0, 0], fov: 86, label: 'CAM 1', lurkAt: 0, scareAt: 0, next: 150, lurked: false, scared: false };
  const H = C.roomH || 3.4, MIN = 3, MAX = 37;
  const SHOTS = [
    { p: [MIN, H - 0.95, MIN], t: [24, 1.2, 24], n: 'CAM 1' }, { p: [MAX, H - 0.95, MIN], t: [14, 1.1, 26], n: 'CAM 2' },
    { p: [MAX, H - 0.95, MAX - 2], t: [14, 1.2, 14], n: 'CAM 3' }, { p: [MIN, H - 0.95, MAX - 2], t: [26, 1.1, 14], n: 'CAM 4' },
  ];
  function startStatic() {
    if (st.on || !pr.statics || C.isGame() || zone !== 'main' || C.blocked()) return false;
    const sh = SHOTS[Math.floor(R() * SHOTS.length)];
    Object.assign(st, { on: true, t: 0, t0: T, dur: rr(22, 30), pos: sh.p, tgt: sh.t, label: sh.n, lurkAt: rr(8, 13), scareAt: rr(4, 9), lurked: false, scared: false });
    out.frozen = true; if (C.el.hud) C.el.hud.style.visibility = 'hidden'; if (spot) spot.visible = false;
    A.setFilter(2400, 0.25); ft.glitch = 0.5;
    return true;
  }
  function endStatic() {
    if (!st.on) return; st.on = false; out.frozen = false; st.next = T + rr(220, 320);
    if (C.el.hud) C.el.hud.style.visibility = ''; if (spot) spot.visible = true; A.setFilter(0, 0.15); ft.glitch = 0.4;
    lurk.mode = 'off'; lurk.op = 0; lurk.mesh.visible = false;
    camera.fov = lastFov = fov = BASE_FOV.main; camera.updateProjectionMatrix();
  }
  out.startStatic = startStatic; out.skipStatic = () => { if (st.on && st.t > 1.5) endStatic(); };
  function applyStatic(dt) {
    st.t += dt;
    const p = st.pos, g = st.tgt, dx = g[0] - p[0], dy = g[1] - p[1], dz = g[2] - p[2];
    camera.position.set(p[0], p[1], p[2]); camera.rotation.set(Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(-dx, -dz), 0);
    if (Math.abs(camera.fov - st.fov) > 0.01) { camera.fov = st.fov; camera.updateProjectionMatrix(); }
    if (!st.scared && st.t > st.scareAt) { st.scared = true; const D = C.getDress(); if (D && D.crowsScare && R() < 0.6) D.crowsScare(); }
    if (!st.lurked && st.t > st.lurkAt) { st.lurked = true; startLurkStatic(); }
    if (st.t > st.dur) endStatic();
  }

  // ---------------------------------------------------------------- 83 the thing kept just out of frame
  const lurk = { mode: 'off', t: 0, life: 0, side: 1, d: 9, az: 0, op: 0, next: rr(45, 80), q: 0, x: 0, z: 0, tx: 0, tz: 0 };
  {
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const g = cv.getContext('2d'), im = g.createImageData(64, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 64; x++) {
      const u = y / 255, dx = (x - 32) / (9 + 4 * Math.sin(u * 9)), body = Math.exp(-dx * dx) * (0.25 + 0.75 * sstep(0, 0.12, u)) * (1 - sstep(0.86, 1, u));
      const streak = 0.72 + 0.28 * Math.sin(x * 0.9 + y * 0.05) * Math.sin(y * 0.31), i = (y * 64 + x) * 4;
      im.data[i] = 206; im.data[i + 1] = 214; im.data[i + 2] = 218; im.data[i + 3] = Math.floor(255 * clamp(body * streak, 0, 1));
    }
    g.putImageData(im, 0, 0);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, fog: true });
    lurk.mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 2.7), mat); lurk.mesh.position.y = 1.35; lurk.mesh.visible = false; lurk.mesh.renderOrder = 4; lurk.mesh.frustumCulled = false; lurk.mat = mat;
    scene.add(lurk.mesh);
  }
  function startLurk() {
    if (!pr.edge || C.isGame() || zone !== 'main' || st.on || lurk.mode !== 'off') return;
    Object.assign(lurk, { mode: 'edge', t: 0, life: rr(16, 26), side: R() < 0.5 ? 1 : -1, d: rr(7.5, 11), az: player.yaw + (R() < 0.5 ? 1 : -1) * 1.1, q: 0 });
    lurk.mesh.visible = true; lurk.op = 0;
    const S = C.getSound(); if (S && R() < 0.45) S.fire('whisper');
  }
  function startLurkStatic() {
    // in a locked-off take it simply stands at the far edge of the frame, and is gone again a few seconds later
    const p = st.pos, g = st.tgt, yaw = Math.atan2(-(g[0] - p[0]), -(g[2] - p[2])), hh = Math.atan(Math.tan(st.fov * Math.PI / 360) * camera.aspect), side = R() < 0.5 ? 1 : -1;
    const az = yaw + side * Math.atan(0.68 * Math.tan(hh)), d = rr(15, 21); let x = p[0] - Math.sin(az) * d, z = p[2] - Math.cos(az) * d;
    x = clamp(x, 1.2, 38.8); z = clamp(z, 1.2, 38.8);
    Object.assign(lurk, { mode: 'static', t: 0, life: rr(5, 8), x, z }); lurk.mesh.position.set(x, 1.35, z); lurk.mesh.visible = true;
  }
  function lurkStep(dt) {
    if (lurk.mode === 'off') { lurk.next -= dt; if (lurk.next <= 0) { lurk.next = rr(60, 110) * (1.3 - 0.6 * th); startLurk(); } return; }
    lurk.t += dt;
    const fadeIn = sstep(0, 1.6, lurk.t), fadeOut = 1 - sstep(lurk.life - 1.3, lurk.life, lurk.t);
    let target = 0.55 * fadeIn * fadeOut;
    if (lurk.mode === 'edge') {
      if (zone !== 'main' || st.on) { lurk.t = Math.max(lurk.t, lurk.life - 1.3); }
      const hh = Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect), edge = Math.max(0.2, Math.atan(0.64 * Math.tan(hh)));            // inside the dark vignette, so it is only just there
      lurk.q -= dt;
      if (lurk.q <= 0) {                                                       // it only moves in jerks, twelve times a second
        const step = 1 / 12; lurk.q = step;
        let phi = wrap(lurk.az - player.yaw), a = Math.abs(phi);
        if (a < edge - 0.02) { phi += Math.sign(phi || lurk.side) * Math.min(2.4 * step * 1.0, edge - a + 0.02); lurk.az = player.yaw + phi; }   // you look at it: it slides away
        else if (a > edge + 0.04 && R() < 0.35) { phi -= Math.sign(phi) * Math.min(0.05, a - edge); lurk.az = player.yaw + phi; }                                        // out of frame it creeps back toward the edge
        const px = player.pos.x, pz = player.pos.z; let d = lurk.d;
        for (; d > 4.5; d -= 0.5) { const x = px - Math.sin(lurk.az) * d, z = pz - Math.cos(lurk.az) * d; if (x > 1 && x < 39 && z > 1 && z < 39) break; }
        if (d <= 4.5) target = 0, lurk.t = Math.max(lurk.t, lurk.life - 0.5);
        lurk.x = px - Math.sin(lurk.az) * d; lurk.z = pz - Math.cos(lurk.az) * d; lurk.mesh.position.set(lurk.x, 1.35, lurk.z);
      }
    }
    lurk.op += (target - lurk.op) * Math.min(1, dt * 4); lurk.mat.opacity = lurk.op;
    lurk.mesh.rotation.y = Math.atan2(camera.position.x - lurk.mesh.position.x, camera.position.z - lurk.mesh.position.z); lurk.mesh.rotation.z = Math.sin(T * 0.7) * 0.03;
    if (lurk.t >= lurk.life) { lurk.mode = 'off'; lurk.mesh.visible = false; lurk.op = 0; lurk.mat.opacity = 0; }
  }

  // ---------------------------------------------------------------- the frame
  function apply(dt) {
    dt = Math.min(dt, 0.1); T += dt; zone = zoneOf();
    const S = C.getSound(), D = C.getDress();
    const raw = S ? S.tension : (D ? D.danger : 0); th += (raw - th) * Math.min(1, dt * 1.6);
    const tired = 1 - clamp(player.stamina / 100, 0, 1), sprint = player.sprint ? 1 : 0;
    footageStep(dt);
    lurkStep(dt);
    if (st.on) { applyStatic(dt); return; }
    if (T > st.next && !C.isGame() && pr.statics && zone === 'main' && th < 0.2 && !player.sprint && player.time > 120) { st.next = T + 30; if (R() < 0.7) startStatic(); }

    const right = [Math.cos(player.yaw), -Math.sin(player.yaw)], fwd = [-Math.sin(player.yaw), -Math.cos(player.yaw)];
    let rx = camera.rotation.x, ry = camera.rotation.y, rz = camera.rotation.z, px = camera.position.x, py = camera.position.y, pz = camera.position.z;

    // 77 handheld shake: slow wandering noise; more when running, tired or scared, and more when "filming"
    const film = footageOn() ? 2.2 : 1;
    const sA = pr.shake ? (0.0011 + 0.0022 * th + 0.004 * sprint + 0.0025 * tired) * film : 0;
    rx += noise(T * 1.3, 1) * sA; ry += noise(T * 1.1, 2) * sA * 0.8; rz += noise(T * 0.9, 3) * sA * 1.4;
    px += noise(T * 1.5, 4) * sA * 3; py += noise(T * 1.2, 5) * sA * 3;

    // 82 head bob sway and breathing
    if (pr.sway) {
      const mv = player.moving ? 1 : 0, sw = Math.sin(player.bob * 0.5), lat = sw * (sprint ? 0.045 : 0.025) * mv;
      px += right[0] * lat; pz += right[1] * lat; rz += sw * 0.004 * mv;
      const b = S && S.breath ? S.breath() : null, ph = b ? b.phase : (T * (0.2 + 0.4 * tired)) % 1, k = Math.sin(TAU * ph - Math.PI / 2);
      const amp = 0.0045 + 0.012 * clamp(tired * 1.5 + sprint * 0.4 + th * 0.5, 0, 1);
      py += k * amp; rx += k * amp * 0.35;
    }

    // 76 Dutch angles
    tiltNext -= dt; if (tiltNext <= 0) { tiltNext = rr(70, 140); if (th > 0.05 && R() < 0.8) tiltEvStart(); }
    if (th > 0.4 && prevTh <= 0.4) tiltEvStart(); prevTh = th;
    if (tiltEvT > 0) { tiltEvT -= dt; if (tiltEvT <= 0) tiltEv = 0; }
    const tTarget = pr.tilt ? (zone === 'room' ? 0.1 : 0) + th * 0.05 * Math.sin(T * 0.21) + tiltEv + 0.008 * noise(T * 0.2, 7) : 0;
    tilt += (tTarget - tilt) * Math.min(1, dt * 1.6); rz += tilt;

    // 81 a narrowing field of view; 78 push-ins and the dolly zoom
    let fTarget = BASE_FOV[zone] - (pr.tunnel ? 12 * th + 6 * tired : 0) + 3 * sprint - pushOffset(dt);
    if (dolly.on) {
      dolly.t += dt; const u = dolly.t / dolly.dur;
      if (u >= 1) { dolly.on = false; dolly.next = T + rr(150, 240); }
      else {
        const d0 = dolly.dist * Math.pow(Math.sin(Math.PI * u), 1.5);                       // metres pulled back (negative: pushed in)
        const s = C.clampMove(player.pos.x, player.pos.z, -fwd[0] * d0, -fwd[1] * d0), ox = s.x - player.pos.x, oz = s.z - player.pos.z;
        const back = -(ox * fwd[0] + oz * fwd[1]);                                          // how far it really got
        px += ox; pz += oz;
        fTarget = 2 * Math.atan(Math.tan(fTarget * Math.PI / 360) * DOLLY_D / (DOLLY_D + back)) * 180 / Math.PI;
      }
    } else if (!st.on && T > dolly.next && th > 0.35 && R() < 0.01) punch();
    fov += (clamp(fTarget, 38, 108) - fov) * Math.min(1, dt * 2.2);
    if (Math.abs(fov - lastFov) > 0.02) { camera.fov = fov; camera.updateProjectionMatrix(); lastFov = fov; }

    // a short glitch when footage begins or ends
    if (ft.glitch > 0) { px += (R() - 0.5) * 0.02; ry += (R() - 0.5) * 0.004; }

    camera.position.set(px, py, pz); camera.rotation.set(rx, ry, rz);
  }

  function reset() { endStatic(); push.on = false; dolly.on = false; tilt = tiltEv = 0; lurk.mode = 'off'; lurk.mesh.visible = false; ft.ep = false; if (dom.box) dom.box.classList.add('hidden'); if (dom.canvas) dom.canvas.style.filter = ''; fov = lastFov = camera.fov = BASE_FOV.main; camera.updateProjectionMatrix(); out.frozen = false; }
  Object.assign(out, { apply, reset, startLurk, lurk, st, ft });
  Object.defineProperty(out, 'state', { get() { return { zone, tilt, fov, th, push: push.on, dolly: dolly.on, footage: footageOn(), st: st.on, stT: st.t, lurk: lurk.mode, lurkOp: lurk.op, lurkPos: [lurk.mesh.position.x, lurk.mesh.position.z] }; } });
  return out;
}
