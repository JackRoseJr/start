// Controller map for Elk River Harvest, used by ../hub/pad.js. Reads the game's own state (started, paused, P, S, CAM...).
(() => {
  const el = id => document.getElementById(id), shown = id => { const e = el(id); return !!e && getComputedStyle(e).display !== 'none'; };
  const driving = () => P.mode === 'drive', wheel = dy => canvas.dispatchEvent(new WheelEvent('wheel', { deltaY: dy, bubbles: true, cancelable: true }));
  window.PAD_GAME = {
    state() {
      if (typeof started === 'undefined' || shown('loading')) return 'menus';
      if (!started) return 'menus';
      if (shown('help')) return 'panel';
      if (paused) return el('pg-map').classList.contains('on') && S.mode !== 'map' ? 'pointer' : 'menus';
      if (S.mode === 'map') return 'pointer';
      if (FORAGE.open || FORAGE3D.open || CRAFT.open || el('talkbox')?.classList.contains('on') && shown('talkbox')) return 'panel';
      return 'play';
    },
    keys: () => driving()
      ? { 7: 'KeyW', 6: 'KeyS', 0: 'Space', 2: 'KeyE', 3: 'KeyG', 1: 'KeyB', 5: 'KeyV', 4: 'ShiftLeft+KeyV', 10: 'KeyT', 11: 'KeyK', 12: 'KeyM', 13: 'KeyR', 14: 'KeyH', 15: 'KeyI', 9: 'Escape' }
      : { 7: 'ShiftLeft', 6: 'ShiftLeft', 10: 'ShiftLeft', 0: 'Space', 2: 'KeyE', 3: 'KeyB', 1: 'KeyC', 5: 'KeyV', 4: 'KeyF', 11: 'KeyX', 12: 'KeyM', 13: 'KeyR', 14: 'KeyH', 15: 'KeyT', 9: 'Escape' },
    look(x, y, dt) {
      if (!x && !y) return;
      if (S.mode !== '3d') { if (Math.abs(y) > .3) { if (S.mode === 'rpg') { window.RPGZOOM = Math.max(.6, Math.min(2, (window.RPGZOOM || 1) * (1 - y * dt))); RPG.resize(); } else wheel(y * dt * 900); } return; }
      const s = isFinite(+S.sens) && +S.sens > 0 ? +S.sens : 1; lookOff = false; CAM.yaw += x * Math.abs(x) * 2.9 * s * dt; CAM.pitch = clamp(CAM.pitch - y * Math.abs(y) * 1.9 * s * dt, -1.3, .7); CAM.lastLook = performance.now();
    },
    release() { for (const k in keys) keys[k] = false; },
    menu: () => typeof started === 'undefined' ? {} : started ? {} : { 0: () => { if (shown('loading')) return false; el('start').click(); }, 9: () => { if (!shown('loading')) el('start').click(); } },
    panel: () => shown('help') ? { 0: () => el('help').click(), 1: () => el('help').click(), 9: () => el('help').click() }
      : el('talkbox')?.classList.contains('on') ? { 0: 'Digit1', 2: 'Digit2', 3: 'Digit3', 1: 'Escape' } : { 0: 'Enter', 2: 'KeyX', 3: 'Escape' },
    help: () => [['Left stick', 'Walk, or steer'], ['Right stick', 'Look around (zoom in the 2D views)'], ['A', 'Jump, or handbrake'], ['X', 'Use, gather, get in or out'], ['Y', 'Backpack, or horn'], ['B', 'Crafting and building, or look behind'], ['RT', 'Run, or gas'], ['LT', 'Run, or brake and reverse'], ['RB', 'Next camera'], ['LB', 'Fly on or off (B goes down), or last camera'], ['D-pad up', 'World map'], ['D-pad down', 'Bring your vehicle'], ['D-pad left', 'Flashlight or headlights'], ['D-pad right', 'Talk to someone, or where am I'], ['Press left stick', 'Run, or set the vehicle upright'], ['Press right stick', 'Take a build down, or cruise control'], ['Menu', 'Pause'], ['In a conversation', 'A, X and Y pick the first, second and third answer']],
    actions: [['Orbit camera', 'KeyO'], ['Sleep at camp', 'KeyY'], ['5-day forecast', 'KeyQ'], ['Random adventure', 'KeyJ'], ['Moon and sun times', 'KeyL'], ['Clear map destination', 'KeyX'], ['Next vehicle', 'Period'], ['Last vehicle', 'Comma'], ['Time faster', 'BracketRight'], ['Time slower', 'BracketLeft'], ['Sound on or off', 'KeyN'], ['Hide or show the display', 'KeyU'], ['Emote (2D Classic)', 'KeyZ'], ['Summit camp', 'Digit1'], ['Elk River Rd camp', 'Digit2'], ['Trail camp', 'Digit3'], ['All keyboard controls', 'F1']],
  };
})();
