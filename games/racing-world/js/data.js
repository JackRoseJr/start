import { NEW_TRACKS, NEW_ORDER } from './tracks.js';
import { TrackPath } from './trackmath.js';
// Fictional series: every driver, team, sponsor and track here is invented for the game.
export const DRIVERS = [
  // num, driver, sponsor, base, second, accent, pattern, skill, aggression
  { num: '71', name: 'Colt Maddox',      short: 'MADDOX',    spon: 'RED COMET',     tag: 'COLA',          a: '#d3141e', b: '#ffffff', c: '#101114', pat: 'sweep',  sk: .985, ag: .6 },
  { num: '08', name: 'Jinx Calloway',    short: 'CALLOWAY',  spon: 'VOLTARA',       tag: 'ENERGY',        a: '#101114', b: '#b6f000', c: '#ffffff', pat: 'claw',   sk: .995, ag: .9 },
  { num: '34', name: 'Boone Tillery',    short: 'TILLERY',   spon: 'BIG OTIS',      tag: 'SMOKEHOUSE',    a: '#f39a00', b: '#5a1208', c: '#ffffff', pat: 'flame',  sk: .975, ag: .7 },
  { num: '62', name: 'Marisol Vega',     short: 'VEGA',      spon: 'BLUE HERON',    tag: 'BOATWORKS',     a: '#0f6fc6', b: '#ffffff', c: '#9be3ff', pat: 'wave',   sk: 1.0,  ag: .45 },
  { num: '95', name: 'Tuck Brannigan',   short: 'BRANNIGAN', spon: 'IRONCLAD',      tag: 'FASTENERS',     a: '#e8e9ea', b: '#c1121f', c: '#15171a', pat: 'split',  sk: .98,  ag: .75 },
  { num: '03', name: 'Lena Storvik',     short: 'STORVIK',   spon: 'POLAR PETE',    tag: 'ICE CO.',       a: '#ffffff', b: '#18b3d8', c: '#0a3a78', pat: 'shard',  sk: .99,  ag: .4 },
  { num: '57', name: 'Dex Okafor',       short: 'OKAFOR',    spon: 'HEXAWARE',      tag: 'TOOLS',         a: '#ffd500', b: '#101114', c: '#ffffff', pat: 'block',  sk: .988, ag: .55 },
  { num: '29', name: 'Cash Delacroix',   short: 'DELACROIX', spon: 'BAYOU GOLD',    tag: 'HOT SAUCE',     a: '#5a1a86', b: '#ffcc22', c: '#ffffff', pat: 'sweep',  sk: .978, ag: .8 },
  { num: '83', name: 'Hank Dubose',      short: 'DUBOSE',    spon: 'GATOR GRIT',    tag: 'HAND CLEANER',  a: '#177a2f', b: '#ffffff', c: '#ffe600', pat: 'claw',   sk: .965, ag: .85 },
  { num: '16', name: 'Rio Santana',      short: 'SANTANA',   spon: 'SUNDOWN',       tag: 'SOLAR',         a: '#ff5a1f', b: '#ffd23f', c: '#3a0f4d', pat: 'fade',   sk: .992, ag: .5 },
  { num: '74', name: 'Birdie Kowalski',  short: 'KOWALSKI',  spon: 'STARLITE',      tag: 'DINERS',        a: '#17c3b2', b: '#ffffff', c: '#ff3d7f', pat: 'wave',   sk: .982, ag: .5 },
  { num: '40', name: 'Wes Harrow',       short: 'HARROW',    spon: 'PINE RIDGE',    tag: 'LUMBER',        a: '#6b3f1d', b: '#e9d8a6', c: '#0b5a2a', pat: 'split',  sk: .972, ag: .6 },
  { num: '19', name: 'Otto Lindqvist',   short: 'LINDQVIST', spon: 'NORTHGATE',     tag: 'FREIGHT',       a: '#16357a', b: '#f4f4f4', c: '#ff6b00', pat: 'block',  sk: .984, ag: .4 },
  { num: '66', name: 'Mack Trudeau',     short: 'TRUDEAU',   spon: 'ROUTE 9',       tag: 'TRUCK STOPS',   a: '#1b1d21', b: '#e02424', c: '#f0f0f0', pat: 'split',  sk: .97,  ag: .95 },
  { num: '52', name: 'Sunny Park',       short: 'PARK',      spon: 'LUCKY FERN',    tag: 'SEEDS',         a: '#8fd14f', b: '#ffffff', c: '#0a4a2a', pat: 'shard',  sk: .987, ag: .45 },
  { num: '81', name: 'Theo Barnett',     short: 'BARNETT',   spon: 'KETTLE CREEK',  tag: 'COFFEE',        a: '#f3efe6', b: '#3b2213', c: '#d8462b', pat: 'sweep',  sk: .98,  ag: .5 },
  { num: '00', name: 'Ace Romano',       short: 'ROMANO',    spon: 'ZAPWIRE',       tag: 'INTERNET',      a: '#ff2e88', b: '#101114', c: '#ffffff', pat: 'claw',   sk: .993, ag: .85 },
  { num: '37', name: 'Greta Holm',       short: 'HOLM',      spon: 'HAMMERFALL',    tag: 'POWER TOOLS',   a: '#f4f4f4', b: '#0048ff', c: '#ff2200', pat: 'shard',  sk: .986, ag: .55 },
  { num: '65', name: 'Dutch Pickering',  short: 'PICKERING', spon: 'OLD MESA',      tag: 'ROOT BEER',     a: '#7a1021', b: '#f2d9a0', c: '#ffffff', pat: 'fade',   sk: .968, ag: .65 },
  { num: '91', name: 'Ivy Castellano',   short: 'CASTELLANO',spon: 'QUICKPATCH',    tag: 'TAPE',          a: '#00a35a', b: '#101114', c: '#c9ff5a', pat: 'block',  sk: .989, ag: .6 },
  { num: '26', name: 'Roscoe Finch',     short: 'FINCH',     spon: 'CRANKSHAFT',    tag: 'AUTO PARTS',    a: '#0b1f5c', b: '#ff9f1c', c: '#ffffff', pat: 'flame',  sk: .976, ag: .8 },
  { num: '49', name: 'Nadia Volkova',    short: 'VOLKOVA',   spon: 'AURORA',        tag: 'WIRELESS',      a: '#2de2c5', b: '#5b2be0', c: '#ffffff', pat: 'fade',   sk: .994, ag: .5 },
  { num: '13', name: 'Travis Quill',     short: 'QUILL',     spon: 'BAD PENNY',     tag: 'PAWN',          a: '#2a2d33', b: '#c87f3a', c: '#ffffff', pat: 'wave',   sk: .966, ag: 1.0 },
  { num: '88X', name: 'Pop Hennessey',   short: 'HENNESSEY', spon: 'MILLER ROAD',   tag: 'TRACTOR',       a: '#c9261b', b: '#ffe08a', c: '#ffffff', pat: 'split',  sk: .962, ag: .35 },
];
DRIVERS[23].num = '5';

export const TRACKS = {
  gulf: {
    id: 'gulf', name: 'Thunder Gulf Superspeedway', short: 'Thunder Gulf', event: 'The Gulf Coast 500',
    place: 'Night race', type: 'Superspeedway', time: 'night',
    blurb: 'Two and a third miles of 31-degree banking under the lights. Flat out, three wide, inches apart.',
    turnR: 292, ramp: 100, bank: 31, straightBank: 4, dog: { r: 620, len: 150, ramp: 60, mid: 0, bank: 17 }, frontStraight: 350,
    width: 14.5, apron: 9, inner: 44, laps: 8, field: 24, mu: 1.15, P: 330, cd: 5.35e-4, pace: 58, lanes: [1.9, 5.0, 8.1, 11.2],
    wallText: ['THUNDER GULF', 'THE BIG ONE', 'RED COMET COLA', 'VOLTARA', 'AURORA'], wall: '#eceef0', accent: '#1f6fd6',
  },
  cahaba: {
    id: 'cahaba', name: 'Cahaba Valley Superspeedway', short: 'Cahaba Valley', event: 'The Cahaba 400',
    place: 'Day race', type: 'Superspeedway', time: 'day',
    blurb: 'The biggest and fastest oval on the schedule. Nobody lifts, and everybody knows what happens next.',
    turnR: 325, ramp: 110, bank: 33, straightBank: 3, dog: { r: 700, len: 120, ramp: 70, mid: 0, bank: 16 }, frontStraight: 390,
    width: 15.5, apron: 9, inner: 50, laps: 8, field: 24, mu: 1.15, P: 335, cd: 5.2e-4, pace: 60, lanes: [1.9, 5.1, 8.3, 11.6],
    wallText: ['CAHABA VALLEY', 'NORTHGATE FREIGHT', 'BIG OTIS', 'IRONCLAD', 'THE BIG ONE'], wall: '#f2f2ef', accent: '#c4202a',
  },
  mesa: {
    id: 'mesa', name: 'Lone Mesa Speedway', short: 'Lone Mesa', event: 'The Old Mesa 300',
    place: 'Golden hour', type: 'Mile and a half', time: 'dusk',
    blurb: 'Low sun in turn three, worn-out asphalt, and grass that bites. Lift early or ride the wall.',
    turnR: 196, ramp: 78, bank: 24, straightBank: 5, dog: { r: 330, len: 60, ramp: 40, mid: 55, bank: 9 }, frontStraight: 80,
    width: 14.5, apron: 8, inner: 40, laps: 10, field: 22, mu: 1.17, P: 372, cd: 5.3e-4, pace: 48, whim: 1.1, aiMu: .74, lanes: [2.0, 5.2, 8.4, 11.4],
    wallText: ['LONE MESA', 'OLD MESA ROOT BEER', 'SUNDOWN SOLAR', 'ROUTE 9', 'THE BIG ONE'], wall: '#efe9df', accent: '#d8622a',
  },
  bowl: {
    id: 'bowl', name: 'Iron Bowl Raceway', short: 'Iron Bowl', event: 'The Iron Bowl 250',
    place: 'Night race', type: 'Short track', time: 'night',
    blurb: 'Half a mile of concrete with seats on every side. Bumpers are for using.',
    turnR: 72, ramp: 34, bank: 26, straightBank: 8, dog: null, frontStraight: 95,
    width: 12.5, apron: 5, inner: 20, laps: 20, field: 20, mu: 1.22, P: 350, cd: 6.2e-4, pace: 28, whim: .8, hit: 2, aiMu: .7, lanes: [1.8, 4.9, 8.0],
    wallText: ['IRON BOWL', 'HAMMERFALL', 'CRANKSHAFT', 'ZAPWIRE', 'THE BIG ONE'], wall: '#e9eaec', accent: '#e23b1f',
  },
};
for (const [id, x] of Object.entries({ gulf: { cls: 'super', land: 'coast', surf: 'worn', stands: 2, mark: 'lake' }, cahaba: { cls: 'super', land: 'forest', surf: 'worn', stands: 2, mark: 'none' }, mesa: { cls: 'inter', land: 'desert', surf: 'worn', stands: 1, mark: 'mesas' }, bowl: { cls: 'short', land: 'forest', surf: 'concrete', stands: 3, mark: 'none' } })) Object.assign(TRACKS[id], x);
Object.assign(TRACKS, NEW_TRACKS); for (const D of Object.values(TRACKS)) if (D.corners) { const p = new TrackPath(D); D.laps = Math.max(4, Math.round(8 * (3700 / p.L) ** .65)); }
// cornering limit for the AI, measured by driving every lane of every track
const AI_MU = {mesa:0.697,bowl:0.679,cottonwood:0.748,steelriver:0.731,canyongate:0.709,harvest:0.765,bluehollow:0.644,granite:0.739,palmharbor:0.774,prairiefire:0.739,goldrush:0.683,neonmile:0.748,ironwood:0.752,sawtooth:0.726,crescent:0.718,juniper:0.679,maplegrove:0.683,coalton:0.76,quarry:0.86,pinewood:0.886,harbor:0.739,fairgrounds:0.816,drylake:0.739,orchard:0.868,foundry:0.731,summit:0.7,hornet:0.727,tincup:0.871,paperclip:0.895,coffeecan:0.835,buckhorn:0.767,rattler:0.871,firefly:0.803,slab:0.755,moonshine:0.871,kettle:0.723,boardwalk:0.855,threecorner:0.791,bigegg:0.722,brickyard5:0.804,bigdee:0.765,fivepoints:0.787,arrowhead:0.816};
for (const k in AI_MU) TRACKS[k].aiMu = AI_MU[k];
export const TRACK_ORDER = ['gulf', 'cahaba', 'mesa', 'bowl', ...NEW_ORDER];

// Recreated wrecks, "filmed" with the game's own physics. Files live in clips/<id>.json
export const CLIPS = [
  { id: 'catchfence', track: 'gulf', title: 'Catchfence', sub: 'Hooked at the line, launched into the fence' },
  { id: 'overpack', track: 'thunderhead', title: 'Over the pack', sub: 'Off the wall, over ten cars, down in flames' },
  { id: 'biggest', track: 'cahaba', title: 'The Big One', sub: 'One bump, half the field' },
  { id: 'blowover', track: 'northshore', title: 'Blowover', sub: 'Tail first at 190, and the air got under it' },
  { id: 'upsidedown', track: 'capefury', title: 'Upside down to the line', sub: 'On its roof from the grass to the outside wall' },
  { id: 'wallflip', track: 'gulf', title: 'Wall to roof', sub: 'Leader turned right, over, and hit again' },
  { id: 'endover', track: 'neonmile', title: 'End over end', sub: 'Dug in off turn four and never stopped tumbling' },
  { id: 'sundown', track: 'redrock', title: 'Sundown smash', sub: 'Two cars into the wall with the sun in their eyes' },
  { id: 'fireball', track: 'gulf', title: 'Backstretch fireball', sub: 'Pileup at full song' },
  { id: 'wallgrind', track: 'steelriver', title: 'Fire on the wall', sub: 'Pinned to the concrete and burning, still going' },
  { id: 'dustup', track: 'granite', title: 'Dust-up', sub: 'First and second take each other through the grass' },
  { id: 'roofslide', track: 'blackwater', title: 'Roof slide', sub: 'Half a mile upside down with the pack all around' },
  { id: 'bowlpile', track: 'bowl', title: 'Bowl game', sub: 'Short-track stack-up' },
  { id: 'backwards', track: 'drylake', title: 'Backwards to the checkers', sub: 'Turned off four, first across the line anyway' },
  { id: 'insidewall', track: 'slab', title: 'Inside wall', sub: 'The leaders tangle and find the pit wall' },
  { id: 'grassroll', track: 'mesa', title: 'Infield barrel roll', sub: 'Sideways at 170, then the grass bit' },
  { id: 'lightsout', track: 'colossus', title: 'Lights out', sub: 'A night pack checks up and runs out of room' },
  { id: 'parkinglot', track: 'paperclip', title: 'Parking lot', sub: 'Nobody gets through turn two' },
];
