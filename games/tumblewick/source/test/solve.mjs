// Searches every stage with the real game physics: can the end and each stamp be reached?
import { buildLevel, newGame, stepPlayer, stepPlats, step, DT, waterY } from '../src/core.js';
import { LEVELS as L1 } from '../src/levels.js'; import { LEVELS2 } from '../src/levels2.js'; import { LEVELS3 } from '../src/levels3.js'; const LEVELS = [...L1, ...LEVELS2, ...LEVELS3];
import fs from 'fs';
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
const H = 9; // frames per action
const N0 = { l: 0, r: 0, u: 0, d: 0, j: 0, jp: 0, k: 0, rp: 0, tp: 0 };
const A = [{ r: 1 }, { r: 1, j: 1 }, { r: 1, j: 1, jp: 1 }, { r: 1, k: 1, rp: 1 }, { r: 1, k: 1, j: 1, jp: 1 }, { l: 1 }, { l: 1, j: 1 }, { l: 1, j: 1, jp: 1 }, { j: 1 }, { j: 1, jp: 1 }, {}, { r: 1, tp: 1 }, { l: 1, tp: 1 }, { d: 1 }, { r: 1, d: 1 }, { u: 1 }, { l: 1, k: 1, rp: 1 }];
const out = {}; const res = [];
for (let li = 0; li < LEVELS.length; li++) {
  if (only && !only.includes(li)) continue; const def = LEVELS[li]; let L; try { L = buildLevel(def); } catch (e) { console.log(li, def.name, 'BUILD ERROR', e.message); continue; }
  if (def.boss) { console.log(li, def.name, 'boss, x1', L.x1); continue; }
  const G = newGame(L, { solo: 1 });
  const t0 = Date.now(), seen = new Set(), stamps = [0, 0, 0]; const mode = def.mode || 'normal';
  const key = (p, t) => { let k = Math.round(p.x * 1.6) + '|' + Math.round(p.y * 1.6) + '|' + Math.round(p.vx / 4) + '|' + Math.round(p.vy / 5) + '|' + (p.hook >= 0 ? 1 : 0) + (p.curl ? 1 : 0) + (p.gr ? 1 : 0) + (p.dj ? 1 : 0) + (p.dive ? 1 : 0) + (p.rail + 1) + '|' + (L.bud ? G.pl.map(s => s.st ? 1 + (s.t / 2 | 0) : 0).join('') : '') + (L.mouse ? '|' + (p.chain + 1) + (p.still > 0 ? 1 + (p.still | 0) : 0) + (p.scd > 0 ? 1 : 0) + (p.dashed ? 1 : 0) + (p.dash > 0 ? 1 : 0) + (p.dcd > 0 ? 1 : 0) : ''); if (L.movy) k += '|' + (Math.floor(t * 2) % 16); return k; };
  L.bud = L.plats.some(p => p.k === 'bd' || p.k === 'ck'); L.movy = L.bolts.length || L.winds.some(w => w.per) || L.presses.length || L.plats.some(p => 'mv ci pe ti'.includes(p.k)) || L.waters.some(w => w.amp);
  // bucketed best-first on x, with an exhaustive tail for stamps
  const buckets = new Map(); let top = -1e9, cnt = 0, goal = null, nodes = 0, maxx = -99;
  const heap=[];const hp=n=>{n.f=n.t+1.5*(((L.end?L.end.x:0)-n.p.x)/8.2);let i=heap.length;heap.push(n);while(i){const q=(i-1)>>1;if(heap[q].f<=n.f)break;heap[i]=heap[q];i=q;}heap[i]=n;};const pp=()=>{const r=heap[0],n=heap.pop();if(heap.length){let i=0;for(;;){let c=2*i+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1].f<heap[c].f)c++;if(heap[c].f>=n.f)break;heap[i]=heap[c];i=c;}heap[i]=n;}return r;};let moved=false;
  const push = n => { if(!moved){hp(n);cnt++;return;} const b = Math.floor(n.p.x / 2); if (!buckets.has(b)) buckets.set(b, []); buckets.get(b).push(n); if (b > top) top = b; cnt++; };
  push({ p: { ...G.p }, t: 0, wt: 0, pl: G.pl.map(s => ({ ...s })), par: null, a: -1 });
  const acts = mode === 'fly' ? [{ j: 1 }, {}, { d: 1 }, { r: 1, j: 1 }, { l: 1 }] : mode === 'snow' ? [{}, { j: 1, jp: 1 }, { j: 1 }, ...(L.mouse ? [{ tp: 1 }] : [])] : L.mouse ? A.filter(a => !(a.d && a.r)) : A.slice(0, 15); if (L.mouse && mode === 'fly') acts.push({ tp: 1 });
  const LIM = +(process.env.LIM || 900000); const paths = [null, null, null]; let sweep = 0;
  while (cnt && nodes < LIM) {
    if(goal&&!moved){moved=true;cnt=0;for(const q of heap)push(q);heap.length=0;}
    let b,n0=null; if (!goal) { n0=pp(); }
    else { // look for the leftover stamps: go to the bucket closest to one
      const left = L.stamps.map((s, i) => [s, i]).filter(([, i]) => !stamps[i]); if (!left.length) break; const [s] = left[sweep++ % left.length]; const bs = Math.floor(s.x / 2); b = null; for (let d = 0; d < 200; d++) { for (const q of [bs - d, bs + d]) if ((buckets.get(q) || []).length) { b = q; break; } if (b !== null) break; } if (b === null) break;
    }
    let n=n0; if(!n){const arr = buckets.get(b), j=(Math.random() * arr.length) | 0; n=arr[j]; arr[j]=arr[arr.length-1]; arr.pop();} cnt--;
    for (let ai = 0; ai < acts.length; ai++) {
      const a = acts[ai]; if (L.mouse) { if (a.tp && (n.p.still > 0 || n.p.scd > 0 || a.l || mode === 'normal' && !n.p.gr)) continue; if (a.u && n.p.chain < 0) continue; if (a.d && n.p.chain < 0 && !n.p.swim && mode !== 'fly') continue; if (a.k && (a.j || n.p.dash > 0 || n.p.dcd > 0 || !n.p.gr && n.p.dashed)) continue; } else if (a.tp && L.hare && !L.plats.some((q, i) => q.k === 'bd' && !n.pl[i].st && Math.hypot(q.x - n.p.x, (q.y - n.p.y) * .8) < 7.6)) continue; if (a.tp && !L.gi && n.p.hook < 0 && !L.hooks.some(h => Math.abs(h.x - n.p.x) < 8 && h.y > n.p.y && h.y < n.p.y + 9)) continue;
      const p = { ...n.p }; G.p = p; G.t = n.t; G.wt = n.wt; G.wtp = n.wt; for (let i = 0; i < G.pl.length; i++) Object.assign(G.pl[i], n.pl[i]);
      let dead = false; nodes++;
      for (let f = 0; f < H; f++) {
        G.t += DT; G.ev.length = 0; const I = { ...N0, ...a }; if (f) { I.jp = 0; I.rp = 0; I.tp = 0; }
        if (n.p.curl && a.k === undefined && a.j) I.k = 1;
        stepPlats(G);
        stepPlayer(G, I); if (p.dead || p.x < -11) { dead = true; break; }
        for (const c of G.ents.ic) { }
        for (let i = 0; i < 3; i++) { const s = L.stamps[i]; if (s && !stamps[i] && Math.abs(s.x - p.x) < 1 && Math.abs(s.y + .3 - p.y - .6) < 1.2) { stamps[i] = 1; } }
        if (!goal && L.end && Math.abs(p.x - L.end.x) < 1.4 && (mode !== 'normal' || p.y < L.end.y + 5)) { goal = { par: n, a: ai, f, t: G.t }; break; }
      }
      if (dead) continue; if (p.x > maxx) maxx = p.x; const k = key(p, G.wt); if (seen.has(k)) continue; seen.add(k);
      push({ p, t: G.t, wt: G.wt, pl: G.pl.map(s => ({ ...s })), par: n, a: ai });
    }
  }
  let path = []; if (goal) { let q = goal; while (q && q.a >= 0) { path.push(q.a); q = q.par; } path.reverse(); out[li] = { acts: L.mouse ? (mode === 'normal' || mode === 'chase' ? 'M' : 'm' + mode) : mode === 'normal' || mode === 'chase' ? 'A' : mode, path, H }; }
  console.log(String(li).padStart(2), def.name.padEnd(20), goal ? 'END ok ' + goal.t.toFixed(0) + 's' : 'NO END, stuck at x=' + maxx.toFixed(1), '| stamps', L.stamps.length, stamps.join(''), '| len', (L.end ? L.end.x : 0).toFixed(0), '| motes', L.motes.length, 'foes', L.foes.length, '| nodes', nodes, ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
fs.writeFileSync(new URL('./paths' + (process.argv[2] || '') + '.json', import.meta.url), JSON.stringify(out));
