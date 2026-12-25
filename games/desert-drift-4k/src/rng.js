/* The random numbers Desert Drift used (PCG32, as Godot has it), so every dune, cactus and rock stands where it stood.
   Produced by Jack Orville Rose Jr. */
const M = (1n << 64n) - 1n, MUL = 6364136223846793005n, INC = (1442695040888963407n << 1n) | 1n;
export class Rng {
  constructor(seed) { this.s = 0n; this.u32(); this.s = (this.s + BigInt.asUintN(64, BigInt(seed))) & M; this.u32(); }
  u32() { const o = this.s; this.s = (o * MUL + INC) & M; const x = Number(((o >> 18n) ^ o) >> 27n & 0xffffffffn) >>> 0, r = Number(o >> 59n); return ((x >>> r) | (x << ((32 - r) & 31))) >>> 0; }
  f() { const p = this.u32(); if (!p) return 0; const m = Math.fround((this.u32() | 0x80000001) >>> 0); return Math.fround(m * Math.pow(2, -32 - Math.clz32(p))); }
  r(a, b) { return this.f() * (b - a) + a; }
  i(a, b) { const n = b - a + 1; return a + this.u32() % n; }
}
/* a small quick one for everything that is new here */
export const quick = seed => { let a = seed >>> 0; const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.r = (a, b) => a + (b - a) * f(); f.g = () => (f() + f() + f() + f() - 2) * 1.2; return f; };
