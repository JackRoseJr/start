/* Patch and the Broken Moon. Produced by Jack Orville Rose Jr */
// Patch and the Broken Moon. Everything this game is made of gets handed to the Twirl engine here.
import { defineGame } from '../../twirl-engine/game.js';
import { start } from '../../twirl-engine/main.js';
import { damp } from '../../twirl-engine/core.js';
import { SONGS } from './songs.js';
import { TH } from './themes.js';
import { PROPS, MATS2 } from './props.js';
import { SKINS, POT } from './skins.js';
import { LV, ORDER, WORLDS } from './levels.js';
import { Patch, Percy, Cat, broom, FOES } from './cast.js';
import { buildBoss } from './bosses.js';
import { buildHub } from './hub.js';
import './props2.js';
import './skins2.js';
import './themes2.js';
import { Horse } from './cast2.js';
import { UI } from './ui.js';
import { intro, bossIntro, bossOutro, ending, actTwo, trueEnding } from './story.js';

defineGame({
  font: 'Ranchers', ui: UI,
  save: 'patch-save-1', songs: SONGS, themes: TH, props: PROPS, mats: MATS2, foes: FOES, skins: SKINS, jarColor: POT, levels: LV, order: ORDER, worlds: WORLDS, buildBoss, buildHub,
  hero: () => new Patch(), buddy: () => new Percy(), mount: th => th?.mount === 'horse' ? new Horse() : new Cat(), flyer: broom, adds: { walker: 'bonehead', slider: 'mummy', flyer: 'bat' },
  scenes: { intro, bossIntro, bossOutro, ending: trueEnding, finale: { b3: ending }, act: { 2: actTwo } },
  actOf: id => { const w = ORDER.findIndex(r => r.includes(id)); return w < 0 ? undefined : w > 2 ? 2 : 1; },
  puff: 6, puffColor: 0x3a2060, break: [0x6a5f8c, 0x4c4468, 0xffffff], gold: 0xffc870, fill: 0xbcd0ff, flyerColor: [0x9a6ad8, 0xffc23a], ribbon: [[.35, 1, .25], [1, .6, .1]],
  // The menu covers the left of a wide screen and the bottom of a tall one, so Patch stands clear of it.
  title: { pos: [2, .05, 6.4], get cam() { return innerWidth > innerHeight * 1.05 ? [[2.2, 1.7, 12.2], [-3.4, 3.1, -1]] : [[2.6, 1.6, 12.6], [1.2, -2.2, -1]]; } },
  // Doors swallow you: run up, shrink, vanish.
  warp(p, d, k, dt) { p.anim = 'run'; p.face = Math.PI; p.vel.z = -.01; p.pos.set(damp(p.pos.x, d.p.x, 12, dt), damp(p.pos.y, d.p.y + .35, 8, dt), damp(p.pos.z, d.p.z - .1, 5, dt)); p.m.sq = 1; const s = Math.max(.02, 1 - Math.max(0, k - .25) * 1.7); p.g.parent && p.m.tilt.scale.setScalar(s); },
  textures: ['grass', 'rock', 'soft', 'brick', 'tile', 'plate', 'plank', 'ice'], mapColors: ['#a8430f', '#2f6b3e', '#6e3a86', '#17666f', '#9c2450', '#54439a'],
  names: { hero: 'Patch', buddy: 'Percy', molar: 'Dr. Grimsby Molar', bucket: 'Lord Bucket', granny: 'Granny Ladle', cat: 'Soot', ink: 'Admiral Inkwell', jumbles: 'Jolly Jumbles', king: 'King Nibbleton XIII', mouse: 'Moon mouse' },
  voices: { hero: { f: 420, w: 0 }, buddy: { f: 640, w: 1 }, molar: { f: 170, w: 2 }, bucket: { f: 85, w: 3 }, granny: { f: 330, w: 3 }, cat: { f: 520, w: 1 }, ink: { f: 120, w: 3 }, jumbles: { f: 560, w: 2 }, king: { f: 480, w: 2 }, mouse: { f: 880, w: 1 } },
  text: {
    start: 'Trick or treat', hub: 'Doorstep Hill', hubs: { 1: 'Doorstep Hill', 2: 'The Thirteenth Hour' }, act: { 1: ['Doorstep Hill', 'Everything is the right way round again'], 2: ['The Thirteenth Hour', 'Barnacle Bay is to the west'] }, news: { b3: ['A door has opened in the clock tower', 'It was not there before'] }, enter: 'Knock', bossLocked: 'Find all 6 moon drops first', worldLocked: 'Beat the last boss first', bossOpen: 'The boss door is open', nextWorld: 'Follow the bridges east',
    firstHub: ['Hollow Acres is to the west', 'Walk up to a door and twirl to knock'], checkpoint: ['Checkpoint', 'Somebody left the light on'], blaze: ['Percy is furious', 'Nothing can touch you'], pity: ['Percy is worried about you', 'Have a free shield'], lure: ['The bait is ready', 'Twirl into it to switch it on'],
    allJars: ['Every cauldron smashed', 'A full-size bar is waiting by the moon drop'], prize: ['FULL SIZE!', 'Finish the level to keep it'], rings: ['Every ring!', 'Flawless flying'],
    songs: { hub: 'Doorstep Hill', acres: 'Hollow Acres', graves: 'Among the graves', chase: 'Something is behind you', bog: 'Witchwater Bog', ride: 'Riding Soot', heights: 'Toothache Heights', air: 'Up on the broom', boss: 'Boss fight', story: 'The Harvest Moon', bay: 'Barnacle Bay', fair: 'Midnight Carnival', lunar: 'Far side of the moon' }, prizes: 'full-size bars', sparks: 'sweets', won: 'Moon drop found', wonAgain: 'Seconds, please', shards: 'moon drops', jars: 'cauldrons', stamp: 'fang', fastest: 'Nobody has ever run from anything faster.', load: ['Carving pumpkins', 'Lighting Patch', 'Raising Doorstep Hill'],
  },
  icons: {
    spark: '<svg viewBox="0 0 24 24"><path d="M1 7l6 5-6 5zM23 7l-6 5 6 5z" fill="#fff1d8"/><circle cx="12" cy="12" r="6.4" fill="#ff8420"/><path d="M9 6.4c5 2 6 7 4 11.8M14 6c4 3 4.500 7 3 10" stroke="#fff" stroke-width="1.900" fill="none"/></svg>',
    life: '<svg viewBox="0 0 24 24"><path d="M11 5c0-3 2-4 5-3l-1 2c-2 0-2 1-2 2z" fill="#5f8a2e"/><path d="M12 5.500c7-1 10 3 10 8s-4 8.500-10 8.500S2 18.500 2 13.500s3-9 10-8z" fill="#fff3dc"/><path d="M5.500 12.500l3.500-3 1.500 3.500zM18.500 12.500L15 9.500 13.500 13zM5 15.500h3v1.500h3v-1.500h8c-1 3.500-4 4.500-7 4.500s-6-1-7-4.500z" fill="#ff8420"/></svg>',
    jar: '<svg viewBox="0 0 24 24"><path d="M3 7h18v3h-1.500c2 7-1 11-7.500 11S2.500 17 4.500 10H3z" fill="#5a4f82"/><ellipse cx="12" cy="7" rx="8" ry="2.600" fill="#ffc23a"/><circle cx="9" cy="4.500" r="1.800" fill="#ffdf8a"/><circle cx="14" cy="3" r="1.300" fill="#ffdf8a"/></svg>',
    prism: '<svg viewBox="0 0 24 24"><path d="M1 7l4 1v8l-4 1zM23 7l-4 1v8l4 1z" fill="#ffc23d"/><path d="M4 7h16v10H4z" fill="#8a3fd0"/><path d="M4 8.500h16v1.300H4zM4 14.200h16v1.300H4z" fill="#ffc23d"/><path d="M8 11h8v2H8z" fill="#fff3dc"/></svg>',
    shard: '<svg viewBox="0 0 24 24"><path d="M15 1.500C7 3 3 8 4 14s7 9.500 13 8c-5-2-8-6-8-10.500S11 4 15 1.500z" fill="#ffb84a"/><path d="M15 1.500C9 4 6 8 6.500 13 7 17 11 21 17 22c-5-2-8-6-8-10.500S11 4 15 1.500z" fill="#ffe2a0"/></svg>',
    stamp: c => `<svg viewBox="0 0 24 24"><path d="M5 3h14c1.500 5-1 10-3 13l-4 6-4-6C6 13 3.500 8 5 3z" fill="${c}" stroke="#fff3dc" stroke-width="1.600"/><path d="M12 7v4l2.500 1.800" stroke="#fff3dc" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>`,
  },
});
start();
