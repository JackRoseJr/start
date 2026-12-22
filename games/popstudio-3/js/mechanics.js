// PopStudio03 paper-mechanics library — a line-for-line port of blender_scripts/mechmath.py.
// tests/test_web_mechanics.py checks this file against the Python original for every demo book.
//
// Page frame: origin = middle of the gutter on the page surface, +x = reading direction,
// +y = away from the reader (top of the page), +z = up out of the page.

export const PAGE_W = 0.205, PAGE_H = 0.27, CARD_T = 0.0004, LAYER = 0.0006;
const STAND_Y0 = -0.02, STAND_GAP = 0.010;
const FLAT_Y0 = -PAGE_H / 2 + 0.022, FLAT_Y1 = -0.03, TAB_Y = -PAGE_H / 2 + 0.008;
const STANDING = new Set(["v_fold", "box_popup", "tunnel", "floating_layer", "slider", "pivot", "honeycomb",
  "pull_up", "thread", "slats", "accordion"]);
const TAU = Math.PI * 2, RAD = Math.PI / 180;

// ---------------------------------------------------------------- easing
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export function easeOvershoot(x, amount = 0.08) {
  x = clamp(x);
  if (x >= 1) return 1;
  if (x <= 0.8) return smooth(x / 0.8);
  const k = (x - 0.8) / 0.2;
  return 1 + amount * Math.sin(Math.PI * k) * (1 - k);
}
export const flex = (t, seed, amp = 1) => amp * (0.6 * Math.sin(t * 7.3 + seed) + 0.4 * Math.sin(t * 11.9 + seed * 2.1));
export function interpControl(ctrl, t) {
  if (!ctrl || !ctrl.length) return 0;
  if (t <= ctrl[0][0]) return ctrl[0][1];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const [t0, v0] = ctrl[i], [t1, v1] = ctrl[i + 1];
    if (t0 <= t && t <= t1) return v0 + (v1 - v0) * easeOvershoot((t - t0) / Math.max(1e-6, t1 - t0), 0.06);
  }
  return ctrl[ctrl.length - 1][1];
}

// ---------------------------------------------------------------- vectors
const vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const vmul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
function rotAxis(v, axis, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return vadd(vadd(vmul(v, c), vmul(cross(axis, v), s)), vmul(axis, dot(axis, v) * (1 - c)));
}
const get = (o, k, d) => (o && o[k] !== undefined && o[k] !== null ? o[k] : d);
const hypot = Math.hypot;

// ---------------------------------------------------------------- parts
export class Part {
  constructor(name, center, right, up, w, h, o = {}) {
    this.name = name; this.center = center; this.right = right; this.up = up; this.w = w; this.h = h;
    this.kind = o.kind || "card"; this.art = o.art ?? null; this.uv = o.uv || [0, 0, 1, 1];
    this.back_art = o.back_art ?? null; this.color = o.color || "#efe6d2"; this.thick = o.thick ?? CARD_T;
    this.elem = o.elem || ""; this.on_left = !!o.on_left; this.back_flip = o.back_flip || "u";
  }
  get normal() { return norm(cross(this.right, this.up)); }
  corners() {
    const out = [], n = this.normal;
    for (const sx of [-.5, .5]) for (const sy of [-.5, .5]) for (const sz of [-.5, .5])
      out.push(vadd(this.center, vadd(vmul(this.right, sx * this.w), vadd(vmul(this.up, sy * this.h), vmul(n, sz * this.thick)))));
    return out;
  }
  transformed(f) {
    const tp = (p) => [0, 1, 2].map((i) => f[i][0] * p[0] + f[i][1] * p[1] + f[i][2] * p[2] + f[i][3]);
    const tv = (v) => [0, 1, 2].map((i) => f[i][0] * v[0] + f[i][1] * v[1] + f[i][2] * v[2]);
    const p = new Part(this.name, tp(this.center), tv(this.right), tv(this.up), this.w, this.h, this);
    return p;
  }
}

function card(name, foot, right, up, w, h, lift = 0, o = {}) {
  return new Part(name, vadd(foot, vmul(up, lift + h / 2)), right, up, w, h, o);
}
function restOnPage(parts, z0) {
  let low = Infinity;
  for (const p of parts) if (p.kind !== "string") for (const c of p.corners()) low = Math.min(low, c[2]);
  if (low < z0) { const d = z0 - low + 0.0001; for (const p of parts) p.center = [p.center[0], p.center[1], p.center[2] + d]; }
  return parts;
}
const leanUp = (phi) => [0, Math.cos(phi), Math.sin(phi)];

// ---------------------------------------------------------------- mechanics
class Mechanic {
  constructor(el, aspect, params) { this.el = el; this.aspect = aspect; this.params = params; this.x = 0; this.y = 0; this.z = 0; this.tab_z = LAYER; }
  get id() { return this.el.id; }
  get art() { return this.el.art_ref; }
  get h() { return get(this.el.transform, "scale", 0.35) * PAGE_H; }
  get w() { return this.h / Math.max(0.05, this.aspect); }
  get lift() { return get(this.el.transform, "y", 0) * PAGE_H; }
  phi(u) { return Math.PI / 2 * smooth(clamp((u - 0.5) / 0.4)); }
  tabPoint() { return null; }
  standing(name, k, o = {}) {
    const up = leanUp(this.phi(k.u));
    const foot = [o.x ?? this.x, this.y + (o.dy || 0), Math.max(0.0001, this.z + (o.dz || 0))];
    return card(name, foot, [1, 0, 0], up, o.w || this.w, o.h || this.h, o.lift ?? this.lift,
      { art: o.art || this.art, elem: this.id, kind: o.kind, color: o.color });
  }
  tab(k, travel = 0.5) {
    const x = this.x + (k.c - 0.5) * travel * 0.12;
    return new Part(this.id + "_tab", [x, TAB_Y, this.tab_z], [1, 0, 0], [0, 1, 0], 0.05, 0.012,
      { kind: "card", art: "prop:pull_tab", elem: this.id });
  }
}

class Flat extends Mechanic {
  parts() {
    const hh = Math.min(this.h, FLAT_Y1 - FLAT_Y0), ww = hh / Math.max(.05, this.aspect);
    return [new Part(this.id, [this.x, this.y, this.z], [1, 0, 0], [0, 1, 0], ww, hh, { art: this.art, elem: this.id })];
  }
}
class Tunnel extends Mechanic {
  parts(k) {
    const p = [this.standing(this.id, k)], up = leanUp(this.phi(k.u));
    for (const s of [-1, 1]) {
      const x = this.x + s * (this.w / 2 + 0.004);
      p.push(card(`${this.id}_strip${s}`, [x, this.y, this.z], [1, 0, 0], up, 0.006, Math.min(this.h * 0.25, 0.02), 0,
        { kind: "paper", color: "#d9cdb5", elem: this.id }));
    }
    return p;
  }
}
class VFold extends Mechanic {
  parts(k) {
    const ang = get(this.params, "angle", 25) * RAD * (this.x >= 0 ? 1 : -1);
    const right = norm([Math.cos(ang), Math.sin(ang), 0]);
    let up = leanUp(this.phi(k.u));
    up = norm(vsub(up, vmul(right, dot(up, right))));
    return [card(this.id, [this.x, this.y, this.z], right, up, this.w, this.h, this.lift, { art: this.art, elem: this.id })];
  }
}
class BoxPopup extends Mechanic {
  parts(k) {
    const up = leanUp(this.phi(k.u)), d = get(this.params, "box_depth", 0.18) * PAGE_H, hb = this.h * 0.9;
    const front = card(this.id, [this.x, this.y, this.z + LAYER], [1, 0, 0], up, this.w, this.h, this.lift, { art: this.art, elem: this.id });
    const back = card(this.id + "_back", [this.x, this.y + d, this.z], [1, 0, 0], up, this.w * 0.96, hb, 0,
      { kind: "paper", color: get(this.params, "back_color", "#d9c7a3"), elem: this.id });
    const ta = vadd([this.x, this.y, this.z], vmul(up, hb)), tb = vadd([this.x, this.y + d, this.z], vmul(up, hb));
    const roof = new Part(this.id + "_roof", vmul(vadd(ta, tb), .5), [1, 0, 0], norm(vsub(tb, ta)), this.w * 0.96, d,
      { kind: "paper", color: get(this.params, "roof_color", "#b78a5a"), elem: this.id });
    return [front, back, roof];
  }
}
class FloatingLayer extends Mechanic {
  parts(k) {
    const s = get(this.params, "strut", 0.12) * PAGE_H;
    const out = [this.standing(this.id, k, { lift: this.lift + s })];
    [-0.3, 0.3].forEach((dx, i) => out.push(this.standing(`${this.id}_strut${i}`, k,
      { w: 0.008, h: s + 0.01, x: this.x + dx * this.w, lift: this.lift, kind: "paper", color: "#efe6d2" })));
    return out;
  }
}
class Slider extends Mechanic {
  parts(k) {
    const dx = get(this.params, "dx", 0.4) * PAGE_W, dz = get(this.params, "dz", 0) * PAGE_H, arc = get(this.params, "arc", 0) * PAGE_H;
    const c = k.c, x = this.x + dx * c;
    const lift = Math.max(0, this.lift + dz * c + arc * Math.sin(Math.PI * c) + 0.002 * flex(k.t, k.seed) * c * (1 - c));
    return [this.standing(this.id, k, { x, lift }),
      this.standing(this.id + "_track", k, { w: Math.abs(dx) + this.w * 0.3, h: 0.006, x: this.x + dx / 2, lift: 0.004,
        kind: "paper", color: "#c9b99a", dy: 0.0025, dz: -LAYER / 2 }),
      this.tab(k, dx ? dx / 0.12 : 0.5)];
  }
  tabPoint(k) { return this.tab(k).center; }
}
class Pivot extends Mechanic {
  parts(k) {
    const up0 = leanUp(this.phi(k.u)), right0 = [1, 0, 0], n = norm(cross(right0, up0));
    const ang = get(this.params, "angle", 60) * RAD * k.c + 1.5 * RAD * flex(k.t, k.seed) * k.c * (1 - k.c);
    const [px, py] = get(this.params, "pivot", [ang < 0 ? 1 : 0, 0]);
    const baseC = vadd([this.x, this.y, this.z], vmul(up0, this.lift + this.h / 2));
    const piv = vadd(baseC, vadd(vmul(right0, (px - .5) * this.w), vmul(up0, (py - .5) * this.h)));
    let c = vadd(piv, rotAxis(vsub(baseC, piv), n, ang));
    const drop = get(this.params, "drop", 0) * PAGE_H * smooth((k.c - 0.5) * 2);
    c = vsub(c, vmul(up0, drop));
    const part = new Part(this.id, c, rotAxis(right0, n, ang), rotAxis(up0, n, ang), this.w, this.h, { art: this.art, elem: this.id });
    const minz = Math.min(...part.corners().map((p) => p[2]));
    if (minz < this.z) part.center = vadd(part.center, vmul(up0, (this.z - minz) / Math.max(1e-6, up0[2]) + 0.0002));
    const out = [part];
    if (get(this.params, "base", null)) out.push(this.standing(this.id + "_base", k, { art: this.params.base, kind: "card", dy: 0.003, dz: -LAYER / 2 }));
    out.push(this.tab(k));
    return out;
  }
  tabPoint(k) { return this.tab(k).center; }
}
class Volvelle extends Mechanic {
  parts(k) {
    const ang = TAU * get(this.params, "turns", 1) * k.c;
    let r = this.h / 2, up0, n, c;
    const wheel = get(this.params, "wheel", null);
    if (get(this.params, "mount", "flat") === "stand") {
      up0 = leanUp(this.phi(k.u)); n = norm(cross([1, 0, 0], up0));
      const hw = !wheel ? r / Math.max(.05, this.aspect) : r;
      c = vadd([this.x, this.y, this.z], vmul(up0, this.lift + hypot(Math.max(r, hw), r) + 0.002));
    } else {
      up0 = [0, 1, 0]; n = [0, 0, 1]; c = [this.x, this.y, this.z]; r = Math.min(r, (FLAT_Y1 - FLAT_Y0) / 2);
    }
    const right = rotAxis([1, 0, 0], n, -ang), up = rotAxis(up0, n, -ang), out = [];
    if (wheel) {
      out.push(new Part(this.id + "_wheel", vsub(c, vmul(n, 0.0008)), right, up, r * 2, r * 2, { art: wheel, elem: this.id }));
      const w = r * 2 / Math.max(.05, this.aspect) * 0.6, h = r * 1.2;
      out.push(get(this.params, "ride", false)
        ? new Part(this.id, c, right, up, w, h, { art: this.art, elem: this.id })
        : new Part(this.id, c, rotAxis([1, 0, 0], n, 0), up0, w, h, { art: this.art, elem: this.id }));
    } else {
      out.push(new Part(this.id, c, right, up, r * 2 / Math.max(.05, this.aspect), r * 2, { art: this.art, elem: this.id }));
    }
    out.push(new Part(this.id + "_thumb", vadd(c, vmul(rotAxis(up0, n, -ang), r * 0.98)), right, up, 0.012, 0.008,
      { kind: "paper", color: "#c94f3b", elem: this.id }));
    return out;
  }
  tabPoint(k) { const p = this.parts(k); return p[p.length - 1].center; }
}
class Flap extends Mechanic {
  parts(k) {
    const hh = Math.min(this.h, FLAT_Y1 - FLAT_Y0), ww = hh / Math.max(.05, this.aspect);
    const hinge = get(this.params, "hinge", "bottom"), ang = get(this.params, "angle", 150) * RAD * k.c, out = [];
    if (get(this.params, "under", null))
      out.push(new Part(this.id + "_under", [this.x, this.y, this.z - LAYER / 2], [1, 0, 0], [0, 1, 0], ww * 0.94, hh * 0.94,
        { art: this.params.under, elem: this.id }));
    const cover = get(this.params, "cover", "prop:flap");
    if (hinge === "bottom") {
      const hp = [this.x, this.y - hh / 2, this.z + LAYER], up = rotAxis([0, 1, 0], [1, 0, 0], ang);
      out.push(new Part(this.id, vadd(hp, vmul(up, hh / 2)), [1, 0, 0], up, ww, hh, { art: cover, back_art: this.art, elem: this.id, back_flip: "v" }));
    } else {
      const s = hinge === "left" ? -1 : 1, hp = [this.x + s * ww / 2, this.y, this.z + LAYER];
      const right = rotAxis([1, 0, 0], [0, 1, 0], s * ang);
      out.push(new Part(this.id, vadd(hp, vmul(right, -s * ww / 2)), right, [0, 1, 0], ww, hh, { art: cover, back_art: this.art, elem: this.id }));
    }
    return out;
  }
  tabPoint(k) { const ps = this.parts(k), p = ps[ps.length - 1]; return vadd(p.center, vmul(p.up, -p.h / 2 + 0.006)); }
}
class Accordion extends Mechanic {
  parts(k) {
    const rise = get(this.params, "rise", 0.3) * PAGE_H * smooth(k.c) + 0.002 * flex(k.t, k.seed) * k.c;
    const up = leanUp(this.phi(k.u)), out = [];
    if (get(this.params, "mode", null) === "stack") {
      const n = Math.trunc(get(this.params, "count", 10)), art = get(this.params, "stack_art", this.art);
      const hs = this.h / n, ws = this.w;
      for (let i = 0; i < n; i++) {
        const lift = this.lift + i * (hs * 0.25 + rise / Math.max(1, n - 1));
        out.push(card(`${this.id}_${String(i).padStart(2, "0")}`, [this.x, this.y + i * 0.0009, this.z], [1, 0, 0], up, ws, hs, lift, { art, elem: this.id }));
      }
      if (get(this.params, "top_art", null))
        out.push(card(this.id + "_top", [this.x, this.y + n * 0.0009, this.z], [1, 0, 0], up, ws * 0.5, ws * 0.5 * 0.9,
          this.lift + n * (hs * 0.25 + rise / Math.max(1, n - 1)) + hs, { art: this.params.top_art, elem: this.id }));
      return out;
    }
    const folds = Math.trunc(get(this.params, "folds", 6)), seg = Math.max(rise / folds, 1e-4), p = Math.max(seg * 1.05, 0.012);
    const a = Math.sqrt(Math.max(0, p * p - seg * seg)), n = norm(cross([1, 0, 0], up));
    const base = vadd([this.x, this.y, this.z], vmul(up, this.lift)), verts = [];
    for (let i = 0; i <= folds; i++) verts.push(vadd(base, vadd(vmul(up, i * seg), vmul(n, i % 2 ? a : 0))));
    for (let i = 0; i < folds; i++)
      out.push(new Part(`${this.id}_fold${i}`, vmul(vadd(verts[i], verts[i + 1]), .5), [1, 0, 0], norm(vsub(verts[i + 1], verts[i])),
        this.w * 0.3, p, { kind: "paper", color: get(this.params, "color", "#e9dfc8"), elem: this.id }));
    out.push(new Part(this.id, vadd(verts[folds], vmul(up, this.h / 2)), [1, 0, 0], up, this.w, this.h, { art: this.art, elem: this.id }));
    return out;
  }
}
class Honeycomb extends Mechanic {
  parts(k) {
    const r = get(this.params, "radius", 0.45) * this.w, n = Math.trunc(get(this.params, "sheets", 14));
    const phi = this.phi(k.u), up = leanUp(phi);
    const axisC = vadd([this.x, this.y + r, this.z], vmul(up, this.lift + r)), nrm = norm(cross([1, 0, 0], up));
    const out = [], spread = TAU * smooth(phi / (Math.PI / 2));
    for (let i = 0; i < n; i++) {
      const d = rotAxis([1, 0, 0], up, -spread * i / Math.max(1, n - 1));
      out.push(new Part(`${this.id}_tissue${String(i).padStart(2, "0")}`, vadd(axisC, vmul(d, r / 2)), d, up, r, 2 * r,
        { kind: "tissue", color: get(this.params, "color", "#f4f0e6"), thick: 0.00015, elem: this.id }));
    }
    let front = vadd(axisC, vmul(nrm, (r + 0.003) * Math.sin(phi) + 0.0012));
    front = vsub(front, vmul(up, r));
    out.push(new Part(this.id, vadd(front, vmul(up, this.h / 2)), [1, 0, 0], up, this.w, this.h, { art: this.art, elem: this.id }));
    return restOnPage(out, this.z);
  }
}
class PullUp extends Mechanic {
  parts(k) {
    const rise = get(this.params, "rise", 0.45) * this.h * smooth(k.c);
    return [this.standing(this.id, k, { lift: this.lift + rise }),
      this.standing(this.id + "_pocket", k, { h: this.h * 0.5, w: this.w * 1.1, lift: this.lift, kind: "paper",
        color: get(this.params, "pocket_color", "#8c6e4c"), dy: -0.003, dz: LAYER / 2 }),
      this.tab(k)];
  }
  tabPoint(k) { return this.tab(k).center; }
}
class Thread extends Mechanic {
  parts(k) {
    const postH = get(this.params, "post", 0.55) * PAGE_H, length = get(this.params, "length", 0.25) * PAGE_H;
    const up = leanUp(this.phi(k.u));
    const post = this.standing(this.id + "_post", k, { w: 0.006, h: postH, x: this.x - 0.05, lift: 0, kind: "paper", color: "#6b4423" });
    const arm = card(this.id + "_arm", vadd([this.x - 0.05, this.y, this.z], vmul(up, postH - 0.006)), [1, 0, 0], up, 0.055, 0.006, 0,
      { kind: "paper", color: "#6b4423", elem: this.id });
    arm.center = [arm.center[0] + 0.025, arm.center[1], arm.center[2]];
    const tip = vadd([this.x, this.y, this.z], vmul(up, postH - 0.006));
    const L = 0.01 + length * smooth(k.c), swing = 6 * RAD * Math.sin(k.t * 2.4 + k.seed) * smooth(k.c);
    const n = norm(cross([1, 0, 0], up)), dn = rotAxis(vmul(up, -1), n, swing);
    const string = new Part(this.id + "_string", vadd(tip, vmul(dn, L / 2)), norm(cross(dn, n)), vmul(dn, -1), 0.0008, L,
      { kind: "string", color: "#f2f2f2", thick: 0.0008, elem: this.id });
    const end = vadd(tip, vmul(dn, L));
    const cd = new Part(this.id, vadd(end, vmul(dn, this.h / 2)), norm(cross(dn, n)), vmul(dn, -1), this.w, this.h, { art: this.art, elem: this.id });
    cd.center = vadd(cd.center, vmul(n, 0.003));
    return [post, arm, string, cd];
  }
  tabPoint(k) { const ps = this.parts(k); return ps[3].center; }
}
class Slats extends Mechanic {
  parts(k) {
    const n = Math.trunc(get(this.params, "count", 8)), to = get(this.params, "to_art", this.art);
    const up = leanUp(this.phi(k.u)), nrm = norm(cross([1, 0, 0], up)), hs = this.h / n, out = [];
    for (let i = 0; i < n; i++) {
      const ki = smooth(clamp(k.c * 1.6 - i / n * 0.6)), sup = rotAxis(up, [1, 0, 0], Math.PI * ki);
      const c = vadd(vadd([this.x, this.y, this.z], vmul(up, this.lift + hs * (i + .5))), vmul(nrm, 0.002));
      out.push(new Part(`${this.id}_slat${String(i).padStart(2, "0")}`, c, [1, 0, 0], sup, this.w, hs * 0.97,
        { art: this.art, back_art: to, uv: [0, i / n, 1, i / n + 1 / n], elem: this.id, back_flip: "v" }));
    }
    out.push(this.standing(this.id + "_frame", k, { kind: "paper", color: "#e9dfc8", dy: 0.004, dz: -LAYER / 2 }));
    out.push(this.tab(k));
    return out;
  }
  tabPoint(k) { return this.tab(k).center; }
}

const CLASSES = { flat: Flat, tunnel: Tunnel, v_fold: VFold, box_popup: BoxPopup, floating_layer: FloatingLayer,
  slider: Slider, pivot: Pivot, volvelle: Volvelle, flap: Flap, accordion: Accordion, honeycomb: Honeycomb,
  pull_up: PullUp, thread: Thread, slats: Slats };

function yExtent(m) {
  const p = m.params, mech = m.el.mechanic;
  if (mech === "box_popup") return [0.004, get(p, "box_depth", 0.18) * PAGE_H + 0.004];
  if (mech === "v_fold") { const e = m.w / 2 * Math.abs(Math.sin(get(p, "angle", 25) * RAD)) + 0.004; return [e, e]; }
  if (mech === "honeycomb") { const r = get(p, "radius", 0.45) * m.w; return [0.006, 2 * r + 0.004]; }
  if (mech === "slats") { const e = m.h / Math.trunc(get(p, "count", 8)) / 2 + 0.004; return [e, e + 0.004]; }
  if (mech === "accordion") return [0.016, 0.006 + (get(p, "mode", null) === "stack" ? get(p, "count", 10) * 0.0009 : 0)];
  if (["pull_up", "thread", "pivot", "slider"].includes(mech)) return [0.006, 0.008];
  if (mech === "volvelle" && get(p, "mount", null) === "stand") return [0.004, 0.004];
  return [0, 0];
}

export function layout(page, aspects) {
  const mechs = page.elements.map((el) => {
    const m = new CLASSES[el.mechanic](el, get(aspects, el.art_ref, 1.0), { ...(el.params || {}) });
    const side = get(el.transform, "side", "right"), xp = get(el.transform, "x", 0.5);
    m.x = side === "left" ? (xp - 1) * PAGE_W : side === "center" ? (xp - 0.5) * PAGE_W * 0.5 : xp * PAGE_W;
    return m;
  });
  const stand = mechs.filter((m) => STANDING.has(m.el.mechanic) || (m.el.mechanic === "volvelle" && get(m.params, "mount", null) === "stand"));
  const flat = mechs.filter((m) => !stand.includes(m));
  stand.sort((a, b) => get(a.el, "depth", 0.5) - get(b.el, "depth", 0.5));
  let y = STAND_Y0;
  stand.forEach((m, i) => {
    const [f, b] = yExtent(m);
    m.y = y + f; y = m.y + b + STAND_GAP;
    m.z = 2.5 * LAYER * (stand.length - i) + 0.0002;
  });
  [...flat].sort((a, b) => get(a.el, "depth", 0.5) - get(b.el, "depth", 0.5)).forEach((m, i) => {
    const hh = Math.min(m.h, FLAT_Y1 - FLAT_Y0);
    m.y = FLAT_Y0 + hh / 2 + (FLAT_Y1 - FLAT_Y0 - hh) * (1 - get(m.el, "depth", 0.5));
    m.z = LAYER * (i + 1) * 2 + 0.0002;
  });
  mechs.forEach((m, i) => { m.tab_z = 0.0002 + 0.0005 * (i + 1); });
  return mechs;
}

export function pageFrameLeft(u) {
  const g = Math.PI * (1 - u), c = Math.cos(g), s = Math.sin(g);
  return [[c, 0, s, 0], [0, 1, 0, 0], [-s, 0, c, 0]];
}
export const stableId = (s) => [...s].reduce((acc, ch, i) => acc + (i + 1) * ch.codePointAt(0), 0);
export function isLeft(m) {
  const side = get(m.el.transform, "side", "right");
  return side === "left" || (side === "center" && m.x < 0);
}

/** All parts of a spread. controlOf(m) may override the control value (interactive kiosk). */
export function spreadParts(page, aspects, u, t, seed = 0, mechs = null, local = false, controlOf = null) {
  mechs = mechs || layout(page, aspects);
  const out = [];
  for (const m of mechs) {
    let c = controlOf ? controlOf(m) : interpControl(m.el.control, t);
    c *= smooth((u - 0.6) / 0.38);
    const k = { u, c, t, seed: seed + (stableId(m.id) % 97) };
    const left = isLeft(m), fr = left && !local ? pageFrameLeft(u) : null;
    for (const p of m.parts(k)) {
      const q = fr ? p.transformed(fr) : p;
      q.on_left = left;
      out.push(q);
    }
  }
  return out;
}

export function tabPoint(m, u, c, t, seed = 0) {
  return m.tabPoint({ u, c: c * smooth((u - 0.6) / 0.38), t, seed: seed + (stableId(m.id) % 97) });
}
