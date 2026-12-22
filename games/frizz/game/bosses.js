// Frizz's bosses: who they are and where you fight them.
import * as THREE from 'three';
import { M } from '../../twirl-engine/gfx.js';
import { V, G, TAU, rng } from '../../twirl-engine/core.js';
import { lathe, merge } from '../../twirl-engine/world.js';
import { mesh, grp, at, once } from '../../twirl-engine/rig.js';
import { arena, disc, HopBoss, ServeBoss, LureBoss, Lure } from '../../twirl-engine/bosses.js';
import { TH } from './themes.js';
import { Toad, Walrus, Baron } from './cast.js';

export function lure() { const g = grp(mesh(once('blamp', () => merge([lathe([[0, 0], [.8, 0], [.8, .2], [.35, .4], [.2, .8], [.16, 2.2], [.4, 2.35], [.4, 2.45], [0, 2.45]], 0x8d5528, 22), lathe([[.62, 3.55], [.7, 3.6], [.2, 4], [0, 4.1]], 0x8d5528, 18)])), M.metal()), at(mesh(new THREE.SphereGeometry(.52, 24, 18), new THREE.MeshBasicMaterial({ color: 0x3a2f4a }), false), 0, 2.98, 0)), bulb = g.children[1]; return { g, set: k => bulb.material.color.setRGB(k, .72 * k, .3 * k) }; }
export function buildBoss(id) {
  const R = rng(5);
  if (id === 'b1') return arena('dusk', { floor: TH.dusk.looks.ruin, make: () => new HopBoss('King Gulpington', new Toad()), deco: b => {
    for (let i = 0; i < 16; i++) { const a = Math.PI * (.62 + i / 15 * .76) + Math.PI / 2 - Math.PI * .5, x = Math.sin(a) * 15, z = Math.cos(a) * 13; b.inst(i % 3 ? 'palm' : 'tree', x * 1.25, -4, z * 1.25, 1.3); } for (const [x, z, s] of [[-9.4, -6.4, 1.1], [9.4, -6.4, 1.1], [-5.2, -10.2, 1], [5.2, -10.2, 1]]) b.inst('pillar', x, -.1, z, s, 0); b.inst('idol', 0, -.6, -13.5, 1.9, 0); for (let i = 0; i < 130; i++) { const a = R() * TAU, r = 9.6 + R() * 1.2; if (Math.cos(a) > .5 && R() < .5) continue; b.inst(['tuft', 'fern', 'tuft', 'flower', 'bush'][i % 5], Math.sin(a) * r, -.05, Math.cos(a) * r, i % 5 === 4 ? .5 : .8); }
  } });
  if (id === 'b2') return arena('storm', { floor: { ...TH.storm.looks.ice, path: 0xffffff, ice: false }, cam: [8, 15], look: 1.6, make: () => new ServeBoss('Donna Tuskana', new Walrus()), deco: b => {
    const T = TH.storm; disc(b, 0, 1.3, -10.6, 3.4, 5, { ...T.block, path: null }, { rough: .3 }); for (let i = 0; i < 26; i++) { const a = Math.PI * (.55 + i / 25 * .9), x = Math.sin(a) * (15 + R() * 8), z = Math.cos(a) * (15 + R() * 7); b.inst(['pine', 'cryB', 'pine', 'cryP'][i % 4], x, -4.8, z, i % 2 ? 2.4 : 2); } for (const s of [-1, 1]) { b.inst('cryB', s * 5.6, -.2, -9.4, 1.5); b.inst('cryP', s * 8.6, -.2, -6.6, 1.1); }
  } });
  return arena('factory', { floor: { path: 0xd19a5a }, cam: [8.6, 16], look: 1.9, deco: b => {
    for (let i = 0; i < 26; i++) { const a = Math.PI * (.5 + i / 25), x = Math.sin(a) * (20 + R() * 18), z = Math.cos(a) * (18 + R() * 16), kd = i % 2 ? 'house' : 'houseB', y = -10 - R() * 8, s = 1.1 + R() * .5; b.inst(kd, x, y, z, s, 0); b.inst(i % 2 ? 'windows' : 'windowsB', x, y, z, s, 0); } for (let i = 0; i < 5; i++) b.inst('gearS', (i - 2) * 6, 1 + (i % 2) * 2.4, -13 - (i % 2), 1.3 + (i % 3) * .3, 0);
  }, make: () => { const L = [V(-7.6, 0, -3.4), V(7.6, 0, -3.4), V(0, 0, -8.8)].map(q => G.addEnt(new Lure(q))); G.gfx.lampPos = L.map(l => V(l.p.x, 3, l.p.z)); return new LureBoss('Baron Mothsworth III', new Baron(), L); } });
}
