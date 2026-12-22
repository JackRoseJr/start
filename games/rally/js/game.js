/* The game itself: loading stages, the main loop, cameras, timing, results and replays. */
const QUALITY = {
  low: { shadow: 0, trees: 0.5, grass: 0.3, grassFar: 45, lod: 75, crowd: 0.5, pr: 1 },
  med: { shadow: 1024, trees: 0.8, grass: 0.7, grassFar: 62, lod: 115, crowd: 0.8, pr: 1.5 },
  high: { shadow: 2048, trees: 1.1, grass: 1, grassFar: 90, lod: 180, crowd: 1, pr: 2 },
};
/* Reference times from the demo driver at full commitment, in stage order. */
const REF = [112.2, 152.7, 136.4, 135.5, 153.3];
const LEVEL = { club: 1.13, national: 1.05, works: 0.985 };
const RIVALS = ['Eero Lahtinen', 'Mathis Corvel', 'Sanna Rautio', 'Dafydd Pryce', 'Ines Valadares', 'Otto Bergqvist', 'Kip Tarus', 'Lucia Ferrand', 'Bram Oosterwijk'];
/* Views. "at" is a mount on the vehicle in metres; "show" is which parts stay visible. */
const CAMS = [
  { id: 'chase', name: 'Chase', D: 5.4, H: 1.62, fov: 60 }, { id: 'close', name: 'Close chase', D: 3.9, H: 1.15, fov: 66 }, { id: 'far', name: 'Far chase', D: 7.8, H: 2.6, fov: 58 }, { id: 'high', name: 'High chase', D: 9.5, H: 5.6, fov: 52 },
  { id: 'hood', name: 'Hood', fov: 66 }, { id: 'inside', name: 'Driver', fov: 70, show: 'inside' }, { id: 'inside2', name: 'Co-driver', fov: 72, show: 'inside' }, { id: 'dash', name: 'Dashboard', fov: 76, show: 'inside' }, { id: 'roof', name: 'Roof', fov: 68 }, { id: 'bumper', name: 'Front bumper', fov: 74, show: 'none' },
  { id: 'wheelF', name: 'Front wheel', fov: 74 }, { id: 'wheelR', name: 'Rear wheel', fov: 74 }, { id: 'side', name: 'Side on', fov: 52 }, { id: 'nose', name: 'Facing the driver', fov: 58 },
  { id: 'heli', name: 'Helicopter', fov: 46 }, { id: 'drone', name: 'Drone, straight down', fov: 50 }, { id: 'tv', name: 'Trackside TV', fov: 50 },
];

const game = window.game = {
  state: 'boot', mode: 'demo', time: 0, pen: 0, acc: 0, camI: 0, lastStage: 0, wv: [], packs: [], scale: 1, slow: 0, previews: [],
  set: { fps: 0, vehicle: 'rally', paint: 0, sky: 'default', livery: 0, level: 'club', gears: 'auto', steerHelp: 1, stab: 1, voice: 1, lead: 1, vol: 0.8, quality: 'med', units: 'kmh', ghost: 1, dead: 0.08, curve: 1.35, rumble: 1 },
  data: { best: {}, rally: null },
  spec() { return VEHICLES.find(v => v.id === this.set.vehicle) || VEHICLES[0]; },
  def(i) { return i < 5 ? STAGES[i] : countyDef(this.wv[i - 5], i - 5, this.mode === 'rally' || !this.set.sky ? 'default' : this.set.sky); },
  key(def, spec) { const base = def.county ? baseSky(def.real) : ''; return def.id + (def.county && def.cond !== base ? ':' + def.cond : '') + (spec.id === 'rally' ? '' : '|' + spec.id); },
  driven(id) { return Object.keys(this.data.best).some(k => k.split(/[:|]/)[0] === id); },
  countyDriven(name, pack = 'wv') { return this.wv.some(c => c.county === name && (c.pack || 'wv') === pack && this.driven(c.id)); },
  packList(p) { return this.wv.filter(c => (c.pack || 'wv') === p); },
  driving() { return this.state === 'count' || this.state === 'run'; },

  async boot() {
    try { const s = JSON.parse(localStorage.getItem('foc') || '{}'); Object.assign(this.set, s.set); Object.assign(this.data, s.data); Input.binds = s.binds || {}; this.scale = clamp(parseFloat(localStorage.getItem('foc-scale')) || 1, 0.5, 1); this.camI = s.v2 ? s.cam || 0 : 0; if (!s.v2 && /^en-US/i.test(navigator.language || '')) this.set.units = 'mph'; if (!s.v2) for (const m of Object.values(Input.binds)) { const was = (a, i) => m[a] && m[a].k === 'b' && m[a].i === i; if (was('hand', 0) && was('back', 1)) { m.hand = B(1); m.back = B(0); } if (was('cam', 3)) m.cam = B(8); } } catch (e) { /* storage unavailable */ }
    if (!window.THREE) return this.fail('The 3D library could not load. Check your connection.');
    // Ask for the good settings first, then for anything the browser will give.
    for (const o of [{ antialias: true, powerPreference: 'high-performance' }, { antialias: false }, { antialias: false, precision: 'mediump', failIfMajorPerformanceCaveat: false }]) { try { this.renderer = new THREE.WebGLRenderer(Object.assign({ canvas: $('view') }, o)); break; } catch (e) { /* try the next */ } }
    if (!this.renderer) return this.fail('3D graphics did not start. Close other tabs with games or 3D in them, or turn on graphics acceleration in your browser settings.');
    const r = this.renderer; r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.debug.checkShaderErrors = false;
    $('view').addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; this.resets = (this.resets || 0) + 1; this.loadId = (this.loadId || 0) + 1; this.toast('The graphics card reset. One moment.'); setTimeout(() => { if (this.lost) this.fail('The graphics card stopped and did not come back.'); }, 9000); }); $('view').addEventListener('webglcontextrestored', () => { this.lost = false; if (this.resets > 3) return this.fail('The graphics card keeps resetting.'); this.gentle = true; this.go(this.stageI, this.mode === 'demo'); });
    this.cam = new THREE.PerspectiveCamera(62, 1, 0.12, 2400); this.camPos = new V3(); this.camLook = new V3(); this.applySettings(); addEventListener('resize', () => this.resize()); this.resize();
    Input.init(); Input.onDevice = () => { if (UI.screen && !Input.capture && UI.screen !== 'result') { const a = document.activeElement, i = [...$('menu').querySelectorAll('button,select,input')].indexOf(a); UI.show(UI.screen, UI.arg); const e = $('menu').querySelectorAll('button,select,input')[i]; if (e && Input.device !== 'touch') e.focus(); } $('touch').hidden = !(this.driving() && Input.device === 'touch'); };
    this.touchInit(); CoDriver.init(); for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => Sound.start(), { passive: true });
    $('full').addEventListener('click', () => { const d = document, p = d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen ? d.documentElement.requestFullscreen() : null; if (p && p.catch) p.catch(() => this.toast('Full screen is not available here')); else if (!p) this.toast('Full screen is not available here'); });
    addEventListener('visibilitychange', () => { if (document.hidden && this.driving()) this.pause(); });
    if (document.fonts) await Promise.race([Promise.all(['italic 900 40px "Saira Condensed"', '700 40px "Saira Condensed"', '800 40px "Saira Condensed"'].map(f => document.fonts.load(f))), new Promise(k => setTimeout(k, 2500))]).catch(() => {});
    this.previews = STAGES.map(d => { const o = Object.create(Stage.prototype); o.def = d; for (let a = 0; a < 400; a++) if (o.layPath(d.seed + a * 7919)) break; return o; });
    this.last = performance.now(); requestAnimationFrame(t => this.frame(t)); await this.go(0, true); this.counties();
  },
  /* The county roads load in the background once the first stage is up. */
  async counties() {
    try { const r = await fetch('wv.json'); if (!r.ok) throw new Error(r.status); const main = await r.json(); let more = []; try { const q = await fetch('more.json'); if (q.ok) more = await q.json(); } catch (e) { /* the 55 main courses still work */ } let far = { packs: [], courses: [] }; try { const q = await fetch('places.json'); if (q.ok) far = await q.json(); } catch (e) { /* West Virginia still works */ } let ix = []; try { const q = await fetch('places/index.json'); if (q.ok) ix = await q.json(); } catch (e) { /* the rest still works */ }
      // States in the index list their courses by name only; the roads arrive when one is opened.
      const stubs = []; for (const p of ix) { for (const [cid, county, road, near, sky, env, surf, n, lat, lon] of p.courses) stubs.push({ id: cid, pack: p.id, county, road, near, sky, env, surf, n, lat, lon }); delete p.courses; }
      this.packs = far.packs.concat(ix).sort((a, b) => a.name.localeCompare(b.name)); this.wv = main.concat(more, far.courses, stubs); this.wv.forEach((c, i) => { this.previews[5 + i] = c.p ? pathOf(c) : { finishS: (c.n / 2 - 1) * 8 - 215 }; }); this.wvState = 'ready'; } catch (e) { this.wvState = 'failed'; }
    if (UI.screen === 'counties' || UI.screen === 'home' || UI.screen === 'rallies') UI.show(UI.screen, UI.arg);
  },
  /* Fetches the roads of one state, once. */
  ensure(id) {
    const p = this.packs.find(q => q.id === id); if (!p || !p.file || p.shapes) return Promise.resolve(); if (p.wait) return p.wait;
    return p.wait = (async () => { const r = await fetch(p.file); if (!r.ok) throw new Error('the roads for ' + p.name + ' did not arrive (' + r.status + ')'); const d = await r.json(), by = new Map(d.courses.map(c => [c.id, c])); this.wv.forEach((c, i) => { if (c.pack === id && by.has(c.id)) { Object.assign(c, by.get(c.id)); this.previews[5 + i] = pathOf(c); } }); p.shapes = d.shapes; })().finally(() => { p.wait = null; });
  },
  save() { try { localStorage.setItem('foc', JSON.stringify({ v2: 1, set: this.set, data: this.data, binds: Input.binds, cam: this.camI })); } catch (e) { /* storage unavailable */ } },
  setting(k, v) { if (k === 'quality') { this.gentle = false; this.scale = 1; try { localStorage.removeItem('foc-scale'); } catch (e) { /* none */ } } const num = ['fps', 'paint', 'livery', 'steerHelp', 'stab', 'voice', 'lead', 'vol', 'ghost', 'dead', 'curve', 'rumble']; this.set[k] = num.includes(k) ? +v : v; this.applySettings(); this.save(); if ((k === 'livery' || k === 'paint') && this.world) this.fitCar(); if (k === 'vehicle' && this.world) this.swapCar(); if (k === 'vol') Sound.setVol(+v); },
  applySettings() { const s = this.set; Input.dead = s.dead; Input.curve = s.curve; Input.rumbleGain = s.rumble; CoDriver.on = !!s.voice; CoDriver.lead = s.lead; CoDriver.vol = Math.min(1, s.vol * 1.25); Sound.vol = s.vol; if (this.car && this.mode !== 'demo') this.assist(); if (this.renderer) this.resize(); },
  assist() { const c = this.car, s = this.set; c.auto = s.gears === 'auto'; c.assist.steer = s.steerHelp; c.assist.stability = s.stab; },
  resize() { const w = innerWidth, h = innerHeight; this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, QUALITY[this.set.quality].pr) * this.scale); this.renderer.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); },
  spd(v) { return this.set.units === 'mph' ? Math.round(v * 2.237) + ' mph' : Math.round(v * 3.6) + ' km/h'; },
  toast(t) { const e = $('toast'); e.textContent = t; e.hidden = false; clearTimeout(this.tt); this.tt = setTimeout(() => e.hidden = true, 2600); },

  /* ---------- loading ---------- */
  /* Loads a stage. If that fails, tries once more with light graphics before asking the player. */
  async go(i, demo) {
    $('retry').hidden = $('quitLoad').hidden = true;
    try { await this.load(i, demo); } catch (e) { console.error(e); if (this.lost) return; if (!this.gentle) { this.gentle = true; $('loadStep').textContent = 'That did not work. Trying again with lighter graphics'; await new Promise(r => setTimeout(r, 400)); return this.go(i, demo); } this.again = () => this.go(i, demo); this.fail('This stage could not load: ' + e.message); }
  },
  fail(text) { this.busy = false; this.state = 'load'; $('load').hidden = false; $('loadStep').textContent = text; $('retry').hidden = false; $('quitLoad').hidden = typeof IN_LIBRARY === 'undefined' || !IN_LIBRARY; $('retry').onclick = () => { if (this.again && !this.lost) { const f = this.again; this.again = null; f(); } else location.reload(); }; $('quitLoad').onclick = () => parent.postMessage({ type: 'library:exit' }, location.origin); $('retry').focus(); },
  async load(i, demo) {
    const rec = i >= 5 && this.wv[i - 5]; if (rec && !rec.p) { const n = this.loadId = (this.loadId || 0) + 1; this.busy = true; this.state = 'load'; UI.show(''); $('hud').hidden = $('touch').hidden = true; $('load').hidden = false; $('loadName').textContent = rec.road; $('loadMap').innerHTML = ''; $('loadStep').textContent = 'Fetching the roads of ' + PLACE_NAMES[rec.pack]; $('loadBar').style.transform = 'scaleX(0.02)'; CoDriver.stop(); await this.ensure(rec.pack); if (n !== this.loadId) return; }
    const def = this.def(i), tick = () => new Promise(r => setTimeout(r, 16)), bar = f => $('loadBar').style.transform = `scaleX(${f})`; const id = this.loadId = (this.loadId || 0) + 1, alive = () => id === this.loadId; this.busy = true; this.state = 'load'; UI.show(''); $('hud').hidden = true; $('touch').hidden = true;
    $('load').hidden = false; $('loadName').textContent = demo ? 'Rally!!' : def.name; const m = stageMap(this.previews[i], '#ffffff', 1.6); $('loadMap').setAttribute('viewBox', m.box); $('loadMap').innerHTML = m.svg; $('loadStep').textContent = demo ? 'Unloading the car' : def.blurb; bar(0.05); CoDriver.stop(); await tick();
    if (this.ghostM) { this.ghostM.dispose(); this.ghostM = null; } if (this.world) { if (this.model) this.model.dispose(); this.model = null; this.world.dispose(); this.renderer.renderLists.dispose(); }
    const st = this.stage = new Stage(def); this.stageI = i; bar(0.25); await tick();
    const w = this.world = new World(st, this.renderer, QUALITY[this.gentle ? 'low' : this.set.quality]); this.scene = w.scene; let k = 0; for (const step of w.build()) { $('loadStep').textContent = step; bar(0.3 + ++k * 0.055); await tick(); if (!alive()) return; }
    this.renderer.toneMappingExposure = w.env.expo; const env = w.env; this.dustCol = new Col(env.dust); this.parts = new Particles(this.scene, 520, env.fog, env.night); this.skids = new Skids(this.scene, { gravel: '#4c3c2a', dirt: '#5e2c16', mud: '#1d140c', tarmac: '#0b0b0c', snow: '#7f91a6' }[def.surface], { tarmac: 0.75, snow: 0.6 }[def.surface] || 0.55);
    this.weather = env.rain ? new Weather(this.scene, 'rain', 2600) : env.flakes ? new Weather(this.scene, 'snow', 900) : null;
    this.lights = []; if (env.night) for (const [ang, int, dist, pen, y] of [[0.78, 900, 110, 0.85, -0.10], [0.32, 5200, 260, 0.8, -0.025]]) { const l = new THREE.SpotLight('#fff2d8', int, dist, ang, pen, 1.35); if (ang < 0.5 && this.world.q.shadow) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.camera.near = 1.5; l.shadow.camera.far = 120; l.shadow.bias = -0.002; } l.userData.y = y; this.scene.add(l, l.target); this.lights.push(l); }
    this.car = new Car(st, this.spec()); this.car.colliders = w.colliders; this.fitCar(); if (!demo) { $('loadStep').textContent = 'Timing the course car'; await tick(); this.ref = benchmark(st, this.spec()); } $('loadStep').textContent = 'Warming the tires'; bar(0.82); await tick();
    this.camPos.set(0, 0, 0); this.trackI = -1;
    if (demo) this.startDemo(); else this.arm();
    this.placeCamera(0.016, true); w.update(0.016, this.cam.position, this.camLook); await w.warm(this.renderer, this.cam, f => { bar(0.84 + 0.15 * Math.min(1, f)); return tick(); }, alive); if (!alive()) return; this.renderer.render(this.scene, this.cam); this.avg = 0.016; this.slow = -2; bar(1); await tick(); $('load').hidden = true; this.busy = false; this.last = performance.now();
    if (demo) { UI.stack = []; UI.show('home'); }
  },
  /* Change vehicle while the menu demo is running */
  swapCar() { const o = this.car, s = o.proj.s, v = o.speed; this.car = new Car(this.stage, this.spec()); this.car.colliders = o.colliders; this.car.reset(s, 0); const c = this.car, k = Math.min(v, c.C.top[c.C.top.length - 1] * 0.7); c.v = [c.R[2] * k, 0, c.R[8] * k]; c.gear = Math.max(1, c.C.top.findIndex(t => t > k) + 1); this.fitCar(); this.driver = new Driver(c, 0.86); this.parts.clear(); this.skids.clear(); },
  fitCar() {
    if (this.model) this.model.dispose(); const w = this.world, o = { dirt: { snow: '#e4ebf2', tarmac: '#77716a', mud: '#4a3827', dirt: w.env.dirt ? w.env.dirt[0] : '#9c5530' }[this.stage.def.surface] || '#8f7454', night: w.env.night, envI: w.env.night ? 0.6 : 0.95 };
    const sp = this.spec(); this.model = makeModel(sp, sp.style ? this.set.paint : this.set.livery, w.envMap, o); Sound.vehicle(sp); this.scene.add(this.model.root); if (w.env.night) this.model.lampMat.emissiveIntensity = 3;
  },

  /* ---------- modes ---------- */
  startDemo() { this.mode = 'demo'; this.state = 'demo'; this.car.reset(120, 0); this.driver = new Driver(this.car, 0.86); this.model.view(''); this.model.root.visible = true; },
  play(i, mode) { this.mode = mode; this.lastStage = i; UI.stack = []; return this.go(i, false); },
  startRally(list = [0, 1, 2, 3, 4], name = 'World rally') { this.data.rally = { list, name, refs: [], vehicle: this.set.vehicle, done: [], pens: 0, dmg: 0, seed: Math.random() * 1e6 | 0, level: this.set.level }; this.save(); this.playRally(); },
  playRally() { const r = this.data.rally; if (!r) return this.startRally(); if (!r.list) Object.assign(r, { list: [0, 1, 2, 3, 4], name: 'World rally', refs: REF.slice(0, r.done.length), vehicle: 'rally' }); if (r.vehicle !== this.set.vehicle) { this.set.vehicle = r.vehicle; this.save(); } this.play(r.list[r.done.length], 'rally'); },
  arm() {
    const c = this.car, st = this.stage; c.reset(st.def && 24, 0); c.damage = this.mode === 'rally' ? this.data.rally.dmg : 0; this.assist(); this.time = 0; this.pen = 0; this.count = 4.2; this.state = 'count'; this.beeped = 9; this.splitI = 0; this.splitT = []; this.vmax = 0; this.rec = []; this.recT = 0; this.cut = 0; this.lastS = c.proj.s; this.stuck = 0; this.finT = 0; this.driver = null;
    this.model.dirt.value = 0; this.model.repair(); this.skids.clear(); this.parts.clear(); for (const l of this.world.colliders.values()) for (const k of l) if (k.gone) { k.gone = 0; }
    this.ghostData = null; if (this.ghostM) { this.ghostM.dispose(); this.ghostM = null; }
    if (this.mode === 'single' && this.set.ghost) try { const g = localStorage.getItem('foc-ghost-' + this.key(st.def, this.spec())); if (g) { this.ghostData = JSON.parse(g); const sp = this.spec(); this.ghostM = makeModel(sp, sp.style ? this.set.paint : this.set.livery, this.world.envMap, {}).ghost(); this.scene.add(this.ghostM.root); } } catch (e) { this.ghostData = null; }
    $('gh').hidden = !this.ghostData; CoDriver.reset(0, st); UI.show(''); UI.hudInit(st, st.def); $('hud').hidden = false; $('lights').hidden = false; $('touch').hidden = Input.device !== 'touch'; this.setView(); this.camPos.set(0, 0, 0);
    const h = Input.device === 'touch' ? '' : `${Input.prompt('throttle')} go   ·   ${Input.prompt('brake')} brake   ·   ${Input.prompt('hand')} handbrake   ·   ${Input.prompt('cam')} next view   ·   ${Input.prompt('reset')} recover`; $('hint').textContent = h;
  },
  restart() { this.arm(); this.last = performance.now(); },
  pause() { if (!this.driving()) return; this.was = this.state; this.state = 'pause'; CoDriver.stop(); UI.stack = []; UI.show('pause'); $('touch').hidden = true; },
  resume() { this.state = this.was; UI.stack = []; UI.show(''); $('touch').hidden = Input.device !== 'touch'; this.last = performance.now(); Input.take(); },
  quit() { if (this.ghostM) { this.ghostM.dispose(); this.ghostM = null; } this.mode = 'demo'; $('hud').hidden = true; $('touch').hidden = true; CoDriver.stop(); this.model.repair(); this.car.damage = 0; this.startDemo(); this.camPos.set(0, 0, 0); this.trackI = -1; UI.stack = []; UI.show('home'); },
  recover(why) { if (this.state !== 'run') return; this.pen += 5; const c = this.car, d = c.damage; let s = clamp(this.lastS - 6, 10, this.stage.finishS - 5); c.reset(s, 0); c.damage = d; this.camPos.set(0, 0, 0); this.cut = 0; this.stuck = 0; this.offT = 0; CoDriver.reset(s, this.stage); UI.msg('+5.0', why || 'Recovered to the road', 1.6); },
  replay() { this.state = 'replay'; this.repT = 0; UI.show(''); $('hud').hidden = true; this.model.view(''); this.model.root.visible = true; this.trackI = -1; this.toast((Input.device === 'pad' ? PAD_NAMES[Input.brand()][1] : 'Esc') + ' to leave the replay'); this.parts.clear(); this.skids.clear(); },
  endReplay() { this.state = 'done'; UI.show('result', this.res); },

  finish() {
    const st = this.stage, def = st.def, t = Math.round((this.time + this.pen) * 10) / 10, i = this.stageI; this.state = 'done'; this.finT = 1.6; UI.msg('Finish', fmt(t), 0); CoDriver.say('Finish. Good job.', true); Sound.beep(880, 0.5);
    const bk = this.key(def, this.spec()), old = this.data.best[bk], lvl = this.mode === 'rally' ? this.data.rally.level : this.set.level, seed = this.mode === 'rally' ? this.data.rally.seed : 77;
    const refs = this.mode === 'rally' ? this.data.rally.refs : []; if (this.mode === 'rally') refs.push(Math.round(this.ref.t * 10) / 10); const base = k => this.mode === 'rally' ? refs[k] : this.ref.t, slot = this.mode === 'rally' ? this.data.rally.done.length : i;
    const times = k => RIVALS.map((n, j) => ({ name: n, t: Math.round(base(k) * LEVEL[lvl] * (1 + j * 0.0125 + (hash2(j, k, seed) - 0.35) * 0.03) * 10) / 10 })); const rows = [...times(slot), { name: 'You', t, me: 1 }].sort((a, b) => a.t - b.t);
    const res = this.res = { def, t, pen: this.pen, old: old && old.t, vmax: this.vmax, rows, pos: rows.findIndex(r => r.me) + 1, spec: this.spec() };
    if (!old || t < old.t) { this.data.best[bk] = { t, splits: this.splitT }; try { this.keepGhost(bk, JSON.stringify(this.rec.filter((_, k) => k % 4 === 0).map(r => [r.t, ...r.p, ...r.q, r.steer].map((v, i) => i < 4 ? Math.round(v * 100) / 100 : Math.round(v * 1000) / 1000)))); } catch (e) { /* storage full */ } }
    if (this.mode === 'rally') { const r = this.data.rally; r.done.push(t); res.dmg = this.car.damage; r.dmg = this.car.damage * 0.5; res.overall = [...RIVALS.map((n, j) => ({ name: n, t: r.done.reduce((s, _, k) => s + times(k)[j].t, 0) })), { name: 'You', t: r.done.reduce((a, b) => a + b, 0), me: 1 }].sort((a, b) => a.t - b.t); res.rally = { done: [...r.done], n: r.list.length, name: r.name }; if (r.done.length >= r.list.length) { (this.data.wins = this.data.wins || {})[r.name] = Math.min((this.data.wins || {})[r.name] || 99, res.overall.findIndex(x => x.me) + 1); this.data.rally = null; } }
    this.driver = new Driver(this.car, 0.7); this.save();
  },
  /* Ghosts are bulky, so only the latest 24 are kept. */
  keepGhost(k, txt) { const L = this.data.ghosts = (this.data.ghosts || []).filter(x => x !== k); L.push(k); while (L.length > 24) localStorage.removeItem('foc-ghost-' + L.shift()); for (;;) { try { localStorage.setItem('foc-ghost-' + k, txt); return; } catch (e) { if (L.length < 2) return; localStorage.removeItem('foc-ghost-' + L.shift()); } } },

  /* ---------- main loop ---------- */
  frame(now) { requestAnimationFrame(t => this.frame(t)); const dt = Math.min(0.1, (now - this.last) / 1000); if (this.state !== 'load' && this.last) this.clockFps((now - this.last) / 1000); this.last = now; if (this.state === 'load' || this.busy || this.lost || dt <= 0) return;
    // One bad frame must never lock the picture: note it, put the car back, carry on.
    try { this.tick(dt); this.render(dt); this.tune(dt); } catch (e) { this.trouble(e); }
  },
  trouble(e) { this.errs = (this.errs || 0) + 1; if (this.errs < 6) console.error(e); const c = this.car; if (c && !this.sane(c)) this.unbreak(); try { this.renderer.render(this.scene, this.cam); } catch (x) { /* next frame will try again */ } },
  sane(c) { return isFinite(c.p[0] + c.p[1] + c.p[2] + c.v[0] + c.v[1] + c.v[2] + c.q[0] + c.q[3] + c.w[1] + c.rpm); },
  unbreak() { const c = this.car, d = c.damage, s = isFinite(this.lastS) ? this.lastS : 30; c.reset(clamp(s, 10, this.stage.finishS - 5), 0); c.damage = isFinite(d) ? d : 0; c.beta = c.boost = 0; c.hits.length = 0; this.camPos.set(0, 0, 0); this.cq = null; this.acc = 0; },
  /* Frame-rate readout, for working out what a slow machine is doing */
  clockFps(t) { const f = this.fps || (this.fps = { n: 0, t: 0, worst: 0, el: $('fps') }); f.n++; f.t += t; f.worst = Math.max(f.worst, t); if (f.t > 1) { f.el.hidden = !this.set.fps; if (this.set.fps) f.el.textContent = `${Math.round(f.n / f.t)} fps, longest frame ${Math.round(f.worst * 1000)} ms`; f.n = f.t = f.worst = 0; } },
  /* Drop resolution a little if the machine can't keep up. */
  tune(dt) {
    if (dt < 0.09) this.avg = lerp(this.avg || 0.016, dt, 0.04); this.slow = this.avg > 0.023 ? this.slow + dt : Math.min(this.slow + dt, 0) || Math.max(0, this.slow - dt);
    // Resizing costs a moment, so take one step of the right size and remember it.
    if (this.slow > 2 && this.scale > 0.5) { this.scale = Math.max(0.5, this.scale * clamp(Math.sqrt(0.0165 / this.avg), 0.55, 0.88)); this.slow = -3; this.resize(); try { localStorage.setItem('foc-scale', this.scale); } catch (e) { /* storage unavailable */ } }
    // Still slow at the lowest resolution: refresh shadows every other frame.
    const sm = this.renderer.shadowMap; this.half = this.scale <= 0.5 && this.avg > 0.022; sm.autoUpdate = !this.half; if (this.half && (this.tog = !this.tog)) sm.needsUpdate = true;
  },

  tick(dt) {
    Input.poll(dt); const { e, m } = Input.take(), c = this.car, st = this.stage;
    if (this.state === 'replay') { if (e.includes('pause') || m.includes('back') || m.includes('ok')) return this.endReplay(); this.repT += dt; if (this.repT > this.rec[this.rec.length - 1].t) this.repT = 0; return; }
    if (UI.screen) { for (const x of m) UI.nav(x); UI.live(); }
    if (this.driving()) for (const x of e) { if (x === 'pause') return this.pause(); if (x === 'cam' || x === 'cam0') { this.camI = x === 'cam0' ? 0 : (this.camI + 1) % CAMS.length; this.setView(); this.save(); this.toast('View: ' + CAMS[this.camI].name); } if (x === 'horn') Sound.horn(c.C); if (x === 'reset') this.recover(); if ((x === 'up' || x === 'down') && !c.auto) c.shift(x === 'up' ? 1 : -1); }
    if (this.state === 'pause') return;
    const hold = this.state === 'count';
    if (hold) {
      const was = Math.ceil(this.count); this.count -= dt; const n = Math.ceil(this.count), L = $('lights').children; for (let k = 0; k < 3; k++) L[k].className = n <= 3 - k && this.count > 0 ? 'r' : ''; if (n !== was && n >= 1 && n <= 3) { Sound.beep(520); UI.msg(n, ''); if (n === 3) CoDriver.say('three, two, one'); }
      if (this.count <= 0) { this.state = 'run'; for (const x of L) x.className = 'g'; Sound.beep(1040, 0.4); UI.msg('Go', '', 0.9); setTimeout(() => { $('lights').hidden = true; $('hint').textContent = ''; }, 1500); Input.rumble(0.6, 0.6, 250); }
    }
    if (this.driver) Object.assign(c.input, this.driver.update()); else Object.assign(c.input, Input.drive);
    this.acc = Math.min(this.acc + dt, 0.1); let n = 0; while (this.acc >= STEP) { c.step(hold); this.acc -= STEP; n++; if (this.driver && n % 4 === 0) Object.assign(c.input, this.driver.update()); }
    if (!this.sane(c)) this.unbreak();
    this.events(dt);
    if (this.state === 'run') this.referee(n * STEP);
    if (this.state === 'demo' && (c.proj.s > st.finishS + 60 || c.flip > 1.5 || (this.idle = c.speed < 1 ? (this.idle || 0) + dt : 0) > 3)) { this.idle = 0; c.reset(60, 0); c.damage = 0; this.model.repair(); this.trackI = -1; }
    if (this.state === 'done' && this.finT > 0 && (this.finT -= dt) <= 0) { $('hud').hidden = true; $('touch').hidden = true; UI.stack = []; this.model.view(''); this.model.root.visible = true; this.trackI = -1; UI.show('result', this.res); }
  },

  referee(dt) {
    const c = this.car, st = this.stage, s = c.proj.s; this.time += dt; this.vmax = Math.max(this.vmax, c.speed); CoDriver.update(s, c.speed, st);
    // Big jumps along the road mean a corner was skipped.
    const adv = s - this.lastS, ok = Math.abs(c.proj.lat) < st.hw + 7; if (adv > c.speed * dt * 2.5 + 0.6) this.cut += adv; else this.cut = Math.max(0, this.cut - dt * 6); this.lastS = ok || adv < 0 ? s : this.lastS;
    const far = Math.abs(c.proj.lat) > st.hw + 32, wet = st.def.water !== undefined && c.p[1] < st.def.water + 0.1; this.offT = far ? (this.offT || 0) + dt : 0;
    if (wet) this.recover('Out of the water'); else if (st.bridges && st.bridges.length && c.p[1] < st.Y[c.hint] - 4 && Math.abs(c.proj.lat) < 60 && c.air < 0.05 && st.bridges.some(b => c.hint > b.a - 14 && c.hint < b.b + 14)) this.recover('Out of the river'); else if (c.flip > 1.8) this.recover('Back on four wheels'); else if (this.cut > 46) this.recover('You cut the corner'); else if (this.offT > 1.2) this.recover('Too far off the road');
    const k = this.splitI; if (k < 2 && s > st.splits[k]) { const t = this.time + this.pen, b = this.data.best[this.key(st.def, this.spec())], ref = b && b.splits && b.splits[k] ? b.splits[k] : null, target = ref ?? this.ref.splits[k] * LEVEL[this.mode === 'rally' ? this.data.rally.level : this.set.level], d = t - target; this.splitT.push(t); this.splitI++; const e = $('delta'); e.textContent = `${gap(d)} ${ref ? 'to your best' : 'to P1'}`; e.className = d <= 0 ? 'good' : 'bad'; UI.msg(gap(d), `Split ${k + 1}, ${fmt(t)}`, 2.2); Sound.beep(d <= 0 ? 990 : 440, 0.12); }
    this.recT -= dt; if (this.recT <= 0) { this.recT += 0.05; this.rec.push({ t: this.time, p: [...c.p], q: [...c.q], steer: c.steer, comp: c.wheels.map(w => w.c), v: c.speed, brake: c.input.brake > 0.1, slide: c.slide, air: c.air > 0.02, rpm: c.rpm, thr: c.input.throttle, gear: c.gear, w: c.wheels.map(w => [w.x, w.y, w.z, w.on ? w.slip : -1]) }); }
    if (s >= st.finishS) this.finish();
  },

  /* Sparks, dust, rumble and dents from what the physics just did */
  events(dt) {
    const c = this.car, st = this.stage, me = this.driving();
    this.dentT = (this.dentT || 0) - dt; for (const h of c.hits) { if (h.dv < 1.2 && this.dentT > 0) continue; if (this.dentT <= 0) { this.model.dent(h); this.dentT = 0.12; } if (me || this.state === 'demo') { if (me) { Sound.crash(clamp(h.dv / 11, 0.08, 1)); Input.rumble(clamp(h.dv / 8, 0.3, 1), clamp(h.dv / 12, 0.2, 1), 120 + h.dv * 22); } this.shake = Math.max(this.shake || 0, clamp(h.dv / 14, 0, 0.7)); const R = c.R, x = c.p[0] + R[0] * h.bx + R[2] * h.bz, y = c.p[1] + 0.1, z = c.p[2] + R[6] * h.bx + R[8] * h.bz; for (let i = 0; i < Math.min(16, h.dv * 2.4); i++) this.parts.add(x, y, z, (Math.random() - 0.5) * 7 + c.v[0] * 0.4, 1 + Math.random() * 5, (Math.random() - 0.5) * 7 + c.v[2] * 0.4, 0.05, 0, 0.9, 1, i % 3 ? (this.chipA || (this.chipA = new Col('#1b1e22'))) : (this.chipB || (this.chipB = new Col())).set(c.C.style ? PAINTS[this.set.paint][1] : LIVERIES[this.set.livery].a), 9.8); } } c.hits.length = 0;
    if (c.softHit) { this.world.knock(c.softHit); c.softHit = null; if (me) { Sound.burst(0, 0.12, 0.4, 700); Input.rumble(0.3, 0.5, 90); } }
    if (c.landed) { const k = clamp((c.landHit || 0) / 7, 0.1, 1); if (me && c.landed > 0.25) { Sound.thump(k); Input.rumble(k, 0.5 * k, 180); } this.shake = Math.max(this.shake || 0, k * 0.35); for (let i = 0; i < 10; i++) { const w = c.wheels[i & 3]; this.parts.add(w.x, w.y + 0.1, w.z, c.v[0] * 0.5 + (Math.random() - 0.5) * 5, Math.random() * 2, c.v[2] * 0.5 + (Math.random() - 0.5) * 5, 0.5, 3, 1.1, this.world.env.dustA * 1.2, this.dustCol); } c.landed = 0; }
    if (c.scrape) { if (me) { Input.rumble(0.35, 0.8, 80); if (Math.random() < 0.3) Sound.burst(0, 0.08, 0.35, 3200); } c.scrape = 0; }
    if (c.shifted) { if (me) { Input.rumble(0.25, 0.1, 60); Sound.burst(0, 0.03, 0.18, 1500); } c.shifted = 0; }
    this.spray(dt, c.wheels.map(w => [w.x, w.y, w.z, w.on ? w.slip : -1, w.surf === SURF.ice || (w.surf === st.surf && st.def.surface === 'tarmac') ? 1 : 0]), c.v, c.speed, c.R, c.input.throttle);
    const v = clamp(c.speed / 30, 0, 1.2); this.model.dirt.value = Math.min(1, this.model.dirt.value + dt * v * (st.def.surface === 'tarmac' ? 0.0015 : 0.011));
    if (me) { this.rumT = (this.rumT || 0) - dt; if (this.rumT <= 0) { this.rumT = 0.07; const rough = c.air > 0.05 ? 0 : (st.def.surface === 'tarmac' ? 0.03 : 0.11) * v, off = Math.abs(c.proj.lat) > st.hw ? 0.3 * v : 0, sl = smooth(0.35, 0.95, c.slide) * Math.min(1, c.speed / 8) * 0.32; const spin = clamp(Math.max(...c.wheels.map(w => w.spin)) / 9, 0, 1); if (rough + off + sl > 0.05) Input.rumble(clamp(off + sl * 0.5, 0, 1), clamp(rough + sl + off * 0.5, 0, 1), 90, spin * 0.6); } }
    if (this.state !== 'demo' && this.state !== 'done') { let fans = 0; for (const f of [24, st.finishS]) fans = Math.max(fans, 1 - Math.abs(c.proj.s - f) / 70); for (const n of st.notes) if (n.sev === 'h' || n.kind === 'jump') fans = Math.max(fans, 0.75 * (1 - Math.abs(c.proj.s - n.e) / 45)); this.fans = Math.max(0, fans); }
    Sound.update({ rpm: c.rpm, throttle: c.input.throttle, speed: c.speed, slide: c.slide, surface: c.wheels[2].surf.name, air: c.air > 0.03, gear: c.gear, inside: CAMS[this.camI].show === 'inside', crowd: this.fans || 0, rain: this.world.env.rain, on: me || (this.state === 'done' && this.finT > 0) });
  },
  spray(dt, ws, v, speed, R, thr) {
    const env = this.world.env, tar = this.stage.def.surface === 'tarmac', mud = this.stage.def.surface === 'mud', P = this.parts, q = this.set.quality === 'low' ? 0.5 : 1;
    ws.forEach(([x, y, z, slip, hard], i) => {
      if (slip < 0) { this.skids.last[i] = null; return; } const lat = clamp(slip, 0, 1); this.skids.mark(i, x, y, z, R[0], R[6], tar || hard ? smooth(0.35, 0.8, lat) * (speed > 2 ? 1 : 0) : clamp(0.28 + lat * 0.7, 0, 1) * Math.min(1, speed / 3));
      const k = hard ? smooth(0.45, 0.9, lat) * 0.7 : clamp(speed / 30, 0, 1) * 0.55 + lat * Math.min(1, speed / 6 + thr * 0.6) * 0.9; if (k < 0.05) return;
      let n = k * dt * (i > 1 ? 46 : 20) * q; n = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0);
      while (n--) { const j = () => Math.random() - 0.5; P.add(x + j() * 0.3, y + 0.12, z + j() * 0.3, v[0] * 0.32 + j() * 1.8, 0.5 + Math.random() * 1.2 * k + (mud ? 0.8 : 0), v[2] * 0.32 + j() * 1.8, 0.28 + k * 0.25, mud ? 1.5 : 1.9 + k * 1.6, mud ? 0.7 : 0.9 + Math.random() * 1.1, env.dustA * clamp(0.45 + k, 0, 1.1) * (hard ? 0.7 : 1), this.dustCol); }
      if (!hard && i > 1 && Math.random() < k * dt * 26 * q) P.add(x, y + 0.08, z, v[0] * 0.25 - R[2] * 4 * k + (Math.random() - 0.5) * 3, 1.5 + Math.random() * 3, v[2] * 0.25 - R[8] * 4 * k + (Math.random() - 0.5) * 3, 0.03 + Math.random() * 0.045, 0, 0.8, 1, this.clod || (this.clod = new Col()).copy(this.dustCol).multiplyScalar(0.55), 9.8);
    });
  },

  setView() { const v = CAMS[this.camI] || CAMS[this.camI = 0]; this.model.view(v.show || (v.id === 'hood' ? 'bonnet' : '')); this.model.root.visible = v.show !== 'none'; this.trackI = -1; this.hy = undefined; this.cam.near = v.show === 'inside' ? 0.06 : 0.12; this.cam.updateProjectionMatrix(); this.camPos.set(0, 0, 0); },

  /* ---------- drawing ---------- */
  render(dt) {
    const c = this.car, rp = this.state === 'replay'; let pose;
    if (rp) pose = this.sample(this.rec, this.repT, dt); else { const a = this.state === 'pause' ? 0 : this.acc; pose = { p: [c.p[0] + c.v[0] * a, c.p[1] + c.v[1] * a, c.p[2] + c.v[2] * a], q: c.q, steer: c.steer, comp: c.wheels.map(w => w.c), rot: c.wheels.map(w => w.rot), v: c.speed, brake: c.input.brake > 0.1 && c.gear > 0 }; }
    this.pose = pose; this.model.pose(pose, pose.brake, dt); if (CAMS[this.camI].show === 'inside' && this.driving()) this.model.display(c.gear < 0 ? 'R' : String(c.gear), Math.round(c.speed * (this.set.units === 'mph' ? 2.237 : 3.6)));
    if (rp && pose.ws) { const R = this.model.root.matrixWorld.elements; this.spray(dt, pose.ws.map(w => [...w, 0]), pose.vel, pose.v, [R[0], 0, R[8], 0, 0, 0, R[2], 0, R[10]], pose.thr); Sound.update({ rpm: pose.rpm, throttle: pose.thr, speed: pose.v, slide: pose.slide, surface: this.stage.surf.name, air: pose.air, gear: pose.gear, crowd: 0, on: true }); }
    if (this.ghostM) this.drawGhost();
    if (this.state !== 'pause') { this.placeCamera(dt); this.parts.update(dt, this.cam.position); this.skids.flush(); }
    const f = new V3(...pose.p), fw = new V3(0, 0, 1).applyQuaternion(this.model.root.quaternion); this.world.update(this.state === 'pause' ? 0 : dt, this.cam.position, f);
    if (this.lights.length) { const up = new V3(0, 1, 0).applyQuaternion(this.model.root.quaternion), C = c.C, hp = f.clone().addScaledVector(fw, C.fz - 0.05).addScaledVector(up, C.style ? STYLES[C.style].nose - 0.1 - C.cg : 0.35); for (const l of this.lights) { l.position.copy(hp); l.target.position.copy(hp).addScaledVector(fw, 20).addScaledVector(up, 20 * l.userData.y); } const u = this.parts.mat.uniforms; u.head.value.copy(hp); u.hdir.value.copy(fw); if (this.weather) this.weather.update(this.state === 'pause' ? 0 : dt, this.cam.position, new V3(...c.v), hp, fw); } else if (this.weather) this.weather.update(this.state === 'pause' ? 0 : dt, this.cam.position, f, f, fw);
    if (!$('hud').hidden && this.state !== 'pause') UI.hud(this, dt); this.renderer.render(this.scene, this.cam);
  },
  sample(rec, t, dt) {
    let i = clamp(this.repI || 0, 0, rec.length - 2); if (rec[i].t > t) i = 0; while (i < rec.length - 2 && rec[i + 1].t < t) i++; this.repI = i; const a = rec[i], b = rec[i + 1], f = clamp((t - a.t) / (b.t - a.t || 1), 0, 1), L = (x, y) => x.map((v, k) => lerp(v, y[k], f)); const q = new THREE.Quaternion(...a.q).slerp(new THREE.Quaternion(...b.q), f);
    const jump = Math.hypot(a.p[0] - b.p[0], a.p[2] - b.p[2]) > 8; this.repRot = (this.repRot || 0) + a.v * dt / this.car.C.r; return { p: jump ? a.p : L(a.p, b.p), q: [q.x, q.y, q.z, q.w], steer: lerp(a.steer, b.steer, f), comp: L(a.comp, b.comp), rot: [0, 1, 2, 3].map(() => this.repRot), v: a.v, brake: a.brake, ws: a.w, vel: [(b.p[0] - a.p[0]) * 20, 0, (b.p[2] - a.p[2]) * 20], thr: a.thr, rpm: lerp(a.rpm, b.rpm, f), slide: a.slide, air: a.air, gear: a.gear };
  },
  drawGhost() {
    const g = this.ghostData, t = this.time; let i = clamp(this.ghI || 0, 0, g.length - 2); if (g[i][0] > t) i = 0; while (i < g.length - 2 && g[i + 1][0] < t) i++; this.ghI = i; const a = g[i], b = g[i + 1]; if (!b) return; const f = clamp((t - a[0]) / (b[0] - a[0] || 1), 0, 1), q = new THREE.Quaternion(a[4], a[5], a[6], a[7]).slerp(new THREE.Quaternion(b[4], b[5], b[6], b[7]), f), p = [1, 2, 3].map(k => lerp(a[k], b[k], f));
    this.ghostM.pose({ p, q: [q.x, q.y, q.z, q.w], steer: a[8], comp: Array(4).fill(this.car.C.sag), rot: [t * 40, t * 40, t * 40, t * 40], v: 0 }, false, 0); const d = Math.hypot(p[0] - this.car.p[0], p[2] - this.car.p[2]); this.ghostM.root.visible = d > 5 && this.driving(); const st = this.stage; this.ghN = st.nearest(p[0], p[2], this.ghN && this.ghN > 0 && t > 0.5 ? this.ghN : -1); $('gh').style.bottom = clamp(this.ghN * DS / st.finishS, 0, 1) * 100 + '%';
  },

  placeCamera(dt, snap) {
    const c = this.car, cam = this.cam, m = this.model.root, pose = this.pose || { p: c.p, v: 0 }, p = new V3(...pose.p), q = new THREE.Quaternion(...(pose.q || c.q)), fw = new V3(0, 0, 1).applyQuaternion(q), up = new V3(0, 1, 0).applyQuaternion(q);
    this.shake = (this.shake || 0) * Math.exp(-dt * 5); const sh = this.shake * 0.35, js = () => (Math.random() - 0.5) * sh;
    if (this.state === 'demo' || this.state === 'replay' || (this.state === 'done' && this.finT <= 0)) return this.trackside(p, fw, pose, dt);
    if (cam.view && cam.view.enabled) cam.clearViewOffset();
    const V = CAMS[this.camI], mode = V.id, C = c.C, back = Input.lookBack ? -1 : 1, spd = pose.v, look = Input.look, big = C.L / 4.15, tallest = C.H - 1.45, first = this.camPos.lengthSq() === 0 || snap;
    if (mode === 'tv') return this.trackside(p, fw, pose, dt, 1);
    if (V.D) {
      const D = V.D + (C.L - 4.15) * 0.85 + tallest * 0.5, H = V.H * (0.75 + 0.25 * big) + tallest * 0.85 + C.cg - 0.46, vh = Math.hypot(c.v[0], c.v[2]); let dir = new V3(fw.x, 0, fw.z).normalize(); if (vh > 5 && c.fwd > 0) dir.lerp(new V3(c.v[0] / vh, 0, c.v[2] / vh), 0.5).normalize(); let yaw = Math.atan2(dir.x, dir.z), py = p.y - C.cg + 0.46;
      if (first) { this.yaw = yaw; this.camY = py; this.camPos.copy(p); } let d = yaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * (1 - Math.exp(-dt * 7)); this.camY = lerp(this.camY, py, 1 - Math.exp(-dt * 11));
      const y = this.yaw + (back < 0 ? Math.PI : 0) - look[0] * 1.6, s = Math.sin(y), k = Math.cos(y), D2 = D + clamp(spd / 60, 0, 1) * 0.7, pos = new V3(p.x - s * D2, this.camY + H - look[1] * 1.0, p.z - k * D2); const gy = this.stage.height(pos.x, pos.z, c.hint, c.tmp) + 0.55; if (pos.y < gy) pos.y = gy; cam.position.copy(pos); cam.position.x += js(); cam.position.y += js(); this.camLook.set(p.x + s * 3.2, this.camY + 0.85 + tallest * 0.55, p.z + k * 3.2); cam.up.set(0, 1, 0); cam.lookAt(this.camLook); cam.rotateZ(clamp(-c.w[1] * 0.012, -0.03, 0.03));
    } else if (mode === 'heli' || mode === 'drone') {
      const y = Math.atan2(fw.x, fw.z); this.hy = this.hy === undefined || first ? y : this.hy + Math.atan2(Math.sin(y - this.hy), Math.cos(y - this.hy)) * (1 - Math.exp(-dt * 1.5)); this.camPos.copy(p); this.camLook.copy(p);
      if (mode === 'heli') { cam.position.set(p.x - Math.sin(this.hy + 0.2) * 13 * big, p.y + 19, p.z - Math.cos(this.hy + 0.2) * 13 * big); cam.up.set(0, 1, 0); cam.lookAt(p.x + fw.x * 5, p.y, p.z + fw.z * 5); } else { const l = 4 + spd * 0.16; cam.position.set(p.x + Math.sin(this.hy) * l, p.y + 28 + spd * 0.3, p.z + Math.cos(this.hy) * l); cam.up.set(Math.sin(this.hy), 0, Math.cos(this.hy)); cam.lookAt(cam.position.x, p.y, cam.position.z); cam.up.set(0, 1, 0); }
    } else {
      const eye = this.model.eye || [0.36, 0.71, -0.13], hood = this.model.hoodEye || [0, 0.60, 0.62], W = C.W / 2;
      // [mount, yaw, pitch]
      const [o, ry, rx] = { hood: [hood, 0, -0.03], inside: [eye, 0, -0.05], inside2: [[-eye[0], eye[1] + 0.02, eye[2] - 0.05], 0.10, -0.06], dash: [[0, eye[1] + 0.05, eye[2] + 0.44], 0, -0.03], roof: [[0, C.H - C.cg + 0.42, (C.front + C.rear) / 2 - 0.5], 0, -0.10], bumper: [[0, 0.62 * (C.r / 0.325) - C.cg, C.fz + 0.06], 0, -0.02], wheelF: [[W + 0.62, C.r * 1.6 - C.cg, C.front - 1.7], -0.17, -0.05], wheelR: [[W + 0.62, C.r * 1.7 - C.cg, C.rear - 1.75], -0.17, -0.05], side: [[-W - 4.4 * big, 0.95 + tallest * 0.4 - C.cg + 0.3, 0.2], Math.PI / 2, -0.06], nose: [[0, C.H * 0.95 - C.cg + 0.25, C.fz + 2.7 * big], Math.PI, -0.13] }[mode];
      const inside = V.show === 'inside', loose = mode === 'side' || mode === 'nose', off = new V3(...o).applyQuaternion(q); cam.position.copy(p).add(off); cam.position.y += js() * 0.4 + (spd > 3 ? (Math.random() - 0.5) * 0.004 * Math.min(1, spd / 25) : 0); if (loose) { const gy = this.stage.height(cam.position.x, cam.position.z, c.hint, c.tmp) + 0.4; if (cam.position.y < gy) cam.position.y = gy; }
      this.cq = first || !this.cq ? q.clone() : this.cq.slerp(q, 1 - Math.exp(-dt * (inside ? 30 : loose ? 14 : 24))); this.camPos.copy(p); cam.quaternion.copy(this.cq); cam.rotateY(Math.PI + ry + (back < 0 && !loose ? Math.PI : 0) - look[0] * 1.5 + (inside && mode !== 'dash' ? c.steer * 0.25 : 0)); cam.rotateX(rx - look[1] * 0.4);
    }
    const f = V.fov + (mode === 'heli' || mode === 'drone' || mode === 'side' ? 0 : clamp(spd / 55, 0, 1) * 13), tall = cam.aspect < 1 ? 14 : 0; cam.fov = first ? f + tall : lerp(cam.fov, f + tall, 1 - Math.exp(-dt * 4)); cam.updateProjectionMatrix();
  },
  /* Television cameras beside the road, for the menu and replays */
  trackside(p, fw, pose, dt, live) {
    const st = this.stage, cam = this.cam; this.tHint = st.nearest(p.x, p.z, this.trackI < 0 ? -1 : this.tHint); const s = this.tHint * DS, gapS = live ? 70 : 92, i = Math.floor((s + 34) / gapS), kind = hash2(i, 5, st.seed & 255);
    if (i !== this.trackI) { this.trackI = i; const at = clamp(Math.round((i * gapS + 24) / DS), 2, st.n - 3), k = st.K[at], side = Math.abs(k) > 0.008 ? -Math.sign(k) * (kind < 0.35 ? -1 : 1) * -1 : kind < 0.5 ? 1 : -1, l = side * (st.hw + 1.9 + kind * 1.3), x = st.X[at] + st.RX[at] * l, z = st.Z[at] + st.RZ[at] * l; this.tv = new V3(x, st.height(x, z, at, { i: 0, lat: 0, s: 0 }) + 0.7 + kind * 2.4, z); if (st.isBridge && st.isBridge[at]) { const m = side * (st.hw + 0.5); this.tv.set(st.X[at] + st.RX[at] * m, st.Y[at] + 2.1, st.Z[at] + st.RZ[at] * m); } this.tvLook = null; }
    if (kind > 0.8 && !live) { const y = Math.atan2(fw.x, fw.z); this.hy = this.hy === undefined ? y : this.hy + Math.atan2(Math.sin(y - this.hy), Math.cos(y - this.hy)) * (1 - Math.exp(-dt * 1.4)); const t = new V3(p.x - Math.sin(this.hy + 0.5) * 13, p.y + 8.5, p.z - Math.cos(this.hy + 0.5) * 13); cam.position.copy(t); cam.fov = 48; } else { this.hy = undefined; cam.position.copy(this.tv); const d = cam.position.distanceTo(p); cam.fov = clamp(2 * Math.atan((cam.aspect < 1 ? 8 : 4.6) * (live ? 1.5 : 1) * Math.max(1, this.car.C.L / 4.6) / d) * 57.3, 13, 66); }
    const t = p.clone().addScaledVector(fw, 0.6); t.y += 0.35; this.tvLook = this.tvLook ? this.tvLook.lerp(t, 1 - Math.exp(-dt * 16)) : t; cam.up.set(0, 1, 0); cam.lookAt(this.tvLook); this.camLook.copy(p);
    // Keep the car clear of the menu sheet.
    if (UI.screen && innerWidth > 900) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.17, 0, innerWidth, innerHeight); else if (UI.screen && innerHeight > innerWidth) cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.26, innerWidth, innerHeight); else cam.clearViewOffset(); cam.updateProjectionMatrix();
  },

  touchInit() {
    const T = Input.touch, S = $('tSteer'), knob = S.firstElementChild; let id = null; const mv = e => { const r = S.getBoundingClientRect(), v = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); T.steer = Math.sign(v) * Math.pow(Math.abs(v), 1.3); knob.style.transform = `translateX(${v * (r.width / 2 - 34)}px)`; };
    S.addEventListener('pointerdown', e => { id = e.pointerId; S.setPointerCapture(id); mv(e); }); S.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); }); for (const x of ['pointerup', 'pointercancel']) S.addEventListener(x, () => { id = null; T.steer = 0; knob.style.transform = ''; });
    for (const [el, k] of [['tGas', 'gas'], ['tStop', 'stop'], ['tHand', 'hand']]) { const b = $(el); b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); T[k] = 1; b.classList.add('dn'); }); for (const x of ['pointerup', 'pointercancel']) b.addEventListener(x, () => { T[k] = 0; b.classList.remove('dn'); }); } $('tMenu').addEventListener('click', () => this.pause()); $('tReset').addEventListener('click', () => this.recover());
  },
};
game.boot();
