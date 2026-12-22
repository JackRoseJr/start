/* Pitch shifter for slowed-down (or sped-up) playback: the app's sound arrives at the wrong pitch because it was
   played at another speed, and leaves at the right one. Overlapping grains are placed where they line up best with
   the grain before (WSOLA), so chords stay clean and drums stay tight. */
const H = 1536, D = 640, LC = 1024, N = 1 << 16, M = N - 1;
registerProcessor('pitch-back', class extends AudioWorkletProcessor {
  constructor() {
    super(); this.x = [new Float32Array(N), new Float32Array(N)]; this.w = 0; this.p = 1; this.n = 0; this.a = 0; this.b = 0; this.first = true;
    this.win = new Float32Array(H); for (let i = 0; i < H; i++) this.win[i] = .5 - .5 * Math.cos(Math.PI * (i + .5) / H);
    this.port.onmessage = e => { this.p = e.data.p; this.first = true; this.n = 0; for (const c of this.x) c.fill(0); };
  }
  mono(i) { i &= M; return this.x[0][i] + this.x[1][i]; }
  place() { // where the next grain starts reading
    const p = this.p, prev = this.a + p * H, far = Math.max(0, 2 * H * (p - 1)), need = Math.max(0, p * LC - far), base = Math.floor(this.w - far - need - D - 160);
    this.b = this.a; if (this.first) { this.a = this.b = base; this.first = false; return; }
    const S = 8, K = LC / S | 0, ref = new Float32Array(K); let e0 = 1e-9; for (let i = 0; i < K; i++) { const v = this.mono(Math.round(prev + p * i * S)); ref[i] = v; e0 += v * v; }
    let best = -2, at = base; const look = d => { let s = 0, e = 1e-9; for (let i = 0; i < K; i++) { const v = this.mono(Math.round(base + d + p * i * S)); s += v * ref[i]; e += v * v; } const c = s / Math.sqrt(e * e0); if (c > best) { best = c; at = base + d; } };
    for (let d = -D; d <= D; d += 5) look(d); const c = at - base; for (let d = c - 4; d <= c + 4; d++) look(d);
    this.a = at;
  }
  read(c, pos) { const i = Math.floor(pos), f = pos - i, x = this.x[c], a = x[(i - 1) & M], b = x[i & M], d = x[(i + 1) & M], e = x[(i + 2) & M]; return b + .5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); }
  process(I, O) {
    const i = I[0], o = O[0], len = o[0].length, L = i[0], R = i[1] || i[0];
    for (let k = 0; k < len; k++) {
      this.x[0][this.w & M] = L ? L[k] : 0; this.x[1][this.w & M] = R ? R[k] : 0; this.w++;
      if (this.n === 0) this.place();
      const g = this.win[this.n], q = this.p * this.n, pa = this.a + q, pb = this.b + this.p * H + q;
      for (let c = 0; c < o.length; c++) o[c][k] = this.read(c & 1, pa) * g + this.read(c & 1, pb) * (1 - g);
      if (++this.n === H) this.n = 0;
    }
    return true;
  }
});
