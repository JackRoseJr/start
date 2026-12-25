// Ground height for every map kind. Mirrors tools/terrain.py exactly.
export const GROUND_SIZE = 24;
export const GROUND_SEGS = 48;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export function height(kind, x, z, s) {
  const n = 0.18 * Math.sin(0.9 * x + s) * Math.cos(0.7 * z + 2 * s)
    + 0.10 * Math.sin(1.7 * x + 0.5 * z + 3 * s)
    + 0.06 * Math.cos(2.3 * z - 0.8 * x + s);
  const r = Math.sqrt(x * x + z * z);
  let e = clamp((r - 2.5) / 4, 0, 1);
  e = e * e * (3 - 2 * e);
  switch (kind) {
    case 'table': case 'city': return 0;
    case 'flat': return n * 0.4 * e;
    case 'hills': return n * 0.4 + e * (n * 2.5 + 0.5 * (Math.sin(0.4 * x + s) + 1));
    case 'dunes': return e * (0.6 * Math.sin(0.45 * x + 0.25 * z + s) + 0.5) + n * 0.3;
    case 'craters': {
      let h = n * 0.5 * e;
      for (let i = 0; i < 6; i++) {
        const cx = 7 * Math.sin(s * 3 + i * 2.1), cz = 7 * Math.cos(s * 5 + i * 1.7);
        const d = Math.hypot(x - cx, z - cz);
        h += e * (-0.5 * Math.exp(-d * d / 1.5) + 0.25 * Math.exp(-((d - 1.5) ** 2) / 0.25));
      }
      return h;
    }
    case 'mountain':
      return n * 0.5 * e + 5 * Math.exp(-(x * x + (z + 9) ** 2) / 14) + 3 * Math.exp(-((x - 7) ** 2 + (z + 7) ** 2) / 10);
    case 'valley': return n * 0.5 * e + e * 0.06 * x * x;
    case 'island': return 0.15 + n * 0.4 * e - e * Math.max(0, r - 6.5) * 0.35;
    case 'seabed': return e * (0.08 * Math.sin(2 * x + s) + n * 0.5);
  }
  return 0;
}
