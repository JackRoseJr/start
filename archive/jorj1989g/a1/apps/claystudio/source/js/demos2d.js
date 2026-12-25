// Demos for the 2D mode: one auto-made movie for EVERY item in the 1000-item library,
// plus a few multi-character stories.
import { library2d, TYPES } from './lib2d.js';

let n = 0;
const uid = () => 'd' + Date.now().toString(36) + (n++).toString(36);
const clone = (o) => JSON.parse(JSON.stringify(o));
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const FRAMES2D = 180;

export function inst(item, x, y, s = 1.4, extra = {}) {
  return { uid: uid(), id: item.id, type: item.type, p: clone(item.params), x, y, r: 0, s, flip: false, a: 1, pose: {}, ...extra };
}
function defOf(it, name) { const b = TYPES[it.type].bones(it.p).find((q) => q.n === name); return b ? b.def : 0; }
function bend(it, name, delta) { if (TYPES[it.type].bones && TYPES[it.type].bones(it.p)) it.pose[name] = Math.round(defOf(it, name) + delta); }

function bgFor(item, L) {
  const by = (scene) => L.filter((b) => b.cat === 'backgrounds' && b.params.scene === scene);
  const h = hash(item.id);
  const scene = item.cat === 'backgrounds' ? null
    : item.cat === 'animals' ? (item.params.species === 'fish' ? 'underwater' : ['park', 'forest', 'park'][h % 3])
      : item.cat === 'vehicles' ? (['plane', 'rocket', 'heli'].includes(item.params.kind) ? 'park' : item.params.kind === 'boat' ? 'beach' : ['city', 'desert', 'city'][h % 3])
        : item.cat === 'sprites' ? ['space', 'castle', 'park'][h % 3] : ['park', 'city', 'beach', 'room', 'forest', 'snow'][h % 6];
  if (!scene) return { id: item.id, p: clone(item.params) };
  const list = by(scene), b = list[h % Math.min(4, list.length)];
  return { id: b.id, p: clone(b.params) };
}

// ---------------------------------------------------------------- acts: 5 fun moves per demo
export const ACT2D = 36;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const isFlyer = (it) => it.type === 'vehicle' && ['plane', 'rocket', 'heli'].includes(it.p.kind);
const sp = (it) => (it.type === 'animal' ? it.p.species : '');

/** Walking, swimming, flapping, slithering, hopping or rolling — whatever this thing does to get around. */
function gait(it, k, t) {
  const s = Math.sin(k * 0.9);
  if (it.type === 'figure') { bend(it, 'legUL', s * 25); bend(it, 'legUR', -s * 25); bend(it, 'legLL', Math.max(0, -s) * -25); bend(it, 'legLR', Math.max(0, s) * 25); bend(it, 'armUL', -s * 30); bend(it, 'armUR', -s * 30); return -Math.abs(s) * 4; }
  if (it.type === 'vehicle') { it.p.spin = (k * 40) % 360; it.p.tilt = Math.sin(k * 1.7) * 1.5; return 0; }
  if (it.type !== 'animal') return 0;
  const A = sp(it);
  if (A === 'fish') { bend(it, 'tail', s * 25); bend(it, 'fin', s * 15); return 0; }
  if (A === 'bird' || A === 'duck') { bend(it, 'wing', Math.sin(k * 1.3) * 45); bend(it, 'legA', 30); bend(it, 'legB', 30); return 0; }
  if (A === 'snake') { for (let i = 2; i <= 7; i++) bend(it, 's' + i, Math.sin(k * 0.6 + i) * 22); return 0; }
  if (A === 'frog') { const hop = (k / 12) % 1, u = Math.sin(hop * Math.PI); bend(it, 'legB2', u * 110); bend(it, 'legB1', -u * 40); return -u * 60; }
  bend(it, 'fa1', s * 22); bend(it, 'fb1', -s * 22); bend(it, 'ba1', -s * 22); bend(it, 'bb1', s * 22); bend(it, 'tail', Math.sin(k * 1.2) * 20); bend(it, 'neck', Math.sin(k * 0.5) * 8);
  return -Math.abs(s) * 3;
}
const SAY = { cat: 'Meow!', dog: 'Woof!', horse: 'Neigh!', cow: 'Moo!', pig: 'Oink!', rabbit: 'Hop hop!', mouse: 'Squeak!', lion: 'ROAR!', bear: 'Grr!', elephant: 'Toot!', bird: 'Tweet!', duck: 'Quack!', fish: 'Blub!', snake: 'Hisss!', frog: 'Ribbit!' };

/** Move one actor for act `name` at local time t. Returns { say, sound }. */
function move(it, name, t, k, c) {
  const { W, H, ground, bx, s0 } = c, A = sp(it), air = A === 'bird' || A === 'duck', fish = A === 'fish';
  const home = fish ? H * 0.55 : ground, sky = ground - H * 0.32;
  let say = null, sound = null;
  it.x = bx; it.y = home; it.flip = false; it.s = s0;
  switch (name) {
    case 'in': it.x = lerp(-0.18 * W, bx, ease(t)); it.y = (air ? lerp(sky, home, Math.max(0, (t - 0.6) / 0.4)) : home) + gait(it, k, t); if (k === 1) sound = 'pop'; break;
    case 'out': it.x = lerp(bx, 1.18 * W, ease(t)); it.y = (air ? lerp(home, sky, t) : home) + gait(it, k, t); if (t < 0.4) say = 'Bye!'; break;
    case 'wave': bend(it, 'armUR', -120 + Math.sin(k * 0.8) * 25); bend(it, 'armLR', -30 + Math.sin(k * 0.8) * 30); bend(it, 'head', Math.sin(k * 0.4) * 10); say = t < 0.5 ? 'Hello!' : 'Look at me!'; if (k === 2) sound = 'ding'; break;
    case 'jump': case 'bighop': { const n = name === 'bighop' ? 2 : 3, hop = (t * n) % 1, u = Math.sin(hop * Math.PI); it.y = home - u * H * (name === 'bighop' ? 0.32 : 0.2);
      bend(it, 'armUL', 120 * u); bend(it, 'armUR', -120 * u); bend(it, 'legLL', -40 * (1 - u)); bend(it, 'legLR', 40 * (1 - u)); bend(it, 'fa1', -30 * u); bend(it, 'ba1', 30 * u); bend(it, 'wing', 40 * u); bend(it, 'legB2', 100 * u);
      if (it.type === 'vehicle') it.p.tilt = -u * 10; if (k % Math.round(ACT2D / n) === 1) sound = 'boing'; if (u > 0.6) say = 'Boing!'; break; }
    case 'dance': it.x = bx + Math.sin(k * 0.35) * W * 0.06; it.y = home - Math.abs(Math.sin(k * 0.7)) * 10; it.flip = Math.sin(k * 0.35) < 0;
      bend(it, 'armUL', 100 + Math.sin(k * 0.7) * 40); bend(it, 'armUR', -100 - Math.sin(k * 0.7 + 1) * 40); bend(it, 'legUL', Math.sin(k * 0.7) * 25); bend(it, 'legUR', Math.sin(k * 0.7) * 25); bend(it, 'torso', Math.sin(k * 0.7) * 12);
      bend(it, 'tail', Math.sin(k) * 35); bend(it, 'neck', Math.sin(k * 0.7) * 20); bend(it, 'wing', Math.sin(k * 1.2) * 40); gait(it, k, t);
      if (it.type === 'vehicle') it.p.tilt = Math.sin(k * 0.7) * 10; if (it.type === 'prop' || it.type === 'effect') it.r = Math.sin(k * 0.6) * 18; if (k % 9 === 0) sound = 'drum'; break;
    case 'flip': case 'cartwheel': { const u = Math.sin(t * Math.PI); it.r = 360 * ease(t); it.y = home - u * H * 0.22; if (name === 'cartwheel') it.x = bx + lerp(-0.12, 0.12, t) * W; bend(it, 'armUL', 150 * u); bend(it, 'armUR', -150 * u);
      if (k === 3) sound = 'whoosh'; if (t > 0.8) say = 'Ta-da!'; break; }
    case 'trick': bend(it, 'neck', Math.sin(k * 0.6) * 25); bend(it, 'tail', Math.sin(k * 1.5) * 40); bend(it, 'fa1', -60); bend(it, 'fa2', -50); it.y = home - Math.abs(Math.sin(k * 0.5)) * 8; say = SAY[A] || 'Hi!'; if (k === 4) sound = air ? 'tweet' : A === 'lion' ? 'roar' : 'pop'; gait(it, k, t); break;
    case 'loop': { const ang = t * Math.PI * 2, R = H * 0.16, cy = fish ? home : sky; it.x = bx + Math.cos(ang - Math.PI / 2) * R * 1.6; it.y = cy + Math.sin(ang - Math.PI / 2) * R + (fish ? 0 : R); it.flip = Math.cos(ang) < 0; gait(it, k, t); if (k === 2) sound = 'whoosh'; if (t > 0.7) say = 'Wheee!'; break; }
    case 'leap': { const u = Math.sin(t * Math.PI); it.x = bx + lerp(-0.1, 0.1, t) * W; it.y = home - u * H * 0.35; it.r = lerp(-40, 40, t); gait(it, k, t); if (k === 2) sound = 'splash'; break; }
    case 'perch': it.y = lerp(sky, home, ease(t)); gait(it, k, t); if (t > 0.6) { bend(it, 'wing', -10); say = SAY[A] || 'Hi!'; } if (k === 30) sound = 'tweet'; break;
    case 'coil': it.r = 360 * ease(t); it.s = s0 * (1 + Math.sin(t * Math.PI) * 0.15); gait(it, k, t); say = 'Hisss!'; break;
    case 'croak': it.s = s0 * (1 + Math.abs(Math.sin(k * 0.5)) * 0.2); say = 'Ribbit!'; if (k % 12 === 2) sound = 'giggle'; break;
    case 'honk': it.y = home - Math.abs(Math.sin(k * 0.8)) * 14; it.p.tilt = Math.sin(k * 0.8) * 6; it.p.lights = k % 8 < 4; if (k % 12 === 1) sound = 'honk'; say = 'Beep beep!'; break;
    case 'wheelie': it.p.tilt = -18 + Math.sin(k * 0.5) * 8; it.x = bx + Math.sin(t * Math.PI * 2) * W * 0.1; it.p.spin = (k * 45) % 360; if (k === 2) sound = 'whoosh'; break;
    case 'wait': it.p.smoke = k % 6 < 3; it.y = home - Math.abs(Math.sin(k * 1.3)) * 3; say = ['3…', '2…', '1…'][Math.min(2, Math.floor(t * 3))]; if (k % 12 === 0) sound = 'ding'; break;
    case 'takeoff': it.p.spin = (k * 50) % 360; it.p.smoke = true; it.x = it.p.kind === 'rocket' ? bx : lerp(bx, bx + W * 0.2, t); it.y = home - Math.pow(t, 1.6) * H * 0.42; it.p.tilt = it.p.kind === 'plane' ? -12 : 4; if (k === 1) sound = 'whoosh'; if (t > 0.4) say = 'Lift off!'; break;
    case 'flyloop': { const ang = t * Math.PI * 2, R = H * 0.15; it.p.spin = (k * 50) % 360; it.x = bx + W * 0.2 * Math.cos(ang); it.y = home - H * 0.42 + Math.sin(ang) * R; it.r = it.p.kind === 'rocket' ? 0 : Math.sin(ang) * 25; if (k === 18) sound = 'whoosh'; break; }
    case 'flyland': it.p.spin = (k * 50 * (1 - t)) % 360; it.x = lerp(bx + W * 0.2, bx, ease(t)); it.y = lerp(home - H * 0.42, home, ease(t)); it.p.smoke = false; if (t > 0.8) say = 'Landed!'; break;
    case 'celebrate': it.y = home - Math.abs(Math.sin(k * 0.45)) * H * 0.08; it.r = Math.sin(k * 0.6) * 10; bend(it, 'armUL', 150); bend(it, 'armUR', -150); bend(it, 'tail', Math.sin(k) * 40); if (it.type === 'vehicle') it.p.spin = (k * 30) % 360; if (k === 2) sound = 'yay'; say = 'Yay!'; break;
    case 'bow': { const u = Math.sin(t * Math.PI); bend(it, 'torso', u * 70); bend(it, 'head', u * 20); if (it.type !== 'figure') it.r = u * 15; if (k === 14) sound = 'yay'; break; }
    case 'popIn': it.s = s0 * (t < 0.7 ? ease(t / 0.7) * 1.2 : lerp(1.2, 1, (t - 0.7) / 0.3)); if (k === 1) sound = 'pop'; break;
    case 'shrinkOut': it.s = s0 * (1 - ease(t)) + 0.001; it.r = t * 180; if (k === 4) sound = 'zap'; break;
    case 'pop': it.s = s0 * (t < 0.8 ? 1 + t * 0.4 : 0.001); if (k === 29) sound = 'pop'; if (t > 0.82) say = 'POP!'; break;
    case 'sway': it.p.sway = Math.sin(k * 0.45) * 26; if (it.type !== 'prop') it.r = Math.sin(k * 0.45) * 12; if (it.type === 'prop' && it.p.face) say = 'Wiggle!'; break;
    case 'float': it.y = home - Math.sin(t * Math.PI) * H * 0.3; it.p.sway = Math.sin(k * 0.3) * 15; if (k === 3) sound = 'whoosh'; break;
    case 'bounce': { const hop = (t * 4) % 1; it.x = bx + lerp(-0.15, 0.15, t) * W; it.y = home - Math.abs(Math.sin(hop * Math.PI)) * H * 0.25; it.r = t * 720; if (k % 9 === 1) sound = 'boing'; break; }
    case 'spin': it.r = 360 * ease(t); it.s = s0 * (1 + Math.sin(t * Math.PI) * 0.25); if (it.type === 'effect') it.p.spin = (k * 20) % 360; if (k === 2) sound = 'whoosh'; break;
    case 'pulse': it.s = s0 * (1 + Math.sin(k * 0.6) * 0.3); if (it.type === 'effect') it.p.fade = Math.abs(Math.sin(k * 0.3)) * 0.3; if (k % 12 === 0) sound = 'ding'; break;
    case 'zoom': it.x = bx + Math.sin(t * Math.PI * 2) * W * 0.3; it.y = home - Math.sin(t * Math.PI * 4) * H * 0.06; if (k === 2) sound = 'whoosh'; break;
    case 'fadeOut': it.a = 1 - ease(t); it.s = s0 * (1 + t * 0.5); break;
  }
  return { say, sound };
}

function seqFor(item) {
  const h = hash(item.id);
  if (item.type === 'figure') return [['in', 'wave', 'jump', 'dance', 'out'], ['in', 'dance', 'cartwheel', 'jump', 'bow'], ['in', 'jump', 'wave', 'flip', 'out'], ['in', 'cartwheel', 'dance', 'wave', 'bow']][h % 4];
  if (item.type === 'animal') {
    const A = item.params.species;
    if (A === 'fish') return ['in', 'loop', 'leap', 'dance', 'out'];
    if (A === 'bird' || A === 'duck') return ['in', 'loop', 'perch', 'jump', 'out'];
    if (A === 'snake') return ['in', 'coil', 'dance', 'jump', 'out'];
    if (A === 'frog') return ['in', 'croak', 'bighop', 'flip', 'out'];
    return ['in', 'trick', 'jump', 'flip', 'out'];
  }
  if (item.type === 'vehicle') return ['plane', 'rocket', 'heli'].includes(item.params.kind) ? ['wait', 'takeoff', 'flyloop', 'flyland', 'celebrate'] : ['in', 'honk', 'wheelie', 'flip', 'out'];
  if (item.type === 'prop') return item.params.kind === 'balloon' ? ['popIn', 'sway', 'float', 'dance', 'pop'] : item.params.kind === 'ball' ? ['popIn', 'bounce', 'spin', 'bounce', 'shrinkOut'] : ['popIn', 'sway', 'jump', 'spin', 'shrinkOut'];
  if (item.type === 'effect') return ['popIn', 'spin', 'pulse', 'zoom', 'fadeOut'];
  return ['in', 'jump', 'dance', 'wave', 'out'];
}
const ACT_TITLES = { in: 'Here I come!', wave: 'Say hello', jump: 'Jump!', bighop: 'Big jump!', dance: 'Dance time', flip: 'Flip!', cartwheel: 'Cartwheel!', trick: 'A trick', loop: 'Loop-the-loop',
  leap: 'Big leap', perch: 'Landing', coil: 'Curl up', croak: 'Sing!', honk: 'Beep beep', wheelie: 'Wheelie!', wait: 'Countdown', takeoff: 'Lift off', flyloop: 'Sky loop', flyland: 'Coming down',
  celebrate: 'Hooray!', bow: 'Take a bow', popIn: 'Pop!', sway: 'Wiggle', float: 'Float away', bounce: 'Bouncy', spin: 'Spin!', pulse: 'Glow', zoom: 'Zoom', out: 'Bye bye', shrinkOut: 'Poof!', fadeOut: 'Fade away', pop: 'POP!' };

/** The demo movie for one library item: five acts, 180 frames. Returns a full 2D movie state. */
export function itemDemo(item, aspect = 'wide') {
  const L = library2d(), W = aspect === 'tall' ? 720 : 1280, H = aspect === 'tall' ? 1280 : 720;
  const bg = bgFor(item, L), ground = H * (1 - bg.p.horizon) + 30, K = H / 600;
  let actor = item, seq = seqFor(item), pan = false;
  if (item.cat === 'backgrounds') { actor = L.find((x) => x.id === '2d-fig-kid-1'); seq = ['in', 'jump', 'dance', 'wave', 'out']; pan = true; }
  const s0 = K * (actor.type === 'effect' ? 1.6 : actor.type === 'vehicle' ? Math.min(1.3, W / 330) / K : actor.type === 'animal' && !['fish', 'bird', 'duck'].includes(actor.params.species) ? 1.6 : 1.5);
  const base = inst(actor, W / 2, ground, s0);
  if (actor.type === 'effect') base.y = H * 0.45;
  const frames = [], N = seq.length * ACT2D;
  seq.forEach((name, ai) => {
    for (let k = 0; k < ACT2D; k++) {
      const t = k / (ACT2D - 1), fk = ai * ACT2D + k, it = clone(base); it.pose = {};
      const { say, sound } = move(it, name, t, k, { W, H, ground: actor.type === 'effect' ? H * 0.5 : ground, bx: W / 2, s0 });
      const fbg = clone(bg);
      if (pan) fbg.p.scroll = -fk / N * 1600;
      const texts = [];
      if (k < 9) texts.push({ id: 'cap' + ai, style: 'caption', text: (ai === 0 ? item.name + ' · ' : '') + (ai + 1) + '. ' + (ACT_TITLES[name] || ''), color: '#222222', top: true });
      if (fk >= N - 12) texts.push({ id: 'end', style: 'caption', text: 'The End', color: '#222222' });
      if (say && t > 0.25) texts.push({ id: 'say', style: say.length < 8 && /!/.test(say) ? 'shout' : 'talk', text: say, color: '#222222', uid: it.uid });
      const f = { id: uid(), items: [it], bg: fbg, texts };
      if (sound) f.sound = sound;
      frames.push(f);
    }
  });
  const first = frames[0];
  return { aspect, W, H, bg: clone(first.bg), items: clone(first.items), texts: clone(first.texts), frames, speed: 'normal',
    music: ['happy', 'calm', 'adventure'][hash(item.id) % 3], name: item.name + ' demo' };
}

// ---------------------------------------------------------------- stories with several characters
const find = (id) => library2d().find((x) => x.id === '2d-' + id);
const STORIES = [
  { name: 'Race day', emoji: '🏁', bg: 'bg-city-1', cast: [['veh-car-1', 'drive', 0], ['veh-car-4', 'drive', 0.12], ['fig-runner-1', 'walk', -0.1]], line: 'Go, go, go!' },
  { name: 'Dog meets cat', emoji: '🐶', bg: 'bg-park-1', cast: [['ani-dog-1', 'animal', 0], ['ani-cat-1', 'animal', 0.35]], line: 'Woof!' },
  { name: 'Rocket launch', emoji: '🚀', bg: 'bg-park-4', cast: [['veh-rocket-1', 'fly', 0], ['fig-astronaut-1', 'wave', 0]], line: '3… 2… 1…' },
  { name: 'Dance party', emoji: '💃', bg: 'bg-room-1', cast: [['fig-dancer-1', 'dance', 0], ['fig-singer-2', 'dance', 0.3], ['fig-kid-3', 'dance', -0.3], ['eff-notes-1', 'spin', 0]], line: '♪ Party! ♪' },
  { name: 'Under the sea', emoji: '🐠', bg: 'bg-underwater-1', cast: [['ani-fish-1', 'animal', 0], ['ani-fish-4', 'animal', 0.2], ['ani-fish-7', 'animal', -0.2]], line: 'Blub blub!' },
  { name: 'Farm morning', emoji: '🐮', bg: 'bg-park-2', cast: [['ani-cow-1', 'animal', 0], ['ani-pig-1', 'animal', 0.25], ['fig-farmer-1', 'wave', 0], ['prop-sun-1', 'spin', 0]], line: 'Good morning, farm!' },
  { name: 'Space walk', emoji: '👽', bg: 'bg-space-1', cast: [['fig-astronaut-2', 'jump', 0], ['spr-alien-1', 'wave', 0], ['eff-sparkle-1', 'spin', 0]], line: 'Hello, alien!' },
  { name: 'Soccer match', emoji: '⚽', bg: 'bg-park-9', cast: [['fig-soccer-1', 'walk', 0], ['prop-ball-1', 'bounce', 0.1]], line: 'GOAL!' },
  { name: 'Haunted castle', emoji: '👻', bg: 'bg-castle-4', cast: [['spr-ghost-1', 'dance', 0], ['fig-knight-1', 'jump', 0], ['eff-question-1', 'spin', 0]], line: 'Boo!' },
  { name: 'Bedtime', emoji: '💤', bg: 'bg-room-4', cast: [['fig-baby-1', 'wave', 0], ['eff-zzz-1', 'spin', 0], ['prop-star-1', 'spin', 0]], line: 'Good night!' },
];
export const STORY_LIST = STORIES.map((s, i) => ({ i, name: s.name, emoji: s.emoji }));

const STORY_ACTS = ['in', 'main', 'dance', 'jump', 'bow'];
const MAIN = { walk: 'wave', wave: 'wave', jump: 'bighop', dance: 'dance', animal: 'trick', drive: 'honk', fly: 'takeoff', bounce: 'bounce', spin: 'spin' };
export function storyDemo(i, aspect = 'wide') {
  const S = STORIES[i], W = aspect === 'tall' ? 720 : 1280, H = aspect === 'tall' ? 1280 : 720;
  const bgItem = find(S.bg) || library2d().find((x) => x.cat === 'backgrounds');
  const bg = { id: bgItem.id, p: clone(bgItem.params) }, ground = H * (1 - bg.p.horizon) + 30, K = Math.min(H / 600, W / 700);
  const cast = S.cast.map(([id, kind], j) => { const item = find(id); return item && { item, kind, j }; }).filter(Boolean);
  const n = cast.length, frames = [], ACT = 48;
  const bases = cast.map(({ item, kind, j }) => {
    const s0 = K * (item.type === 'effect' ? 1.2 : 1.3);
    return { it: inst(item, 0, ground, s0), kind, s0, bx: W * (n === 1 ? 0.5 : 0.18 + 0.64 * j / (n - 1)) };
  });
  STORY_ACTS.forEach((A, ai) => {
    for (let k = 0; k < ACT; k++) {
      const t = k / (ACT - 1), fk = ai * ACT + k;
      let sound = null; const says = [];
      const items = bases.map(({ it, kind, s0, bx }, j) => {
        const c = clone(it); c.pose = {};
        let name = A === 'main' ? (MAIN[kind] || 'dance') : A;
        if (c.type === 'vehicle' && isFlyer(c)) name = { in: 'wait', main: 'takeoff', dance: 'flyloop', jump: 'flyland', bow: 'celebrate' }[A];
        if (c.type === 'effect') name = { in: 'popIn', main: 'spin', dance: 'pulse', jump: 'spin', bow: 'pulse' }[A];
        if (c.type === 'prop' && name === 'in') name = 'popIn';
        const r = move(c, name, Math.min(1, Math.max(0, t * 1.15 - j * 0.04)), k + j * 3, { W, H, ground: c.type === 'effect' ? H * 0.32 : ground, bx, s0 });
        if (r.sound && !sound) sound = r.sound;
        if (r.say && j === 0 && t > 0.3) says.push({ id: 'say', style: 'talk', text: A === 'main' ? S.line : r.say, color: '#222222', uid: c.uid });
        return c;
      });
      const texts = [...says];
      if (k < 10) texts.push({ id: 'cap' + ai, style: 'caption', text: ai === 0 ? S.emoji + ' ' + S.name : ['', 'Part 2', 'Dance break!', 'Jump for joy', 'Take a bow'][ai], color: '#222222', top: true });
      if (fk >= STORY_ACTS.length * ACT - 14) texts.push({ id: 'end', style: 'caption', text: 'The End', color: '#222222' });
      frames.push({ id: uid(), items, bg: clone(bg), texts, sound: sound || undefined });
    }
  });
  return { aspect, W, H, bg: clone(bg), items: clone(frames[0].items), texts: clone(frames[0].texts), frames, speed: 'normal', music: 'happy', name: S.name };
}
