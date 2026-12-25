// The app's "outside": splash animation, start page, pause menu and settings.
import { $, closeSheet, toast, busy } from './ui.js';
import { clayUniforms } from './clay.js';
import { setVolume, stopMusic } from './audio.js';
import { stopPlayback, play, isPlaying } from './player.js';
import { DEMOS, loadDemo, demoSheet, demoTitle } from './demos.js';
import { openSheet, tile, grid, label } from './ui.js';
import { startTutorial } from './tutorial.js';
import { saveProject, openProject, newMovie } from './share.js';

const DEFAULTS = { sound: true, volume: 0.8, pad: true, left: false, big: false, contrast: false, calm: false,
  hints: matchMedia('(hover: hover) and (pointer: fine)').matches, buzz: true, startDemo: false, startPick: -1 };
export const settings = { ...DEFAULTS };
try { Object.assign(settings, JSON.parse(localStorage.getItem('clay-settings') || '{}')); } catch (e) { /* defaults */ }

const LIST = [
  ['sound', '🔊', 'Sounds and music'], ['pad', '🎮', 'Show the arrow pad'], ['left', '🤚', 'Left-handed (swap sides)'],
  ['big', '🔍', 'Bigger buttons'], ['contrast', '◐', 'Strong colours (high contrast)'], ['calm', '🐢', 'Calm mode (less moving)'],
  ['hints', '⌨️', 'Show keyboard keys'], ['buzz', '📳', 'Buzz when I snap'], ['startDemo', '🎞️', 'Play a demo on the start page'],
];

export function applySettings(app) {
  const b = document.body.classList;
  b.toggle('left', settings.left); b.toggle('big', settings.big); b.toggle('contrast', settings.contrast);
  b.toggle('calm', settings.calm); b.toggle('hints', settings.hints);
  setVolume(settings.volume, !settings.sound);
  clayUniforms.uWobbleAmp.value = settings.calm ? 0 : 0.006;
  localStorage.setItem('clay-buzz', settings.buzz ? '1' : '0');
  localStorage.setItem('clay-settings', JSON.stringify(settings));
  if (!settings.pad) $('#dpad').classList.add('hidden');
  if (app) { app.stage.dirty = true; window.dispatchEvent(new Event('resize')); }
}

function menuBtn(icon, word, small, onClick, cls = '') {
  const b = document.createElement('button');
  b.className = 'btn ' + cls;
  b.innerHTML = `<i>${icon}</i><span><b>${word}</b>${small ? `<small>${small}</small>` : ''}</span>`;
  b.setAttribute('aria-label', word);
  b.addEventListener('click', onClick);
  return b;
}

function toggleRow(app, key, icon, word, onChange) {
  const t = document.createElement('button');
  t.className = 'toggle' + (settings[key] ? ' on' : '');
  t.setAttribute('role', 'switch'); t.setAttribute('aria-checked', String(!!settings[key]));
  t.innerHTML = `<i>${icon}</i><span>${word}</span><span class="sw"></span>`;
  t.addEventListener('click', () => {
    settings[key] = !settings[key];
    t.classList.toggle('on', settings[key]); t.setAttribute('aria-checked', String(settings[key]));
    applySettings(app); onChange && onChange();
  });
  return t;
}

// ---------------------------------------------------------------- splash
export function splash() {
  return new Promise((done) => {
    if (sessionStorage.getItem('clay-splash')) return done();
    sessionStorage.setItem('clay-splash', '1');
    const el = $('#splash'), logo = $('#logo');
    logo.innerHTML = [...'CLAY STUDIO'].map((c, i) => `<span style="animation-delay:${0.55 + i * 0.07}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    el.classList.remove('hidden');
    let over = false;
    const finish = () => { if (over) return; over = true; el.classList.add('out'); setTimeout(() => { el.classList.add('hidden'); el.classList.remove('out'); done(); }, settings.calm ? 0 : 450); };
    el.addEventListener('click', finish, { once: true });
    window.addEventListener('keydown', finish, { once: true });
    setTimeout(finish, settings.calm ? 600 : 2700);
  });
}

// ---------------------------------------------------------------- start page
let previewSaved = null, orbit = null;
export async function showStart(app) {
  closeSheet(); stopPlayback();
  app.onStart = true;
  $('#start').classList.remove('hidden');
  const p = app.project, has = p.frames.length || p.actors.length;
  const menu = $('#startMenu'); menu.innerHTML = '';
  const go = async (fn) => { await leaveStart(app, fn); };
  menu.append(...[
    menuBtn(has ? '▶️' : '🆕', has ? 'Keep going' : 'Make a movie', has ? `${p.name || 'My movie'} · ${p.frames.length} frames` : 'Start with a fresh movie', () => go(null), 'hero'),
    has ? menuBtn('🆕', 'New movie', 'Undo brings the old one back', () => go(() => newMovie())) : '',
    menuBtn('🎞️', 'Play a demo', 'Watch a surprise movie', () => go(() => loadDemo(app, Math.floor(Math.random() * DEMOS.length)))),
    menuBtn('🗂️', 'Pick a demo', '100 movies to choose', () => go(() => demoSheet(app))),
    menuBtn('✏️', '2D cartoons', '1000 stick figures and more', () => go(() => app.setMode('d2'))),
    menuBtn('📂', 'Open a movie', 'From a saved file', () => go(() => openProject())),
    menuBtn('🎓', 'Learn how', '5 quick steps', () => go(() => startTutorial(app))),
  ].filter(Boolean));
  const tg = $('#startDemoToggle');
  tg.classList.toggle('on', settings.startDemo);
  tg.onclick = () => { settings.startDemo = !settings.startDemo; tg.classList.toggle('on', settings.startDemo); applySettings(app); settings.startDemo ? startPreview(app) : stopPreview(app); };
  // the 3D world turns slowly behind the menu
  const nameEl = $('#startDemoName');
  const showName = () => { nameEl.textContent = settings.startPick >= 0 && DEMOS[settings.startPick] ? demoTitle(DEMOS[settings.startPick]) : 'Surprise me'; };
  showName();
  $('#startDemoPick').onclick = () => {
    const choose = async (i) => {
      closeSheet(); settings.startPick = i; applySettings(app); showName();
      if (!settings.startDemo) { settings.startDemo = true; tg.classList.add('on'); applySettings(app); }
      await stopPreview(app); startPreview(app);
    };
    openSheet('🎬 Pick the start-up demo', [label('This one plays behind the start page'), grid([tile('🎲', 'Surprise me', () => choose(-1), { cls: 'big' }),
      ...DEMOS.map((d, i) => tile('🎞️', demoTitle(d), () => choose(i), { cls: settings.startPick === i ? 'on' : '' }))])], null, { search: true });
  };
  if (!orbit) { orbit = () => { if (app.onStart && !isPlaying()) { app.stage.orbit.yaw += 0.006; app.stage.updateCamera(); } }; app.stage.tickers.add(orbit); }
  if (settings.startDemo) startPreview(app);
}

async function startPreview(app) {
  if (previewSaved) return;
  const mine = previewSaved = JSON.stringify(app.project);
  app.noSave = true; // a preview never overwrites the child's own movie
  const pick = settings.startPick >= 0 ? settings.startPick : Math.floor(Math.random() * DEMOS.length);
  await loadDemo(app, pick, { preview: true, alive: () => previewSaved === mine });
  if (app.onStart && previewSaved === mine) play(app, { loop: true });
}
async function stopPreview(app) {
  if (!previewSaved) return;
  stopPlayback();
  const saved = previewSaved; previewSaved = null; // the preview sees this and stops building
  while (app.busy) await new Promise((r) => setTimeout(r, 30)); // let it reach its next check
  await app.load(JSON.parse(saved), true);
  app.noSave = false;
}

async function leaveStart(app, then) {
  await stopPreview(app);
  app.onStart = false;
  $('#start').classList.add('hidden');
  if (app.mode && app.mode.refresh) app.mode.refresh(app);
  if (then) await then();
  else if (!localStorage.getItem('clay-tutorial-done')) setTimeout(() => startTutorial(app), 300);
}

// ---------------------------------------------------------------- pause menu
export function showPause(app) {
  if (app.onStart) return;
  closeSheet(); stopPlayback(); stopMusic();
  const p = app.project;
  $('#pauseSub').textContent = `${p.name || 'My movie'} · ${p.frames.length} frames · saved`;
  const menu = $('#pauseMenu'); menu.innerHTML = '';
  const close = () => hidePause();
  menu.append(
    menuBtn('▶️', 'Back to my movie', 'Esc', close, 'hero'),
    menuBtn('🏠', 'Start page', '', () => { close(); showStart(app); }),
    menuBtn('🎞️', 'Play a demo', 'A surprise movie', () => { close(); loadDemo(app, Math.floor(Math.random() * DEMOS.length)); }),
    menuBtn('🗂️', 'Pick a demo', '100 movies', () => { close(); demoSheet(app); }),
    menuBtn('🙈', 'Hide all menus', 'See the whole picture (H)', () => { close(); app.setHidden(true); }),
    menuBtn(document.body.classList.contains('folded') ? '⌃' : '⌄', document.body.classList.contains('folded') ? 'Show tool bars' : 'Fold tool bars', 'More room (C)', () => { close(); app.setFolded(!document.body.classList.contains('folded')); }),
    menuBtn('💾', 'Save movie file', 'Keep a copy', () => { close(); saveProject(); }),
    menuBtn('🎓', 'Learn how', '5 quick steps', () => { close(); startTutorial(app); }),
  );
  const list = $('#settingsList'); list.innerHTML = '<h2>Settings</h2>';
  const vol = document.createElement('label'); vol.className = 'vol';
  vol.innerHTML = `<i>🎚️</i><span>Loudness</span><input type="range" min="0" max="1" step="0.05" value="${settings.volume}" aria-label="Loudness">`;
  vol.querySelector('input').addEventListener('input', (e) => { settings.volume = parseFloat(e.target.value); applySettings(app); });
  list.appendChild(vol);
  for (const [k, icon, word] of LIST) list.appendChild(toggleRow(app, k, icon, word, k === 'pad' ? () => app.showPad(settings.pad && app.padWanted) : null));
  $('#pause').classList.remove('hidden');
  $('#pause').onclick = (e) => { if (e.target.id === 'pause') close(); };
}
export function hidePause() { $('#pause').classList.add('hidden'); }
export const pauseOpen = () => !$('#pause').classList.contains('hidden');

export async function initShell(app) {
  applySettings(app);
  $('#pauseBtn').addEventListener('click', () => showPause(app));
  document.addEventListener('visibilitychange', () => { if (document.hidden) { stopPlayback(); stopMusic(); } });
  await splash();
  await showStart(app);
}
