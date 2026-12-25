// Drives the app on a phone-sized screen. Needs Playwright + Chromium.
//   node tests/browser.mjs [screenshot folder]
import { createRequire } from 'node:module';
import { execSync, execFileSync, spawnSync } from 'node:child_process';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { serve } from './serve.mjs';

let playwright;
try { playwright = createRequire(import.meta.url)('playwright'); }
catch { playwright = createRequire(execSync('npm root -g').toString().trim() + '/x.js')('playwright'); }

const shots = process.argv[2] || '/tmp/origami-shots';
await mkdir(shots, { recursive: true });
const server = await serve(8124, '/some/repo/'); // GitHub Pages serves from a subfolder
const browser = await playwright.chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'],
});
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, acceptDownloads: true, permissions: ['microphone'] });
const page = await context.newPage();
const errors = [], failed = [];
page.on('pageerror', (e) => errors.push(e.stack));
page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && /stand-in|Oops/.test(m.text()))) errors.push(m.text()); });
page.on('response', (r) => { if (r.status() >= 400) failed.push(r.url()); });

const url = 'http://localhost:8124/some/repo/index.html';
const wait = (ms) => page.waitForTimeout(ms);
const tap = async (id) => { await page.locator(`[data-id="${id}"]`).first().click(); await wait(120); };
const ev = (fn, arg) => page.evaluate(fn, arg);
const shot = (name) => page.screenshot({ path: `${shots}/${name}.png` });
// tapping a playing movie opens the pause menu; "Stop movie" ends it
const stopPlaying = async () => { await page.mouse.click(195, 400); await tap('menu-stop'); await wait(150); };
const boot = () => page.waitForFunction(() => window.studio?.ready && !document.querySelector('#splash') && !document.querySelector('#home').hidden, null, { timeout: 60000 });
async function drag(x1, y1, x2, y2, steps = 8) {
  await page.mouse.move(x1, y1);
  await page.mouse.down();
  await page.mouse.move(x2, y2, { steps });
  await page.mouse.up();
  await wait(150);
}
// screen position of a world point
const screen = (v) => ev((p) => {
  const e = window.studio.engine;
  const q = e.toScreen(new e.camera.position.constructor(...p));
  return [q.cx, q.cy];
}, v);
const actorPoint = () => ev(() => {
  const s = window.studio, rec = s.actors.get(s.doc.actors[0].id);
  // find a pixel that really hits the friend's body
  const c = s.engine.toScreen(rec.obj.position.clone().setY(rec.obj.position.y + 0.65));
  for (let dy = 0; dy < 80; dy += 6) {
    for (let dx = -40; dx <= 40; dx += 8) {
      const p = { x: c.x + dx, y: c.y + dy, w: s.engine.canvas.clientWidth, h: s.engine.canvas.clientHeight };
      const hit = s.engine.hit(p, [rec.obj]);
      if (hit && !hit.object.userData.move) {
        const r = s.engine.canvas.getBoundingClientRect();
        return [r.left + p.x, r.top + p.y];
      }
    }
  }
  return null;
});
// ONLY="2D|fold" node tests/browser.mjs  runs just the steps whose names match
const step = async (name, fn) => { if (process.env.ONLY && !new RegExp(process.env.ONLY).test(name)) return; const t = Date.now(); await fn(); console.log('ok', name, `(${Date.now() - t} ms)`); };

async function bigEnough(where) {
  const small = await ev(() => [...document.querySelectorAll('button, .slider input')].filter((b) => {
    const r = b.getBoundingClientRect();
    return r.width && getComputedStyle(b).visibility !== 'hidden' && (r.width < 55.9 || r.height < 55.9);
  }).map((b) => `${b.getAttribute('aria-label')} ${b.getBoundingClientRect().width}x${b.getBoundingClientRect().height}`));
  assert.deepEqual(small, [], 'small touch targets in ' + where);
}

try {
  await page.goto(url);
  await page.waitForSelector('#splash');
  await shot('00-splash');
  await boot();
  await bigEnough('start page');
  await shot('00-home');
  console.log('models from GLB:', await ev(() => window.studio.library.fromBlender), 'terrain listed:', await ev(() => Object.keys(window.studio.library.manifest.terrain).length));

  await step('first-run guide makes a 3 second movie', async () => {
    await tap('home-new');
    await page.locator('#guide:not([hidden])').waitFor();
    await shot('01-guide');
    await tap('anim-add');
    await shot('02-friends');
    await tap('friend-dog');
    await wait(400);
    await bigEnough('animate');
    await page.click('#snap'); await wait(400);
    const at = await actorPoint();
    assert.ok(at, 'friend is on screen');
    await drag(at[0], at[1], at[0] + 110, at[1]);
    await page.click('#snap'); await wait(400);
    await shot('03-onion');
    await tap('anim-magic');
    await page.locator('[data-id="guide-ok"]').waitFor({ timeout: 60000 });
    const r = await ev(() => ({ frames: window.studio.doc.frames.length, secs: window.studio.player.length() / 12, music: window.studio.doc.music }));
    assert.deepEqual(r, { frames: 9, secs: 3, music: 'happy' });
    await shot('04-movie-done');
    await tap('guide-ok');
  });

  await step('make: fold real paper, pop up, build, bend, paint, face, stick', async () => {
    await tap('tab-make');
    await tap('make-fold');
    await wait(300);
    const a = await screen([0.98, 2.18, 0]), b = await screen([0, 1.2, 0]);
    await drag(a[0], a[1], b[0], b[1]);
    await wait(500);
    const c = await screen([-0.98, 2.18, 0]);
    await drag(c[0], c[1], b[0], b[1]);
    await wait(500);
    assert.equal(await ev(() => window.studio.doc.draft.pieces[0].folds.length), 2);
    await tap('fold-pop');
    await bigEnough('fold');
    await shot('05-fold');
    await tap('fold-done');
    await tap('make-add'); await shot('06-add'); await tap('shape-ball');
    await tap('make-bend');
    await ev(() => { window.studio.engine.setCam({ t: [1.2, 0.8, 0], theta: 0, phi: 1.3, dist: 4.5 }); });
    await wait(200);
    const idx = await ev(() => window.studio.doc.draft.pieces.length - 1);
    const p = await ev((i) => window.studio.doc.draft.pieces[i].p, idx);
    const front = await screen([p[0], p[1], p[2] + 0.45]);
    await drag(front[0], front[1], front[0] + 15, front[1] - 10);
    await wait(200);
    assert.ok(await ev((i) => Object.keys(window.studio.doc.draft.pieces[i].dents?.body || {}).length > 3, idx), 'dented');
    for (const kind of ['push', 'smooth', 'pinch', 'flatten']) { await tap('bend-' + kind); await drag(front[0], front[1], front[0] + 8, front[1] + 8); }
    await bigEnough('bend');
    await tap('make-paint'); await tap('color-6'); await bigEnough('paint');
    assert.equal(await ev((i) => window.studio.doc.draft.pieces[i].color, idx), '#68c3ef');
    await tap('make-face'); await tap('face-eye');
    await ev(() => { const s = window.studio, e = s.engine; e.place(); });
    const hitPoint = await ev((i) => {
      const s = window.studio, m = s.modes.make, e = s.engine;
      const piece = s.doc.draft.pieces[i];
      const c = e.toScreen(new e.camera.position.constructor(...piece.p));
      return [c.cx - 10, c.cy - 10];
    }, idx);
    await page.mouse.click(hitPoint[0], hitPoint[1]); await wait(200);
    assert.equal(await ev(() => window.studio.doc.draft.stickers.length), 1, 'eye stuck on');
    for (const t of ['squish', 'stretch', 'turn', 'big', 'twist', 'move']) { await tap('make-' + t); await drag(hitPoint[0], hitPoint[1], hitPoint[0] + 12, hitPoint[1] - 12); }
    await tap('make-stick');
    await shot('07-make');
    await tap('make-keep');
    assert.equal(await ev(() => window.studio.box.length), 1);
    await tap('make-go');
    await wait(600);
    assert.equal(await ev(() => window.studio.doc.actors.length), 2);
    await tap('anim-fold');
    await ev(() => { const i = document.querySelector('#tray input'); i.value = 0.4; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('change')); });
    await wait(200);
    assert.equal(await ev(() => window.studio.doc.actors[1].pose.fold), 0.4);
    await shot('08-with-my-fold');
  });

  await step('animate: swing a part, undo and redo, reorder and copy frames', async () => {
    const head = await ev(() => {
      const s = window.studio, rec = s.actors.get(s.doc.actors[0].id), e = s.engine;
      const g = rec.obj.userData.parts.get('0/head');
      rec.obj.updateMatrixWorld(true);
      for (const mesh of g.children.filter((m) => m.isMesh)) {
        const a = mesh.geometry.attributes.position;
        for (let i = 0; i < a.count; i += 3) {
          // aim at the middle of a face, not a corner on the outline
          const V = e.camera.position.constructor;
          const v = new V().fromBufferAttribute(a, i).add(new V().fromBufferAttribute(a, i + 1)).add(new V().fromBufferAttribute(a, i + 2)).divideScalar(3);
          mesh.localToWorld(v);
          const q = e.toScreen(v);
          const hit = e.hit({ x: q.x, y: q.y, w: e.canvas.clientWidth, h: e.canvas.clientHeight }, [...s.actors.values()].map((r) => r.obj));
          if (hit && hit.object.userData.key === '0/head') return [q.cx, q.cy];
        }
      }
      return null;
    });
    assert.ok(head, 'head is touchable');
    await drag(head[0], head[1], head[0] + 50, head[1] + 40);
    assert.ok(await ev(() => !!window.studio.doc.actors[0].pose.parts['0/head']), 'head swung');
    const before = await ev(() => window.studio.doc.frames.length);
    await page.click('#snap'); await wait(250);
    await tap('undo');
    assert.equal(await ev(() => window.studio.doc.frames.length), before);
    await tap('redo');
    assert.equal(await ev(() => window.studio.doc.frames.length), before + 1);
    // 60 changes, then undo all 60
    await ev(() => { const s = window.studio; window.keep = JSON.stringify(s.doc); for (let i = 0; i < 60; i++) { s.doc.actors[0].pose.p[1] = (i + 1) / 100; s.commit(); } });
    await ev(() => { for (let i = 0; i < 60; i++) window.studio.store.undo(); });
    assert.ok(await ev(() => JSON.stringify(window.studio.doc) === window.keep), '60 undo steps');
    await ev(() => window.studio.refresh()); await wait(300);
    await ev(() => { document.querySelector('#strip').scrollLeft = 0; });
    const ids = await ev(() => window.studio.doc.frames.map((f) => f.id));
    const box = async (i) => page.locator(`.frame[data-i="${i}"]`).boundingBox();
    const f0 = await box(0), f2 = await box(2);
    await page.mouse.move(f0.x + 30, f0.y + 30); await page.mouse.down(); await wait(450);
    await page.mouse.move(f2.x + 30, f2.y + 30, { steps: 6 }); await page.mouse.up(); await wait(300);
    assert.equal(await ev(() => window.studio.doc.frames[2].id), ids[0], 'dragged to third place');
    await ev(() => { document.querySelector('#strip').scrollLeft = 0; });
    await page.locator('.frame[data-i="1"]').click(); await wait(200);
    await tap('frame-copy'); await tap('frame-delete'); await tap('frame-done');
    await tap('anim-shot'); await tap('shot-keep');
    await tap('anim-speed'); await tap('speed-normal');
    await tap('anim-sound'); await tap('sound-boing');
    await tap('anim-music'); await tap('music-sleepy');
    await tap('anim-voice'); await tap('voice-record'); await wait(900); await tap('voice-stop'); await wait(500);
    assert.ok(await ev(() => !!window.studio.doc.voice), 'voice saved');
    await bigEnough('voice');
    await page.click('#play'); await wait(500); await shot('09-playing');
    await stopPlaying();
    assert.equal(await ev(() => window.studio.player.playing), false);
  });

  await step('two fingers zoom', async () => {
    const cdp = await context.newCDPSession(page);
    const d0 = await ev(() => window.studio.engine.cam.dist);
    const touch = (type, gap) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 195 - gap, y: 300, id: 1 }, { x: 195 + gap, y: 300, id: 2 }] });
    await touch('touchStart', 40);
    for (const g of [50, 65, 80, 100]) await touch('touchMove', g);
    await touch('touchEnd');
    await wait(200);
    assert.ok(await ev(() => window.studio.engine.cam.dist) < d0 * 0.8);
  });

  await step('set: 50 thumbnails, change world, dig, add and recolour', async () => {
    await tap('tab-set');
    await tap('set-maps');
    await page.waitForFunction(() => [...document.querySelectorAll('#sheet img')].every((i) => i.src.startsWith('data:image/jpeg')), null, { timeout: 90000 });
    assert.equal(await page.locator('#sheet .grid .btn').count(), 50);
    await shot('10-worlds');
    await page.locator('.sheet-body').evaluate((e) => e.scrollTo(0, 1400)); await wait(150); await shot('11-worlds-more');
    await tap('map-moon'); await wait(500);
    await shot('12-moon');
    await tap('set-ground'); await tap('dig-up'); await drag(195, 480, 230, 470);
    assert.ok(await ev(() => Object.keys(window.studio.doc.world.heights).length > 3), 'ground moved');
    await tap('dig-smooth'); await drag(195, 480, 200, 480);
    await tap('set-add'); await tap('prop-house'); await wait(300);
    const n = await ev(() => window.studio.doc.world.props.length);
    await tap('set-big'); await tap('set-turn'); await tap('set-paint'); await tap('color-10');
    assert.equal(await ev(() => window.studio.doc.world.props.at(-1).color), '#f58bb4');
    await shot('13-edited');
    await tap('set-trash');
    assert.equal(await ev(() => window.studio.doc.world.props.length), n - 1);
    for (const [tool, pick] of [['sky', 'sky-3'], ['back', 'back-city'], ['time', 'time-evening'], ['light', 'light-1'], ['weather', 'weather-snow']]) { await tap('set-' + tool); await tap(pick); await bigEnough(tool); }
    await tap('set-save');
    assert.equal(await ev(() => window.studio.myMaps.length), 1);
  });

  await step('every world loads', async () => {
    const bad = await ev(async () => {
      const s = window.studio, keep = s.doc.world, out = [];
      const { worldFrom } = await import(new URL('js/world.js', location.href));
      for (const m of s.maps) {
        await s.world.loadTerrain(m.id);
        s.world.apply(worldFrom(m));
        s.engine.render();
        const i = s.engine.renderer.info.render;
        if (s.world.propMeshes.length !== m.props.length) out.push(m.id);
        out.max = Math.max(out.max || 0, i.calls);
        window.maxTris = Math.max(window.maxTris || 0, i.triangles);
        window.maxCalls = Math.max(window.maxCalls || 0, i.calls);
      }
      s.world.apply(keep); s.world.attach();
      return out;
    });
    assert.deepEqual(bad, []);
    console.log('   heaviest world: draw calls', await ev(() => window.maxCalls), 'triangles', await ev(() => window.maxTris));
  });

  const download = async (action) => {
    const [d] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), action()]);
    return { name: d.suggestedFilename(), data: await readFile(await d.path()), path: await d.path() };
  };

  await step('share: picture, project, GLB out and in', async () => {
    await tap('tab-share'); await bigEnough('share'); await shot('14-share');
    const pic = await download(() => tap('share-picture'));
    assert.equal(pic.data.subarray(1, 4).toString(), 'PNG');
    assert.ok(pic.data.length > 20000, 'picture is not blank');
    const proj = await download(() => tap('share-save'));
    const saved = JSON.parse(proj.data);
    assert.ok(saved.doc.frames.length > 8 && Object.keys(saved.assets).length === 1);
    await tap('share-model');
    const model = await download(() => page.locator('[data-id="export-0"]').click());
    assert.equal(model.data.subarray(0, 4).toString(), 'glTF');
    const scene = await download(() => tap('share-scene'));
    assert.equal(scene.data.subarray(0, 4).toString(), 'glTF');
    // a folded creation must export and come back too
    await tap('share-model');
    const folded = await download(() => page.locator('[data-id="export-1"]').click());
    assert.ok(folded.data.length < 400000, 'clean GLB, ' + folded.data.length);
    const parts = await ev(async (b64) => {
      const buf = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;
      const lib = window.studio.library;
      const dog = await lib.addFile('check', buf);
      return dog.parts.filter((p) => p.geos.length).length;
    }, folded.data.toString('base64'));
    assert.ok(parts >= 2, 'fold + ball came back: ' + parts);
    const actors = await ev(() => window.studio.doc.actors.length);
    await page.setInputFiles('#file', { name: 'friend.glb', mimeType: 'model/gltf-binary', buffer: model.data });
    await page.waitForFunction((n) => window.studio.doc.actors.length === n + 1, actors);
    await wait(500); await shot('15-imported');
    await tap('tab-share');
    await tap('share-new'); await tap('yes');
    assert.equal(await ev(() => window.studio.doc.frames.length), 0);
    await page.setInputFiles('#file', { name: 'a.origami.json', mimeType: 'application/json', buffer: proj.data });
    await page.waitForFunction((n) => window.studio.doc.frames.length === n, saved.doc.frames.length);
    await tap('tab-share');
    await page.setInputFiles('#file', { name: 'junk.json', mimeType: 'application/json', buffer: Buffer.from('nope') });
    await page.locator('#toast:not([hidden])').waitFor();
    errors.splice(0, errors.length, ...errors.filter((e) => !/not valid JSON|SyntaxError/.test(e)));
    console.log('   scene GLB', Math.round(scene.data.length / 1024), 'KB');
  });

  await step('arrows move, R snaps, one undo per press', async () => {
    await tap('tab-animate');
    await ev(() => { const s = window.studio; s.sel = s.doc.actors[0].id; });
    await wait(200);
    const get = () => ev(() => ({ p: window.studio.doc.actors[0].pose.p, n: window.studio.doc.frames.length }));
    const a = await get();
    await page.keyboard.press('ArrowRight'); await wait(100);
    const b = await get();
    assert.notDeepEqual(b.p, a.p, 'arrow key moved');
    await tap('undo'); await wait(300);
    assert.deepEqual((await get()).p, a.p, 'undo moved back');
    await ev(() => { const s = window.studio; s.sel = s.doc.actors[0].id; });
    await wait(200);
    await tap('move-higher');
    assert.ok((await get()).p[1] > a.p[1], 'button lifted');
    await bigEnough('arrows'); await shot('18-arrows');
    await page.keyboard.press('r'); await wait(300);
    assert.equal((await get()).n, a.n + 1, 'R snapped');
  });

  await step('speech bubble and caption go into the picture', async () => {
    await tap('anim-say'); await bigEnough('say'); await shot('19-say');
    await page.locator('input.type').fill('Hello from my movie!');
    await tap('style-think'); await tap('text-ok');
    await tap('anim-text'); await tap('quick-0'); await wait(300);
    await page.click('#snap'); await wait(300);
    const f = await ev(() => { const s = window.studio, f = s.doc.frames[s.doc.cur]; return [f.poses[s.doc.actors[0].id].say, f.text]; });
    assert.deepEqual(f, [{ t: 'Hello from my movie!', k: 'think' }, { t: 'Once upon a time…', at: 'top' }]);
    await shot('20-bubble');
  });

  await step('500 bricks, every part adjustable', async () => {
    assert.equal(await ev(() => window.studio.library.bricks.length), 500);
    await tap('anim-add'); await tap('bricks'); await wait(600); await shot('21-bricks');
    await tap('family-Robot'); await wait(600); await shot('22-robots');
    await tap('brick_robot_5'); await wait(400);
    await tap('anim-parts'); await wait(200);
    await tap('part-next'); await tap('part-big'); await tap('part-color-2'); await tap('part-turn');
    await page.keyboard.press('ArrowRight'); await wait(300);
    const t = await ev(() => { const s = window.studio, a = s.doc.actors.at(-1); return Object.values(a.pose.tweak || {})[0]; });
    assert.ok(t && t.s > 1 && t.c && t.r[1] > 0 && t.p.some((v) => v), 'part changed ' + JSON.stringify(t));
    await bigEnough('parts'); await shot('23-parts');
    await tap('part-hide'); await tap('part-reset');
    await tap('anim-parts');
    const bad = await ev(() => {
      const s = window.studio, out = [];
      for (const b of s.library.bricks) if (!s.library.templates.get(b.id)?.parts.length) out.push(b.id);
      return out;
    });
    assert.deepEqual(bad, []);
  });

  await step('every one of the 100 demo movies builds and shows', async () => {
    const out = await ev(async () => {
      const s = window.studio;
      const { buildDemo, DEMO_COUNT } = await import(new URL('js/demos.js', location.href));
      const seen = new Set();
      for (let n = 0; n < DEMO_COUNT; n++) {
        const d = buildDemo(s, n);
        seen.add(JSON.stringify([d.world.map, d.actors.map((a) => a.def.pieces[0].ref), d.frames.map((f) => Object.values(f.poses))]));
        if (JSON.stringify(d).includes('null,null')) return 'bad numbers ' + n;
      }
      return seen.size;
    });
    assert.equal(out, 100);
    const mine = await ev(() => window.studio.doc.frames.length);
    for (const n of [0, 8, 16, 23, 34, 55, 77, 99]) {
      await tap('demos');
      await tap('demo-' + n);
      await page.waitForFunction((n) => window.studio.doc.demo === n && window.studio.player.playing, n);
      await wait(1100); await shot('demo-' + n);
      await stopPlaying();
    }
    await tap('demos'); await bigEnough('demos'); await shot('24-demos');
    await tap('my-movie'); await wait(500);
    assert.equal(await ev(() => window.studio.doc.frames.length), mine, 'own movie came back');
  });

  await step('export movie files that really decode', async () => {
    await tap('demos'); await tap('demo-1'); await wait(700);
    await stopPlaying();
    assert.equal(await ev(() => window.studio.doc.frames.length), 120, 'demos are five times longer');
    await ev(() => { window.studio.doc.frames.length = 24; window.studio.refresh(); }); // keeps this step quick
    console.log('   H.264 in this browser:', await ev(async () => (await import(new URL('js/export.js', location.href))).canH264()));
    await tap('tab-share'); await bigEnough('share'); await shot('25-share');
    for (const format of ['avi', 'flv', 'mp4']) {
      await ev(() => { document.querySelector('#toast').hidden = true; });
      await tap('share-' + format);
      await page.waitForFunction(() => document.querySelector('[data-id="video-save"]') || (!document.querySelector('#toast').hidden && /can’t|didn’t/.test(document.querySelector('#toast').textContent)), null, { timeout: 180000 });
      if (!(await page.locator('[data-id="video-save"]').count())) { console.log('  ', format, 'not offered here:', await page.locator('#toast').textContent()); await wait(2500); continue; }
      const file = await download(() => tap('video-save'));
      const copy = `${shots}/movie.${format}`;
      await writeFile(copy, file.data);
      const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-count_frames', '-show_streams', '-show_format', '-of', 'json', copy]));
      const problems = spawnSync('ffmpeg', ['-v', 'error', '-i', copy, '-f', 'null', '-'], { encoding: 'utf8' }).stderr.trim();
      console.log('  ', file.name, Math.round(file.data.length / 1024), 'KB', info.streams.map((x) => `${x.codec_name} ${x.width || ''} frames=${x.nb_read_frames}`).join(' | '), 'secs', info.format.duration);
      assert.equal(problems, '', format + ' decode errors');
      assert.deepEqual(info.streams.map((x) => x.codec_type).sort(), ['audio', 'video']);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '1', '-i', copy, '-frames:v', '1', `${shots}/movie-${format}.png`]);
    }
    assert.equal(await ev(() => window.studio.exporting), false);
  });

  await step('autosave survives a reload, then works offline', async () => {
    await tap('demos'); await tap('my-movie'); await wait(600);
    await wait(800);
    const before = await ev(() => JSON.stringify([window.studio.doc.frames.length, window.studio.doc.actors.length, window.studio.doc.world.map]));
    await ev(() => navigator.serviceWorker.ready.then(() => 1));
    await context.setOffline(true);
    server.closeAllConnections(); server.close();
    await page.reload();
    await boot();
    await tap('home-continue');
    assert.equal(await ev(() => JSON.stringify([window.studio.doc.frames.length, window.studio.doc.actors.length, window.studio.doc.world.map])), before);
    await wait(800); await shot('16-offline');
  });

  await step('help replays the guide and gives the movie back', async () => {
    const before = await ev(() => window.studio.doc.frames.length);
    await tap('help'); await wait(300);
    assert.equal(await ev(() => window.studio.doc.frames.length), 0);
    await tap('skip'); await wait(300);
    assert.equal(await ev(() => window.studio.doc.frames.length), before);
  });

  await step('skipping the guide during its movie leaves no card behind', async () => {
    await tap('help'); await wait(200);
    await ev(() => { const s = window.studio, a = s.modes.animate; s.addActor(s.box[0].def); a.snap(); a.snap(); s.tutorial.step = 4; a.magic(); });
    await wait(500);
    await ev(() => window.studio.tutorial.end()); await wait(300);
    assert.equal(await ev(() => document.querySelector('#guide').hidden && !window.studio.player.playing), true);
  });

  await step('pause menu: freeze, resume, start over, stop', async () => {
    await tap('demos'); await tap('demo-3'); await wait(900);
    await page.click('#pause'); await wait(300);
    await shot('30-pause'); await bigEnough('pause');
    const at = await ev(() => window.studio.player.t);
    await wait(700);
    assert.equal(await ev(() => window.studio.player.t), at, 'frozen');
    await tap('menu-resume'); await wait(500);
    assert.notEqual(await ev(() => window.studio.player.t), at, 'moving again');
    await wait(1000);
    await page.keyboard.press('Escape'); await wait(200);
    const far = await ev(() => window.studio.player.t);
    await tap('menu-restart');
    const near = await ev(() => window.studio.player.t);
    assert.ok(near < far && near < 10, `from the start: ${far} -> ${near}`);
    await page.keyboard.press('Space'); await wait(200);
    assert.ok(await ev(() => window.studio.player.paused));
    await tap('menu-demo');
    await page.waitForFunction(() => window.studio.doc.demo === 4 && window.studio.player.playing);
    await stopPlaying();
  });

  await step('start page: play demo, keep going, settings stick', async () => {
    await tap('menu-open'); await tap('menu-home');
    await page.locator('#home:not([hidden])').waitFor();
    await tap('home-settings'); await bigEnough('settings'); await shot('31-settings');
    await tap('set-pref-dark'); await tap('set-pref-bigwords'); await shot('32-dark');
    await wait(300);
    await page.reload(); await boot();
    assert.deepEqual(await ev(() => [document.body.classList.contains('dark'), document.body.classList.contains('bigwords')]), [true, true]);
    await tap('home-settings'); await tap('settings-reset'); await tap('settings-back');
    assert.equal(await ev(() => document.body.classList.contains('dark')), false);
    await tap('home-demo');
    await page.waitForFunction(() => window.studio.player.playing && window.studio.doc.demo !== undefined);
    await stopPlaying();
    await tap('menu-open'); await tap('menu-home'); await tap('home-continue'); await wait(500);
    assert.equal(await ev(() => window.studio.doc.demo), undefined, 'own movie is back');
  });

  await step('new movie from a demo keeps your own movie under Undo', async () => {
    const mine = await ev(() => window.studio.doc.frames.length);
    assert.ok(mine > 0);
    await tap('demos'); await tap('demo-2'); await wait(600); await stopPlaying();
    await tap('menu-open'); await tap('menu-home'); await tap('home-new'); await tap('yes'); await wait(600);
    assert.equal(await ev(() => window.studio.doc.frames.length), 0);
    await tap('undo'); await wait(600);
    assert.deepEqual(await ev(() => [window.studio.doc.demo, window.studio.doc.frames.length]), [undefined, mine]);
  });

  await step('square corners everywhere', async () => {
    const round = async () => ev(() => [...document.querySelectorAll('*')].filter((e) => {
      const s = getComputedStyle(e);
      return ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'].some((k) => parseFloat(s[k]) > 0);
    }).map((e) => e.tagName + '.' + e.className));
    assert.deepEqual(await round(), []);
    await tap('anim-add'); assert.deepEqual(await round(), []); await tap('close');
    await tap('menu-open'); assert.deepEqual(await round(), []); await tap('menu-resume');
  });

  await step('search, keys, undo message, view buttons', async () => {
    await tap('anim-add');
    await page.locator('input.search').fill('drag');
    const names = await ev(() => [...document.querySelectorAll('#sheet section .btn')].filter((b) => b.offsetParent).map((b) => b.getAttribute('aria-label')));
    assert.ok(names.length >= 1 && names.every((n) => /drag/i.test(n)), names.join());
    await page.locator('input.search').fill('zzzz');
    assert.ok(await page.locator('.none').isVisible());
    await page.keyboard.press('Escape'); await wait(150);
    assert.ok(await ev(() => document.querySelector('#sheet').hidden));
    await ev(() => document.activeElement.blur());
    for (const [key, mode] of [['1', 'make'], ['2', 'set'], ['4', 'share'], ['3', 'animate']]) {
      await page.keyboard.press(key); await wait(150);
      assert.equal(await ev(() => document.body.dataset.mode), mode);
    }
    await page.keyboard.press('?'); await bigEnough('keys'); await shot('33-keys'); await tap('close');
    const d0 = await ev(() => window.studio.engine.cam.dist);
    await page.click('#viewbtn'); await tap('view-in');
    assert.ok(await ev(() => window.studio.engine.cam.dist) < d0);
    await tap('view-clean');
    assert.ok(await ev(() => !document.querySelector('#tabs').offsetParent));
    await tap('hide-3d');
    assert.ok(await ev(() => !!document.querySelector('#tabs').offsetParent));
    if (!(await ev(() => window.studio.doc.frames.length))) await page.click('#snap');
    const n = await ev(() => window.studio.doc.frames.length);
    await page.locator('.frame[data-i="0"]').click(); await wait(200);
    await tap('frame-delete');
    assert.equal(await ev(() => window.studio.doc.frames.length), n - 1);
    await tap('toast-action'); await wait(300);
    assert.equal(await ev(() => window.studio.doc.frames.length), n);
  });

  await step('small phone fits', async () => {
    await page.setViewportSize({ width: 360, height: 640 }); await wait(500);
    await tap('tab-animate');
    const h = await ev(() => document.querySelector('#stage').clientHeight);
    assert.ok(h > 220, 'stage height ' + h);
    await bigEnough('small phone'); await shot('17-small');
  });
  await step('2D: add, pose, restyle, change a part, snap, magic, undo', async () => {
    if (await ev(() => document.querySelector('#home').hidden)) { await tap('menu-open'); await tap('menu-home'); }
    await tap('home-2d');
    await page.locator('#flat:not([hidden])').waitFor();
    const f = () => ev(() => window.studio.flat.doc);
    await tap('f-add'); await bigEnough('2D library'); await tap('item-people-3');
    await tap('f-add'); await tap('f-kind-vehicles'); await tap('item-vehicles-0');
    await tap('f-add'); await tap('f-kind-backs'); await tap('item-backs-12');
    assert.deepEqual([(await f()).actors.length, (await f()).bg.id], [2, 'backs-12']);
    await bigEnough('2D'); await shot('40-2d');
    await tap('f-style'); await tap('f-color-2'); await tap('f-opt-trim'); await tap('f-choice-3'); await bigEnough('2D style');
    assert.equal(Object.keys((await f()).actors[1].cfg).length, 2);
    await tap('f-parts'); await tap('f-part-next'); await tap('f-part-big'); await tap('f-part-color-4'); await bigEnough('2D parts');
    assert.ok(Object.values((await f()).actors[1].pose.parts).some((t) => t.s > 1 && t.c));
    await tap('f-parts'); // arrows move the whole thing again
    await page.keyboard.press('r'); await wait(150);
    const x = (await f()).actors[1].pose.x;
    for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowLeft');
    await wait(500);
    assert.ok((await f()).actors[1].pose.x < x, 'arrow keys move');
    await page.keyboard.press('r'); await tap('f-magic');
    assert.equal((await f()).frames.length, 5);
    await tap('f-undo');
    assert.equal((await f()).frames.length, 2);
    await tap('f-redo');
    assert.equal((await f()).frames.length, 5);
    // drag with a finger
    const at = await ev(() => {
      const t = window.studio.flat, a = t.doc.actors[0], r = t.canvas.getBoundingClientRect();
      const q = t.view.transformPoint(new DOMPoint(a.pose.x, a.pose.y - 100 * a.pose.s));
      return [r.left + q.x / t.ratio, r.top + q.y / t.ratio];
    });
    const was = JSON.stringify((await f()).actors[0].pose);
    await drag(at[0], at[1], at[0] + 60, at[1] + 20);
    assert.notEqual(JSON.stringify((await f()).actors[0].pose), was, 'dragging changes the pose');
  });

  await step('2D movie files decode', async () => {
    await tap('f-share');
    for (const format of ['avi', 'flv', 'mp4']) {
      await ev(() => { document.querySelector('#toast').hidden = true; });
      await tap('f-' + format);
      await page.locator('[data-id="video-save"]').waitFor({ timeout: 120000 });
      const file = await download(() => tap('video-save'));
      const copy = `${shots}/flat.${format}`;
      await writeFile(copy, file.data);
      assert.equal(spawnSync('ffmpeg', ['-v', 'error', '-i', copy, '-f', 'null', '-'], { encoding: 'utf8' }).stderr.trim(), '', format);
    }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${shots}/flat.mp4`, '-frames:v', '1', `${shots}/flat.png`]);
  });

  await step('2D demos: all 1060 build; the end card leads to another', async () => {
    const n = await ev(async () => {
      const D = await import(new URL('js/flat/demos.js', location.href));
      return D.allDemoKeys().filter((k) => D.demoDoc(k).frames.length >= 96).length;
    });
    assert.equal(n, 1060);
    await tap('f-demos'); await bigEnough('2D demos'); await tap('demo-story-4');
    await page.waitForFunction(() => window.studio.flat.playing);
    await ev(() => { const t = window.studio.flat; t.t = t.length() - 3; });
    await page.locator('[data-id="end-next"]').waitFor();
    await bigEnough('end card'); await shot('41-end');
    await tap('end-pick'); await tap('demo-story-7');
    await page.waitForFunction(() => window.studio.flat.doc.demo === 'story-7' && window.studio.flat.playing);
    await ev(() => { const t = window.studio.flat; t.t = t.length() - 3; });
    await tap('end-next');
    await page.waitForFunction(() => window.studio.flat.doc.demo === 'story-8');
    await page.mouse.click(195, 400);
    await shot('42-phone-pause'); await bigEnough('2D pause');
    await tap('menu-hide'); await shot('43-pause-hidden'); await tap('restore'); await tap('menu-stop');
    await tap('f-demos'); await tap('f-my-movie');
    assert.equal(await ev(() => window.studio.flat.doc.frames.length), 5, 'own 2D movie is back');
  });

  await step('menus fold and hide', async () => {
    const visible = (q) => ev((q) => !!document.querySelector(q)?.getClientRects().length, q);
    await tap('hide-2d');
    for (const q of ['.f-top', '.f-strip', '.f-tools', '.f-snap']) assert.equal(await visible(q), false, q);
    await shot('44-hidden');
    await tap('hide-2d');
    assert.equal(await visible('.f-tools'), true);
    await tap('folds-2d'); await tap('fold-strip'); await tap('close');
    assert.deepEqual([await visible('.f-strip'), await visible('.f-tools')], [false, true]);
    await tap('folds-2d'); await tap('fold-none');
    assert.equal(await visible('.f-strip'), true);
    await tap('f-demos');
    await page.locator('#sheet h3.fold').first().click();
    assert.equal(await ev(() => document.querySelector('#sheet section.folded .btn').getClientRects().length), 0);
    await page.locator('#sheet h3.fold').first().click();
    await tap('sheet-hide'); assert.equal(await visible('#sheet .sheet-body'), false); await tap('restore'); await tap('close');
    await tap('f-3d');
    await tap('hide-3d');
    for (const q of ['#top', '#strip', '#tools', '#tabs', '#snap']) assert.equal(await visible(q), false, q);
    await tap('hide-3d');
    assert.equal(await visible('#tabs'), true);
  });

  await step('chosen demo plays at start', async () => {
    await tap('menu-open'); await tap('menu-home'); await tap('home-opening'); await bigEnough('opening'); await tap('open-2d-2');
    await wait(500);
    await page.reload();
    await page.waitForFunction(() => window.studio?.ready && window.studio.flat.playing && window.studio.flat.doc.demo === 'story-2', null, { timeout: 60000 });
    await page.mouse.click(195, 400); await tap('menu-home');
    await tap('home-opening'); await tap('open-3d-5'); await wait(500);
    await page.reload();
    await page.waitForFunction(() => window.studio?.ready && window.studio.player.playing && window.studio.doc.demo === 5, null, { timeout: 60000 });
    await ev(() => { const p = window.studio.player; p.t = p.length() - 3; });
    await page.locator('[data-id="end-next"]').waitFor();
    await tap('end-opening'); await tap('end-home');
    assert.match(await page.locator('[data-id="home-opening"]').textContent(), /Start page/);
  });

} catch (e) {
  console.log('FAILED:', e.message);
  await shot('failure').catch(() => {});
  process.exitCode = 1;
} finally {
  const real = errors.filter((e) => !/ERR_INTERNET_DISCONNECTED/.test(e));
  if (real.length) { console.log('page errors:\n' + real.slice(0, 8).join('\n')); process.exitCode = 1; }
  if (failed.length) console.log('HTTP failures:', failed.slice(0, 8));
  await browser.close();
  server.close();
}
