// Game shell: fixed-timestep loop, state machine (title / play / pause / level
// end / game end), save slots, and the Export / Import save dialog.
(function (H) {
  'use strict';
  if (typeof document === 'undefined') return;

  const STEP = H.PHYS.STEP;
  const params = new URLSearchParams(location.search);
  const DEBUG = params.get('debug') === '1';

  class Game {
    constructor() {
      this.canvas = document.getElementById('game');
      this.renderer = new H.Renderer(this.canvas);
      this.input = new H.Input();
      this.input.attach(window);
      this.store = new H.SaveStore();
      if (this.store.data.bindings) this.input.setBindings(this.store.data.bindings);
      this.camera = new H.Camera();
      this.audio = new H.GameAudio(this.store);
      const unlock = () => { this.audio.unlock(); };
      window.addEventListener('keydown', unlock); window.addEventListener('pointerdown', unlock);
      this.state = 'splash'; this.splashT = 0;
      this.sel = this.store.active;
      this.mapSel = 0;
      this.pauseSel = 0; this.optSel = 0; this.endSel = 0; this.result = null; this.ghost = null; this.rec = null;
      this.world = null;
      this.run = null; this.rSel = 0;
      this.slot = 0;
      this.levelIndex = 0;
      this.playBase = 0;
      this.banner = null;
      this.message = this.store.persistent ? '' : 'Browser storage is unavailable: progress lasts only until you close the tab. Use Export to keep it.';
      this.eraseArm = -1;
      this.menuRects = [];
      this.fps = 0; this.frameMs = 0;
      this.modal = new SaveDialog(this);

      window.addEventListener('resize', () => this.renderer.resize());
      this.canvas.addEventListener('mousemove', (e) => this.hover(e));
      this.canvas.addEventListener('click', (e) => this.click(e));
      window.addEventListener('beforeunload', () => this.persist());
      document.addEventListener('visibilitychange', () => { if (document.hidden) { this.persist(); if (this.state === 'play') this.state = 'pause'; } });

      const lv = params.get('level');
      if (DEBUG && lv && H.levels[lv]) { this.slot = this.store.active; this.loadLevel(H.LEVEL_ORDER.indexOf(lv), null, 0); }

      const rn = params.get('runner');
      if (DEBUG && rn) { this.startRunner(Math.max(0, Math.min(24, +rn - 1)), 0, 3, 0); if (params.get('vhs')) this.store.setSettings({ vhs: true }); }

      if (document.fonts && document.fonts.load) { document.fonts.load('20px "IM Fell"'); document.fonts.load('italic 20px "IM Fell"'); }
      this.last = performance.now(); this.acc = 0; this.slow = 0;
      requestAnimationFrame((t) => this.frame(t));
    }

    // ---------------- loop ----------------
    frame(now) {
      const dt = Math.min(0.25, (now - this.last) / 1000);
      this.last = now;
      this.fps += ((dt > 0 ? 1 / dt : 60) - this.fps) * 0.05;
      this.govern(dt);
      this.acc += dt;
      const t0 = performance.now();
      while (this.acc >= STEP) { this.step(STEP); this.acc -= STEP; }
      this.frameMs += ((performance.now() - t0) - this.frameMs) * 0.1;
      requestAnimationFrame((t) => this.frame(t));
      this.draw(this.acc / STEP);
    }

    // Keeps it smooth: if this computer cannot keep up, the far scenery is painted at half the resolution.
    govern(dt) {
      const d = this.store.data.settings.detail;
      if (d === 'high') { H.art.quality = 1; return; }
      if (d === 'low') { H.art.quality = 0.6; return; }
      if (this.state === 'splash' || dt <= 0 || dt > 0.2) return;
      this.slow = Math.max(0, Math.min(90, this.slow + (dt > 0.021 ? 1 : -0.5)));
      if (this.slow >= 90) H.art.quality = 0.6;
    }

    step(dt) {
      const inp = this.input;
      inp.poll();
      if (inp.pressed('mute') && !this.modal.open) this.toggleMute();
      if (!this.modal.open && (this.state === 'title' || this.state === 'options' || (this.state === 'levelEnd' && this.endT > 0.9) || this.state === 'map' || this.state === 'rmap' || this.state === 'pause' || this.state === 'runOver')) {
        if (inp.pressed('up') || inp.pressed('down') || inp.pressed('left') || inp.pressed('right')) this.audio.play('uiMove');
        if (inp.pressed('confirm') || inp.pressed('jump')) this.audio.play('uiSelect');
      }
      this.audio.update(this, dt);
      if (this.modal.open) return;
      if (this.banner) { this.banner.t += dt; if (this.banner.t > this.banner.dur) this.banner = null; }
      switch (this.state) {
        case 'splash':
          this.splashT += dt;
          if (this.splashT > 3.6 || (this.splashT > 0.4 && (inp.pressed('confirm') || inp.pressed('jump') || inp.pressed('pause')))) this.state = 'title';
          return;
        case 'cutscene': return this.stepCutscene(dt);
        case 'map': return this.stepMap();
        case 'rmap': return this.stepRMap();
        case 'runOver': return this.stepRunOver();
        case 'title': return this.stepTitle();
        case 'options': return this.stepOptions();
        case 'pause': return this.stepPause();
        case 'play': return this.stepPlay(dt);
        case 'levelEnd':
          return this.stepLevelEnd(dt);
        case 'gameEnd':
          if (inp.pressed('confirm') || inp.pressed('pause')) { this.toTitle(); }
          return;
      }
    }

    // ---------------- title ----------------
    titleItems() {
      const P = H.progress, items = [], roman = ['I', 'II', 'III'];
      for (let i = 0; i < H.save.SLOT_COUNT; i++) {
        const s = this.store.slot(i);
        if (!s) items.push({ id: 'slot', n: i, label: `Journey ${roman[i]}`, sub: 'Begin a new one' });
        else {
          const name = H.levels[s.level] ? H.levels[s.level].name : s.level, h = Math.floor(s.playTime / 3600), m = Math.floor(s.playTime / 60) % 60;
          items.push({ id: 'slot', n: i, label: `Journey ${roman[i]}`, sub: this.eraseArm === i ? 'Press Delete again to erase this journey for good' : `${s.finished ? 'Finished' : name}  ·  ${Math.min(50, s.unlocked || 0)} of 50  ·  ${P.total(s)} fireflies  ·  ${h ? h + ' h ' : ''}${m} min` });
        }
      }
      items.push({ id: 'runner', label: 'Endless Runner', sub: `Best ${Math.round(this.store.data.settings.runnerBest || 0)} m` });
      const sc = P.scarf(this.store), nx = P.next(this.store);
      items.push({ id: 'scarf', label: `Scarf: ${sc.name}`, sub: nx ? `${nx.name} at ${nx.need} fireflies` : 'Every scarf is yours', draw: (ctx, r) => { ctx.strokeStyle = P.colour(sc, performance.now() / 1000); ctx.lineWidth = 7; ctx.lineCap = 'round'; const x = r.x + 190, y = r.y + 15, t = performance.now() / 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 14, y - 5 + Math.sin(t) * 3, x + 30, y + Math.sin(t + 1) * 4); ctx.stroke(); } });
      items.push({ id: 'options', label: 'Options' });
      if (H.LIBRARY) items.push({ id: 'library', label: 'Back to library' });
      return items;
    }

    optionItems() {
      const s = this.store.data.settings, on = (v) => (v ? 'On' : 'Off');
      return [
        { id: 'noShields', label: `Shields: ${on(!s.noShields)}` }, { id: 'jumpHints', label: `Jump hints: ${on(s.jumpHints !== false)}` },
        { id: 'ghost', label: `Ghost of your best run: ${on(s.ghost)}` }, { id: 'timer', label: `Level timer: ${on(s.timer)}` },
        { id: 'shake', label: `Screen shake: ${on(s.shake)}` }, { id: 'reducedFlashing', label: `Lightning flashes: ${on(!s.reducedFlashing)}` },
        { id: 'vhs', label: `Old tape effect: ${on(s.vhs)}` }, { id: 'detail', label: `Scenery detail: ${{ auto: 'Automatic', high: 'High', low: 'Low' }[s.detail] || 'Automatic'}` },
        { id: 'muted', label: `Sound: ${on(!s.muted)}` }, { id: 'allUnlocked', label: `Open every level: ${on(s.allUnlocked)}` },
        { id: 'export', label: 'Export saves' }, { id: 'import', label: 'Import saves' }, { id: 'back', label: 'Back' },
      ];
    }
    stepOptions() {
      const inp = this.input, n = this.optionItems().length;
      if (inp.pressed('pause')) { this.state = 'title'; return; }
      if (inp.pressed('up')) this.optSel = (this.optSel + n - 1) % n;
      if (inp.pressed('down')) this.optSel = (this.optSel + 1) % n;
      if (inp.pressed('confirm') || inp.pressed('jump')) this.activateOption(this.optSel);
    }
    activateOption(i) {
      const it = this.optionItems()[i], s = this.store.data.settings; if (!it) return; this.message = '';
      if (it.id === 'back') { this.state = 'title'; return; }
      if (it.id === 'export') return this.modal.showExport(); if (it.id === 'import') return this.modal.showImport();
      if (it.id === 'muted') return this.toggleMute();
      if (it.id === 'detail') { this.store.setSettings({ detail: { auto: 'high', high: 'low', low: 'auto' }[s.detail] || 'auto' }); this.slow = 0; H.art.quality = 1; return; }
      if (it.id === 'jumpHints') return this.store.setSettings({ jumpHints: s.jumpHints === false });
      this.store.setSettings({ [it.id]: !s[it.id] });
    }
    toTitle(id) { this.state = 'title'; this.sel = Math.max(0, this.titleItems().findIndex((q) => (id === undefined ? q.id === 'slot' && q.n === this.slot : q.id === id))); }

    stepTitle() {
      const inp = this.input, n = this.titleItems().length;
      if (inp.pressed('up')) { this.sel = (this.sel + n - 1) % n; this.eraseArm = -1; }
      if (inp.pressed('down')) { this.sel = (this.sel + 1) % n; this.eraseArm = -1; }
      const it = this.titleItems()[this.sel];
      if (it && it.id === 'scarf' && (inp.pressed('left') || inp.pressed('right'))) H.progress.cycleScarf(this.store, inp.pressed('left') ? -1 : 1);
      if (inp.pressed('confirm') || inp.pressed('jump')) this.activateTitle(this.sel);
    }

    activateTitle(i) {
      const it = this.titleItems()[i]; if (!it) return; this.message = '';
      if (it.id === 'slot') return this.startSlot(it.n);
      if (it.id === 'runner') { this.state = 'rmap'; return; }
      if (it.id === 'scarf') { if (H.progress.most(this.store) < 10) this.message = 'Find 10 fireflies to earn the first new scarf.'; return H.progress.cycleScarf(this.store, 1); }
      if (it.id === 'options') { this.state = 'options'; this.optSel = 0; return; }
      if (it.id === 'library') this.toLibrary();
    }
    toLibrary() { this.persist(); try { parent.postMessage({ type: 'library:exit' }, location.origin); } catch (e) { /* not in the library */ } }

    eraseSelected() {
      const i = this.sel;
      if (this.state !== 'title' || i >= H.save.SLOT_COUNT || !this.store.slot(i)) return;
      if (this.eraseArm === i) { this.store.clearSlot(i); this.eraseArm = -1; this.message = 'Journey erased.'; }
      else this.eraseArm = i;
    }

    startSlot(i) {
      this.slot = i;
      this.store.active = i;
      let s = this.store.slot(i);
      let fresh = false;
      if (!s) { fresh = true; s = { level: H.LEVEL_ORDER[0], cpIndex: 0, deaths: 0, playTime: 0, finished: false, unlocked: 0 }; this.store.saveSlot(i, s); }
      this.mapSel = Math.max(0, Math.min(this.unlocked(), H.LEVEL_ORDER.indexOf(s.level)));
      this.state = 'map'; this.world = null;
      if (fresh) this.startCutscene(0, () => { this.state = 'map'; });
    }

    startCutscene(id, after) { this.cut = { id, t: 0, after }; this.state = 'cutscene'; this.world = null; }

    stepCutscene(dt) {
      const c = this.cut, inp = this.input; c.t += dt;
      if ((c.t > 0.7 && (inp.pressed('confirm') || inp.pressed('jump') || inp.pressed('pause'))) || c.t >= H.story.DURATION[c.id]) { const f = c.after; this.cut = null; if (f) f(); }
    }

    drawCutscene() {
      const R = this.renderer, c = this.cut; if (!c) return;
      H.story.draw(R.ctx, c.id, c.t);
      if (c.t > 1.5 && c.t < 4.5) R.text(H.TOUCH ? 'Tap to skip' : 'Space / Enter to skip', H.VIEW.W - 12, H.VIEW.H - 14, 11, 'right', 'rgba(255,255,255,.35)', 'system-ui, sans-serif');
    }

    unlocked() { if (this.store.data.settings.allUnlocked) return H.LEVEL_ORDER.length - 1; const s = this.store.slot(this.slot); return Math.min(H.LEVEL_ORDER.length - 1, (s && s.unlocked) || 0); }

    toggleAll() { this.store.setSettings({ allUnlocked: !this.store.data.settings.allUnlocked }); this.mapSel = Math.min(this.mapSel, this.unlocked()); }

    stepMap() {
      if (this.input.pressed('restart')) this.toggleAll();
      const inp = this.input, max = this.unlocked();
      let m = this.mapSel;
      if (inp.pressed('left')) m--;
      if (inp.pressed('right')) m++;
      if (inp.pressed('up')) m -= 10;
      if (inp.pressed('down')) m += 10;
      if (m !== this.mapSel) this.mapSel = Math.max(0, Math.min(max, m));
      if (inp.pressed('confirm') || inp.pressed('jump')) this.playLevel(this.mapSel);
      if (inp.pressed('pause')) this.toTitle();
    }

    playLevel(idx, fresh) {
      const s = this.store.slot(this.slot) || {};
      const id = H.LEVEL_ORDER[idx];
      this.loadLevel(idx, s.level === id && !fresh ? s.snapshot : null, s.deaths || 0, s.playTime || 0);
    }

    loadLevel(idx, snapshot, deaths, playTime) {
      this.run = null; this.input.autoRun = false;
      this.levelIndex = idx;
      const lvl = H.levels[H.LEVEL_ORDER[idx]];
      const w = new H.World(lvl);
      if (this.store.data.settings.noShields) { w.pickups = []; w.noShields = true; }
      const resumed = !!(snapshot && w.validSnapshot(snapshot)); if (resumed) w.restore(snapshot);
      // what this run has done so far, what you already have, and the ghost to race
      const slot = this.store.slot(this.slot), id = lvl.id || H.LEVEL_ORDER[idx], cur = resumed && slot && slot.cur && slot.cur.l === id ? slot.cur : null, P = H.progress, had = P.get(slot, id);
      this.levelId = id; this.runT = cur && Number.isFinite(cur.t) ? cur.t : 0; this.runD = cur && Number.isFinite(cur.d) ? cur.d : 0; this.whole = !resumed || !!cur; this.d0 = deaths || 0;
      w.flies.forEach((f, i) => { f.had = !!(had.f >> i & 1); });
      this.rec = resumed ? null : new P.Recorder(); this.ghost = null; this.result = null;
      const gd = P.ghosts.load(id); if (gd) this.ghost = new P.Ghost(gd);
      w.deaths = deaths || 0;
      this.playBase = playTime || 0;
      w.onCheckpoint = () => { this.persist(); this.audio.play('checkpoint'); };
      w.onSound = (t, x, y, v) => { this.audio.play(t, x, y, v); this.feel(t, x, v); };
      w.onDeath = (ww, cause) => { this.audio.play('death', undefined, undefined, 1, cause); this.camera.shake = 6; };
      w.onFinish = () => { this.audio.play('finish'); this.finishLevel(); };
      this.world = w;
      this.camera.snap(w);
      this.state = 'play';
      this.message = '';
      this.weather = new H.fx.Weather(H.theme(w), idx * 7919 + 17);
      const wi = H.WORLDS.findIndex((x) => x.id === lvl.world);
      this.banner = { text: `Level ${lvl.index + 1} of 10`, sub: H.WORLDS[wi].name, t: 0, dur: 3.2 };
      this.persist();
    }

    // things you should feel as well as hear
    feel(type, x, v) {
      const k = { crush: 5, crateLand: 2.4, plank: 3, shieldBreak: 3.5 }[type] || (type === 'land' && v > 0.75 ? 2 : 0);
      if (k && (x === undefined || Math.abs(x - this.world.player.x) < 420)) this.camera.shake = Math.max(this.camera.shake, k);
    }

    finishLevel() {
      const P = H.progress, w = this.world, id = this.levelId, slot = this.store.slot(this.slot), before = P.get(slot, id), most = P.most(this.store), time = Math.round((this.runT + w.time) * 10) / 10, falls = this.runD + w.deaths - this.d0;
      this.state = 'levelEnd'; this.endT = 0; this.endSel = 0;
      this.done = this.whole ? { t: time, d: falls } : null;
      this.persist(true);
      const now = P.get(this.store.slot(this.slot), id), best = !!this.done && (before.t === null || time < before.t);
      if (this.rec && best) P.ghosts.save(id, time, this.rec.s);
      const got = P.SCARVES.find((q) => q.need > most && q.need <= P.most(this.store));
      this.result = { name: w.level.name, count: now.count, flies: P.flies(id), time, falls, par: P.par(id), best: best && before.t !== null, medals: now.medals, scarf: got || null };
    }
    endItems() { return [{ id: 'next', label: this.levelIndex + 1 < H.LEVEL_ORDER.length ? 'Go on' : 'The end' }, { id: 'again', label: 'Play it again' }, { id: 'map', label: 'Map' }]; }
    stepLevelEnd(dt) {
      const a = this.endT, inp = this.input; this.endT += dt;
      this.weather.update(dt, 0); this.world.time += dt;
      for (let i = 0; i < 3; i++) { const at = 0.7 + i * 0.35; if (a < at && this.endT >= at && this.result.medals[i]) this.audio.play('pickup'); }
      if (this.endT < 0.9) return;
      const n = this.endItems().length;
      if (inp.pressed('up')) this.endSel = (this.endSel + n - 1) % n;
      if (inp.pressed('down')) this.endSel = (this.endSel + 1) % n;
      if (inp.pressed('confirm') || inp.pressed('jump')) this.activateEnd(this.endSel);
    }
    activateEnd(i) {
      const it = this.endItems()[i]; if (!it) return;
      if (it.id === 'next') return this.nextLevel();
      if (it.id === 'again') return this.playLevel(this.levelIndex, true);
      this.mapSel = this.levelIndex; this.state = 'map'; this.world = null;
    }

    nextLevel() {
      const w = this.world;
      const deaths = w.deaths, time = this.playBase + w.time;
      if (this.levelIndex + 1 < H.LEVEL_ORDER.length) {
        this.mapSel = this.levelIndex + 1; this.state = 'map'; this.world = null;
        if ((this.levelIndex + 1) % 10 === 0) this.startCutscene((this.levelIndex + 1) / 10, () => { this.state = 'map'; });
      } else {
        this.store.saveSlot(this.slot, Object.assign({}, this.store.slot(this.slot), { level: H.LEVEL_ORDER[this.levelIndex], cpIndex: 0, deaths, playTime: time, finished: true, unlocked: H.LEVEL_ORDER.length, snapshot: undefined }));
        this.finalStats = { deaths, time };
        this.state = 'gameEnd'; this.world = null;
        this.startCutscene(5, () => { this.state = 'gameEnd'; });
      }
    }

    // Write the current run into its slot (checkpoint state, not mid-air state).
    persist(levelDone) {
      const w = this.world;
      if (this.run) { this.saveRunnerBest(); return; }
      if (!w || this.state === 'title' || this.state === 'gameEnd' || this.state === 'map' || (this.state === 'levelEnd' && !levelDone)) return;
      const prev = this.store.slot(this.slot) || {};
      let unlocked = prev.unlocked || 0;
      if (levelDone) unlocked = Math.max(unlocked, this.levelIndex + 1);
      let level = H.LEVEL_ORDER[this.levelIndex], snap = w.snap, cp = w.cpIndex;
      if (levelDone && this.levelIndex + 1 < H.LEVEL_ORDER.length) { level = H.LEVEL_ORDER[this.levelIndex + 1]; snap = undefined; cp = 0; }
      const rec = { level, cpIndex: cp, deaths: w.deaths, playTime: Math.round((this.playBase + w.time) * 10) / 10, finished: !!prev.finished, unlocked };
      if (snap) rec.snapshot = snap;
      if (!levelDone && this.whole) rec.cur = { l: this.levelId, t: Math.round((this.runT + w.time) * 10) / 10, d: this.runD + w.deaths - this.d0 };
      const f = w.flies.reduce((n, q, i) => n | (q.got ? 1 << i : 0), 0);
      const best = H.progress.merge(prev.best, this.levelId, Object.assign({ f }, levelDone ? this.done : null)); if (Object.keys(best).length) rec.best = best;
      this.store.saveSlot(this.slot, rec);
    }

    // ---------------- play / pause ----------------
    stepPlay(dt) {
      const inp = this.input, w = this.world;
      if (this.run) {
        const r = this.run; r.dist = Math.max(r.dist, r.base + w.player.x / 32);
        if (r.dying && w.deathT >= 1.0) { this.saveRunnerBest(); this.state = 'runOver'; this.overSel = 0; return; }
      }
      if (inp.pressed('zoom')) this.cycleZoom();
      if (inp.pressed('pause')) { this.state = 'pause'; this.pauseSel = 0; this.persist(); return; }
      if (DEBUG && inp.pressed('debugSkip')) w.skipToNextCheckpoint();
      if (this.rec) this.rec.tick(w.time, w.player);
      w.step(dt, inp);
      if (this.state !== 'play') return;
      if (this.ghost && this.ghost.on) this.ghost.tick(w, this.runT + w.time, dt);
      this.camera.update(w, dt);
      if (!this.run && w.rift && !w.toldRift && w.player.x > w.rift) { w.toldRift = true; const o = H.odd.UNIVERSE[w.level.world]; this.banner = { text: 'You fall through the tear…', sub: o.name, t: 0, dur: 3.6 }; this.audio.play('checkpoint'); }
      this.weather.update(dt, this.camera.x - this.camera.prevX);
      if (w.rift && (this.warmT = (this.warmT || 0) + 1) % 20 === 0) H.art.warm([w.level.world, w.level.world + '2']);
    }

    cycleZoom() {
      const z = H.ZOOMS[(H.ZOOMS.indexOf(this.store.data.settings.zoom || 1) + 1) % H.ZOOMS.length];
      this.store.setSettings({ zoom: z }); this.zoomNote = { t: performance.now(), z };
    }

    pauseItems() {
      const zm = { label: `Zoom: ${Math.round((this.store.data.settings.zoom || 1) * 100)}%`, id: 'zoom' };
      const hint = { label: `Jump hints: ${this.store.data.settings.jumpHints === false ? 'Off' : 'On'}`, id: 'hints' };
      const vhs = `Old tape effect: ${this.store.data.settings.vhs ? 'On' : 'Off'}`, snd = `Sound: ${this.store.data.settings.muted ? 'Off' : 'On'}`;
      if (this.run) return [{ label: 'Go on', id: 'resume' }, { label: 'Back to the last lamp', id: 'restart' }, zm, hint, { label: vhs, id: 'vhs' }, { label: snd, id: 'sound' }, { label: 'Quit to title', id: 'quit' }].concat(H.LIBRARY ? [{ label: 'Back to library', id: 'library' }] : []);
      const gh = { label: `Ghost of your best run: ${this.store.data.settings.ghost ? 'On' : 'Off'}`, id: 'ghost' };
      return [{ label: 'Go on', id: 'resume' }, { label: 'Back to the last lamp', id: 'restart' }, { label: 'Restart the level', id: 'fresh' }, { label: 'Map', id: 'map' }, zm, hint, gh, { label: vhs, id: 'vhs' }, { label: snd, id: 'sound' }, { label: 'Quit to title', id: 'quit' }].concat(H.LIBRARY ? [{ label: 'Back to library', id: 'library' }] : []);
    }

    stepPause() {
      const inp = this.input, n = this.pauseItems().length;
      if (inp.pressed('pause')) { this.state = 'play'; return; }
      if (inp.pressed('restart')) return this.activatePause(1);
      if (inp.pressed('up')) this.pauseSel = (this.pauseSel + n - 1) % n;
      if (inp.pressed('down')) this.pauseSel = (this.pauseSel + 1) % n;
      if (inp.pressed('confirm') || inp.pressed('jump')) this.activatePause(this.pauseSel);
    }

    activatePause(i) {
      const it = this.pauseItems()[i]; if (!it) return;
      switch (it.id) {
        case 'resume': this.state = 'play'; break;
        case 'restart': this.world.respawn(); this.camera.snap(this.world); this.state = 'play'; break;
        case 'vhs': this.store.setSettings({ vhs: !this.store.data.settings.vhs }); break;
        case 'zoom': this.cycleZoom(); break;
        case 'library': this.toLibrary(); break;
        case 'fresh': this.persist(); this.playLevel(this.levelIndex, true); break;
        case 'ghost': this.store.setSettings({ ghost: !this.store.data.settings.ghost }); break;
        case 'hints': this.store.setSettings({ jumpHints: this.store.data.settings.jumpHints === false }); break;
        case 'export': this.persist(); this.modal.showExport(); break;
        case 'import': this.persist(); this.modal.showImport(); break;
        case 'map': this.persist(); this.state = 'map'; this.mapSel = this.levelIndex; this.world = null; break;
        case 'quit': { const wasRun = !!this.run; this.persist(); this.run = null; this.input.autoRun = false; this.world = null; this.toTitle(wasRun ? 'runner' : undefined); break; }
        case 'sound': this.toggleMute(); break;
      }
    }

    // ---------------- Endless Runner ----------------
    saveRunnerBest() {
      const r = this.run; if (!r) return;
      if (r.dist > (this.store.data.settings.runnerBest || 0)) this.store.setSettings({ runnerBest: Math.round(r.dist) });
    }

    stepRMap() {
      const inp = this.input; let m = this.rSel;
      if (inp.pressed('left')) m--; if (inp.pressed('right')) m++; if (inp.pressed('up')) m -= 5; if (inp.pressed('down')) m += 5;
      this.rSel = Math.max(0, Math.min(24, m));
      if (inp.pressed('confirm') || inp.pressed('jump')) this.startRunner(this.rSel, 0, 3, 0);
      if (inp.pressed('pause')) this.toTitle('runner');
    }

    startRunner(idx, lap, lives, base) {
      this.run = { idx, lap, lives, base, dist: base, dying: false };
      const lvl = H.runner.generate(idx), w = new H.World(lvl);
      if (this.store.data.settings.noShields) { w.pickups = []; w.noShields = true; }
      this.input.autoRun = true;
      w.player.runScale = H.runner.speedScale(idx, lap);
      w.onCheckpoint = () => this.audio.play('checkpoint');
      w.onSound = (t, x, y, v) => { this.audio.play(t, x, y, v); this.feel(t, x, v); };
      this.ghost = this.rec = this.result = null;
      w.onDeath = (ww, cause) => { this.audio.play('death', undefined, undefined, 1, cause); const r = this.run; if (r && !r.dying && !this.store.data.settings.allUnlocked) { r.lives--; if (r.lives <= 0) r.dying = true; } };
      w.onFinish = () => {
        this.audio.play('finish');
        const r = this.run, cols = lvl.stats.columns;
        let ni = r.idx + 1, nl = r.lap; if (ni >= 25) { ni = 0; nl++; }
        this.startRunner(ni, nl, Math.min(3, r.lives + 1), r.base + cols);
      };
      this.world = w; this.camera.snap(w); this.state = 'play'; this.message = '';
      this.weather = new H.fx.Weather(H.theme(w), idx * 7919 + 17 + lap * 31);
      this.banner = { text: `Endless Runner  ·  Map ${idx + 1} of 25${lap ? '  ·  Lap ' + (lap + 1) : ''}`, sub: lvl.name, t: 0, dur: 3.2 };
    }

    stepRunOver() {
      const inp = this.input;
      if (inp.pressed('up')) this.overSel = (this.overSel + 2) % 3;
      if (inp.pressed('down')) this.overSel = (this.overSel + 1) % 3;
      if (inp.pressed('confirm') || inp.pressed('jump')) this.activateRunOver(this.overSel);
    }

    activateRunOver(i) {
      const r = this.run;
      if (i === 0) this.startRunner(r.idx, r.lap, 3, r.base);
      else if (i === 1) { this.run = null; this.input.autoRun = false; this.world = null; this.state = 'rmap'; }
      else { this.run = null; this.input.autoRun = false; this.world = null; this.toTitle('runner'); }
    }

    drawRunHud(w) {
      const R = this.renderer, V = H.VIEW, r = this.run, ctx = R.ctx;
      const cols = w.level.stats.columns, prog = Math.max(0, Math.min(1, w.player.x / 32 / cols));
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(14, 12, 270, 56); ctx.restore();
      R.text(`${r.idx + 1}/25  ${w.level.name}${r.lap ? '  ·  lap ' + (r.lap + 1) : ''}`, 24, 26, 12.5, 'left', '#ddd', 'system-ui, sans-serif');
      R.text(`${this.store.data.settings.allUnlocked ? '♥ ∞' : '♥'.repeat(Math.max(0, r.lives))}   ${Math.round(r.dist)} m`, 24, 46, 14, 'left', '#fff', 'system-ui, sans-serif');
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(24, 58, 250, 4); ctx.fillStyle = '#fff'; ctx.fillRect(24, 58, 250 * prog, 4); ctx.restore();
    }

    drawEnding() {
      if (this.state === 'runOver') {
        const r = this.run;
        this.menuRects = H.screens.ending(this, performance.now() / 1000, 'Out of lives', [`You ran ${Math.round(r.dist)} m`, `Your best is ${Math.round(this.store.data.settings.runnerBest || 0)} m`], [{ label: 'Run this map again' }, { label: 'Choose another map' }, { label: 'Quit to title' }], this.overSel);
      } else if (true) {
        const s = this.finalStats || { deaths: 0, time: 0 }, sl = this.store.slot(this.slot);
        H.screens.ending(this, performance.now() / 1000, 'The End', [`All ${H.LEVEL_ORDER.length} levels, ${s.deaths} falls, ${Math.floor(s.time / 60)} minutes`, `${H.progress.total(sl)} of 200 fireflies and ${H.progress.medals(sl)} of 150 medals`], [{ label: 'Back to title' }], 0);
      }
    }

    drawRMap() { H.screens.runner(this, performance.now() / 1000); }

    toggleMute() {
      this.audio.unlock();
      this.store.setSettings({ muted: !this.store.data.settings.muted });
      this.message = `Sound ${this.store.data.settings.muted ? 'off' : 'on'}.`;
    }

    // After a successful import, reload everything from the store.
    afterImport() {
      if (this.store.data.bindings) this.input.setBindings(this.store.data.bindings);
      this.world = null;
      this.state = 'splash'; this.splashT = 0;
      this.sel = this.store.active;
      this.mapSel = 0;
      this.message = 'Saves imported.';
    }

    drawSplash() {
      const R = this.renderer, ctx = R.ctx, V = H.VIEW, t = this.splashT;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, V.W, V.H);
      const a = Math.max(0, Math.min(1, t / 0.9, (3.6 - t) / 0.7));
      ctx.save();
      ctx.shadowColor = `rgba(255,255,255,${0.6 * a})`; ctx.shadowBlur = 24 + 8 * Math.sin(t * 3);
      R.text('JORJ', V.W / 2, V.H / 2 - 10, 96, 'center', `rgba(240,240,235,${a})`);
      ctx.restore();
      R.text('presents', V.W / 2, V.H / 2 + 62, 15, 'center', `rgba(150,150,145,${a})`, 'system-ui, sans-serif');
      H.fx.grain(ctx, Math.floor(t * 24), 0.8);
    }

    drawMap() { H.screens.map(this, performance.now() / 1000); }

    // ---------------- mouse ----------------
    hitIndex(e) {
      const p = this.renderer.toView(e.clientX, e.clientY);
      return this.menuRects.findIndex((r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
    }
    hover(e) {
      if (this.modal.open) return;
      const i = this.hitIndex(e);
      if (i < 0) return;
      if (this.state === 'title') this.sel = i; else if (this.state === 'options') this.optSel = i; else if (this.state === 'levelEnd') this.endSel = i; else if (this.state === 'pause') this.pauseSel = i;
    }
    click(e) {
      if (this.modal.open) return;
      if (this.tapScreen(e)) return;
      const i = this.hitIndex(e);
      if (i < 0) return;
      if (this.state !== 'pause') this.audio.play('uiSelect');
      if (this.state === 'title') { this.sel = i; this.activateTitle(i); }
      else if (this.state === 'options') { this.optSel = i; this.activateOption(i); }
      else if (this.state === 'levelEnd') this.activateEnd(i);
      else if (this.state === 'pause') this.activatePause(i);
      else if (this.state === 'runOver') this.activateRunOver(i);
    }

    // Taps and clicks on the screens that are not plain menus. Positions match drawMap / drawRMap.
    tapScreen(e) {
      const p = this.renderer.toView(e.clientX, e.clientY), V = H.VIEW, back = p.x < 130 && p.y < 66;
      if (this.state === 'splash') { if (this.splashT > 0.4) this.state = 'title'; return true; }
      if (this.state === 'cutscene') { const c = this.cut; if (c && c.t > 0.7) { this.cut = null; if (c.after) c.after(); } return true; }
      if (this.state === 'gameEnd') { this.toTitle(); return true; }
      if (this.state === 'map') {
        const q = H.screens.mapTap(this, p);
        if (q === 'back') this.toTitle(); else if (q === 'play') { this.audio.play('uiSelect'); this.playLevel(this.mapSel); } else if (q !== null) { this.audio.play('uiMove'); this.mapSel = q; }
        return true;
      }
      if (this.state === 'rmap') {
        if (back) { this.toTitle('runner'); return true; }
        const idx = H.screens.runnerTap(p); if (idx === null || idx === 'back') return true;
        if (idx === this.rSel) { this.input.latch.add('confirm'); } else this.rSel = idx;
        return true;
      }
      return false;
    }

    // ---------------- draw ----------------
    draw(alpha) {
      const R = this.renderer, V = H.VIEW;
      this.menuRects = [];
      { const sc = H.progress.scarf(this.store); H.scarf = H.progress.colour(sc, performance.now() / 1000); }
      if (this.state === 'splash') return this.drawSplash();
      if (this.state === 'cutscene') return this.drawCutscene();
      if (this.state === 'map') return this.drawMap();
      if (this.state === 'rmap') return this.drawRMap();
      if (this.state === 'title' || this.state === 'options') {
        this.menuRects = H.screens.title(this, performance.now() / 1000);
        return;
      }
      if (this.state === 'runOver' || this.state === 'gameEnd') return this.drawEnding();
      const w = this.world;
      const set = this.store.data.settings;
      R.drawWorld(w, this.camera, alpha, DEBUG, this.weather, Object.assign({}, set, { still: set.shake === false, ghost: set.ghost && this.ghost && this.ghost.on && !this.run ? this.ghost : null }));
      if (this.state === 'play') H.odd.hud(R, w, this.camera, this.store.data.settings, !!this.run);
      if (this.store.data.settings.vhs) H.fx.vhs(R.ctx, performance.now() / 1000);
      if (this.run) this.drawRunHud(w);
      else if (set.timer && (this.state === 'play' || this.state === 'pause')) H.screens.cap(R, H.progress.fmt(this.runT + w.time), V.W / 2, 24, 19, 'center', 0.85);
      if (this.state === 'levelEnd') { this.menuRects = H.screens.results(this, this.endT); return; }
      if (this.zoomNote && performance.now() - this.zoomNote.t < 1200) R.text(`Zoom ${Math.round(this.zoomNote.z * 100)}%`, V.W / 2, 24, 14, 'center', '#fff', 'system-ui, sans-serif');
      if (this.banner && this.state === 'play') {
        const b = this.banner, k = Math.min(1, b.t / 0.6, (b.dur - b.t) / 0.8);
        H.screens.cap(R, b.text, V.W / 2, V.H * 0.3, 18, 'center', 0.9 * k);
        H.screens.cap(R, b.sub, V.W / 2, V.H * 0.3 + 38, 44, 'center', k, '#fffbe9');
      }
      if (this.state === 'pause') {
        this.menuRects = H.screens.pause(this);
      }
      if (DEBUG && w) {
        const p = w.player, st = w.level.stats;
        R.drawDebugHud([
          `fps ${this.fps.toFixed(0)}  sim ${this.frameMs.toFixed(2)} ms`,
          `level ${w.id}  cp ${w.cpIndex}/${w.checkpoints.length - 1}  deaths ${w.deaths}`,
          `pos ${(p.x / 32).toFixed(1)}, ${(p.y / 32).toFixed(1)}  ${p.state}${p.grab ? ' grab' : ''}${p.pushing ? ' push' : ''}`,
          `vel ${p.vx.toFixed(0)}, ${p.vy.toFixed(0)}`,
          `items ${st.interactiveTotal}  obstacles ${st.obstacleTotal}`,
          'N: next checkpoint',
        ]);
      }
    }
  }

  // ---------------- Export / Import dialog (DOM) ----------------
  class SaveDialog {
    constructor(game) {
      this.game = game;
      this.open = false;
      this.el = document.getElementById('modal');
      this.title = this.el.querySelector('.m-title');
      this.desc = this.el.querySelector('.m-desc');
      this.text = this.el.querySelector('textarea');
      this.msg = this.el.querySelector('.m-msg');
      this.file = this.el.querySelector('input[type=file]');
      this.btn = {
        download: this.el.querySelector('[data-act=download]'),
        copy: this.el.querySelector('[data-act=copy]'),
        choose: this.el.querySelector('[data-act=choose]'),
        doImport: this.el.querySelector('[data-act=import]'),
        close: this.el.querySelector('[data-act=close]'),
      };
      this.btn.close.onclick = () => this.hide();
      this.btn.download.onclick = () => this.download();
      this.btn.copy.onclick = () => this.copy();
      this.btn.choose.onclick = () => this.file.click();
      this.btn.doImport.onclick = () => this.importText(this.text.value);
      this.file.onchange = () => {
        const f = this.file.files && this.file.files[0];
        if (!f) return;
        if (f.size > 2 * 1024 * 1024) { this.say('That file is too large to be a Hollow save.', true); return; }
        f.text().then((t) => { this.text.value = t; this.importText(t); }).catch(() => this.say('Could not read that file.', true));
        this.file.value = '';
      };
      this.el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); this.hide(); } e.stopPropagation(); });
    }

    show(mode) {
      this.open = true; this.mode = mode;
      this.game.input.enabled = false; this.game.input.keys.clear();
      this.el.hidden = false;
      this.say('');
      const exp = mode === 'export';
      this.btn.download.hidden = !exp; this.btn.copy.hidden = !exp;
      this.btn.choose.hidden = exp; this.btn.doImport.hidden = exp;
      this.text.readOnly = exp;
    }
    hide() {
      this.open = false; this.el.hidden = true;
      this.game.input.enabled = true; this.game.input.keys.clear();
      this.game.canvas.focus();
    }
    say(t, bad) { this.msg.textContent = t; this.msg.className = 'm-msg' + (bad ? ' bad' : t ? ' good' : ''); }

    showExport() {
      this.show('export');
      this.title.textContent = 'Export all saves';
      this.desc.textContent = 'This file holds all three save slots, your settings and key bindings. Download it (or copy the text), then use Import saves in any other browser to carry on where you left off.';
      this.text.value = this.game.store.exportText();
      let framed = false;
      try { framed = window.top !== window.self; } catch (e) { framed = true; }
      if (framed) this.desc.textContent += ' (This preview may block downloads. If so, use Copy text and save it as a .json file.)';
      this.btn.download.focus();
    }
    showImport() {
      this.show('import');
      this.title.textContent = 'Import saves';
      this.desc.textContent = 'Choose a Hollow save file, or paste its text below. The file is checked before anything is replaced; importing overwrites all three slots in this browser.';
      this.text.value = '';
      this.text.focus();
    }

    download() {
      const store = this.game.store;
      try {
        const blob = new Blob([store.exportText()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = store.exportFileName();
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        this.say(`Downloaded ${a.download}. If nothing downloaded, use Copy instead.`);
      } catch (e) {
        this.say('Download was blocked here. Use Copy and paste the text into a file.', true);
      }
    }
    copy() {
      const t = this.text.value;
      const ok = () => this.say('Copied. Paste it into Import saves in the other browser.');
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, () => this.copyFallback(ok));
      else this.copyFallback(ok);
    }
    copyFallback(ok) {
      this.text.readOnly = false; this.text.select();
      try { document.execCommand('copy'); ok(); } catch (e) { this.say('Select the text and copy it manually (Ctrl/Cmd+C).', true); }
      this.text.readOnly = true;
    }
    importText(t) {
      if (!t || !t.trim()) { this.say('Choose a file or paste save text first.', true); return; }
      const res = this.game.store.importText(t);
      if (!res.ok) { this.say(res.error + ' Nothing was changed.', true); return; }
      this.game.afterImport();
      this.say('Imported. All slots, settings and key bindings were restored.');
      setTimeout(() => this.hide(), 900);
    }
  }

  window.addEventListener('keydown', (e) => {
    if ((e.code === 'Delete' || e.code === 'Backspace') && H.game && !H.game.modal.open) { e.preventDefault(); H.game.eraseSelected(); }
  });
  try { H.LIBRARY = new URLSearchParams(location.search).has('library') && window.parent !== window; } catch (e) { H.LIBRARY = false; }
  H.TOUCH = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  window.addEventListener('DOMContentLoaded', () => { H.game = new Game(); });
})(globalThis.Hollow = globalThis.Hollow || {});
