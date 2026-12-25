// Plays the movie: stepped frames (6 / 12 / 18 fps), camera per frame, sounds, voices, music.
import { setPose } from './models.js';
import { SOUNDS, startMusic, stopMusic, playVoice, stopVoices, audio } from './audio.js';
import { clayUniforms } from './clay.js';
import * as store from './store.js';

export const SPEEDS = { slow: { fps: 6, icon: '🐢', word: 'Slow' }, normal: { fps: 12, icon: '🚶', word: 'Normal' }, fast: { fps: 18, icon: '🐇', word: 'Fast' } };

let stopFlag = null;
export function stopPlayback() { if (stopFlag) stopFlag.stop = true; }
export const isPlaying = () => !!stopFlag;

export function showFrame(app, f) {
  for (const [id, g] of app.actors) {
    const pose = f.poses[id];
    g.visible = !!pose;
    if (pose) setPose(g, pose);
  }
  if (f.view) app.stage.setView(f.view);
  if (app.texts) app.texts.sync(f.texts || []);
  app.stage.dirty = true;
}

/** Play every frame once (or loop). Resolves when finished or stopped. */
export async function play(app, opts = {}) {
  const p = app.project;
  if (!p.frames.length) return false;
  stopPlayback();
  const flag = { stop: false }; stopFlag = flag;
  audio();
  const fps = (SPEEDS[p.speed] || SPEEDS.normal).fps;
  const voices = {};
  for (const [fid, key] of Object.entries(p.voices || {})) { const b = await store.get('blobs', key); if (b) voices[fid] = { key, blob: b }; }
  if (p.music && p.music !== 'none') startMusic(p.music);
  const wob = app.stage.wobble; app.stage.wobble = false;
  let i = 0;
  await new Promise((done) => {
    let last = 0;
    const tick = (t) => {
      if (flag.stop) return done();
      if (t - last >= 1000 / fps - 2) {
        last = t;
        if (i >= p.frames.length) {
          if (opts.loop) i = 0; else return setTimeout(done, 250);
        }
        const f = p.frames[i];
        showFrame(app, f);
        clayUniforms.uWobbleSeed.value = (i * 13.37) % 97; // a tiny different wobble on every frame
        if (f.sound && SOUNDS[f.sound]) SOUNDS[f.sound].play();
        if (voices[f.id]) playVoice(voices[f.id].key, voices[f.id].blob);
        if (opts.onFrame) opts.onFrame(i);
        i++;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  stopMusic(); stopVoices();
  app.stage.wobble = wob;
  for (const g of app.actors.values()) g.visible = true;
  if (app.texts) app.texts.sync(app.project.texts || []);
  if (stopFlag === flag) stopFlag = null;
  return !flag.stop;
}
