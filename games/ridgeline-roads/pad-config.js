// Controller map for Ridgeline Roads, used by ../hub/pad.js. The game object is window.__rr.
(() => {
  const R = () => window.__rr, vis = e => { if (!e || e.hidden) return false; const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden'; };
  const el = id => document.getElementById(id), wheel = dy => R().renderer.domElement.dispatchEvent(new WheelEvent('wheel', { deltaY: dy, bubbles: true, cancelable: true }));
  const kind = () => { const r = R(); return r.MD.free ? 'free' : r.MD.air ? r.MD.air.kind : r.S.mode === 'walk' ? 'walk' : 'drive'; };
  const common = { 5: 'KeyC', 12: 'KeyM', 13: 'Tab', 9: 'Escape' };
  const KEYS = {
    drive: { 7: 'KeyW', 6: 'KeyS', 0: 'Space', 3: 'KeyF', 2: 'KeyH', 1: 'KeyB', 4: 'ShiftLeft', 14: 'KeyQ', 15: 'KeyE', 10: 'KeyK', 11: 'KeyR', ...common },
    walk: { 7: 'ShiftLeft', 6: 'ShiftLeft', 10: 'ShiftLeft', 0: 'Space', 3: 'KeyF', 2: 'Enter', 1: 'KeyR', 4: 'KeyP', 14: 'BracketLeft', 15: 'BracketRight', 11: 'KeyV', ...common },
    plane: { 7: 'KeyW', 6: 'KeyS', 3: 'KeyF', 2: 'KeyH', 1: 'KeyF', 11: 'KeyV', ...common },
    heli: { 7: 'KeyW', 6: 'KeyS', 4: 'KeyA', 15: 'KeyD', 14: 'KeyA', 3: 'KeyF', 2: 'KeyH', 11: 'KeyV', ...common },
    free: { 7: 'Space', 6: 'ShiftLeft', 10: 'ControlLeft', 1: 'KeyZ', 12: () => wheel(-100), 13: () => wheel(100), 2: 'KeyP', 9: 'KeyZ' },
  };
  window.PAD_GAME = {
    state() {
      const r = R(); if (!r || r.state() !== 'play') return r && r.atlas.isOpen ? 'pointer' : 'menus';
      if (r.atlas.isOpen) return 'pointer';
      if (r.MD.menu || r.g5.paused || vis(el('g5pan')) && el('g5pan').classList.contains('on') || vis(el('awPanel')) || vis(el('phone')) || vis(el('phCall')) || [...document.querySelectorAll('.ov')].some(vis)) return 'menus';
      return 'play';
    },
    keys: () => KEYS[kind()],
    move(x, y, rt, lt) {
      const T = R().TU, k = kind(), curve = v => v * (0.45 + 0.55 * Math.abs(v)); T.steer = -(k === 'drive' ? curve(x) : x); T.fwd = k === 'drive' ? 0 : -y;
      T.gas = rt > .5 ? Math.max(.35, rt) : 1; T.brake = lt > .5 ? Math.max(.35, lt) : 1; // a key press always counts as full gas
    },
    look(x, y, dt) {
      const r = R(), T = r.TU, k = kind(), cam = r.camMode(), X = x * Math.abs(x), Y = y * Math.abs(y);
      if (k === 'free') { r.MD.free.yaw -= X * 2 * dt; r.MD.free.pitch = Math.max(-1.5, Math.min(1.5, r.MD.free.pitch - Y * 1.6 * dt)); return; }
      if (cam === 2 && (k === 'walk' || k === 'drive')) { if (x || y) r.fpLook(X * 2.6 * dt, Y * 1.6 * dt); else r.fpCenter(dt); return; }
      if (k === 'walk') { r.P.h -= X * 2.8 * dt; } else if (x) { T.yaw = Math.max(-3.1, Math.min(3.1, T.yaw - X * 2.8 * dt)); T.looking = 1.2; }
      if (Math.abs(y) > .25) T.zoom = Math.max(.45, Math.min(2.6, T.zoom * (1 + Y * 1.2 * dt)));
    },
    release() { const r = R(), T = r.TU; T.steer = T.fwd = 0; T.gas = T.brake = 1; for (const k in r.keys) r.keys[k] = false; },
    menu: () => { const c = el('phCall'); return vis(c) ? { 0: () => el('phYes') ? el('phYes').click() : false, 1: () => el('phNo') ? el('phNo').click() : false } : {}; },
    help: () => ({
      drive: [['Left stick', 'Steer'], ['RT', 'Gas (press harder to go faster)'], ['LT', 'Brake and reverse'], ['A', 'Handbrake (sprays water on a fire call)'], ['LB (hold)', 'Turbo'], ['Y', 'Get out and walk'], ['X', 'Horn'], ['B (hold)', 'Look behind'], ['D-pad left, right', 'Turn signals'], ['Press left stick', 'Cruise control'], ['Press right stick', 'Back to the road']],
      walk: [['Left stick', 'Walk and turn'], ['RT or LT', 'Run'], ['A', 'Jump, or climb from the water'], ['X', 'Open your house or storage'], ['Y', 'Get back in'], ['B', 'Back to the road'], ['LB', 'Photo mode'], ['D-pad left, right', 'An hour back or forward'], ['Press right stick', 'Change the weather']],
      plane: [['Left stick', 'Bank and pitch (pull back to climb)'], ['RT, LT', 'Throttle up and down'], ['Y or B', 'Land or bail out'], ['X', 'Horn']],
      heli: [['Left stick', 'Fly and turn'], ['RT, LT', 'Climb and descend'], ['D-pad left, right', 'Slide sideways'], ['Y', 'Land and get out']],
      free: [['Left stick', 'Fly'], ['Right stick', 'Look'], ['RT, LT', 'Up and down'], ['D-pad up, down', 'Faster or slower'], ['B', 'Leave the free camera']],
    })[kind()].concat(kind() === 'free' ? [] : [['Right stick', 'Look around, up and down to zoom'], ['RB', 'Next camera'], ['D-pad up', 'Road atlas (the left stick moves a pointer, the right stick zooms)'], ['D-pad down', 'Modes, weather and calendar'], ['Menu', 'Pause']]),
    actions: [['Take or cancel a job', 'KeyJ'], ['Siren or hazards', 'KeyX'], ['Headlights', 'KeyL'], ['Weather', 'KeyV'], ['Hour forward', 'BracketRight'], ['Hour back', 'BracketLeft'], ['Time-lapse', 'KeyT'], ['Logbook', 'KeyI'], ['Phone', () => el('phBtn') && el('phBtn').click()], ['Photo mode', 'KeyP'], ['Save a photo', 'KeyO'], ['Free camera', 'KeyZ'], ['Cinematic director', 'Digit9'], ['Truck paint', 'KeyY'], ['Sound on or off', 'KeyN'], ['Graphics level', 'KeyG'], ['mph or km/h', 'KeyU'], ['Reset trip meter', 'Digit0'], ['Back to the road', 'KeyR'], ['Horn', 'KeyH']],
  };
})();
