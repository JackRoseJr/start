// Runs Rally!!'s own stage generator for its five invented world stages and writes their line and heights.
import fs from 'fs'; import vm from 'vm';
const src = fs.readFileSync('/home/claude/start/games/rally/js/stage.js', 'utf8');
const ctx = vm.createContext({ console, Math, Float64Array, Float32Array, Uint8Array, Int16Array, Int32Array, Map, Set, atob: s => Buffer.from(s, 'base64').toString('binary') });
vm.runInContext(src + '\n;globalThis.__S = STAGES; globalThis.__C = Stage;', ctx);
const out = [];
for (const d of ctx.__S.slice(0, 5)) { const s = new ctx.__C(d); const p = [], y = []; for (let i = 0; i < s.n; i++) { p.push([+s.X[i].toFixed(2), +s.Z[i].toFixed(2), +s.Y[i].toFixed(2)]); }
  out.push({ id: d.id, name: d.name, region: d.region, blurb: d.blurb, surface: d.surface, hw: d.hw, env: d.env, p }); console.log(d.id, s.n, s.finishS); }
fs.writeFileSync('/home/claude/work/out/invented.json', JSON.stringify(out));
