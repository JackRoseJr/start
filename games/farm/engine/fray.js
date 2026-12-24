'use strict';
/* How a fight opens, and what it sounds and looks like when a blow lands. */

/* ---------- raising the curtain ---------- */
/* Everything is built, fetched and drawn once behind the closed iris, so nothing appears late. */
Bt.gate = false;
Bt.raise = async b => {
  if (!Bt.gate || Bot) return; Bt.gate = false; const all = [...b.team, ...b.foes], sh = $('#shutter');
  if (typeof Cast !== 'undefined' && Cast.on) { all.forEach(u => Cast.lively(u.o)); await Cast.settled(4000); }
  try { R3.compile(Bt.scene, Cam.cam); draw(); } catch (e) { console.error(e); } await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  for (const u of b.foes) { u.o.visible = false; u.sh.visible = false; } $('#fight').classList.remove('wings'); if (Demo.on) return Demo.lift(); void fade(false); await wait(230); if (sh) sh.className = '';
};
/* a jolt in the field before the iris shuts */
Bt.clash = async () => { if (Bot || Mode !== 'field') return; Snd.play('clash'); const e = $('#shutter'); if (e) { e.className = ''; void e.offsetWidth; e.className = 'hit'; } shake(.35); await wait(190); };

/* ---------- who is standing on which spot, for the pictures ---------- */
if (!Bot) {
  const stand0 = stand; stand = u => { stand0(u); u.o.userData.unit = u; };
  const cast = u => u && u.o && u.o.userData.cast, ring0 = ring;
  ring = (u, ms, o = {}) => { const p = ring0(u, ms, o); if (o.block) p.then(g => { if (!g) return; const now = performance.now(), l = Array.isArray(u) ? Bt.b ? Bt.b.alive(0) : [] : [u]; for (const x of l) { const S = cast(x); if (S) S.blk = now; } }); return p; };
  const hurt0 = hurt; hurt = async (b, t, d, src, i = {}) => {
    const hp = t.hp, done = hurt0(b, t, d, src, i), lost = hp - t.hp, S = cast(t), F = cast(src); if (hp > 0) { if (lost > 0) Snd.smack(src, t, lost / t.mhp, i); else Snd.play('clink'); }
    if (S && lost > 0 && t.hp > 0) { if (performance.now() - S.blk < 200) S.hurt = -1e9; else if (lost > t.mhp * .22) S.gasp = performance.now() + 340; }
    if (F && src.side && t.hero && lost > t.mhp * .16) setTimeout(() => { F.fun = performance.now() + 900; }, 700); return done; };
  const emote0 = emote; emote = (e, ch, ms, cls) => { const S = cast(e); if (S) { if (/!/.test(ch)) S.gasp = performance.now(); else if (/ha|\^|♪|♥/i.test(ch)) S.fun = performance.now() + 900; } return emote0(e, ch, ms, cls); };
}
