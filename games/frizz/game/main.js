/* Frizz and the Nine Sunshards. Produced by Jack Orville Rose Jr */
// Frizz and the Nine Sunshards: the demo game for the Twirl engine.
// Everything this game is made of gets handed to the engine here.
import { defineGame } from '../../twirl-engine/game.js';
import { start } from '../../twirl-engine/main.js';
import { SONGS } from './songs.js';
import { TH } from './themes.js';
import { PROPS } from './props.js';
import { SKINS, JAR } from './skins.js';
import { LV, ORDER, WORLDS } from './levels.js';
import { Frizz, Wick, Capy, paperPlane, FOES } from './cast.js';
import { buildBoss, lure } from './bosses.js';
import { buildHub, tube } from './hub.js';
import { intro, bossIntro, bossOutro, ending } from './story.js';

defineGame({
  save: 'frizz-save-1', songs: SONGS, themes: TH, props: PROPS, foes: FOES, levels: LV, order: ORDER, worlds: WORLDS, buildBoss, buildHub,
  skins: { ...SKINS, portal: tube, lure }, jarColor: Object.fromEntries(Object.entries(JAR).map(([k, v]) => [k, v[0]])),
  hero: () => new Frizz(), buddy: () => new Wick(), mount: () => new Capy(), flyer: paperPlane,
  scenes: { intro, bossIntro, bossOutro, ending },
  textures: ['grass', 'rock', 'soft', 'brick', 'tile', 'snow', 'ice', 'plate', 'bark', 'plank'], mapColors: ['#3f9e4a', '#4a8fe0', '#d8743a'],
  names: { hero: 'Frizz', buddy: 'Wick', baron: 'Baron Mothsworth III', toad: 'King Gulpington', walrus: 'Donna Tuskana', capy: 'Bean' },
  voices: { hero: { f: 330, w: 0 }, buddy: { f: 720, w: 1 }, baron: { f: 190, w: 2 }, toad: { f: 95, w: 3 }, walrus: { f: 420, w: 0 }, capy: { f: 150, w: 0 } },
  text: {
    start: 'Start delivery', hub: 'Lantern Point', enter: 'Enter tube', bossLocked: 'Find all 3 sunshards first', worldLocked: 'Beat the last boss first', bossOpen: 'The boss tube is open', nextWorld: 'Follow the bridges east',
    firstHub: ['Wobble Jungle is to the west', 'Walk up to a glass tube and twirl'], checkpoint: ['Checkpoint', 'Next of kin updated'], blaze: ['Wick is blazing', 'Nothing can touch you'], pity: ['Wick is worried about you', 'Have a free shield'], lure: ['A lamp is charged', 'Twirl into it to switch it on'],
    allJars: ['Every jar broken', 'A prism is waiting by the sunshard'], prize: ['Prism collected', 'Finish the level to keep it'], rings: ['Every ring!', 'Flawless flying'],
    songs: { hub: 'Lantern Point', jungle: 'Wobble Jungle', ruins: 'The old ruins', chase: 'Something is behind you', snow: 'Snowglobe Peaks', ride: 'Riding Bean', works: 'Moonwick Works', air: 'Air mail', boss: 'Boss fight', story: 'The Great Lantern' }, prizes: 'prisms', sparks: 'sparks', won: 'Sunshard delivered', wonAgain: 'Delivered again', shards: 'sunshards', jars: 'jars', stamp: 'stamp', fastest: 'That is as fast as mail gets.', load: ['Painting grass, rock and brick', 'Waking up Frizz', 'Building Lantern Point'],
  },
  icons: {
  spark: '<svg viewBox="0 0 24 24"><path d="M12 1l5 11-5 11-5-11z" fill="#ffc23d"/><path d="M12 1l5 11H7z" fill="#ffe59a"/></svg>', life: '<svg viewBox="0 0 24 24"><path d="M4 13c0-6 3-9 8-9s8 3 8 9z" fill="#4a37a8"/><path d="M3 12h18v3H3z" fill="#ffb52e"/><path d="M2 16c5 4 15 4 20 0l-1-2H3z" fill="#241a5c"/></svg>',
  jar: '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="4" rx="1.5" fill="#ff5a6e"/><path d="M6 7h12c2 2 2 3 2 5v7c0 2-1 3-3 3H7c-2 0-3-1-3-3v-7c0-2 0-3 2-5z" fill="#bdf1ff"/><circle cx="12" cy="15" r="4" fill="#ffc23d"/></svg>', prism: '<svg viewBox="0 0 24 24"><path d="M12 2l9 7-4 12H7L3 9z" fill="#b48cff"/><path d="M12 2l4 9H8z" fill="#fff"/><path d="M8 11h8l-4 10z" fill="#7fe0ff"/></svg>',
  shard: '<svg viewBox="0 0 24 24"><path d="M12 1l6 9-6 13-6-13z" fill="#ff9a2e"/><path d="M12 1l3 9-3 13-3-13z" fill="#ffd86a"/></svg>', stamp: c => `<svg viewBox="0 0 24 24"><path d="M3 4h18v16H3z" fill="${c}" stroke="#fff6e0" stroke-width="2.4" stroke-dasharray="2 1.3"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff6e0" stroke-width="1.7"/><path d="M12 9.3V12l2 1.4" stroke="#fff6e0" stroke-width="1.7" fill="none"/></svg>`,
  },
});
start();
