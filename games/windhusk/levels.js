// 75 stages, 96 ways out. Each line: id, name, look, creatures, difficulty, recipe.
// '|' starts a new room, '##' a hidden side room, '@name' its look.
const L = (id, name, th, foes, d, seq, o = {}) => ({ id, name, th, foes, d, seq, r: +id[0], ...o });
export const LEVELS = [
  // 1 — Flower Veld
  L('1-1', 'First Breeze', 'veld', 't4c1', .05, 'flat:14 nests:4 hill:3 flat:14 bumps:3 stumps:2 pits:2 cp ledges flat:14 hill:4 nests:5 pits:2 bumps:3 goal'),
  L('1-2', 'Burrow Banks', 'veld', 't3c2C1', .1, 'hill:3 stumps:3 flat:12 nests:5 bumps:4 pits:2 | @cave flat:10 drips:3 bats:2 pits:2 flat:8 | @veld ledges cp stumps:3 hill:4 pits:3 flat:14 bumps:3 goal'),
  L('1-3', 'Stepping Stones', 'coast', 't3c2h1', .1, 'flat:10 bobs:3 nests:4 bobs:4 hill:3 cp flat:12 bobs:4 ledges bobs:5 flat:10 lifts:1 bumps:3 goal'),
  L('1-4', 'Old Weaver Tree', 'veld', 't2c2q1h1', .15, 'nests:6 vinewall:7 flat:12 ledges pits:3 lifts:1 cp swing:2 nests:5 drop:4 vinewall:8 flat:12 hill:4 ledges goal'),
  L('1-D', 'The Amber Drum', 'cave', 't2c1', .1, 'flat:12 drips:3 flat:10 lifts:1 bumps:2 drum:1', { n: 5 }),
  L('1-K', 'Dawn Keep', 'keep', 'k1C2t1', .15, 'flat:10 net:12 crush:2 flat:10 lava:2 lifts:1 | wheels:1 crush:2 cp mauls:1 flat:10 jets:2 lava:3 flat:8 | boss:leap.1.1.3'),
  // 2 — Goldgrass Reach
  L('2-1', 'Long Grass', 'gold', 't2c2C1q1', .15, 'flat:16 hill:4 nests:5 ramrun pits:2 hidden:burrow cp bumps:4 ledges hill:5 pits:3 flat:14 stumps:3 goal ## @cave flat:10 drips:3 lifts:1 bats:2 sgoal'),
  L('2-2', 'Under the Reach', 'cave', 't2C2g1b1', .2, 'flat:12 bats:3 drips:3 pits:2 bumps:4 lifts:1 cp vinewall:7 flat:10 hidden:under bats:3 drop:4 drips:4 pits:3 crumble:4 flat:10 goal ## @crystal flat:10 bats:2 vinewall:7 drips:3 sgoal'),
  L('2-3', 'Whirligig Meadow', 'gold', 'q2c1C1h1', .25, 'flat:10 ferris track:24 flat:10 nests:4 swing:2 cp ferris lifts:2 track:28 flat:12 ferris hill:3 goal'),
  L('2-4', 'Termite Towers', 'gold', 't2w1C1h1', .3, 'terrace:4 pillars:4 flat:12 spring:7 nests:4 pillars:5 cp terrace:3 lifts:1 pits:3 spring:8 ledges flat:10 pillars:4 goal'),
  L('2-E', 'The Listening House', 'hall', 'e2C1', .25, 'echo:3 loft:1 hidden:door flat:10 echo:3 | echo:2 ring loft:2 cp echo:4 flat:10 | @gold,night flat:8 goal ## @hall loft:1 echo:3 ring flat:8 sgoal'),
  L('2-F', 'The Deep Ford', 'lake', 'b1', .2, 'swim:6 cp swim:5 hidden:under swim:4 flat:8 goal ## @deep flat:8 swim:4 sgoal', { n: 14 }),
  L('2-G', 'Gale Practice', 'gold', 'q2t1c1', .25, 'coat:gale draft:8 pits:3 islands:4 draft:9 cp lifts:1 islands:4 flat:10 draft:8 pits:3 goal', { coat: 'gale' }),
  L('2-H', 'House of Shells', 'hall', 'e2k1', .3, 'loft:2 echo:3 | ring flat:10 bigecho loft:1 cp echo:3 | @gold,night flat:8 goal'),
  L('2-D', 'The Jade Drum', 'cave', 't2b1', .25, 'drips:4 flat:8 crumble:4 bats:2 drum:2', { n: 5 }),
  L('2-R', "Nobody's Garden", 'veld', 't1', .05, 'coat:ember nests:6 coat:gale nests:6 ledges goal', { n: 3 }),
  L('2-K', 'Rain Keep', 'keep', 'k2C2s1', .3, 'flat:8 crush:3 vinewall:8 net:14 flat:8 | @keep tower:46 | flat:8 mauls:2 cp jets:3 wheels:1 lava:3 crush:2 flat:8 | boss:roll.2.1.3'),
  // 3 — The Underkloof
  L('3-1', 'Dripstone Way', 'cave', 't1C2g1b1', .3, 'flat:10 drips:5 bats:3 lava:2 bumps:4 hidden:brit pits:3 cp net:14 drips:4 flat:10 lifts:2 bats:3 hill:3 goal ## @cave flat:8 crumble:5 drips:3 sgoal'),
  L('3-2', 'Lamplit Mile', 'crystal', 'C2b1h1g1', .35, 'flat:10 bats:3 @x'.replace(' @x', '') + ' chime:14 drips:4 vinewall:7 flat:10 cp hidden:under pits:3 crumble:5 bats:3 terrace:3 lifts:1 flat:10 goal ## @cave bats:3 mauls:1 flat:8 sgoal'),
  L('3-3', 'Raft of Embers', 'ember', 'C2q1b1', .4, 'flat:8 raft:32 flat:10 lava:3 bats:2 cp raft:38 crumble:4 lava:4 drips:3 raft:26 goal'),
  L('3-4', 'Crystal Narrows', 'crystal', 'h2b1C1', .4, 'drips:4 flat:10 pits:3 stumps:3 lifts:1 bats:3 cp mauls:2 chime:16 flat:10 drips:5 pits:3 vinewall:7 goal'),
  L('3-E', 'House of Held Breath', 'hall', 'e2k1C1', .4, 'echo:4 loft:1 | ring flat:8 bigecho echo:3 cp loft:2 | loft:1 ring echo:4 | @cave flat:8 goal'),
  L('3-F', 'Stone Fort', 'keep', 'k2C1b1', .4, 'flat:8 crush:3 wheels:2 lava:3 cp mauls:2 jets:3 crush:3 vinewall:7 | boss:twin.8.1.2'),
  L('3-S', 'Root Ladder', 'cave', 'C2g1b1', .35, 'flat:8 vinewall:8 drop:7 net:12 vinewall:8 cp flat:10 hidden:vine drop:6 vinewall:9 crumble:4 goal ## @sky islands:4 sgoal'),
  L('3-T', 'Moth Road', 'crystal', 'q2t1h1', .35, 'flat:10 bats:5 pits:3 track:26 cp bats:4 flat:10 lifts:2 drips:4 bats:3 goal'),
  L('3-U', 'Geyser Field', 'cave', 'C2w1b1', .4, 'draft:8 flat:10 pits:3 drop:5 draft:9 lava:3 cp mauls:1 draft:8 drips:4 pits:3 goal'),
  L('3-D', 'The Rust Drum', 'ember', 'b2C1', .4, 'lava:3 drips:3 raft:24 mauls:1 drum:3', { n: 5 }),
  L('3-K', 'Stone Keep', 'keep', 'k2s1C1b1', .45, 'jets:3 crush:3 lava:3 flat:8 | wheels:2 net:14 mauls:2 cp crush:3 brit crumble:4 flat:8 | boss:pop.3.1.3'),
  // 4 — Twin Spans
  L('4-1', 'Rope and Ribbon', 'span', 'q1w1C2', .4, 'flat:8 swing:3 track:28 flat:8 mauls:2 cp hidden:vine crumble:5 swing:2 track:30 lifts:2 goal ## @sky islands:5 sgoal'),
  L('4-2', 'Grub Mountain', 'gold', 'g4C1s1', .45, 'flat:14 hill:5 bumps:4 flat:14 ledges hill:5 cp terrace:4 flat:14 pits:3 bumps:4 flat:14 stumps:3 goal'),
  L('4-3', 'Cloud Rafts', 'sky', 'w2q1C1', .45, '@sky,scroll=2.6 flat:6 islands:6 crumble:5 lifts:2 islands:6 flat:8 swing:2 islands:5 lifts:1 goal'),
  L('4-4', 'Swallow Bridge', 'span', 'w2C2', .5, 'crumble:6 flat:8 pillars:5 swing:3 cp pillars:5 track:28 crumble:6 lifts:2 pillars:4 goal'),
  L('4-5', 'Cold Tarn', 'lake', 'b1', .45, 'swim:8 cp swim:8 swim:4 flat:8 goal', { n: 20 }),
  L('4-K', 'Salt Keep', 'keep', 'k2s1C1b1', .5, 'wheels:2 lava:3 lifts:2 crush:3 flat:8 | shaft:40 | net:16 cp jets:4 mauls:2 crush:3 brit flat:8 | boss:ram.4.1.3'),
  // 5 — Lostwood
  L('5-1', 'Turned Around', 'wood', 't2C1r1h1', .4, 'flat:14 nests:5 ledges stumps:3 pits:3 hidden:brit cp flat:14 thorns:14 ledges flat:12 hill:4 goal ## @cave flat:8 drips:4 pits:2 sgoal'),
  L('5-2', 'Black Water', 'deep', 'b1', .45, 'swim:7 hidden:under cp swim:8 flat:8 goal ## @deep swim:6 sgoal', { n: 18 }),
  L('5-3', 'Lantern Moths', 'wood', 'q2C1h1b1', .5, 'flat:12 thorns:16 swing:2 nests:4 vinewall:8 cp hidden:vine bumps:4 thorns:14 ramrun stumps:4 pits:3 goal ## @wood,night vinewall:7 thorns:14 swing:1 sgoal'),
  L('5-4', 'The Same Tree Twice', 'wood', 'c2C1r1g1', .5, 'flat:12 ledges:2 pits:3 flat:12 thorns:14 cp ledges hidden:burrow stumps:4 crumble:5 flat:14 nests:5 goal ## @cave lava:3 bats:3 lifts:1 sgoal'),
  L('5-E', 'The Leaning House', 'hall', 'e3k1', .5, 'loft:1 echo:4 ring | loft:2 hidden:door bigecho cp echo:4 | ring echo:3 loft:1 | @wood,night flat:8 goal ## @hall ring bigecho loft:1 sgoal'),
  L('5-F', 'Root Fort', 'keep', 'k2b2C1', .55, 'wheels:3 mauls:2 crush:3 cp wheels:2 thorns:16 jets:4 lava:4 | boss:twin.8.2.2'),
  L('5-S', 'Above the Leaves', 'wood', 'w2q1C1', .45, 'vinewall:9 islands:5 swing:2 cp islands:5 draft:8 crumble:5 islands:4 goal', { coat: 'gale' }),
  L('5-D', 'The Slate Drum', 'cave', 'C2b1', .45, 'bats:3 thorns:12 chime:14 drips:3 drum:4', { n: 5 }),
  L('5-K', 'Leaf Keep', 'keep', 'k2s2b1C1', .55, 'crush:3 thorns:14 wheels:2 net:16 flat:8 | tower:52 | jets:4 mauls:3 cp lava:4 crush:4 flat:8 | boss:leap.5.2.3'),
  // 6 — Redrock Shelves
  L('6-1', 'Red Stair', 'red', 'r1C2s1h1', .5, 'terrace:5 ramrun pits:3 hill:5 flat:12 pillars:4 cp ledges spring:8 terrace:4 pits:4 ramrun flat:10 goal'),
  L('6-2', 'Seven Doors Down', 'red', 'C2r1b1q1', .55, 'flat:12 brit hill:4 pits:3 | @cave crumble:5 drips:4 lava:3 | @red ledges hidden:brit cp ramrun horns:3 pillars:4 flat:10 goal ## @ember raft:26 lava:3 sgoal'),
  L('6-3', 'Slingers Shelf', 'red', 's3C1h1', .55, 'terrace:5 flat:12 terrace:4 pits:4 horns:3 cp swing:3 terrace:5 ledges crumble:6 flat:12 goal'),
  L('6-4', 'Mesa Runners', 'red', 'r2B1C1', .6, 'ramrun:2 hill:5 flat:16 pits:4 bumps:5 cp ramrun:2 terrace:4 track:30 hill:5 flat:14 pits:3 goal'),
  L('6-5', 'Boiling Shallows', 'coast', 'h2b1C1w1', .6, 'bobs:6 flat:8 raft:34 pillars:4 cp bobs:6 horns:2 crumble:6 bobs:5 lifts:2 goal'),
  L('6-E', 'House of Red Dust', 'hall', 'e3k1C1', .55, 'echo:5 loft:2 | crumble:5 ring bigecho cp loft:2 | echo:4 ring flat:8 | @red,night flat:8 goal'),
  L('6-F', 'Rust Fort', 'keep', 'k3b1C1', .6, 'jets:4 crush:4 lava:4 cp wheels:2 mauls:3 brit crush:3 raft:30 | boss:twin.8.2.2'),
  L('6-S', 'The Long Slide', 'red', 'C2t2r1', .5, 'hill:6 pits:3 hill:6 flat:12 hill:6 cp pits:4 hill:6 stumps:3 hill:6 ramrun hill:5 goal'),
  L('6-K', 'Ember Keep', 'keep', 'k3s1b1C1', .65, 'lava:5 mauls:2 crush:4 vinewall:8 flat:8 | shaft:44 | wheels:3 cp jets:5 crumble:6 crush:4 net:16 flat:8 | boss:pop.6.2.4'),
  L('6-W', 'Wreck of the Far Wind', 'wreck', 'e2k1C1', .6, '@wreck echo:4 bobs:5 loft:1 | @deep swim:5 | @wreck ring horns:3 cp loft:2 bigecho crumble:5 | @coast,rain horns:3 bobs:4 goal'),
  // 7 — The Hollow Vale
  L('7-1', 'Ashfall', 'ash', 'C2k1b1s1', .65, 'flat:12 lava:4 horns:3 pits:4 pillars:4 cp ramrun lava:5 terrace:4 crumble:6 flat:12 mauls:2 goal'),
  L('7-2', 'Rolling Dark', 'cave', 'C2b2g1h1', .7, 'drips:5 brit bats:4 mauls:2 hidden:brit crush:3 cp crumble:6 drips:5 lava:4 chime:18 flat:10 goal ## @ember lava:4 raft:28 sgoal'),
  L('7-3', 'Horns of the Vale', 'ash', 'C2r1w1', .7, 'horns:4 pits:4 horns:3 pillars:5 swing:2 cp horns:4 lava:4 track:32 horns:3 crumble:6 goal'),
  L('7-4', 'Hold Nothing', 'ash', 'k2b1C1B1', .75, 'spring:8 pits:4 mauls:3 flat:12 lava:5 hidden:vine cp crumble:7 lifts:3 ramrun horns:3 pits:4 goal ## @sky islands:7 sgoal'),
  L('7-E', 'The House That Listens Back', 'hall', 'e4k1', .7, 'echo:5 ring loft:1 | bigecho crumble:6 ring hidden:door cp echo:5 | loft:3 ring bigecho | @ash,night flat:8 goal ## @hall echo:5 ring loft:1 sgoal'),
  L('7-F', 'Hollow Fort', 'keep', 'k3b2C1', .75, 'crush:5 wheels:3 thorns:16 mauls:3 cp raft:34 jets:5 lava:5 | boss:twin.8.2.3'),
  L('7-K', 'Night Keep', 'keep', 'k3s2b1C1', .75, 'mauls:3 crush:4 lava:5 net:18 flat:8 | tower:58 | jets:5 wheels:3 cp crumble:7 thorns:16 raft:32 flat:8 | boss:ram.7.3.4'),
  L('7-X', 'The Front Gate', 'keep', 'k2s2b1C2', .85, 'jets:4 crush:4 flat:8 | @hall ring loft:2 bigecho | @deep swim:5 | @keep lava:5 mauls:3 cp wheels:3 raft:34 flat:8 | tower:44 | boss:king.9.3.6'),
  L('7-Y', 'The Back Stair', 'keep', 'k2C1b1', .8, 'shaft:36 | crush:4 net:16 cp mauls:3 flat:8 | boss:king.9.3.6'),
  // 8 — The Sky Steps
  L('8-1', 'First Step', 'sky', 'q1w2C1', .5, 'islands:6 lifts:2 crumble:5 cp hidden:vine islands:6 swing:2 islands:4 goal ## @sky draft:8 islands:3 sgoal'),
  L('8-2', 'Sea of Cloud', 'sky', 'w2h1C1', .55, 'islands:5 ferris track:30 islands:4 cp hidden:brit ferris swing:3 islands:5 lifts:2 goal ## @sky ferris islands:4 sgoal'),
  L('8-3', 'Thin Air', 'sky', 'w2q1b1', .6, '@sky,scroll=3 flat:6 islands:7 crumble:6 islands:7 lifts:2 flat:8 hidden:vine islands:4 swing:2 goal ## @sky crumble:6 sgoal'),
  L('8-4', 'Two Moons', 'night', 'q1C2h1', .65, 'islands:5 draft:9 mauls:2 crumble:6 cp islands:6 hidden:vine ferris track:32 islands:4 goal ## @sky swing:3 islands:4 sgoal'),
  L('8-5', 'The Last Step', 'night', 'w2b1C1q1', .7, 'crumble:7 ferris islands:6 mauls:2 swing:3 cp draft:9 islands:6 crumble:6 lifts:3 islands:4 goal'),
  // 9 — The Proving
  L('9-1', 'Straight Up', 'snow', 'C2q1h1', .75, 'spring:8 flat:10 vinewall:9 | @snow tower:70 | pits:4 lifts:2 islands:4 goal'),
  L('9-2', 'Hollow Drift', 'sky', 'w3q1', .8, 'islands:8 draft:9 islands:7 cp ferris:1 islands:8 draft:9 crumble:7 goal', { coat: 'gale' }),
  L('9-3', 'Needle and Rail', 'night', 'q2C1', .85, 'track:34 flat:6 track:36 mauls:3 cp track:36 swing:4 track:34 goal'),
  L('9-4', 'Black Ice', 'snow', 'C2b1h1k1', .85, 'flat:12 pits:4 hill:5 pillars:5 mauls:2 cp lifts:3 terrace:4 crumble:6 ramrun pits:5 goal'),
  L('9-5', 'Stampede', 'red', 'r3B1h1', .85, 'ramrun:2 pits:4 horns:4 ramrun:2 hill:5 terrace:4 cp ramrun:2 thorns:18 flat:16 horns:4 pillars:5 goal'),
  L('9-6', 'High Tide', 'coast', 'h2w1b1C1', .9, 'bobs:7 pillars:5 bobs:7 horns:3 cp raft:40 bobs:7 crumble:7 pillars:4 goal'),
  L('9-7', 'No Floor', 'ash', 'w2q1C1', .95, 'crumble:8 lava:5 swing:4 mauls:3 horns:3 cp crumble:8 pillars:6 lifts:4 lava:6 goal'),
  L('9-8', 'All the Winds at Once', 'night', 'C1w1q1b1h1r1', 1, 'draft:9 horns:3 crumble:7 thorns:16 mauls:3 ferris cp track:36 swing:3 ramrun:2 spring:8 islands:7 lava:5 goal')
];
export const REGIONS = [
  { n: 1, name: 'Flower Veld', wind: 'the Dawnwind' }, { n: 2, name: 'Goldgrass Reach', wind: 'the Rainwind' }, { n: 3, name: 'The Underkloof', wind: 'the Stonewind' }, { n: 4, name: 'Twin Spans', wind: 'the Saltwind' }, { n: 5, name: 'Lostwood', wind: 'the Leafwind' }, { n: 6, name: 'Redrock Shelves', wind: 'the Emberwind' }, { n: 7, name: 'The Hollow Vale', wind: 'the Nightwind' }, { n: 8, name: 'The Sky Steps' }, { n: 9, name: 'The Proving' }];
// where each stage sits on the map, what its gate opens (m) and what its hidden gate opens (s)
export const MAP = {
  home: [6, 60, { m: ['1-1', '1-2'] }],
  '1-1': [3, 51, { m: ['1-D'] }], '1-D': [9, 45, {}], '1-2': [14, 62, { m: ['1-3'] }], '1-3': [21, 57, { m: ['1-4'] }], '1-4': [22, 49, { m: ['1-K'] }], '1-K': [27, 43, { m: ['2-1'] }],
  '2-1': [33, 37, { m: ['2-2'], s: ['2-D'] }], '2-D': [27, 32, {}], '2-2': [41, 35, { m: ['2-E'], s: ['2-F'] }], '2-F': [38, 27, { m: ['2-G'], s: ['8-1'] }], '2-G': [45, 24, { m: ['2-3'] }], '2-E': [49, 38, { m: ['2-3'], s: ['2-R'] }], '2-R': [56, 43, { m: ['2-H'] }], '2-H': [63, 42, { m: ['2-4'] }], '2-3': [54, 30, { m: ['2-4'] }], '2-4': [62, 33, { m: ['2-K'] }], '2-K': [69, 31, { m: ['3-1'] }],
  '3-1': [76, 34, { m: ['3-2'], s: ['3-S'] }], '3-2': [83, 32, { m: ['3-E'], s: ['3-D'] }], '3-D': [85, 25, {}], '3-E': [90, 35, { m: ['3-3'] }], '3-3': [96, 31, { m: ['3-4'] }], '3-4': [103, 34, { m: ['3-K'] }], '3-S': [78, 43, { m: ['3-T'], s: ['8-2'] }], '3-T': [85, 45, { m: ['3-U'] }], '3-U': [92, 43, { m: ['3-F'] }], '3-F': [99, 42, { m: ['3-4'] }], '3-K': [110, 32, { m: ['4-1'] }],
  '4-1': [117, 28, { m: ['4-3'], s: ['4-5'] }], '4-5': [115, 20, { m: ['8-3'] }], '4-3': [125, 25, { m: ['4-4'] }], '4-4': [133, 24, { m: ['4-2'] }], '4-2': [139, 30, { m: ['4-K'] }], '4-K': [144, 37, { m: ['5-1'] }],
  '5-1': [139, 46, { m: ['5-E'], s: ['5-2'] }], '5-E': [132, 43, { m: ['5-1'], s: ['5-4'] }], '5-2': [145, 53, { m: ['5-3'], s: ['5-D'] }], '5-D': [152, 50, {}], '5-3': [138, 59, { m: ['5-E'], s: ['5-K'] }], '5-4': [126, 49, { m: ['5-2'], s: ['5-S'] }], '5-S': [120, 54, { m: ['5-F'] }], '5-F': [124, 61, { m: ['5-K'] }], '5-K': [131, 66, { m: ['6-1'] }],
  '6-1': [121, 70, { m: ['6-E'] }], '6-E': [113, 72, { m: ['6-2'] }], '6-2': [106, 68, { m: ['6-3'], s: ['6-S'] }], '6-S': [108, 59, { m: ['6-F'] }], '6-3': [98, 71, { m: ['6-F'] }], '6-F': [94, 63, { m: ['6-4'] }], '6-4': [87, 67, { m: ['6-5'] }], '6-5': [80, 73, { m: ['6-K'] }], '6-K': [73, 69, { m: ['6-W'] }], '6-W': [65, 74, { m: ['7-1'] }],
  '7-1': [58, 69, { m: ['7-2'] }], '7-2': [51, 73, { m: ['7-E'], s: ['7-F'] }], '7-F': [48, 80, { m: ['7-Y'] }], '7-E': [44, 69, { m: ['7-3'], s: ['7-4'] }], '7-3': [38, 74, { m: ['7-4'] }], '7-4': [33, 68, { m: ['7-K'], s: ['8-4'] }], '7-K': [28, 74, { m: ['7-X'] }], '7-X': [34, 82, {}], '7-Y': [41, 86, {}],
  '8-1': [58, 55, { m: ['2-F'], s: ['8-2'] }], '8-2': [65, 58, { m: ['3-S'], s: ['8-3'] }], '8-3': [71, 53, { m: ['4-5'], s: ['8-4'] }], '8-4': [66, 49, { m: ['7-4'], s: ['8-5'] }], '8-5': [59, 48, { m: ['9-1'] }],
  '9-1': [6, 20, { m: ['9-2'] }], '9-2': [13, 16, { m: ['9-3'] }], '9-3': [20, 20, { m: ['9-4'] }], '9-4': [17, 27, { m: ['9-5'] }], '9-5': [24, 13, { m: ['9-6'] }], '9-6': [32, 16, { m: ['9-7'] }], '9-7': [40, 13, { m: ['9-8'] }], '9-8': [49, 14, {}]
};
export const SECRETS = LEVELS.filter(l => l.seq.includes('sgoal')).map(l => l.id);
export const STONES = ['amber', 'jade', 'rust', 'slate'];
