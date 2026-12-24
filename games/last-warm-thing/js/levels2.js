// THE LAST WARM THING - Book Two, The Long Thaw: ten more chapters
// Produced by Jack Orville Rose Jr
import { g, box, crate, vine, plate, gate, pool, line, glow, shade, rope, thorns, hush, crusher, bed, wall, hint, cp, spark, floe, crumble, cap, icefall, wind, lift } from './kit.js';
const sea = (x0, x1, y) => ({ ...pool(x0, x1, y), salt: true });
const toad = (x, y, o) => ({ t: 'toad', x, y, ...o });

export const LEVELS2 = [
{ name: 'The Long Trestle', theme: 'railway',
  intro: 'The sun came back. It did not reach everywhere. Marlow took a new flame from the furnace and followed the old railway out.',
  cps: [cp(0, 0), cp(26, 3), cp(136, 0), cp(158, 0), cp(178, 0)], exit: { x: 192 },
  ents: [wall(), g(-3, 16, 0), crate(9.5, 0), { t: 'scale', xa: 17.6, ya: 0, xb: 21.8, yb: 0, w: 3, range: 3.2 }, hint(3, 16, 'scale'), hint(16, 23, 'scale2', 0), g(23.4, 47, 3), hint(34, 46, 'cart'),
    { t: 'cart', speed: 10, pts: [[44, 3], [54, 3], [64, -1], [78, 1], [92, -4], [104, -4], [116, 0], [133, 0]], gaps: [[71.5, 75], [96, 100]], blocks: [60, 127], beams: [85, 122] },
    g(131, 142, 0), crumble(143.4, 0), crumble(146.1, 0.3), crumble(148.8, 0.6), crumble(151.5, 0.3), crumble(154.2, 0), hint(135, 142, 'crumble'), g(155.6, 220, 0),
    { t: 'wick', id: 'w', x: 161, y: 0, dur: 2.6 }, gate(173.5, 0, { on: 'w' }), hint(156.5, 170, 'wick'),
    spark('6a', 20, 4.6), spark('6b', 98, 0.6), spark('6c', 148.8, 3.1)] },

{ name: 'Windmill Downs', theme: 'downs',
  intro: 'Nobody told the wind that winter was over.',
  cps: [cp(0, 0), cp(21, 0), cp(46, 0), cp(73, 0), cp(94, 7.5), cp(151, 4.5)], exit: { x: 168 },
  ents: [wall(), g(-3, 14, 0), wind(11, 21, 4.6, 4.4, 0.5), hint(6, 14, 'gust'), g(20.2, 31, 0), wind(30, 45, -4.4, 4.6, 0.42, { ph: 1.5 }), hint(25, 31, 'head'), box(33.4, 35.4, -1.2, 0), box(37.8, 39.8, -0.8, 0.4), box(42.2, 44, -1.2, 0), g(45.8, 59, 0),
    { t: 'sail', x: 65, y: 1, r: 4.2, n: 4, om: -0.62, w: 2, big: 1 }, hint(52, 59, 'mill'), g(71, 91, 0), { t: 'sail', x: 86, y: 5, r: 4.55, n: 4, om: -0.6, w: 2, ph: 0.4 }, g(91.3, 119, 7.5), hint(76, 86, 'mill2'),
    wind(116, 150, 4.6, 3.8, 0.55), g(125.2, 130, 6.6), g(136.2, 141, 5.6), g(147.2, 200, 4.5), hint(110, 119, 'gust'), { t: 'shiver', x: 158, y: 4.5, a: 155, b: 163 },
    spark('7a', 17, 3.2), spark('7b', 65, 6.9), spark('7c', 133, 9)] },

{ name: 'The Salt Cathedral', theme: 'saltmine', cave: 9,
  intro: 'Under the hills there is a white room that miners carved for no one. It remembers every candle.',
  cps: [cp(0, 0), cp(25, 0), cp(60, 0), cp(98, 0), cp(136, 0)], exit: { x: 146 },
  ents: [wall(), g(-3, 12, 0), { t: 'brazier', x: 10.4, y: 0 }, glow(13.7, 0), shade(16.7, 0), shade(19.4, 0), hint(5, 12, 'brazier'), g(21.4, 70, 0),
    { t: 'lens', x: 32, y: 0, tx: 44.4, ty: 2 }, hint(27, 38, 'lens'), box(45, 58, 2.2, 6), vine(44.5, 0, 6.5), crate(49, 6), plate('k', 54, 6), gate(46.6, 0, { on: 'k', h: 2.2 }),
    line(68.8, 98.8, 1.3, 7), hint(62, 70, 'fast'), ...[74, 78, 82, 86, 90, 94].map(x => ({ t: 'wick', x, y: 1.2, dur: 7, hang: 1 })), ...[72.4, 75.6, 78.8, 82, 85.2, 88.4, 91.6, 94.6].map((x, i) => glow(x, i % 2 ? 0.3 : 0)), g(96.6, 170, 0),
    { t: 'brazier', id: 'b1', x: 103, y: 0 }, { t: 'brazier', id: 'b2', x: 109, y: 0 }, box(118.2, 124, 1.95, 2.4), { t: 'brazier', id: 'b3', x: 122.6, y: 2.4 }, vine(124.5, 0, 3), gate(132, 0, { all: ['b1', 'b2', 'b3'] }), hint(100, 118, 'choir'),
    spark('8a', 18, 3), spark('8b', 57, 7.6), spark('8c', 121, 1.2)] },

{ name: 'Mushroom Hollow', theme: 'hollow',
  intro: 'It is always evening here. Some of the boulders are breathing.',
  cps: [cp(0, 0), cp(17, 4), cp(42, 4), cp(66, 4), cp(94, 4), cp(152, 9)], exit: { x: 166 },
  ents: [wall(), g(-3, 15, 0), cap(13, 0), hint(6, 13, 'cap'), g(15, 27, 4), toad(35, 4), hint(20, 27, 'toad'), g(30.2, 70, 4), { t: 'brazier', x: 51, y: 4 }, plate('f', 51, 4, 2.2), toad(56, 4, { see: 10 }), gate(63.5, 4, { on: 'f' }), hint(43, 50, 'toad2'),
    cap(73.6, 2.6, 13), cap(78.8, 2.6, 13), cap(84, 2.6, 13), cap(89.2, 2.6, 13), hint(66, 71, 'cap2'), g(92, 106, 4), { ...hush(100, 86, 146, 4.1), skin: 'toad' }, hint(97, 104, 'run3'), cap(107.4, 3.2), g(109, 118, 7.6), g(120.8, 127, 6.6), crumble(128.6, 6.6), crumble(131.4, 6.9), g(133, 140.4, 6.2), cap(141.8, 5.4), g(143.4, 200, 9),
    spark('9a', 28.6, 6.4), spark('9b', 81.4, 7.4), spark('9c', 114, 10)] },

{ name: 'The Hanging River', theme: 'falls',
  intro: 'A river stood up here once and never sat back down. When it is cold you can climb it.',
  cps: [cp(0, 0), cp(18, 3), cp(35, 10), cp(65, 9.5), cp(104, 20), cp(122, 23)], exit: { x: 132 },
  ents: [wall(), g(-3, 14, 0), icefall(13.5, 0, 3.3), hint(4, 13, 'icefall'), g(14, 28, 3), icefall(27.5, 3, 7.3), { t: 'line', x0: 24.6, y0: 4.3, x1: 34, y1: 11.3, speed: 2.6 }, hint(19, 27, 'icefall2'), g(28, 44, 10),
    crumble(45.6, 10), crumble(48.5, 10.5), crumble(51.4, 11), crumble(54.3, 10.5), crumble(57.2, 10), crumble(60.1, 9.6), hint(39, 44, 'crumble'), g(61.8, 85, 9.5),
    { t: 'flood', trig: 79, x0: 60, x1: 101, y0: 2, y1: 19, speed: 1.0 }, hint(76, 86, 'flood'), box(87.2, 91, 10.6, 11), box(92.8, 96.4, 12.1, 12.5), box(98, 101, 13.6, 14), vine(100.5, 14, 6.4), g(101, 118, 20), icefall(117.5, 20, 3.3), g(118, 170, 23),
    spark('10a', 25.6, 7.5), spark('10b', 51.4, 13.4), spark('10c', 89, 13.4)] },

{ name: 'The Whale Road', theme: 'whale',
  intro: 'The sea ice broke in the night. Something underneath was glad of it.',
  cps: [cp(0, 0), cp(36, 0), cp(78, 0), cp(98, 0), cp(153, 0)], exit: { x: 168 },
  ents: [wall(), g(-3, 12, 0), sea(12, 33.4, 0), bed(12, 33.4, 0), ...[14.2, 17.7, 21.2, 24.7, 28.2, 31.4].map(x => floe(x, 0.1)), hint(6, 12, 'floe'), g(33.4, 44, 0),
    sea(44, 76, 0), bed(44, 76, 0), { t: 'whale', x: 49.2, y: 0.55, w: 7, dip: 2, per: 6.4, ph: 0 }, { t: 'whale', x: 59.8, y: 0.55, w: 7, dip: 2, per: 6.4, ph: 2.6 }, { t: 'whale', x: 70.4, y: 0.55, w: 7, dip: 2, per: 6.4, ph: 5.2 }, hint(38, 44, 'whale'), g(75.6, 87, 0),
    crate(82, 0), pool(87, 94.6, 0), bed(87, 94.6, 0), hint(77, 87, 'float'), g(94.6, 101, 0), sea(101, 151, 0), bed(101, 151, 0), { t: 'lift', skin: 'whale', ride: 1, x: 106, y: 0.55, x2: 146.4, y2: 0.55, w: 9, speed: 3.6 }, box(116, 117, -3, 1.5), box(126, 127, -3, 1.6), box(135.4, 136.4, -3, 1.5), hint(97, 101, 'ferry3'), g(150.8, 200, 0),
    spark('11a', 23, 2.6), spark('11b', 65, 3.3), spark('11c', 126.6, 3.6)] },

{ name: 'The Night Market', theme: 'market',
  intro: 'They shut the stalls and left the lanterns up, in case anyone came home.',
  cps: [cp(0, 0), cp(14, 4.4), cp(32, 4.4), cp(62, 4.4), cp(94, 4.4), cp(117, 4.4)], exit: { x: 146 },
  ents: [wall(), g(-3, 12, 0), cap(10, 0, 13.6, 1.3, { always: 1, skin: 'awning', w: 2.6 }), hint(3, 10, 'awning'), g(12, 22, 4.4), g(22, 30, 0), { t: 'shiver', x: 26, y: 0, a: 23, b: 26.6 }, cap(28.4, 0, 13.6, 1.3, { always: 1, skin: 'awning', w: 2.4 }),
    g(30, 66, 4.4), { t: 'wick', id: 'm1', x: 35, y: 4.4, dur: 4.6 }, box(46, 50, 4.4, 9), { t: 'vine', x: 45.5, y: 4.4, h: 4.9, always: 1, skin: 'ladder' }, { t: 'wick', id: 'm2', x: 48, y: 9, dur: 4.6 }, gate(58, 4.4, { all: ['m1', 'm2'], latch: true }), hint(32, 44, 'both2'),
    lift(68, 4.4, 72.6, 4.4), lift(79, 5.4, 76.2, 4.6, { k0: 1, d0: -1 }), lift(82.6, 5.4, 89.6, 4.4), hint(61, 66, 'float2'), g(91.4, 104, 4.4), crumble(105.3, 4.4), crumble(108.1, 4.7), crumble(110.9, 5), crumble(113.7, 4.7), g(115.2, 121, 4.4),
    cap(123.2, 3, 13.4, 1.3, { always: 1, skin: 'awning', w: 2.4 }), cap(128.4, 3, 13.4, 1.3, { always: 1, skin: 'awning', w: 2.4 }), cap(133.6, 3, 13.4, 1.3, { always: 1, skin: 'awning', w: 2.4 }), hint(115, 121, 'awning2'), g(136.4, 180, 5.6),
    spark('12a', 26, 5.6), spark('12b', 48, 11.4), spark('12c', 131, 8.6)] },

{ name: 'The Amber Dunes', theme: 'dunes',
  intro: 'Even the desert froze. The moths slept in the sand and dreamed of one small light.',
  cps: [cp(0, 0), cp(29, 0), cp(58, 0), cp(88, 0), cp(98, 0), cp(151, -0.6)], exit: { x: 164 },
  ents: [wall(), g(-3, 10, 0), { t: 'moth', x: 12.2, x2: 26, y: 0, w: 3.2 }, hint(4, 12, 'moth'), g(27.9, 42, 0), { t: 'belt', x0: 42, x1: 54, y0: -12, y1: 0, v: 2.6 }, g(54, 64.5, 0), gate(47, 0.86, { on: 'q', h: 5.2, slot: 1 }), plate('q', 54.9, 0, 1.8), hint(32, 46, 'belt'),
    { t: 'lens', x: 61.6, y: 0, tx: 75.6, ty: 0.4 }, hint(57, 65, 'lens2'), box(67.2, 69, -1.4, 0), glow(72.6, 0), glow(75.6, 0), glow(78.6, 0), box(82, 83.8, -1.4, 0), g(86.4, 108, 0), crate(90, 0), plate('s', 94.6, 0), { t: 'bridge', x0: 64.5, x1: 86.4, y: -0.02, on: 's' },
    { ...hush(103, 85, 146, 5.6), skin: 'sand' }, hint(99, 107, 'run4'), { t: 'belt', x0: 108, x1: 119, y0: -12, y1: 0, v: 3 }, { t: 'belt', x0: 124.2, x1: 133, y0: -12, y1: -0.6, v: 3 }, { t: 'belt', x0: 138.4, x1: 146, y0: -12, y1: -0.6, v: 3 }, g(146, 200, -0.6),
    spark('13a', 19, 3), spark('13b', 75.6, 2.9), spark('13c', 121.6, 3)] },

{ name: 'The Storm Stair', theme: 'storm',
  intro: 'The old winter went somewhere high to be alone. Marlow could hear it breathing between the thunder.',
  cps: [cp(0, 0), cp(26, 0), cp(51, 4.5), cp(66, 11.6), cp(83, 11.6), cp(122, 13.4), cp(134, 13.6)], exit: { x: 152 },
  ents: [wall(), g(-3, 29, 0), { t: 'bolt', x: 7, y: 0, per: 2.8, ph: 0 }, { t: 'bolt', x: 12, y: 0, per: 2.8, ph: 1.4 }, { t: 'bolt', x: 17, y: 0, per: 2.8, ph: 0 }, { t: 'bolt', x: 22, y: 0, per: 2.8, ph: 1.4 }, hint(-2, 8, 'bolt'),
    wind(28, 50, -4.4, 4.6, 0.42), g(29, 34.6, 1.5), g(37, 42, 3), g(44.4, 63.1, 4.5), hint(26, 34, 'head'), { t: 'sail', x: 58, y: 9.3, r: 4.4, n: 4, om: -0.6, w: 2, torn: 1 }, g(63.3, 92, 11.6), { t: 'bolt', id: 'z', hold: 2.1, x: 73, y: 11.6, per: 5.2, ph: 1 }, gate(79.5, 11.6, { on: 'z' }), hint(66, 76, 'rod'),
    hush(86, 68, 116, 4.0), hint(83, 91, 'run5'), wind(91, 100, 4.6, 1, 1), g(98.2, 104, 12.2), crumble(105.5, 12.2), crumble(108.2, 12.5), crumble(110.9, 12.2), g(112.4, 118.4, 12.2), g(120.6, 126.4, 13.4), rope(129.4, 20.2, 4.9), g(132.4, 200, 13.6), { t: 'bolt', x: 140, y: 13.6, per: 2.6, ph: 0 }, { t: 'bolt', x: 144.5, y: 13.6, per: 2.6, ph: 1.3 },
    spark('14a', 14.5, 2.4), spark('14b', 58, 15.4), spark('14c', 108.2, 15.1)] },

{ name: 'The Last Cold Thing', theme: 'heart',
  intro: 'It had been winter for so long that it had forgotten how to stop.',
  cps: [cp(0, 0), cp(25, 0), cp(50, 0), cp(71, 3), cp(96, 3), cp(134, 3)], exit: { x: 154, furnace: true, heart: true },
  ents: [wall(), g(-3, 12, 0), shade(14, 0), shade(16.7, 0), g(18.4, 31, 0), { t: 'brazier', x: 19.6, y: 0 }, hint(5, 12, 'trap'), { t: 'moth', x: 33, x2: 47.2, y: 0, w: 3.2 }, hint(26, 32, 'moth2'), g(49, 54, 0), g(57.2, 67, 0), icefall(66.5, 0, 3.3), toad(61.5, 0), hint(50, 54, 'toad3'), hint(58, 66, 'icefall'), g(67, 80, 3),
    cap(81.8, 1.8, 13.4), cap(87, 1.8, 13.4), cap(92.2, 1.8, 13.4), g(94.8, 108, 3), wind(107, 118, 4.6, 4.4, 0.5), hint(102, 108, 'gust'), g(114.4, 170, 3), hush(116, 100, 131, 4.2), box(121, 122.4, 3, 4.2), { t: 'ice', x: 127, y: 3, w: 1.4, h: 5 }, hint(150, 157, 'heart'),
    box(166, 190, 3, 26), spark('15a', 15.4, 3), spark('15b', 40, 3), spark('15c', 90, 7.6)] },
];

export const HINTS2 = {
  scale: ['Whatever weighs more goes down. Push the crate on, then hop to the other side', null], scale2: ['Too heavy to rise? The lantern weighs as much as you. Throw it up first', 'throw'], cart: ['Climb aboard. Jump the gaps, duck under the ice', 'down'], crumble: ['Old boards. Do not stand still', null], wick: ['A wick burns for a moment after you leave it. Be quick', null],
  gust: ['Wait for the wind to lift, then jump with it', 'jump'], head: ['Cross while the wind is catching its breath', null], mill: ['Ride the sails', null], mill2: ['Up and over', null],
  brazier: ['A brazier keeps burning on its own. Bright stones stay, dark stones wait for you to throw', 'throw'], lens: ['Leave the lantern by the lens and it shines a long way off', 'act'], fast: ['The basket lights the wicks as it goes. Follow before they burn out', 'act'], choir: ['Three braziers. One of them needs a good arm', 'throw'],
  cap: ['Mushrooms open in the warmth. Jump on one', 'jump'], cap2: ['Keep bouncing', null], toad: ['Toadstones eat light. They are not clever about holes', null], toad2: ['Light the brazier and let it have that one. It is heavy', null], run3: ['That hill just opened its eyes. Run', null], toad3: ['They never do learn about holes', null],
  icefall: ['Warm, it is a waterfall and it will put the lantern out. Throw the light up first, then climb the ice', 'throw'], icefall2: ['Send the lantern ahead, let the river freeze, climb', 'act'], flood: ['The river is waking up. Climb', 'up'],
  floe: ['Thin ice sinks under you. Keep moving', null], whale: ['Wait for a back to rise', null], float: ['Push the crate out while the water is frozen. Then bring the lantern', null], ferry3: ['Step on gently. Jump the ice', 'jump'],
  awning: ['Awnings are good and springy', 'jump'], awning2: ['One, two, three', 'jump'], both2: ['Both lamps must be burning at once', null], float2: ['The parade never stopped', null],
  moth: ['The moth follows the light. Lean the way you want to go', null], moth2: ['An old friend', null], belt: ['The sand is moving. The lantern fits under the gate and you do not', 'act'], lens2: ['Light the far stones, go across, and send back a bridge', 'act'], run4: ['Sandstorm. Run with the current', null],
  bolt: ['Lightning strikes where the ground glows. Wait, then go', null], rod: ['The gate drinks lightning. Stand clear, then run', null], run5: ['It knows you are here. Up', null], trap: ['Throw it past the brazier. If that one catches, the dark stones are gone', 'throw'], heart: ['Give it something warm', 'act'],
};
