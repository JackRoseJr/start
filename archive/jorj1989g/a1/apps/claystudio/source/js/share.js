// SHARE: play full screen, save a video, save a picture, GLB out / in, project file.
import { THREE, GLTFExporter } from './three-loader.js';
import { $, btn, setTools, tile, grid, label, openSheet, closeSheet, toast, saveBlob, pickFile, busy } from './ui.js';
import { buildModel, importGLB, uid, b64, unb64 } from './models.js';
import { play, stopPlayback, isPlaying, showFrame } from './player.js';
import { recordStream, audio } from './audio.js';
import { loadMap } from './world.js';
import { newProject } from './project.js';
import * as store from './store.js';
import { demoSheet } from './demos.js';
import { makeAVI, makeFLV, recorderMime } from './export.js';

let app;

async function playFull(record, kind = 'mp4') {
  const p = app.project;
  if (!p.frames.length) { toast('🎬 Make some frames in Animate first!'); return null; }
  document.body.classList.add('playing'); $('#playOverlay').classList.remove('hidden');
  try { if (!record && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen(); } catch (e) { /* fine */ }
  app.stage.resize();
  let recorder = null, chunks = [], mime = '';
  if (record) {
    audio();
    const stream = app.stage.canvas.captureStream(30);
    const at = recordStream().getAudioTracks()[0]; if (at) stream.addTrack(at);
    mime = recorderMime(kind) || recorderMime('webm');
    recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 4e6 } : undefined);
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    recorder.start(250);
    await new Promise((r) => setTimeout(r, 300));
  }
  const finished = await play(app, { loop: !record });
  let blob = null;
  if (recorder) {
    await new Promise((r) => { recorder.onstop = r; recorder.stop(); });
    if (finished) blob = new Blob(chunks, { type: (mime || 'video/webm').split(';')[0] });
  }
  document.body.classList.remove('playing'); $('#playOverlay').classList.add('hidden');
  try { if (document.fullscreenElement) await document.exitFullscreen(); } catch (e) { /* fine */ }
  app.stage.resize();
  showFrame(app, p.frames[0]);
  return blob;
}

async function saveVideo(kind) {
  if (!app.project.frames.length) { toast('🎬 Make some frames in Animate first!'); return; }
  closeSheet();
  if (kind === 'mp4' || kind === 'webm') {
    if (!window.MediaRecorder || !app.stage.canvas.captureStream) { toast('🎬 This browser can\'t record. Try AVI!'); return; }
    if (kind === 'mp4' && !recorderMime('mp4')) toast('🎬 This browser makes WebM, not MP4. Try AVI, or use Chrome / Safari.', 4000);
    else toast('🎬 Making your video…', 1500);
    const blob = await playFull(true, kind);
    if (!blob) return;
    return offerSave(blob, 'my-clay-movie.' + (blob.type.includes('mp4') ? 'mp4' : 'webm'));
  }
  app.busy = true;
  document.body.classList.add('playing');
  try {
    const make = kind === 'avi' ? makeAVI : makeFLV;
    const blob = await make(app, (f) => toast('🎬 Making ' + kind.toUpperCase() + '… ' + Math.round(f * 100) + '%', 4000, f));
    offerSave(blob, 'my-clay-movie.' + kind);
  } catch (e) {
    console.warn(e);
    toast(e.message === 'no-compression' ? '🫠 This browser can\'t make FLV. Try AVI or MP4!' : '🫠 That didn\'t work. Try again!');
  } finally {
    app.busy = false; document.body.classList.remove('playing'); app.stage.resize();
    if (app.project.frames.length) showFrame(app, app.project.frames[0]);
  }
}
function offerSave(blob, name) {
  const mb = (blob.size / 1048576).toFixed(1);
  openSheet('Your video is ready!', [label(name + ' · ' + mb + ' MB'), grid([tile('💾', 'Save video', async () => { await saveBlob(blob, name); closeSheet(); }, { cls: 'big' })])]);
}
function videoSheet() {
  const mp4 = !!recorderMime('mp4');
  openSheet('Save a video', [
    label('Pick a kind of video file'),
    grid([
      tile('🎬', 'MP4', () => saveVideo('mp4')),
      tile('📼', 'AVI', () => saveVideo('avi')),
      tile('⚡', 'FLV', () => saveVideo('flv')),
      tile('🌐', 'WebM', () => saveVideo('webm')),
    ]),
    label(mp4 ? 'MP4 plays almost everywhere. AVI and FLV are for computers (VLC plays them all).'
      : 'This browser can\'t make MP4 — AVI works everywhere and plays in VLC.'),
  ]);
}

function savePicture() {
  app.stage.render();
  app.stage.canvas.toBlob(async (b) => { if (b) { await saveBlob(b, 'my-clay-picture.png'); toast('🖼️ Saved!'); } }, 'image/png');
}

function exportGLB(obj, name) {
  return new Promise((res) => {
    const ex = new GLTFExporter();
    ex.parse(obj, async (glb) => { await saveBlob(new Blob([glb], { type: 'model/gltf-binary' }), name); res(true); },
      () => { toast('🫠 That didn\'t work. Try again!'); res(false); }, { binary: true, onlyVisible: true });
  });
}

function modelSheet() {
  const items = [];
  if (app.project.bench && app.project.bench.parts.length) items.push(tile('🖐️', 'What I made', () => { closeSheet(); exportGLB(buildModel(app.project.bench), 'my-clay.glb'); }));
  app.project.actors.forEach((a, i) => items.push(tile(a.def.emoji || '🟠', a.def.name || 'Clay ' + (i + 1), () => {
    closeSheet(); exportGLB(buildModel(a.def), (a.def.name || 'clay').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.glb');
  })));
  if (!items.length) { toast('🖐️ Make or add something first!'); return; }
  openSheet('Send a model to Blender', [grid(items)]);
}

function exportScene() {
  const g = new THREE.Group(); g.name = 'clay-scene';
  const w = app.world;
  const add = (o) => { const c = o.clone(true); c.traverse((m) => { if (m.userData.baseMat) { m.material = m.userData.baseMat; delete m.userData.baseMat; } }); g.add(c); };
  add(w.ground); if (w.water) add(w.water);
  w.props.children.forEach(add);
  app.actorsRoot.children.forEach(add);
  exportGLB(g, 'my-clay-scene.glb');
}

async function importModel() {
  const f = await pickFile('.glb,.gltf,model/gltf-binary');
  if (!f) return;
  try {
    const def = await importGLB(await f.arrayBuffer());
    def.name = f.name.replace(/\.[^.]+$/, '').slice(0, 18) || 'My import';
    app.project.bench = def;
    await app.sync(); app.commit();
    app.stage.render();
    await store.put('box', uid('b'), { def, thumb: '', t: Date.now() });
    toast('📥 It\'s in your Clay Box and on the Make table!');
  } catch (e) { console.warn(e); toast('🫠 That file didn\'t work. Try a .glb file!'); }
}

export async function saveProject() {
  app = app || window.clayApp;
  const voices = {};
  for (const key of Object.values(app.project.voices || {})) {
    const b = await store.get('blobs', key);
    if (b) voices[key] = { type: b.type, data: b64(new Uint8Array(await b.arrayBuffer())) };
  }
  const file = JSON.stringify({ app: 'clay-studio', v: 1, project: app.project, voices });
  await saveBlob(new Blob([file], { type: 'application/json' }), 'my-clay-movie.claystudio.json');
}

export async function openProject() {
  app = app || window.clayApp;
  const f = await pickFile('.json,.claystudio,application/json');
  if (!f) return;
  busy('📂 Opening your movie…');
  try {
    const d = JSON.parse(await f.text());
    if (!d.project || !d.project.map) throw new Error('not a movie');
    for (const [key, v] of Object.entries(d.voices || {})) await store.put('blobs', key, new Blob([unb64(v.data, Uint8Array)], { type: v.type }));
    await app.load(d.project, false);
    toast('📂 Your movie is back!');
  } catch (e) { console.warn(e); toast('🫠 That isn\'t a Clay Studio movie file.'); }
  finally { busy(false); }
}

export async function newMovie() {
  app = app || window.clayApp;
  await app.load(newProject(await loadMap('farm')), false);
  toast('🆕 New movie! (Undo brings the old one back)');
}

export default {
  id: 'share', title: '🎁 Share',
  async enter(a) {
    app = a;
    a.benchRoot.visible = false;
    if (a.project.frames.length) showFrame(a, a.project.frames[0]);
    a.stage.handler = { onTap() { if (isPlaying()) stopPlayback(); } };
    if (!this.bound) { $('#stopPlay').addEventListener('click', () => stopPlayback()); this.bound = true; }
    setTools([
      btn('▶️', 'Play', () => playFull(false), { cls: 'big' }),
      btn('🎬', 'Video', videoSheet, { cls: 'big' }),
      btn('🎞️', 'Demos', () => demoSheet(app), { cls: 'big' }),
      btn('🖼️', 'Picture', savePicture, { cls: 'big' }),
      btn('🧸', 'Model', modelSheet, { cls: 'big' }),
      btn('🌍', 'Scene', exportScene, { cls: 'big' }),
      btn('📥', 'Bring in', importModel, { cls: 'big' }),
      btn('💾', 'Save', saveProject, { cls: 'big' }),
      btn('📂', 'Open', openProject, { cls: 'big' }),
      btn('🆕', 'New', newMovie, { cls: 'big' }),
    ]);
  },
  exit(a) { stopPlayback(); for (const g of a.actors.values()) g.visible = true; },
};
