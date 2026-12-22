// The one place a game plugs into the engine. A game calls defineGame({...}) once, then start().
// See README.md in this folder for what each field does.
export const GAME = {
  puff: 3,                    // particle shape for deaths and checkpoints (3 envelope, 5 sweet, 6 bat)
  break: [0xe6fbff, 0xbfefff, 0xffffff], gold: 0xffd98a, fill: 0xffd9a0,
  adds: { walker: 'grumblecap', slider: 'penguin', flyer: 'mothling' },
};
export const defineGame = o => Object.assign(GAME, o);
