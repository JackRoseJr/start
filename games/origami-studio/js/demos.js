// 100 ready-made movies: 20 little stories, each with 5 different casts.
// They are built from code, so they take almost no space.
import { stockCreation } from './models.js';
import { worldFrom } from './world.js';
import { emptyDoc, clone } from './state.js';
import { between } from './animate.js';

const { PI, sin, cos, abs, floor, min, max } = Math;
const round = (v) => Math.round(v * 1000) / 1000;
const smooth = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
export const DEMO_FRAMES = 120; // five times the old 24
const lerp = (a, b, t) => a + (b - a) * t;

const POOLS = {
  walker: ['dog', 'brick_person_3', 'dino', 'brick_robot_10', 'cat'],
  pal: ['cat', 'brick_dog_6', 'brick_monster_11', 'girl', 'brick_horse_9'],
  talker: ['kid', 'brick_person_8', 'robot', 'brick_monster_3', 'princess'],
  car: ['car', 'brick_car_2', 'brick_truck_7', 'brick_bus_10', 'brick_tractor_5'],
  racer: ['truck', 'brick_car_8', 'brick_car_15', 'bus', 'brick_train_6'],
  flyer: ['plane', 'brick_helicopter_3', 'butterfly', 'brick_plane_10', 'brick_bird_14'],
  rocket: ['rocket', 'brick_rocket_2', 'brick_rocket_7', 'brick_rocket_12', 'brick_rocket_19'],
  swimmer: ['fish', 'brick_fish_3', 'whale', 'brick_boat_10', 'shark'],
  scary: ['ghost', 'brick_monster_8', 'dragon', 'brick_dragon_14', 'cyclops'],
  thing: ['present', 'brick_cake_7', 'chest', 'brick_flower_9', 'apple'],
  build: ['brick_house_7', 'brick_castle_11', 'brick_robot_18', 'brick_dragon_6', 'brick_tree_9'],
  hider: ['house', 'brick_house_14', 'tree', 'brick_castle_3', 'tent'],
};

// move helpers; q is one character's pose, t runs 0..1
const swing = (q, part, x = 0, y = 0, z = 0) => { q.parts['0/' + part] = [x, y, z]; };
const walk = (q, t, steps = 6) => {
  const a = sin(t * PI * steps) * 0.6;
  for (const [part, k] of [['left_leg', 1], ['right_leg', -1], ['left_arm', -1], ['right_arm', 1], ['front_left_leg', 1], ['back_right_leg', 1], ['front_right_leg', -1], ['back_left_leg', -1]]) swing(q, part, a * k);
  q.p[1] = abs(sin(t * PI * steps)) * 0.12;
};
const wave = (q, t) => { swing(q, 'right_arm', 0, 0, 2.2 + sin(t * PI * 8) * 0.5); swing(q, 'head', 0, 0, sin(t * PI * 4) * 0.2); };
const flap = (q, t) => { const a = sin(t * PI * 12) * 0.6; swing(q, 'left_wing', 0, 0, a); swing(q, 'right_wing', 0, 0, -a); swing(q, 'propeller', 0, t * PI * 30); swing(q, 'tail', 0, a * 0.4); };
const roll = (q, t) => { for (let i = 0; i < 6; i++) swing(q, 'wheel_' + i, t * PI * 10); };
const say = (q, words, kind = 'talk') => { q.say = { t: words, k: kind }; };
const during = (t, a, b) => t >= a && t < b;

// [icon, title, music, [roles], play(actors, t), options]
const STORIES = [
  ['🚶', 'A Walk', 'happy', ['walker'], ([a], t) => { a.p[0] = lerp(-2.6, 2.6, t); a.r[1] = PI / 2; walk(a, t); if (t > 0.8) { a.r[1] = 0; say(a, 'I made it!'); } }],
  ['👋', 'Hello Friend', 'happy', ['talker', 'pal'], ([a, b], t) => {
    a.p[0] = -1.4; a.r[1] = 0.6; b.p[0] = 1.4; b.r[1] = -0.6;
    if (during(t, 0.05, 0.45)) { wave(a, t); say(a, 'Hi there! 👋'); }
    if (during(t, 0.45, 0.8)) { wave(b, t); b.p[1] = abs(sin(t * PI * 10)) * 0.2; say(b, 'Hello!'); }
    if (t >= 0.8) { say(a, 'Let’s play!', 'shout'); a.p[1] = b.p[1] = abs(sin(t * PI * 10)) * 0.4; }
  }],
  ['🦘', 'Big Jump', 'march', ['walker', 'thing'], ([a, b], t) => {
    b.s = 0.9; const k = min(1, max(0, (t - 0.3) / 0.45));
    a.p[0] = lerp(-2.4, 2.2, t); a.r[1] = PI / 2; walk(a, t);
    if (k > 0 && k < 1) { a.p[1] = sin(k * PI) * 2.2; say(a, 'Wheee!', 'shout'); }
  }, { sound: [8, 'boing'] }],
  ['🏃', 'Chase', 'march', ['walker', 'scary'], ([a, b], t) => {
    const r = t * PI * 2;
    for (const [q, off] of [[a, 0.9], [b, 0]]) { q.p[0] = cos(r + off) * 2.2; q.p[2] = -sin(r + off) * 2.2; q.r[1] = r + off + PI; walk(q, t, 10); }
    if (t < 0.4) say(a, 'Catch me!'); else if (during(t, 0.5, 0.9)) say(b, 'Wait up!');
  }],
  ['💃', 'Dance Party', 'happy', ['talker', 'walker', 'pal'], (cast, t) => {
    cast.forEach((q, i) => {
      q.p[0] = (i - 1) * 1.8; const b = sin(t * PI * 8 + i * 2);
      q.r[1] = b * 0.7; q.p[1] = abs(b) * 0.35; swing(q, 'left_arm', 0, 0, -1.5 - b); swing(q, 'right_arm', 0, 0, 1.5 - b); swing(q, 'head', 0, 0, b * 0.3);
    });
    if (t > 0.5) say(cast[0], 'Dance! 🎵', 'shout');
  }, { weather: 'confetti' }],
  ['🚗', 'Road Trip', 'happy', ['car'], ([a], t) => { a.p[0] = lerp(-3, 3, t); a.r[1] = PI / 2; a.p[1] = abs(sin(t * 40)) * 0.05; roll(a, t); if (during(t, 0.35, 0.7)) say(a, 'Beep beep!'); }, { sound: [9, 'pop'] }],
  ['🏁', 'The Race', 'march', ['car', 'racer'], ([a, b], t) => {
    a.p = [lerp(-3, 2.8, t * t), 0, 1.2]; b.p = [lerp(-3, 2.2, t ** 0.7), 0, -1.4];
    a.r[1] = b.r[1] = PI / 2; roll(a, t); roll(b, t);
    if (t < 0.2) say(a, 'Ready, set, GO!', 'shout'); if (t > 0.85) say(a, 'I win! 🏆');
  }],
  ['✈️', 'Sky Ride', 'sleepy', ['flyer', 'talker'], ([a, b], t) => {
    a.p = [lerp(-3, 3, t), 2.4 + sin(t * PI * 3) * 0.6, -1]; a.r[1] = PI / 2; flap(a, t);
    b.p[0] = 0; b.r[1] = lerp(-0.8, 0.8, t); wave(b, t); if (during(t, 0.3, 0.75)) say(b, 'Look up there!');
  }, { sound: [4, 'whoosh'] }],
  ['🚀', 'Blast Off', 'march', ['rocket', 'talker'], ([a, b], t) => {
    a.p[0] = 0.9; b.p[0] = -1.6; b.r[1] = 0.8;
    if (t < 0.5) { a.p[0] += sin(t * 90) * 0.05; say(b, String(max(1, 3 - floor(t * 6))) + '…', 'shout'); } else { a.p[1] = ((t - 0.5) * 2) ** 2 * 6; wave(b, t); say(b, 'Bye bye! 👋'); }
    swing(a, 'flame', 0, t * 20);
  }, { sound: [12, 'whoosh'] }],
  ['🌀', 'Spin Around', 'happy', ['walker'], ([a], t) => { a.r[1] = t * PI * 4; a.p[1] = sin(t * PI) * 0.8; if (t > 0.8) say(a, 'So dizzy! 😵', 'think'); }],
  ['🍄', 'Growing Up', 'sleepy', ['talker', 'thing'], ([a, b], t) => {
    a.p[0] = -1; b.p[0] = 1.4; a.s = lerp(0.5, 2, t); if (t < 0.3) say(a, 'I’m tiny'); if (t > 0.7) say(a, 'Now I’m BIG!', 'shout');
  }, { sound: [6, 'tada'] }],
  ['🙈', 'Hide and Seek', 'sleepy', ['hider', 'pal', 'talker'], ([h, a, b], t) => {
    h.p = [0.8, 0, -0.5]; b.p = [-1.8, 0, 0.8]; b.r[1] = 1;
    a.p = [lerp(-0.6, 0.8, min(1, t * 2.5)), 0, -1.9]; a.s = 0.8;
    if (during(t, 0.35, 0.65)) say(b, 'Where are you?');
    if (t > 0.65) { a.p = [lerp(0.8, 2.4, (t - 0.65) / 0.35), 0, 0.9]; say(a, 'Boo!', 'shout'); b.p[1] = abs(sin(t * 30)) * 0.5; }
  }, { sound: [16, 'boing'] }],
  ['🎂', 'Party Time', 'happy', ['thing', 'talker', 'pal'], ([c, a, b], t) => {
    c.p = [0, 0, 0.4]; a.p = [-1.8, 0, -0.4]; a.r[1] = 0.7; b.p = [1.8, 0, -0.4]; b.r[1] = -0.7;
    c.s = 1 + sin(t * PI * 6) * 0.08; wave(a, t);
    if (t < 0.5) say(a, 'Surprise! 🎉', 'shout'); else { say(b, 'For me?'); b.p[1] = abs(sin(t * 25)) * 0.35; }
  }, { weather: 'confetti', sound: [1, 'tada'] }],
  ['🥁', 'The Parade', 'march', ['walker', 'talker', 'pal'], (cast, t) => {
    cast.forEach((q, i) => { q.p[0] = lerp(-3, 1, t) + i * 1.5 - 0.8; q.r[1] = PI / 2; walk(q, t + i * 0.1, 10); });
    if (t > 0.4) say(cast[1], 'Left, right!');
  }, { sound: [0, 'drum'] }],
  ['👻', 'Spooky Surprise', 'spooky', ['talker', 'scary'], ([a, b], t) => {
    a.p[0] = -1.2; b.p = [lerp(3.2, 0.9, min(1, t * 1.6)), 0.3 + sin(t * 12) * 0.2, 0]; b.r[1] = -0.8;
    a.r[1] = t < 0.55 ? -0.5 : 0.9;
    if (t < 0.5) say(a, 'What’s that noise?', 'think'); else if (t < 0.8) { say(b, 'RAAAR!', 'shout'); a.p[1] = abs(sin(t * 25)) * 0.7; } else say(b, 'Just kidding 😄');
  }, { sound: [13, 'roar'], time: 'night' }],
  ['😴', 'Bedtime', 'sleepy', ['walker', 'talker'], ([a, b], t) => {
    a.p[0] = -1; b.p[0] = 1.3; b.r[1] = -0.5; swing(a, 'head', min(0.6, t), 0, 0);
    if (t < 0.5) say(b, 'Time to sleep'); else say(a, 'Zzz… 💤', 'think');
    if (t > 0.5) a.r[2] = min(1.45, (t - 0.5) * 5);
  }, { time: 'night', weather: 'stars' }],
  ['🧱', 'Build It', 'happy', ['build'], ([a], t, doc, frame) => {
    // bricks drop into place one at a time
    const names = frame.parts[0];
    const shown = t * names.length * 1.25;
    names.forEach((name, i) => {
      const drop = max(0, min(1, shown - i));
      a.tweak['0/' + name] = { p: [0, (1 - drop) * 1.5, 0], r: [0, 0, 0], s: 1, c: null, hide: shown <= i };
    });
    a.s = 1.4; a.r[1] = t * 1.2; if (t > 0.85) say(a, 'All done! ⭐', 'shout');
  }, { sound: [0, 'pop'] }],
  ['🐠', 'Swim By', 'sleepy', ['swimmer', 'swimmer'], ([a, b], t) => {
    a.p = [lerp(-3, 3, t), 1.4 + sin(t * 10) * 0.3, 0]; a.r[1] = PI / 2; b.p = [lerp(3, -3, t), 0.4 + cos(t * 10) * 0.2, -1.5]; b.r[1] = -PI / 2; b.s = 0.8;
    flap(a, t); flap(b, t); if (during(t, 0.3, 0.7)) say(a, 'Blub blub', 'think');
  }, { weather: 'bubbles' }],
  ['🎁', 'The Present', 'happy', ['talker', 'thing'], ([a, b], t) => {
    a.p[0] = lerp(-2.6, -0.8, min(1, t * 2)); a.r[1] = PI / 2; if (t < 0.5) walk(a, t); else a.r[1] = 0.6;
    b.p[0] = 1; b.p[1] = t > 0.6 ? sin((t - 0.6) * PI * 2.5) * 1.5 : 0; b.r[1] = t > 0.6 ? t * 15 : 0;
    if (during(t, 0.5, 0.65)) say(a, 'A present!'); if (t > 0.75) say(a, 'Wow! 🤩', 'shout');
  }, { sound: [14, 'tada'] }],
  ['🎥', 'Look Around', 'sleepy', ['talker', 'walker', 'hider'], ([a, b, h], t) => {
    a.p = [-1, 0, 0.5]; b.p = [1.2, 0, 0.8]; h.p = [0, 0, -2.4]; wave(a, t); swing(b, 'tail', 0, sin(t * 20) * 0.6);
    if (t > 0.6) say(a, 'This is my home');
  }, { orbit: 1.4 }],
];

export const DEMO_COUNT = STORIES.length * 5;

export function demoInfo(n) {
  const [icon, title] = STORIES[n % STORIES.length];
  return { icon, title: `${title} ${floor(n / STORIES.length) + 1}` };
}

export function buildDemo(app, n) {
  const [, title, song, roles, play, opt = {}] = STORIES[n % STORIES.length];
  const set = floor(n / STORIES.length);
  const recipe = app.maps[(n * 7) % app.maps.length]; // visits every world
  const world = worldFrom(recipe);
  if (opt.weather) world.weather = opt.weather;
  if (opt.time) world.time = opt.time;
  const doc = emptyDoc(world);
  doc.demo = n;
  doc.music = song;
  const used = {};
  const ids = roles.map((role, i) => {
    // a second actor from the same pool must be somebody else
    const k = (set + (used[role] = (used[role] ?? -1) + 1) * 2) % 5;
    const id = POOLS[role][k];
    const name = app.library.nameOf(id);
    doc.actors.push({ id: `d${n}_${i}`, def: stockCreation({ id, name }), pose: { p: [0, 0, 0], r: [0, 0, 0], s: 1, parts: {}, fold: 1 } });
    return id;
  });
  const frame = { parts: ids.map((id) => app.library.templates.get(id).parts.map((p) => p.name)) };
  const blank = () => ids.map(() => ({ p: [0, 0, 0], r: [0, 0, 0], s: 1, parts: {}, fold: 1, tweak: {} }));
  const story = (t) => { const poses = blank(); play(poses, t, doc, frame); return poses; };
  const first = story(0), last = story(1);
  const entrance = (set + n) % ENTRANCES.length;
  const encore = [(n * 3 + set) % ENCORES.length, (n * 3 + set + 3) % ENCORES.length];
  // where everyone stands for the dancing and the bows
  const stage = last.map((q, i) => {
    const k = clone(q);
    k.p = [(i - (ids.length - 1) / 2) * 1.9, 0, 0];
    k.r = [0, 0, 0];
    k.s = min(1.3, max(0.6, q.s));
    k.parts = {};
    delete k.say;
    for (const t of Object.values(k.tweak)) { t.hide = false; t.p = [0, 0, 0]; }
    return k;
  });
  const glide = (from, to, u) => from.map((q, i) => ({ ...between(q, to[i], u), ...(to[i].say && { say: to[i].say }) }));

  for (let f = 0; f < DEMO_FRAMES; f++) {
    let poses, cam, text = null, hit = null;
    const camera = (theta, phi, dist, y = 1.4) => ({ t: [0, y, 0], theta: round(theta), phi: round(phi), dist: round(dist) });
    if (f < 24) { // act 1: everybody arrives
      const t = f / 23;
      poses = first.map((q, i) => ENTRANCES[entrance](clone(q), min(1, max(0, t * 1.35 - i * 0.12)), i));
      cam = camera(0, 1.28, 13 - 2.5 * smooth(t));
      if (f < 14) text = { t: title, at: 'top' };
      if (f === 1) hit = 'whoosh';
    } else if (f < 72) { // act 2: the story
      const t = (f - 24) / 47;
      poses = story(t);
      cam = camera((t - 0.5) * (opt.orbit || 0.25), 1.28, 10.5);
      const at = opt.sound?.[0];
      if (at !== undefined && f === 24 + round(at / 23 * 47)) hit = opt.sound[1];
    } else if (f < 96) { // act 3: two silly encores
      const half = f < 84 ? 0 : 1, t = ((f - 72) % 12) / 11;
      const move = ENCORES[encore[half]];
      poses = stage.map((q, i) => move[1](clone(q), t, i, ids.length));
      if (t > 0.15 && half === 0) say(poses[0], move[0], 'shout');
      if (f < 76) poses = glide(last, poses, (f - 71) / 5);
      cam = camera(sin((f - 72) / 23 * PI * 2) * 0.45, 1.2, 9.5);
      if (f === 72) hit = 'boing';
      if (f === 84) hit = 'chirp';
    } else { // act 4: bows, a wave, the end
      const t = (f - 96) / 23;
      poses = stage.map((q, i) => {
        const u = t * 2.2 - i * 0.25;
        if (u > 0 && u < 1) q = (q.r = [sin(u * PI) * 0.55, 0, 0], q);
        else if (t > 0.55) { wave(q, t); q.p[1] = abs(sin(t * 20 + i)) * 0.2; }
        return q;
      });
      if (t > 0.55) say(poses[0], 'Bye! 👋');
      cam = camera((t - 0.5) * 0.3, 1.25, 9.5 + t * 2.5);
      if (f >= 106) text = { t: 'The End', at: 'top' };
      if (f === 96) hit = 'tada';
    }
    const out = {};
    poses.forEach((q, i) => {
      q.p = q.p.map(round); q.r = q.r.map(round); q.s = round(q.s);
      if (q.tweak && !Object.keys(q.tweak).length) delete q.tweak;
      out[doc.actors[i].id] = q;
    });
    doc.frames.push({ id: `d${n}f${f}`, poses: out, sound: hit, text, cam });
  }
  doc.cur = 0;
  doc.actors.forEach((a) => { a.pose = JSON.parse(JSON.stringify(doc.frames[0].poses[a.id])); });
  doc.text = doc.frames[0].text;
  doc.cam = doc.frames[0].cam;
  return doc;
}

// How the cast can arrive: (target pose, 0..1, index) -> pose
const ENTRANCES = [
  (q, t, i) => { q.p[0] += (1 - smooth(t)) * (i % 2 ? 7 : -7); if (t < 1) walk(q, t, 12); return q; }, // walk in
  (q, t) => { q.p[1] += (1 - min(1, t * t * 1.6)) * 7 + (t > 0.8 && t < 1 ? sin((t - 0.8) * 5 * PI) * 0.6 : 0); return q; }, // drop from the sky
  (q, t) => { q.r[1] += (1 - smooth(t)) * PI * 6; q.s *= 0.05 + 0.95 * smooth(t); return q; }, // spin and grow
  (q, t, i) => { q.p[2] -= (1 - smooth(t)) * 9; q.p[1] += abs(sin(t * PI * 4)) * (1 - t) * 1.6; q.r[1] += (1 - t) * (i % 2 ? 1 : -1); return q; }, // bounce from far away
];

// Silly moments: [what they shout, (pose, 0..1, index, count) -> pose]
const ENCORES = [
  ['Dance! 🎵', (q, t, i) => { const b = sin(t * PI * 4 + i * 2); q.r[1] = b * 0.9; q.p[1] = abs(b) * 0.4; swing(q, 'left_arm', 0, 0, -1.5 - b); swing(q, 'right_arm', 0, 0, 1.5 - b); swing(q, 'head', 0, 0, b * 0.3); swing(q, 'tail', 0, b * 0.7); return q; }],
  ['Jump!', (q, t, i) => { const k = abs(sin(t * PI * 2 + i * 0.5)); q.p[1] = k * 1.7; swing(q, 'left_arm', 0, 0, -2.4 * k); swing(q, 'right_arm', 0, 0, 2.4 * k); swing(q, 'left_wing', 0, 0, k); swing(q, 'right_wing', 0, 0, -k); return q; }],
  ['Spin! 🌀', (q, t, i) => { q.r[1] = t * PI * 4 * (i % 2 ? -1 : 1); q.p[1] = sin(t * PI) * 0.9; return q; }],
  ['Conga!', (q, t, i, n) => { const a = t * PI * 2 + i / n * PI * 2; q.p = [cos(a) * 2.1, abs(sin(t * 18 + i)) * 0.25, -sin(a) * 1.6]; q.r[1] = a + PI; walk(q, t, 10); return q; }],
  ['Grow!', (q, t, i) => { q.s *= 1 + sin(t * PI) * (i % 2 ? -0.4 : 0.7); wave(q, t); return q; }],
  ['Flip! 🤸', (q, t, i) => { const u = min(1, max(0, t * 1.3 - i * 0.12)); q.r[0] = -u * PI * 2; q.p[1] = sin(u * PI) * 2.2; return q; }],
  ['Wiggle!', (q, t, i) => { q.r[2] = sin(t * PI * 6 + i) * 0.35; q.p[0] += sin(t * PI * 4 + i) * 0.4; swing(q, 'head', 0, 0, -q.r[2]); swing(q, 'tail', 0, q.r[2] * 2); return q; }],
  ['Boing!', (q, t, i) => { q.p[1] = abs(sin(t * PI * 3 + i)) * 0.9; q.p[0] += sin(t * PI * 2) * (i % 2 ? 1.2 : -1.2); q.r[1] = sin(t * PI * 2) * 0.8; return q; }],
];
