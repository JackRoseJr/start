// Timeline driver: plays a book exactly like a Blender render (port of build_scene.py's
// state(), camera rig and operating hand). Used by "Watch" autoplay and the headless renderer.
import * as THREE from "three";
import { easeOvershoot, smooth, interpControl } from "./mechanics.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Film {
  constructor(book3d, book) {
    this.b3 = book3d; this.book = book; this.sched = book.schedule;
    this.cover = this.sched.find((s) => s.kind === "cover");
    this.close = this.sched.find((s) => s.kind === "close");
    this.est = this.sched.find((s) => s.kind === "establish");
    this.pages = this.sched.filter((s) => s.kind === "page");
    this.duration = this.sched[this.sched.length - 1].end;
    this._buildCamera();
  }
  turnAngle(t, a, b) { return t <= a ? 0 : t >= b ? 180 : 180 * easeOvershoot((t - a) / (b - a), 0.015); }
  state(t) {
    let cover = this.turnAngle(t, this.cover.start + 0.4, this.cover.end - 0.2);
    let leaves = this.pages.map((p) => this.turnAngle(t, p.start, p.turn_end));
    if (t >= this.close.start) {
      const c = 180 * smooth((t - this.close.start - 0.5) / (this.close.end - this.close.start - 1.5));
      cover = 180 - c; leaves = leaves.map((a) => Math.min(a, 180 - c));
    }
    return { cover, leaves, t, pageStart: (i) => this.pages[i].start };
  }
  elementPoint(i, id, tAbs) {
    const sp = this.b3.spreads[i], m = sp.mechs.find((x) => x.id === id);
    if (!m) return null;
    const th = this.pages.map((_, j) => (j <= i ? 180 : 0));
    const tl = tAbs - this.pages[i].start, c = interpControl(m.el.control, tl);
    const p = m.parts({ u: 1, c, t: tl, seed: 0 })[0].center;
    return V(...p).applyMatrix4(this.b3.sideFrame(i, m.x < 0 || (m.el.transform || {}).side === "left", th));
  }
  _buildCamera() {
    const keys = [], add = (t, pos, aim, lens = 50, fstop = 4) => keys.push({ t, pos, aim, lens, fstop });
    const BW = 0.215, closed = V(BW / 2, 0, this.b3.Z_TOP), center = V(0, 0, 0.02);
    for (let k = 0; k < 4; k++) {
      const tt = this.est.start + (this.est.end - this.est.start) * k / 3, a = (-70 + 35 * k / 3) * Math.PI / 180, d = 0.75 - 0.1 * k / 3;
      add(tt, V(closed.x + d * Math.cos(a), d * Math.sin(a), 0.32 - 0.04 * k), closed, 50, 4);
    }
    add(this.cover.start + 0.2, V(0.15, -0.55, 0.42), closed, 45, 5.6);
    add(this.cover.end, V(0, -0.52, 0.45), center, 40, 5.6);
    this.pages.forEach((st, i) => {
      const T0 = st.start;
      add(T0 + 0.1, V(0, -0.5, 0.46), center, 40, 5.6);
      add(st.turn_end + 0.4, V(0.02, -0.44, 0.36), center, 45, 4);
      for (const m of this.b3.spreads[i].mechs) {
        const ctrl = m.el.control; if (!ctrl) continue;
        const a = ctrl[0][0], b = ctrl[ctrl.length - 1][0];
        const tgt = this.elementPoint(i, m.id, T0 + (a + b) / 2) || center, side = tgt.x < 0 ? -1 : 1;
        add(T0 + a - 0.3, tgt.clone().add(V(0.08 * side, -0.42, 0.3)), tgt, 55, 3.2);
        add(T0 + b + 0.4, tgt.clone().add(V(0.05 * side, -0.38, 0.27)), tgt, 58, 3.2);
      }
      add(st.end - 0.3, V(0, -0.46, 0.38), center, 45, 4);
    });
    add(this.close.start + 0.5, V(0, -0.5, 0.42), center, 45, 5.6);
    add(this.close.end, V(0.25, -0.95, 0.6), closed, 50, 5.6);
    keys.sort((p, q) => p.t - q.t); this.keys = keys;
  }
  camera(t) {
    const ks = this.keys;
    if (t <= ks[0].t) return ks[0];
    if (t >= ks[ks.length - 1].t) return ks[ks.length - 1];
    let j = 0; for (let i = 0; i < ks.length; i++) if (ks[i].t <= t) j = i;
    const k0 = ks[j], k1 = ks[Math.min(j + 1, ks.length - 1)], kp = ks[Math.max(j - 1, 0)], kn = ks[Math.min(j + 2, ks.length - 1)];
    const u = smooth((t - k0.t) / Math.max(1e-6, k1.t - k0.t));
    const cr = (a, b, c, d) => b.clone().multiplyScalar(2).add(c.clone().sub(a).multiplyScalar(u))
      .add(a.clone().multiplyScalar(2).sub(b.clone().multiplyScalar(5)).add(c.clone().multiplyScalar(4)).sub(d).multiplyScalar(u * u))
      .add(a.clone().negate().add(b.clone().multiplyScalar(3)).sub(c.clone().multiplyScalar(3)).add(d).multiplyScalar(u * u * u)).multiplyScalar(0.5);
    const shake = V(0.0012 * (Math.sin(t * 1.7 + 0.3) * 0.6 + Math.sin(t * 4.1) * 0.4), 0.0006 * Math.sin(t * 2.3 + 1.1),
      0.0012 * (Math.sin(t * 1.3 + 2) * 0.5 + Math.sin(t * 3.7) * 0.5));
    return { pos: cr(kp.pos, k0.pos, k1.pos, kn.pos).add(shake), aim: k0.aim.clone().lerp(k1.aim, u),
      lens: k0.lens + (k1.lens - k0.lens) * u, fstop: k0.fstop + (k1.fstop - k0.fstop) * u };
  }
  handAt(t, st) {
    for (const [i, pg] of this.pages.entries()) {
      if (t < pg.start || t > pg.end) continue;
      const tl = t - pg.start;
      for (const m of this.b3.spreads[i].mechs) {
        const ctrl = m.el.control; if (!ctrl) continue;
        const a = ctrl[0][0], b = ctrl[ctrl.length - 1][0];
        if (tl >= a - 0.7 && tl <= b + 0.7) return this.b3.mechPoint(i, m, st.leaves, interpControl(ctrl, tl), tl);
      }
    }
    return null;
  }
  /** Pose the whole scene at time t and render one frame. */
  frame(t, showHand = true) {
    const st = this.state(t);
    this.b3.update(st);
    const cam = this.camera(t);
    this.b3.setCamera(cam.pos, cam.aim, cam.lens, cam.fstop);
    const hp = showHand && this.book.hand !== false ? this.handAt(t, st) : null;
    this.b3.showHand(hp, !!hp, t);
    this.b3.render();
  }
}
