'use strict';
/* Which recording plays where. Every room has its own piece (audio/maps, by level and part) and so does every place a fight can happen (audio/fights, by stage).
   These are the moments that borrow a piece from somewhere else. */
const CUE = {
  valley: 'maps/00',        // the map of the valley
  theft: 'fights/city',     // Nib takes Dimmet's token in the middle of Fennwick
  anchor: 'maps/34-1',      // the first sight of the anchor in the Keep: its music from the end of the story
  family: 'maps/33',        // Sorrel tells Dimmet the truth, and much later his parents hear him say it: the Lamp Court's farewell, both times
  hollow: 'fights/hive',    // he can be a moth who is also a bee
  pens: 'fights/thistle',   // it is raining pens
  villain: 'fights/inside', // Tilly's game at the inn
  wakes: 'maps/12-1',       // the scarecrow gets up in the night and goes to the wood
  race: 'fights/isle',      // the snails: 89 beats a minute, first beat on the first sample
  lost: 'maps/22-2'         // everyone is down
};
const Score = {
  room: (n, i) => ({ n: LEVELS[n].rooms[i].song || TH[LEVELS[n].rooms[i].th].song, k: `maps/${String(n).padStart(2, '0')}${LEVELS[n].rooms.length > 1 ? '-' + (i + 1) : ''}` }),
  fight: th => 'fights/' + th,
  /* what is likely to be wanted next in this room, so that it is there in time: its fight, its own cues, then the next room */
  soon(n, i) {
    const r = LEVELS[n].rooms[i], src = W.ents.map(e => e.t === 'foe' ? 'fight(' : Object.values(e).filter(f => typeof f === 'function').join(' ')).join(' ') + r.ents, l = [];
    if (/\bfight\(/.test(src)) { const o = src.match(/fight\([^)]*th: '([a-z]+)'/); Snd.ready(Score.fight(r.bth || r.th)); if (o) l.push(Score.fight(o[1])); }
    for (const m of src.matchAll(/CUE\.([a-z]+)/g)) l.push(CUE[m[1]]); for (const m of src.matchAll(/runGame\(\{ th: '([a-z]+)'(?:, tune: '([a-z]+)')?/g)) l.push(Score.fight(m[2] || m[1])); if (/snailRace\(/.test(src)) l.push(CUE.race);
    l.push(i + 1 < LEVELS[n].rooms.length ? Score.room(n, i + 1).k : CUE.valley); Snd.soon(...new Set(l));
  }
};
