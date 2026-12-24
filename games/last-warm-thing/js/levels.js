// THE LAST WARM THING - Book One, and the full list of chapters
// Produced by Jack Orville Rose Jr
import { g, box, crate, vine, plate, gate, pool, line, glow, shade, rope, thorns, hush, crusher, bed, wall, hint, cp, spark } from './kit.js';
import { LEVELS2, HINTS2 } from './levels2.js';

const BOOK1 = [
{ name: 'The Orchard That Forgot', theme: 'orchard', lantern: { x: 7, y: 0 },
  intro: 'The sun went out in spring. Marlow slept through most of it.',
  cps: [cp(0.5, 0), cp(24, 0), cp(42, 3), cp(60, 8), cp(82, 8), cp(99, 8), cp(106, 5), cp(136, 5)], exit: { x: 197 },
  ents: [wall(), g(-3, 20, 0), box(11, 13.5, -0.5, 0.9), hint(-2, 5, 'move'), hint(5, 9.5, 'pick'), hint(9.6, 19, 'jump'),
    g(22.6, 40, 0), crate(31, 0), hint(27, 39, 'push'), g(40, 58, 3), { t: 'ice', x: 50, y: 3, w: 1.6, h: 5.5 }, hint(43, 50, 'melt'),
    vine(57.5, 3, 5.4), hint(53, 58, 'climb', 3), g(58, 88, 8), plate('a', 65, 8), gate(72, 8, { on: ['a', 'a2'] }), crate(76, 8), plate('a2', 80, 8), hint(61, 71, 'leave'),
    g(94, 104, 8), plate('b', 96.2, 8, 3.2), { t: 'bridge', x0: 88, x1: 94, y: 8, on: 'b' }, hint(83, 88, 'throw'),
    g(104, 128, 5), { t: 'shiver', x: 118, y: 5, a: 110, b: 126 }, hint(105, 112, 'shiver'), rope(131, 11.4, 4.7), hint(124, 128, 'rope'),
    g(134, 150, 5), hush(141, 126, 190, 4.2), hint(138, 150, 'run'), g(152.6, 160, 5), box(156, 157.4, 4.6, 5.9), g(163, 172, 4), g(174.6, 182, 5.2), { t: 'ice', x: 179, y: 5.2, w: 1.2, h: 5 }, g(184.6, 210, 5),
    spark('1a', 21.3, 2.3), spark('1b', 45, 5.6), spark('1c', 116, 7.4)] },

{ name: 'Harbour of Held Breath', theme: 'harbour',
  intro: 'Out here the water stopped mid-wave. It only moves when something warm goes by.',
  cps: [cp(2, 0), cp(24, 0), cp(50, 0), cp(77, 0), cp(103, 3), cp(140, 3), cp(159, 3)], exit: { x: 169 },
  ents: [wall(), g(-3, 14, 0), pool(14, 20, 0), bed(14, 20, 0), hint(6, 14, 'water'), g(20, 30, 0), line(28.8, 48, 1.3), hint(25, 30, 'line'), pool(30, 46, 0), bed(30, 46, 0),
    g(46, 56, 0), pool(56, 74, 0), bed(56, 74, 0), { t: 'raft', x: 57.8, x2: 72, y: -0.05, w: 3 }, hint(51, 58, 'raft'), { t: 'icicle', x: 63.5, y: 6, floor: -0.05 }, { t: 'icicle', x: 68.5, y: 6, floor: -0.05 },
    g(74, 90, 0), crate(84, 0), pool(90, 96, 0), bed(90, 96, 0), hint(78, 90, 'ferry'), g(96, 100, 0), g(100, 142, 3),
    { t: 'gaze', x0: 108, x1: 138, speed: 7, hw: 1.5, ph: 0.6, cover: [[113.5, 117], [121.5, 125], [130, 133.5]] }, hint(103, 109, 'gaze'),
    pool(142, 148, 3), bed(142, 148, 3), g(148, 151.6, 3), pool(151.6, 157.6, 3), bed(151.6, 157.6, 3), hint(139, 143, 'isle'), g(157.6, 180, 3),
    spark('2a', 38, 2.2), spark('2b', 66, 2.7), spark('2c', 127.5, 5.4)] },

{ name: 'The Clockwork Glasshouse', theme: 'glasshouse',
  intro: 'Someone built a summer out of brass and glass. It has been waiting for a spark.',
  cps: [cp(1, 0), cp(29, 5), cp(47, 5), cp(62, 5), cp(79, 5), cp(103, 11), cp(121.5, 11)], exit: { x: 134 },
  ents: [wall(), g(-3, 12.5, 0), { t: 'boiler', id: 'bo', x: 7, y: 0 }, g(12.5, 15.5, -0.5), { t: 'lift', x: 14, y: 0, x2: 14, y2: 5, w: 2.96, on: ['bo', 'p'], speed: 2.4 }, hint(2, 14, 'boiler'),
    g(15.5, 50, 5), crate(20, 5), plate('p', 25, 5), crusher(34, 5, 0), crusher(38, 5, 0.7), crusher(42, 5, 1.4),
    g(50, 84, 5), { t: 'vent', x: 50.4, y: 5, w: 2, h: 7, on: 'b2' }, box(53, 54, 5, 7), { t: 'boiler', id: 'b2', x: 57, y: 5 }, box(51.8, 58, 10, 10.5), hint(47, 53, 'vent'),
    { t: 'bramble', x: 72, y: 5, w: 1.2, h: 5 }, hint(63, 72, 'bramble'),
    g(84, 91, 2), thorns(84, 91, 2), rope(87.4, 11.6, 5.1), g(91, 100, 5), vine(99.5, 5, 6.4), g(100, 150, 11),
    plate('m', 108, 11), crate(112, 11, { frozen: true }), plate('n', 116, 11), gate(119.5, 11, { all: ['m', 'n'], latch: true }), hint(103, 116, 'both'), crusher(125, 11, 0), crusher(128, 11, 1.3),
    spark('3a', 17, 7.3), spark('3b', 52.3, 12), spark('3c', 95, 7.3)] },

{ name: 'The Observatory Below', theme: 'observatory',
  intro: 'They dug down to find the stars. Some of the stones only believe in light. Some only in the dark.',
  cps: [cp(1, 0), cp(28, 0), cp(49, 0), cp(76, 0), cp(112, 0), cp(132, 0), cp(146, 4.4), cp(166, 4.4)], exit: { x: 173 },
  ents: [wall(), g(-3, 12, 0), hint(6, 12, 'glow'), glow(14.2, 0), glow(17.4, 0.7), glow(20.6, 1.4), glow(23.6, 0.7), g(25.4, 36, 0),
    shade(37.9, 0), shade(40.6, 0), hint(29, 36, 'shade'), g(42.4, 56, 0), glow(58.2, 0), glow(61, 0.5), g(62.8, 65.4, 0), shade(67.2, 0), shade(70, 0), g(71.8, 84, 0),
    line(82.6, 110, 1.3, 2.7), hint(77, 84, 'follow'), ...[86, 89, 92, 95, 98, 101, 104, 107].map((x, i) => glow(x, i % 2 ? 0.3 : 0)), g(108.6, 134, 0),
    { t: 'shiver', x: 118, y: 0, a: 115, b: 125.4 }, plate('s', 125.4, 0, 1.6), gate(129, 0, { on: 's', latch: true }), hint(113, 125, 'herd'),
    glow(136, 1), glow(139, 2.2), glow(142, 3.4), g(144, 152, 4.4), { t: 'lift', x: 153.8, y: 4.4, x2: 162.4, y2: 4.4, w: 3, speed: 2.6 }, g(164.2, 190, 4.4),
    spark('4a', 20.6, 3.8), spark('4b', 64.1, 2.4), spark('4c', 98, 2.3)] },

{ name: 'The Sun Furnace', theme: 'furnace',
  intro: 'At the bottom of the world, a cold hearth the size of a mountain. Marlow has carried a match all this way.',
  cps: [cp(1, 0), cp(19, 0), cp(30, 0), cp(38, 7), cp(62, 10), cp(93, 10), cp(160, 13)], exit: { x: 174, furnace: true },
  ents: [wall(), g(-3, 10, 0), pool(10, 16, 0), bed(10, 16, 0), g(16, 36, 0), { t: 'bramble', x: 25, y: 0, w: 1.2, h: 5 }, vine(35.5, 0, 7.4), g(36, 50, 7),
    crate(45, 7, { frozen: true }), pool(50, 56, 7), bed(50, 56, 7), g(56, 60, 7), g(60, 70, 10), hint(39, 50, 'ferry2'),
    line(68.6, 92, 11.3, 3.2), ...[72, 75, 78, 81, 84, 87].map((x, i) => glow(x, 10 + (i % 2 ? 0.4 : 0))), g(89, 104, 10),
    hush(98, 82, 151, 4.0), hint(94, 100, 'run2'), g(106.6, 114, 10), glow(116, 10), glow(119, 10.5), g(121, 130, 10), { t: 'ice', x: 127, y: 10, w: 1.2, h: 5 }, g(132.6, 140, 9), rope(143, 15.4, 4.7), g(146, 156, 9),
    { t: 'boiler', id: 'v', x: 154.6, y: 9, r: 7, hidden: 1 }, { t: 'vent', x: 154.6, y: 9, w: 2, h: 8, on: 'v' }, g(156, 200, 13), box(188, 200, 13, 30), hint(171, 177, 'final'),
    spark('5a', 13, 2.2), spark('5b', 78, 12.4), spark('5c', 135, 11.3)] },
];
export const LEVELS = [...BOOK1, ...LEVELS2];

export const HINTS = { ...HINTS2,
  move: ['Walk', 'move'], pick: ['Pick it up', 'act'], jump: ['Jump', 'jump'], push: ['Walk into the crate to push it. Hold to pull it back', 'grab'],
  melt: ['Ice does not like company. Stand close', null], climb: ['Wake the vine, then climb', 'up'], leave: ['Put the lantern down. It has weight, and it waits', 'act'],
  throw: ['Hold to aim, let go to throw', 'throw'], shiver: ['Shivers hate the light. Never meet one without it', null], rope: ['Jump to the rope, swing, jump off', 'jump'], run: ['That is the Hush. Run', null],
  water: ['Water freezes where the light is not. Throw the lantern ahead and cross in the cold', 'throw'], line: ['Hang the lantern in the basket and follow behind it', 'act'], raft: ['The raft only sails in thawed water', null],
  ferry: ['The crate can cross ice. The lantern melts it', null], gaze: ['The Heron looks for anything that moves. Stay under the boats', null], isle: ['A short throw, then a long one', 'throw'],
  boiler: ['Leave the lantern by the boiler and the machines wake up', 'act'], vent: ['The boiler is on the other side. The steam is on this side', 'throw'], bramble: ['Brambles grow in the warmth. Let them go cold', 'throw'], both: ['Two plates, one stoat', null],
  glow: ['Bright stones need the light', null], shade: ['Dark stones need the dark', 'throw'], follow: ['Walk with the light. Not ahead of it', 'act'], herd: ['Even a cold thing has weight', null],
  ferry2: ['One last crate', null], run2: ['The Hush has found you. Do not stop', null], final: ['Give it back', 'act'],
};
