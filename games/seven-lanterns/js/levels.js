/* Seven Lanterns - chapters. Every map is ASCII: one character is a 2 m cell.
   . floor   1-9 floor raised by half metres   # solid   x abyss   v spike pit   L lava   ~ water   ^ spike trap   o crumbling tile
   t torch   I column   C checkpoint   k salve   f flares   * secret   m moth   e skitter   W warden   Q caster   p plant   r rubble
   Letters in a room's key are its own things. link: [room, side, offset, room, offset, options] */
(function (root) {
'use strict';
const L = (id, o) => Object.assign({ e: 'lever', id }, o), N = (title, txt, o) => Object.assign({ e: 'note', title, txt }, o), foe = (k, grp, o) => Object.assign({ e: 'foe', k, grp }, o);
const CH = [];

/* 1 ---------------------------------------------------------------- */
CH.push({
  name: 'Frostgate', theme: 'ice', style: 'rock',
  intro: 'Seven lanterns burned under Mount Keld for nine hundred years. Last night all seven went out. Wren Tully is the last lamplighter, and the gate is standing open.',
  goal: 'Find a way through the ice and relight the first lantern.',
  rooms: [
    { n: 'ridge', sky: 1, h: 13, rows: [
      'r..p....r',
      '....S....',
      '.........',
      'p.......p',
      '.N.......',
      '111111111',
      '222222222',
      '333333333',
      '3333333r3',
      '333333333'], key: { S: { e: 'start', yaw: 0 }, N: N('Wren\'s logbook', 'The gate was never locked. Halvard always said a lock only tells people there is something worth taking.\n\nHis boot prints go in. None come out.') } },
    { n: 'crack', b: 1.5, h: 5.5, rows: [
      '....',
      't...',
      '....',
      'xxxx',
      '....',
      '...m',
      '..t.',
      'xxxx',
      'xxxx',
      '....',
      '.C..',
      'k...'] },
    { n: 'shelves', b: 1.5, h: 12, rows: [
      '....t.....',
      '..........',
      '....6666..',
      '....6666..',
      '....6666..',
      '......9999',
      'r.....9999',
      '......9999',
      '.f....999*'], key: { '*': { e: 'secret', u: '9' } } },
    { n: 'hall', b: 3, h: 9, st: 'built', rows: [
      '...I......I...',
      '..............',
      '2..e........t.',
      '22............',
      '22....~~~.....',
      '22....~~~.....',
      '2.............',
      't.........e...',
      '..............',
      '...I..C...I...'], key: {} },
    { n: 'perch', b: 3, h: 11, rows: [
      '##6A6###',
      '..6666.*',
      '..3333.3',
      '.......3',
      '.m....t.',
      '........'], key: { A: L('north', { u: '6' }), '*': { e: 'secret', u: '6' } } },
    { n: 'span', b: 3, h: 7, rows: [
      '......',
      't....t',
      'xxooxx',
      'xxooxx',
      'xxooxx',
      'x....x',
      'x.e..x',
      'xxooxx',
      'xxooxx',
      '......',
      'k.B..t'], key: { B: L('south') } },
    { n: 'shrine', b: 3, h: 9, st: 'built', rows: [
      '..I...I..',
      't........',
      '.........',
      '.....G.Z.',
      '.........',
      '........t',
      '..I...I..'], key: { G: foe('warden', 'g'), Z: { e: 'lantern', needs: 'clear_g' } } }
  ],
  links: [
    ['ridge', 's', 3, 'crack', 1, { y: 1.5, h: 4 }],
    ['crack', 's', 1, 'shelves', 2, { y: 1.5, h: 4 }],
    ['shelves', 'e', 5, 'hall', 3, { y: 6, h: 3.6 }],
    ['hall', 'n', 6, 'perch', 3, { y: 3, h: 4 }],
    ['hall', 's', 7, 'span', 2, { y: 3, h: 4, len: 2 }],
    ['hall', 'e', 4, 'shrine', 2, { y: 3, h: 4.5, len: 2, door: { needs: ['north', 'south'] } }]
  ]
});

/* 2 ---------------------------------------------------------------- */
CH.push({
  name: 'The Hollow Canopy', theme: 'jungle', style: 'rock',
  intro: 'Past the ice the mountain is hollow, and something in the dark has been keeping a forest alive without the sun.',
  goal: 'Two seals open the root door. One hangs high, one lies deep.',
  rooms: [
    { n: 'glade', sky: 1, h: 16, rows: [
      'pp..222..p',
      'p.S.2223.p',
      '.....333..',
      'p........p',
      '...e......',
      'p.......pp',
      '..N..p....',
      'pp......pp'], key: { S: { e: 'start', yaw: .6 }, N: N('Carved in bark', 'The roots drink from the pool and the pool drinks from the rain.\nTake one seal from each and the door will think you belong here.') } },
    { n: 'gorge', sky: 1, h: 18, b: 0, deep: 5, rows: [
      '....p.....',
      '.C........',
      '~~~~~~~~~~',
      '~~~~~~~~~~',
      '~~~*~~~~~~',
      '~~~~~~~~~~',
      '..........',
      'p..m.....p',
      '...666....',
      '...666.k..'], key: { '*': { e: 'secret', u: '~' } } },
    { n: 'court', sky: 1, h: 16, b: 3, rows: [
      'p...........p',
      '.....I.I.....',
      '..e..........',
      '.............',
      't............',
      '......C......',
      '.............',
      '.......e.....',
      '.....I.I.....',
      'p...........p'] },
    { n: 'tower', b: 3, h: 20, rows: [
      '######A##',
      '...999a99',
      '...999999',
      '...66....',
      '...66....',
      '...33..m.',
      't..33....',
      '.........',
      '..p......'], key: { a: { u: '.', h: 6, c: 20 }, A: { e: 'item', id: 'leaf', name: 'Leaf Seal', u: '.', h: 6 } } },
    { n: 'sink', b: 3, h: 9, deep: 7, rows: [
      '.........',
      't.......t',
      '..~~~~~..',
      '..~~~~~..',
      '..~~B~~..',
      '..~~~~~..',
      '..~~~~~..',
      '.p.....p.'], key: { B: { e: 'item', id: 'rain', name: 'Rain Seal', u: '~' } } },
    { n: 'gate', b: 3, h: 8, rows: [
      't......',
      '.......',
      'P.....R',
      '.......',
      'k.....t'], key: { P: { e: 'lock', need: 'leaf', name: 'Leaf Seal', id: 'leafin' }, R: { e: 'lock', need: 'rain', name: 'Rain Seal', id: 'rainin' } } },
    { n: 'ravine', sky: 1, h: 15, b: 3, rows: [
      'p.....p',
      '.......',
      'xxxxxxx',
      'xxxbxxx',
      'xxxbxxx',
      'xxxbxxx',
      'xxxbxxx',
      '...g...',
      '.f.....',
      '..C....'], key: { b: { e: 'bridge', u: 'x', needs: 'gong' }, g: { e: 'target', id: 'gong' } } },
    { n: 'grove', sky: 1, h: 16, b: 3, rows: [
      'pp......pp',
      'p........p',
      '....G.....',
      '..g....g..',
      '....22....',
      '...2222...',
      '...2Z22...',
      'p..2222..p',
      'pp......pp'], key: { G: foe('warden', 'g'), g: foe('skitter', 'g'), Z: { e: 'lantern', u: '2', needs: 'clear_g' } } }
  ],
  links: [
    ['glade', 's', 4, 'gorge', 4, { h: 5 }],
    ['gorge', 's', 3, 'court', 5, { y: 3, h: 6 }],
    ['court', 'w', 4, 'tower', 6, { y: 3, h: 5, len: 2 }],
    ['court', 'e', 4, 'sink', 0, { y: 3, h: 5, len: 2 }],
    ['court', 's', 6, 'gate', 3, { y: 3, h: 4 }],
    ['gate', 's', 2, 'ravine', 2, { y: 3, h: 4.5, len: 2, door: { needs: ['leafin', 'rainin'] } }],
    ['ravine', 's', 3, 'grove', 4, { y: 3, h: 5 }]
  ]
});

/* 3 ---------------------------------------------------------------- */
CH.push({
  name: 'Counterweight Halls', theme: 'stone', style: 'built',
  intro: 'The first lamplighters did not trust thieves, and they trusted each other even less. Everything in these halls moves when something else does.',
  goal: 'Balance three weights to raise the great door.',
  rooms: [
    { n: 'porch', h: 7, rows: [
      't....t',
      '..S...',
      '......',
      '.N....',
      '......'], key: { S: { e: 'start', yaw: 0 }, N: N('Mason\'s tally', 'Blades swing on a two-count. Darts breathe out on a slow two.\nWalk like you are owed money: never run, never stop.') } },
    { n: 'blades', h: 7, rows: [
      '...',
      't..',
      '.a.',
      '...',
      '.b.',
      '..t',
      '.a.',
      '...',
      'k..'], key: { a: { e: 'blade', ax: 'x' }, b: { e: 'blade', ax: 'x', ph: .5 } } },
    { n: 'hub', h: 11, rows: [
      't...I....I...t',
      '..............',
      '..............',
      'I............I',
      '......22......',
      '.....2222.....',
      '.....2222.....',
      '......22......',
      'I............I',
      '..C...........',
      '.....e....e...',
      't...I....I...t'] },
    { n: 'weights', h: 8, rows: [
      't.......t',
      '.........',
      '..B...H..',
      '.........',
      '....k....',
      '.........'], key: { B: { e: 'block', rail: [[1, 0], [2, 0], [3, 0], [4, 0]] }, H: { e: 'plate', id: 'w1', hold: 1 } } },
    { n: 'spikes', h: 6, rows: [
      't..^^..^^...',
      '...^^..^^..A',
      '...^^..^^...'], key: { A: L('w2') } },
    { n: 'timer', h: 8, rows: [
      't........t',
      '..........',
      '.A........',
      '..........',
      '....vvvv..',
      '....vvvv..'], key: { A: L('quick', { time: 11 }) } },
    { n: 'vault', h: 8, rows: [
      '..t...',
      '...m..',
      '.B..*.',
      '......'], key: { B: L('w3') } },
    { n: 'run', h: 6, st: 'rock', b: 0, rows: [
      'O.T.........vv.....',
      'O.T.........vv...t.',
      'O.T.........vv.....'], key: { O: { e: 'boulder', d: 'e', len: 11, on: 'roll', up: 0 }, T: { e: 'trig', id: 'roll', say: 'Run!' } } },
    { n: 'darts', h: 6, rows: [
      '..d..d..',
      '........',
      '........',
      '...d..d.'], key: { d: { e: 'dart' } } },
    { n: 'keeper', h: 11, rows: [
      't..I...I..t',
      '...........',
      '.....C.....',
      'I.........I',
      '..G.....G..',
      '...........',
      '....222....',
      '....2Z2....',
      't...222...t'], key: { G: foe('warden', 'g'), Z: { e: 'lantern', u: '2', needs: 'clear_g' } } }
  ],
  links: [
    ['porch', 's', 2, 'blades', 0, { h: 4, w: 2 }],
    ['blades', 's', 0, 'hub', 6, { h: 4 }],
    ['hub', 'w', 1, 'weights', 2, { h: 4, len: 2 }],
    ['hub', 'e', 1, 'spikes', 0, { h: 4, len: 2 }],
    ['hub', 'w', 9, 'timer', 1, { h: 4, len: 2 }],
    ['timer', 's', 0, 'vault', 1, { h: 4, door: { needs: ['quick|w3'] } }],
    ['hub', 's', 6, 'run', 1, { h: 4.5, len: 2, door: { needs: ['w1', 'w2', 'w3'] } }],
    ['run', 'e', 0, 'darts', 1, { h: 4 }],
    ['darts', 'e', 1, 'keeper', 1, { h: 4 }]
  ]
});

/* 4 ---------------------------------------------------------------- */
CH.push({
  name: 'The Drowned Cistern', theme: 'cistern', style: 'built',
  intro: 'Below the halls the builders stored a lake. It has had nine centuries to learn the shape of every room.',
  goal: 'Use the sluices to move the water, and hold your breath.',
  pools: { main: { y: 3.7, alt: -3.2, on: 'drain' }, deep: { y: -1.3 } },
  rooms: [
    { n: 'landing', b: 4, h: 7, rows: [
      't.....t',
      '..S....',
      '.......',
      '.N..C..',
      '.......'], key: { S: { e: 'start', yaw: 0 }, N: N('Water-stained ledger', 'Sluice on the east ledge drains the great tank.\nThe low door is only good when the tank is dry.\nMind the eels. They have been here longer than the paint.') } },
    { n: 'tank', b: 4, h: 9, deep: 8, pool: 'main', rows: [
      '......................',
      '..~~~~~~~~~~~~~~~321..',
      't.~~~~~~~~~~~~~~~~~~.t',
      '..~~~~~I~~~~~~I~~~~~..',
      '..~~~~~~~E~~~~~~~~~~..',
      '..~~~~~~~~~~~~~~~~~~.A',
      '..~~~~~I~~~~~~I~~~~~..',
      't.~~~~~~~~~~~~~~~~~~.t',
      'aa~~~~~~~~~~~~~~~~~~..',
      'bb~~~*~~~~~~~~~~~~~~k.'], key: {
        A: L('drain', { toggle: 1 }), I: { e: 'column', u: '~' }, E: foe('eel', null, { u: '~', up: 3 }), '*': { e: 'secret', u: '~' },
        1: { u: '~', dy: 2 }, 2: { u: '~', dy: 4 }, 3: { u: '~', dy: 6 }, a: { u: '~' }, b: { u: '~' } } },
    { n: 'tunnel', b: -4, h: 2.4, pool: 'main', rows: [
      '...',
      '...',
      '...',
      '...',
      '...'], key: { '.': { u: '.', pool: 'main' } } },
    { n: 'bell', b: -4, h: 13, pool: 'main', rows: [
      '......',
      '......',
      '......',
      '......',
      '##BB##',
      '##KB##'], key: { '.': { u: '.', pool: 'main' }, B: { u: '.', h: 8 }, K: { e: 'item', id: 'crank', name: 'Sluice Crank', u: '.', h: 8 } } },
    { n: 'lowdoor', b: -4, h: 6, rows: [
      't.....',
      '..C...',
      '......',
      'P.....',
      '......'], key: { P: { e: 'lock', need: 'crank', name: 'Sluice Crank', id: 'cranked' } } },
    { n: 'siphon', b: -1, h: 7, pool: 'deep', deep: 5, rows: [
      '....~~~~~~',
      't...~~~~~~',
      '....~~~~~~',
      '....~~~E~~'], key: { E: foe('eel', null, { u: '~', up: 2 }) } },
    { n: 'duct', b: -6, h: 2.6, pool: 'deep', rows: [
      '.......',
      '.......'], key: { '.': { u: '.', pool: 'deep' } } },
    { n: 'grotto', b: -1, h: 10, pool: 'deep', deep: 5, st: 'rock', rows: [
      '~~~~......',
      '~~~~..e...',
      '~~~~....t.',
      '~~~~..e...',
      '~~~~....C.',
      '~~~~......'], key: {} },
    { n: 'altar', b: -1, h: 10, rows: [
      't..I...I..t',
      '...........',
      '..q.....q..',
      '....~~~....',
      '....~~~....',
      '...........',
      'I....Z....I',
      't.........t'], key: { q: foe('caster', 'g'), Z: { e: 'lantern', needs: 'clear_g' }, '~': { u: '~', dy: 3 } } }
  ],
  links: [
    ['landing', 's', 2, 'tank', 4, { y: 4, h: 4 }],
    ['tank', 'w', 8, 'tunnel', 2, { y: -4, h: 2.4, pool: 'main' }],
    ['tunnel', 'w', 2, 'bell', 1, { y: -4, h: 2.4, pool: 'main' }],
    ['tank', 's', 11, 'lowdoor', 2, { y: -4, h: 2.4, pool: 'main', door: { needs: ['drain'] } }],
    ['lowdoor', 's', 2, 'siphon', 1, { y: -4, h: 6, len: 2, door: { needs: ['cranked'] } }],
    ['siphon', 'e', 1, 'duct', 0, { y: -6, h: 2.6, pool: 'deep' }],
    ['duct', 'e', 0, 'grotto', 2, { y: -6, h: 2.6, pool: 'deep' }],
    ['grotto', 'e', 2, 'altar', 3, { y: -1, h: 4 }]
  ]
});

/* 5 ---------------------------------------------------------------- */
CH.push({
  name: 'Court of Dials', theme: 'sand', style: 'built',
  intro: 'Sand has no business this deep. The builders carried it down by the basket so that the dead could keep time.',
  goal: 'Read the walls. Set the four dials. Wake the court.',
  rooms: [
    { n: 'dune', h: 9, rows: [
      't..222..t',
      '...222...',
      '..S......',
      '.........',
      '......N..',
      'u.......u'], key: { S: { e: 'start', yaw: 0 }, N: N('Halvard\'s hand', 'Wren, if you came anyway: the dials want what each side room shows on its far wall. North-west, north-east, south-west, south-east.\n\nI did not leave the lanterns. I was asked to put them out.') } },
    { n: 'court', h: 13, rows: [
      't...I.....I...t',
      '...............',
      '..1.........2..',
      '...............',
      'I.............I',
      '......222......',
      '......2C2......',
      '......222......',
      'I.............I',
      '...............',
      '..3.........4..',
      '.......e.......',
      't...I.....I...t'], key: {
        1: { e: 'dial', id: 'd1', sol: 2, face: 'w' }, 2: { e: 'dial', id: 'd2', sol: 1, face: 'e' }, 3: { e: 'dial', id: 'd3', sol: 3, face: 'w' }, 4: { e: 'dial', id: 'd4', sol: 2, face: 'e' }, C: { e: 'check', u: '2' } } },
    { n: 'nw', h: 8, rows: [
      'g.....t',
      '...Q...',
      '.......',
      'k......'], key: { g: { e: 'glyph', v: 2, face: 'w' } } },
    { n: 'ne', h: 8, rows: [
      '.xxxxxx..',
      '.xooxoo.g',
      '.xxxoxx..',
      't.xxxxx..'], key: { g: { e: 'glyph', v: 1, face: 'e' } } },
    { n: 'sw', h: 8, rows: [
      't.^^.^^..',
      '..^^.^^.g',
      '..^^.^^..'].map(s => [...s].reverse().join('')), key: { g: { e: 'glyph', v: 3, face: 'w' } } },
    { n: 'se', h: 10, rows: [
      '...666..',
      '...666.g',
      'm..666..',
      '........',
      't......f'], key: { g: { e: 'glyph', v: 2, face: 'e' } } },
    { n: 'choir', h: 9, rows: [
      't.......t',
      '...n.....',
      '.a.b.c.d.',
      '.........',
      '.........',
      'u...C...u'], key: {
        a: { e: 'brazier', seq: 'choir', ord: 3 }, b: { e: 'brazier', seq: 'choir', ord: 1 }, c: { e: 'brazier', seq: 'choir', ord: 4 }, d: { e: 'brazier', seq: 'choir', ord: 2 },
        n: N('The choir stone', 'Four singers stand in a row.\nThe second woke first, and woke the last.\nThe first answered them.\nThe third had overslept.') } },
    { n: 'dunesea', h: 12, rows: [
      '...xxxxxxxx....',
      '...xxxxxxxx....',
      '...PxxxxRxx..t.',
      '...xxxxxxxx....',
      't..xxxxxxxx.*..'], key: { P: { e: 'plat', u: 'x', to: [3, 0], T: 9 }, R: { e: 'plat', u: 'x', to: [2, 0], T: 7, ph: .5 } } },
    { n: 'throne', h: 13, rows: [
      't...I...I...t',
      '.............',
      '..q.......q..',
      '.............',
      'I.....G.....I',
      '.............',
      '.....222.....',
      '.....2Z2.....',
      't....222....t'], key: { G: foe('warden', 'g', { big: 1 }), q: foe('caster', 'g'), Z: { e: 'lantern', u: '2', needs: 'clear_g' } } }
  ],
  links: [
    ['dune', 's', 3, 'court', 6, { h: 5 }],
    ['court', 'w', 1, 'nw', 1, { h: 4 }],
    ['court', 'e', 1, 'ne', 0, { h: 4, w: 1, len: 1 }],
    ['court', 'w', 9, 'sw', 0, { h: 4 }],
    ['court', 'e', 9, 'se', 2, { h: 4 }],
    ['court', 's', 6, 'choir', 3, { h: 5, len: 2, door: { needs: ['d1', 'd2', 'd3', 'd4'] } }],
    ['choir', 's', 3, 'dunesea', 0, { h: 5, len: 2, door: { needs: ['choir'] } }],
    ['dunesea', 'e', 1, 'throne', 1, { h: 5 }]
  ]
});

/* 6 ---------------------------------------------------------------- */
CH.push({
  name: 'The Ashworks', theme: 'lava', style: 'rock',
  intro: 'The lanterns were cast here, in the mountain\'s own fire. Nobody ever came back up to say how the fire was made to stop.',
  goal: 'Cross the foundry and wake the three bellows.',
  rooms: [
    { n: 'slag', h: 9, rows: [
      't.....r',
      '..S....',
      '.......',
      'LLLLLLL',
      '..N....',
      '.....e.',
      'LL...LL',
      'LLLLLLL',
      '.......',
      '.C....t'], key: { S: { e: 'start', yaw: 0 }, N: N('Founder\'s mark', 'Three bellows breathe for the great crucible. Wake them and the bridge will rise.\n\nBeneath it, scratched later in Halvard\'s hand: it is not a mountain, Wren. It is asleep.') } },
    { n: 'foundry', h: 14, rows: [
      '......LLLL......',
      't.....LLLL.....t',
      '......LLLL......',
      '...LLLLLLLLLL...',
      '...LLL1111LLL...',
      '.......C1.......',
      '...LLL1111LLL...',
      '...LLLLLLLLLL...',
      '......LbbL......',
      't.....LbbL.....t',
      '......LbbL......'], key: { b: { e: 'bridge', u: 'L', needs: ['b1', 'b2', 'b3'] }, C: { e: 'check', u: '1' } } },
    { n: 'jets', h: 7, rows: [
      '..........t',
      'f..j..i..A.',
      '...i..j....'], key: { j: { e: 'flame' }, i: { e: 'flame', ph: .5 }, A: L('b1', { face: 'n' }) } },
    { n: 'rafts', h: 10, rows: [
      '..LLLLLLLL..',
      't.LLLLLLLL..',
      '..PLLLLLLL.A',
      '..LLLLLLLL..',
      '..LLLLLLL*k.'], key: { P: { e: 'plat', u: 'L', to: [7, 0], T: 11 }, A: L('b2') } },
    { n: 'chimney', h: 20, rows: [
      't.........',
      '..........',
      '....LLLLL.',
      '...VL666L.',
      '....L666L.',
      '....L66AL.',
      '....LLLLL.'], key: { V: { e: 'plat', u: '.', to: [0, 0, 5.8], T: 8, up: .4 }, 6: { u: '.', h: 6 }, A: L('b3', { u: '.', h: 6, face: 's' }) } },
    { n: 'crucible', h: 14, rows: [
      't..........t',
      '............',
      '..LL....LL..',
      '..LL.G..LL..',
      '.....q..q...',
      '..LL....LL..',
      '..LL.Z..LL..',
      '............',
      't..........t'], key: { G: foe('warden', 'g', { big: 1 }), q: foe('skitter', 'g'), Z: { e: 'lantern', needs: 'clear_g' } } }
  ],
  links: [
    ['slag', 's', 2, 'foundry', 1, { h: 5 }],
    ['foundry', 'w', 5, 'jets', 1, { h: 4, w: 1 }],
    ['foundry', 'e', 1, 'rafts', 2, { h: 4, w: 1, len: 2 }],
    ['foundry', 'e', 9, 'chimney', 1, { h: 4, w: 2, len: 2 }],
    ['foundry', 's', 7, 'crucible', 5, { h: 5, len: 2, door: { needs: ['b1', 'b2', 'b3'] } }]
  ]
});

/* 7 ---------------------------------------------------------------- */
CH.push({
  name: 'The Red Heart', theme: 'heart', style: 'rock',
  intro: 'The rock is warm here, and it gives a little underfoot. The seventh lantern was never meant to light a room. It was meant to be watched.',
  goal: 'Reach the seventh lantern, whatever is holding it.',
  rooms: [
    { n: 'throat', h: 8, rows: [
      '..t..',
      '..S..',
      '.....',
      'xxxxx',
      '.....',
      '.o.o.',
      'xoxox',
      'xoxox',
      '.....',
      '.C...'], key: { S: { e: 'start', yaw: 0 }, o: { e: 'crumble', u: 'x' } } },
    { n: 'valves', h: 11, rows: [
      't.........t',
      '...........',
      '...e...e...',
      '...........',
      '.....1.....',
      '...........',
      '...........',
      'k....C....f',
      't.........t'] },
    { n: 'left', h: 7, rows: [
      't..a..^b^..',
      'A..........',
      '...a..^b^..'], key: { a: { e: 'flame' }, b: { e: 'flame', ph: .5 }, A: L('v1') } },
    { n: 'right', h: 9, deep: 5, rows: [
      '...~~~~~22',
      '..t~~~~~2A',
      '...~~E~~22'], key: { A: L('v2', { u: '2' }), E: foe('eel', null, { u: '~', up: 2 }) } },
    { n: 'spine', h: 13, rows: [
      '.....',
      't....',
      'xxxxx',
      'xxPxx',
      'xxxxx',
      'xxxxx',
      'xxxxx',
      '.....',
      '..m..',
      '66666',
      '66666',
      '6.W.6',
      '66666',
      '6*666'], key: { P: { e: 'plat', u: 'x', to: [0, 3], T: 8 }, W: { e: 'foe', k: 'caster', u: '6' }, '.': { u: '.' }, '*': { e: 'secret', u: '6' } } },
    { n: 'eve', b: 3, h: 7, rows: [
      't.....t',
      '...N...',
      '.k.C.f.',
      '.......'], key: { N: N('The last page', 'It dreams, and the lanterns are its eyes. Seven lights to keep it looking inward.\n\nIt asked me, very politely, for a little dark. I am so tired, Wren, and it is so polite.\n\nDo not let me talk to you.') } },
    { n: 'heart', b: 0, h: 16, rows: [
      '####.........####',
      '##......T......##',
      '#...............#',
      '#...k.......k...#',
      '..................'.slice(0, 17),
      '...a.........b...',
      '.................',
      '.................',
      '........X........',
      '.................',
      '...h.........h...',
      '.................',
      '........c........',
      '#...f.......f...#',
      '#.......Z.......#',
      '##.............##',
      '####.........####'], key: {
        T: { e: 'trig', id: 'arena', r: 9, say: 'The armour drinks your sparks. Light a pyre to open it.' }, X: { e: 'foe', k: 'boss' },
        a: { e: 'brazier', seq: 'pyre' }, b: { e: 'brazier', seq: 'pyre' }, c: { e: 'brazier', seq: 'pyre' },
        h: { e: 'foe', k: 'moth', grp: 'adds1', hidden: true }, Z: { e: 'lantern', needs: 'bossdead' } } }
  ],
  links: [
    ['throat', 's', 2, 'valves', 5, { h: 4 }],
    ['valves', 'w', 3, 'left', 1, { h: 4, w: 1 }],
    ['valves', 'e', 3, 'right', 1, { h: 4, w: 1 }],
    ['valves', 's', 5, 'spine', 2, { h: 4.5, len: 2, w: 1, door: { needs: ['v1', 'v2'] } }],
    ['spine', 's', 2, 'eve', 3, { y: 3, h: 4 }],
    ['eve', 's', 3, 'heart', 7, { y: 3, h: 4, len: 2 }]
  ]
});

root.CHAPTERS = CH;
root.ENDING = 'The seventh lantern catches. Far below, something enormous sighs, turns over, and goes back to its dream.\n\nHalvard\'s coat is lying by the last pyre, neatly folded, the way he always left it. Wren takes his place by the light. Someone has to stay up.';
})(typeof window !== 'undefined' ? window : globalThis);
