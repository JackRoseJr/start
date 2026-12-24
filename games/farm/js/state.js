'use strict';
/* The save, the bag, the clock and the sky. */
newGame = () => ({
  v: 1, me: 'posy', name: 'Posy', farm: 'Tarry Bottom', day: 1, seas: 0, year: 1, t: 360, coins: 500, en: 100, enMax: 100, bag: Array(20).fill(null), sel: 0, water: 30, tools: { hoe: 0, can: 0, axe: 0, pick: 0, sickle: 0, rod: 0 },
  land: {}, beasts: [], build: {}, job: null, hay: 0, ship: [], sold: {}, mail: [], read: {}, wx: 'sun', wx2: 'sun', luck: 0, buff: null, sk: { grow: 0, tend: 0, gather: 0, fish: 0, dig: 0 }, fr: {}, table: {}, know: {}, met: {}, log: {}, ask: null, goals: {}, deep: 0, vol: 0, pet: null, pony: null, wed: null, love: null, done: {}, stat: {},
  heroes: { posy: hero(1) }, have: ['posy'], team: ['posy'], pals: [], inv: {}, charms: {}, chimes: {}, flags: {}, got: {}, bp: 14, chor: 0, time: 0, at: { id: 'house' }, max: 1, cur: 1
});
const Save = {
  read() { try { return Save.mend(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return null; } },
  mend(d) { if (!d || typeof d !== 'object' || !d.heroes || !HEROES[d.me] || !d.heroes[d.me]) return null; const n = newGame(); for (const k in n) if (d[k] == null) d[k] = n[k]; for (const k in n.sk) if (!(d.sk[k] >= 0)) d.sk[k] = 0; for (const k in n.tools) if (!(d.tools[k] >= 0)) d.tools[k] = 0; if (!Array.isArray(d.bag)) d.bag = n.bag; d.bag = d.bag.map(s => s && s.i && (IT[s.i] || Save.remake(s.i)) && s.n > 0 ? s : null); while (d.bag.length < 20) d.bag.push(null); d.have = [...new Set(d.have)].filter(i => HEROES[i] && d.heroes[i]); if (!d.have.includes(d.me)) d.have.unshift(d.me); d.team = [d.me, ...d.team.filter(i => i !== d.me && d.have.includes(i))].slice(0, 3); d.day = clamp(d.day | 0, 1, DAYS); d.seas = clamp(d.seas | 0, 0, 3); d.year = Math.max(1, d.year | 0); d.t = clamp(+d.t || 360, 360, 1560); if (!(d.coins >= 0)) d.coins = 0; if (!(d.enMax >= 100)) d.enMax = 100; d.en = clamp(+d.en || 0, 0, d.enMax);
    for (const p in d.land) for (const k in d.land[p].o) { const o = d.land[p].o[k]; if (o.b) o.b = o.b.map(s => s && (IT[s.i] || Save.remake(s.i)) ? s : null); if (o.out) Save.remake(o.out[0]); } for (const s of d.ship) Save.remake(s.i); return d; },
  /* jam and juice get their names from what went in */
  remake(id) { if (IT[id]) return true; const m = /^(jam|pickle|juice)\.(.+)$/.exec(id || ''); if (m && IT[m[2]]) { madeOf(m[1], m[2]); return true; } return false; },
  write() { if (!D || D.show) return; if (D.at && Mode === 'field' && W.pl && W.room && W.room.id === D.at.id && !W.moving) { const p = W.pads[0]; D.at.p = [Math.round((W.pl.x - p.cx) * 10) / 10, Math.round((W.pl.z - p.cz) * 10) / 10]; if (!isOn(p, W.pl.x, W.pl.z) || W.pl.y > p.h * UH + .1) delete D.at.p; } try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { if (!Save.told) { Save.told = 1; toast('This browser will not keep saved games. Leave the page open to go on playing.', 6000); } } }
};
var writeSave = () => Save.write(), readSave = () => Save.read();

/* ---------- counting days ---------- */
const S1 = () => 'SUAW'[D.seas], dayN = () => ((D.year - 1) * 4 + D.seas) * DAYS + D.day - 1, nowM = () => dayN() * 1440 + D.t, wday = (d = D.day) => (d - 1) % 7;
const clockText = t => { const m = Math.floor(t / 10) * 10 % 1440, h = Math.floor(m / 60); return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; }, th = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const mark = (k, n = 1) => { D.stat[k] = (D.stat[k] || 0) + n; };

/* ---------- skills ---------- */
const skLevel = k => { let l = 0; while (l < 10 && D.sk[k] >= skNeed(l)) l++; return l; };
function learn(k, n) { const a = skLevel(k); D.sk[k] += n; const b = skLevel(k); if (b > a && !Demo.on) { Snd.play('level'); const nw = Object.keys(MAKES).filter(m => MAKES[m].at === `${k} ${b}`).map(m => IT[m].n.toLowerCase()); toast(`${SKILLS[k][0]} is now level ${b}.${nw.length ? ` You can make a ${nw.join(' and a ')}.` : ''}`, 3800); } }
const knowsMake = id => { const a = MAKES[id].at; if (a === 'start') return true; const [k, l] = a.split(' '); return skLevel(k) >= +l; };
const knowsDish = id => !DISHES[id].from || !!D.know[id];

/* ---------- the bag ---------- */
const STAR = ['', 'Good', 'Fine', 'Finest'], WORTH = [1, 1.25, 1.5, 2];
const Bag = {
  cap: id => IT[id].k === 'tool' ? 1 : 999,
  count(id) { return D.bag.reduce((n, s) => n + (s && Bag.is(s.i, id) ? s.n : 0), 0); },
  is: (a, b) => a === b || b === 'jam' && a.startsWith('jam.') || b === 'egg' && (a === 'bigegg') || b === 'milk' && a === 'bigmilk' || b === 'fish' && IT[a].k === 'fish',
  room(id, q = 0) { return D.bag.some(s => !s || s.i === id && (s.q || 0) === q && s.n < Bag.cap(id)); },
  /* give back how many did not fit */
  add(id, n = 1, q = 0) { if (!IT[id]) return 0; for (const s of D.bag) if (n && s && s.i === id && (s.q || 0) === q) { const k = Math.min(n, Bag.cap(id) - s.n); s.n += k; n -= k; } for (let i = 0; n && i < D.bag.length; i++) if (!D.bag[i]) { const k = Math.min(n, Bag.cap(id)); D.bag[i] = { i: id, n: k, ...(q ? { q } : {}) }; n -= k; } D.log[id] = 1; Hud.bar(); return n; },
  take(id, n = 1) { const l = D.bag.map((s, i) => [s, i]).filter(([s]) => s && Bag.is(s.i, id)).sort((a, b) => (a[0].q || 0) - (b[0].q || 0)); let got = 0, best = 0; for (const [s, i] of l) { const k = Math.min(n - got, s.n); if (!k) break; s.n -= k; got += k; best = Math.max(best, s.q || 0); if (!s.n) D.bag[i] = null; } Hud.bar(); return got === n; },
  slot(i, n = 1) { const s = D.bag[i]; if (!s) return; s.n -= n; if (s.n <= 0) D.bag[i] = null; Hud.bar(); }, held: () => D.bag[D.sel],
  has: need => need.every(([k, n]) => Bag.count(k) >= n), price(s) { const i = IT[s.i]; return Math.round(i.p * WORTH[s.q || 0] * (i.k === 'crop' || i.k === 'flower' ? 1 + (skLevel('grow') >= 5 ? .1 : 0) : 1)); }
};
/* something is picked up: a small picture flies into the bag */
function gain(id, n = 1, q = 0, at) { const left = Bag.add(id, n, q); if (left < n && !Demo.on) Snd.play('coin'); if (at && left < n) Hud.fly(id, at, n - left, q); if (left) toast('The bag is full.'); return left; }

/* ---------- strength ---------- */
const tired = () => D.en <= 0;
function effort(n) { const b = D.buff && D.buff[0]; if (/dig|all/.test(b)) n *= .5; if (b === 'warm' && D.seas === 3) n *= .6; const was = D.en; D.en = Math.max(0, D.en - n); if (was > 15 && D.en <= 15) toast('You are getting tired. Eat something, or go to bed.', 3200); if (was > 0 && D.en <= 0) { toast('You are worn out. Everything takes twice as long.', 3200); Snd.play('debuff'); } Hud.energy(); return true; }
function eat(i) { const s = D.bag[i]; if (!s) return; const it = IT[s.i]; if (!it.e) return toast('That is not food.'); const e = Math.round(it.e * (1 + (s.q || 0) * .2)); if (it.id === 'heartb') { D.enMax += 15; D.en = D.enMax; toast('You feel stronger. For good.', 3200); Snd.play('chime'); } else { if (D.en >= D.enMax && !it.buff) return toast('You are full of beans already.'); D.en = clamp(D.en + e, 0, D.enMax); Snd.play('heal'); toast(e < 0 ? 'Oh dear. That was a mistake.' : `${it.n}. That is better.`); } if (it.buff) { D.buff = [it.buff, nowM() + 480]; toast(`${BUFFS[it.buff][0]} until ${clockText(D.t + 480)}. ${BUFFS[it.buff][1]}`, 3600); } mark('eaten'); Bag.slot(i); const P = W.pl; if (P && P.o) { W.bits.puff(P.x, P.y + 1.4, P.z, e < 0 ? '#8a6aa0' : '#ffd98a', 9, 2.2, 'o'); P.o.userData.gest = { k: 'cheer', d: 1 }; } Hud.all(); return true; }

/* ---------- weather and light ---------- */
const WXN = { sun: 'Fine', cloud: 'Cloudy', drizzle: 'Drizzle', rain: 'Rain', storm: 'Storm', snow: 'Snow', blizzard: 'Blizzard', fog: 'Fog', sleet: 'Sleet', wind: 'Windy' };
const WXODDS = [{ sun: 8, cloud: 2, drizzle: 2, rain: 3, fog: 1.5 }, { sun: 11, cloud: 1, drizzle: 1, rain: 1.6, storm: 1.5 }, { sun: 7, cloud: 2, drizzle: 2, rain: 3, storm: .8, fog: 3, wind: 1.5 }, { sun: 5, cloud: 3, snow: 7, blizzard: 1.3, sleet: 1.2, fog: 1 }];
const wetDay = (w = D.wx) => /drizzle|rain|storm|sleet/.test(w);
function rollWeather(seas, day) { if (FEST[seas] && FEST[seas][day]) return seas === 3 ? 'snow' : 'sun'; if (day === 1) return 'sun'; const o = WXODDS[seas]; let t = Math.random() * Object.values(o).reduce((a, b) => a + b, 0); for (const k in o) if ((t -= o[k]) < 0) return k; return 'sun'; }

/* hour: sky shade, ground shade, how much, sun, how much, lamps, lantern, how low the sun hangs */
const HOUR = [[5, '#4a5ab0', '#1c2048', .84, '#8fb0ff', .22, 1.05, .8, .7], [6, '#8f9cdc', '#4a3c5c', .85, '#ffc4a4', .5, .4, .2, 1.25], [7.6, '#98a8e0', '#584a5c', .85, '#ffd8aa', .6, .05, 0, 1], [11, '#a8bcec', '#605a60', .88, '#fff0d4', .66, 0, 0, .35], [15, '#a4b4e8', '#605860', .86, '#ffeac0', .66, 0, 0, .5], [17.5, '#8a8cd8', '#523c54', .82, '#ffae70', .62, .3, .15, 1.1], [19.3, '#6a6cc4', '#382850', .82, '#ff8464', .36, .9, .5, 1.35], [21, '#4a5cb8', '#1e2048', .88, '#8fa8ff', .27, 1.05, .8, .8], [26.5, '#4058b0', '#161c44', .84, '#8fb0ff', .24, 1.05, .85, .7]];
const Sky = { c1: new T3.Color(), c2: new T3.Color() };
Sky.at = h => { let i = 0; while (i < HOUR.length - 2 && h > HOUR[i + 1][0]) i++; const a = HOUR[i], b = HOUR[i + 1], k = clamp((h - a[0]) / (b[0] - a[0]), 0, 1), mix = (q, o) => o.copy(lin(a[q])).lerp(lin(b[q]), k), n = q => lerp(a[q], b[q], k); return { mix, n }; };
Sky.apply = () => {
  const U = W.scene.userData, r = W.room; if (Bot || !r || !U.th) return; const h = D.t / 60; if (r.inside) { U.lampK = 1; return; } const { mix, n } = Sky.at(r.night ? 23 : h), gl = /rain|storm|sleet|blizzard|fog/.test(D.wx) ? .74 : /cloud|drizzle|snow/.test(D.wx) ? .88 : 1, wm = r.warm || 1;
  mix(1, Sky.c1); U.hemi.color.copy(Sky.c1); mix(2, Sky.c2); U.hemi.groundColor.copy(Sky.c2); mix(4, Sky.c2); U.sun.color.copy(Sky.c2); const i = [n(3) * .5 * (.5 + gl / 2), n(5) * 4.3 * gl * wm]; i.was = i; U.i0 = i; if (!Stage.on) { U.hemi.intensity = i[0]; U.sun.intensity = i[1]; }
  U.lampK = Math.max(r.lampMin || 0, n(6)); U.lan = n(7); U.lo = n(8); const day = clamp(n(5) / .6, .2, 1); U.th.dim = lerp(.34, .86, day); const L = U.liq.material.uniforms; L.dim.value = U.th.dim; L.sun.value.copy(U.sun.color).multiplyScalar(1.2); L.lit.value = .3 + .6 * day; U.fx.fog.copy(lin(shade(U.th.liq[0], .8))).multiplyScalar(U.th.dim); U.fx.rim.copy(U.hemi.color).lerp(U.sun.color, .4).multiplyScalar(.75);
  if (U.th.gob) U.gob = [U.th.gob[0] * day, U.th.gob[1], U.th.gob[2]];
};
/* what the sky does here today */
Sky.kind = () => { const r = W.room, w = D.wx, win = D.seas === 3, late = D.t > 1170; if (r.inside) return r.wx || 'none'; if (r.sky) return r.sky; const o = { ...(Wx.K[{ sun: 'shine', cloud: 'mist', wind: 'sand' }[w] || w] || Wx.K.shine) }; o.dim = 1; if (o.ray) o.ray = [o.ray[0] * .5, o.ray[1]]; if (w === 'wind') { o.drop = [90, .16, .1, 1.2, -5, 2.6, 1, '#e8a04a', .9, .9]; o.bank = null; o.wet = 0; } if (late && w === 'sun') { o.ray = null; o.mote = D.seas === 1 ? [36, .1, '#d8ff8a', .1] : [14, .08, '#fff0b0', .08]; } if (win && !/snow|blizzard/.test(w)) o.snow = .62; if (w === 'cloud') o.ray = null; return o; };
Sky.weather = () => { if (!Bot) Wx.apply(W.scene, typeof Sky.kind() === 'string' ? Wx.K[Sky.kind()] : Sky.kind()); };
