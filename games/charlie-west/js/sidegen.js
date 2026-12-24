// 900 more side missions, built from real street names. The first hundred are written by hand in script.js.
import { STREETS } from './streets.js';
import { EXTRA } from './chapters.js';
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const T = ['race', 'rush', 'swipe', 'mercy', 'bounty', 'climb', 'stunt', 'brawl', 'tail', 'photo'], F = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6'], M = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'];
const W = {
  race: ['Dash', 'Showdown', 'Sprint', 'Shuffle', 'Grand Prix', 'Grudge', 'Scramble', 'Quarter Mile', 'Classic', 'Invitational', 'Shootout', 'Run'],
  rush: ['Hot Pies', 'Blueprints', 'Wedding Shoes', 'Six Tubas', 'Block Ice', 'Casseroles', 'Carburetors', 'Ripe Peaches', 'Fresh Eggs', 'Fiddle Strings', 'Tax Papers', 'Birthday Candles', 'Church Fans', 'Lost Luggage', 'Seed Potatoes', 'Piano Wire', 'Chicken Dinners', 'Choir Robes', 'Clean Sheets', 'Apple Butter'],
  mercy: ['Ladder Fall', 'Bee Stings', 'Grease Fire', 'Bad Shrimp', 'Trampoline Trouble', 'Roller Skates', 'Loose Goat', 'Sleepwalker', 'Chainsaw Lesson', 'Roof Work', 'Hot Peppers', 'Porch Collapse', 'Backyard Wrestling', 'Frozen Pond', 'Runaway Mower', 'Bean Supper'],
  nick: ['Slippery', 'Gravel', 'Two-Step', 'Biscuit', 'Lefty', 'Quiet', 'Banjo', 'Pothole', 'Nickel', 'Sweet', 'Crooked', 'Midnight', 'Buttons', 'Shorty', 'Velvet', 'Rooster'], first: ['Dale', 'Vernon', 'Otis', 'Lonnie', 'Merle', 'Wendell', 'Clyde', 'Roscoe', 'Hollis', 'Emmett', 'Junior', 'Darrell'], last: ['Crum', 'Pike', 'Skaggs', 'Tolley', 'Fitch', 'Burdette', 'Sizemore', 'Hatch', 'Pruett', 'Lilly', 'Stump', 'Cobb', 'Vance-Not-That-One', 'Mullen', 'Dunlap', 'Goff'],
  brawl: ['Trouble on', 'Dust-Up on', 'Ruckus on', 'Fists on', 'Bad Blood on', 'Words on'], tail: ['Eyes on', 'Behind', 'The Secret of', 'Two Cars Back from', 'What About'], photo: ['Morning on', 'Postcard from', 'Last Light on', 'The View from', 'October on'], swipe: ['Borrowed', 'Overdue', 'Repossessed', 'Long Lost', 'Misplaced', 'Reluctant'],
  climb: ['Hill Climb', 'to the Top', 'Uphill', 'Against the Clock', 'Summit Run'], stunt: ['Leap', 'Launch', 'Long Jump', 'Hang Time', 'Big Air'],
};
const CARS = ['sedan', 'hatch', 'wagon', 'pickup', 'muscle', 'sport', 'convertible', 'suv', 'bike', 'taxi', 'van', 'hearse', 'limo', 'boxtruck', 'bus'], CN = { sedan: 'Monarch', hatch: 'Pup', wagon: 'Wagon', pickup: 'Ridge Runner', muscle: 'Copperhead', sport: 'Stiletto', convertible: 'Belle Star', suv: 'Timberline', bike: 'Ridge Hawk', taxi: 'Cab', van: 'Van', hearse: 'Hearse', limo: 'Magnate', boxtruck: 'Box Truck', bus: 'Bus', monster: 'Stomper', ambulance: 'Ambulance' }, JUMP = { muscle: 32, sport: 55, bike: 58, wagon: 24, van: 19, convertible: 42, bus: 13, ambulance: 27, monster: 28, sedan: 26, pickup: 26, suv: 28, hearse: 26, limo: 27, taxi: 29, hatch: 25 };
export function more() {
  const out = [], used = new Set(); T.forEach((type, ti) => { for (let n = 10; n < 100; n++) {
    const id = 100 + ti * 90 + n - 10, r = rng(id * 7919 + 13), pick = a => a[r() * a.length | 0], rg = n % 5 === 4 ? 'cl' : 'ch', S = STREETS[rg], KX = 87300, dist = (a, b) => Math.hypot((a[1] - b[1]) * KX, (a[2] - b[2]) * 110990), st = S[(id * 37 + ti * 11) % Math.min(S.length, rg === 'ch' ? 260 : 80)], near = (lo, hi, from = st) => { for (let k = 0; k < 60; k++) { const q = pick(S), d = dist(q, from); if (d > lo && d < hi + k * 60) return q; } return pick(S); }, sn = st[0].replace(/ (Southeast|Southwest|Northeast|Northwest|East|West|North|South)$/, ''), at = q => [q[1], q[2]], hard = n / 100, li = (n * 3 + ti) % 8, female = li % 2 === 0; const o = {}; let nm;
    const chain = k => { const L = []; let p = st; for (let i = 0; i < k; i++) { const q = near(350, 1500, p); L.push(at(q)); p = q; } return L; };
    if (type === 'race') { o.r = chain(3 + (n % 4)); o.car = CARS[(n * 5) % 15]; o.pace = .87 + hard * .11; o.n = 3 + (n > 50) + (n > 80); nm = `${sn} ${pick(W.race)}`; }
    else if (type === 'rush') { o.r = chain(3 + (n % 3)); o.car = ['wagon', 'van', 'hatch', 'pickup', 'boxtruck', 'sedan', 'bike'][n % 7]; o.t = .9 - hard * .14; nm = `${pick(W.rush)} for ${sn}`; }
    else if (type === 'swipe') { o.car = CARS[(n * 7) % 15]; o.from = at(near(600, 2200)); o.to = at(near(500, 2200)); o.stars = n % 3 === 0 ? 1 + Math.floor(hard * 3) : 0; nm = `The ${pick(W.swipe)} ${CN[o.car]} of ${sn}`; }
    else if (type === 'mercy') { o.n = 1 + n % 3; o.t = .97 - hard * .16; nm = `${pick(W.mercy)} on ${sn}`; }
    else if (type === 'bounty') { o.car = CARS[(n * 11) % 15]; o.k2 = .78 + hard * .16; nm = `${pick(W.nick)} ${pick(W.first)} ${pick(W.last)}`; }
    else if (type === 'climb') { o.r = [at(near(900, 2600)), ...(n % 3 === 0 ? [at(near(900, 2600))] : [])]; o.car = CARS[(n * 4) % 15]; o.t = 1 - hard * .14; nm = `${sn} ${pick(W.climb)}`; }
    else if (type === 'stunt') { o.car = ['muscle', 'sport', 'bike', 'wagon', 'van', 'convertible', 'bus', 'ambulance', 'monster', 'sedan', 'pickup', 'suv', 'hearse', 'limo', 'taxi', 'hatch'][n % 16]; o.d = Math.round(JUMP[o.car] * (.82 + hard * .3)); nm = `${sn} ${pick(W.stunt)}`; }
    else if (type === 'brawl') { o.n = 2 + Math.floor(hard * 4) + n % 2; o.bat = n % 6 === 0; nm = `${pick(W.brawl)} ${sn}`; }
    else if (type === 'tail') { o.car = CARS[(n * 13) % 15]; o.to = at(near(900, 2600)); nm = `${pick(W.tail)} ${pick(W.first)} ${pick(W.last)}`; }
    else { o.t = rg === 'cl' ? ['town', 'elk', 'knob', 'road'][n % 4] : ['capitol', 'cap', 'bridge', 'uc', 'inter', 'fork', 'tower', 'runway'][n % 8]; o.night = n % 7 === 0; nm = `${pick(W.photo)} ${sn}`; }
    nm = nm.replace(' Vance-Not-That-One', ' Vance, No Relation'); if (used.has(nm)) { let k = 2; while (used.has(`${nm} ${'II III IV V VI VII VIII'.split(' ')[k - 2]}`)) k++; nm += ' ' + 'II III IV V VI VII VIII'.split(' ')[k - 2]; } used.add(nm);
    out.push({ i: id, type, name: nm, look: female ? F[(id * 3) % 6] : M[(id * 5) % 8], voice: 'abcdef'[li % 6], line: EXTRA[type][li], at: at(st), o, n, region: rg, gen: 1 });
  } }); return out;
}
