// Controller map for OneShotE, used by ../hub/pad.js. Reads the game's own state (G, paused, MGS, stick).
window.PAD_GAME = {
  state: () => MGS.on ? 'panel' : !G.started || paused || anyOverlay() ? 'menus' : 'play',
  keys: () => ({ 0: 'KeyE', 2: 'Space', 1: 'Space', 3: 'KeyJ', 7: 'ShiftLeft', 5: 'ShiftLeft', 9: 'Escape', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' }),
  move(x, y) { stick.x = x; stick.y = y; }, release() { stick.x = stick.y = 0; for (const k in keys) keys[k] = false; },
  panel: () => ({ 0: 'Space', 2: 'KeyD', 3: 'KeyF', 1: 'KeyJ', 5: 'KeyK', 9: 'Escape' }),
  help: [['Left stick', 'Walk'], ['RT or RB', 'Run'], ['A', 'Talk'], ['X or B', 'Dash, once unlocked'], ['Y', 'Journal'], ['Menu', 'Pause'], ['In mini-games', 'D-pad to move, A to act; music game lanes are X, Y, B, RB']],
  actions: [['Clay mode on or off', 'KeyC'], ['Sound on or off', 'KeyM']],
};
