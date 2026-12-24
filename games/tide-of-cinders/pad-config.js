// Controller map for Tide of Cinders, used by ../hub/pad.js: a steered cursor on the battle map, button-to-button movement everywhere else.
window.PAD_GAME = {
  state: () => document.querySelector('#app canvas') && !document.querySelector('#app .modal,#app .modal-backdrop,#app [role=dialog]') ? 'pointer' : 'menus',
  keys: () => ({}),
  help: [['Left stick', 'Move the cursor on the map, or between buttons in menus'], ['A', 'Choose'], ['Y', 'End the round (on the map)'], ['B or Menu', 'Pause'], ['Right stick', 'Scroll'], ['View', 'This list']],
  actions: [['Move', 'KeyM'], ['Fire', 'KeyF'], ['End the round', 'Enter']],
};
