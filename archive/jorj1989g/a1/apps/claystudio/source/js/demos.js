// 100 demo movies: 10 animation templates x 10 casts and worlds.
// Frames are made by actually posing the models, so demos work with clay and brick models.
import { THREE } from './three-loader.js';
import { loadMap } from './world.js';
import { newProject } from './project.js';
import { lib, stockDef, getPose, uid, ensureMany } from './models.js';
import { tile, grid, label, openSheet, closeSheet, toast, busy, jumpChips } from './ui.js';

const W = (who, map) => ({ who, map });
const CASTS = {
  walk: [W(['boy'], 'farm'), W(['dog'], 'park'), W(['brick-figures-police-1'], 'city'), W(['cat'], 'meadow'), W(['brick-animals-horse-1'], 'farm'),
    W(['astronaut'], 'moon'), W(['penguin'], 'arctic'), W(['brick-figures-knight-3'], 'castle'), W(['trex'], 'dino'), W(['brick-figures-zombie-2'], 'halloween')],
  jump: [W(['bunny'], 'meadow'), W(['frog'], 'pond'), W(['brick-figures-skater-4'], 'school'), W(['blob'], 'monster_land'), W(['girl'], 'park'),
    W(['brick-animals-dog-3'], 'garden'), W(['alien'], 'mars'), W(['pig'], 'farm'), W(['brick-figures-ninja-1'], 'forest'), W(['snowman'], 'winter_town')],
  race: [W(['car', 'truck'], 'racetrack'), W(['brick-vehicles-car-1', 'brick-vehicles-police-1'], 'city'), W(['bus', 'car'], 'night_city'), W(['brick-vehicles-tractor-2', 'brick-vehicles-truck-5'], 'farm'),
    W(['train', 'car'], 'trainyard'), W(['brick-vehicles-firetruck-1', 'brick-vehicles-car-6'], 'city'), W(['boat', 'brick-vehicles-boat-3'], 'ocean'),
    W(['brick-animals-horse-2', 'brick-animals-horse-7'], 'savanna'), W(['dog', 'cat'], 'park'), W(['brick-vehicles-car-9', 'brick-vehicles-car-4'], 'desert')],
  dance: [W(['girl'], 'fair'), W(['brick-figures-wizard-1'], 'castle'), W(['alien'], 'space'), W(['grandpa'], 'park'), W(['brick-figures-robot-2'], 'moon_base'),
    W(['chef'], 'bakery'), W(['brick-figures-queen-1'], 'candy'), W(['cyclops'], 'cave'), W(['brick-figures-pirate-5'], 'pirate'), W(['ghost'], 'spooky')],
  chase: [W(['dog', 'cat'], 'park'), W(['brick-figures-police-2', 'brick-figures-pirate-1'], 'city'), W(['lion', 'brick-animals-cow-1'], 'savanna'), W(['trex', 'boy'], 'dino'),
    W(['brick-robots-monster-1', 'brick-figures-explorer-1'], 'jungle'), W(['bear', 'bunny'], 'forest'), W(['ghost', 'girl'], 'halloween'), W(['brick-animals-dog-1', 'brick-animals-cat-1'], 'garden'),
    W(['brick-robots-dragon-1', 'brick-figures-knight-1'], 'dragon_lair'), W(['chicken', 'duck'], 'farm')],
  fly: [W(['rocket'], 'moon_base'), W(['plane'], 'airport'), W(['brick-vehicles-heli-1'], 'city'), W(['dragon'], 'volcano'), W(['brick-vehicles-rocket-2'], 'space'),
    W(['owl'], 'forest'), W(['brick-vehicles-plane-3'], 'sky'), W(['brick-robots-dragon-4'], 'castle'), W(['duck'], 'lake'), W(['brick-vehicles-rocket-7'], 'mars')],
  wave: [W(['boy'], 'school'), W(['brick-figures-doctor-1'], 'city'), W(['astronaut'], 'mars'), W(['brick-figures-farmer-2'], 'farm'), W(['pirate'], 'sunset_beach'),
    W(['brick-figures-king-1'], 'castle'), W(['knight'], 'castle'), W(['brick-figures-scientist-3'], 'cave'), W(['girl'], 'meadow'), W(['brick-figures-cowboy-1'], 'desert')],
  grow: [W(['roundtree'], 'meadow'), W(['mushroom'], 'forest'), W(['brick-buildings-house-1'], 'empty'), W(['cake'], 'kitchen'), W(['flower'], 'garden'),
    W(['brick-buildings-tower-3'], 'castle'), W(['pumpkin'], 'halloween'), W(['crystal'], 'ice_cave'), W(['brick-robots-mech-1'], 'moon_base'), W(['icecream'], 'candy')],
  meet: [W(['boy', 'girl'], 'park'), W(['brick-figures-chef-1', 'brick-figures-farmer-1'], 'market'), W(['dog', 'brick-animals-dog-5'], 'garden'), W(['alien', 'astronaut'], 'moon'),
    W(['brick-figures-king-2', 'brick-figures-queen-2'], 'castle'), W(['penguin', 'snowman'], 'arctic'), W(['cow', 'pig'], 'farm'), W(['brick-robots-robot-1', 'brick-figures-scientist-1'], 'space'),
    W(['cat', 'mouse'], 'kitchen'), W(['brick-figures-diver-1', 'fish'], 'reef')],
  tumble: [W(['ball'], 'stadium'), W(['brick-figures-skater-1'], 'school'), W(['blob'], 'candy'), W(['brick-animals-pig-2'], 'farm'), W(['bunny'], 'meadow'),
    W(['brick-figures-ninja-3'], 'forest'), W(['donut'], 'kitchen'), W(['brick-vehicles-car-2'], 'racetrack'), W(['apple'], 'garden'), W(['brick-robots-spider-1'], 'cave')],
};
const VERB = { walk: 'goes for a walk', jump: 'jumps', race: 'big race', dance: 'dance party', chase: 'chase', fly: 'takes off', wave: 'says hi', grow: 'magic grow', meet: 'meet up', tumble: 'tumbles' };
const MUSIC = { walk: 'calm', jump: 'happy', race: 'adventure', dance: 'happy', chase: 'adventure', fly: 'adventure', wave: 'calm', grow: 'spooky', meet: 'happy', tumble: 'happy' };

export const DEMOS = [];
for (const [kind, casts] of Object.entries(CASTS)) casts.forEach((c, i) => DEMOS.push({ kind, i, ...c }));

const known = (id) => !!lib.byId[id];
function castOf(d) { return d.who.map((id) => (known(id) ? id : 'blob')); }
export function demoTitle(d) {
  const names = castOf(d).map((id) => lib.byId[id].name.replace(/ \d+$/, ''));
  return (d.who.length > 1 ? names.join(' & ') : names[0]) + ' ' + VERB[d.kind];
}

// ---------- posing helpers
const Q = new THREE.Quaternion(), AX = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };
function reset(g) { g.traverse((o) => { const r = o.userData.rest; if (r) { o.position.fromArray(r.p); o.quaternion.fromArray(r.q); o.scale.fromArray(r.s); } }); }
function bend(g, name, axis, ang) { const p = g.getObjectByName(name); if (p && p.userData.rest) p.quaternion.fromArray(p.userData.rest.q).multiply(Q.setFromAxisAngle(AX[axis], ang)); }
function walkCycle(g, ph, amp = 0.6) {
  const s = Math.sin(ph) * amp;
  bend(g, 'legL', 'x', s); bend(g, 'legR', 'x', -s); bend(g, 'armL', 'x', -s * 0.8); bend(g, 'armR', 'x', s * 0.8);
  bend(g, 'legFL', 'x', s); bend(g, 'legBR', 'x', s); bend(g, 'legFR', 'x', -s); bend(g, 'legBL', 'x', -s);
  bend(g, 'tail', 'y', s * 0.6);
}
function flap(g, ph) { const s = Math.sin(ph) * 0.7; bend(g, 'wingL', 'z', s); bend(g, 'wingR', 'z', -s); }
function spinWheels(g, ang) { g.traverse((o) => { if (/^wheel/.test(o.name)) o.quaternion.fromArray(o.userData.rest.q).multiply(Q.setFromAxisAngle(AX.x, ang)); if (/^(rotor|propeller)$/.test(o.name)) o.quaternion.fromArray(o.userData.rest.q).multiply(Q.setFromAxisAngle(o.name === 'rotor' ? AX.y : AX.z, ang * 3)); }); }
const face = (g, dx, dz) => { if (Math.abs(dx) + Math.abs(dz) > 1e-4) g.rotation.set(0, Math.atan2(dx, dz), 0); };

// ---------------------------------------------------------------- acts: 5 fun moves in a row
// Each demo plays five acts. Every act starts where the last one ended (actors rest at their
// "base" spots between acts), has its own camera shot, words and sounds.
export const ACT = 40;
const SEQ = {
  walk: ['enter', 'wave', 'hops', 'spin', 'exit'],
  jump: ['enter', 'hops', 'tumble', 'bighops', 'celebrate'],
  race: ['lineup', 'race', 'turnaround', 'raceBack', 'celebrate'],
  dance: ['enter', 'spin', 'robot', 'fastspin', 'bow'],
  chase: ['chase', 'chaseBack', 'tumble', 'meet', 'celebrate'],
  fly: ['countdown', 'takeoff', 'loop', 'land', 'celebrate'],
  wave: ['enter', 'wave', 'sneak', 'byewave', 'exit'],
  grow: ['grow', 'spin', 'shrink', 'biggrow', 'bow'],
  meet: ['enter', 'wave', 'hops', 'spin', 'bow'],
  tumble: ['enter', 'tumble', 'hops', 'tumbleBack', 'celebrate'],
};
export const demoFrames = (kind) => SEQ[kind].length * ACT;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const VIEWS = [
  { t: [0, 0.7, 0], d: 6.5, y: 0.15, p: 0.3 }, { t: [0, 0.8, 0], d: 4.2, y: -0.35, p: 0.18 }, { t: [0, 0.6, 0], d: 7, y: 1.2, p: 0.25 },
  { t: [0, 0.4, 0], d: 8.5, y: 0.5, p: 0.85 }, { t: [0, 0.9, 0], d: 9, y: -0.7, p: 0.35 },
];

/** Pose everyone for frame k of act `name` (local time t 0..1). Returns words, a sound and the camera. */
function act(name, ctx, t, k) {
  const { a, b, place, kind, ai } = ctx, two = !!b, bxA = two ? -0.9 : 0, bxB = 0.9, texts = [];
  let sound = null, view = { ...VIEWS[ai % VIEWS.length] };
  view.y += (t - 0.5) * 0.35; // the camera drifts during every act
  const both = (fn) => { fn(a, 1); if (b) fn(b, -1); };
  const facecam = (g) => g.rotation.set(0, 0, 0);
  const hit = (n) => k === Math.round(ACT * n);
  switch (name) {
    case 'enter': both((g, s) => { const x = lerp(-4.5 * s, s > 0 ? bxA : bxB, ease(t)); place(g, x, 0); face(g, s, 0); walkCycle(g, k * 0.9); spinWheels(g, k * 0.7); flap(g, k); });
      if (hit(0.05)) sound = 'pop'; if (t > 0.7) texts.push({ style: 'talk', text: two ? 'Hi, friend!' : 'Here I am!', uid: a }); break;
    case 'exit': both((g, s) => { const x = lerp(s > 0 ? bxA : bxB, 5 * s, ease(t)); place(g, x, 0); face(g, s, 0); walkCycle(g, k * 0.9); spinWheels(g, k * 0.7); flap(g, k); });
      if (t < 0.4) texts.push({ style: 'talk', text: 'Bye bye!', uid: a }); if (t > 0.75) texts.push({ style: 'caption', text: 'The End' }); if (hit(0.8)) sound = 'yay'; break;
    case 'wave': case 'byewave': both((g, s) => { place(g, s > 0 ? bxA : bxB, 0); facecam(g); bend(g, s > 0 ? 'armR' : 'armL', 'z', s * (2.3 + Math.sin(k * 0.9) * 0.45)); bend(g, 'head', 'z', Math.sin(k * 0.45) * 0.15); bend(g, 'tail', 'y', Math.sin(k) * 0.5); spinWheels(g, Math.sin(k * 0.5)); });
      texts.push({ style: 'talk', text: name === 'wave' ? (t < 0.5 ? 'Hi there!' : 'Nice to meet you!') : 'See you soon!', uid: a });
      if (two && t > 0.4) texts.push({ style: 'talk', text: 'Hello!', uid: b }); if (hit(0.1)) sound = 'ding'; break;
    case 'hops': case 'bighops': {
      const n = name === 'bighops' ? 2 : 3, hop = (t * n) % 1, high = name === 'bighops' ? 2.2 : 1.1, y = Math.sin(hop * Math.PI) * high;
      both((g, s) => { place(g, s > 0 ? bxA : bxB, 0, y); facecam(g); const sq = hop < 0.08 || hop > 0.92 ? 0.78 : 1.06; g.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); bend(g, 'armL', 'z', -y * 1.1); bend(g, 'armR', 'z', y * 1.1); flap(g, k * 1.5); });
      if (k % Math.round(ACT / n) === 1) sound = 'boing'; if (hop > 0.3 && hop < 0.7) texts.push({ style: 'shout', text: name === 'bighops' ? 'SO HIGH!' : 'Boing!', uid: a }); break;
    }
    case 'spin': case 'fastspin': {
      const sp = name === 'fastspin' ? 0.75 : 0.35;
      both((g, s) => { place(g, s > 0 ? bxA : bxB, 0, Math.abs(Math.sin(k * 0.5)) * 0.15); g.rotation.set(0, s * k * sp, 0); bend(g, 'armL', 'z', -1.4 - Math.sin(k * 0.7) * 0.5); bend(g, 'armR', 'z', 1.4 + Math.sin(k * 0.7 + 1) * 0.5); bend(g, 'legL', 'x', Math.sin(k * 0.7) * 0.4); bend(g, 'legR', 'x', -Math.sin(k * 0.7) * 0.4); spinWheels(g, k); });
      if (k % 10 === 0) sound = 'drum'; texts.push({ style: 'sign', text: name === 'fastspin' ? '♪ Faster! ♪' : '♪ ♪ ♪', pos: [0, 2.1, 0] }); break;
    }
    case 'robot': both((g, s) => { place(g, s > 0 ? bxA : bxB, 0); facecam(g); const beat = Math.floor(k / 5) % 4; bend(g, 'armL', beat % 2 ? 'x' : 'z', beat < 2 ? -1.5 : 0.2); bend(g, 'armR', beat % 2 ? 'z' : 'x', beat < 2 ? 1.5 : -0.2); bend(g, 'head', 'y', (beat - 1.5) * 0.3); g.rotation.y = (beat - 1.5) * 0.25; });
      if (k % 5 === 0) sound = 'zap'; texts.push({ style: 'caption', text: 'Robot dance!' }); break;
    case 'tumble': case 'tumbleBack': {
      const dirn = name === 'tumble' ? 1 : -1, x = lerp(-1.6 * dirn, 1.6 * dirn, ease(t)) + (two ? -0.4 : 0);
      place(a, x, 0, 0.3 + Math.abs(Math.sin(t * Math.PI * 3)) * 0.25); a.rotation.set(0, Math.PI / 2 * dirn, 0); a.rotateX(t * Math.PI * 4);
      if (b) { place(b, bxB + 0.8, 0); facecam(b); bend(b, 'armL', 'z', -2.2); }
      if (k % 13 === 3) sound = 'boing'; if (t > 0.75) texts.push({ style: 'shout', text: 'Dizzy!', uid: a });
      if (b && t > 0.3) texts.push({ style: 'talk', text: 'Ha ha!', uid: b }); break;
    }
    case 'grow': case 'shrink': case 'biggrow': {
      const top = name === 'biggrow' ? 2.4 : name === 'grow' ? 1.6 : 0.4, sc = 1 + (top - 1) * Math.sin(t * Math.PI) + Math.sin(k * 0.9) * 0.03;
      both((g, s) => { place(g, s > 0 ? bxA : bxB, 0); g.scale.setScalar(sc); g.rotation.set(0, Math.sin(k * 0.3) * 0.6, 0); });
      if (hit(0.05)) sound = 'zap'; texts.push({ style: 'caption', text: name === 'shrink' ? 'Teeny tiny…' : name === 'biggrow' ? 'GIGANTIC!' : 'Abracadabra…' }); break;
    }
    case 'bow': both((g, s) => { place(g, s > 0 ? bxA : bxB, 0); facecam(g); const bw = Math.sin(t * Math.PI) * 0.7; bend(g, 'body', 'x', bw); bend(g, 'hips', 'x', bw); bend(g, 'torso', 'x', bw); g.rotation.x = g.getObjectByName('body') || g.getObjectByName('hips') ? 0 : bw * 0.5; });
      if (t > 0.35) texts.push({ style: 'caption', text: 'Thank you! The End' }); if (hit(0.4)) sound = 'yay'; break;
    case 'celebrate': both((g, s) => { const y = Math.abs(Math.sin(k * 0.45)) * 0.7; place(g, s > 0 ? bxA : bxB, 0, y); facecam(g); g.rotation.y = Math.sin(k * 0.3) * 0.5; bend(g, 'armL', 'z', -2.6); bend(g, 'armR', 'z', 2.6); flap(g, k * 1.5); spinWheels(g, k); });
      texts.push({ style: 'sign', text: '🎉 Yay! 🎉', pos: [0, 2.3 + Math.sin(k * 0.3) * 0.1, 0] }); if (hit(0.05)) sound = 'yay'; if (t > 0.7) texts.push({ style: 'caption', text: 'The End' }); break;
    case 'sneak': { const x = lerp(bxA, bxA + 1.6, Math.sin(t * Math.PI)); place(a, x, 0); face(a, t < 0.5 ? 1 : -1, 0); a.scale.set(1, 0.9, 1); walkCycle(a, k * 0.35, 0.3);
      if (b) { place(b, bxB, 0); facecam(b); } texts.push({ style: 'think', text: 'Shhh… tiptoe…', uid: a }); break; }
    case 'chase': case 'chaseBack': {
      const rev = name === 'chaseBack', ang = (rev ? -1 : 1) * t * Math.PI * 2, R = 2.3, P = (o) => [Math.cos(ang - o) * R, Math.sin(ang - o) * R];
      const lead = rev ? a : (b || a), follow = rev ? b : a;
      const [lx, lz] = P(0); place(lead, lx, lz); face(lead, -Math.sin(ang) * (rev ? -1 : 1), Math.cos(ang) * (rev ? -1 : 1)); walkCycle(lead, k * 1.2); spinWheels(lead, k); flap(lead, k * 1.4);
      if (follow && follow !== lead) { const o = 0.9 * (rev ? -1 : 1), [fx, fz] = P(o); place(follow, fx, fz); face(follow, -Math.sin(ang - o) * (rev ? -1 : 1), Math.cos(ang - o) * (rev ? -1 : 1)); walkCycle(follow, k * 1.1); spinWheels(follow, k); flap(follow, k * 1.4); }
      view = { t: [0, 0.6, 0], d: 8, y: ang * 0.3 + 0.2, p: 0.55 };
      texts.push({ style: 'shout', text: rev ? 'Your turn!' : 'Help!', uid: lead }); if (hit(0.1)) sound = 'whoosh'; break;
    }
    case 'meet': both((g, s) => { const x = lerp(2.3 * s, s > 0 ? bxA : bxB, ease(t)); place(g, x, lerp(0, 0, t)); face(g, -s, 0); if (t < 0.8) walkCycle(g, k); else { g.rotation.set(0, 0, 0); bend(g, s > 0 ? 'armR' : 'armL', 'z', s * 2.4); } });
      if (t > 0.6) texts.push({ style: 'talk', text: 'Gotcha!', uid: a }); if (hit(0.8)) sound = 'pop'; break;
    case 'countdown': both((g, s) => { place(g, s > 0 ? bxA : bxB, 0, Math.abs(Math.sin(k * 0.6)) * 0.03); face(g, 1, 0); spinWheels(g, k * 0.2); });
      texts.push({ style: 'caption', text: ['3…', '2…', '1…', 'GO!'][Math.min(3, Math.floor(t * 4))] }); if (k % 10 === 0) sound = k >= 30 ? 'zap' : 'ding'; view = { t: [0, 1.2, 0], d: 7, y: -0.3, p: 0.2 }; break;
    case 'takeoff': { const x = lerp(bxA, 2.5, ease(t)), y = Math.pow(t, 1.6) * 3.2; place(a, x, 0, y); face(a, 1, 0); a.rotateX(-0.45 * Math.min(1, t * 2)); flap(a, k * 1.6); spinWheels(a, k);
      if (b) { place(b, bxB, 0); facecam(b); bend(b, 'armR', 'z', 2.4 + Math.sin(k) * 0.4); } if (hit(0.05)) sound = 'whoosh'; texts.push({ style: 'shout', text: 'Lift off!', uid: a });
      view = { t: [x * 0.5, 0.8 + y * 0.6, 0], d: 9, y: 0.3, p: 0.25 }; break; }
    case 'loop': { const ang = t * Math.PI * 2, x = 2.5 * Math.cos(ang), y = 3.2 + Math.sin(ang) * 1.3; place(a, x, 0, y); a.rotation.set(0, 0, 0); face(a, -Math.sin(ang), 0); a.rotateX(-0.3); a.rotation.z = Math.sin(ang) * 0.5; flap(a, k * 1.6); spinWheels(a, k);
      if (b) { place(b, bxB, 0); facecam(b); } texts.push({ style: 'caption', text: 'Loop the loop!' }); view = { t: [0, 2.8, 0], d: 10, y: 0.2, p: 0.15 }; if (hit(0.5)) sound = 'whoosh'; break; }
    case 'land': { const x = lerp(2.5, bxA, ease(t)), y = 3.2 * Math.pow(1 - t, 1.4); place(a, x, 0, y); face(a, -1, 0); flap(a, k * 1.2); spinWheels(a, k * (1 - t));
      if (b) { place(b, bxB, 0); facecam(b); } if (t > 0.85) texts.push({ style: 'talk', text: 'Home again!', uid: a }); view = { t: [0, 1 + y * 0.5, 0], d: 8, y: -0.2, p: 0.25 }; break; }
    case 'lineup': both((g, s) => { place(g, s * 0.9, -5, Math.abs(Math.sin(k * 0.8)) * 0.03); face(g, 0, 1); spinWheels(g, k * 0.15); walkCycle(g, 0); });
      texts.push({ style: 'caption', text: ['Ready…', 'Steady…', 'GO!'][Math.min(2, Math.floor(t * 3))] }); if (k % 13 === 0) sound = 'honk'; view = { t: [0, 0.7, -5], d: 5, y: 0.6, p: 0.3 }; break;
    case 'race': case 'raceBack': {
      const back = name === 'raceBack', za = back ? lerp(5, -5, Math.pow(t, 0.95)) : lerp(-5, 5, Math.pow(t, 1.1)), zb = back ? lerp(5, -5, Math.pow(t, 1.15)) : lerp(-5, 5, t);
      place(a, -0.9, za); face(a, 0, back ? -1 : 1); spinWheels(a, k * 0.8); walkCycle(a, k);
      if (b) { place(b, 0.9, zb); face(b, 0, back ? -1 : 1); spinWheels(b, k * 0.75); walkCycle(b, k + 1); }
      view = { t: [0, 0.7, (za + (b ? zb : za)) / 2], d: 6, y: back ? 2.6 : 0.6, p: 0.3 };
      if (hit(0.05)) sound = 'honk'; if (t > 0.8) texts.push({ style: 'caption', text: back ? 'What a comeback!' : 'Neck and neck!' }); break;
    }
    case 'turnaround': both((g, s) => { place(g, s * 0.9, 5, Math.sin(t * Math.PI) * 0.6); g.rotation.set(0, Math.PI * ease(t), 0); spinWheels(g, k); });
      texts.push({ style: 'shout', text: 'Turn around!', uid: a }); if (hit(0.1)) sound = 'boing'; view = { t: [0, 0.8, 5], d: 6, y: -0.6, p: 0.35 }; break;
  }
  return { texts, sound, view };
}

export async function loadDemo(app, idx, opts = {}) {
  const d = DEMOS[idx];
  if (!d) return;
  const alive = opts.alive || (() => true); // a start-page preview can be cancelled at any moment
  app.busy = true;
  if (!opts.preview) busy('🎞️ Getting the movie ready…');
  try {
    await app.setModeForce('animate');
    const ids = castOf(d);
    await ensureMany(ids);
    const map = await loadMap(d.map);
    if (!alive()) return;
    const p = newProject(map);
    p.name = demoTitle(d); p.music = MUSIC[d.kind];
    p.actors = ids.map((id) => ({ uid: uid('a'), def: stockDef(id) }));
    await app.load(p, false);
    const gs = p.actors.map((a) => app.actors.get(a.uid));
    const place = (g, x, z, lift = 0) => { g.position.set(x, app.world.heightAt(x, z) + lift, z); };
    const frames = [], seq = SEQ[d.kind];
    for (let ai = 0; ai < seq.length; ai++) {
      for (let k = 0; k < ACT; k++) {
        gs.forEach(reset);
        const { texts, sound, view } = act(seq[ai], { a: gs[0], b: gs[1], place, kind: d.kind, ai }, k / (ACT - 1), k);
        const fk = ai * ACT + k;
        const tx = texts.map((t, i) => ({ id: 'd' + fk + '_' + i, color: '#222222', ...t, uid: t.uid ? t.uid.userData.uid : undefined }));
        const f = { id: uid('f'), poses: {}, view, texts: tx };
        gs.forEach((g) => { f.poses[g.userData.uid] = getPose(g); });
        if (sound) f.sound = sound;
        app.stage.setView(view); app.texts.sync(tx);
        f.thumb = app.stage.thumb(48, 64);
        frames.push(f);
        if (fk % 25 === 24) { busy(opts.preview ? false : `🎞️ Getting the movie ready… ${Math.round(100 * fk / (seq.length * ACT))}%`); await new Promise((r) => setTimeout(r, 0)); if (!alive()) return; }
      }
    }
    p.frames = frames;
    p.shots = [{ view: frames[0].view }];
    p.texts = JSON.parse(JSON.stringify(frames[0].texts));
    gs.forEach((g) => { const a = p.actors.find((x) => x.uid === g.userData.uid); a.pose = frames[0].poses[a.uid]; });
    if (!alive()) return;
    await app.restoreSilently(p);
  } finally { app.busy = false; busy(false); }
  if (!alive()) return;
  app.mode.refresh(app);
  if (opts.preview) return;
  toast('🎞️ ' + demoTitle(d));
  if (app.mode.previewPlay) {
    const finished = await app.mode.previewPlay();
    if (finished && app.mode.id === 'animate' && !app.onStart) demoEnd(app, idx);
  }
}

/** The card after a demo: watch again, the next one, a surprise, pick one, or keep it to change. */
export function demoEnd(app, idx) {
  const d = DEMOS[idx];
  openSheet('🎉 The End: ' + demoTitle(d), [
    grid([
      tile('🔁', 'Watch again', async () => { closeSheet(); if ((await app.mode.previewPlay()) && app.mode.id === 'animate') demoEnd(app, idx); }, { cls: 'big' }),
      tile('⏭️', 'Next demo', () => { closeSheet(); loadDemo(app, (idx + 1) % DEMOS.length); }, { cls: 'big' }),
      tile('🎲', 'Surprise me', () => { closeSheet(); loadDemo(app, Math.floor(Math.random() * DEMOS.length)); }, { cls: 'big' }),
      tile('🗂️', 'Pick a demo', () => demoSheet(app), { cls: 'big' }),
      tile('✏️', 'Change this one', () => { closeSheet(); toast('✏️ It\'s yours now — pose, snap and add!'); }, { cls: 'big' }),
      tile('↩️', 'Back to my movie', () => { closeSheet(); app.undo(); }, { cls: 'big' }),
    ]),
  ]);
}

export function demoSheet(app) {
  const KINDS = Object.keys(CASTS);
  const icon = (d) => lib.byId[castOf(d)[0]].emoji;
  const title = (k) => VERB[k][0].toUpperCase() + VERB[k].slice(1);
  const nodes = [jumpChips(KINDS.map((k) => [title(k), title(k)]))];
  for (const k of KINDS) {
    nodes.push(label(title(k)));
    nodes.push(grid(DEMOS.map((d, i) => [d, i]).filter(([d]) => d.kind === k)
      .map(([d, i]) => tile(icon(d), demoTitle(d), () => { closeSheet(); loadDemo(app, i); }, { badge: Math.round(demoFrames(d.kind) / 12) + 's' }))));
  }
  openSheet('🎞️ 100 demo movies', nodes, null, { search: true });
}
