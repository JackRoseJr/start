// Frizz's story scenes.
import * as THREE from 'three';
import { V, G, Save } from '../../twirl-engine/core.js';
import { Cut, hero, buddy, place, buddyAt, release, actor, bossScene, winScene } from '../../twirl-engine/cut.js';
import { Baron, Capy } from './cast.js';

export async function intro() {
  const p = G.player, B = actor(new Baron(), 4, 26, -4, 0); place(-22, .3, -1.5, Math.PI / 2); p.wp.set(.6, 2.6, 1.5); buddyAt(.6, 2.6, 1.5, .1); const L = G.lantern, on = L.material.color.clone().setRGB(4.8, 3.5, 1.6); L.material.color.copy(on);
  const beam = new THREE.PointLight(0xffd08a, 260, 60, 1.6); beam.position.set(0, 13, 0); G.scene.add(beam);
  await new Cut({ buddy: buddy(), hero: hero(), baron: B }).play([
    { cam: [[17, 5, 24], [0, 8, -7]], drift: [-1.4, .4, -.6], who: 'buddy', t: 'This is Lantern Point. In nine hundred years, the Great Lantern has never gone out. Not once.' },
    { who: 'buddy', side: .3, t: 'Keeping it lit is my job. I’m Wick. I am extremely good at my job.' },
    { cam: [[7, 2.4, 9], [2.6, 3.6, 0]], wait: 1.7, do: () => { B.to = V(3.4, 1.0, 1.2); G.audio.play('boss'); } },
    { who: 'baron', side: -.3, do: () => { B.g.position.set(3.4, 1.05, 1.2); }, t: 'Good evening! Baron Mothsworth the Third. Collector. Connoisseur. Moth.' },
    { who: 'buddy', side: .4, t: 'Sir, the lighthouse is closed.' },
    { who: 'baron', side: .4, t: 'I have adored this light since I was a caterpillar, dear lamp-bug. I have simply come to take it home.' },
    { cam: [[10, 7, 14], [0, 13, -7]], wait: 2.6, drift: [-.5, .5, 0], do: () => { G.flash = 1; G.shake = 1.4; G.audio.fx('boom'); G.audio.fx('break'); L.material.color.setRGB(.05, .04, .09); beam.intensity = 0; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; G.fx.emit({ p: V(0, 15.8, -7.4), n: 14, sp: 1.5, c: 0xffc23d, b: 3, life: 2.2, size: .9, drag: .3, v: V(Math.sin(a) * 14, 6 + (i % 3) * 3, Math.cos(a) * 8), kind: i % 2 }); } G.audio.play('story'); } },
    { who: 'baron', side: .25, t: 'Oh. It broke. Nine pieces! Well, that is nine rooms I can redecorate.', out: () => { B.to = V(18, 34, -30); G.audio.fx('warp'); } },
    { cam: [[-6, 2, 8], [-9, 1, 0]], wait: 1.7, do: () => { p.walkTo = V(-1.4, 0, 2.2); } },
    { who: 'hero', side: -.4, do: () => { p.walkTo = null; place(-1.4, 0, 2.2, .5); p.anim = 'shrug'; }, t: 'Evening! One parcel for, uh... “Great Lantern, Top Floor.” Who turned the lights off?' },
    { who: 'buddy', side: -.3, do: () => { buddyAt(.3, 1.8, 2.3, -.7); p.wp.set(.3, 1.8, 2.3); }, t: 'He stole the light! ALL of it! You have to do something!' },
    { who: 'hero', side: .5, do: () => { p.anim = 'idle'; }, t: 'Me? I’m the worst mail carrier on Wobble Atoll. I once delivered a birthday cake to the sea.' },
    { who: 'buddy', side: .5, t: 'Then you’re used to chasing things that went missing.' },
    { who: 'hero', side: .2, t: '...That is the nicest thing anyone has ever said about my career.' },
    { who: 'buddy', side: -.4, t: 'The mail tubes reach everywhere he could hide. Nine sunshards. Three worlds. Let’s go.' },
    { cam: [[2.6, 1.6, 6.2], [-.6, 1.2, 2.2]], wait: 1.7, ease: 1, do: () => { p.anim = 'dance'; G.audio.fx('life'); } },
  ]); G.scene.remove(beam); B.kill(); p.walkTo = null; release(); Save.d.seen.intro = 1; Save.store();
}
const bossIn = {
  b1: b => [
    { who: 'boss', side: .25, t: 'Who dares approach the throne of King Gulpington, first of his name, second of his chins?' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'shrug'; }, t: 'Mail! Mostly bills.' },
    { who: 'boss', side: -.3, t: 'The Baron gave me a glowing rock. I gave it a wet, loving gulp. You shall not have it.' }, { who: 'buddy', side: .3, do: () => { G.player.anim = null; }, t: 'He’s heavy. Jump his shockwaves, and twirl him when he gets dizzy!' }],
  b2: () => [
    { who: 'boss', side: .2, t: 'Silence! You are late, you are wet, and you are not on the guest list.' }, { who: 'hero', side: .4, t: 'Is this the opera? I have a delivery for the opera.' },
    { who: 'boss', side: -.25, t: 'The Baron promised me a spotlight. A real one. In exchange, I sing until you leave. Or freeze.' }, { who: 'buddy', side: -.3, t: 'When she throws a glowing one, twirl it right back at her!' }],
  b3: () => [
    { who: 'boss', side: .3, t: 'Ah, the postman. Do you like my collection? Every light on Wobble Atoll. All mine. All on.' }, { who: 'buddy', side: .3, t: 'You’re leaving everyone else in the dark!' },
    { who: 'boss', side: -.3, t: 'Everyone else has never flown face-first into a porch lamp at midnight and called it LOVE.' }, { who: 'hero', side: -.4, t: 'You need a hobby, sir. Or a window.' }, { who: 'buddy', side: -.3, t: 'He can’t resist a bright light. Switch on a lamp, wait for him to stare, then let him have it!' }],
};
export const bossIntro = (id, boss) => bossScene(boss, ...{ b1: ['toad', { h: 2, d: 7 }], b2: ['walrus', { h: 2.7, d: 7 }], b3: ['baron', { h: 1.7, d: 4.4 }] }[id], bossIn[id]());
const bossOut = {
  b1: [{ who: 'hero', side: .3, do: () => { G.player.anim = 'dance'; }, t: 'Signed, sealed, squelched.' }, { who: 'buddy', side: .3, t: 'You did it! And look, your legs learned something: press jump again in mid-air for a double jump.' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'shrug'; }, t: 'They could always do that? Nobody told my legs.' }],
  b2: [{ who: 'hero', side: .3, do: () => { G.player.anim = 'dance'; }, t: 'Bravo. Encore. Please do not actually encore.' }, { who: 'buddy', side: .3, t: 'Your frill caught the wind out there. Hold jump while you’re falling and you can glide!' }, { who: 'hero', side: -.4, do: () => { G.player.anim = 'hold'; }, t: 'I’m a parachute! Mum said I’d never be a parachute!' }],
};
export const bossOutro = id => winScene(bossOut[id]);
export async function ending() {
  const p = G.player, B = actor(new Baron(), 3.2, .35, .4, -.5); B.m.mad = -.35; place(-1.1, .02, 2.4, .6); buddyAt(.5, 2.0, 1.6, .1); p.wp.set(.5, 2, 1.6); const L = G.lantern, dark = () => L.material.color.setRGB(.05, .04, .09); dark(); const all = ['j1', 'j2', 'j3', 's1', 's2', 's3', 'w1', 'w2'].every(k => Save.d.prism[k]); const c = new Capy(); c.g.position.set(-4, 0, 1.6); c.g.rotation.y = .7; G.scene.add(c.g); G.addEnt({ update(dt) { c.anim(dt * .25, 0); }, reset() { } });
  const beam = new THREE.PointLight(0xffd08a, 0, 70, 1.5); beam.position.set(0, 12, 1); G.scene.add(beam);
  await new Cut({ hero: hero(), buddy: buddy(), baron: B, capy: { g: c.g, h: 1.15, d: 3.4 } }).play([
    { cam: [[9, 3, 13], [0, 3, -2]], drift: [-.8, .2, 0], who: 'buddy', t: 'That’s all nine. Hold on to your hat.' },
    { cam: [[8, 4, 15], [0, 12, -7]], wait: 3, drift: [0, .7, .4], do: () => { G.flash = 1; G.shake = .8; G.audio.fx('shard'); G.audio.fx('prism'); L.material.color.setRGB(5.4, 3.9, 1.8); beam.intensity = 420; G.audio.play('hub'); G.fx.emit({ p: V(0, 15.8, -7.4), n: 120, sp: 16, c: [0xffc23d, 0xfff0c0], b: 3, life: 2.4, size: .8, kind: 1 }); } },
    { who: 'baron', side: .3, t: 'It is... more beautiful up there. Where everyone can see it. Drat.' }, { who: 'buddy', side: .2, t: 'You could have just visited. We’re open nine to five.' }, { who: 'baron', side: -.2, t: 'There are VISITING HOURS?' },
    { who: 'hero', side: .4, do: () => { p.anim = 'hold'; }, t: 'Oh! That reminds me. Parcel for “Great Lantern, Top Floor.” Been carrying it the whole time.' }, { who: 'buddy', side: -.3, t: 'Frizz. What’s in the parcel?' }, { who: 'hero', side: -.3, do: () => { p.anim = 'shrug'; }, t: '...A spare bulb.' }, { who: 'capy', side: .5, t: '...' },
    ...(all ? [{ who: 'buddy', side: .3, t: 'And you found every prism. You know what that makes you? The BEST mail carrier on Wobble Atoll.' }, { who: 'hero', side: .1, do: () => { p.anim = 'dance'; }, t: 'I’m putting that on a stamp.' }] : []),
    { cam: [[3, 2.4, 9], [0, 1.6, 1]], wait: 3.4, drift: [0, 1, 1.6], do: () => { p.anim = 'dance'; for (let i = 0; i < 5; i++) setTimeout(() => G.fx.emit({ p: V((Math.random() - .5) * 12, 7 + Math.random() * 3, -2), n: 50, sp: 7, c: [0xffc23d, 0xff5a7a, 0x59c8ff], b: 2.4, life: 1.6, size: .5, g: 4, kind: 1 }), i * 450); } },
  ]); G.scene.remove(beam); B.kill(); release();
}
