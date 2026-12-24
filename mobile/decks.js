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
   look2   true adds a second stick for looking round, for games seen through somebody's eyes. Swiping
           still works. A key with true at the end stays down until it is tapped again: ['RT', 'Run', true]
   pause   the pause button, 'START' unless said otherwise, or null for none
   dpad    true sends the arrows and the stick as a D-pad too
   moveKeys  true sends the arrow keys as well, or a list of four codes: left, right, up, down
   wide    true for the ones with small print: upright, a line above the picture suggests turning the phone
   mouse   true sends touches on the picture as a mouse, for engines that draw buttons when they see a touch screen
   frame   the inner frame that wants the keys, for games that run inside one
   engine  true for Godot games, which need to be told about the controller once they are running
   noDeck  true for games made of buttons and pages already: they get the whole screen
   play    shown only while playing; menu, shown only in menus; touch, the game's own buttons, which are up while playing
           (selectors, or play can be a function of window, document and any(selector))
   hide    the game's own on-screen buttons, no longer needed. hidePlay goes only while playing
   safe    true for a game that already keeps clear of the notch by itself, without saying so in its styles
   lift    how many pixels the controls move up, for games with something of their own along the bottom.
           [upright, sideways] when the two differ
   floor   how many pixels the picture ends above the bottom when upright, for games that keep the ground there
   css     anything else the game needs to sit well on a phone. --phone-b, --phone-l and --phone-r say how far the controller reaches
           up from the bottom and in from each side, so 'bottom:var(--phone-b)' is always clear of it
*/
window.PHONE_DECKS = (() => {
  const KIT = { play: '.kit-hud', menu: '.kit-screen', hide: '.kit-stick,.kit-pads', hidePlay: '#sd-btn', safe: true, css: '.kit-hud{left:var(--phone-left)!important;right:var(--phone-right)!important;top:var(--phone-top)!important}' }, SD = '#sd-btn', MM = '.mm-root,.mm-chip,.mm-toast,.mm-panel,#touch-hint';
  const D = {
  /* ---------- driving ---------- */
  'gatepost-83': { view: ['SELECT'], move: 'steer', keys: [['RT', 'Go'], ['LT', 'Brake'], ['A', 'Handbrake']], more: [['Y', 'Reset']], play: '#hud', menu: '.ov,#menu', hide: '#touch' },
  'racing-world': { view: ['Y'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['X', 'Rewind']], more: [['RB', 'Behind'], ['LB', 'Pit']], play: '#hud', menu: '.scr', hide: '#touch',
    css: '#dash{bottom:var(--phone-b)!important;right:var(--phone-r)!important}#radio{bottom:var(--phone-b)!important;left:var(--phone-l)!important}' },
  'street-illegal-rally': { view: ['Y'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Slide'], ['L3', 'Boost']], more: [['RB', 'Lights'], ['DOWN', 'Reset']], play: '#hud', menu: '.screen,#load', hide: '#touch,#atr-vb,.h-bc' },
  'wild-and-wonderful': { view: ['Y'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Slide']], more: [['L3', 'Horn'], ['DOWN', 'Reset']], play: '#hud', menu: '.screen.show,#loading,#boot,#replay', hide: '#touch,#atr-vb' },
  'apex-rally': { view: ['UP', 'DOWN'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Handbrake']], more: [['RB', 'Lights'], ['L3', 'Reset']], play: '#hud', menu: '.modal,#menu,#gen', hide: '#touch,#hBtns',
    css: '#hSpeedo{bottom:var(--phone-b)!important}@media(orientation:landscape){#hSpeedo{right:var(--phone-r)!important}#hMini{right:calc(var(--phone-right) + 6px)!important}}#hStage{font-size:10px!important;letter-spacing:.04em!important;max-width:52vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#hTime{font-size:28px!important}' },
  'rally': { view: ['SELECT', 'UP'], move: 'steer', keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Handbrake']], more: [['Y', 'Horn'], ['X', 'Recover']], play: '#hud', menu: '#menu,#load', hide: '#touch,#corner,.foot,#hint',
    css: '#dial{bottom:var(--phone-b)!important;right:var(--phone-r)!important}' },

  /* ---------- running and jumping ---------- */
  'lantern-row': { move: 'stick', keys: [['X', 'Hit'], ['A', 'Jump'], ['B', 'Dodge'], ['Y', 'Flare']], play: '#hud', menu: '#load,#title,#select,#story,#tally,#panel', hide: '#touch' },
  'night-and-day': { floor: 150, engine: true, mouse: true, move: 'stick', keys: [['A', 'Jump'], ['X', 'Day or night'], ['LT', 'Rewind'], ['RT', 'Redo']], more: [['SELECT', 'Restart']] },
  'patch': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Twirl'], ['B', 'Slide'], ['Y', 'Knock']], more: [['SELECT', 'Map']], play: '#hud', menu: '.sheet,#title,#load', hide: '#stick,#tb,#pz' },
  'frizz': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Twirl'], ['B', 'Slide'], ['Y', 'Enter']], more: [['SELECT', 'Map']], play: '#hud', menu: '.sheet,#title,#load', hide: '#stick,#tb,#pz' },
  'hollow-woods': { wide: true, move: 'stick', keys: [['A', 'Jump'], ['X', 'Hand'], ['Y', 'Light']], hide: '#touch,#turn' },
  'inkbound': { floor: 150, engine: true, mouse: true, move: 'stick', keys: [['A', 'Jump'], ['B', 'Dash'], ['LB', 'Doodle'], ['Y', 'Clear ink']], more: [['UP', 'Brush'], ['SELECT', 'Restart']] },
  'hollow-woods-2': { view: ['k:KeyZ', null, 'Zoom'], wide: true, move: 'stick', keys: [['A', 'Jump'], ['X', 'Grab'], ['B', 'Run']], hide: MM },
  'threadbare': { wide: true, noPad: true, moveKeys: true, move: 'stick', pause: 'k:Escape', keys: [['k:Space', 'Jump'], ['k:ShiftLeft', 'Dash'], ['k:KeyE', 'Use'], ['k:KeyF', 'Toss']], more: [['k:KeyS', 'Slide'], ['k:KeyH', 'Mend']], hide: '#touch' },
  'dab': { move: 'arrows', keys: [['A', 'Jump'], ['X', 'Dash'], ['RT', 'Run']], hide: '#touch' },
  'lantern-run': { move: 'four', dpad: true, keys: [['A', 'Jump'], ['B', 'Flare'], ['k:ShiftLeft', 'Run']], hide: '#touch' },
  'hundred-nodes': { wide: true, move: 'four', dpad: true, keys: [['A', 'Jump'], ['X', 'Dash'], ['B', 'Run'], ['Y', 'Bolt']], hide: 'body>div' },
  'platformer-62': { noPad: true, frame: '#f', moveKeys: true, move: 'arrows', keys: [['k:Space', 'Jump']], more: [['c:#back', 'All looks']], pause: null, menu: '#home', hidePlay: '#bar' },
  'cat-quest': { noDeck: true },
  'paint-runner': { ...KIT, move: 'stick', keys: [['A', 'Jump'], ['X', 'Paint']], more: [['LB', 'Last colour'], ['RB', 'Next colour'], ['SELECT', 'Easel']] },
  'cardboard-hero': { ...KIT, move: 'stick', keys: [['A', 'Jump'], ['X', 'Flat'], ['Y', 'Roll'], ['B', 'Box']], more: [['SELECT', 'Last stamp']], hide: KIT.hide + ',.folds', css: KIT.css + '.say{top:78px!important}' },
  'grapple-cat': { ...KIT, move: 'stick', keys: [['A', 'Jump'], ['X', 'Yarn']], more: [['SELECT', 'Last bed']] },
  'melody-steps': { ...KIT, move: 'stick', keys: [['A', 'Jump']], more: [['SELECT', 'Last amp']] },
  'zuzu': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Twirl'], ['B', 'Slide']], more: [['RB', 'Art style']], play: '#hud,#node', menu: '.panel', hide: '#touch' },
  'frankensteins-monster': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Throw limb'], ['LB', 'Throw head'], ['Y', 'Galvanise']], play: '#hud', menu: '.scr', hide: '#pad,#pbtn', css: '#stage{bottom:0!important}' },
  'last-warm-thing': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Lantern'], ['B', 'Throw'], ['LB', 'Pull']], more: [['SELECT', 'Last lamp']], menu: '.scr', hide: '#touch' },
  'vesperine': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Bite'], ['Y', 'Tail'], ['RB', 'Creep']], play: (w, d) => d.body.classList.contains('playing') && !d.querySelector('#menu.on'), menu: '#menu.on,#cred.on', hide: '#tc' },
  'tumblewick': { move: 'stick', keys: [['A', 'Jump'], ['X', 'Roll'], ['Y', 'Power']], play: '#hud', menu: '.screen', hide: '#pads,#h-pause', css: '#pick footer span{flex-basis:100%}' },

  /* ---------- walking about ---------- */
  'wanderkith': { view: ['w:-240', 'w:240', 'Zoom'], move: 'stick', look: 'stick', keys: [['A', 'Talk'], ['RB', 'Run'], ['B', 'Back']], play: '#hud', menu: '#panel,#title,#battle,#cred,#dlg,#choice', hide: '#touch',
    css: '#goal{left:calc(var(--phone-left) + 10px)!important}' },
  'tansy-hollow': { lift: 92, view: ['w:-240', 'w:240', 'Zoom'], move: 'stick', look: 'stick', keys: [['X', 'Use'], ['A', 'Talk'], ['B', 'Run']], more: [['Y', 'Bag'], ['SELECT', 'Map']], play: '#hud', menu: '#panel,#title,#make,#cred,#load,#talk', hide: '#stick,#tb,#gold button,#row,#nxt',
    css: '#clock{right:auto!important;width:auto!important}#clock .t{padding:7px 10px!important}#gold{top:var(--st)!important;left:auto!important;right:var(--sr)!important;height:34px!important}#goal{top:calc(var(--st) + 44px)!important}' },
  'wick': { view: ['e:phone:view'], move: 'stick', keys: [['X', 'Bonk'], ['A', 'Jump'], ['RT', 'Run']], play: '#hud,#fight', menu: '#choice.start,#map,#credits,#code,#talk,#choice', hide: '#pad,#btnA,#btnB,#btnM' },
  'post': { view: ['e:phone:view'], move: 'stick', keys: [['A', 'Jump'], ['B', 'Talk']], more: [['Y', 'Bag']], play: '#hud', menu: '#title,#sheets>*,#talk,#fight', hide: '#touch,#pauseBtn,#menuBtn' },
  'farm': { view: ['e:phone:view'], move: 'stick', keys: [['A', 'Use'], ['B', 'Talk'], ['RT', 'Jump']], more: [['LB', 'Last'], ['RB', 'Next'], ['Y', 'Bag']], play: '#hud', menu: '#title,#sheets>*,#talk,#fight', hide: '#touch,#pauseBtn,#menuBtn' },
  'charlie-west': { view: ['RIGHT', 'LEFT'], move: 'stick', look: 'stick', keys: [['RT', 'Gas or hit'], ['A', 'Jump or slide'], ['Y', 'Get in'], ['X', 'Talk'], ['LT', 'Brake or aim'], ['B', 'Run']], more: [['SELECT', 'Map'], ['LB', 'Swap']],
    play: (w, d, any) => d.body.dataset.mode === 'play' && !any('#menu,#mini,#say'), hide: '#touch',
    css: '#obj{bottom:calc(var(--phone-b) + 190px)!important}#prompt{bottom:calc(var(--phone-b) + 84px)!important}@media(orientation:landscape){#prompt{bottom:16px!important}#obj{bottom:130px!important}#tr,#street{right:calc(var(--phone-right) + 96px)!important}}' },
  'first-warm-rain': { view: ['SELECT'], move: 'stick', look: 'stick', keys: [['A', 'Lunge'], ['X', 'Lie flat'], ['LB', 'Last leader'], ['RB', 'Next leader']], play: '#hud', menu: '#panel.on', hide: '.tc,#stick,#tb',
    css: '#vit{bottom:var(--phone-b)!important;left:var(--phone-l)!important}' },
  'tumblefell': { move: 'stick', look: 'stick', keys: [['A', 'Jump'], ['X', 'Act'], ['UP', 'Brace high'], ['DOWN', 'Brace low']], more: [['Y', 'Auto battle']], play: '#hud,#bt', menu: '.scr', hide: '#stick,#tb,#br,#mbtn' },
  'seven-lanterns': { move: 'stick', look: 'stick', keys: [['A', 'Jump'], ['X', 'Use'], ['RT', 'Fire'], ['B', 'Dodge'], ['LT', 'Flare']], more: [['Y', 'Heal'], ['SELECT', 'Map']], play: '#hud', menu: '.screen,#load', hide: '#touch' },
  'unrung-bell': { css: '.touch #game{width:min(100vw,calc(100vh*1.6))!important}', move: 'stick', keys: [['X', 'Strike'], ['A', 'Use'], ['B', 'Roll'], ['LB', 'Tool 1'], ['LT', 'Tool 2']], more: [['Y', 'Tonic'], ['SELECT', 'Gear'], ['RB', 'Style']], hide: '#tools,#pad' },
  'river-turns': { view: ['c:#perspectiveToggle'], move: 'stick', keys: [['A', 'Use'], ['X', 'Strike'], ['B', 'Dodge'], ['Y', 'Skill']], more: [['LB', 'Next skill'], ['LT', 'Bag'], ['SELECT', 'Map']], play: '#hud', menu: '#screen,#panel,#levelIntro,#dlg', hide: '#touch,#perspectiveToggle,#photo,#quickSave,#pauseBtn' },
  'lockdown': { wide: true, move: 'stick', keys: [['A', 'Use'], ['X', 'Throw'], ['B', 'Crouch'], ['RT', 'Run'], ['LT', 'Light']], more: [['UP', 'Jump'], ['RB', 'Switch'], ['Y', 'Journal']], hide: MM },
  'doing-time': { view: ['SELECT'], wide: true, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Punch'], ['B', 'Block'], ['Y', 'Pockets'], ['RT', 'Run', true]], more: [['R3', 'Clock']], hide: MM },
  'time-served': { lift: 54, view: ['RB', 'LB'], move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['LT', 'Crouch', true], ['RT', 'Run', true]], more: [['UP', 'Faster'], ['DOWN', 'Slower']], play: '#hud', menu: '#modal,#title,#daycard,#court,#splash', hide: '#touch,#rotate' },
  'living-rough': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Here'], ['RT', 'Run', true]], more: [['Y', 'Bag'], ['RB', 'Map'], ['RIGHT', 'Go']], play: '#hud', menu: '#panel.on,#card,#dlg', hide: '#touch',
    css: '@media(orientation:landscape){#minibox{top:10px!important;bottom:auto!important;right:calc(var(--phone-right) + 150px)!important}}' },
  'wild': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['RT', 'Swing'], ['X', 'Jump'], ['LT', 'Aim'], ['B', 'Duck'], ['L3', 'Run']], more: [['RB', 'Tool'], ['Y', 'Light'], ['R3', 'Dog'], ['START', 'Pack']], pause: 'SELECT', play: '#hud', menu: '#book,#title,#card,#surv,#load', hide: '#touch',
    css: '#watchbox{bottom:var(--phone-b)!important;left:var(--phone-l)!important}#slots{bottom:auto!important;top:112px!important;right:calc(var(--phone-right) + 10px)!important}#goal{left:calc(var(--phone-left) + 10px)!important}#say{bottom:calc(var(--phone-b) + 150px)!important}@media(orientation:landscape){#slots{top:52px!important}#say{bottom:60px!important}}' },
  'oxen-free': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Light'], ['LT', 'Breathe'], ['RT', 'Run', true], ['B', 'Crouch']], more: [['Y', 'Call'], ['R3', 'Fly']], play: '#hud', menu: '.lay.on', hide: '#joy,.tb' },
  'freeplay': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Jump'], ['X', 'Use'], ['B', 'Leave']], more: [['Y', 'Tower map']], play: '#hud,#ghud', menu: 'dialog[open],#title', hide: '#touch' },
  'rain-walk': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Stop or go'], ['B', 'Turn round'], ['RT', 'Hurry', true]], more: [['X', 'Umbrella'], ['Y', 'Light'], ['SELECT', 'Places'], ['START', 'Kit']], pause: null, play: '#walk', menu: '#panel,#start', hide: '#stick' },
  'walk-in-the-woods': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['R3', 'Photo'], ['Y', 'Next place']], more: [['RB', 'Style']], menu: '#start,#pause,#maker,#bp,#help', hide: '#joy,#btns' },
  'steeped-500-doors': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Light'], ['LB', 'Run', true]], more: [['Y', 'To do']], menu: '.overlay.on,#note,#boot:not(.done)', hide: '.tbtn,#stick' },
  'hollowbrook-library': { lift: [76, 0], move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Read'], ['k:KeyF', 'Light']], more: [['RB', 'Map'], ['UP', 'Travel']], play: '#status', menu: '#panel,#start,#splash,#sel', hide: '#mob,#keys,#music', hidePlay: SD + ',#hbq',
    css: '@media(orientation:portrait){#status{top:44px!important}}@media(orientation:landscape){#hbs{left:var(--phone-l)!important;bottom:62px!important}#hotbar{left:var(--phone-l)!important;right:auto!important;transform:scale(.86)!important;transform-origin:left bottom!important}}' },
  'calculator-museum': { safe: true, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Pick up'], ['RT', 'Press'], ['B', 'Put down']], more: [['X', '2nd'], ['Y', 'Alpha'], ['SELECT', 'Flat']], play: '#hall', menu: '#hallHeldBar', hide: '#hallStick,#hallTouchPick,#hallPad,#hallHint,#padHint', hidePlay: SD,
    css: '#hall .hud{left:var(--phone-left)!important;right:var(--phone-right)!important}' },
  'night-keeper': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['k:KeyF', 'Light'], ['k:KeyC', 'Call pets']], more: [['k:KeyI', 'Bag']], play: '#hud', menu: '#menu,#panel,#loading', hide: '#touch-btns' },
  'kept': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['B', 'Light'], ['Y', 'Pets']], more: [['k:KeyB', 'Store'], ['k:KeyJ', 'Journal']], play: '#hud', menu: '#menu,#ui>*,#loading', hide: '.touch',
    css: '#hud{left:var(--phone-left)!important;right:var(--phone-right)!important}@media(orientation:portrait){#hud .obj{top:216px!important;bottom:auto!important;left:8px!important;right:auto!important;width:210px!important}}body.mobile::before{display:none!important}' },

  /* ---------- by light, by ear and under water ---------- */
  'listening-dark': { move: 'stick', keys: [['A', 'Call'], ['B', 'Dart'], ['LT', 'Glide']], hide: '#touch,#pauseBtn' },
  'lanternwake': { ...KIT, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Light'], ['X', 'Flare up'], ['LB', 'Row hard', true]] },
  'deep-archive': { ...KIT, move: 'stick', keys: [['A', 'Light']] },
  'deep-current': { ...KIT, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Ping'], ['LB', 'Boost'], ['RB', 'Rise'], ['B', 'Sink']], more: [['X', 'Lights']] },
  'deep-signal': { ...KIT, move: 'stick', look: 'stick', look2: true, css: KIT.css + '@media(orientation:landscape){#slate,.slate{left:auto!important;right:calc(var(--phone-right) + 10px)!important;top:10px!important}}', keys: [['A', 'Ping'], ['X', 'Flare'], ['LB', 'Kick']], more: [['Y', 'Map']] },
  'pelagic': { ...KIT, move: 'stick', keys: [['A', 'Call'], ['X', 'Rush']] },

  /* ---------- action ---------- */
  'ember-sky': { move: 'stick', aim: ['RT', 'Fire'], keys: [['LT', 'Alt fire'], ['RB', 'Up'], ['LB', 'Down']], menu: '#ui .sheet', hide: '#touch' },
  'iron-perimeter': { view: ['R3', null, 'Zoom'], move: 'stick', aim: ['RT', 'Fire'], keys: [['X', 'Missile'], ['LT', 'Boost'], ['A', 'Up'], ['B', 'Down']], play: '#play', menu: '.dlg,#menu', hide: '#touch',
    css: '#bl{bottom:var(--phone-b)!important;left:var(--phone-l)!important}#br{bottom:var(--phone-b)!important;right:var(--phone-r)!important}' },
  'dead-mile': { move: 'arrows', keys: [['A', 'Jump'], ['B', 'Slide'], ['RT', 'Shoot'], ['X', 'Adrenaline']], more: [['Y', 'Look back']], play: '#hud', menu: '.scr.on,#load', hide: '#pbtn',
    css: '#pw{bottom:var(--phone-b)!important;left:var(--phone-l)!important;right:var(--phone-r)!important;width:auto!important}' },
  'updraft': { view: ['k:KeyC'], move: 'stick', keys: [['A', 'Shoot'], ['B', 'Pass'], ['RT', 'Turbo'], ['LB', 'Spin']], play: '#hud', menu: '.scr', hide: '#pads,#pz' },
  'bedlam-99': { move: 'stick', keys: [['X', 'Strike'], ['B', 'Grapple'], ['A', 'Pin'], ['Y', 'Counter'], ['LB', 'Finisher'], ['RB', 'Run']], more: [['SELECT', 'Taunt']], menu: '.scr.on', hide: '#stk,#tb,#tp' },
  'lantern-lode': { move: 'four', dpad: true, keys: [['A', 'Turn'], ['UP', 'Drop'], ['LB', 'Stash'], ['X', 'Blast']], more: [['Y', 'Autopilot']], play: '#hud', menu: '.screen', hide: '#tools,#pad' },

  /* ---------- workshops ---------- */
  'layershift': { lift: 64, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['X', 'Bench'], ['Y', 'Jobs']], play: '#hud', menu: '#select,#sr,#panel', hide: '#m-joy,#m-up,#m-dn,#m-tg', hidePlay: SD,
    css: '@media(orientation:landscape){#task{top:50px!important;bottom:auto!important;left:calc(var(--phone-left) + 8px)!important}}' },
  'homefix3d': { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['RT', 'Tighten'], ['LT', 'Loosen'], ['Y', 'Tools']], more: [['X', 'Explain'], ['LB', 'Socket −'], ['RB', 'Socket +']], play: '#hud', menu: '.modal', hide: '#touch',
    css: '#btns .k{display:none}@media(orientation:landscape){#btns{left:var(--phone-l)!important;right:var(--phone-r)!important;max-width:none!important;justify-content:center!important;bottom:6px!important}#btns button{min-height:34px!important;padding:4px 8px!important}#toolc{top:10px!important;bottom:auto!important;left:290px!important;width:160px!important}}' },
  'offcut-workshop': { lift: 82, move: 'stick', look: 'stick', look2: true, keys: [['A', 'Work'], ['B', 'Set down'], ['Y', 'Bench'], ['X', 'Plans']], more: [['LB', 'Last tool'], ['RB', 'Next tool'], ['L3', 'Undo']], play: (w, d, any) => (d.body.classList.contains('nodrawer') || !any('#drawer')) && !any('#sheet'), hide: '#touch,#today', hidePlay: SD + ',#drawer,#tabOpen',
    css: '@media(orientation:landscape){#inhand{left:calc(var(--phone-left) + 8px)!important}}#brand{display:none!important}' },
  'printlab': { noDeck: true, hide: '#m-toggle' },
  'printfarm': { noDeck: true },
  'manufacturing-point': { noDeck: true },
  'acceptable-losses': { noDeck: true },

  /* ---------- pages, pets and boards: the whole screen is the game ---------- */
  'play-something': { noDeck: true }, 'quiet-within': { noDeck: true }, 'critter-haven': { noDeck: true }, 'petverse': { noDeck: true }, 'zoo-garden': { noDeck: true }, 'pocket-paws': { noDeck: true }, 'pawprint': { noDeck: true }, 'hollow-paws': { noDeck: true },
  /* ---------- from the older library: they bring their own touch controls ---------- */
  'gran-study': { noDeck: true }, 'elk-river-bandit': { noDeck: true }, 'cafe-corner': { noDeck: true }, 'stuffing-showdown': { noDeck: true }, 'plush-valley': { noDeck: true }, 'pew-pew': { noDeck: true }, 'fretboard': { noDeck: true }, 'guitar-practice': { noDeck: true }, 'string-shapes': { noDeck: true }, 'chord-practice': { noDeck: true }, 'chord-progression-pro': { noDeck: true }, 'training-center': { noDeck: true }, 'multicart': { noDeck: true }, 'turf-war-rally': { noDeck: true }, 'off-course-rally': { noDeck: true }, 'omni-race': { noDeck: true }, 'splitline-rally': { noDeck: true }, 'kart-kingdom': { noDeck: true }, 'frostbound': { noDeck: true }, 'frostbite-frenzy': { noDeck: true }, 'jingle-jungle-jam': { noDeck: true }, 'jollywobble-hollow': { noDeck: true }, 'tis-the-season': { noDeck: true }, 'one-shot-e': { noDeck: true }, 'chess-coach': { noDeck: true }, 'hawaii-trails': { noDeck: true }, 'glimmer-tide': { noDeck: true }, 'tidewright': { noDeck: true }, 'tide-of-cinders': { noDeck: true }, 'verdigris': { noDeck: true }, 'verdigris-elsewhere': { noDeck: true }, 'lantern-woods': { noDeck: true }, 'wildroot': { noDeck: true }, 'liberty-95': { noDeck: true }, 'paper-cutout': { noDeck: true }, 'claystudio-max': { noDeck: true }, 'claystudio': { noDeck: true }, 'origami-studio': { noDeck: true }, 'clay-studio': { noDeck: true }, 'paint-3d': { noDeck: true }, 'localtube': { noDeck: true }, 'multipip': { noDeck: true }, 'iso-9001': { noDeck: true }, 'site-ready': { noDeck: true }, 'resident-not-nice': { noDeck: true },
  'ridgeline-roads': { noDeck: true }, 'sunday-driver': { noDeck: true }, 'card-arcade': { noDeck: true }, 'nobodys-purrfect': { noDeck: true }, 'elk-river-harvest': { noDeck: true }, 'desert-drift': { noDeck: true }, 'neon-borough': { noDeck: true }, 'emulatorjs': { noDeck: true }, 'web-site-studio': { noDeck: true }
  };
  return D;
})();
