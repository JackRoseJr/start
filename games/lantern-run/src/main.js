// Boot, input, save, scene manager, main loop.
const SAVE_KEY = 'lantern-run-v1';
let SAVE = { started: false, cleared: new Array(21).fill(null), seen: {} };
function loadSave() { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.cleared && (s.cleared.length === 20 || s.cleared.length === 21)) { while (s.cleared.length < 21) s.cleared.push(null); SAVE = s; } } catch (e) { } try { if (localStorage.getItem('lr-snd') === '0') AU.on = false; } catch (e) { } }
let OPT = { shake: 1, assist: 0, timer: 0, hard: 0, style: 0 };
function loadOpt() { try { const o = JSON.parse(localStorage.getItem('lr-opt')); if (o) OPT = { shake: o.shake ? 1 : 0, assist: o.assist ? 1 : 0, timer: o.timer ? 1 : 0, hard: o.hard ? 1 : 0, style: (o.style | 0) }; applyStyle(OPT.style); } catch (e) { } }
function saveOpt() { try { localStorage.setItem('lr-opt', JSON.stringify(OPT)); } catch (e) { } }
function saveGame() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { } }
function resetSave() { SAVE = { started: true, cleared: new Array(21).fill(null), seen: {} }; saveGame(); }

const inp = { run: 0, runP: 0, l: 0, r: 0, u: 0, d: 0, jump: 0, flare: 0, back: 0, ok: 0, jumpP: 0, flareP: 0, okP: 0, backP: 0, pauseP: 0, leftP: 0, rightP: 0, upP: 0, downP: 0 };
const KEYS = {
  ArrowLeft: ['l', 'leftP'], KeyA: ['l', 'leftP'], ArrowRight: ['r', 'rightP'], KeyD: ['r', 'rightP'], ArrowUp: ['u', 'upP', 'jump', 'jumpP'], KeyW: ['u', 'upP', 'jump', 'jumpP'], ArrowDown: ['d', 'downP'], KeyS: ['d', 'downP'],
  KeyZ: ['jump', 'jumpP', 'ok', 'okP'], Space: ['jump', 'jumpP', 'ok', 'okP'], KeyK: ['jump', 'jumpP'], Enter: ['ok', 'okP'], KeyX: ['flare', 'flareP', 'back', 'backP'], KeyJ: ['flare', 'flareP'], ShiftLeft: ['run', 'runP'], ShiftRight: ['run', 'runP'], KeyC: ['run', 'runP'], PadRun: ['run', 'runP'], Escape: ['back', 'backP', 'pause', 'pauseP'], KeyP: ['pause', 'pauseP'], PadL: ['l', 'leftP'], PadR: ['r', 'rightP'], PadU: ['u', 'upP'], PadD: ['d', 'downP'], PadA: ['jump', 'jumpP', 'ok', 'okP'], PadB: ['flare', 'flareP', 'back', 'backP'], PadS: ['pause', 'pauseP'], Backspace: ['back', 'backP']
};
const held = {};
// ── key bindings (remappable jump / flare / run) and haptics ──
const DEF_BINDS = { jump: 'KeyZ', flare: 'KeyX', run: 'ShiftLeft' };
const BIND_MAP = { jump: ['jump', 'jumpP', 'ok', 'okP'], flare: ['flare', 'flareP', 'back', 'backP'], run: ['run', 'runP'] };
let BINDS = Object.assign({}, DEF_BINDS), REBIND = null;
function applyBinds(old) { for (const k in BIND_MAP) { if (old && old[k] && old[k] !== BINDS[k]) delete KEYS[old[k]]; KEYS[BINDS[k]] = BIND_MAP[k]; } }
function loadBinds() { try { const b = JSON.parse(localStorage.getItem('lr-keys')); if (b) { const o = BINDS; BINDS = Object.assign({}, DEF_BINDS, b); applyBinds(o); } } catch (e) { } }
function saveBinds() { try { localStorage.setItem('lr-keys', JSON.stringify(BINDS)); } catch (e) { } }
const FORBID = ['Escape', 'Enter', 'Backspace', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyA', 'KeyD', 'KeyW', 'KeyS', 'KeyP', 'Tab'];
function setBind(act, code) { if (FORBID.includes(code)) return false; for (const k in BINDS) if (k !== act && BINDS[k] === code) return false; const old = Object.assign({}, BINDS); BINDS[act] = code; applyBinds(old); saveBinds(); return true; }
function resetBinds() { const old = Object.assign({}, BINDS); BINDS = Object.assign({}, DEF_BINDS); applyBinds(old); saveBinds(); }
function keyName(code) { const n = { Space: 'SPACE', ShiftLeft: 'L-SHIFT', ShiftRight: 'R-SHIFT', ControlLeft: 'L-CTRL', ControlRight: 'R-CTRL', AltLeft: 'L-ALT', AltRight: 'R-ALT' }[code]; if (n) return n; if (code.startsWith('Key')) return code.slice(3); if (code.startsWith('Digit')) return code.slice(5); return code.toUpperCase().slice(0, 9); }
function haptic(ms) { if (!OPT.shake) return; try { if (navigator.vibrate) navigator.vibrate(ms); const gps = navigator.getGamepads ? navigator.getGamepads() : []; for (const gp of gps) if (gp && gp.vibrationActuator && gp.vibrationActuator.playEffect) gp.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: .6, weakMagnitude: .3 }).catch(() => { }); } catch (e) { } }
function keyDown(code) { const m = KEYS[code]; if (!m) return false; if (held[code]) return true; held[code] = 1; for (let i = 0; i < m.length; i += 2) { inp[m[i]] = 1; inp[m[i + 1]] = 1; } return true; }
function keyUp(code) { const m = KEYS[code]; if (!m) return false; held[code] = 0; for (let i = 0; i < m.length; i += 2) { let still = 0; for (const c in held) if (held[c] && KEYS[c] && KEYS[c].includes(m[i])) still = 1; inp[m[i]] = still; } return true; }
function clearEdges() { inp.jumpP = inp.flareP = inp.okP = inp.backP = inp.pauseP = inp.leftP = inp.rightP = inp.upP = inp.downP = 0; }
const SECRET = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowRight']; let secretBuf = [];
addEventListener('keydown', e => { if (e.code === 'Backquote') window.DBG = !window.DBG; secretBuf.push(e.code); if (secretBuf.length > SECRET.length) secretBuf.shift(); if (secretBuf.join() === SECRET.join() && Game.scene && Game.scene.constructor.name === 'Title' && !SAVE.rainbow) { SAVE.rainbow = 1; saveGame(); sfx('1up'); Game.scene.note = 'SECRET FOUND: RAINBOW TRAIL'; Game.scene.noteT = 240; secretBuf = []; } });
addEventListener('keydown', e => { if (REBIND) { const f = REBIND; REBIND = null; e.preventDefault(); f(e.code); return; } if (keyDown(e.code)) { e.preventDefault(); audioInit(); } });
addEventListener('keyup', e => { if (keyUp(e.code)) e.preventDefault(); });
addEventListener('blur', () => { for (const c in held) if (held[c]) keyUp(c); autoPause(); });
function autoPause() { const s = Game.scene; if (s instanceof Play && s.state === 'play' && !s.paused) { s.paused = true; s.pmenu = 0; } }
document.addEventListener('visibilitychange', () => { if (document.hidden) autoPause(); });

const Game = {
  scene: null, trans: null,
  go(make) { if (this.trans) return; this.trans = { ph: 'out', t: 0, make }; },
  set(make) { this.scene = make(); },
  newGame() { SAVE.started = true; saveGame(); this.go(() => new Cutscene(openingShots(), () => Game.go(() => new RealmMap(0)))); },
  cont() { this.go(() => new RealmMap()); },
  enterWorld(w) {
    if (!SAVE.seen['i' + w]) { SAVE.seen['i' + w] = 1; saveGame(); this.go(() => new Cutscene(introShots(w), () => Game.go(() => new WorldMap(w)))); }
    else this.go(() => new WorldMap(w));
  },
  levelDone(lid, stats) {
    const L = LEVELS[lid];
    if (L.bonus) { if (!SAVE.seen.bonus) { SAVE.seen.bonus = 1; saveGame(); this.go(() => new Cutscene(bonusShots(), () => Game.go(() => new Title()))); } else this.go(() => new Title()); return; }
    if (L.boss) {
      if (L.w < 4) this.go(() => new Cutscene(outroShots(L.w), () => Game.go(() => new RealmMap(L.w + 1))));
      else this.go(() => new Cutscene(endingShots(), () => Game.go(() => new Credits())));
    } else this.go(() => new WorldMap(L.w, lid));
  },
  toMap(w) { this.go(() => new WorldMap(w)); },
  cutDone(cs) { cs.done(); }
};
function updateGame() {
  const tr = Game.trans;
  if (tr) {
    tr.t++; if (tr.ph === 'out' && tr.t >= 22) { Game.scene = tr.make(); tr.ph = 'in'; tr.t = 0; }
    else if (tr.ph === 'in' && tr.t >= 22) Game.trans = null;
    if (tr.ph === 'in' || tr.t < 22) { if (Game.scene && tr.ph === 'in') Game.scene.update(); }
    return;
  }
  Game.scene.update();
}
function drawGame() {
  setTarget(null); Game.scene.draw();
  const tr = Game.trans;
  if (tr) { const k = tr.ph === 'out' ? tr.t / 22 : 1 - tr.t / 22, steps = [1, 1, 2, 2, 4, 8, 16]; const sz = steps[Math.min(6, Math.floor(k * 7))]; mosaic(sz); setPalette(pal.color, Math.max(pal.fade, Math.min(4, Math.floor(k * 5))), pal.flash); }
  present();
}
function pollPad() {
  let gp = null; try { for (const g of (navigator.getGamepads ? navigator.getGamepads() : [])) if (g && g.connected) { gp = g; break; } } catch (e) { }
  const want = { PadL: 0, PadR: 0, PadU: 0, PadD: 0, PadA: 0, PadB: 0, PadS: 0, PadRun: 0 };
  if (gp) { const b = i => gp.buttons[i] && gp.buttons[i].pressed, ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
    want.PadL = b(14) || ax < -.45 ? 1 : 0; want.PadR = b(15) || ax > .45 ? 1 : 0; want.PadU = b(12) || ay < -.6 ? 1 : 0; want.PadD = b(13) || ay > .6 ? 1 : 0;
    want.PadA = b(0) || b(3) ? 1 : 0; want.PadB = b(1) || b(2) ? 1 : 0; want.PadS = b(9) ? 1 : 0; want.PadRun = b(4) || b(5) || b(6) || b(7) ? 1 : 0; }
  for (const k in want) { if (want[k] && !held[k]) { keyDown(k); audioInit(); } else if (!want[k] && held[k]) keyUp(k); }
}
let accT = 0, lastT = 0;
function frame(now) {
  requestAnimationFrame(frame); if (window.__lrManual) return; pollPad();
  if (!lastT) lastT = now; accT += Math.min(100, now - lastT); lastT = now; let n = 0;
  try {
    while (accT >= 1000 / 60 && n < 5) { updateGame(); clearEdges(); accT -= 1000 / 60; n++; }
    if (n) drawGame();
  } catch (e) { recover(e); }
}
const VERSION = '1.0';
let crashes = 0;
function recover(e) {
  // never leave the player on a frozen screen: log the error and fall back to the title screen
  try { console.error('Lantern Run recovered from an error:', e); } catch (_) { }
  crashes++; accT = 0; clearEdges(); for (const c in held) held[c] = 0; for (const k in inp) inp[k] = 0;
  try { Game.trans = null; Game.scene = new Title(); window.__crashed = crashes; if (Game.scene) { Game.scene.note = 'SOMETHING WENT WRONG - BACK TO TITLE'; Game.scene.noteT = 200; } } catch (_) { }
}
addEventListener('error', e => { if (crashes < 20 && !window.__lrManual) recover(e.error || e.message); });
addEventListener('contextmenu', e => e.preventDefault());
function toggleFullscreen() { try { const d = document, el = d.documentElement; if (d.fullscreenElement) d.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => { }); } catch (e) { } }
addEventListener('keydown', e => { if (e.code === 'KeyF' && e.shiftKey === false && e.ctrlKey === false && e.altKey === false && e.metaKey === false && !REBIND && !(KEYS['KeyF'])) toggleFullscreen(); });
function fit() {
  const c = document.getElementById('c'), tc = document.getElementById('touch'), touch = !!tc.dataset.on, over = touch && matchMedia('(orientation:landscape) and (max-height:520px)').matches;
  const s = Math.min(innerWidth / 320, (innerHeight - (touch && !over ? 120 : 0)) / 180); const k = touch ? (s >= 3 ? Math.floor(s) : s) : (s >= 1 ? Math.floor(s) : s);
  c.style.width = Math.floor(320 * k) + 'px'; c.style.height = Math.floor(180 * k) + 'px';
}
function boot() {
  const c = document.getElementById('c'); initPresent(c); loadSave(); loadOpt(); loadBinds(); setPalette(4, 0, 0);
  Game.scene = new Title();
  const tc = document.getElementById('touch');
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    tc.dataset.on = '1'; tc.style.display = 'flex';
    for (const b of tc.querySelectorAll('button')) {
      const code = b.dataset.k; const dn = e => { e.preventDefault(); audioInit(); keyDown(code); b.classList.add('on'); }, up = e => { e.preventDefault(); keyUp(code); b.classList.remove('on'); };
      b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    }
  }
  c.addEventListener('pointerdown', () => { audioInit(); if (Game.scene instanceof Title) { keyDown('Enter'); setTimeout(() => keyUp('Enter'), 60); } });
  addEventListener('resize', fit); fit(); requestAnimationFrame(frame);
  window.__cs = { bonus: bonusShots, opening: openingShots, intro: introShots, outro: outroShots, ending: endingShots, Cutscene, Title, RealmMap, WorldMap, Credits, Records };
  window.__lr = { OPT, Game, get SAVE() { return SAVE; }, inp, updateGame, drawGame, clearEdges, LEVELS, WORLDS, Play, genLevel, K, TS, ROWS, resetSave, saveGame, keyDown, keyUp, screen, setMusic, AU, hazCircles, pendPos, BINDS, setBind, resetBinds, keyName, KEYS, get REBIND() { return REBIND; }, setRebind(f) { REBIND = f; } };
}
