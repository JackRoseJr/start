// Pull the WORLDS tables and every route out of the three kit games.
import fs from 'fs'; import vm from 'vm';
const G = '/home/claude/jackrosejr/start/games/';
function slice(src, start) { const i = src.indexOf(start); if (i < 0) return null; let j = src.indexOf('[', i), d = 0, q = null; for (let k = j; k < src.length; k++) { const c = src[k]; if (q) { if (c === '\\') k++; else if (c === q) q = null; continue; } if (c === "'" || c === '"' || c === '`') { q = c; continue; } if (c === '[') d++; else if (c === ']') { d--; if (!d) return src.slice(j, k + 1); } } return null; }
const any = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : any(), apply: () => any(), construct: () => any() });
const out = {};
for (const [key, dir] of [['turf', 'turf-war-rally'], ['off', 'off-course-rally'], ['street', 'street-illegal-rally']]) {
  const src = fs.readFileSync(G + dir + '/game.js', 'utf8');
  const lit = slice(src, 'const WORLDS = ');
  let worlds = null;
  if (lit) { try { const ctx = vm.createContext(new Proxy({}, { has: () => true, get: (t, k) => k === Symbol.unscopables ? undefined : k in globalThis ? globalThis[k] : new Proxy({}, { get: (t2, k2) => String(k2) }) })); worlds = vm.runInContext('(' + lit + ')', ctx); } catch (e) { console.error(key, 'worlds failed', e.message); } }
  const w = {}; const sb = { window: w }; sb.self = w; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(G + dir + '/routes.js', 'utf8'), sb);
  out[key] = { worlds: worlds, routes: w.RALLY_ROUTES, hasLit: !!lit };
  console.log(key, 'worlds', worlds && worlds.length, 'routes', Object.keys(w.RALLY_ROUTES).length);
}
fs.writeFileSync('/home/claude/work/out/kit.json', JSON.stringify(out));
