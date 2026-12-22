// The 100 quality-of-life improvements, as listed in the game under Extras, What's new.
export const IMPROVEMENTS = {
  'Help when you want it': [
    'Difficulty presets: Relaxed, Standard and Brave', 'Endless lives', 'Start every level with a shield', 'Nothing can hurt you mode', 'Game speed from 60% to 100%', 'Slower chasers', 'Slower traps',
    'A rescue from every fall, straight back to safe ground', 'More time to jump after leaving an edge', 'A jump pressed early is remembered for longer', 'Feet catch the lip of a ledge you nearly reached', 'A ring shows where you will land',
    'Hold twirl to keep twirling', 'Automatic running', 'A second free shield after four falls', 'Skip a level after eight falls', 'Bosses can stay hurt when you try again'],
  'Falling and getting back up': [
    'You are back on your feet twice as fast', 'Press jump to get up straight away', 'Return to the last checkpoint from the pause menu', 'Running out of lives puts you at the checkpoint, not the start', 'Resume a level from its checkpoint after closing the game', 'Progress is saved at every checkpoint', 'Hold R to return to the checkpoint'],
  'On screen while you play': [
    'Level timer', 'Progress bar with checkpoints marked', 'Shields you are carrying', 'How many more until the next life', 'The counter turns gold when you have every one', 'Checkpoints are numbered', 'Three sizes for the counters', 'Hide the counters with H', 'Frame rate counter', 'A tip after losing to a boss twice', 'Split times against your best run'],
  'Before and after a level': [
    'Next level button on the results', 'Falls counted on the results', 'Results say where you missed something', 'A new best shows how much you beat it by', 'All three target times on the results', 'Results appear sooner', 'Level cards show your best and the gold time', 'Shorter level cards once you have seen them'],
  'Map and hub': [
    'Open the map with M', 'Completion percentage for the whole game', 'Tallies for every world', 'Best times on the map', 'Show only what is unfinished', 'The map opens where you last played', 'Locked bosses on the map say how many are left', 'Locked doors in the hub say how many are left', 'A trail of lights leads to the next door', 'The next level is named when you arrive', 'Faster running in the hub', 'Jump between hubs from the map', 'The next level is marked on the map'],
  'Pause menu': ['Your progress in the level at a glance', 'Hint button', 'Restarting asks first', 'Photo mode with a free camera', 'Fullscreen button'],
  'Controls': [
    'Choose your own keys', 'Choose your own controller buttons', 'Put all controls back to normal', 'One-handed key layouts, left or right', 'Play with mouse buttons', 'Stick dead zone', 'Invert flying', 'Flying sensitivity', 'Vibration strength', 'Left-handed touch controls', 'Touch button size', 'The touch stick appears under your thumb', 'Fullscreen with G', 'Mute with N', 'Arrow keys and Esc work in every menu'],
  'Picture': ['Brightness', 'Camera distance', 'Reduced motion', 'Softer flashes', 'Frame rate limit to save battery', 'Glow strength', 'Rings under everything dangerous'],
  'Story and reading': ['Three text sizes for speech', 'Speech speed, up to instant', 'Speech that moves on by itself', 'A plainer, easier typeface', 'High-contrast menus', 'Captions for important sounds', 'Watch story scenes again', 'Skip scenes you have already seen'],
  'Sound': ['Overall volume', 'Separate volume for voices'],
  'Saves and extras': ['Three save slots', 'Save to a file', 'Load from a file', 'Statistics page', 'Settings sorted into tabs', 'Put settings back to normal', 'This list'],
};
export const COUNT = Object.values(IMPROVEMENTS).flat().length;
