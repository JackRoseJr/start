// How the Baddies think: hornlings, the Hunter and his red dragon.
import * as THREE from 'three';
import { clamp, damp, dampAng, rand, wrapAng, pick, TAU, lerp } from './util.js';
import { height, px, halfW } from './world.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const KINDS = {
  nip: { name: 'Nipper', hp: 54, spd: 5.4, dmg: 8, sc: 1.0, R: .62, model: 'hornY', pts: 1 }, ram: { name: 'Rammer', hp: 78, spd: 4.8, dmg: 13, sc: 1.2, R: .75, model: 'hornB', pts: 2 },
  spit: { name: 'Spitter', hp: 58, spd: 4.2, dmg: 9, sc: 1.05, R: .65, model: 'hornP', pts: 2 }, brute: { name: 'Brute', hp: 230, spd: 3.4, dmg: 18, sc: 2.0, R: 1.35, heavy: 3, model: 'hornR', pts: 5 } };
const go = (e, st, t = 0) => { e.st = st; e.t = 0; e.dur = t; };
function moveTo(e, x, z, spd, dt, turn = 9) { const dx = x - e.p.x, dz = z - e.p.z, d = Math.hypot(dx, dz) || 1; e.wish.set(dx / d * spd, 0, dz / d * spd); e.yaw = dampAng(e.yaw, Math.atan2(dx, dz), turn, dt); return d; }
const face = (e, t, dt, r = 10) => { e.yaw = dampAng(e.yaw, Math.atan2(t.p.x - e.p.x, t.p.z - e.p.z), r, dt); };
const dist = (a, b) => Math.hypot(a.p.x - b.p.x, a.p.z - b.p.z);
const busyCount = g => g.foes.filter(f => f.alive && f.attacking).length;

export function thinkHornling(g, e, dt) {
  const T = e.tgt && e.tgt.alive !== false ? e.tgt : (e.tgt = g.pickTarget()), d = dist(e, T); e.t += dt; e.cd -= dt; e.wish.set(0, 0, 0); e.attacking = false;
  switch (e.st) {
    case 'spawn': if (!e.drop && e.t > .7) go(e, 'chase'); break;
    case 'chase': {
      const ideal = e.kind === 'spit' ? 9 : e.kind === 'ram' ? 7 : 2 + e.R; e.orb = (e.orb ??= rand(TAU)) + dt * e.od * .5; const wait = e.cd > 0 || busyCount(g) >= g.tokens; const r = wait ? Math.max(ideal, e.kind === 'brute' ? 4.5 : 5) : ideal;
      const tx = T.p.x + Math.sin(e.orb) * r, tz = T.p.z + Math.cos(e.orb) * r; const m = moveTo(e, tx, tz, e.spd * (wait ? .7 : 1.15), dt); if (m < .5) { e.wish.set(0, 0, 0); } if (d < r + 2) face(e, T, dt);
      if (!wait) { const far = Math.abs(d - ideal); if (e.kind === 'nip' && d < 3 + e.R) { go(e, 'bite', .62); e.pup.play('bite', .66); } else if (e.kind === 'spit' && d < 14 && d > 4) { go(e, 'spit', .95); e.pup.play('spit', .95); } else if (e.kind === 'ram' && d < 13 && d > 3) { go(e, 'ready', .85); e.pup.play('ready', .9); e.lane = g.fx.lane(e.p.x, e.p.z, Math.atan2(T.p.x - e.p.x, T.p.z - e.p.z), 11, 1.0, .85); g.snd.sfx('growl', 1.3); } else if (e.kind === 'brute' && d < 4.4) { go(e, 'slam', 1.5); e.pup.play('slam', 1.5); g.fx.warn(e.p.x, e.p.z, 4.4, .92); g.snd.sfx('growl', .8); } else if (far > 1) { moveTo(e, T.p.x, T.p.z, e.spd * 1.25, dt); if (e.kind === 'spit' && d < 4) { e.wish.multiplyScalar(-1); } } }
      break; }
    case 'bite': e.attacking = true; if (e.t < .3) face(e, T, dt); if (!e.hit && e.t > .38) { e.hit = 1; e.v.x += Math.sin(e.yaw) * 7; e.v.z += Math.cos(e.yaw) * 7; if (dist(e, T) < 2.5 + e.R) g.enemyHit(e, T, e.dmg, 6, 'CHOMP!'); } if (e.t > .7) { e.hit = 0; e.cd = rand(1.4, 2.6); go(e, 'chase'); } break;
    case 'spit': e.attacking = true; face(e, T, dt); if (!e.hit && e.t > .56) { e.hit = 1; const m = e.pup.world('jaw'), a = Math.atan2(T.p.x - m.x, T.p.z - m.z); g.shoot('fire', m, V(Math.sin(a) * 10.5, (T.p.y + .8 - m.y) / Math.max(.4, d / 10.5), Math.cos(a) * 10.5), { dmg: e.dmg }); g.snd.sfx('spit'); } if (e.t > 1) { e.hit = 0; e.cd = rand(2.2, 3.4); go(e, 'chase'); } break;
    case 'ready': e.attacking = true; if (e.t < .3) { face(e, T, dt, 14); if (e.lane) { e.lane.position.set(e.p.x + Math.sin(e.yaw) * 5.5, e.lane.position.y, e.p.z + Math.cos(e.yaw) * 5.5); e.lane.rotation.y = e.yaw; } } if (e.t > .85) { go(e, 'ram', .8); e.pup.play('ram', .8); g.snd.sfx('whoosh', .7); } break;
    case 'ram': e.attacking = true; e.wish.set(Math.sin(e.yaw) * 15, 0, Math.cos(e.yaw) * 15); if (Math.random() < .7) g.fx.dust(e.p, 1, g.dirt(), .7); for (const q of [g.me, g.pal]) if (q && !e.hit && dist(e, q) < 1.5 + e.R) { e.hit = 1; g.enemyHit(e, q, e.dmg, 15, 'BAM!'); } if (e.wall && !e.hit) { e.hit = 1; e.stun = 1.8; g.word(e, 'BONK!', '#ffe07a', 1.2); g.snd.sfx('bonk'); go(e, 'chase'); e.hit = 0; e.cd = 2; } if (e.t > .8) { e.hit = 0; e.cd = rand(2, 3.4); go(e, 'chase'); } break;
    case 'slam': e.attacking = true; if (!e.hit && e.t > .92) { e.hit = 1; g.quake(e.p, 4.4, '#ff7a4a', 1); for (const q of [g.me, g.pal]) if (q && dist(e, q) < 4.6 && q.p.y < e.p.y + 1.2) g.enemyHit(e, q, e.dmg, 12, 'WHAM!'); } if (e.t > 1.7) { e.hit = 0; e.cd = rand(2, 3.2); go(e, 'chase'); } break;
    case 'hurt': if (e.t > e.dur) go(e, 'chase'); break;
  }
}
// ---- The Hunter: net cannon, bombs, dodge rolls, whistles for the dragon ----
export function thinkHunter(g, e, dt) {
  const T = g.me, d = dist(e, T); e.t += dt; e.cd -= dt; e.rcd = (e.rcd || 0) - dt; e.wish.set(0, 0, 0); e.pup.f.aim = 0; e.pup.f.hold = 1;
  if (e.st === 'chase') {
    e.orb = (e.orb ??= 0) + dt * e.od * .7; if (e.wall || Math.random() < dt * .3) e.od *= -1; e.pup.f.aim = 1; moveTo(e, T.p.x + Math.sin(e.orb) * 9, T.p.z + Math.cos(e.orb) * 9, d < 6 ? 6.2 : 4.6, dt); const wy = e.yaw; face(e, T, dt, 30); if (!e.sleep) e.yaw = lerp(wy, e.yaw, 1);
    if (d < 4 && e.rcd <= 0) { e.rcd = 3.2; go(e, 'roll'); e.pup.play('roll', .55); const a = Math.atan2(e.p.x - T.p.x, e.p.z - T.p.z) + rand(-.7, .7); e.ra = a; e.inv = .45; g.snd.sfx('whoosh'); return; }
    if (e.cd <= 0) { const k = Math.random(); if (!e.whis || (e.wcd = (e.wcd ?? 9) - 1) <= 0) { e.whis = 1; e.wcd = 4; go(e, 'whistle'); e.pup.play('whistle', 1); g.snd.sfx('squeak', 1.8); g.word(e, 'FWEEEET!', '#ffd84a'); } else if (k < .55) { go(e, 'shoot'); e.n = 0; } else { go(e, 'bomb'); e.pup.play('throw', .7); } }
  } else if (e.st === 'roll') { e.wish.set(Math.sin(e.ra) * 11, 0, Math.cos(e.ra) * 11); if (e.t > .55) go(e, 'chase'); }
  else if (e.st === 'shoot') { e.pup.f.aim = 1; face(e, T, dt, 12); if (e.t > .45 + e.n * .42) { e.n++; e.pup.play('shoot', .35); const m = e.pup.world('handR'), a = e.yaw; m.x += Math.sin(a) * .7; m.z += Math.cos(a) * .7; g.snd.sfx('net'); g.fx.hit(m, '#fff2c8', 4, .5); for (const o of e.hp < e.max * .5 ? [-.24, 0, .24] : [0]) g.shoot('net', m.clone(), V(Math.sin(a + o) * 13, (T.p.y + 1 - m.y) / Math.max(.3, d / 13), Math.cos(a + o) * 13), { dmg: 7 }); if (e.n >= 3) { e.cd = rand(1.1, 1.9) * g.pace; go(e, 'rest'); } } }
  else if (e.st === 'bomb') { face(e, T, dt); if (!e.hit && e.t > .38) { e.hit = 1; for (let i = 0; i < 3; i++) g.lob(e.p, V(T.p.x + (i ? rand(-4.5, 4.5) : 0), 0, T.p.z + (i ? rand(-4.5, 4.5) : 0)), 1.05 + i * .16); } if (e.t > .9) { e.hit = 0; e.cd = rand(1.2, 2) * g.pace; go(e, 'chase'); } }
  else if (e.st === 'whistle') { if (!e.hit && e.t > .5) { e.hit = 1; g.strafe(); } if (e.t > 1.1) { e.hit = 0; e.cd = 1.4; go(e, 'chase'); } }
  else if (e.t > (e.st === 'hurt' ? .5 : .5)) go(e, 'chase');
  if (!e.called && e.hp < e.max * .5) { e.called = 1; g.spawn('nip', 2); g.spawn('spit', 1); }
}
// ---- The red dragon, on foot and in the air, with or without his rider ----
export function thinkDragon(g, e, dt) {
  const T = g.me, d = dist(e, T); e.t += dt; e.cd -= dt; e.fcd = (e.fcd ?? 9) - dt; e.wish.set(0, 0, 0); const f = e.pup.f, fly = e.fly || 0, A = g.arena; e.pup.f.flap = e.st === 'up' || e.st === 'dive' ? 1 : 0;
  const breathe = (len) => { const m = e.pup.world('jaw'), a = e.yaw, D = V(Math.sin(a), e.fly > .5 ? -.75 : -.08, Math.cos(a)); for (let i = 0; i < 3; i++) g.fx.fire(m, D, e.fly > .5 ? 17 : 15, .2, 1.5); e.bt = (e.bt || 0) - dt; if (e.bt <= 0) { e.bt = .22; const q = wrapAng(Math.atan2(T.p.x - e.p.x, T.p.z - e.p.z) - a); if (d < len && Math.abs(q) < .42 && T.p.y - height(T.p.x, T.p.z) < 1.6) g.enemyHit(e, T, 5, 3, null, 'fire'); } };
  switch (e.st) {
    case 'chase': { const ideal = 3.4; if (d > ideal) moveTo(e, T.p.x, T.p.z, e.cd > 0 ? 3.4 : 7, dt, 5); else face(e, T, dt, 5);
      if (e.cd <= 0) { if (e.fcd <= 0) { go(e, 'up'); e.pup.play('roar', .9); g.snd.sfx('roar', 1.35); g.snd.sfx('whoosh', .5); g.fx.dust(e.p, 16, g.dirt(), 1.6, 6); } else if (d < 4.6) { if (Math.random() < .55) { go(e, 'bite'); e.pup.play('bite', .85); } else { go(e, 'spin'); g.fx.warn(e.p.x, e.p.z, 5.2, .6); } } else if (d < 10) { go(e, 'breath'); e.pup.play('breath', 2.1); g.fx.lane(e.p.x, e.p.z, Math.atan2(T.p.x - e.p.x, T.p.z - e.p.z), 10, 2.4, .5); g.snd.sfx('growl', .8); } } break; }
    case 'bite': if (e.t < .4) face(e, T, dt, 7); if (!e.hit && e.t > .5) { e.hit = 1; e.v.x += Math.sin(e.yaw) * 9; e.v.z += Math.cos(e.yaw) * 9; g.snd.sfx('growl', .9); if (dist(e, T) < 4.6) g.enemyHit(e, T, 15, 10, 'CHOMP!'); } if (e.t > 1) { e.hit = 0; e.cd = rand(.9, 1.7) * g.pace; go(e, 'chase'); } break;
    case 'spin': if (!e.hit && e.t > .35) { e.hit = 1; e.pup.play('spin', .7); g.after(.28, () => { g.snd.sfx('whoosh', .7); g.fx.swoosh(V(e.p.x, e.p.y + 1, e.p.z), e.yaw, 5.2, '#ffae5a', .35); if (dist(e, T) < 5.4) g.enemyHit(e, T, 14, 16, 'WHACK!'); }, e); } if (e.t > 1.3) { e.hit = 0; e.cd = rand(1, 1.8) * g.pace; go(e, 'chase'); } break;
    case 'breath': if (e.t > .45 && e.t < 1.9) { face(e, T, dt, 1.25); breathe(10.5); if (!e.hit) { e.hit = 1; g.snd.sfx('fire'); g.after(.5, () => g.snd.sfx('fire'), e); g.after(1, () => g.snd.sfx('fire'), e); } } else if (e.t < .45) face(e, T, dt, 6); if (e.t > 2.2) { e.hit = 0; e.cd = rand(1, 2) * g.pace; go(e, 'chase'); } break;
    case 'up': e.fly = damp(fly, 1, 3, dt); if (e.t > 1.2) { go(e, 'air'); e.n = 0; g.hint('He is flying! Throw rocks at him.', 'fly'); } break;
    case 'air': { e.fly = damp(fly, 1, 3, dt); e.orb = (e.orb ??= 0) + dt * .75 * e.od; const x = A.x + Math.sin(e.orb) * 11, z = A.z + Math.cos(e.orb) * 9; const m = moveTo(e, x, z, 9, dt, 4); if (m < 2) e.wish.multiplyScalar(m / 2); face(e, T, dt, 9);
      if (e.t > 1.1) { e.t = 0; e.n++; if (e.n > 4) { go(e, 'aim'); e.aim = T.p.clone(); g.fx.warn(T.p.x, T.p.z, 4.6, 1.0); g.snd.sfx('screech', .7); } else if (e.rider && e.n % 2) { g.netFrom(e.rider, T); } else { const w = e.pup.world('jaw'), t = 1.0, tx = T.p.x + T.wish.x * .5, tz = T.p.z + T.wish.z * .5; e.pup.play('spit', .8); g.after(.4, () => { g.snd.sfx('fire', 1.2); g.fx.warn(tx, tz, 2.6, t); g.shoot('meteor', w, V((tx - w.x) / t, (height(tx, tz) - w.y) / t, (tz - w.z) / t), { dmg: 11, life: t }); }, e); } } break; }
    case 'aim': e.yaw = dampAng(e.yaw, Math.atan2(e.aim.x - e.p.x, e.aim.z - e.p.z), 12, dt); if (e.t > .75) { go(e, 'dive'); e.sx = e.p.x; e.sz = e.p.z; g.snd.sfx('whoosh', .5); } break;
    case 'dive': { const k = clamp(e.t / .4); e.p.x = lerp(e.sx, e.aim.x, k); e.p.z = lerp(e.sz, e.aim.z, k); e.fly = 1 - k * k; if (k >= 1) { e.fly = 0; g.quake(e.p, 5, '#ff8a3a', 1.3); if (dist(e, T) < 4.8) g.enemyHit(e, T, 18, 15, 'BOOM!'); go(e, 'tired'); e.stunned = 1; e.pup.f.stun = 1; g.word(e, 'DIZZY!', '#ffe07a', 1.2); g.hint('Now! Hit him while he is dizzy!', 'dizzy'); } break; }
    case 'fall': e.fly = Math.max(0, fly - dt * 2.4); if (e.fly <= 0) { g.quake(e.p, 4, '#ffb06a', .9); go(e, 'tired'); e.pup.f.stun = 1; } break;
    case 'tired': if (e.t > 2.8) { e.pup.f.stun = 0; e.fcd = rand(9, 13); e.cd = .6; go(e, 'chase'); } break;
    case 'hurt': if (e.t > .5) go(e, 'chase'); break;
  }
  f.fly = clamp(e.fly || 0); if (Math.random() < .12) { const m = e.pup.world('jaw'); g.fx.p(0, m.x, m.y, m.z, { vy: 1.2, life: .9, s0: .1, s1: .35, c: '#5a4a44', a: .35 }); }
}
