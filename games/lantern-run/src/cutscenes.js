// Animated in-engine cutscenes: shots with camera moves, actors, palette steps and dialogue.
const ease = u => u * u * (3 - 2 * u), cl = u => Math.max(0, Math.min(1, u)), lerp = (a, b, u) => a + (b - a) * u;
const SILH = new Uint8Array(256).fill(C.n1); SILH[255] = 255;
let GYL = 140;
function hero(x, d, anim, f, extra) { return drawHero(Math.round(x), GYL, Object.assign({ d, anim, t: f }, extra || {})); }
function elder(x, d, anim, f) { return drawElder(Math.round(x), GYL, { d, anim, t: f }); }
function drawParts(cx = 0, cy = 0) { for (const q of parts) { const a = q.life / q.max, x = Math.round(q.x - cx), y = Math.round(q.y - cy); if (a < .3 && (x + y) % 2) continue; if (q.sz > 1) rect(x, y, 2, 2, q.c); else px(x, y, q.c); } }
function stepParts() { for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.x += q.vx; q.y += q.vy; q.vy += q.g; q.life--; if (q.life <= 0) parts.splice(i, 1); } }
function worldScene(wid, camx, f) { drawBG(wid, camx, 0, f); stageGround(wid, GYL); }
function card(title, sub, y, k) { const w = Math.max(textW(title), textW(sub)) + 28, x = Math.round(160 - w / 2), yy = Math.round(lerp(-50, y, ease(cl(k)))); box(x, yy, w, 34); textC(title, 160, yy + 8, C.gold); textC(sub, 160, yy + 20, C.w); }
function drawBirds(f, camx) { for (let i = 0; i < 5; i++) { const x = ((i * 70 + f * .5 - camx * .3) % 380 + 380) % 380 - 30, y = 40 + i * 9 + Math.sin(f * .1 + i) * 3, up = (f >> 3) % 2; px(x, y, C.ink); px(x + 1, y + (up ? -1 : 1), C.ink); px(x + 2, y + (up ? -2 : 1), C.ink); px(x - 1, y + (up ? -1 : 1), C.ink); px(x - 2, y + (up ? -2 : 1), C.ink); } }
function wave(bx, f) { // the Hush sweeping across
  for (let y = 0; y < H; y++) { const e = Math.round(bx + Math.sin(y * .13 + f * .09) * 7 + Math.sin(y * .31 - f * .05) * 3); const d = screen.d; for (let x = 0; x < Math.min(W, e - 7); x++) { const i = y * W + x; d[i] = DARK[d[i]]; } for (let x = Math.max(0, e - 7); x < Math.min(W, e + 3); x++) { const i = y * W + x; d[i] = BAY4[(y & 3) * 4 + (x & 3)] < 9 ? DARK2[d[i]] : DARK[d[i]]; } }
}
const _sil = newBuf(100, 90, 255);
function silhouetteBoss(kd, x, y, st) { setTarget(_sil); _sil.d.fill(255); drawBoss(kd, 50, 80, st); setTarget(null); blit(_sil, Math.round(x) - 50, Math.round(y) - 80, false, SILH); }
const NOTE = (x, y, c) => { rect(x, y + 3, 3, 2, c); rect(x + 2, y, 1, 4, c); px(x + 3, y, c); };
const ALL5 = ['GREEN', 'BLUE', 'RED', 'WHITE', 'VIOLET'];

function openingShots() {
  return [
    { dur: 7, col: 4, music: 'dawn', say: [{ at: 3.9, who: 'wick', mood: 'happy', text: "There! Good morning, little lamp." }, { at: 5.2, who: 'elder', mood: 'talk', text: "Gently, Wick. A flame lit with patience burns twice as long." }],
      draw(t, f, cs) { const cam = lerp(40, 110, ease(cl(t / 7))); GYL = 142; const lampOn = t > 3.3; drawVillage(cam, { mode: 'day', tower: 1, lamps: [lampOn, 0, 0, 0], posts: [190, 330, 480, 620], t: f, winLit: () => false });
        elder(120 - cam, 1, 'idle', f); const an = t < 2.4 ? 'idle' : t < 3.8 ? 'flare' : 'cheer'; hero(165 - cam, 1, an, f);
        if (t > 3.3) cs.once('lit', () => { burst(190, 112, 20, [C.gold, C.w, C.r4], 2.5, 40, .02); sfx('lamp'); }); drawParts(cam, 0); } },
    { dur: 6, col: 4, say: [{ at: 1.2, who: 'tale', text: "For a thousand years the Great Lantern lit every window in Emberhollow, and five Beacons carried its flame to the far corners of the realm." }],
      draw(t, f) { const cam = lerp(250, 400, ease(cl(t / 6))); drawVillage(cam, { mode: 'day', tower: 1, lamps: [1, 1, 1, 1], t: f, winLit: () => false }); drawBirds(f, cam); } },
    { dur: 8.5, col: t => Math.max(1, Math.round(4 - cl((t - .8) / 5.2) * 4)), music: null, say: [{ at: 7, who: 'wick', mood: 'sad', text: "...Elder? Where did all the colours go?" }],
      draw(t, f, cs) { const cam = 380, u = cl((t - .8) / 5.4), bx = -30 + u * 400; cs.once('wh', () => sfx('whoosh'));
        const sx = 540 - cam; drawVillage(cam, { mode: 'day', tower: bx < sx ? 1 : 0, lamps: [bx < 190 - cam + 400 ? 1 : 0, 0, 0, 0].map((v, i) => (bx < [190, 330, 480, 620][i] - cam ? 1 : 0)), t: f, winLit: () => false, smoke: bx < 0 });
        elder(300, -1, 'idle', f); hero(262, -1, 'idle', f);
        if (t > .8) wave(bx, f); } },
    { dur: 12, col: 1, music: 'sad', say: [
        { at: 1, who: 'elder', mood: 'sad', text: "The Hush has swallowed the Great Lantern's flame, Wick. Colour, song, warmth... all of it." },
        { at: 1.1, who: 'elder', mood: 'talk', text: "Five Beacons can still carry the fire. But their Keepers have gone silent, and the Hush grows louder with every silence." },
        { at: 1.2, who: 'wick', mood: 'sad', text: "But Elder... I only light the bakery lamp." },
        { at: 1.3, who: 'elder', mood: 'happy', text: "Then you already know the secret. A small light, kept, is never small." },
        { at: 1.4, who: 'elder', mood: 'talk', text: "Take Mote, the last spark of the old flame. It will show you the way." },
        { at: 3.2, who: 'mote', mood: 'talk', text: "BZZ! BZZ-BZZ!" }],
      draw(t, f, cs) { const cam = 150 + Math.sin(t * .3) * 4; GYL = 142; drawVillage(cam, { mode: 'night', tower: 0, lamps: [0, 0, 0, 0], t: f, winLit: () => false, smoke: false });
        const ex = 212 - cam + 70, wx = 170 - cam + 60; const tm = cs.sayI >= 4 ? cs.mt = (cs.mt || 0) + 1 / 60 : 0;
        elder(ex, -1, cs.sayI === 4 ? 'raise' : 'idle', f); hero(wx, 1, 'idle', f);
        const mu = ease(cl(tm / 1.6)); const mx = lerp(ex - 9, wx + 10, mu), my = lerp(GYL - 36, GYL - 30, mu) + Math.sin(f * .1) * 3 - Math.sin(mu * 3.14) * 12;
        if (cs.sayI >= 4) drawMote(mx, my, f); else px(0, 0, 0); } },
    { dur: 6.5, col: 1, say: [], music: 'hope',
      draw(t, f, cs) { const cam = lerp(150, 330, ease(cl(t / 6))); GYL = 142; drawVillage(cam, { mode: 'night', tower: 0, lamps: [0, 0, 0, 0], t: f, winLit: () => false, smoke: false });
        const wx = lerp(120, 260, ease(cl(t / 6.2))) - cam + 60; hero(wx, 1, 'run', f * 1.1); drawMote(wx - 14, GYL - 40 + Math.sin(f * .1) * 4, f);
        if (t > 3) { const k = cl((t - 3) / 1.2); const n = Math.floor(k * 7); rect(0, 54, W, 44, 255); dither(0, 54, W, 44, 255, C.ink, 10); textBig('LANTERN RUN'.slice(0, 7 + Math.max(0, Math.floor(cl((t - 3.4) / 1) * 4))).trim(), 160 - Math.floor(textBigW('LANTERN RUN', 2) / 2), 62, 2, C.gold); if (t > 4.4) textC('A TALE OF SMALL LIGHTS', 160, 84, C.w); } } }
  ];
}
const INTRO = [
  { a: [['elder', 'talk', "THE GREEN BEACON STANDS BEYOND THE THICKET. ITS KEEPER, THORNBACK, IS A GENTLE OLD BEETLE."], ['wick', 'n', "So quiet. No birds, no bees. Only moss."]], b: [['elder', 'sad', "THE HUSH HAS MADE HIM CHARGE AT ANYTHING THAT MOVES. DON'T HURT HIM, WICK. WAKE HIM."], ['mote', 'talk', "BZZ!"]] },
  { a: [['wick', 'sad', "It's so cold... and the snow isn't even crunching."], ['elder', 'talk', "QUEEN RIME SANG THE BLIZZARDS TO SLEEP EACH NIGHT. NOW SHE SINGS NOTHING, AND THE STORM NEVER STOPS."]], b: [['wick', 'n', "Slippery ice, and icicles waiting overhead. Watch your step, Mote."], ['mote', 'sad', "BZZ BZZ... (TOO COLD!)"]] },
  { a: [['wick', 'n', "Hot... and dark. The lava is the only thing glowing."], ['elder', 'talk', "OLD BASALT KEPT TIME BY TAPPING THE CAVERN WALLS. THE HUSH STOLE HIS RHYTHM."]], b: [['elder', 'talk', "KEEP YOUR LANTERN HIGH, WICK. PRESS X TO FLARE WHEN THE DARK CROWDS IN."], ['wick', 'happy', "Light is the one thing the Hush can't swallow!"]] },
  { a: [['wick', 'happy', "We're above the clouds?!"], ['elder', 'talk', "HERON GALE CARRIED NEWS ON THE WIND FOR EVERY LAMPLIGHTER. NOW THE WIND IS JUST WIND."]], b: [['mote', 'talk', "BZZZ!!"], ['wick', 'n', "Hold on to your hat, Mote."]] },
  { a: [['wick', 'sad', "The Clockworks stopped at midnight. Every gear is holding its breath."], ['elder', 'talk', "THE VIOLET BEACON FEEDS THE TOWER ITSELF. THE GREAT LANTERN SITS AT ITS TOP, WICK."]], b: [['hush', 'sad', "...GO... HOME..."], ['wick', 'angry', "No. Not until every lamp is lit."]] }
];
const OUTRO = [
  [['thorn', 'sad', "...Wick? I was charging. I could not stop. The Hush was so loud inside my shell."], ['wick', 'happy', "It's quiet now. Welcome back, Thornback."], ['thorn', 'happy', "Take the green flame, little lamplighter. And listen: the Hush is not a monster. It is lonely."]],
  [['rime', 'sad', "A hum... I heard a hum through the storm. Was that you?"], ['wick', 'happy', "That was my lantern. It hums when it's happy."], ['rime', 'happy', "Then carry the blue flame. The Hush is no villain, child. It is a song that forgot its ending."]],
  [['basalt', 'sad', "Tap... tap... there. I can feel the beat again."], ['mote', 'happy', "BZZ BZZ! (SING IT AGAIN!)"], ['basalt', 'happy', "Take the red flame. The Hush was someone once, you know. Someone who stayed too long alone in the dark."]],
  [['gale', 'sad', "I carried the Hush's last message once. It said: DON'T LET THE LIGHT GO OUT."], ['gale', 'talk', "I never delivered it. Take the white flame, and deliver it for me."], ['wick', 'happy', "I promise."]]
];
const BEACON_LINES = ["I SEE IT! GREEN LIGHT ON THE HILLS! ONE BEACON BURNS, WICK. FOUR TO GO.", "BLUE LIGHT OVER THE PEAKS! TWO BEACONS BURN. THREE TO GO.", "RED LIGHT IN THE DEEP! THREE BEACONS BURN. TWO TO GO.", "WHITE LIGHT IN THE SKY! FOUR BEACONS BURN. ONLY THE VIOLET ONE IS LEFT."];
function mkSay(list, t0, gap = .01) { return list.map((s, i) => ({ at: t0 + i * gap, who: s[0], mood: s[1], text: s[2] })); }
function introShots(w) {
  const W = WORLDS[w], I = INTRO[w], col = [1, 1, 1, 1, 1][w];
  return [
    { dur: 6.5, col, music: 'hope', say: mkSay(I.a, 3.3),
      draw(t, f, cs) { GYL = 140; const cam = lerp(0, 60, ease(cl(t / 6.5))); worldScene(w, cam, f); const wx = lerp(10, 120, ease(cl(t / 5))); hero(wx, 1, t < 5 ? 'run' : 'idle', f); drawMote(wx - 14, GYL - 40 + Math.sin(f * .1) * 4, f); if (t > .3 && t < 3.6) card('WORLD ' + (w + 1), W.name, 10, t < 1 ? (t - .3) / .6 : (t > 3 ? 1 - (t - 3) / .6 : 1)); } },
    { dur: 6, col, say: mkSay(I.b, 2.2),
      draw(t, f, cs) { GYL = 140; const cam = lerp(40, 100, ease(cl(t / 6))); worldScene(w, cam, f); drawBeacon(300 - cam + 40, GYL, w, false, f); const kd = [0, 1, 2, 3, 4][w]; const kx = 255 - cam + 40; const bx = Math.round(kx), by = GYL - (w === 1 || w === 3 || w === 4 ? 6 : 0); silhouetteBoss(kd, bx, by, { t: f, d: -1 });
        hero(60 - cam + 40 + 60, 1, 'idle', f); drawMote(60 - cam + 40 + 46, GYL - 40 + Math.sin(f * .1) * 4, f); } }
  ];
}
function outroShots(w) {
  const O = OUTRO[w], W = WORLDS[w], kd = w;
  return [
    { dur: 8, col: 1, music: 'sad', say: [].concat(mkSay(O, 3.0)),
      draw(t, f, cs) { GYL = 140; worldScene(w, 30, f); const awake = t > 2.7 || cs.sayI > 0; const kx = 220, ky = GYL - (w === 1 || w === 3 ? 6 : 0);
        drawBoss(kd, kx, ky, { t: f, d: -1, dazed: !awake, fly: false }); if (t > 1.6 && t < 3.0) { const k = (t - 1.6) / 1.4; drawFlare(Math.round(150), GYL - 14, Math.round(6 + k * 60), 1 - k); cs.once('fl', () => sfx('flare')); }
        const wx = lerp(30, 150, ease(cl(t / 1.8))); hero(wx, 1, t > 1.6 ? (t < 3 ? 'flare' : 'idle') : 'run', f); drawMote(wx - 14, GYL - 40 + Math.sin(f * .1) * 4, f); } },
    { dur: 9, col: t => t < 2.2 ? 1 : Math.min(4, 1 + Math.floor((t - 2.2) / .5)), music: null, say: [{ at: 5.6, who: 'elder', mood: 'happy', text: BEACON_LINES[w] }],
      draw(t, f, cs) { GYL = 140; worldScene(w, 60, f); const lit = t > 2.2; drawBeacon(190, GYL, w, lit, f);
        const wx = lerp(60, 130, ease(cl(t / 1.4))); hero(wx, 1, t < 1.4 ? 'run' : t < 2.3 ? 'flare' : 'cheer', f); drawMote(wx - 14, GYL - 42 + Math.sin(f * .1) * 4, f);
        if (t > 2.2) cs.once('b', () => { sfx('beacon'); setMusic('win', 4); cs.flash = 4; burst(190, 60, 50, [BEACON_C[w][1], BEACON_C[w][2], C.w, C.gold], 4, 60, .02); });
        drawParts(0, 0);
        if (t > 3.6) { for (let i = 0; i < 5; i++) { const ix = 160 - 56 + i * 28, lit_ = i < w || (i === w); const c = BEACON_C[i]; rect(ix - 5, 150, 11, 17, C.ink); rect(ix - 4, 151, 9, 15, lit_ ? c[0] : C.s1); if (lit_) { rect(ix - 2, 154, 5, 8, c[2]); dither(ix - 9, 146, 19, 25, 255, c[1], 3); } } textC((w + 1) + ' OF 5 BEACONS LIT', 160, 174 - 3, C.w); } } }
  ];
}
function endingShots() {
  return [
    { dur: 7, col: 1, music: 'hush', say: [{ at: 1.5, who: 'hush', mood: 'sad', text: "WHY... DO YOU... KEEP COMING...?" }, { at: 1.6, who: 'wick', mood: 'n', text: "Because someone has to light the lamps." }, { at: 1.7, who: 'hush', mood: 'sad', text: "I lit them once. Alone. For so long I forgot why. The dark was quieter than the lonely." }],
      draw(t, f) { GYL = 150; rect(0, 0, W, H, C.ink); for (let i = 0; i < 40; i++) px(hash(i, 1) * 320, hash(i, 2) * 120, (f >> 4) % 2 ? C.n3 : C.s2); circ(160, 60, 38, C.n1); circ(160, 60, 30, C.n2); dither(110, 20, 100, 80, 255, C.n3, 5); rect(136, 50, 48, 36, C.ink); rect(138, 52, 44, 32, C.s1); rect(150, 60, 20, 16, C.n2); rect(60, GYL, 200, 30, C.ink); rect(62, GYL + 1, 196, 30, C.n3); rect(62, GYL + 1, 196, 3, C.s2);
        drawBoss(4, 215, GYL - 12 + Math.sin(f * .05) * 3, { t: f, d: -1, shield: false }); hero(90, 1, 'idle', f); drawMote(76, GYL - 40 + Math.sin(f * .1) * 4, f); } },
    { dur: 6, col: 1, say: [{ at: 1.2, who: 'wick', mood: 'n', text: "You're the first lamplighter. The one from the old songs." }, { at: 1.3, who: 'hush', mood: 'sad', text: "I was. Now I am only the Hush." }, { at: 1.4, who: 'wick', mood: 'happy', text: "You don't have to light them alone. Not anymore." }, { at: 1.5, who: 'elder', mood: 'talk', text: "WICK! HUM THE LAMPLIGHTER'S SONG!" }],
      draw(t, f) { GYL = 150; rect(0, 0, W, H, C.ink); circ(160, 60, 38, C.n1); circ(160, 60, 30, C.n2); dither(110, 20, 100, 80, 255, C.n3, 5); rect(136, 50, 48, 36, C.ink); rect(138, 52, 44, 32, C.s1); rect(60, GYL, 200, 30, C.ink); rect(62, GYL + 1, 196, 30, C.n3); rect(62, GYL + 1, 196, 3, C.s2);
        drawBoss(4, 205 - ease(cl(t / 5)) * 30, GYL - 12 + Math.sin(f * .05) * 3, { t: f, d: -1, shield: false }); hero(120 + ease(cl(t / 5)) * 20, 1, 'idle', f); drawMote(106 + ease(cl(t / 5)) * 20, GYL - 40 + Math.sin(f * .1) * 4, f); } },
    { dur: 11, col: t => Math.min(4, 1 + Math.floor(t / 2.3)), music: 'dawn', say: [],
      draw(t, f, cs) { GYL = 150; const k = cl((t - 1) / 6); rect(0, 0, W, H, C.ink); circ(160, 60, 38, C.n1); circ(160, 60, 30, k > .3 ? C.r1 : C.n2); dither(110, 20, 100, 80, 255, C.n3, 5);
        rect(136, 50, 48, 36, C.ink); rect(138, 52, 44, 32, k > .15 ? C.gold : C.s1); if (k > .15) { rect(146, 58, 28, 22, C.w); dither(96, 6, 128, 110, 255, C.gold, Math.min(2, Math.floor(k * 4))); }
        rect(60, GYL, 200, 30, C.ink); rect(62, GYL + 1, 196, 30, C.n3); rect(62, GYL + 1, 196, 3, C.s2);
        cs.once('hum', () => sfx('beacon')); for (let i = 0; i < 6; i++) { const nt = (t * 22 + i * 38) % 150, nx = 120 + Math.sin(nt * .09 + i) * 16 + i * 8, ny = GYL - 44 - nt; if (t > .5 && nt < 120) NOTE(Math.round(nx), Math.round(ny), i % 2 ? C.gold : C.w); }
        { const bx = 175 - ease(cl((t - 4) / 5)) * 10, by = GYL - 12 + Math.sin(f * .05) * 3 + ease(cl((t - 4) / 5)) * 12; if (t > 6.5) silhouetteBoss(4, bx, by, { t: f, d: -1, shield: false, dazed: false }); else drawBoss(4, bx, by, { t: f, d: -1, shield: false, dazed: false }); }
        hero(140, 1, t > 1 ? 'cheer' : 'idle', f); drawMote(126, GYL - 44 + Math.sin(f * .1) * 4, f); } },
    { dur: 11, col: 4, music: 'dawn', say: [{ at: 4.6, who: 'wick', mood: 'happy', text: "Good morning, little lamp." }, { at: 4.7, who: 'hush', mood: 'happy', text: "...Good morning." }, { at: 4.8, who: 'elder', mood: 'happy', text: "Patience, lamplighters. A small light, kept, is never small." }],
      draw(t, f, cs) { const cam = lerp(110, 60, ease(cl(t / 8))); GYL = 142; const lampOn = t > 4.2; drawVillage(cam, { mode: 'day', tower: 1, lamps: [lampOn, 1, 1, 1], posts: [190, 330, 480, 620], t: f, winLit: () => true }); drawBirds(f, cam);
        elder(120 - cam, 1, 'idle', f); hero(165 - cam, 1, t < 3.0 ? 'run' : t < 4.4 ? 'flare' : 'cheer', f, {}); drawMote(150 - cam, GYL - 40 + Math.sin(f * .1) * 4, f);
        const hx = 205 - cam; rect(hx - 3, GYL - 9, 7, 9, C.ink); circ(hx, GYL - 12, 6, C.ink); circ(hx, GYL - 12, 5, C.n2); rect(hx - 3, GYL - 9, 7, 8, C.n2); rect(hx - 3, GYL - 14, 2, 2, C.w); rect(hx + 1, GYL - 14, 2, 2, C.w); rect(hx - 3, GYL - 14 + 1, 1, 1, C.ink);
        if (t > 4) cs.once('lit', () => { burst(190, 112, 20, [C.gold, C.w, C.r4], 2.5, 40, .02); sfx('lamp'); }); drawParts(cam, 0); } },
    { dur: 8, col: 4, say: [], music: null,
      draw(t, f) { rect(0, 0, W, H, C.ink); gradient(0, 0, W, H, [C.n1, C.n2, C.v1, C.r1, C.r2, C.r3, C.gold]); dither(0, 100, W, 80, 255, C.r4, 4); circ(160, 118, 22, C.gold); circ(160, 118, 15, C.w); rect(0, 140, W, 40, C.ink); for (let i = 0; i < 7; i++) rect(i * 50 + 10, 130 - (i * 13) % 24, 30, 30, C.ink);
        textC('THE END', 160, 40, C.gold); if (t > 2) textC('THANK YOU FOR CARRYING THE LIGHT', 160, 56, C.w); } }
  ];
}
function bonusShots() {
  const blob = (hx, GY, f) => { rect(hx - 3, GY - 9, 7, 9, C.ink); circ(hx, GY - 12, 6, C.ink); circ(hx, GY - 12, 5, C.n2); rect(hx - 3, GY - 9, 7, 8, C.n2); rect(hx - 3, GY - 14, 2, 2, C.w); rect(hx + 1, GY - 14, 2, 2, C.w); };
  return [
    { dur: 11, col: 3, music: 'dawn', say: [{ at: 3.2, who: 'wick', mood: 'happy', text: "Every ember, every lamp. The whole stair is glowing." }, { at: 3.3, who: 'hush', mood: 'happy', text: "I never knew there could be so many." }, { at: 3.4, who: 'wick', mood: 'happy', text: "Same time tomorrow? Bring the song." }, { at: 3.5, who: 'hush', mood: 'happy', text: "...Same time." }],
      draw(t, f, cs) { GYL = 138; gradient(0, 0, W, H, [C.ink, C.n1, C.n2, C.v1, C.r1]); for (let i = 0; i < 50; i++) { const tw = (f + i * 9 >> 4) % 3; px(hash(i, 3) * 320, hash(i, 4) * 120, tw ? C.w : C.s3); }
        rect(30, GYL, 260, 12, C.ink); rect(32, GYL + 1, 256, 10, C.s3); rect(32, GYL + 1, 256, 2, C.w); dither(0, GYL + 12, W, 30, 255, C.n2, 6);
        for (let i = 0; i < 5; i++) { const lx = 60 + i * 52, on = t > .6 + i * .55; drawLamp(lx, GYL, on, f); if (on) cs.once('l' + i, () => { sfx('lamp'); burst(lx, GYL - 28, 10, [C.gold, C.w], 2, 30, .02); }); }
        hero(92, 1, t > 2.6 ? 'cheer' : 'idle', f); drawMote(78, GYL - 40 + Math.sin(f * .1) * 4, f); blob(122, GYL, f); drawParts(0, 0); } },
    { dur: 7, col: 3, say: [], music: null,
      draw(t, f) { rect(0, 0, W, H, C.ink); gradient(0, 0, W, H, [C.ink, C.n1, C.v1]); textC("THE LAMPLIGHTER'S STAIR", 160, 70, C.gold); if (t > 1.5) textC('A SMALL LIGHT, KEPT, IS NEVER SMALL', 160, 88, C.w); } }
  ];
}
class Cutscene {
  constructor(shots, done, opts = {}) { this.shots = shots; this.done = done; this.i = -1; this.skip = 0; this.fd = 4; this.leaving = false; this.flash = 0; this.nextShot(); }
  nextShot() {
    this.i++; if (this.i >= this.shots.length) { this.finish(); return; }
    const s = this.shots[this.i]; this.st = 0; this.flags = {}; this.sayI = 0; this.dlg = null; this.fd = 4; this.leaving = false; this.mt = 0; this.flash = 0; parts.length = 0;
    if (s.music !== undefined) setMusic(s.music, 4);
  }
  once(k, fn) { if (!this.flags[k]) { this.flags[k] = 1; fn(); } }
  finish() { if (this.fin) return; this.fin = true; Game.cutDone(this); }
  update() {
    if (this.fin) return; const s = this.shots[this.i]; if (!s) return;
    if (inp.backP && this.st > 20) { this.finish(); return; }
    if (inp.back) { this.skip++; if (this.skip > 40) { this.finish(); return; } } else this.skip = 0;
    stepParts(); if (this.flash > 0 && this.st % 4 === 0) this.flash--;
    if (this.fd > 0 && !this.leaving) { if (this.st % 3 === 0 || this.dlg) this.fd--; }
    if (this.leaving) { this.leaveT++; if (this.leaveT % 3 === 0) this.fd++; if (this.fd >= 4) this.nextShot(); return; }
    const d = this.dlg;
    if (d) {
      if (!d.done) { const prev = Math.floor(d.shown); d.shown += .64; const cur = Math.floor(d.shown); if (cur !== prev && d.text[cur - 1] !== ' ' && cur % 2 === 0) sfx('blip', WHO[d.who] ? WHO[d.who][2] : 0); if (d.shown >= d.text.length) { d.shown = d.text.length; d.done = true; } if (inp.okP) { d.shown = d.text.length; d.done = true; } }
      else if (inp.okP) { this.dlg = null; this.sayI++; sfx('menu'); }
      this.st += 0; return;
    }
    this.st++;
    const say = s.say && s.say[this.sayI];
    if (say && this.st >= say.at * 60) { this.dlg = { who: say.who, mood: say.mood, text: say.text.toUpperCase(), shown: 0, done: false }; return; }
    if (this.st >= s.dur * 60 && (!s.say || this.sayI >= s.say.length)) { this.leaving = true; this.leaveT = 0; }
  }
  draw() {
    const s = this.shots[this.i]; if (!s) return; const t = this.st / 60, f = this.st; setTarget(null);
    s.draw(t, f, this);
    if (this.dlg) sayBox(this.dlg, this.st + (this.dlg.shown | 0));
    if (this.skip > 0) { rect(0, 0, W, 0, 0); rect(240, 4, 76, 12, C.ink); rect(241, 5, Math.round(74 * this.skip / 40), 10, C.s3); text('SKIPPING', 262, 7, C.w, 255); }
    else if (this.i === 0 && this.st < 240) text('ESC: SKIP', 268, 6, C.s4);
    const col = typeof s.col === 'function' ? s.col(t) : s.col;
    setPalette(col, this.fd, this.flash);
  }
}
