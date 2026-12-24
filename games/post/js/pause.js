'use strict';
/* The pause menu. Escape, P, Start or the button in the corner, anywhere on the round. */
const Pause = { on: false };
Pause.can = () => !Bot && !Pause.on && !Demo.on && D && /^(field|battle|mini|map)$/.test(Mode) && !$('#sheets').children.length && $('#iris').classList.contains('open') && $('#inter').classList.contains('hide');
Pause.open = () => {
  if (!Pause.can()) return; if (In.onUp) In.onUp('a'); /* a held note is let go, not lost */ Pause.on = true; Clock.stop(); In.letGo(); Snd.play('open'); const loud0 = Snd.duck(.35); if (Mode === 'mini') Snd.halt(true); document.body.classList.add('paused'); for (const k in In.down) In.down[k] = 0;
  const w = el('div', '', ''); w.id = 'pause'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'Paused'); const here = Mode === 'map' ? 'The Carillon Valley' : W.lv ? W.lv.name : '', out = Mode === 'field' && !W.busy || Mode === 'map', fight = Mode === 'battle';
  w.innerHTML = `<div class="pz"><div class="pl"><h2>Paused</h2><p>${esc(here)}${fight ? ', in the middle of a fight' : D.goal && Mode === 'field' ? `. ${esc(D.goal)}.` : ''}</p><div class="rows"></div></div><div class="pr">${[...D.team, ...D.have.filter(i => !D.team.includes(i))].slice(0, 6).map(id => { const h = D.heroes[id], hp = clamp(h.hp, 0, maxHp(id)); return `<div class="ph${hp < maxHp(id) * .3 ? ' low' : ''}"><img src="${faceOf(heroModel(id))}" alt=""><div><b>${HEROES[id].n}</b><small>Level ${h.l}</small><span class="bar"><i style="width:${hp / maxHp(id) * 100}%"></i></span></div><span class="hpn num">${hp}<small> of ${maxHp(id)}</small></span></div>`; }).join('')}<p>${D.have.length > 6 ? `and ${D.have.length - 6} more. ` : ''}${Math.floor(D.bp)} breath, ${D.coins} coins</p></div></div>`;
  document.body.append(w); const L = w.querySelector('.rows'), bs = []; let stop = null;
  const add = (t, s, f) => { const b = el('button', '', `<span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span>`); b.onclick = f; L.append(b); bs.push(b); }, arm = (at = 0) => { stop = steer(bs, { start: at, onB: close }); };
  const close = then => { if (!Pause.on) return; if (stop) stop(); w.remove(); Pause.on = false; document.body.classList.remove('paused'); Snd.duck(loud0); Snd.halt(false); Clock.go(); refreshTouch(); if (typeof then === 'function') then(); };
  const under = (i, f) => () => { stop(); stop = null; w.classList.add('under'); Snd.play('tick'); f(() => { w.classList.remove('under'); arm(i); }); };
  add('Carry on', '', () => { Snd.play('ok'); close(); });
  if (out) add('Open the bag', 'Party, items, growth and chimes', () => close(() => openMenu(Mode === 'map' ? 'map' : 'field')));
  { const i = bs.length; add('Meet the cast', 'Everybody and everything in the valley', under(i, back => CastPage.open(back))); }
  { const i = bs.length; add('Settings', 'Sound, music, weather, picture and timing', under(i, back => { const s = sheet('Settings', back); s.nav(settingRows(s.b)); })); }
  { const i = bs.length; add('Controls', '', under(i, back => { const s = sheet('Controls', back); s.b.insertAdjacentHTML('beforeend', KEYS); const b = el('button', 'plate', 'Got it'); b.style.marginTop = '20px'; b.onclick = () => s.close(); s.b.append(b); s.nav([b]); })); }
  if (Mode === 'field' && !W.busy) add('Go back to the map', 'Leave this place for now', () => close(() => leaveLevel()));
  add(D.practice ? 'Stop practising and go to the title' : 'Save and go to the title', fight ? 'This fight starts again from its room' : '', () => { writeSave(); if (Mode === 'map' || Mode === 'field' && !W.busy) close(() => toTitle()); else location.reload(); });
  Pause.close = close; arm(); refreshTouch();
};
{
  const press = In.press, release = In.release;
  In.press = a => { if (a === 'pause') { if (Pause.on) { if (!$('#sheets').children.length) return Pause.close(); a = 'menu'; } else if (Pause.can()) return Pause.open(); else a = 'menu'; } press(a); };
  In.release = a => { if (Pause.on) { In.down[a] = 0; return; } release(a); };
  const b = $('#pauseBtn'); b.addEventListener('click', () => { Snd.wake(); In.press('pause'); }); b.addEventListener('pointerdown', e => e.stopPropagation());
  document.addEventListener('visibilitychange', () => { if (document.hidden && (Mode === 'battle' || Mode === 'mini')) Pause.open(); });
  const m0 = refreshTouch; refreshTouch = () => { m0(); if (Demo.on) show('#touch', false); show(b, !Pause.on && !Demo.on && !Bot && /^(field|battle|mini|map)$/.test(Mode) && !$('#sheets').children.length); };
}
/* the figure on the map wears what Posy wears now */
if (!Bot) { const o0 = openMap; openMap = async (...a) => { const r = await o0(...a); Growth.dress(); if (!Demo.on) await Growth.due(); return r; }; }
