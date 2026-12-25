// node tests/unit.mjs
import './hooks.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const { unitTris, shapeTris } = await import('../js/paper.js');
const fold = await import('../js/fold.js');
const { groundHeight } = await import('../js/world.js');
const root = new URL('..', import.meta.url).pathname;
const json = (p) => JSON.parse(readFileSync(root + p));
let n = 0;
const test = (name, fn) => { fn(); n++; console.log('ok', name); };

test('every shape is closed and faces outward', () => {
  for (const [kind, opt] of [['box'], ['box', { t: 0.6 }], ['prism', { n: 4 }], ['prism', { n: 6, t: 0 }], ['gem'], ['gem', { d: 1 }], ['tri']]) {
    let volume = 0;
    const edges = new Map();
    for (const [a, b, c] of unitTris(kind, opt)) {
      volume += (a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
      for (const [p, q] of [[a, b], [b, c], [c, a]]) {
        const k = (v) => v.map((x) => (Math.round(x * 1e4) + 0).toString()).join();
        edges.set(k(p) + '>' + k(q), true);
      }
    }
    assert.ok(volume > 0.05, `${kind} volume ${volume}`);
    for (const e of edges.keys()) assert.ok(edges.has(e.split('>').reverse().join('>')), `${kind} has a hole`);
  }
});

const area = (faces) => faces.reduce((sum, f) => sum + Math.abs(f.pts.reduce((s, p, i) => {
  const q = f.pts[(i + 1) % f.pts.length];
  return s + p[0] * q[1] - q[0] * p[1];
}, 0)) / 2, 0);

test('folding keeps all the paper and moves the corner', () => {
  const corner = { a: [1, 1], b: [-1, -1] };
  const one = fold.applyFold(fold.startSheet(), corner);
  assert.equal(one.length, 2);
  assert.ok(Math.abs(area(one) - 4) < 1e-6);
  assert.equal(one.at(-1).up, false);
  assert.ok(one.at(-1).pts.some((p) => Math.hypot(p[0] + 1, p[1] + 1) < 1e-6));
  let faces = fold.startSheet();
  for (const f of [corner, { a: [-1, 1], b: [0, 0] }, { a: [1, -1], b: [0, 0] }]) faces = fold.applyFold(faces, f);
  assert.ok(Math.abs(area(faces) - 4) < 1e-6);
});

test('half-way and popped-up folds stand off the table', () => {
  const folds = [{ a: [1, 1], b: [0, 0] }];
  assert.ok(Math.max(...fold.pose(folds, 0.5).flatMap((f) => f.pts.map((p) => p[2]))) > 0.5);
  assert.ok(Math.max(...fold.pose(folds, 1).flatMap((f) => f.pts.map((p) => p[2]))) < 0.05);
  folds[0].deg = 90;
  assert.ok(Math.max(...fold.pose(folds, 1).flatMap((f) => f.pts.map((p) => p[2]))) > 0.6);
});

test('a fold that does nothing is refused', () => {
  assert.equal(fold.isUsefulFold([], { a: [3, 3], b: [2.9, 2.9] }), false);
});

const models = json('data/models.json'), pieces = json('data/pieces.json');
const maps = json('maps/index.json').map((id) => json(`maps/${id}.json`));

test('40+ models, 50 maps, all references exist, budgets kept', () => {
  assert.ok(models.length >= 40);
  assert.equal(maps.length, 50);
  const ids = new Set([...models, ...pieces].map((r) => r.id));
  for (const m of maps) for (const p of m.props) assert.ok(ids.has(p.k), `${m.id}: ${p.k}`);
  for (const r of [...models, ...pieces]) {
    const tris = r.parts.flatMap((p) => p.s).reduce((s, shape) => s + shapeTris(shape).tris.length, 0);
    assert.ok(tris <= 1500, `${r.id} ${tris}`);
    const seen = new Set();
    for (const p of r.parts) { assert.ok(!p.p || seen.has(p.p), `${r.id}: parent order`); seen.add(p.n); }
  }
});

test('JavaScript and Python build the same shapes and ground', () => {
  const shapes = [...models, ...pieces].flatMap((r) => r.parts.flatMap((p) => p.s));
  const spots = maps.flatMap((m) => [[3, 7], [-12, 2], [0.5, -15]].map(([x, z]) => [m.ground.shape, m.ground.seed, x, z]));
  const code = 'import sys,json; sys.path.insert(0,sys.argv[1]); import paperlib as p; d=json.load(sys.stdin); '
    + 'print(json.dumps([[p.shape_tris(s)[1] for s in d[0]],[p.ground_height(*a) for a in d[1]]]))';
  const [tris, heights] = JSON.parse(execFileSync('python3', ['-I', '-c', code, root + 'tools'], { input: JSON.stringify([shapes, spots]), maxBuffer: 1 << 28 }));
  shapes.forEach((s, i) => {
    const a = shapeTris(s).tris.flat(2), b = tris[i].flat(2);
    assert.equal(a.length, b.length);
    a.forEach((v, k) => assert.ok(Math.abs(v - b[k]) < 1e-5));
  });
  spots.forEach((s, i) => assert.ok(Math.abs(groundHeight(...s) - heights[i]) < 1e-9, String(s)));
});

test('offline list names every app file', () => {
  const sw = readFileSync(root + 'sw.js', 'utf8');
  for (const f of ['js', 'vendor/three']) {
    for (const name of execFileSync('find', [root + f, '-name', '*.js']).toString().trim().split('\n')) {
      assert.ok(sw.includes(name.slice(root.length)), name);
    }
  }
});

test('2D: 1000 different items, and a demo for each plus 60 stories', async () => {
  const L = await import('../js/flat/library.js');
  const D = await import('../js/flat/demos.js');
  const all = L.catalog();
  assert.equal(all.length, 1000);
  assert.equal(new Set(all.map((d) => d.id)).size, 1000);
  const shapes = new Set(all.map((d) => { const b = L.build(d.id); return JSON.stringify([b.parts, b.scene, b.cfg.color, b.cfg.accent, b.cfg.line]); }));
  assert.equal(shapes.size, 1000);
  const keys = D.allDemoKeys();
  assert.equal(keys.length, 1060);
  for (const k of keys) {
    const doc = D.demoDoc(k);
    assert.ok(doc.frames.length >= 96, k);
    assert.ok(!/"(x|y|a|s)":null/.test(JSON.stringify(doc.frames)), k);
  }
});

console.log(`${n} tests passed`);
