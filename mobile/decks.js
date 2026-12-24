/* What each game's phone controls are. Produced by Jack Orville Rose Jr.

   move    'stick', 'arrows' (left, right), 'four' (with up, down) or 'steer'. Leave it out for no left control
   keys    the right hand, the most used first: [controller button, what it does in this game]. Up to six
           'k:KeyE' presses a keyboard key instead, for the few things a controller cannot do in that game,
           and 'c:#id' clicks a button the game drew on its picture, so that button can go
   more    the small row above: views, maps, resets
   view    the key for changing the view, always beside the way back: [next, last, name]. The last two can be left out.
           'e:name' sends the game an event and 'w:240' turns the mouse wheel, for games with no button for it
   aim     a second stick on the right that holds a button while it is pushed: ['RT', 'Fire']
   look    'stick' turns a swipe over the picture into the right stick. Without it, touches go to the game as they are
   look2   true adds a second stick for looking round, for games seen through somebody's eyes. The keys go in a row above
           the sticks; swiping still works. A key with true at the end stays down until it is tapped again: ['RT', 'Run', true]
   pause   the pause button, 'START' unless said otherwise, or null for none
   dpad    true sends the arrows and the stick as a D-pad too
    moveKeys  true sends the arrow keys as well, or a list of four codes: left, right, up, down
   wide    true for the ones with small print: upright, a line above the picture suggests turning the phone
   mouse   true sends touches on the picture as a mouse, for engines that draw buttons when they see a touch screen
   frame   the inner frame that wants the keys, for games that run inside one
   engine  true for Godot games, which need to be told about the controller once they are running
   ratio   the picture's shape, for games drawn at a fixed one
   noDeck  true for games made of buttons and pages already: they get the whole screen
   play    shown only while playing; menu, shown only in menus; touch, the game's own buttons, which are up while playing
           (selectors, or play can be a function of window, document and any(selector))
   hide    the game's own on-screen buttons, no longer needed. hidePlay goes only while playing
   css     anything else the game needs to sit well on a phone
   c       deck, key, lettering, main key, its lettering, stick well: taken from the game's cover */
window.PHONE_DECKS = (() => {
  const KIT = { play: '.kit-hud', menu: '.kit-screen', hide: '.kit-stick,.kit-pads', hidePlay: '#sd-btn' }, SD = '#sd-btn', MM = '.mm-root,.mm-chip,.mm-toast,.mm-panel,#touch-hint';
  const D = {
  /* ---------- driving ---------- */
  'gatepost-83': { view: ['SELECT'], move: 'steer', keys: [['RT', 'Go'], ['LT', 'Brake'], ['A', 'Handbrake']], more: [['Y', 'Reset']], play: '#hud', menu: '.ov,#menu', hide: '#touch' },
  'racing-world': { view: ['Y'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['X', 'Rewind']], more: [['RB', 'Behind'], ['LB', 'Pit']], play: '#hud', menu: '.scr', hide: '#touch' },
  'street-illegal-rally': { view: ['Y'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Slide'], ['L3', 'Boost']], more: [['RB', 'Lights'], ['DOWN', 'Reset']], play: '#hud', menu: '.screen,#load', hide: '#touch,#atr-vb,.h-bc',
    css: '#hud .h-br{top:auto!important;bottom:10px!important;left:auto!important;right:10px!important;text-align:right!important}#hud .h-bl{top:auto!important;bottom:10px!important;left:10px!important;width:150px!important;transform:none!important}#rkNx{top:96px!important}#hud .h-tr{transform:scale(.62)!important;transform-origin:top right!important}#fxTitle{bottom:38%!important;font-size:34px!important}' },
  'wild-and-wonderful': { view: ['Y'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Slide']], more: [['L3', 'Horn'], ['DOWN', 'Reset']], play: '#hud', menu: '.screen.show,#loading,#boot,#replay', hide: '#touch,#atr-vb',
    css: '.h-speed{left:auto!important;right:14px!important;bottom:12px!important}' },
  'apex-rally': { view: ['UP', 'DOWN'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Handbrake']], more: [['RB', 'Lights'], ['L3', 'Reset']], play: '#hud', menu: '.modal,#menu,#gen', hide: '#touch,#hBtns',
    css: '#hStage{font-size:10px!important;letter-spacing:.04em!important;max-width:52vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#hTime{font-size:28px!important}' },
  'rally': { view: ['SELECT', 'UP'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Handbrake']], more: [['Y', 'Horn'], ['X', 'Recover']], play: '#hud', menu: '#menu,#load', hide: '#touch,#corner,.foot' },

  /* ---------- running and jumping ---------- */
  'lantern-row': { move: 'stick', keys: [['X', 'Hit'], ['A', 'Jump'], ['B', 'Dodge'], ['Y', 'Flare']], play: '#hud', menu: '#load,#title,#select,#story,#tally,#panel', hide: '#touch' },
  'night-and-day': { engine: true, mouse: true, move: 'stick', keys: [['A', 'Jump'], ['X', 'Day or night'], ['LT', 'Rewind'], ['RT', 'Redo']], more: [['SELECT', 'Restart']] },
  'patch': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Twirl'], ['B', 'Slide'], ['Y', 'Knock']], more: [['SELECT', 'Map']], play: '#hud', menu: '.sheet,#title,#load', hide: '#stick,#tb,#pz' },
  'frizz': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Twirl'], ['B', 'Slide'], ['Y', 'Enter']], more: [['SELECT', 'Map']], play: '#hud', menu: '.sheet,#title,#load', hide: '#stick,#tb,#pz' },
  'hollow-woods': { ratio: 16 / 9, wide: true, move: 'stick', keys: [['A', 'Jump'], ['X', 'Hand'], ['Y', 'Light']], hide: '#touch,#turn' },
  'inkbound': { engine: true, mouse: true, move: 'stick', keys: [['A', 'Jump'], ['B', 'Dash'], ['LB', 'Doodle'], ['Y', 'Clear ink']], more: [['UP', 'Brush'], ['SELECT', 'Restart']] },
  'hollow-woods-2': { view: ['k:KeyZ', null, 'Zoom'], ratio: 16 / 9, wide: true, move: 'stick', keys: [['A', 'Jump'], ['X', 'Grab'], ['B', 'Run']], hide: MM },
  'threadbare': { ratio: 16 / 9, wide: true, noPad: true, moveKeys: true, move: 'stick', pause: 'k:Escape', keys: [['k:Space', 'Jump'], ['k:ShiftLeft', 'Dash'], ['k:KeyE', 'Use'], ['k:KeyF', 'Toss']], more: [['k:KeyS', 'Slide'], ['k:KeyH', 'Mend']], hide: '#touch' },
  'dab': { ratio: 16 / 9, move: 'arrows', keys: [['A', 'Jump'], ['X', 'Dash'], ['RT', 'Run']], hide: '#touch' },
  'lantern-run': { ratio: 16 / 9, move: 'four', dpad: true, keys: [['A', 'Jump'], ['B', 'Flare'], ['k:ShiftLeft', 'Run']], hide: '#touch' },
  'hundred-nodes': { ratio: 16 / 9, wide: true, move: 'four', dpad: true, keys: [['A', 'Jump'], ['X', 'Dash'], ['B', 'Run'], ['Y', 'Bolt']], hide: 'body>div' },
  'platformer-62': { ratio: 960 / 560, noPad: true, frame: '#f', moveKeys: true, move: 'arrows', keys: [['k:Space', 'Jump']], more: [['c:#back', 'All looks']], pause: null, menu: '#home', hidePlay: '#bar' },
  'cat-quest': { noDeck: true },
  'paint-runner': { ...KIT, move: 'stick', keys: [['A', 'Jump'], ['X', 'Paint']], more: [['LB', 'Last colour'], ['RB', 'Next colour'], ['SELECT', 'Easel']] },
  'cardboard-hero': { ...KIT, move: 'stick', keys: [['A', 'Jump'], ['X', 'Flat'], ['Y', 'Roll'], ['B', 'Box']], more: [['SELECT', 'Last stamp']], hide: KIT.hide + ',.folds', css: '.say{top:78px!important}' },
  'grapple-cat': { ...KIT, move: 'stick', keys: [['A', 'Jump'], ['X', 'Yarn']], more: [['SELECT', 'Last bed']] },
  'melody-steps': { ...KIT, move: 'stick', keys: [['A', 'Jump']], more: [['SELECT', 'Last amp']] },
  'zuzu': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Twirl'], ['B', 'Slide']], more: [['RB', 'Art style']], play: '#hud,#node', menu: '.panel', hide: '#touch' },
  'frankensteins-monster': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Throw limb'], ['LB', 'Throw head'], ['Y', 'Galvanise']], play: '#hud', menu: '.scr', hide: '#pad,#pbtn', css: '#stage{bottom:0!important}#boss{bottom:14px!important}' },
  'last-warm-thing': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Lantern'], ['B', 'Throw'], ['LB', 'Pull']], more: [['SELECT', 'Last lamp']], menu: '.scr', hide: '#touch' },
  'tumblewick': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Roll'], ['Y', 'Power']], play: '#hud', menu: '.screen', css: '#pick footer span{flex-basis:100%}' },

  /* ---------- walking about ---------- */
  'wanderkith': { view: ['w:-240', 'w:240', 'Zoom'], move: 'stick', look: 'stick', keys: [['A', 'Talk'], ['RB', 'Run'], ['B', 'Back']], play: '#hud', menu: '#panel,#title,#battle,#cred', hide: '#touch' },
  'tansy-hollow': { view: ['w:-240', 'w:240', 'Zoom'], move: 'stick', look: 'stick', keys: [['X', 'Use'], ['A', 'Talk'], ['B', 'Run']], more: [['LB', 'Last'], ['RB', 'Next'], ['Y', 'Bag'], ['SELECT', 'Map']], play: '#hud', menu: '#panel,#title,#make,#cred,#load', hide: '#stick,#tb,#gold button,#row,#nxt',
    css: '#clock{right:auto!important;width:auto!important}#clock .t{padding:7px 10px!important}#gold{top:var(--st)!important;left:auto!important;right:var(--sr)!important;height:34px!important}#goal{top:calc(var(--st) + 44px)!important}#say,#look{bottom:calc(var(--sb) + 96px)!important}' },
  'wick': { view: ['e:phone:view'], move: 'stick', keys: [['X', 'Bonk'], ['A', 'Jump'], ['RT', 'Run']], play: '#hud,#fight', menu: '#choice.start,#map,#credits,#code', hide: '#pad,#btnA,#btnB,#btnM' },
  'post': { view: ['e:phone:view'], move: 'stick', keys: [['A', 'Jump'], ['B', 'Talk']], more: [['Y', 'Bag']], play: '#hud,#fight', menu: '#title,#sheets>*', hide: '#touch,#pauseBtn,#menuBtn' },
  'farm': { view: ['e:phone:view'], move: 'stick', keys: [['A', 'Use'], ['B', 'Talk'], ['RT', 'Jump']], more: [['LB', 'Last'], ['RB', 'Next'], ['Y', 'Bag']], play: '#hud', menu: '#title,#sheets>*', hide: '#touch,#pauseBtn,#menuBtn' },
  'charlie-west': { view: ['RIGHT', 'LEFT'], move: 'stick', look: 'stick', keys: [['RT', 'Gas or hit'], ['A', 'Jump or slide'], ['Y', 'Get in'], ['X', 'Talk'], ['LT', 'Brake or aim'], ['B', 'Run']], more: [['SELECT', 'Map'], ['LB', 'Swap'], ['UP', 'Fares']],
    play: (w, d, any) => d.body.dataset.mode === 'play' && !any('#menu,#mini'), hide: '#touch', css: '.touch #br{bottom:12px!important}.touch #tr{top:12px!important}' },
  'first-warm-rain': { view: ['SELECT'], move: 'stick', look: 'stick', keys: [['A', 'Lunge'], ['X', 'Lie flat'], ['LB', 'Last leader'], ['RB', 'Next leader']], play: '#hud', menu: '#panel.on', hide: '.tc,#stick,#tb' },
  'tumblefell': { move: 'stick', look: 'stick', keys: [['A', 'Jump'], ['X', 'Act'], ['UP', 'Brace high'], ['DOWN', 'Brace low']], more: [['Y', 'Auto battle']], play: '#hud,#bt', menu: '.scr', hide: '#stick,#tb,#br,#mbtn' },
  'seven-lanterns': { move: 'stick', look: 'stick', keys: [['A', 'Jump'], ['X', 'Use'], ['RT', 'Fire'], ['B', 'Dodge'], ['LT', 'Flare']], more: [['Y', 'Heal'], ['SELECT', 'Map']] },
  'unrung-bell': { ratio: 1.6, css: '.touch #game{width:min(100vw,calc(100vh*1.6))!important}', move: 'stick', keys: [['X', 'Strike'], ['A', 'Use'], ['B', 'Roll'], ['LB', 'Tool 1'], ['LT', 'Tool 2']], more: [['Y', 'Tonic'], ['SELECT', 'Gear'], ['RB', 'Style']], hide: '#tools,#pad' },
  'river-turns': { move: 'stick', keys: [['A', 'Use'], ['X', 'Strike'], ['B', 'Dodge'], ['Y', 'Skill']], more: [['LB', 'Next skill'], ['LT', 'Bag'], ['SELECT', 'Map']], play: '#hud', menu: '#screen,#panel,#levelIntro', hide: '#touch' },
  'lockdown': { ratio: 16 / 9, wide: true, move: 'stick', keys: [['A', 'Use'], ['X', 'Throw'], ['B', 'Crouch'], ['RT', 'Run'], ['LT', 'Light']], more: [['UP', 'Jump'], ['RB', 'Switch'], ['Y', 'Journal']], hide: MM },
  'doing-time': { view: ['SELECT'], ratio: 16 / 9, wide: true, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Punch'], ['B', 'Block'], ['Y', 'Pockets'], ['RT', 'Run', true]], more: [['R3', 'Clock']], hide: MM },
  'time-served': { view: ['RB', 'LB'], move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['LT', 'Crouch', true], ['RT', 'Run', true]], more: [['UP', 'Faster'], ['DOWN', 'Slower']], play: '#hud', menu: '#modal,#title,#daycard,#court,#splash', hide: '#touch,#rotate' },
  'living-rough': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Here'], ['RT', 'Run', true]], more: [['Y', 'Bag'], ['RB', 'Map'], ['RIGHT', 'Go']], play: '#hud', menu: '#panel.on,#card', hide: '#touch' },
  'wild': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['RT', 'Swing'], ['X', 'Jump'], ['LT', 'Aim'], ['B', 'Duck'], ['L3', 'Run']], more: [['RB', 'Tool'], ['Y', 'Light'], ['R3', 'Dog'], ['START', 'Pack']], pause: 'SELECT', play: '#hud', menu: '#book,#title,#card,#surv,#load', hide: '#touch' },
  'oxen-free': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Light'], ['LT', 'Breathe'], ['RT', 'Run', true], ['B', 'Crouch']], more: [['Y', 'Call'], ['R3', 'Fly']], play: '#hud', menu: '.lay.on', hide: '#joy,.tb' },
  'freeplay': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Jump'], ['X', 'Use'], ['B', 'Leave']], more: [['Y', 'Tower map']], play: '#hud,#ghud', menu: 'dialog[open],#title', hide: '#touch' },
  'rain-walk': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Stop or go'], ['B', 'Turn round'], ['RT', 'Hurry', true]], more: [['X', 'Umbrella'], ['Y', 'Light'], ['SELECT', 'Places'], ['START', 'Kit']], pause: null, play: '#walk', menu: '#panel,#start', hide: '#stick' },
  'walk-in-the-woods': { ratio: 16 / 9, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['R3', 'Photo'], ['Y', 'Next place']], more: [['RB', 'Style']], menu: '#start,#pause,#maker,#bp,#help', hide: '#joy,#btns' },
  'steeped-500-doors': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Light'], ['LB', 'Run', true]], more: [['Y', 'To do']], play: '#dot', menu: '.overlay.on,#note', hide: '.tbtn,#stick' },
  'hollowbrook-library': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Read'], ['k:KeyF', 'Light']], more: [['RB', 'Map'], ['UP', 'Travel']], play: '#status', menu: '#panel,#start,#splash,#sel', hide: '#mob', hidePlay: SD },
  'calculator-museum': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Pick up'], ['RT', 'Press'], ['B', 'Put down']], more: [['X', '2nd'], ['Y', 'Alpha'], ['SELECT', 'Flat']], play: '#hall', hide: '#hallStick,#hallTouchPick,#hallPad', hidePlay: SD },
  'night-keeper': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['k:KeyF', 'Light'], ['k:KeyC', 'Call pets']], more: [['k:KeyI', 'Bag']], play: '#hud', menu: '#menu,#panel,#loading', hide: '#touch-btns' },
  'kept': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['B', 'Light'], ['Y', 'Pets']], more: [['k:KeyB', 'Store'], ['k:KeyJ', 'Journal']], play: '#hud', menu: '#menu,#ui>*,#loading', hide: '.touch' },

  /* ---------- by light, by ear and under water ---------- */
  'listening-dark': { move: 'stick', keys: [['A', 'Call'], ['B', 'Dart'], ['LT', 'Glide']], hide: '#touch,#pauseBtn' },
  'lanternwake': { ...KIT, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Light'], ['X', 'Flare up'], ['LB', 'Row hard', true]] },
  'deep-archive': { ...KIT, move: 'stick', keys: [['A', 'Light']] },
  'deep-current': { ...KIT, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Ping'], ['LB', 'Boost'], ['RB', 'Rise'], ['B', 'Sink']], more: [['X', 'Lights']] },
  'deep-signal': { ...KIT, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Ping'], ['X', 'Flare'], ['LB', 'Kick']], more: [['Y', 'Map']] },
  'pelagic': { ...KIT, move: 'stick', keys: [['A', 'Call'], ['X', 'Rush']] },

  /* ---------- action ---------- */
  'ember-sky': { move: 'stick', aim: ['RT', 'Fire'], keys: [['LT', 'Alt fire'], ['RB', 'Up'], ['LB', 'Down']], menu: '#ui .sheet', hide: '#touch' },
  'iron-perimeter': { view: ['R3', null, 'Zoom'], move: 'stick', aim: ['RT', 'Fire'], keys: [['X', 'Missile'], ['LT', 'Boost'], ['A', 'Up'], ['B', 'Down']], play: '#play', menu: '.dlg,#menu', hide: '#touch' },
  'dead-mile': { move: 'arrows', keys: [['A', 'Jump'], ['B', 'Slide'], ['RT', 'Shoot'], ['X', 'Adrenaline']], more: [['Y', 'Look back']], play: '#hud', menu: '.scr.on,#load', hide: '#pbtn' },
  'updraft': { view: ['k:KeyC'], move: 'stick', keys: [['A', 'Shoot'], ['B', 'Pass'], ['RT', 'Turbo'], ['LB', 'Spin']], play: '#hud', menu: '.scr', hide: '#pads,#pz' },
  'bedlam-99': { move: 'stick', keys: [['X', 'Strike'], ['B', 'Grapple'], ['A', 'Pin'], ['Y', 'Counter'], ['LB', 'Finisher'], ['RB', 'Run']], more: [['SELECT', 'Taunt']], menu: '.scr.on' },
  'lantern-lode': { move: 'four', dpad: true, keys: [['A', 'Turn'], ['UP', 'Drop'], ['LB', 'Stash'], ['X', 'Blast']], more: [['Y', 'Autopilot']], play: '#hud', menu: '.screen', hide: '#tools,#pad' },

  /* ---------- workshops ---------- */
  'layershift': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Bench'], ['Y', 'Jobs']], more: [['LB', 'Slower'], ['RB', 'Faster']], play: '#hud', menu: '#select,#sr,#panel', hide: '#m-joy,#m-up,#m-dn,#m-tg', hidePlay: SD },
  'homefix3d': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['RT', 'Tighten'], ['LT', 'Loosen'], ['Y', 'Tools']], more: [['X', 'Explain'], ['LB', 'Socket −'], ['RB', 'Socket +']], play: '#hud', menu: '.modal', hide: '#touch' },
  'offcut-workshop': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Work'], ['B', 'Set down'], ['Y', 'Bench'], ['X', 'Plans']], more: [['LB', 'Last tool'], ['RB', 'Next tool'], ['L3', 'Undo']], menu: '#sheet,#drawer', hide: '#touch', hidePlay: SD },
  'printlab': { noDeck: true, hide: '#m-toggle' },
  'printfarm': { noDeck: true },
  'manufacturing-point': { noDeck: true },
  'acceptable-losses': { noDeck: true },

  /* ---------- pages, pets and boards: the whole screen is the game ---------- */
  'play-something': { noDeck: true }, 'quiet-within': { noDeck: true }, 'critter-haven': { noDeck: true }, 'petverse': { noDeck: true }, 'zoo-garden': { noDeck: true }, 'pocket-paws': { noDeck: true }, 'pawprint': { noDeck: true }, 'hollow-paws': { noDeck: true }
  };
  const C = {
    'charlie-west': '#181112 #332526 #f5edee #f39f2e #1a1105 #0e0a0a',
    'wanderkith': '#181713 #333129 #f5f3ed #d1c86e #1a180d #0e0d0b',
    'lantern-row': '#181116 #332430 #f5edf3 #d16961 #ffffff #0e0a0d',
    'ember-sky': '#181411 #332c26 #f5f1ed #d19155 #1a120a #0e0c0a',
    'tansy-hollow': '#171813 #313328 #f4f5ed #d15f24 #ffffff #0e0e0b',
    'wick': '#131118 #292633 #efedf5 #d19742 #1a1208 #0b0a0e',
    'night-and-day': '#111118 #252633 #edeef5 #65b6ff #0a121a #0a0a0e',
    'lockdown': '#161318 #2f2933 #f2edf5 #d18055 #1a100a #0d0b0e',
    'patch': '#181112 #332627 #f5edee #f08725 #1a0f05 #0e0a0a',
    'frizz': '#181616 #332e2e #f5eeed #fec13d #1a1306 #0e0d0c',
    'gatepost-83': '#151817 #2c3330 #edf5f2 #d1c326 #1a1805 #0c0e0d',
    'racing-world': '#121318 #262833 #edeff5 #f13742 #ffffff #0a0b0e',
    'street-illegal-rally': '#181517 #332c31 #f5edf2 #ffd819 #1a1605 #0e0c0d',
    'layershift': '#131518 #2a2c33 #edeff5 #d18d5a #1a110b #0b0c0e',
    'printlab': '#141814 #2c332c #eef5ed #e17946 #1a0e08 #0c0e0c',
    'printfarm': '#181311 #332925 #f5f0ed #e08845 #1a0f08 #0e0b0a',
    'homefix3d': '#141818 #2b3233 #edf4f5 #ffcb1a #1a1505 #0c0e0e',
    'offcut-workshop': '#181410 #332b23 #f5f1ed #ffd037 #1a1505 #0e0c09',
    'hollowbrook-library': '#181411 #332c26 #f5f1ed #d18348 #1a1009 #0e0c0a',
    'labsim': '#101618 #243033 #edf3f5 #ffad6b #1a110b #090d0e',
    'calculator-museum': '#101218 #242833 #edeff5 #f2b057 #1a1309 #090b0e',
    'polyglot': '#101118 #232533 #edeef5 #d16715 #ffffff #090a0e',
    'bible-verses': '#101618 #233033 #edf3f5 #edd5b2 #1a1713 #090d0e',
    'acceptable-losses': '#101218 #242733 #edeff5 #4684d1 #ffffff #0a0a0e',
    'iron-perimeter': '#181315 #332a2e #f5edf1 #d17748 #1a0e09 #0e0b0c',
    'dead-mile': '#181211 #332625 #f5eeed #d17048 #1a0e09 #0e0a0a',
    'play-along-2': '#101218 #232733 #edeff5 #5082e6 #ffffff #090a0e',
    'chalktab': '#111814 #26332b #edf5f1 #d18847 #1a1109 #0a0e0c',
    'chalk-band': '#101814 #24332a #edf5f1 #d17f34 #1a0f06 #090e0b',
    'backing-tracks': '#171814 #30332b #f3f5ed #f2923a #1a0f06 #0d0e0b',
    'chord-charts': '#181710 #333023 #f5f3ed #edd5b2 #1a1713 #0e0d09',
    'play-along': '#101118 #242633 #edeef5 #ea3734 #ffffff #090a0e',
    'wild-and-wonderful': '#151816 #2d332e #edf5ef #eecc18 #1a1605 #0c0e0c',
    'apex-rally': '#161718 #2f3033 #edf1f5 #4d9ad1 #09131a #0d0d0e',
    'time-served': '#161815 #2e332e #eef5ed #d1601f #ffffff #0c0e0c',
    'rally': '#181515 #332d2c #f5efed #557af0 #ffffff #0e0c0c',
    'fretlab': '#141418 #2a2b33 #edeef5 #d29e59 #1a130b #0b0c0e',
    'tabforge': '#181411 #332b25 #f5f0ed #feb727 #1a1305 #0e0b0a',
    'hollow-woods': '#101418 #242b33 #edf1f5 #edd5b2 #1a1713 #090c0e',
    'music-toolkit': '#181411 #332b25 #f5f1ed #f07233 #1a0c05 #0e0c0a',
    'fretly': '#181310 #332a24 #f5f0ed #d1813e #1a1008 #0e0b09',
    'inkbound': '#111218 #252733 #edeff5 #597df7 #ffffff #0a0a0e',
    'living-rough': '#181817 #323331 #f2f5ed #d18843 #1a1108 #0e0e0e',
    'wild': '#181711 #333125 #f5f4ed #d1ac46 #1a1509 #0e0d0a',
    'oxen-free': '#181510 #332d24 #f5f2ed #d1b05f #1a160c #0e0c09',
    'freeplay': '#121318 #272833 #edeef5 #fea347 #1a1007 #0a0b0e',
    'play-something': '#111817 #263330 #edf5f3 #d16c35 #ffffff #0a0e0d',
    'hollow-woods-2': '#181618 #332f32 #f5edf3 #d16593 #ffffff #0e0d0e',
    'doing-time': '#171418 #322a33 #f4edf5 #ef9746 #1a1007 #0e0b0e',
    'manufacturing-point': '#151818 #2e3333 #edf5f5 #d3af24 #1a1505 #0c0e0e',
    'rain-walk': '#171812 #303327 #f3f5ed #7ed125 #101a05 #0d0e0a',
    'listening-dark': '#101418 #242c33 #edf1f5 #edd5b2 #1a1713 #090c0e',
    'lanternwake': '#181310 #332924 #f5f0ed #d17f35 #1a0f06 #0e0b09',
    'walk-in-the-woods': '#141811 #2b3324 #f1f5ed #a4d144 #141a08 #0b0e0a',
    'river-turns': '#181210 #332823 #f5efed #d15b15 #ffffff #0e0b09',
    'quiet-within': '#171118 #312633 #f4edf5 #d17a71 #1a0f0e #0d0a0e',
    'deep-archive': '#181716 #33312f #f5f1ed #d19747 #1a1209 #0e0d0d',
    'deep-current': '#111818 #253332 #edf5f4 #dd9e3e #1a1207 #0a0e0e',
    'deep-signal': '#101817 #243331 #edf5f4 #4ffbc4 #081a14 #090e0d',
    'pelagic': '#101218 #232733 #edeff5 #3e83d1 #ffffff #090a0e',
    'steeped-500-doors': '#181110 #332524 #f5eeed #d18944 #1a1108 #0e0a0a',
    'threadbare': '#101218 #232733 #edeff5 #edd5b2 #1a1713 #090a0e',
    'dab': '#181615 #332f2d #f5efed #d25f43 #ffffff #0e0d0c',
    'lantern-run': '#101318 #242833 #edf0f5 #ffe35a #1a1709 #090b0e',
    'cat-quest': '#181410 #332b24 #f5f1ed #ffb02e #1a1205 #0e0c09',
    'platformer-62': '#151618 #2e2f33 #edeff5 #fecb2d #1a1505 #0c0d0e',
    'hundred-nodes': '#181513 #332c2a #f5efed #41fee2 #061a17 #0e0c0b',
    'paint-runner': '#101118 #232633 #edeef5 #3372ff #ffffff #090a0e',
    'cardboard-hero': '#101813 #243329 #edf5f0 #d1a461 #1a140c #090e0b',
    'grapple-cat': '#141118 #2c2533 #f1edf5 #ffb42f #1a1205 #0c0a0e',
    'melody-steps': '#181016 #33242e #f5edf2 #e83799 #ffffff #0e090c',
    'critter-haven': '#101811 #243325 #edf5ee #6bd132 #0d1a06 #090e0a',
    'petverse': '#131810 #293324 #f0f5ed #d19758 #1a120b #0b0e09',
    'zoo-garden': '#101814 #24332c #edf5f1 #d56739 #ffffff #090e0c',
    'pocket-paws': '#171815 #30332d #f1f5ed #8dd739 #111a07 #0d0e0c',
    'pawprint': '#181410 #332b24 #f5f1ed #de8752 #1a0f09 #0e0c09',
    'hollow-paws': '#131318 #282a33 #edeef5 #70a5d1 #0e141a #0b0b0e',
    'night-keeper': '#181211 #332825 #f5efed #d15337 #ffffff #0e0b0a',
    'kept': '#181310 #332924 #f5f0ed #d19166 #1a120c #0e0b09',
    'unrung-bell': '#141118 #2a2533 #f0edf5 #dba54e #1a1309 #0b0a0e',
    'zuzu': '#181211 #332726 #f5eeed #dda051 #1a1309 #0e0b0a',
    'updraft': '#181818 #323333 #edf1f5 #d16b2e #ffffff #0e0e0e',
    'bedlam-99': '#181310 #332924 #f5f0ed #d95c16 #ffffff #0e0b09',
    'post': '#171812 #303328 #f3f5ed #d1c520 #1a1805 #0d0e0b',
    'lantern-lode': '#181310 #332a24 #f5f0ed #d16d2d #ffffff #0e0b09',
    'first-warm-rain': '#101418 #242b33 #edf1f5 #e04b35 #ffffff #0a0b0e',
    'tumblefell': '#181814 #32332b #f4f5ed #ec9e3b #1a1106 #0e0e0c',
    'frankensteins-monster': '#121318 #272933 #edeff5 #d19b53 #1a130a #0a0b0e',
    'last-warm-thing': '#181610 #332f24 #f5f3ed #d1a05b #1a130b #0e0d09',
    'tumblewick': '#181713 #333128 #f5f3ed #d48741 #1a1008 #0e0d0b',
    'seven-lanterns': '#181010 #332423 #f5eeed #e04e3c #ffffff #0e0a09',
    'farm': '#181711 #333226 #f5f4ed #d29646 #1a1209 #0e0e0a'
  };
  for (const k in C) (D[k] = D[k] || { noDeck: true }).c = C[k].split(' ');
  return D;
})();
