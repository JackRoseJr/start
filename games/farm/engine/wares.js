'use strict';
/* Pictures for everything you can carry, wear, swing or pick up. */
const Ware = { by: {} };
if (!Bot) {
  const S = Ware.by; for (const k in ITEM) S[ITEM[k].n] = k; for (const k in CHARM) S[CHARM[k].n] = k; for (const h in HEROES) { HEROES[h].wep.forEach((n, i) => { S[n] = `w-${h}-${i}`; }); HEROES[h].coat.forEach((n, i) => { S[n] = `a-${h}-${i}`; }); } for (let i = 1; i < 8; i++) S[CHIME[i][0]] = 'chime-' + i;
  for (const [k, m] of [['tea', 'g_tea'], ['strong', 'g_tea'], ['pot', 'g_tea'], ['honey', 'g_jar'], ['comb', 'g_jar'], ['salts', 'g_jar'], ['tonic', 'g_jar'], ['soap', 'g_soap'], ['cracker', 'g_bang'], ['snack', 'g_bag'], ...Object.keys(CHARM).map(k => [k, 'g_charm'])]) { KINSHADOW['o-' + k] = m; if (ITEM[k]) GIFT[k] = 'o-' + k; }
}
const ware = (n, c = 'ware') => { const k = Ware.by[n]; return k ? `<img class="${c}" src="${Ware.src ? Ware.src(k) : `../post/cast/items/${k}.webp`}" alt="" loading="lazy">` : ''; };
