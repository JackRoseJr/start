// Flat-folding a square of paper. No Three.js here, so it is easy to test.
// A sheet is a list of convex faces, bottom to top: { pts:[[x,y]...], up:bool }.
// A fold is { a:[x,y], b:[x,y], deg }: the corner at a is carried to b.

export const HALF = 1; // the sheet spans -1..1

export function startSheet() {
  return [{ pts: [[-HALF, -HALF], [HALF, -HALF], [HALF, HALF], [-HALF, HALF]], up: true }];
}

function creaseOf({ a, b }) {
  const dx = a[0] - b[0], dy = a[1] - b[1], len = Math.hypot(dx, dy);
  if (len < 1e-6) return null;
  return { m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n: [dx / len, dy / len] };
}

const side = (c, p) => (p[0] - c.m[0]) * c.n[0] + (p[1] - c.m[1]) * c.n[1];

function clip(pts, c, keep) { // keep = +1 or -1
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length];
    const dp = side(c, p) * keep, dq = side(c, q) * keep;
    if (dp >= -1e-9) out.push(p);
    if ((dp > 1e-9 && dq < -1e-9) || (dp < -1e-9 && dq > 1e-9)) {
      const t = dp / (dp - dq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  }
  return out;
}

function area(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length];
    s += p[0] * q[1] - q[0] * p[1];
  }
  return Math.abs(s) / 2;
}

// Split the sheet into the part that stays and the part that moves.
export function split(faces, fold) {
  const c = creaseOf(fold);
  if (!c) return null;
  const stay = [], move = [];
  faces.forEach((f, layer) => {
    const s = clip(f.pts, c, -1), m = clip(f.pts, c, 1);
    if (s.length > 2 && area(s) > 1e-4) stay.push({ pts: s, up: f.up, layer });
    if (m.length > 2 && area(m) > 1e-4) move.push({ pts: m, up: f.up, layer });
  });
  return { c, stay, move };
}

const reflect = (c, p) => { const d = 2 * side(c, p); return [p[0] - d * c.n[0], p[1] - d * c.n[1]]; };

export function applyFold(faces, fold) {
  const s = split(faces, fold);
  if (!s || !s.move.length || !s.stay.length) return faces;
  const flipped = s.move.reverse().map((f) => ({ pts: f.pts.map((p) => reflect(s.c, p)).reverse(), up: !f.up }));
  return [...s.stay.map(({ pts, up }) => ({ pts, up })), ...flipped];
}

export const isUsefulFold = (folds, fold) => {
  let faces = startSheet();
  for (const f of folds) faces = applyFold(faces, f);
  return applyFold(faces, fold) !== faces && faces.length < 120;
};

const GAP = 0.004;

// 3D faces after `progress` folds (may be fractional, which shows paper mid-fold).
export function pose(folds, progress = folds.length) {
  let faces = startSheet();
  const whole = Math.max(0, Math.min(folds.length, Math.floor(progress)));
  let frac = Math.min(1, progress - whole);
  let done = whole;
  // The newest fold may stay half open ("pop up"), so draw it as a moving fold.
  if (frac <= 0 && whole === folds.length && whole > 0 && (folds[whole - 1].deg ?? 180) < 180) {
    done = whole - 1; frac = 1;
  }
  for (let i = 0; i < done; i++) faces = applyFold(faces, folds[i]);
  const flat = (list) => list.map((f, i) => ({ pts: f.pts.map(([x, y]) => [x, y, i * GAP]), up: f.up }));
  const fold = folds[done];
  if (!fold || frac <= 0) return flat(faces);
  const s = split(faces, fold);
  if (!s || !s.move.length || !s.stay.length) return flat(faces);
  const max = done === folds.length - 1 ? (fold.deg ?? 180) : 180;
  const angle = frac * max * Math.PI / 180;
  const out = s.stay.map((f, i) => ({ pts: f.pts.map(([x, y]) => [x, y, i * GAP]), up: f.up }));
  const total = s.stay.length + s.move.length;
  s.move.forEach((f, i) => {
    const from = (s.stay.length + i) * GAP, to = (total - 1 - i) * GAP;
    const z0 = from + (to - from) * (angle / Math.PI);
    out.push({
      up: f.up,
      pts: f.pts.map((p) => {
        const d = side(s.c, p), k = d * Math.cos(angle) - d;
        return [p[0] + k * s.c.n[0], p[1] + k * s.c.n[1], z0 + d * Math.sin(angle)];
      }),
    });
  });
  return out;
}

export function corners(folds) {
  let faces = startSheet();
  for (const f of folds) faces = applyFold(faces, f);
  return faces.flatMap((f) => f.pts);
}
