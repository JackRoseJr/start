// Patch's story scenes.
import * as THREE from 'three';
import { V, G, Save } from '../../twirl-engine/core.js';
import { Cut, hero, buddy, place, buddyAt, release, actor, bossScene, winScene } from '../../twirl-engine/cut.js';
import { Molar, Cat } from './cast.js';
import { ORDER, LV } from './levels.js';
import { Envoy, King } from './cast2.js';
import { SLICES } from './hub.js';

export async function intro() {
  const p = G.player, B = actor(new Molar(), 4, 28, -4, 0, { h: 1.62, d: 3.9 }); place(-22, .3, -1.5, Math.PI / 2); p.wp.set(.6, 2.4, 1.8); buddyAt(.6, 2.4, 1.8, .1); const moon = G.lantern; moon.show(SLICES); const beam = new THREE.PointLight(0xffc070, 260, 60, 1.6); beam.position.set(0, 14, 0); G.scene.add(beam);
  await new Cut({ buddy: buddy(), hero: hero(), molar: B }).play([
    { cam: [[17, 4, 24], [0, 8.5, -7]], drift: [-1.4, .4, -.6], who: 'buddy', t: 'This is Doorstep Hill. Every Halloween we hoist the Harvest Moon up the clock tower. It is made entirely of candy.' },
    { who: 'buddy', side: .3, t: 'I’m Percy. I’m a ghost. Sorry if I scared you. I scared me a little.' },
    { cam: [[7, 2.2, 9], [2.6, 3.4, 0]], wait: 1.8, do: () => { B.to = V(3.4, .9, 1.2); G.audio.play('boss'); } },
    { who: 'molar', side: -.3, do: () => { B.g.position.set(3.4, .95, 1.2); }, t: 'Good evening. Dr. Grimsby Molar. Dentistry, extractions, and disappointment.' },
    { who: 'buddy', side: .4, t: 'We’re about to start Halloween, doctor. Would you like a toffee?' },
    { who: 'molar', side: .35, t: 'A TOFFEE. Do you know what I see when I look at that moon? Two hundred thousand cavities. Open wide!' },
    { cam: [[9, 6, 14], [0, 13, -7]], wait: 2.8, drift: [-.5, .5, 0], do: () => { G.flash = 1; G.shake = 1.4; G.audio.fx('boom'); G.audio.fx('break'); moon.show(0); beam.intensity = 0; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; G.fx.emit({ p: V(0, 16, -7.4), n: 14, sp: 1.5, c: 0xffb84a, b: 3, life: 2.2, size: .9, drag: .3, v: V(Math.sin(a) * 14, 6 + (i % 3) * 3, Math.cos(a) * 8), kind: i % 2 }); } G.audio.play('story'); } },
    { who: 'molar', side: .25, t: 'Eighteen pieces, filed under “never”. No moon, no Halloween. Brush twice daily!', out: () => { B.to = V(18, 34, -30); G.audio.fx('warp'); } },
    { cam: [[-6, 2, 8], [-9, 1, 0]], wait: 1.7, do: () => { p.walkTo = V(-1.4, 0, 2.2); } },
    { who: 'hero', side: -.4, do: () => { p.walkTo = null; place(-1.4, 0, 2.2, .5); p.anim = 'wave'; }, t: 'Trick or treat! Am I early? It’s very dark. I like it. I also hate it.' },
    { who: 'buddy', side: -.3, do: () => { buddyAt(.3, 1.8, 2.3, -.7); p.wp.set(.3, 1.8, 2.3); }, t: 'A skeleton broke the moon! Halloween’s cancelled! Wait. Who carved you?' },
    { who: 'hero', side: .5, do: () => { p.anim = 'shrug'; }, t: 'Me! Nobody ever picks the white pumpkin. So I picked me. I didn’t have a mirror.' },
    { who: 'buddy', side: .5, t: 'It’s... very friendly. Listen, those moon pieces are behind doors all over the county.' },
    { who: 'hero', side: .2, do: () => { p.anim = 'idle'; }, t: 'So we knock on every door, in the dark, until somebody gives us candy?' },
    { who: 'buddy', side: -.4, t: '...Yes. That is exactly what we do. Oh, that’s Halloween, isn’t it.' },
    { cam: [[2.6, 1.6, 6.2], [-.6, 1.2, 2.2]], wait: 1.7, ease: 1, do: () => { p.anim = 'dance'; G.audio.fx('life'); } },
  ]); G.scene.remove(beam); B.kill(); p.walkTo = null; release(); Save.d.seen.intro = 1; Save.store();
}
const bossIn = {
  b1: () => [{ who: 'boss', side: .25, t: 'WHO KNOCKS? I am Lord Bucket the Bottomless! Every sweet in Hollow Acres goes in ME.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'wave'; }, t: 'Trick or treat!' }, { who: 'boss', side: -.3, t: 'No. That is not how buckets work. You put it in. It does not come OUT.' }, { who: 'buddy', side: .3, do: () => { G.player.anim = null; }, t: 'Jump over his shockwaves! When his eyes start rolling, twirl him!' }],
  b2: () => [{ who: 'boss', side: .2, t: 'Visitors! You’re skin and stem. Sit. Eat soup.' }, { who: 'hero', side: .4, t: 'What kind of soup is it?' }, { who: 'boss', side: -.25, t: 'Pumpkin.' }, { who: 'hero', side: -.3, do: () => { G.player.anim = 'hurt'; }, t: '...' }, { who: 'buddy', side: -.3, do: () => { G.player.anim = null; }, t: 'Dodge the candy corn! When she throws a glowing one, twirl it right back at her!' }],
  b3: () => [{ who: 'boss', side: .3, t: 'The pumpkin. You are nothing but sugar, seeds and bad decisions.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'shrug'; }, t: 'Thank you! Can we have the last piece of the moon?' }, { who: 'boss', side: -.3, t: 'I have not had a sweet in four hundred years. NOT ONE. And I am FINE. Look at how fine I am!' }, { who: 'buddy', side: -.3, t: 'He’s not fine. Switch on a giant lollipop, wait until he’s staring at it, then let him have it!' }],
  b4: () => [{ who: 'boss', side: .25, t: 'AHOY! Admiral Inkwell, of the good ship Barrel. She used to be a bigger ship.' }, { who: 'hero', side: .4, do: () => { G.player.anim = 'wave'; }, t: 'We’re looking for bits of moon. Round, sweet, slightly chewed?' }, { who: 'boss', side: -.3, t: 'Washed up on MY beach, so it’s MY treasure. I even drew an X on it.' }, { who: 'buddy', side: -.3, do: () => { G.player.anim = null; }, t: 'He has eight arms and he’s going to use all of them! Twirl the glowing cannonball back at him!' }],
  b5: () => [{ who: 'boss', side: .2, t: 'Tee hee HEE! Is it my turn? I’ve been in that box for ninety years!' }, { who: 'buddy', side: .3, t: 'I would like to put him back in the box, please.' }, { who: 'boss', side: -.25, t: 'Pop goes the PUMPKIN!' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'shrug'; }, t: 'That’s not even how the song goes. Jump his shockwaves, duck the glove, and twirl him when he’s dizzy?' }, { who: 'buddy', side: -.3, do: () => { G.player.anim = null; }, t: 'You’re getting good at this.' }],
  b6: () => [{ who: 'boss', side: .3, t: 'You stand before King Nibbleton the Thirteenth, Lord of the Rind, Defender of the Crumb!' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'wave'; }, t: 'Hi! You ate half our moon.' }, { who: 'boss', side: -.3, t: 'It was HANGING there. GLOWING. What was I supposed to do, NOT eat it?' }, { who: 'buddy', side: .3, do: () => { G.player.anim = null; }, t: 'He’s never had real cheese! Switch on a cheese wheel, wait for him to come down, and twirl him!' }],
};
export const bossIntro = (id, boss) => bossScene(boss, ...{ b1: ['bucket', { h: 1.9, d: 7.4 }], b2: ['granny', { h: 3.1, d: 7.6 }], b3: ['molar', { h: 1.8, d: 4.9 }], b4: ['ink', { h: 3.2, d: 8.4 }], b5: ['jumbles', { h: 2.5, d: 8.6 }], b6: ['king', { h: 1.5, d: 5.6 }] }[id], bossIn[id]());
const bossOut = {
  b1: [{ who: 'hero', side: .3, do: () => { G.player.anim = 'dance'; }, t: 'And that is what we call kicking the...' }, { who: 'buddy', side: .3, t: 'Please don’t. But look, your leaves have perked up! Press jump again in mid-air for a double jump.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'hold'; }, t: 'I ate one toffee and now I can defy gravity. This is why they don’t want us to have sugar.' }],
  b2: [{ who: 'hero', side: .3, do: () => { G.player.anim = 'dance'; }, t: 'Compliments to the chef. The chef can keep them.' }, { who: 'buddy', side: .3, t: 'The steam puffed up your collar! Hold jump while you’re falling and you’ll glide.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'shrug'; }, t: 'I’m a salad AND a parachute.' }],
  b4: [{ who: 'hero', side: .3, do: () => { G.player.anim = 'dance'; }, t: 'X marks the spot where we won.' }, { who: 'buddy', side: .3, t: 'He taught me to whistle on the way out! Now loose sweets will come to us when we get close.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'hold'; }, t: 'So we don’t even have to pick them up? This is the greatest day of my life.' }],
  b5: [{ who: 'hero', side: .3, do: () => { G.player.anim = 'dance'; }, t: 'And THAT is how you close a box.' }, { who: 'buddy', side: .3, t: 'You kept his spring! Your twirl is going to last much longer with that in it.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'shrug'; }, t: 'I put it on and I can’t stop. Percy. Percy, I can’t stop.' }],
};
export const bossOutro = id => winScene(bossOut[id]);
export async function ending() {
  const p = G.player, B = actor(new Molar(), 3.2, .6, .2, -.5, { h: 1.62, d: 3.9 }); B.m.mad = -.35; place(-1.1, .02, 2.4, .6); buddyAt(.5, 2.0, 1.6, .1); p.wp.set(.5, 2, 1.6); const moon = G.lantern; moon.show(SLICES - 1); const all = ORDER.flat().every(k => LV[k].boss || LV[k].fly || Save.d.prism[k]), c = new Cat(); c.g.position.set(-4, 0, 1.6); c.g.rotation.y = .7; G.scene.add(c.g); G.addEnt({ update(dt) { c.anim(dt * .25, 0); }, reset() { } });
  const beam = new THREE.PointLight(0xffc070, 0, 70, 1.5); beam.position.set(0, 13, 1); G.scene.add(beam);
  await new Cut({ hero: hero(), buddy: buddy(), molar: B, cat: { g: c.g, h: 1.25, d: 3.4 } }).play([
    { cam: [[9, 3, 13], [0, 4, -2]], drift: [-.8, .2, 0], who: 'buddy', t: 'Last piece. Careful. Don’t lick it.' }, { who: 'hero', side: .3, t: 'I already licked it.' },
    { cam: [[7, 5, 15], [0, 12.5, -7]], wait: 3, drift: [0, .7, .4], do: () => { G.flash = 1; G.shake = .8; G.audio.fx('shard'); G.audio.fx('prism'); moon.show(SLICES); beam.intensity = 420; G.audio.play('hub'); G.fx.emit({ p: V(0, 16, -7.4), n: 120, sp: 16, c: [0xffb84a, 0xfff0c0], b: 3, life: 2.4, size: .8, kind: 1 }); } },
    { who: 'molar', side: .3, t: 'It’s ruined, you know. One night of joy, thirty-two fillings. I stand by my work.' }, { who: 'hero', side: .4, do: () => { p.anim = 'hold'; }, t: 'We saved you one.' }, { who: 'molar', side: -.2, t: '...Is that... the FULL-SIZE bar?' }, { who: 'buddy', side: .2, t: 'You could have just knocked. That’s the whole holiday.' }, { who: 'molar', side: .2, t: '(crunch) ...Oh. Oh no. It’s wonderful. I have to sit down. I am sitting down.' }, { who: 'cat', side: .5, t: 'Mrrp.' },
    ...(all ? [{ who: 'buddy', side: .3, t: 'And you found every full-size bar in the county! Nobody has EVER done that.' }, { who: 'hero', side: .1, do: () => { p.anim = 'dance'; }, t: 'Next year somebody’s going to pick the white pumpkin.' }] : []),
    { cam: [[3, 2.4, 9], [0, 1.6, 1]], wait: 3.4, drift: [0, 1, 1.6], do: () => { p.anim = 'dance'; for (let i = 0; i < 5; i++) setTimeout(() => G.fx.emit({ p: V((Math.random() - .5) * 12, 7 + Math.random() * 3, -2), n: 34, sp: 7, c: [0xff8420, 0xc77bff, 0x8dff5a], b: 1.6, life: 1.8, size: .4, g: 4, kind: i % 2 ? 5 : 1 }), i * 450); } },
    { cam: [[5, 2.4, 9], [0, 9, -6]], wait: 2.6, drift: [0, .4, -.6], do: () => { p.anim = 'idle'; for (let i = 0; i < 3; i++) setTimeout(() => { G.audio.fx('boom'); G.shake = .4; }, i * 800); G.audio.play('story'); } },
    { who: 'buddy', side: .3, t: '...eleven, twelve, thirteen. Did the clock just strike THIRTEEN?' }, { who: 'hero', side: -.3, do: () => { p.anim = 'shrug'; }, t: 'Maybe it’s a very good clock.' }, { who: 'cat', side: .5, t: 'Mrrp?' }, { who: 'buddy', side: .2, t: 'There’s a door in the clock tower. Patch. There has NEVER been a door in the clock tower.' },
  ]); G.scene.remove(beam); B.kill(); release();
}

/** First time through the door in the clock: the mice explain themselves. */
export async function actTwo() {
  const p = G.player, m = actor(new Envoy(), 3.4, .02, 1.6, -.7, { h: .95, d: 3 }), moon = G.lantern; place(-1.2, .02, 2.4, .5); buddyAt(.2, 1.9, 1.8, .4); p.wp.set(.2, 1.9, 1.8); moon.show(SLICES);
  await new Cut({ hero: hero(), buddy: buddy(), mouse: m }).play([
    { cam: [[8, 4, 13], [0, 6, -8]], drift: [-1, .3, -.4], who: 'buddy', t: 'It’s the hill. But backwards. And the grass is the wrong colour. I don’t like it, I’m going to hold your leaf.' },
    { cam: [[5, 5, 12], [0, 12, -16]], wait: 2.8, do: () => { G.audio.fx('break'); G.shake = .7; moon.show(9); for (let i = 0; i < 9; i++) G.fx.emit({ p: V(0, 13, -15), n: 12, sp: 2, c: 0xffc84a, b: 3, life: 2, size: .8, drag: .3, v: V((i - 4) * 4, 4 + (i % 3) * 3, 6), kind: i % 2 }); } },
    { who: 'hero', side: .3, do: () => { p.anim = 'hurt'; }, t: 'Something just BIT the moon!' }, { who: 'mouse', side: .3, do: () => { p.anim = 'idle'; }, t: 'Squeak! His Majesty thanks you for the cheese. Eleven out of ten. He is having the other half for breakfast.' },
    { who: 'hero', side: -.35, do: () => { p.anim = 'shrug'; }, t: 'It’s not cheese, it’s candy.' }, { who: 'mouse', side: -.3, t: 'EVERYTHING is cheese if you believe in yourself. Good NIGHT, pumpkin.', out: () => { m.to = V(16, 9, -20); G.audio.fx('warp'); } },
    { who: 'buddy', side: .3, t: 'The mice dropped crumbs everywhere! The harbour, the carnival... and I think that last island is the actual moon.' }, { who: 'hero', side: .2, do: () => { p.anim = 'dance'; G.audio.fx('life'); }, t: 'Eighteen more doors! Best. Halloween. EVER.' },
  ]); m.kill(); moon.show(9); release();
}
/** The real ending. */
export async function trueEnding() {
  const p = G.player, K = actor(new King(), 3.4, 1.1, .4, -.5, { h: 1.7, d: 4.4 }), B = actor(new Molar(), -4.4, .6, .2, .7, { h: 1.62, d: 3.9 }); B.m.mad = K.m.mad = -.35; place(-1.1, .02, 2.4, .6); buddyAt(.5, 2.0, 1.6, .1); p.wp.set(.5, 2, 1.6); const moon = G.lantern; moon.show(SLICES - 1); const all = ORDER.flat().every(k => LV[k].boss || LV[k].fly || Save.d.prism[k]), c = new Cat(); c.g.position.set(5.4, 0, 3.2); c.g.rotation.y = -.8; G.scene.add(c.g); G.addEnt({ update(dt) { c.anim(dt * .25, 0); }, reset() { } });
  const beam = new THREE.PointLight(0xffc070, 0, 70, 1.5); beam.position.set(0, 13, 1); G.scene.add(beam);
  await new Cut({ hero: hero(), buddy: buddy(), molar: B, king: K, cat: { g: c.g, h: 1.25, d: 3.4 } }).play([
    { cam: [[9, 3, 13], [0, 4, -2]], drift: [-.8, .2, 0], who: 'buddy', t: 'The very last crumb. This time NOBODY lick it.' }, { who: 'hero', side: .3, t: '...' }, { who: 'buddy', side: -.3, t: 'Patch.' }, { who: 'hero', side: -.3, do: () => { p.anim = 'shrug'; }, t: 'It’s tradition now!' },
    { cam: [[7, 5, 15], [0, 12.5, -7]], wait: 3, drift: [0, .7, .4], do: () => { p.anim = 'idle'; G.flash = 1; G.shake = .8; G.audio.fx('shard'); G.audio.fx('prism'); moon.show(SLICES); beam.intensity = 420; G.audio.play('hub'); G.fx.emit({ p: V(0, 16, -7.4), n: 140, sp: 17, c: [0xffb84a, 0xfff0c0, 0x9affe8], b: 3, life: 2.6, size: .8, kind: 1 }); } },
    { who: 'king', side: .3, t: 'So this wheel you gave me. This is what cheese actually tastes like?' }, { who: 'hero', side: .4, t: 'Yep.' }, { who: 'king', side: -.2, t: 'I have been eating a LANTERN. For THIRTEEN GENERATIONS.' }, { who: 'molar', side: .3, t: 'Open wide, Your Majesty. Good heavens. When did you last floss?' }, { who: 'king', side: .2, t: 'What is floss?' }, { who: 'molar', side: -.2, t: 'Oh, this is going to be the best night of my entire career.' }, { who: 'cat', side: .5, t: 'Mrrp.' }, { who: 'king', side: .3, t: 'Why is the large one looking at me like that?' },
    ...(all ? [{ who: 'buddy', side: .3, t: 'You found every full-size bar on BOTH sides of the clock. I’m not crying. Ghosts can’t cry. It’s ectoplasm.' }] : []), { who: 'buddy', side: .2, t: 'You know, nobody’s ever going to believe any of this.' }, { who: 'hero', side: .1, do: () => { p.anim = 'dance'; }, t: 'Then we’ll just have to do it again next year.' },
    { cam: [[3, 2.4, 9], [0, 1.6, 1]], wait: 4, drift: [0, 1, 1.6], do: () => { p.anim = 'dance'; for (let i = 0; i < 7; i++) setTimeout(() => G.fx.emit({ p: V((Math.random() - .5) * 13, 7 + Math.random() * 3, -2), n: 34, sp: 7, c: [0xff8420, 0xc77bff, 0x8dff5a, 0x7affe0], b: 1.6, life: 1.8, size: .4, g: 4, kind: i % 2 ? 5 : 1 }), i * 420); } },
  ]); G.scene.remove(beam); B.kill(); K.kill(); release();
}
