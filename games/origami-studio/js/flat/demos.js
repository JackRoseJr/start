// 2D demo movies. Every one of the 1000 library items has its own demo, and
// there are 60 longer stories. Pure data in, document out.
import { catalog, item, build } from './library.js';

const { PI, sin, cos, abs, min, max, round, floor } = Math;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
const GROUND = 1040;

const pose = (x = 450, y = GROUND, s = 1.4) => ({ x, y, a: 0, s, flip: 1, z: 0, parts: {} });
const turn = (p, name, a) => { (p.parts[name] ||= {}).a = a; };
const say = (p, t, k = 'talk') => { p.say = { t, k }; };

// ---- moves that work on whatever parts a thing has ----
export function walk(p, t, steps = 10) {
  const a = sin(t * PI * steps) * 0.5, b = cos(t * PI * steps) * 0.5;
  turn(p, 'left_leg', a); turn(p, 'right_leg', -a); turn(p, 'left_shin', max(0, b) * 0.6); turn(p, 'right_shin', max(0, -b) * 0.6);
  turn(p, 'left_arm', -a); turn(p, 'right_arm', a);
  turn(p, 'back_leg', a); turn(p, 'front_leg', -a); turn(p, 'back_leg2', -a); turn(p, 'front_leg2', a);
  for (let i = 1; i <= 4; i++) { turn(p, 'left_leg' + i, a * (i % 2 ? 0.5 : -0.5)); turn(p, 'right_leg' + i, a * (i % 2 ? -0.5 : 0.5)); }
  for (let i = 1; i <= 4; i++) turn(p, 'wheel' + i, t * PI * steps);
  for (let i = 1; i <= 7; i++) turn(p, 'ring' + i, sin(t * PI * steps + i) * 0.3);
  turn(p, 'tail', sin(t * PI * steps * 1.3) * 0.35);
  turn(p, 'side_fin', a); turn(p, 'wing', a * 1.2); turn(p, 'propeller', t * PI * 30); turn(p, 'tail_rotor', t * PI * 30);
  turn(p, 'flame', sin(t * 90) * 0.12); turn(p, 'sail', a * 0.12); turn(p, 'top', a * 0.08); turn(p, 'ladder', 0);
}
const wave = (p, t) => {
  turn(p, 'right_arm', -1.9); turn(p, 'right_hand', sin(t * PI * 12) * 0.7 - 0.4);
  turn(p, 'head', sin(t * PI * 6) * 0.18); turn(p, 'tail', sin(t * PI * 20) * 0.6); turn(p, 'ears', sin(t * PI * 8) * 0.12);
  turn(p, 'wing', -abs(sin(t * PI * 10))); turn(p, 'trunk', -abs(sin(t * PI * 8)) * 1.1); turn(p, 'top_fin', sin(t * PI * 10) * 0.3); turn(p, 'trim', 0);
};
const dance = (p, t, y = 0) => {
  const b = sin(t * PI * 12);
  p.a = b * 0.18; p.y += -abs(b) * 50 - y;
  turn(p, 'left_arm', 1.8 + b * 0.8); turn(p, 'right_arm', -1.8 + b * 0.8); turn(p, 'left_leg', max(0, b) * 0.6); turn(p, 'right_leg', min(0, b) * 0.6);
  turn(p, 'head', b * 0.3); turn(p, 'tail', b * 0.7); turn(p, 'front_leg', b * 0.6); turn(p, 'front_leg2', -b * 0.6); turn(p, 'wing', b); turn(p, 'top', b * 0.25);
  for (let i = 1; i <= 8; i++) turn(p, 'bit' + i, b * 0.6);
};
const jump = (p, t, high = 260) => { const k = abs(sin(t * PI * 3)); p.y -= k * high; turn(p, 'left_arm', 2.4 * k); turn(p, 'right_arm', -2.4 * k); turn(p, 'left_leg', 0.5 * k); turn(p, 'right_leg', -0.5 * k); turn(p, 'wing', -k); };
const flies = (id) => { const d = item(id); return (d.kind === 'vehicles' && [11, 12, 14].includes(d.cfg.model)) || (d.kind === 'animals' && [12, 13, 14, 15].includes(d.cfg.species)); };

// ---- one demo per library item: 4 acts of 24 pictures ----
const ITEM_LINES = {
  people: ['Hi! 👋', 'Watch me dance!', 'Wheee!', 'Bye bye!'],
  animals: ['Look at me!', 'I can wiggle!', 'Boing!', 'See you!'],
  vehicles: ['Beep beep!', 'Round we go!', 'Super speed!', 'Bye bye!'],
  props: ['Ta-da! ✨', 'Wobble wobble', 'Boing!', 'The End'],
  sprites: ['Wow!', 'So pretty', 'Bigger!', 'The End'],
};

function itemPoses(id, act, t) {
  const d = item(id);
  const air = flies(id);
  const base = d.kind === 'sprites' ? 820 : air ? 720 : GROUND;
  const p = pose(450, base, d.kind === 'vehicles' ? 1.7 : d.kind === 'people' ? 2 : 2.1);
  if (act === 0) { // arrive
    if (d.kind === 'props') { const k = min(1, t * 1.6); p.y = lerp(-100, base, k * k) - (t > 0.62 ? abs(sin((t - 0.62) * PI * 5)) * 90 * (1 - t) * 2 : 0); }
    else if (d.kind === 'sprites') p.s *= ease(t * 1.4) * 0.9 + 0.1;
    else { p.x = lerp(-250, 450, ease(t)); walk(p, t); if (air) p.y += sin(t * 12) * 40; }
  } else if (act === 1) { // show off
    if (d.kind === 'people' || d.kind === 'animals') { dance(p, t); wave(p, t); }
    else if (d.kind === 'vehicles') { p.x = 450 + sin(t * PI * 2) * 230; p.flip = cos(t * PI * 2) >= 0 ? 1 : -1; walk(p, t, 20); if (air) p.y += sin(t * PI * 4) * 140; }
    else if (d.kind === 'props') { p.a = sin(t * PI * 8) * 0.14; turn(p, 'top', sin(t * PI * 10) * 0.35); }
    else { p.x += cos(t * PI * 2) * 200 - 200 * (1 - ease(t * 4)); p.y += sin(t * PI * 2) * 160; }
  } else if (act === 2) { // big moment
    if (d.kind === 'vehicles' && !air) { p.y -= abs(sin(t * PI * 2)) * 240; p.a = -sin(t * PI * 4) * 0.25; walk(p, t, 24); }
    else if (d.kind === 'sprites') { p.s *= 1 + sin(t * PI) * 0.9; p.a = t * PI * 2; }
    else if (d.kind === 'props') { jump(p, t, 200); p.a = ease(t) * PI * 2; if (t > 0.02 && t < 0.98) p.y -= 80 * sin(t * PI); }
    else { jump(p, t); if (d.kind === 'animals') walk(p, t, 14); }
  } else { // goodbye
    if (d.kind === 'sprites') { p.s *= 1 - ease((t - 0.5) * 2) * 0.9; wave(p, t); }
    else if (d.kind === 'props') p.s *= 1 + sin(t * PI * 3) * 0.12;
    else if (t < 0.45) wave(p, t);
    else { const k = (t - 0.45) / 0.55; p.x = lerp(450, 1150, ease(k)); walk(p, k, 8); if (air) p.y -= k * 400; }
  }
  if (t > 0.2 && t < 0.8) say(p, ITEM_LINES[d.kind][act], act === 2 ? 'shout' : 'talk');
  return p;
}

const SONG_FOR = { people: 'happy', animals: 'march', vehicles: 'march', props: 'sleepy', sprites: 'happy', backs: 'sleepy' };

const guests = (n) => [`people-${(n * 37) % 300}`, `animals-${(n * 53) % 200}`, `vehicles-${(n * 11) % 150}`];

function makeDoc(bg, ids, count, play, extra = {}) {
  const doc = { v: 1, mode: '2d', bg: { id: bg, cfg: {}, hide: {} }, actors: [], frames: [], cur: 0, speed: 'normal', music: 'happy', voice: null, text: null, next: 1, ...extra };
  doc.actors = ids.map((id, i) => ({ id: 'd' + i, item: id, cfg: {}, pose: pose() }));
  const r = (v) => round(v * 100) / 100;
  for (let f = 0; f < count; f++) {
    const poses = ids.map(() => pose());
    const out = { id: `${extra.demo || 'd'}-${f}`, poses: {}, sound: null, text: null };
    play(poses, f, out);
    poses.forEach((p, i) => {
      for (const k of ['x', 'y', 'a', 's']) p[k] = r(p[k]);
      for (const part of Object.values(p.parts)) for (const k in part) if (typeof part[k] === 'number') part[k] = r(part[k]);
      out.poses[doc.actors[i].id] = p;
    });
    doc.frames.push(out);
  }
  doc.actors.forEach((a) => { a.pose = JSON.parse(JSON.stringify(doc.frames[0].poses[a.id])); });
  doc.text = doc.frames[0].text;
  return doc;
}

export const ITEM_FRAMES = 96;

export function itemDemo(id) {
  const d = item(id);
  const n = Number(id.split('-')[1]);
  const marks = { 0: 'whoosh', 24: 'chirp', 48: 'boing', 72: 'pop', 95: 'tada' };
  if (d.kind === 'backs') {
    const cast = guests(n);
    return makeDoc(id, cast, ITEM_FRAMES, (poses, f, out) => {
      const t = f / (ITEM_FRAMES - 1);
      poses.forEach((p, i) => {
        const k = (t * 1.5 - i * 0.22);
        p.x = lerp(-300, 1200, max(0, min(1, k)));
        p.y = (flies(cast[i]) ? 600 : GROUND + i * 40) + (flies(cast[i]) ? sin(t * 20) * 40 : 0);
        p.s = 1.2; p.z = i;
        walk(p, t, 30);
      });
      if (f < 14) out.text = { t: d.name, at: 'top' };
      if (f > 36 && f < 60) say(poses[0], `${d.group} is fun!`);
      out.sound = marks[f] || null;
    }, { demo: id, music: SONG_FOR.backs });
  }
  const bg = `backs-${(n * 13 + d.id.length) % 100}`;
  return makeDoc(bg, [id], ITEM_FRAMES, (poses, f, out) => {
    const act = floor(f / 24);
    Object.assign(poses[0], itemPoses(id, act, (f % 24) / 23));
    if (f < 14) out.text = { t: d.name, at: 'top' };
    if (f >= 84) out.text = { t: 'The End', at: 'top' };
    out.sound = marks[f] || null;
  }, { demo: id, music: SONG_FOR[d.kind] });
}

// ---- stories: [icon, title, scene, song, cast(k), scenes(actors, act, t)] ----
const person = (k, i) => `people-${(k * 71 + i * 47) % 300}`;
const beast = (species, k) => `animals-${species * 10 + (k * 3) % 10}`;
const ride = (model, k) => `vehicles-${model * 10 + (k * 3) % 10}`;
const thing = (what, k) => `props-${what * 10 + (k * 3) % 10}`;
const fx = (what, k) => `sprites-${what * 10 + (k * 3) % 10}`;

const place = (p, x, y = GROUND, s = 1.4) => { p.x = x; p.y = y; p.s = s; };
const enter = (p, from, to, t, y = GROUND, s = 1.4) => { place(p, lerp(from, to, ease(t)), y, s); p.flip = to >= from ? 1 : -1; if (t < 1) walk(p, t, 8); };
const lineup = (all, n, t) => all.slice(0, n).forEach((p, i) => { place(p, 450 + (i - (n - 1) / 2) * 250, GROUND, 1.2); wave(p, t); p.a = t > 0.5 ? sin((t - 0.5) * PI * 2) * 0.25 : 0; });

// Each story has four acts. act 0 arrive, 1 and 2 the story, 3 goodbye.
const STORIES = [
  ['🌳', 'Park Walk', 0, 'happy', (k) => [person(k, 0), beast(0, k), thing(0, k)], (c, act, t) => {
    const [a, d, tr] = c; place(tr, 760, 990, 1.3);
    if (act === 0) { enter(a, -200, 260, t); enter(d, -400, 470, t); say(a, 'Walk time!'); }
    if (act === 1) { enter(a, 260, 520, t); enter(d, 470, 700, t); if (t > 0.5) say(d, 'Woof! 🐶', 'shout'); turn(tr, 'top', sin(t * 12) * 0.1); }
    if (act === 2) { place(a, 520); place(d, 700); jump(d, t, 220); d.flip = -1; say(a, 'Good dog!'); wave(a, t); }
  }],
  ['👋', 'New Friends', 8, 'happy', (k) => [person(k, 0), person(k, 3), fx(2, k)], (c, act, t) => {
    const [a, b, h] = c; place(h, 450, 480, 1.4); h.hide = true; b.flip = -1;
    if (act === 0) { enter(a, -200, 270, t); enter(b, 1100, 630, t); }
    if (act === 1) { place(a, 270); place(b, 630); b.flip = -1; if (t < 0.5) { wave(a, t); say(a, 'Hello! 👋'); } else { wave(b, t); say(b, 'Hi there!'); } }
    if (act === 2) { place(a, 330); place(b, 570); b.flip = -1; h.hide = false; h.s = 0.4 + ease(t) * 1.4; dance(a, t); dance(b, t); b.flip = -1; if (t > 0.4) say(a, 'Best friends!', 'shout'); }
  }],
  ['🏁', 'Big Race', 1, 'march', (k) => [ride(0, k), ride(6, k), person(k, 5)], (c, act, t) => {
    const [a, b, p] = c; place(p, 780, 960, 1.1); p.flip = -1;
    if (act === 0) { place(a, 170, 1050, 1.2); place(b, 170, 1180, 1.2); say(p, t < 0.7 ? 'Ready… set…' : 'GO!', 'shout'); wave(p, t); }
    if (act === 1) { place(a, lerp(170, 650, t * t), 1050, 1.2); place(b, lerp(170, 560, t), 1180, 1.2); walk(a, t, 20); walk(b, t, 20); jump(p, t, 80); }
    if (act === 2) { place(a, lerp(650, 1150, t), 1050, 1.2); place(b, lerp(560, 1200, t * t), 1180, 1.2); walk(a, t, 20); walk(b, t, 20); say(p, 'So fast!'); dance(p, t); }
    if (act === 3) { enter(a, -250, 250, t, 1100, 1.2); enter(b, -500, 650, t, 1180, 1.2); say(p, 'You both win! 🏆'); jump(p, t, 120); return true; }
  }],
  ['💃', 'Dance Party', 9, 'happy', (k) => [person(k, 0), person(k, 1), person(k, 2), fx(7, k)], (c, act, t) => {
    const [a, b, d, m] = c; const all = [a, b, d]; place(m, 450, 420, 1.5);
    if (act === 0) all.forEach((p, i) => enter(p, i < 1 ? -200 : 1100, 200 + i * 250, t, GROUND, 1.2));
    else if (act < 3) { all.forEach((p, i) => { place(p, 200 + i * 250, GROUND, 1.2); (act === 1 ? dance : (q, u) => { jump(q, u + i / 9, 200); })(p, t + i / 7); }); turn(m, 'bit1', t * 6); m.a = sin(t * 12) * 0.3; if (t > 0.3) say(all[act - 1], act === 1 ? 'Dance! 🎵' : 'Jump!', 'shout'); }
  }],
  ['🐱', 'Catch Me', 0, 'march', (k) => [beast(1, k), beast(11, k), thing(2, k)], (c, act, t) => {
    const [cat, mouse, house] = c; place(house, 740, 980, 1.5);
    if (act === 0) { enter(mouse, -150, 420, t, GROUND, 1.3); enter(cat, -600, 150, t); say(mouse, 'Uh oh!', 'think'); }
    if (act === 1) { enter(mouse, 420, 740, t, GROUND, 1.3); enter(cat, 150, 560, t); say(cat, 'Come back!', 'shout'); }
    if (act === 2) { place(mouse, 740, GROUND, lerp(1.3, 0.2, t)); mouse.hide = t > 0.7; place(cat, 560); turn(cat, 'head', sin(t * 14) * 0.4); turn(cat, 'tail', sin(t * 20) * 0.7); say(cat, 'Where did it go?', 'think'); }
    if (act === 3) { enter(cat, 560, 330, t); enter(mouse, 740, 560, t, GROUND, 1.3); say(mouse, 'Boo! 😄'); return true; }
  }],
  ['🎂', 'Birthday', 8, 'happy', (k) => [thing(7, k), person(k, 0), person(k, 4), fx(1, k)], (c, act, t) => {
    const [cake, a, b, st] = c; place(cake, 450, 1090, 1.4); cake.z = 2; place(st, 450, 430, 1.6); st.hide = act < 2;
    if (act === 0) { enter(a, -200, 220, t, 1020, 1.3); enter(b, 1100, 680, t, 1020, 1.3); cake.s = ease(t) * 1.4 + 0.05; }
    if (act === 1) { place(a, 220, 1020, 1.3); place(b, 680, 1020, 1.3); b.flip = -1; wave(a, t); say(a, 'Happy birthday! 🎂', 'shout'); turn(cake, 'top', sin(t * 22) * 0.12); }
    if (act === 2) { place(a, 220, 1020, 1.3); place(b, 680, 1020, 1.3); b.flip = -1; jump(a, t, 120); jump(b, t + 0.15, 120); st.a = t * 3; st.s = 1 + sin(t * 9) * 0.5; say(b, 'Thank you!'); }
  }],
  ['🚀', 'Space Trip', 3, 'sleepy', (k) => [ride(14, k), person(k, 6), fx(1, k)], (c, act, t) => {
    const [r, p, st] = c; place(st, 200, 300, 1); st.a = t;
    if (act === 0) { place(r, 600, GROUND, 1.5); enter(p, -150, 330, t); say(p, 'To the stars!'); }
    if (act === 1) { place(r, 600 + sin(t * 90) * 6, GROUND, 1.5); p.x = lerp(330, 600, t); p.s = lerp(1.4, 0.1, t); p.hide = t > 0.8; walk(r, t); say(r, `${max(1, 3 - floor(t * 3))}…`, 'shout'); }
    if (act === 2) { p.hide = true; place(r, 600 - t * 300, lerp(GROUND, 250, ease(t)), 1.5); r.a = -sin(t * PI) * 0.4; walk(r, t); }
    if (act === 3) { place(r, 300, 300 + t * 100, 1.1); r.a = sin(t * 8) * 0.2; walk(r, t); place(p, 600 + sin(t * 6) * 60, 700 + cos(t * 5) * 50, 1.2); dance(p, t); say(p, 'I’m floating!'); return true; }
  }],
  ['🐠', 'Under the Sea', 4, 'sleepy', (k) => [beast(12, k), beast(14, k), beast(13, k), fx(9, k)], (c, act, t) => {
    const [f, w, s, bub] = c; place(bub, 200, 400, 1.4); bub.y = lerp(900, 100, (t + act * 0.25) % 1);
    if (act === 0) { enter(f, -150, 330, t, 650); enter(w, 1200, 620, t, 1000, 1.2); s.hide = true; }
    if (act === 1) { place(f, 330 + sin(t * 6) * 120, 650 + cos(t * 6) * 80); walk(f, t); place(w, 620, 1000, 1.2); turn(w, 'tail', sin(t * 10) * 0.3); s.hide = true; say(f, 'Blub blub', 'think'); }
    if (act === 2) { enter(s, -300, 380, t, 420, 1.3); place(f, lerp(330, 780, ease(t)), 800); walk(f, t, 20); walk(s, t); place(w, 620, 1000, 1.2); say(s, 'Wait for me!'); }
    if (act === 3) { [f, w, s].forEach((p, i) => { place(p, 250 + i * 220 + sin(t * 8 + i) * 40, 500 + i * 220, 1.1); walk(p, t, 12); }); say(w, 'Bye! 🐳'); return true; }
  }],
  ['🐘', 'Zoo Parade', 0, 'march', (k) => [beast(7, k), beast(8, k), beast(9, k), person(k, 2)], (c, act, t) => {
    const u = (act + t) / 3;
    c.forEach((p, i) => { place(p, lerp(-200, 1500, u) - i * 280, i === 3 ? 1140 : GROUND, i === 3 ? 1.3 : 1.05); walk(p, u, 30); });
    if (act === 1) say(c[3], 'Follow me!'); if (act === 2) say(c[0], 'Toot toot! 🐘', 'shout');
    if (act === 3) { lineup(c, 3, t); place(c[3], 450, 1180, 1.2); wave(c[3], t); return true; }
  }],
  ['🎩', 'Magic Show', 9, 'spooky', (k) => [`people-${3 + (k * 10) % 300}`, thing(12, k), beast(6, k), fx(6, k)], (c, act, t) => {
    const [wiz, box, bun, sp] = c; place(wiz, 250); place(box, 620); place(sp, 620, 700, 1.4); bun.hide = true; sp.hide = true;
    if (act === 0) { enter(wiz, -200, 250, t); say(wiz, 'Watch closely!'); }
    if (act === 1) { turn(wiz, 'right_arm', -1.6 + sin(t * 14) * 0.5); sp.hide = false; sp.s = 0.5 + ease(t); say(wiz, 'Abra… cadabra!', 'shout'); box.a = sin(t * 30) * 0.12 * t; }
    if (act === 2) { turn(box, 'top', -ease(t * 2) * 1.2); bun.hide = false; place(bun, 620, lerp(GROUND, 640, ease(t * 1.5)), 1.5); sp.hide = false; sp.a = t * 4; say(bun, 'Ta-da! 🐰'); }
    if (act === 3) { place(bun, 600); bun.hide = false; jump(bun, t, 140); wave(wiz, t); say(wiz, 'Thank you!'); return true; }
  }],
  ['🌧️', 'Rainy Day', 7, 'sleepy', (k) => [person(k, 0), thing(9, k), fx(5, k), beast(16, k)], (c, act, t) => {
    const [p, um, cloud, duck] = c; place(cloud, 450, 520, 1.6); um.hide = act < 2; duck.hide = act < 2;
    if (act === 0) { enter(p, -200, 400, t); cloud.x = lerp(1200, 450, ease(t)); }
    if (act === 1) { place(p, 400); turn(p, 'head', 0.3); say(p, 'Oh no, rain!', 'think'); cloud.x = 450 + sin(t * 4) * 60; }
    if (act === 2) { place(p, 400); place(um, 470, 900, 1.4 * ease(t * 2) + 0.05); um.z = 2; turn(p, 'right_arm', -1.6); enter(duck, 1100, 660, t); duck.flip = -1; say(duck, 'Quack! I love it'); }
    if (act === 3) { place(p, 340); dance(p, t); place(duck, 620); dance(duck, t + 0.2); duck.hide = false; place(um, 800, GROUND, 1.2); um.hide = false; um.a = t * 6; cloud.x = lerp(450, -300, t); return true; }
  }],
  ['⚽', 'Kick the Ball', 0, 'march', (k) => [person(k, 0), thing(6, k), person(k, 7), beast(0, k)], (c, act, t) => {
    const [a, ball, b, dog] = c; b.flip = -1; place(dog, 120, 1160, 1);
    if (act === 0) { enter(a, -200, 230, t); enter(b, 1100, 700, t); place(ball, 330); walk(dog, t); }
    if (act === 1) { place(a, 230); place(b, 700); b.flip = -1; turn(a, 'right_leg', t < 0.2 ? 0.9 : -1.1 * (1 - t)); place(ball, lerp(330, 640, t), GROUND - sin(t * PI) * 380, 1.4); ball.a = t * 9; say(a, 'Catch!'); }
    if (act === 2) { place(a, 230); place(b, 700); b.flip = -1; turn(b, 'right_leg', t < 0.2 ? 0.9 : -1.1 * (1 - t)); place(ball, lerp(640, 280, t), GROUND - sin(t * PI) * 460, 1.4); ball.a = -t * 9; jump(dog, t, 200); say(b, 'Back to you!'); }
  }],
  ['😴', 'Good Night', 9, 'sleepy', (k) => [person(k, 0), thing(13, k), beast(1, k), thing(10, k)], (c, act, t) => {
    const [p, bed, cat, lamp] = c; place(bed, 520, 1060, 1.7); place(lamp, 130, 1040, 1.5); place(cat, 760, 1150, 1);
    if (act === 0) { enter(p, -200, 300, t); say(p, 'I’m sleepy'); walk(cat, 0); }
    if (act === 1) { place(p, lerp(300, 650, ease(t)), lerp(GROUND, 950, ease(t)), 1.3); p.a = ease(t) * 1.55; p.z = 1; }
    if (act >= 2) { place(p, 650, 950, 1.3); p.a = 1.55; p.z = 1; say(p, 'Zzz… 💤', 'think'); turn(lamp, 'top', 0); lamp.s = act === 2 ? 1.5 - sin(t * PI) * 0.1 : 1.5; enter(cat, 760, 500, act === 2 ? t : 1, 1150, 1); if (act === 3) { cat.a = 0.1; say(cat, 'Purr…', 'think'); } return true; }
  }],
  ['🦸', 'Super Jump', 1, 'march', (k) => [person(k, 0), ride(7, k), fx(0, k)], (c, act, t) => {
    const [h, truck, boom] = c; boom.hide = true; place(boom, 450, 700, 1.8);
    if (act === 0) { enter(h, -200, 200, t); enter(truck, 1200, 640, t, GROUND, 1.2); say(h, 'I can jump that!'); }
    if (act === 1) { place(truck, 560, GROUND, 1.2); place(h, lerp(200, 40, ease(t * 2))); if (t > 0.5) { const u = (t - 0.5) * 2; place(h, lerp(40, 450, u), GROUND - sin(u * PI * 0.5) * 620, 1.4); h.a = u * PI * 2; say(h, 'Whoosh!', 'shout'); } }
    if (act === 2) { place(truck, 560, GROUND, 1.2); place(h, lerp(450, 830, t), GROUND - cos(t * PI * 0.5) * 620, 1.4); h.a = t * PI * 2; if (t > 0.8) { boom.hide = false; boom.x = 830; boom.y = 950; } }
    if (act === 3) { place(truck, 520, GROUND, 1.2); place(h, 820); jump(h, t, 100); say(h, 'Hero! ⭐'); say(truck, 'Honk honk!'); return true; }
  }],
  ['🎤', 'The Concert', 9, 'happy', (k) => [person(k, 0), fx(7, k), beast(10, k), beast(15, k)], (c, act, t) => {
    const [s, notes, bear, bird] = c; place(s, 450, 960, 1.7); place(notes, 450, 420, 1.2 + sin(t * 12) * 0.3); notes.hide = act === 0; place(bear, 150, 1170, 1); place(bird, 760, 1150, 1.3); bird.flip = -1;
    if (act === 0) { enter(s, -200, 450, t, 960, 1.7); say(s, 'One, two, three!'); }
    if (act === 1) { dance(s, t); say(s, 'La la la 🎵'); dance(bear, t + 0.3); bird.y -= abs(sin(t * 18)) * 40; walk(bird, t, 16); }
    if (act === 2) { jump(s, t, 150); say(s, 'LAAAA!', 'shout'); wave(bear, t); wave(bird, t); notes.a = t * 5; }
    if (act === 3) { wave(s, t); say(bear, 'Hooray! 👏', 'shout'); jump(bear, t, 90); jump(bird, t + 0.2, 90); return true; }
  }],
  ['🎁', 'Mystery Present', 6, 'happy', (k) => [thing(12, k), person(k, 0), fx(1, k), ride(8, k)], (c, act, t) => {
    const [box, p, st, bike] = c; place(box, 580, GROUND, 1.8); place(st, 580, 620, 1.5); st.hide = true; bike.hide = true;
    if (act === 0) { enter(p, -200, 260, t); say(p, 'What’s this?', 'think'); }
    if (act === 1) { place(p, 260); box.a = sin(t * 34) * 0.15; say(p, 'It’s wiggling!'); }
    if (act === 2) { place(p, 260); turn(box, 'top', -ease(t * 2) * 1.5); st.hide = false; st.s = 0.4 + ease(t) * 1.5; bike.hide = false; place(bike, 580, lerp(GROUND, 800, ease(t)), 0.4 + ease(t)); jump(p, t, 120); say(p, 'A BIKE!', 'shout'); }
    if (act === 3) { bike.hide = false; enter(bike, 580, 1200, t, GROUND, 1.5); walk(bike, t, 20); enter(p, 260, 1040, t, 900, 1.3); say(p, 'Wheee!'); return true; }
  }],
  ['🔥', 'Fire Rescue', 1, 'march', (k) => [thing(2, k), fx(3, k), ride(7, k), person(k, 0)], (c, act, t) => {
    const [house, fire, truck, p] = c; place(house, 680, 1000, 1.6); place(fire, 680, 800, 1.2); fire.z = 3; truck.hide = act === 0; p.flip = 1;
    if (act === 0) { enter(p, -150, 300, t); say(p, 'Fire! Help!', 'shout'); fire.s = ease(t) * 1.2 + 0.05; }
    if (act === 1) { enter(truck, -300, 240, t, 1100, 1.3); walk(truck, t, 20); place(p, 450); jump(p, t, 70); say(truck, 'Nee-naw! 🚒', 'shout'); }
    if (act === 2) { place(truck, 240, 1100, 1.3); turn(truck, 'ladder', -ease(t) * 0.55); place(p, 450); fire.s = 1.2 * (1 - ease(t)) + 0.02; fire.hide = t > 0.92; say(p, 'It’s working!'); }
    if (act === 3) { place(truck, 240, 1100, 1.3); place(p, 460); fire.hide = true; dance(p, t); say(p, 'Hooray!', 'shout'); return true; }
  }],
  ['⛵', 'Boat Trip', 2, 'sleepy', (k) => [ride(13, k), person(k, 0), beast(14, k), beast(15, k)], (c, act, t) => {
    const [boat, p, whale, gull] = c; const u = (act + t) / 4;
    place(boat, lerp(100, 700, u), 900 + sin(u * 30) * 14, 1.3); boat.a = sin(u * 25) * 0.07; place(p, boat.x - 80, boat.y - 76, 0.7); p.z = 1; wave(p, t);
    place(gull, 900 - u * 800, 300 + sin(u * 30) * 40, 1); gull.flip = -1; walk(gull, u, 40); whale.hide = act !== 2; place(whale, 260, 1200 - sin(t * PI) * 200, 1.1);
    if (act === 0) say(p, 'Set sail! ⛵'); if (act === 2) say(p, 'A whale!', 'shout'); if (act === 3) say(p, 'What a day');
    return act === 3;
  }],
  ['🎆', 'Fireworks', 7, 'happy', (k) => [person(k, 0), person(k, 9), fx(0, k), fx(1, k), fx(6, k)], (c, act, t) => {
    const [a, b, f1, f2, f3] = c; place(a, 300, 1100, 1.1); place(b, 600, 1100, 1.1); turn(a, 'head', -0.35); turn(b, 'head', 0.35);
    [f1, f2, f3].forEach((f, i) => { const u = (act * 0.9 + t * 2 + i * 0.37) % 1; place(f, 180 + i * 270, u < 0.45 ? lerp(1000, 260 + i * 90, u / 0.45) : 260 + i * 90, u < 0.45 ? 0.15 : (u - 0.45) * 2.4 + 0.2); f.a = u * 2; f.hide = act === 0; });
    if (act === 0) say(a, 'It’s starting!'); if (act === 1) say(b, 'Oooh!'); if (act === 2) { say(a, 'WOW!', 'shout'); jump(a, t, 90); jump(b, t + 0.2, 90); } if (act === 3) { wave(a, t); say(b, 'Again! 🎆'); }
    return act === 3;
  }],
  ['🚂', 'Train Ride', 5, 'march', (k) => [ride(10, k), person(k, 0), person(k, 8), thing(1, k)], (c, act, t) => {
    const [train, a, b, tree] = c; place(tree, 800 - ((act + t) % 1) * 800, 980, 1.2);
    if (act === 0) { enter(train, -300, 450, t, 1090, 1.5); walk(train, t, 16); a.hide = b.hide = true; }
    else if (act < 3) { place(train, 450 + sin(t * 6) * 20, 1090, 1.5); walk(train, act + t, 16); place(a, 330, 880, 0.8); place(b, 480, 920, 0.8); a.z = b.z = -1; wave(a, t); if (act === 2) jump(b, t, 60); say(act === 1 ? a : b, act === 1 ? 'All aboard!' : 'Choo choo!', 'shout'); }
    else { enter(train, 450, 1300, t, 1090, 1.5); walk(train, t, 20); enter(a, 330, 280, t); a.flip = 1; wave(a, t); say(a, 'Bye train! 👋'); b.hide = true; return true; }
  }],
];

export const STORY_COUNT = STORIES.length * 3;
export const STORY_FRAMES = 120;

export function storyInfo(n) {
  const [icon, title] = STORIES[n % STORIES.length];
  return { icon, title: `${title} ${floor(n / STORIES.length) + 1}` };
}

export function storyDemo(n) {
  const [, title, scene, song, cast, play] = STORIES[n % STORIES.length];
  const k = floor(n / STORIES.length);
  const ids = cast(k);
  // act lengths: arrive 24, story 36 + 36, goodbye 24
  const acts = [[0, 24], [24, 36], [60, 36], [96, 24]];
  const marks = { 0: 'whoosh', 24: 'pop', 60: 'boing', 96: 'tada' };
  return makeDoc(`backs-${scene * 10 + k * 3}`, ids, STORY_FRAMES, (poses, f, out) => {
    const act = acts.findIndex(([from, len]) => f >= from && f < from + len);
    const t = (f - acts[act][0]) / (acts[act][1] - 1);
    poses.forEach((p, i) => place(p, 150 + i * 220, GROUND, 1.4));
    const ownEnding = play(poses, act, t);
    if (act === 3 && !ownEnding) { // everybody takes a bow
      poses.forEach((p) => { p.hide = false; delete p.say; p.parts = {}; });
      lineup(poses, poses.length, t);
      poses.forEach((p) => { p.s = poses.length > 3 ? 0.95 : 1.2; p.x = 450 + (poses.indexOf(p) - (poses.length - 1) / 2) * (760 / poses.length); });
    }
    if (f < 14) out.text = { t: title, at: 'top' };
    if (f >= 108) out.text = { t: 'The End', at: 'top' };
    out.sound = marks[f] || null;
  }, { demo: 'story-' + n, music: song });
}

export const demoDoc = (key) => (key.startsWith('story-') ? storyDemo(Number(key.slice(6))) : itemDemo(key));
export const demoName = (key) => (key.startsWith('story-') ? storyInfo(Number(key.slice(6))).title : item(key)?.name || 'Demo');
export const allDemoKeys = () => [...Array.from({ length: STORY_COUNT }, (_, i) => 'story-' + i), ...catalog().map((d) => d.id)];
