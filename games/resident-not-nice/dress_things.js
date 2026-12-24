// Object builders for the environment layer: dolls, a teddy, crows, a dead tree, a table of rotting food, a gaunt figure for the mirrors.
import { mulberry } from './textures.js';

export function createThings(THREE) {
  const M = o => new THREE.MeshStandardMaterial(o);
  const mesh = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m; };

  // A porcelain doll, seated on the floor (origin at the floor, face towards +z).
  function makeDoll(seed = 0) {
    const g = new THREE.Group();
    const skin = M({ color: 0xcdbfae, roughness: 0.3 }), hairM = M({ color: [0x070504, 0x3a2a1a, 0x8c8478, 0x1a0d08][seed % 4], roughness: 1 });
    const dress = M({ color: [0x2b2a44, 0x4a2a2e, 0x2f3d30, 0x453b2a][seed % 4], roughness: 1 });
    g.add(mesh(new THREE.SphereGeometry(0.088, 16, 12), skin, 0, 0.5, 0));
    const hair = mesh(new THREE.SphereGeometry(0.094, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM, 0, 0.512, -0.006); g.add(hair);
    const eyeM = new THREE.MeshBasicMaterial({ color: 0x050505 });
    for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.0145, 8, 6), eyeM); e.position.set(sx * 0.032, 0.505, 0.078); e.scale.z = 0.5; g.add(e); }
    g.add(mesh(new THREE.BoxGeometry(0.036, 0.008, 0.01), M({ color: 0x4a1010, roughness: 0.5 }), 0, 0.46, 0.084, false));
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.17, 0.34, 14), dress, 0, 0.19, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.12, 8), skin, 0, 0.4, 0, false));
    for (const sx of [-1, 1]) {
      const arm = mesh(new THREE.CylinderGeometry(0.016, 0.014, 0.22, 6), skin, sx * 0.1, 0.31, 0.03); arm.rotation.z = sx * 0.5; arm.rotation.x = -0.35; g.add(arm);
      const leg = mesh(new THREE.CylinderGeometry(0.02, 0.018, 0.26, 6), skin, sx * 0.045, 0.045, 0.2); leg.rotation.x = Math.PI / 2; g.add(leg);
      g.add(mesh(new THREE.BoxGeometry(0.04, 0.03, 0.07), M({ color: 0x0c0a0a, roughness: 0.6 }), sx * 0.045, 0.03, 0.34, false));
    }
    g.userData.head = g.children[0];
    return g;
  }

  function makeTeddy() {
    const g = new THREE.Group();
    const fur = M({ color: 0x5a4129, roughness: 1 }), dark = M({ color: 0x2a1c10, roughness: 1 });
    const body = mesh(new THREE.SphereGeometry(0.14, 14, 10), fur, 0, 0.16, 0); body.scale.set(1, 1.1, 0.9); g.add(body);
    const head = mesh(new THREE.SphereGeometry(0.1, 14, 10), fur, 0, 0.38, 0.01); g.add(head);
    g.add(mesh(new THREE.SphereGeometry(0.045, 10, 8), dark, 0, 0.36, 0.085));
    for (const sx of [-1, 1]) {
      g.add(mesh(new THREE.SphereGeometry(0.036, 8, 6), fur, sx * 0.075, 0.46, 0));
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: 0x050505 })); e.position.set(sx * 0.04, 0.41, 0.085); g.add(e);
      g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), fur, sx * 0.13, 0.2, 0.02));
      g.add(mesh(new THREE.SphereGeometry(0.058, 8, 6), fur, sx * 0.08, 0.04, 0.1));
    }
    g.userData.head = head;
    return g;
  }

  // A crow, perched, facing +z. head turns to watch you; eyes catch the light.
  function makeCrow() {
    const g = new THREE.Group();
    const f = M({ color: 0x08080b, roughness: 0.32, metalness: 0.2 });
    const body = mesh(new THREE.SphereGeometry(0.1, 12, 10), f, 0, 0.14, 0); body.scale.set(0.85, 0.8, 1.5); body.rotation.x = -0.35; g.add(body);
    const neck = new THREE.Group(); neck.position.set(0, 0.24, 0.1); g.add(neck);
    neck.add(mesh(new THREE.SphereGeometry(0.058, 10, 8), f, 0, 0.03, 0.02));
    const beak = mesh(new THREE.ConeGeometry(0.022, 0.12, 6), M({ color: 0x15130f, roughness: 0.4 }), 0, 0.02, 0.1); beak.rotation.x = Math.PI / 2; neck.add(beak);
    for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 5), new THREE.MeshBasicMaterial({ color: 0xc9b68a })); e.position.set(sx * 0.035, 0.05, 0.05); neck.add(e); }
    const tail = mesh(new THREE.BoxGeometry(0.07, 0.012, 0.2), f, 0, 0.1, -0.2); tail.rotation.x = 0.35; g.add(tail);
    const wings = [];
    for (const sx of [-1, 1]) { const w = mesh(new THREE.SphereGeometry(0.075, 8, 6), f, sx * 0.075, 0.15, -0.03); w.scale.set(0.3, 0.7, 1.7); w.rotation.x = -0.3; g.add(w); wings.push(w); }
    for (const sx of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 4), M({ color: 0x15130f }), sx * 0.025, 0.035, 0.02, false));
    g.userData = { neck, wings };
    return g;
  }

  // A leafless tree: a recursive set of tapering 5-sided branches in one geometry.
  function deadTree(seed, height = 6, spread = 1) {
    const R = mulberry(seed * 977 + 3), pos = [], idx = [];
    const SIDES = 5;
    const V = THREE.Vector3;
    function ring(c, dir, r) {
      const up = Math.abs(dir.y) > 0.95 ? new V(1, 0, 0) : new V(0, 1, 0);
      const a = new V().crossVectors(dir, up).normalize(), b = new V().crossVectors(dir, a).normalize(), out = [];
      for (let i = 0; i < SIDES; i++) { const t = i / SIDES * Math.PI * 2; out.push(c.clone().addScaledVector(a, Math.cos(t) * r).addScaledVector(b, Math.sin(t) * r)); }
      return out;
    }
    function branch(p0, dir, len, r0, depth) {
      const segs = Math.max(2, Math.round(len / 0.45));
      let p = p0.clone(), d = dir.clone(), r = r0, prev = ring(p, d, r);
      for (let s = 0; s < segs; s++) {
        d.add(new V((R() - 0.5) * 0.35, (R() - 0.5) * 0.15 + (depth === 0 ? 0 : -0.03), (R() - 0.5) * 0.35)).normalize();
        p = p.clone().addScaledVector(d, len / segs); const r1 = r0 * (1 - (s + 1) / segs * 0.8) + 0.006;
        const cur = ring(p, d, r1), base = pos.length / 3;
        for (const v of prev) pos.push(v.x, v.y, v.z); for (const v of cur) pos.push(v.x, v.y, v.z);
        for (let i = 0; i < SIDES; i++) { const j = (i + 1) % SIDES; idx.push(base + i, base + SIDES + i, base + j, base + j, base + SIDES + i, base + SIDES + j); }
        prev = cur;
        if (depth < 4 && s > 0 && R() < 0.62 - depth * 0.07) {
          const a = R() * Math.PI * 2, el = 0.5 + R() * 0.55;
          const nd = new V(Math.cos(a) * Math.sin(el), Math.cos(el) * 0.9 + 0.1, Math.sin(a) * Math.sin(el)).normalize();
          branch(p, nd, len * (0.55 + R() * 0.2), r1 * 0.75, depth + 1);
        }
      }
    }
    branch(new V(0, -0.2, 0), new V(0.04, 1, 0.02).normalize(), height * 0.5 * spread, 0.2, 0);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M({ color: 0x2b241f, roughness: 1, side: THREE.DoubleSide })); m.castShadow = true; m.receiveShadow = true;
    return m;
  }

  // A set table: plates of food gone off, a goblet, a fur of mould. Returns the group (origin at the floor, centred).
  function makeTable() {
    const g = new THREE.Group();
    const wood = M({ color: 0x2a1c12, roughness: 0.8 });
    g.add(mesh(new THREE.BoxGeometry(1.9, 0.07, 0.95), wood, 0, 0.76, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.08, 0.74, 0.08), wood, sx * 0.86, 0.37, sz * 0.4));
    g.add(mesh(new THREE.BoxGeometry(1.95, 0.012, 0.6), M({ color: 0x6b6558, roughness: 1 }), 0, 0.797, 0, false));       // a runner of yellowed cloth
    const plate = M({ color: 0xb4afa2, roughness: 0.5 }), moldG = M({ color: 0x4d5f3a, roughness: 1 }), grey = M({ color: 0x7d8672, roughness: 1 }),
      meat = M({ color: 0x2d1511, roughness: 0.7 }), bread = M({ color: 0x4a3a22, roughness: 1 }), wine = M({ color: 0x2a0606, roughness: 0.1 }), glass = M({ color: 0x8aa0a0, roughness: 0.1, transparent: true, opacity: 0.4 });
    const R = mulberry(1111);
    for (let i = 0; i < 5; i++) {
      const x = -0.75 + i * 0.375 + (R() - 0.5) * 0.06, z = (i % 2 ? 0.22 : -0.2);
      g.add(mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.018, 16), plate, x, 0.815, z));
      const kind = i % 3;
      if (kind === 0) { const m = mesh(new THREE.SphereGeometry(0.075, 10, 8), meat, x, 0.85, z); m.scale.y = 0.55; g.add(m); for (let k = 0; k < 7; k++) { const f = mesh(new THREE.SphereGeometry(0.018 + R() * 0.012, 6, 5), R() < 0.5 ? grey : moldG, x + (R() - 0.5) * 0.1, 0.86 + R() * 0.03, z + (R() - 0.5) * 0.1, false); g.add(f); } }
      else if (kind === 1) { g.add(mesh(new THREE.BoxGeometry(0.16, 0.05, 0.08), bread, x, 0.84, z)); for (let k = 0; k < 6; k++) g.add(mesh(new THREE.SphereGeometry(0.02, 6, 5), moldG, x + (R() - 0.5) * 0.14, 0.87, z + (R() - 0.5) * 0.06, false)); }
      else { for (let k = 0; k < 5; k++) { const m = mesh(new THREE.SphereGeometry(0.035, 8, 6), M({ color: [0x4a1a14, 0x5a5a2a, 0x2a3a1a][k % 3], roughness: 0.8 }), x + (R() - 0.5) * 0.1, 0.84, z + (R() - 0.5) * 0.1); m.scale.y = 0.7; g.add(m); } }
    }
    for (const x of [-0.45, 0.3, 0.7]) { g.add(mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.12, 8), glass, x, 0.86, 0)); g.add(mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.05, 8), wine, x, 0.84, 0, false)); }
    return g;
  }

  // The thing in the mirror: tall, thin, almost a person. Everything on layer 1 so only mirrors show it.
  function makeFigure(variant = 0) {
    const g = new THREE.Group();
    const dark = M({ color: 0x15110f, roughness: 0.85 }), pale = M({ color: 0x9d9488, roughness: 0.6 });
    const H = 1.9 + variant * 0.1;
    g.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.62, 8), dark, 0, H * 0.3, 0));
    const torso = mesh(new THREE.CylinderGeometry(0.15, 0.1, 0.6, 8), dark, 0, H * 0.3 + 0.55, 0); g.add(torso);
    const head = new THREE.Group(); head.position.set(0, H - 0.18, 0); g.add(head);
    head.add(mesh(new THREE.SphereGeometry(0.1, 12, 10), pale, 0, 0, 0)); const hd = head.children[0]; hd.scale.set(0.9, 1.25, 0.95);
    for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 5), new THREE.MeshBasicMaterial({ color: 0x030303 })); e.position.set(sx * 0.04, 0.03, 0.09); head.add(e); }
    const mouth = mesh(new THREE.BoxGeometry(0.07, 0.01, 0.01), M({ color: 0x1a0505 }), 0, -0.06, 0.095, false); head.add(mouth);
    const arms = [];
    for (const sx of [-1, 1]) { const a = new THREE.Group(); a.position.set(sx * 0.19, H * 0.3 + 0.8, 0); const seg = mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.95, 6), dark, 0, -0.47, 0); a.add(seg); g.add(a); arms.push(a); }
    for (const sx of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.9, 6), dark, sx * 0.07, 0.45, 0));
    g.userData = { head, mouth, arms, H };
    g.traverse(o => { o.layers.set(1); o.castShadow = false; });
    return g;
  }

  return { makeDoll, makeTeddy, makeCrow, deadTree, makeTable, makeFigure };
}
