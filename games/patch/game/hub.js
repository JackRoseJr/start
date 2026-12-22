// Doorstep Hill: Patch's hub. Every level is behind a trick-or-treat door, and the candy moon
// on top of the clock tower fills back in, one slice per moon drop.
import * as THREE from 'three';
import { M, patch } from '../../twirl-engine/gfx.js';
import { V, G, Save, TAU, rng } from '../../twirl-engine/core.js';
import { Builder, lathe, merge } from '../../twirl-engine/world.js';
import { mesh, grp, at, tint, once } from '../../twirl-engine/rig.js';
import { disc } from '../../twirl-engine/bosses.js';
import { Portal } from '../../twirl-engine/hub.js';
import { TH, moonCount } from './themes.js';
import { ORDER } from './levels.js';
import { moonGeo, moonMat } from './skins.js';
import { Cat } from './cast.js';
import { Horse } from './cast2.js';

export const SLICES = 18;
const FILL = Array.from({ length: SLICES }, (_, i) => i * 7 % SLICES); // which slice each new drop restores
export function makeMoon(n) {
  const s = Array.from({ length: SLICES }, (_, i) => { const m = mesh(moonGeo(2.6, SLICES), moonMat()); m.rotation.y = i / SLICES * TAU; return m; }), g = grp(...s); g.rotation.z = .22;
  g.show = k => s.forEach((m, i) => { m.visible = FILL.indexOf(i) < k; }); g.slices = s; g.show(n); return g;
}
const crook = g => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / 13; p.setX(i, p.getX(i) + Math.sin(t * 3.1) * .55); } g.computeVertexNormals(); return g; };
const ARC = [[-10.4, -1.2], [-7.3, -4.4], [-3.8, -6.8], [3.8, -6.8], [7.3, -4.4], [10.4, -1.2], [0, -8.6]];
const doors = (isl, from) => ORDER.slice(from, from + 3).forEach((lv, q) => { const [cx, cy, cz] = isl[q + 1]; lv.forEach((id, i) => G.addEnt(new Portal(V(cx + ARC[i][0], cy, cz + ARC[i][1]), id, from + q, i === 6))); });
export function buildHub(night, act = 1) {
  if (act > 1 && !night) return buildHub2();
  const T = night ? TH.hubNight : TH.hub, b = new Builder(T, 77), R = rng(9), gr = { ...TH.acres.ground, path: 0xb07a4e }, bg = TH.bog.ground, ht = { ...TH.heights.ground, a: 0x8a7ab0, b: 0xa492c4 }; b.killY = -3.6;
  const isl = [[0, 0, 0, 13, gr], [-34, .4, -4, 13.8, gr], [34, .4, -4, 13.8, bg], [68, 1.2, -9, 13.8, ht]]; for (const [x, y, z, r, t] of isl) disc(b, x, y, z, r, 5.4, t, { ring: .62, rough: 1.3, taper: -.12 });
  const br = (x0, x1, z, y) => { const L = x1 - x0; b.p.set(x0, y, z); b.d = 'E'; b.ground(L, { w: 3, look: 'wood', bare: 1, h: .5, cam: 'into' }); for (let i = 0; i <= L / 2; i++) for (const s of [-1, 1]) b.add(tint(new THREE.CylinderGeometry(.09, .11, 1.1, 8).rotateZ((R() - .5) * .2).translate(x0 + i * 2, y + .5, z + s * 1.4), 0x5a4032), 'wood', M.wood(), x0, z); for (const s of [-1, 1]) b.add(tint(new THREE.CylinderGeometry(.045, .045, L, 6).rotateZ(Math.PI / 2).translate((x0 + x1) / 2, y + .92, z + s * 1.4), 0xd8a878), 'wood', M.wood(), x0, z); };
  br(-22, -11.5, -1.5, .2); br(11.5, 22, -1.5, .2); br(46.5, 56, -6, .8); b.segs = []; b.s = 0;
  const veg = (cx, cy, cz, r, list, n) => { const back = ['maple', 'mapleR', 'dead', 'dead2', 'gnarl', 'corn', 'hut', 'crypt', 'gargoyle', 'lamp', 'tooth', 'brush', 'scarecrow', 'obelisk', 'tent', 'shelf', 'lolly']; for (let i = 0; i < n; i++) { const a = R() * TAU, q = r * (.74 + .24 * Math.sqrt(R())), x = Math.sin(a) * q, z = Math.cos(a) * q, k = list[i % list.length], big = back.includes(k); if (Math.abs(x) > r * .6 && Math.abs(z - 2.2 * (cx ? 1 : 0) + (cx ? 0 : 1.5)) < 2.8) continue; if (big && z > -r * .45) continue; b.inst(k, cx + x, cy - .05, cz + z, big ? .8 + R() * .35 : .6 + R() * .5); if (k === 'lamp') b.inst('lampG', cx + x, cy - .05, cz + z, 1, 0); } };
  veg(0, 0, 0, 13, ['weed', 'daisy', 'weed', 'pumpA', 'maple', 'bramble', 'pumpB', 'jack', 'weed', 'candles', 'mapleR'], 170); veg(-34, .4, -4, 13.8, ['weed', 'corn', 'pumpA', 'maple', 'corn', 'jack', 'weed', 'scarecrow', 'pumpG', 'corn', 'tent', 'daisy'], 230); veg(34, .4, -4, 13.8, ['weedG', 'mush', 'gnarl', 'cattail', 'fern', 'weedG', 'cauldron', 'dead2', 'mush', 'bottle', 'slimeC', 'shelf'], 180); veg(68, 1.2, -9, 13.8, ['tooth', 'lamp', 'brush', 'rockN', 'candles', 'weedP', 'lolly', 'weedP'], 66);
  for (const [x, z, s, y] of [[-45, -8.6, 1, .3], [-23, -9.4, 1.1, .3]]) b.inst('scarecrow', x, y, z, s, 0); b.inst('hut', 24, -.4, -15.5, 1, .4); b.inst('mill', -26, -.4, -16.4, 1, .1); b.inst('vat', 43.4, .3, -13.2, 1); for (const x of [55, 61.5, 74.5, 81]) b.inst('cog', x, 2.8 + (x % 3), -22.4, 1.2, 0); b.inst('jackBig', 6.6, -.05, 5.2, .95, -.5); b.w.add({ x0: 5.4, x1: 7.8, z0: 4, z1: 6.4, y0: 0, y1: 2 }); b.inst('sign', -5.6, 0, 4.4, 1.25, .25);
  for (let i = 0; i < 34; i++) { const x = (R() - .3) * 120, z = -28 - R() * 45, s = .8 + R() * .9; b.inst(R() < .6 ? 'manor' : 'spire', x, -9 - R() * 7, z, s, 0); }
  // clock tower
  const n = moonCount(), LH = V(0, 0, -7.4), pane = (x, y, z, w, h) => tint(new THREE.PlaneGeometry(w, h).translate(x, y, z), 0xffb040);
  const tower = grp(mesh(crook(merge([tint(new THREE.CylinderGeometry(2.0, 3.3, 11.6, 4, 24).rotateY(Math.PI / 4).translate(0, 5.8, 0), 0x6a5488), ...[2.4, 7.0, 11.6].map((y, i) => tint(new THREE.CylinderGeometry(3.1 - i * .5, 3.2 - i * .5, .35, 4, 2).rotateY(Math.PI / 4).translate(0, y, 0), 0x9a7ab0)), ...[-1, 1].flatMap(x => [-1, 1].map(z => tint(new THREE.CylinderGeometry(.12, .16, 2.6, 7, 6).rotateZ(x * -.32).translate(x * 1.5, 12.6, z * 1.1), 0x5a4032))), tint(new THREE.CylinderGeometry(1.7, 1.7, .22, 24, 2).translate(0, 13.6, 0), 0x5a4032)])), once('towm', () => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 }), { tri: ['plank', 'brick'], ts: .3, ss: .26, bump: .7, rim: .3 }))),
    mesh(crook(merge([tint(new THREE.CircleGeometry(1.05, 32).translate(0, 9.3, 1.78), 0xffd890), pane(-.8, 4.6, 2.2, .5, 1.1), pane(.8, 4.6, 2.2, .5, 1.1)])), once('towg', () => { const m = M.window().clone(); m.color = new THREE.Color(1.7, 1.7, 1.7); return patch(m, {}); }), false),
    mesh(crook(merge([tint(new THREE.TorusGeometry(1.08, .12, 8, 36).translate(0, 9.3, 1.8), 0x3a2452), tint(new THREE.BoxGeometry(.09, .8, .05).translate(0, 9.65, 1.86), 0x2a1840), tint(new THREE.BoxGeometry(.09, .55, .05).rotateZ(.6).translate(.14, 9.5, 1.86), 0x2a1840), ...Array.from({ length: 12 }, (_, i) => tint(new THREE.BoxGeometry(.06, .16, .04).rotateZ(-i / 12 * TAU).translate(Math.sin(i / 12 * TAU) * .86, 9.3 + Math.cos(i / 12 * TAU) * .86, 1.83), 0x2a1840))])), M.toy()),
    at(mesh(merge([tint(new THREE.BoxGeometry(1.6, 2.5, .3).translate(0, 1.25, 0), 0xc24a28), ...[-.38, .38].map(x => tint(new THREE.BoxGeometry(.5, .9, .1).translate(x, 1.6, .15), 0x8a3018)), tint(new THREE.SphereGeometry(.08, 10, 8).translate(.6, 1.15, .22), 0xffc23d), tint(new THREE.BoxGeometry(2.1, .3, .5).translate(0, 2.65, 0), 0x9a7ab0), lathe([[0, 0], [1.6, 0], [1.6, .2], [0, .2]], 0x8a86a8, 24)]), M.toy()), .1, 0, 2.5));
  const moon = makeMoon(night ? SLICES : n); moon.position.set(0, 16.1, 0); tower.add(moon); tower.position.copy(LH); G.scene.add(tower); G.lantern = moon; b.w.add({ x0: -2.8, x1: 2.8, z0: LH.z - 2.8, z1: LH.z + 2.8, y0: 0, y1: 15 }); G.addEnt({ update(dt) { moon.rotation.y += dt * .22; }, reset() { } });
  doors(isl, 0); if (!night) G.addEnt(new Portal(V(0, 0, -3.9), 'act2', 6, false));
  if (Save.has('s2') && !night) { const c = new Cat(); c.g.position.set(39.5, .4, 3.4); c.g.rotation.y = -.9; G.scene.add(c.g); G.addEnt({ update(dt) { c.anim(dt * .25, 0); }, reset() { } }); }
  b.finish(); G.gfx.lampPos = night ? [V(-5, 3, 3), V(5, 3, 3)] : []; return { b, start: V(0, .1, 5) };
}

/** The Thirteenth Hour: the far side of the clock. Same shape as the hill, stranger ground. */
function buildHub2() {
  const T = TH.hub2, b = new Builder(T, 91), R = rng(17), c0 = { ...TH.mirrors.ground, a: 0x4a4a9a, b: 0x7a78c8, path: 0xffd890, side: 0x3a3078, side2: 0x261f58, lip: 0xffc26a }, isl = [[0, 0, 0, 13, c0], [-34, .4, -4, 13.8, TH.bay.ground], [34, .4, -4, 13.8, TH.fair.ground], [68, 1.2, -9, 13.8, TH.lunar.ground]]; b.killY = -3.6;
  for (const [x, y, z, r, t] of isl) disc(b, x, y, z, r, 5.4, t, { ring: .62, rough: 1.3, taper: -.12 });
  const br = (x0, x1, z, y) => { const L = x1 - x0; b.p.set(x0, y, z); b.d = 'E'; b.ground(L, { w: 3, look: 'wood', bare: 1, h: .5, cam: 'into' }); for (let i = 0; i <= L / 2; i++) for (const s of [-1, 1]) b.add(tint(new THREE.CylinderGeometry(.09, .11, 1.1, 8).rotateZ((R() - .5) * .2).translate(x0 + i * 2, y + .5, z + s * 1.4), 0x6a5a8a), 'wood', M.wood(), x0, z); }; br(-22, -11.5, -1.5, .2); br(11.5, 22, -1.5, .2); br(46.5, 56, -6, .8); b.segs = []; b.s = 0;
  const BIG = ['mast', 'wreck', 'stack', 'tent', 'booth', 'horseP', 'ferris', 'dome', 'crag', 'rocket', 'mirror', 'lolly', 'chest', 'crates', 'anchor', 'cart', 'bunting', 'balloons', 'cane', 'kelp'], veg = (cx, cy, cz, r, list, n) => { for (let i = 0; i < n; i++) { const a = R() * TAU, q = r * (.76 + .22 * Math.sqrt(R())), x = Math.sin(a) * q, z = Math.cos(a) * q, k = list[i % list.length], big = BIG.includes(k); if (Math.abs(x) > r * .6 && Math.abs(z - (cx ? 2.2 : -1.5)) < 2.8) continue; if (big && z > -r * .5) continue; b.inst(k, cx + x, cy - .05, cz + z, big ? .7 + R() * .3 : .6 + R() * .5); } };
  veg(0, 0, 0, 13, ['weedC', 'candles', 'weedM', 'weedS', 'jack', 'weedC', 'sugar', 'star5'], 150); veg(-34, .4, -4, 13.8, ['weedS', 'coral', 'mast', 'barrel', 'coralB', 'weedS', 'kelp', 'crates', 'star5', 'anchor', 'weedS'], 190); veg(34, .4, -4, 13.8, ['weedC', 'balloons', 'weedC', 'tent', 'cane', 'weedC', 'bunting', 'daisy', 'lolly', 'weedC'], 190); veg(68, 1.2, -9, 13.8, ['weedM', 'rockC', 'sugar', 'crater', 'weedM', 'flag', 'dome', 'weedM', 'rockC'], 120);
  b.inst('wreck', -45, -.6, -15.5, 1.3, .6); b.inst('light', -25, -1.6, -19, .9); b.inst('ferris', 43, -1.4, -22, .95, 0); b.inst('tentBig', 26, -1.4, -21, .8, 0); b.inst('rocket', 78.5, .6, -17, 1.2, 0); b.inst('crag', 58, -2, -24, 1.5); for (let i = 0; i < 30; i++) { const x = (R() - .3) * 130, z = -30 - R() * 45; b.inst(['stack', 'crag', 'cog', 'spire'][i % 4], x, -8 - R() * 8, z, 1.2 + R() * 1.4, 0); }
  for (const [x, y, z, s] of [[-6.4, 3.2, -11.4, 1.5], [6.6, 4.4, -12, 1.9], [0, 8.6, -14, 2.4], [-3.4, .9, -11.2, .8]]) b.inst('cog', x, y, z, s, 0, { rz: x });
  const moon = makeMoon(moonCount()); moon.position.set(0, 13, -16); moon.scale.setScalar(1.8); G.scene.add(moon); G.lantern = moon; G.addEnt({ update(dt) { moon.rotation.y += dt * .22; }, reset() { } });
  doors(isl, 3); G.addEnt(new Portal(V(0, 0, -8), 'act1', 6, false)); if (Save.has('c2')) { const h = new Horse(); h.g.position.set(40, .4, 3); h.g.rotation.y = -.9; G.scene.add(h.g); G.addEnt({ update(dt) { h.anim(dt * .2, 0); }, reset() { } }); }
  b.finish(); G.gfx.lampPos = []; return { b, start: V(0, .1, 3) };
}
