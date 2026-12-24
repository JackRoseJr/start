// Theme, story, worlds, overworld nodes and animated cutscene scripts. Coordinates are in painting space (1920x1080).
const STORY = (() => {
  const WORLDS = [null,
    { id: 1, name: 'Saturday Market', blurb: 'Awnings, fruit stalls and bunting. Colour starts here.', music: 1, bossName: 'Big Smudge', hue: '#C9573F' },
    { id: 2, name: 'Harbour at Dawn', blurb: 'Gulls, crumbling planks and a very grumpy captain.', music: 2, bossName: 'Captain Smudge', hue: '#4E8FB0' },
    { id: 3, name: 'Rooftops', blurb: 'Chimney pots and updrafts. Double jump unlocked!', music: 3, bossName: 'Smoke Blot', hue: '#E9A23B' },
    { id: 4, name: 'Winter Market', blurb: 'Ice, icicles and lantern light.', music: 4, bossName: 'Frost Blot', hue: '#7FA8C0' },
    { id: 5, name: 'The Margin', blurb: 'The gutter of the book. Dash unlocked!', music: 5, bossName: 'The Blot', hue: '#6E6492' }];
  const OW = [null,
    [[200, 780], [520, 640], [860, 770], [1180, 540], [1480, 720], [1750, 400]],
    [[180, 440], [480, 620], [820, 450], [1120, 700], [1440, 540], [1760, 740]],
    [[200, 800], [520, 580], [780, 740], [1100, 480], [1420, 640], [1740, 440]],
    [[180, 660], [500, 800], [840, 580], [1160, 760], [1480, 540], [1760, 660]],
    [[200, 560], [540, 740], [860, 560], [1180, 740], [1500, 560], [1760, 720]]];
  const N = (who, text) => ({ who, text });
  // shot: bg painting, dur (s), cam {a:[cx,cy,zoom], b:[cx,cy,zoom]}, bloom {mode:'in'|'drain', cx, cy, t0, t1}, actors, cap, sfx
  const A = (emo, x, y, s = 1.5, o = {}) => Object.assign({ emo, x, y, s }, o);
  const PEN = (x, y, s = 1.2, st = 'talk') => ({ penny: st, x, y, s });
  const BLOT = (x, y, s = .8, st = 'boss_blot_0') => ({ spr: st, x, y, s });
  const CUTS = {
    prologue: [
      { bg: 'cs_desk', dur: 6.5, cam: { a: [960, 540, 1], b: [1080, 700, 1.45] }, cap: N('n', 'Maren painted the whole market in a single week, and every page of her sketchbook was bursting with colour.') },
      { bg: 'cs_desk', dur: 5, cam: { a: [1080, 700, 1.45], b: [1600, 690, 2.2] }, bloom: { mode: 'drain', t0: .3, t1: .95 }, sfx: [[.9, 'splash']], cap: N('n', 'Then — splash! A jar of water tipped over, and the colour ran away.') },
      { bg: 'cs_gutter', dur: 7, cam: { a: [960, 520, 1.05], b: [960, 650, 1.6] }, actors: [BLOT(960, 760, .85)], cap: N('n', 'Down in the gutter of the book, the runaway ink pooled into Maren’s very first blot. It was lonely. And it was hungry for colour.') },
      { bg: 'cs_desk', dur: 6, cam: { a: [300, 700, 2.6], b: [300, 690, 2.6] }, actors: [A('sleepy', 280, 770, 1.7), PEN(430, 790, 1.1, 'idle')], cap: N('n', 'In the pencil case, one last pigment stirred. Dab: terracotta, small and very stubborn.') },
      { bg: 'cs_desk', dur: 6.5, cam: { a: [320, 690, 2.6], b: [340, 690, 2.4] }, actors: [A('determined', 280, 770, 1.7), PEN(430, 790, 1.1, 'talk')], sfx: [[.3, 'ck']], cap: N('p', '“Psst! The book needs you, Dab. Page by page, let’s bring the colour home.”') },
    ],
    after1: [
      { bg: 'ow1', dur: 6, cam: { a: [960, 540, 1], b: [1100, 560, 1.15] }, bloom: { mode: 'in', cx: 1000, cy: 560, t0: .05, t1: .85 }, sfx: [[.4, 'calm']], cap: N('n', 'Big Smudge burst into a bloom of marigolds, and the whole market blushed back to life.') },
      { bg: 'cs_gutter', dur: 7, cam: { a: [1100, 600, 1.4], b: [1250, 700, 1.7] }, actors: [BLOT(1380, 780, .5, 'boss_blot_1'), A('proud', 560, 860, 1.6), PEN(780, 850, 1.3, 'talk')], cap: N('p', '“Did you see it? Something was watching us from the gutter… it looked hungry.”') },
    ],
    after2: [
      { bg: 'ow2', dur: 6, cam: { a: [960, 540, 1], b: [900, 520, 1.15] }, bloom: { mode: 'in', cx: 900, cy: 560, t0: .05, t1: .85 }, sfx: [[.4, 'calm']], cap: N('n', 'Captain Smudge sailed off in a boat of lilies, and the harbour woke in warm dawn colours.') },
      { bg: 'cs_gutter', dur: 7, cam: { a: [1000, 600, 1.4], b: [1180, 700, 1.8] }, actors: [BLOT(1200, 790, .65, 'boss_blot_0'), A('confused', 540, 860, 1.6), PEN(800, 850, 1.3, 'tilt')], cap: N('p', '“Every smudge we pop gets sadder, Dab. I think they’re all the same ink. Maren’s first mistake.”') },
    ],
    after3: [
      { bg: 'ow3', dur: 6, cam: { a: [960, 540, 1], b: [1100, 520, 1.15] }, bloom: { mode: 'in', cx: 1100, cy: 520, t0: .05, t1: .85 }, sfx: [[.4, 'calm']], cap: N('n', 'Smoke Blot puffed into a hundred paper doves, and the rooftops glowed like a sunset.') },
      { bg: 'cs_gutter', dur: 7, cam: { a: [1000, 640, 1.6], b: [1100, 720, 2] }, actors: [BLOT(1180, 800, .8, 'boss_blot_1'), A('sad', 560, 880, 1.6), PEN(800, 860, 1.2, 'idle')], cap: N('n', 'Even the Blot looked a little tearful, its ink dripping slowly into the margin.') },
    ],
    after4: [
      { bg: 'ow4', dur: 6, cam: { a: [960, 540, 1], b: [800, 560, 1.15] }, bloom: { mode: 'in', cx: 820, cy: 560, t0: .05, t1: .85 }, sfx: [[.4, 'calm']], cap: N('n', 'Frost Blot melted into snowdrops, and the winter market shone with lantern light.') },
      { bg: 'cs_gutter', dur: 7, cam: { a: [1000, 600, 1.3], b: [1000, 620, 1.9] }, actors: [BLOT(1120, 800, .9, 'boss_blot_0'), A('determined', 520, 880, 1.7), PEN(790, 870, 1.3, 'talk')], cap: N('p', '“Only the Margin is left. And whatever is waiting there. Be gentle, Dab.”') },
    ],
    finale: [
      { bg: 'ow5', dur: 7, cam: { a: [1100, 560, 1.4], b: [1100, 560, 1.8] }, actors: [BLOT(1000, 700, 1.2, 'boss_blot_calm'), A('love', 600, 740, 1.8)], bloom: { mode: 'in', cx: 1000, cy: 640, t0: .25, t1: .95 }, sfx: [[.3, 'calm']], cap: N('n', 'Dab didn’t stomp again. He sat down beside the Blot and shared a little of his terracotta.') },
      { bg: 'cs_gutter', dur: 7, cam: { a: [960, 640, 1.5], b: [960, 640, 2] }, actors: [BLOT(1020, 820, 1.1, 'boss_blot_calm'), A('happy', 640, 880, 1.8), PEN(860, 860, 1.3, 'talk')], bloom: { mode: 'in', cx: 960, cy: 700, t0: .1, t1: .8 }, cap: N('p', '“It only ever wanted a friend, and a colour of its own.”') },
    ],
    epilogue: [
      { bg: 'cs_desk_day', dur: 7, cam: { a: [960, 540, 1], b: [1000, 760, 1.35] }, bloom: { mode: 'in', cx: 1000, cy: 800, t0: .0, t1: .9 }, cap: N('n', 'In the morning Maren opened her sketchbook and gasped. Every page was glowing.') },
      { bg: 'cs_endpage', dur: 8, cam: { a: [960, 540, 1], b: [1200, 760, 1.6] }, actors: [BLOT(1240, 840, .5, 'boss_blot_calm'), A('happy', 1060, 850, 1.0)], bloom: { mode: 'in', cx: 1150, cy: 800, t0: .1, t1: .8 }, cap: N('n', 'And in the margin of the last page there was a brand-new doodle: a small pigment and a big blot, side by side.') },
      { bg: 'cs_cover', dur: 6, cam: { a: [960, 540, 1], b: [960, 540, 1.05] }, end: true, cap: N('n', 'THE END — thank you for painting!') },
    ],
  };
  return { WORLDS, OW, CUTS };
})();
if (typeof module !== 'undefined') module.exports = STORY;
