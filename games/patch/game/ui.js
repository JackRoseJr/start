// Patch's own drawings for the menus: doors, house fronts and the target-time ruler. One rule holds everywhere: a lit window means yes.
import { GAME } from '../../twirl-engine/game.js';
import { fmt } from '../../twirl-engine/menus.js';

const $ = s => document.querySelector(s);
/** One front door. s: open, done, next, boss, n (its number on the street). */
export const door = s => {
  const cls = `door${s.done ? ' lit' : ''}${s.open ? '' : ' shut'}${s.next ? ' next' : ''}${s.boss ? ' big' : ''}`, lamp = x => s.next ? `<path class="glow" d="M${x - 15} 15L${x - 5} 7h10l10 8z"/><path class="ink" d="M${x - 6} 1h12l3 6h-18z"/>` : '';
  const star = s.clean ? '<path class="star" d="M38-3l3.6 7.6 8.4 1-6.2 5.7 1.7 8.2-7.5-4.2-7.5 4.2 1.7-8.2L26 5.6l8.4-1z"/>' : '';
  if (s.boss) return `<svg class="${cls}" viewBox="0 0 132 112" aria-hidden="true"><path class="ink" d="M4 112V50C4 26 36 14 66 14s62 12 62 36v62z"/><path class="leaf" d="M10 106V51c0-19 26-30 53-31v86zM122 106V51c0-19-26-30-53-31v86z"/><path class="pane" d="M20 56c0-12 14-19 34-20v20zM112 56c0-12-14-19-34-20v20z"/><path class="rec" d="M20 66h34v32H20zM78 66h34v32H78z"/><path class="ink" d="M58 60a3 3 0 1 0 .1 0zM74 60a3 3 0 1 0 .1 0zM0 106h132v6H0z"/>${lamp(66)}${s.open ? '' : '<path class="board" d="M2 44l126 26-3 12L-1 56zM130 52L6 84l3 12 124-32z"/>'}</svg>`;
  return `<svg class="${cls}" viewBox="0 0 76 112" aria-hidden="true"><path class="ink" d="M8 16h60v90H8z"/><path class="leaf" d="M13 21h50v85H13z"/><path class="pane" d="M20 28h16v13H20zM40 28h16v13H40zM20 45h16v13H20zM40 45h16v13H40z"/><path class="rec" d="M20 76h16v24H20zM40 76h16v24H40z"/><text x="38" y="71.5">${s.n}</text><path class="ink" d="M58 64a2.8 2.8 0 1 0 .1 0zM2 106h72v6H2z"/>${lamp(38)}${star}${s.open ? '' : '<path class="board" d="M1 38l72 16-2 11L-1 49zM74 66L3 84l2 11 72-18z"/>'}</svg>`;
};
/** Rooflines, one per world: barn, witch's hat, molars, ship, tent, dome. */
const ROOF = ['M0 60L34 26 100 4h100l66 22 34 34z', 'M0 60c70-3 116-16 138-48L186 0l-20 17c18 28 66 41 134 43z', 'M0 60V28C2 4 44 6 50 26 56 4 98 4 100 28 104 4 146 4 150 28 154 4 196 4 200 28 204 4 246 4 250 26 256 6 298 4 300 28v32z', 'M0 60L18 30h62V22h8V2h5l34 11-34 9v8h142l65 30z', 'M0 60C84 50 138 30 147 8V0h22l-8 6 8 6h-16c10 20 64 38 147 48z', 'M0 60C22-20 278-20 300 60z'];
const miss = l => [!l.done && 'the moon drop', l.hasPrism && !l.prism && 'the full-size bar', !l.boss && l.stamp < 3 && 'the gold fang'].filter(Boolean);
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
let model = null;
function info(id) {
  const l = model?.worlds.flatMap(w => w.levels).find(x => x.id === id), e = $('#m-info'); if (!l) { e.innerHTML = ''; return; } const m = miss(l);
  e.innerHTML = `<h3>${l.name}</h3><p>${l.kind}${l.best ? `. Best ${fmt(l.best)}${l.boss ? '' : `, gold ${fmt(l.gold)}`}${l.few === 0 ? ', and never fell' : l.few ? `, fewest falls ${l.few}` : ''}` : l.boss || !l.open ? '' : `. Gold is ${fmt(l.gold)}`}</p><p>${!l.open ? l.why : l.boss ? l.done ? 'Beaten' : 'Knock when you are ready' : m.length ? `Still here: ${list(m)}` : 'You have cleaned this one out'}</p>`;
}
export const UI = {
  door,
  map(m) {
    model = m; $('#m-info').innerHTML = '';
    const marks = l => l.boss ? '' : `<span class="aw">${`<i class="${l.done ? 'got' : ''}">${GAME.icons.shard}</i>`}${l.hasPrism ? `<i class="${l.prism ? 'got' : ''}">${GAME.icons.prism}</i>` : ''}<i class="${l.stamp ? 'got' : ''}">${GAME.icons.stamp(m.stampColor(l.stamp))}</i></span>`;
    $('#map .grid').innerHTML = m.worlds.length ? m.worlds.map(w => `<section class="house${w.levels.some(l => l.open) ? '' : ' dark'}" style="--w:${w.color}"><svg class="roof" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="${ROOF[w.w]}"/></svg><h3>${w.name}<small>${w.done} of ${w.total}</small></h3><div class="doors">${w.levels.map(l => `<button data-id="${l.id}" class="${l.boss ? 'boss' : ''}${l.next ? ' next' : ''}" ${l.open ? '' : 'disabled'}>${door(l)}<b>${l.name}</b><small>${l.next ? 'Next door' : !l.open ? l.why === 'Locked' ? 'Boarded up' : l.why : l.skip ? 'Skipped for now' : l.best ? `${fmt(l.best)}${!l.boss && l.best > l.gold ? `<i class="off" title="Seconds off gold">+${(l.best - l.gold).toFixed(1)}</i>` : ''}` : l.done ? 'Beaten' : 'Open'}</small>${marks(l)}</button>`).join('')}</div></section>`).join('') : '<p class="none">No doors to show. Choose Every kind above, or show everything.</p>';
    if (!this.on) { this.on = true; const g = $('#map .grid'), f = e => { const b = e.target.closest('[data-id]'); if (b) info(b.dataset.id); }; g.addEventListener('focusin', f); g.addEventListener('pointerover', f); }
  },
  card(id) { const l = GAME.levels[id], c = $('#card'); c.style.setProperty('--w', GAME.mapColors[l.world]); c.querySelector('.at').innerHTML = door({ open: true, boss: l.boss, n: GAME.order[l.world].indexOf(id) + 1 }); c.querySelector('small').textContent = l.boss ? l.kind : `${l.kind} in ${GAME.worlds[l.world]}`; },
  /** Your time against the three targets, on one line. */
  results({ t, st, par }) {
    const a = par * .4, b = par * 1.75, x = v => Math.min(100, Math.max(0, (v - a) / (b - a) * 100)), p = $('#res p'); p.textContent = p.textContent.replace(/^Time [\d:.]+[,.] ?/, '').replace(/^./, c => c.toUpperCase());
    $('#r-more .goals').outerHTML = `<div class="goals"><b class="time">${fmt(t)}</b><div class="line">${[[3, .72, 'Gold'], [2, 1, 'Silver'], [1, 1.6, 'Bronze']].map(([k, f, n]) => `<span class="${st >= k ? 'on' : ''}" style="left:${x(par * f)}%">${GAME.icons.stamp(['', '#b8733c', '#8f9bb8', '#e8a21c'][k])}${n}<br>${fmt(par * f)}</span>`).join('')}<i class="you" style="left:${x(t)}%" title="Your time">${GAME.icons.life}</i></div></div>`;
  },
};
