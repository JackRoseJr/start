// A fighter: the stuffed toy plus everything it carries, wears, rides or suffers from.
import { THREE, T, TAU, clamp, lerp, damp, WX, WZ, angDiff } from './kit.js';
import * as PR from './props.js';
import { loadToy, Toy, UNIT } from './toys.js';
const H = {}, wait = {};
export const toyKey = p => p.boss ? (p.boss.key === 'roomba' ? 'monkey' : p.boss.key) : p.def.key;
export const wantToy = k => H[k] ? Promise.resolve() : wait[k] || (wait[k] = loadToy(k).then(h => { H[k] = h; }).catch(e => { delete wait[k]; throw e; }));
export const haveToy = k => H[k];
const WEAP = { pin: 1, whisk: 1, spatula: 1, ladle: 1, bottle: 1, baguette: 1, cymbal: 1, sock: 1, pan: 1, fork: 1, masher: 1, tongs: 1 };
export const ITEM = { cake: 'mystery', cookie: 'bigcookie', popcorn: 'kernel', pasta: 'penne', frosting: 'frostblob', pan: 'w_pan', toast: 'z_toast' };
export const itemKey = k => ITEM[k] || k;
export const GEAR = ['w_pin', 'w_whisk', 'w_spatula', 'w_ladle', 'w_bottle', 'w_baguette', 'w_pan', 'w_fork', 'w_masher', 'w_tongs', 'w_cymbal', 'w_sock', 'h_chef', 'h_party', 'h_pirate', 'h_crown', 'h_cone', 'h_pot', 'h_propeller', 'h_blade', 'h_fez', 'h_tophat', 'b_roomba', 'b_mixer', 'iceblock', 'lid', 'cannon', 'golden', 'cupcake'];
export const ITEMS3 = ['tomato', 'egg', 'cupcake', 'butter', 'w_pan', 'chicken', 'icecream', 'banana', 'mystery', 'pepper', 'sponge', 'bigcookie', 'hotsauce', 'cannon', 'lid', 'popper', 'catfood', 'kernel', 'golden', 'z_toast', 'penne', 'frostblob', 'shard'];
export const GAGS3 = ['g_whoopee', 'g_banana', 'g_dough', 'g_whisk', 'g_jelly', 'g_jplate', 'g_popcorn', 'g_roomba', 'z_toaster', 'z_pot', 'z_pin', 'z_flour', 'z_oven', 'z_door', 'z_tap', 'mouse', 'sign'];
const X = new THREE.Vector3(1, 0, 0), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), v0 = new THREE.Vector3();
let starG, starM, shM, tonG, tonM; const lit = { value: 1 }; export const setLit = v => { lit.value = v; if (starM) starM.emissiveIntensity = v * .35; };
function star() { if (!starG) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? .030 : .066; i ? s.lineTo(Math.sin(a) * r, Math.cos(a) * r) : s.moveTo(0, r); } starG = new THREE.ExtrudeGeometry(s, { depth: .014, bevelEnabled: true, bevelSize: .007, bevelThickness: .007, bevelSegments: 2 }); starM = new THREE.MeshStandardMaterial({ color: '#ffc93a', metalness: .2, roughness: .25, emissive: '#ff9a10', emissiveIntensity: .3 }); } const m = new THREE.Mesh(starG, starM); m.castShadow = true; return m; }
export function bubble() { if (!shM) { shM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tT: T, lit }, vertexShader: 'varying vec3 n,v,p;void main(){p=position;vec4 e=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-e.xyz;gl_Position=projectionMatrix*e;}', fragmentShader: 'varying vec3 n,v,p;uniform float tT,lit;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);float h=.5+.5*sin(p.y*16.-tT*3.);vec3 c=mix(vec3(1.,.62,.16),vec3(1.,.9,.55),f)*lit;gl_FragColor=vec4(c*1.7,f*.75+.05+h*.05*f);}' }); } const m = new THREE.Mesh(new THREE.SphereGeometry(.72, 40, 28), shM); m.renderOrder = 9; return m; }
export class Actor {
  constructor(p, o = {}) { this.g = new THREE.Group(); this.o = o; this.p = p; this.tk = toyKey(p); this.hat = this.wk = this.held = null; this.pal = ''; this.y0 = 0; this.build(); }
  build() {
    const h = H[this.tk]; if (!h) { wantToy(this.tk).catch(() => { }); return; } const p = this.p; const pal = p.boss ? (this.tk === 'monkey' ? ['#8a5a3a', '#e8c49a'] : p.boss.key === 'baron' ? ['#a07850', '#efd3b0'] : p.pal) : p.pal;
    this.t = new Toy(h, pal, { yaw: p.ang != null ? Math.atan2(Math.cos(p.ang), Math.sin(p.ang)) : 0, shells: this.o.shells, fineMesh: this.o.fine }); this.pal = pal.join(); this.g.add(this.t.root); this.wg = new THREE.Group(); this.t.hand.add(this.wg); this.hg = new THREE.Group(); this.hg.scale.setScalar(1 / UNIT); this.t.hatN.add(this.hg);
    if (p.boss && p.boss.key === 'roomba') { this.base = PR.make('b_roomba'); this.g.add(this.base); }
  }
  setHat(k) { this.hat = k; this.hg.clear(); this.blade = null; if (!k || k === 'none') return; const n = 'h_' + k; if (!PR.has(n)) { this.hat = null; PR.need([n]).catch(() => { }); return; } const m = PR.make(n); m.scale.setScalar(k === 'chef' ? 1.25 : k === 'pirate' ? 1.1 : 1.15); m.position.y = -.035; m.rotation.x = -.06; this.hg.add(m); if (k === 'propeller') { const b = PR.make('h_blade'); b.position.y = .185; m.add(b); this.blade = b; } }
  setWeapon(k) { this.wk = k; this.wg.clear(); this.wl = null; if (this.wl2) { this.wl2.removeFromParent(); this.wl2 = null; } if (!k) return; if (!PR.has(k)) { this.wk = null; PR.need([k]).catch(() => { }); return; } const m = PR.make(k); this.wg.add(m); if (k === 'w_cymbal') { this.wl2 = PR.make(k); this.t.handL.add(this.wl2); } }
  // o: x z (metres) or taken from p, weapon false hides it, yaw, look
  sync(p, dt, o = {}) {
    if (!this.t) { this.build(); if (!this.t) return false; } const t = this.t, B = p.boss, a = this.o;
    if (!B) { const pl = p.pal.join(); if (pl !== this.pal) { this.pal = pl; t.setPal(p.pal); } }
    const k = (p.sizeMul || 1) * (p.st && p.st.giant ? 1.45 : 1); this.k = k; let y = o.y || 0, sc = 1; const bx = o.x ?? WX(p.x), bz = o.z ?? WZ(p.y);
    if (B && B.key === 'roomba') { const s = k * .98; this.base.scale.setScalar(s); this.base.position.set(bx, 0, bz); this.base.rotation.y = -(p.ang || 0) + T.value * (p.sp || (p.ai && p.ai.state === 'spin') ? 14 : .0); this.base.visible = !p.dead || p.deadT < 3.6; y += .10 * s; sc = .62; }
    if (B && B.key === 'baron') { if (p.mixer && !this.mix) { if (PR.has('b_mixer')) { this.mix = PR.make('b_mixer'); this.g.add(this.mix); } } if (this.mix) { this.mix.visible = !!p.mixer; if (p.mixer) { this.mix.scale.setScalar(k * 1.05); this.mix.position.set(bx, 0, bz); this.mix.rotation.y = T.value * 6; y += .30 * k; sc = .72; } } }
    if (p.riding) y += .11; const big = o.bigHead || 1;
    t.pose(p, dt, { ...o, x: bx, z: bz, y, scale: sc, bigHead: big }); this.h = (1.06 * k * sc + (big > 1 ? .34 * k : 0)) + y + (p.z || 0) * .01; if (p.downed || p.dead) this.h = .62 * k + y;
    const fade = p.dead && p.deadT > 2.5 ? clamp(1 - (p.deadT - 2.5) / 1.5, 0, 1) : 1; t.U.uFade.value = fade; if (fade < 1) t.sway.scale.multiplyScalar(Math.max(.001, fade)); t.root.visible = fade > .01;
    /* hat */
    const acc = p.def.acc || [], hat = B ? null : p.hat === 'none' || !p.hat ? (acc.includes('fez') ? 'fez' : p.def.defHat || 'none') : p.hat; if (hat !== this.hat) this.setHat(hat); if (this.blade) this.blade.rotation.y += dt * (6 + Math.hypot(p.vx || 0, p.vy || 0) * .08);
    /* in the paw */
    let w = null; if (o.weapon !== false && !p.dead) w = p.held ? itemKey(p.held) : p.cannon > 0 ? 'cannon' : B ? (B.key === 'gnocchi' ? 'w_spatula' : null) : WEAP[p.def.weapon] ? 'w_' + p.def.weapon : null; if (w !== this.wk) this.setWeapon(w);
    if (w && this.wk) { const arm = t.b.armR.quaternion, isW = w[0] === 'w' && !(p.held); q1.copy(arm).invert(); if (p.atk && !p.held) { const wv = p.atk.t < p.atk.w.wind ? .5 : -.05; v0.copy(t.armR0).applyQuaternion(arm); v0.y += wv; v0.normalize(); } else if (isW) v0.set(-.42, .80, .42).normalize(); else v0.set(0, 0, 1); v0.applyQuaternion(q1); if (isW || p.cannon > 0) q0.setFromUnitVectors(X, v0); else q0.copy(q1); this.wg.quaternion.slerp(q0, Math.min(1, dt * (p.atk ? 40 : 14))); this.wg.scale.setScalar(isW ? 1.36 : p.cannon > 0 ? 1.5 : .84); }
    if (this.wl2) { this.wl2.quaternion.copy(t.b.armL.quaternion).invert(); }
    /* pot lid */
    const L = p.lid > 0 && !p.dead; if (L && !this.lid && PR.has('lid')) { this.lid = PR.make('lid'); t.handL.add(this.lid); this.lid.scale.setScalar(1.35); } if (this.lid) { this.lid.visible = L; if (L) { q1.copy(t.b.armL.quaternion).invert(); q0.setFromAxisAngle(X, 1.35); this.lid.quaternion.copy(q1).multiply(q0); } }
    /* states */
    const st = p.st || {}, fr = !!st.frozen && !p.dead; if (fr && !this.ice && PR.has('iceblock')) { this.ice = PR.make('iceblock'); this.g.add(this.ice); } if (this.ice) { this.ice.visible = fr; if (fr) { this.ice.position.set(bx, y + (p.z || 0) * .01, bz); this.ice.scale.set(k * 1.0, k * 1.18, k * .95); this.ice.rotation.y = .2; } }
    const sh = p.shield > 0 && !p.dead, inv = p.inv > 0 && p.inv < 1.6 && !(p.dashT > 0) && !p.dead; if ((sh || inv) && !this.sh) { this.sh = bubble(); this.g.add(this.sh); } if (this.sh) { this.sh.visible = sh || (inv && Math.floor(T.value * 5) % 2 === 0); this.sh.position.set(bx, y + .52 * k + (p.z || 0) * .01, bz); this.sh.scale.setScalar(k * (1 + .02 * Math.sin(T.value * 5))); }
    const dz = !p.dead && (st.dizzy || p.birds > 0 || (p.stun > .35 && !p.grabbedBy)); if (dz && !this.stars) { this.stars = new THREE.Group(); for (let i = 0; i < 4; i++) this.stars.add(star()); this.g.add(this.stars); } if (this.stars) { this.stars.visible = !!dz; if (dz) this.stars.children.forEach((m, i) => { const an = T.value * 5 + i * TAU / 4; m.position.set(bx + Math.cos(an) * .36 * k, this.h + .04 + Math.sin(an * 2) * .02, bz + Math.sin(an) * .36 * k); m.rotation.set(0, -an * 1.4, 0); m.scale.setScalar(k * 1.15); }); }
    const gold = p.golden && !p.dead; if (gold && !this.gold && PR.has('golden')) { this.gold = PR.make('golden'); this.g.add(this.gold); } if (this.gold) { this.gold.visible = !!gold; if (gold) { this.gold.position.set(bx, this.h + .10 + Math.sin(T.value * 3) * .03, bz); this.gold.rotation.y = T.value * 1.6; this.gold.scale.setScalar(.8); } }
    const bomb = o.bomb && !p.dead; if (bomb && !this.bomb && PR.has('cupcake')) { this.bomb = PR.make('cupcake'); this.g.add(this.bomb); } if (this.bomb) { this.bomb.visible = !!bomb; if (bomb) { const s = 1.15 + (o.bomb.t < 3 ? Math.abs(Math.sin(T.value * 12)) * .3 : 0); this.bomb.position.set(bx, this.h + .10, bz); this.bomb.rotation.y = T.value; this.bomb.scale.setScalar(s); } }
    const tg = p.tongueT > 0 && !p.dead; if (tg && !this.ton) { if (!tonG) { tonG = new THREE.CapsuleGeometry(.045, 1, 6, 14); tonG.rotateX(Math.PI / 2); tonG.translate(0, 0, .5); tonM = new THREE.MeshStandardMaterial({ color: '#e8507a', roughness: .22 }); } this.ton = new THREE.Mesh(tonG, tonM); this.ton.castShadow = true; this.g.add(this.ton); } if (this.ton) { this.ton.visible = tg; if (tg) { const L2 = p.tongueLen * .01; this.ton.position.set(bx, y + .60 * k, bz); this.ton.rotation.set(.10, Math.atan2(Math.cos(p.ang), Math.sin(p.ang)), 0); this.ton.scale.set(1, 1, Math.max(.1, L2)); } }
    return true;
  }
  dispose() { this.g.removeFromParent(); if (this.t) this.t.dispose(); }
}
