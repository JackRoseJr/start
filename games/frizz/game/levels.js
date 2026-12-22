// Frizz's nine levels, written with the engine's level kit.
import { G } from '../../twirl-engine/core.js';
import { rig } from '../../twirl-engine/kit.js';
import { Sparks, Chaser, Shard, Ring, Air } from '../../twirl-engine/entities.js';

const LV = {
  // ---------- WORLD 1: WOBBLE JUNGLE ----------
  j1: { name: 'Return to Sender', kind: 'Jungle run', world: 0, th: 'jungle', par: 75, tip: 'Glow jars hold stolen light. Break every one to earn the level’s prism.', build() {
    const { b, k, g, x } = rig('jungle', 11); b.p.set(0, 0, 4);
    g(26, { w: 7 }, f => { k.sparks(f, 9, 0, 6); k.jar(f, 19, -2); k.jar(f, 19, 2); k.jar(f, 22, 0); });
    g(16, { w: 7, rise: 1.4 }, f => { k.sparks(f, 3, -1.8, 5); k.foe(f, 'grumblecap', 12, 0, { du: 2 }); });
    g(12, { w: 7 }, f => { k.row(f, 6, [-1, 0, 1]); k.jar(f, 6, 0, 'wick', .98); });
    x(3.6, {}, f => k.sparks(f, .3, 0, 3, 1.3, .8, 1));
    g(22, { w: 7 }, f => { k.foe(f, 'grumblecap', 7, 1, { du: 1.7 }); k.foe(f, 'prickle', 15, -.5, { du: 2.2 }); k.jar(f, 11, -2.4); k.jar(f, 18, 2.4, 'mystery'); });
    x(9, {}, f => { k.plat(f, 2.4, 0, { kind: 'lily', h: -.2 }); k.plat(f, 6.6, .8, { kind: 'lily', h: -.2 }); k.sparks(f, 2.4, 0, 2, 4.2, .3); });
    g(13, { w: 7 }, f => { k.check(f, 4, -2.7); k.stack(f, 9, 0, ['spark', 'spark', 'life']); });
    g(18, { w: 6.4 }, f => { k.haz(f, 'swing', 6, 0, { T: 3 }); k.haz(f, 'swing', 13, 0, { T: 3, ph: .5 }); k.sparks(f, 2, 0, 9, 1.8); });
    g(16, { w: 6.4, rise: -1.4 }, f => { k.foe(f, 'snapper', 8, -1.8); k.jar(f, 12, 1.8); k.jar(f, 12, .8); });
    x(4, {}, f => k.sparks(f, .4, 0, 3, 1.4, .8, 1));
    g(9, { w: 6 }, f => k.stack(f, 5, 1.5, ['bounce', 'spark']));
    x(8.4, {}, f => { k.plat(f, 4.2, 0, { w: 3, d: 2.6, kind: 'move', mv: [0, 0], T: 5 }); k.jar(f, 4.2, 0, 'spark'); });
    g(24, { w: 7 }, f => { k.foe(f, 'buzztop', 7, 0, { du: 2.3 }); k.row(f, 13, [-2, -1]); k.jar(f, 13, 2, 'boom'); k.jar(f, 13, 1); k.foe(f, 'grumblecap', 19, 0, { du: 2.4, sp: 3 }); });
    x(4.4, {}, f => k.sparks(f, .5, 0, 3, 1.6, .8, 1));
    g(14, { w: 7 }, f => { k.check(f, 3, 2.7); k.haz(f, 'spikes', 8, -1.3, { T: 2.6 }); k.haz(f, 'spikes', 8, 1.3, { T: 2.6, ph: .5 }); });
    g(24, { w: 7 }, f => { k.foe(f, 'snapper', 5, 2); k.foe(f, 'snapper', 9, -2); k.row(f, 14, [-2.4, 2.4]); k.jar(f, 16, 0, 'wick'); k.sparks(f, 3, 0, 8); });
    x(8.6, {}, f => { k.plat(f, 2.3, -1, { kind: 'crumble', w: 2.6, d: 2.2 }); k.plat(f, 6.2, 1, { kind: 'crumble', w: 2.6, d: 2.2 }); });
    g(20, { w: 9 }, f => { k.jar(f, 4, -3); k.jar(f, 4, 3); k.end(f, 12); }); return k.done();
  } },
  j2: { name: 'Ruin My Day', kind: 'Side-scroller', world: 0, th: 'ruins', par: 85, tip: 'Hold your nerve under the presses. They always pause before they drop.', build() {
    const { b, k, g, x } = rig('ruins', 23); b.p.set(0, 0, 3);
    g(14, { w: 7, bank: 1 }, f => { k.sparks(f, 5, 0, 5); k.jar(f, 11, -2); }); b.turn('E'); b.cam = 'side';
    g(18, { w: 4 }, f => { k.sparks(f, 1, 0, 5); k.foe(f, 'grumblecap', 8, 0, { ds: 2.6 }); b.block(f, 13.2, 0, 2.4, 3.2, 0, 1.2); k.jar(f, 13.2, 0, 'spark', 1.2); });
    x(3.8, {}, f => k.sparks(f, .4, 0, 3, 1.4, .9, 1)); g(9, { w: 4 }, f => { k.stack(f, 3, 0, ['spark', 'spark']); k.haz(f, 'spikes', 6.5, 0, { T: 2.4 }); });
    x(12, {}, f => { k.plat(f, 3, 0, { kind: 'crumble', w: 3, d: 2 }); k.plat(f, 6.4, 0, { kind: 'crumble', w: 3, d: 2, h: .8 }); k.plat(f, 9.7, 0, { kind: 'crumble', w: 3, d: 2, h: .4 }); k.sparks(f, 3, 0, 3, 3.3, .8); });
    g(20, { w: 4 }, f => { k.check(f, 2.5, -1.4); k.haz(f, 'press', 8, 0, { w: 3, T: 3 }); k.haz(f, 'press', 13, 0, { w: 3, T: 3, ph: .5 }); k.jar(f, 10.5); k.jar(f, 16.5); k.jar(f, 17.5, 0, 'mystery'); });
    x(9.5, { rise: 2.4 }, f => { k.plat(f, 2.5, 0, { w: 3, d: 2.4, kind: 'move', mv: [0, 0, 2.6], T: 4 }); k.plat(f, 6.7, 0, { w: 3, d: 2, h: 1.2 }); });
    g(16, { w: 4 }, f => { k.foe(f, 'prickle', 6, 0, { ds: 3 }); b.block(f, 11.5, 0, 2, 3.2, 0, 1); k.jar(f, 11.5, 0, 'wick', 1); k.sparks(f, 12.8, 0, 3); });
    x(13, {}, f => { k.plat(f, 1.9, 0, { w: 3, d: 2.4, kind: 'move', mv: [8.6, 0], T: 5.5 }); k.sparks(f, 3, 0, 6, 1.4, 1.2); k.foe(f, 'mothling', 6.6, 0, { h: 2.2, r: .6 }); });
    g(12, { w: 4 }, f => { k.check(f, 2.5, -1.4); k.stack(f, 7, 0, ['stone', 'spark', 'spark']); k.jar(f, 9, 0, 'boom'); });
    x(3.8); g(6, { w: 4, rise: 0 }, f => k.jar(f, 4, 0, 'bounce')); x(3.6, { rise: 1.2 }); g(14, { w: 4 }, f => { k.foe(f, 'buzztop', 5, 0, { ds: 3 }); k.haz(f, 'spikes', 10.5, 0, { T: 2.2 }); });
    x(11, { rise: -2 }, f => { for (const [s, h] of [[2.4, .4], [5.5, -.4], [8.6, -1.2]]) k.plat(f, s, 0, { kind: 'crumble', w: 3, d: 2, h }); });
    g(24, { w: 4 }, f => { k.haz(f, 'press', 6, 0, { w: 3, T: 2.6 }); k.haz(f, 'press', 10, 0, { w: 3, T: 2.6, ph: .33 }); k.haz(f, 'press', 14, 0, { w: 3, T: 2.6, ph: .66 }); k.jar(f, 8); k.jar(f, 12); k.jar(f, 17, 0, 'life'); k.foe(f, 'grumblecap', 20, 0, { ds: 2 }); });
    b.turn('N', { cam: 'into' }); b.cam = 'into'; g(20, { w: 8 }, f => { k.row(f, 4, [-2, 2]); k.end(f, 11); }); return k.done();
  } },
  j3: { name: 'Mothball Mayhem', kind: 'Chase', world: 0, th: 'dusk', par: 48, tip: 'Run towards the camera and do not look back. It is a very large mothball.', build() {
    const { b, k, g, x } = rig('dusk', 31); b.d = 'S'; b.cam = 'chase'; b.p.set(0, 0, 0);
    g(30, { w: 7 }, f => { k.sparks(f, 10, 0, 8, 1.8); k.jar(f, 22, -2); k.jar(f, 25, 2); }); x(3.6, {}, f => k.sparks(f, .4, 0, 3, 1.3, .8, 1));
    g(24, { w: 7 }, f => { k.jar(f, 6, 0); k.haz(f, 'spikes', 12, -2, { on: 1 }); k.haz(f, 'spikes', 12, 0, { on: 1 }); k.sparks(f, 9, 2.4, 5); k.jar(f, 19, -2.2, 'wick'); }); x(4, {}, f => k.sparks(f, .4, 0, 3, 1.5, .8, 1));
    g(26, { w: 7 }, f => { k.foe(f, 'grumblecap', 8, 0, { du: 2.2 }); k.jar(f, 14, 2); k.jar(f, 14, 1); k.haz(f, 'spikes', 20, 2, { on: 1 }); k.haz(f, 'spikes', 20, 0, { on: 1 }); k.sparks(f, 16, -2.3, 6); });
    x(9, {}, f => { k.plat(f, 4.5, 0, { w: 5, d: 3 }); k.sparks(f, 3.8, 0, 2); }); g(20, { w: 7 }, f => { k.check(f, 4, 2.9); k.sparks(f, 7, 0, 7); k.jar(f, 16, 0, 'spring'); k.sparks(f, 17.5, 0, 4, 1.5, 3.4); });
    x(4.2, {}); g(28, { w: 7, rise: 2 }, f => { k.jar(f, 5, -2); k.jar(f, 9, 2); k.jar(f, 13, -2); k.jar(f, 9, -2, 'boom'); k.foe(f, 'grumblecap', 20, 1, { du: 1.6 }); }); x(4.4, {}, f => k.sparks(f, .4, 0, 3, 1.6, .8, 1));
    g(26, { w: 7 }, f => { for (const u of [-2.4, -.6]) k.haz(f, 'spikes', 7, u, { on: 1 }); for (const u of [2.4, .6]) k.haz(f, 'spikes', 14, u, { on: 1 }); k.sparks(f, 5, 2, 4); k.sparks(f, 12, -2, 4); k.jar(f, 22, 0, 'mystery'); });
    x(9.4, {}, f => { k.plat(f, 4.7, 0, { w: 4.4, d: 3 }); }); g(26, { w: 7 }, f => { k.jar(f, 6, 1); k.jar(f, 6, 2); k.foe(f, 'prickle', 12, 0, { du: 2 }); k.jar(f, 18, -1); k.jar(f, 18, -2); }); x(4.4, {});
    g(34, { w: 9 }, f => { k.sparks(f, 3, 0, 8); k.end(f, 26); }); G.addEnt(new Chaser(b, { s: -9, trig: 3, stop: 20 })); G.startYaw = 0; G.startS = 6; return k.done();
  } },
  // ---------- WORLD 2: SNOWGLOBE PEAKS ----------
  s1: { name: 'Cold Call', kind: 'Ice run', world: 1, th: 'snow', par: 90, tip: 'You can flip a second jump in mid-air now. Ice is slippery: steer early.', build() {
    const { b, k, g, x } = rig('snow', 41); b.p.set(0, 0, 4);
    g(22, { w: 7 }, f => { k.sparks(f, 8, 0, 6); k.foe(f, 'penguin', 17, 0, { du: 2.4 }); }); x(6.4, {}, f => { k.sparks(f, .6, 0, 5, 1.3, 1.4, 1.2); });
    g(24, { w: 7, look: 'ice', ice: true }, f => { k.jar(f, 6, -2); k.jar(f, 11, 2); k.jar(f, 16, -2); k.haz(f, 'swing', 13, 0, { T: 3.2 }); k.sparks(f, 4, 0, 6, 2.4); }); x(3.8);
    g(18, { w: 7 }, f => { k.check(f, 3, -2.8); k.haz(f, 'icicle', 8, -1); k.haz(f, 'icicle', 11, 1.4); k.haz(f, 'icicle', 14, -.6); k.jar(f, 11, -2.2); k.jar(f, 15, 2.2, 'wick'); }); x(9, { rise: 1 }, f => { k.plat(f, 2.6, -1.4, { ice: 1, w: 2.6 }); k.plat(f, 6.3, 1.2, { ice: 1, w: 2.6, h: .5 }); });
    g(12, { w: 7, bank: 1 }, f => { k.foe(f, 'penguin', 5, 0, { du: 2.4 }); k.jar(f, 9, 0); }); b.turn('E'); b.cam = 'side';
    g(12, { w: 4 }, f => { k.haz(f, 'icicle', 5); k.haz(f, 'icicle', 8.5); k.sparks(f, 3, 0, 5); }); x(7, {}, f => k.sparks(f, .8, 0, 5, 1.3, 1.6, 1.2)); g(12, { w: 4, look: 'ice', ice: true }, f => { k.foe(f, 'penguin', 6, 0, { ds: 4 }); k.stack(f, 10.5, 0, ['spark', 'spark']); });
    x(13, { rise: 3 }, f => { k.plat(f, 2.6, 0, { w: 2.6, d: 2.2, h: .6 }); k.plat(f, 6, 0, { w: 2.6, d: 2.2, kind: 'move', mv: [0, 0, 2.6], T: 4 }); k.plat(f, 9.8, 0, { w: 2.6, d: 2.2, h: 1.6 }); k.jar(f, 9.8, 0, 'spark', 1.6); });
    g(18, { w: 4 }, f => { k.check(f, 2.5, -1.4); k.foe(f, 'prickle', 7, 0, { ds: 2.5 }); k.haz(f, 'press', 12.5, 0, { w: 3, T: 2.8 }); k.jar(f, 15.5); k.jar(f, 16.5); }); x(7.5, {}, f => k.foe(f, 'mothling', 3.7, 0, { h: 1.8, r: .5 })); b.cam = 'into'; g(9, { w: 7, cam: 'side' }); b.turn('N');
    g(20, { w: 7, look: 'ice', ice: true }, f => { k.haz(f, 'swing', 6, 0, { T: 2.8 }); k.haz(f, 'swing', 13, 0, { T: 2.8, ph: .5 }); k.jar(f, 9.5, -2.4); k.jar(f, 9.5, 2.4); }); x(6.5);
    g(26, { w: 8 }, f => { for (let i = 0; i < 2; i++) k.haz(f, 'roll', 25, i ? 1.9 : -1.9, { along: -1, len: 24, r: 1.1, sp: 7, T: 3.4, ph: i * .53 }); k.check(f, 1.5, 3.2); k.row(f, 12, [-3.2, 3.2]); k.jar(f, 21, 0, 'life'); });
    x(10, {}, f => { k.plat(f, 2.6, 0, { kind: 'crumble', w: 2.4 }); k.plat(f, 6.6, 0, { kind: 'crumble', w: 2.4 }); }); g(20, { w: 9 }, f => { k.row(f, 4, [-1, 0, 1]); k.end(f, 12); }); return k.done();
  } },
  s2: { name: 'Capybara Express', kind: 'Ride', world: 1, th: 'dawn', par: 40, tip: 'Bean never stops. Steer, jump, and twirl through anything that breaks.', build() {
    const { b, k, g, x } = rig('dawn', 53); b.cam = 'ride'; b.p.set(0, 0, 6); const W = 9;
    g(44, { w: W }, f => { k.sparks(f, 16, 0, 8, 2.2); k.jar(f, 30, -2.5); k.jar(f, 34, 2.5); k.jar(f, 39, 0); }); x(6, {}, f => k.sparks(f, 0, 0, 5, 1.5, 1.2, 1.4));
    g(46, { w: W }, f => { k.foe(f, 'penguin', 10, 0, { du: 3 }); for (const u of [-3, -1.2]) k.haz(f, 'spikes', 20, u, { on: 1 }); k.sparks(f, 15, 2.6, 6, 2); for (const u of [3, 1.2]) k.haz(f, 'spikes', 31, u, { on: 1 }); k.sparks(f, 27, -2.6, 6, 2); k.jar(f, 40, 0, 'wick'); k.jar(f, 42, -2); });
    x(7, {}, f => k.sparks(f, 0, 0, 5, 1.7, 1.2, 1.4)); g(34, { w: W, rise: 3 }, f => { k.jar(f, 8, -3); k.jar(f, 12, 0); k.jar(f, 16, 3); k.foe(f, 'grumblecap', 24, 0, { du: 3 }); }); x(9, { rise: -3 }, f => k.sparks(f, 0, 0, 6, 1.6, 2.6, 1));
    g(50, { w: W }, f => { k.check(f, 6, 4); k.row(f, 16, [-3, -2, -1]); k.jar(f, 16, 1, 'boom'); k.haz(f, 'roll', 48, 2, { along: -1, len: 36, r: 1.3, sp: 5, T: 7 }); k.haz(f, 'roll', 48, -2.2, { along: -1, len: 36, r: 1.3, sp: 5, T: 7, ph: .5 }); k.sparks(f, 22, 0, 10, 2); }); x(7);
    g(20, { w: W }, f => { k.jar(f, 12, 0, 'spring'); k.jar(f, 12, -1, 'spring'); k.jar(f, 12, 1, 'spring'); k.sparks(f, 14, 0, 6, 2, 4.4, 1); }); x(12, {}, f => { k.plat(f, 6, 0, { w: 7, d: 5 }); });
    g(48, { w: W }, f => { for (const u of [-3.4, -1.7, 0]) k.haz(f, 'spikes', 12, u, { on: 1 }); for (const u of [3.4, 1.7, 0]) k.haz(f, 'spikes', 25, u, { on: 1 }); k.jar(f, 12, 3); k.jar(f, 25, -3); k.foe(f, 'penguin', 34, 1, { du: 2.5 }); k.jar(f, 41, -1); k.jar(f, 41, 1, 'mystery'); }); x(6.5);
    g(40, { w: W }, f => { k.check(f, 5, -4); k.haz(f, 'swing', 14, 0, { T: 3, L: 6.5, lift: 1.4 }); k.haz(f, 'swing', 24, 0, { T: 3, L: 6.5, lift: 1.4, ph: .4 }); k.sparks(f, 8, 0, 12, 2); k.jar(f, 32, -3); k.jar(f, 32, 3); }); x(7.5, {}, f => k.sparks(f, 0, 0, 5, 1.8, 1.2, 1.4)); g(44, { w: W }, f => { k.jar(f, 8, -1); k.jar(f, 10, 1); k.end(f, 26); }); G.ride = 'capy'; return k.done();
  } },
  s3: { name: 'Avalanche Alley', kind: 'Chase', world: 1, th: 'storm', par: 55, tip: 'Slide then jump to leap the widest gaps.', build() {
    const { b, k, g, x } = rig('storm', 61); b.d = 'S'; b.cam = 'chase'; b.p.set(0, 6, 0); const I = { w: 7, look: 'ice', ice: true };
    g(26, { w: 7 }, f => { k.sparks(f, 10, 0, 7, 1.8); k.jar(f, 20, 2); }); x(5.4, {}, f => k.sparks(f, .5, 0, 4, 1.4, 1, 1.2)); g(24, { ...I, rise: -2 }, f => { k.jar(f, 8, -1.8); k.jar(f, 14, 1.8); k.sparks(f, 4, 0, 8, 2); });
    x(4, {}); g(24, { w: 7 }, f => { k.foe(f, 'penguin', 8, 0, { du: 2 }); for (const u of [-2.4, -.6]) k.haz(f, 'spikes', 15, u, { on: 1 }); k.sparks(f, 12, 2, 5); k.jar(f, 21, -2, 'wick'); }); x(10, {}, f => { k.plat(f, 5, 0, { w: 5, d: 3.4, ice: 1 }); k.sparks(f, 4, 0, 2); });
    g(22, { w: 7 }, f => { k.check(f, 4, 2.9); k.jar(f, 9, 0); k.haz(f, 'icicle', 13, -1.5); k.haz(f, 'icicle', 16, 1.5); k.jar(f, 18, -2); }); x(6.2, { rise: -1 }, f => k.sparks(f, .5, 0, 5, 1.3, 1, 1.3)); g(28, { ...I, rise: -2 }, f => { k.jar(f, 6, 2); k.jar(f, 12, -2); k.jar(f, 18, 2); k.haz(f, 'spikes', 23, 0, { on: 1 }); k.haz(f, 'spikes', 23, -1.8, { on: 1 }); });
    x(5, {}); g(26, { w: 7 }, f => { k.row(f, 8, [-1, 0, 1]); k.jar(f, 8, 2, 'boom'); k.foe(f, 'prickle', 15, 0, { du: 2.4 }); k.jar(f, 22, 0, 'spring'); k.sparks(f, 23, 0, 5, 1.6, 3.6, 1); }); x(9.8, {}, f => k.plat(f, 4.9, 0, { w: 4.4, d: 3 })); g(24, { w: 7 }, f => { k.check(f, 4, -2.9); k.foe(f, 'penguin', 11, 0, { du: 2.2 }); k.jar(f, 17, 1.8); k.jar(f, 17, .8, 'mystery'); });
    x(6, {}); g(26, { ...I, rise: -1 }, f => { for (const u of [2.4, .6]) k.haz(f, 'spikes', 9, u, { on: 1 }); for (const u of [-2.4, -.6]) k.haz(f, 'spikes', 18, u, { on: 1 }); k.sparks(f, 6, -2, 4); k.sparks(f, 15, 2, 4); }); x(5.4, {}); g(34, { w: 9 }, f => { k.jar(f, 5, -1); k.jar(f, 5, 1); k.end(f, 26); });
    G.addEnt(new Chaser(b, { s: -9, trig: 3, stop: 20, snow: true, r: 3 })); G.startYaw = 0; G.startS = 6; return k.done();
  } },
  // ---------- WORLD 3: MOONWICK WORKS ----------
  w1: { name: 'Gaslight Rooftops', kind: 'High road', world: 2, th: 'works', par: 95, tip: 'Hold jump at the top of a flip and Frizz’s frill becomes a parachute.', build() {
    const { b, k, g, x } = rig('works', 71); b.p.set(0, 0, 4);
    g(20, { w: 7 }, f => { k.sparks(f, 8, 0, 5); k.foe(f, 'lampbot', 15, 0, { du: 2.3 }); }); x(11, { rise: -1 }, f => { k.sparks(f, 1, 0, 7, 1.5, 1.6, 1.4); }); g(14, { w: 6 }, f => { k.jar(f, 5, -2); k.jar(f, 5, 2); k.haz(f, 'beam', 10, 0, { L: 5.6, h: .5, T: 2.6 }); });
    x(12, {}, f => { k.plat(f, 3, 0, { kind: 'gear', w: 3.6 }); k.plat(f, 8.6, 0, { kind: 'gear', w: 3.6 }); k.ring(f, 3, 0, 6, 1.1); k.ring(f, 8.6, 0, 6, 1.1); }); g(18, { w: 5, look: 'wood', nolamp: 1 }, f => { k.foe(f, 'lampbot', 6, 0, { du: 1.5 }); k.jar(f, 10, 0, 'wick'); k.haz(f, 'swing', 14, 0, { T: 2.8 }); }); x(6.5);
    g(12, { w: 7 }, f => { k.check(f, 3, 2.8); k.haz(f, 'vent', 7, -1.6, { T: 2.4 }); k.haz(f, 'vent', 7, 1.6, { T: 2.4, ph: .5 }); k.haz(f, 'vent', 10, 0, { T: 2.4, ph: .25 }); }); x(13, { rise: 1 }, f => { k.plat(f, 2.6, 0, { kind: 'move', mv: [7.2, 0], T: 7, w: 3.6, d: 3.4 }); k.foe(f, 'mothling', 6.5, 0, { h: 2.4, r: 1.6 }); });
    g(16, { w: 6 }, f => { k.foe(f, 'buzztop', 5, 0, { du: 2.2 }); k.row(f, 10, [-1.5, -.5, .5, 1.5]); k.jar(f, 10, 0, 'life', .98); }); x(12, { rise: -2.5 }, f => k.sparks(f, 1.5, 0, 7, 1.5, 2.6)); g(10, { w: 6 }, f => k.haz(f, 'beam', 5, 0, { L: 5.6, h: .5, T: 1.8, duty: .45 }));
    x(14, {}, f => { k.plat(f, 2.8, -1.2, { kind: 'crumble', w: 2.6, hold: .45 }); k.plat(f, 6.8, 1.2, { kind: 'crumble', w: 2.6, hold: .45 }); k.plat(f, 10.8, -1, { kind: 'crumble', w: 2.6, hold: .45 }); }); g(18, { w: 7 }, f => { k.check(f, 3, -2.8); k.foe(f, 'lampbot', 8, -1, { du: 1.8 }); k.foe(f, 'lampbot', 12, 1, { du: 1.8 }); k.jar(f, 15, -2.4); k.jar(f, 15, 2.4, 'mystery'); });
    x(11.5, {}, f => { k.plat(f, 5.7, 0, { kind: 'gear', w: 3.4, mv: [0, 5, 0], T: 4 }); }); g(18, { w: 5, conv: -3.4, look: 'metal' }, f => { k.haz(f, 'press', 6, 0, { w: 4.8, T: 2.8 }); k.haz(f, 'press', 12, 0, { w: 4.8, T: 2.8, ph: .5 }); k.jar(f, 9, -1.8); k.jar(f, 9, 1.8); }); x(12, { rise: -1 }, f => k.sparks(f, 1.5, 0, 7, 1.5, 2)); g(20, { w: 9 }, f => { k.row(f, 5, [-3, 3]); k.end(f, 12); }); return k.done();
  } },
  w2: { name: 'Overtime', kind: 'Side-scroller', world: 2, th: 'factory', par: 100, tip: 'Conveyors carry you, for better or worse. Watch which way they roll.', build() {
    const { b, k, g, x } = rig('factory', 83); b.p.set(0, 0, 3); const M = { w: 4, look: 'metal' };
    g(12, { w: 7, bank: 1 }, f => { k.sparks(f, 4, 0, 5); }); b.turn('E'); b.cam = 'side';
    g(20, { ...M, conv: 3 }, f => { k.haz(f, 'press', 8, 0, { w: 3, T: 2.6 }); k.haz(f, 'press', 14, 0, { w: 3, T: 2.6, ph: .5 }); k.jar(f, 11); k.sparks(f, 2, 0, 3); }); x(7, {}, f => k.sparks(f, 1, 0, 5, 1.2, 1.2, 1.2)); g(12, M, f => { k.foe(f, 'lampbot', 6, 0, { ds: 3.5 }); k.stack(f, 10, 0, ['spark', 'spark', 'spark']); });
    x(14, { rise: 3 }, f => { k.plat(f, 2.6, 0, { kind: 'gear', w: 3.2, h: .4 }); k.plat(f, 7, 0, { kind: 'gear', w: 3.2, mv: [0, 0, 3.2], T: 4.2 }); k.plat(f, 11.2, 0, { kind: 'gear', w: 3.2, h: 2 }); k.jar(f, 11.2, 0, 'wick', 1.6); });
    g(20, { ...M, conv: -4 }, f => { k.check(f, 1.6, -1.4); k.haz(f, 'vent', 6, 0, { T: 2.4 }); k.haz(f, 'vent', 11, 0, { T: 2.4, ph: .4 }); k.haz(f, 'vent', 16, 0, { T: 2.4, ph: .8 }); k.jar(f, 8.5); k.jar(f, 13.5); }); x(12, { rise: -2 }, f => { k.sparks(f, 1.5, 0, 7, 1.5, 2); k.foe(f, 'mothling', 7, 0, { h: -.4, r: .4 }); });
    g(16, M, f => { k.haz(f, 'beam', 5, 0, { L: 3.6, h: .5, T: 2 }); k.haz(f, 'beam', 9, 0, { L: 3.6, h: .5, T: 2, ph: .5 }); k.foe(f, 'buzztop', 13, 0, { ds: 2 }); }); x(13, {}, f => { for (let i = 0; i < 3; i++) k.plat(f, 2.6 + i * 3.9, 0, { kind: 'crumble', w: 2.6, d: 2, h: i % 2 ? .8 : 0, hold: .45 }); });
    g(18, M, f => { k.check(f, 2.5, -1.4); b.block(f, 7, 0, 2.4, 3.2, 0, 1.6); k.jar(f, 7, 0, 'spark', 1.6); b.block(f, 10.6, 0, 2.4, 3.2, 0, 3); k.jar(f, 10.6, 0, 'life', 3); }); x(9, { rise: 2 }, f => k.plat(f, 4.5, 0, { w: 3, d: 2.4, h: 1.2, kind: 'move', mv: [0, 0, 2], T: 3.4 }));
    g(26, { ...M, conv: 4.5 }, f => { k.haz(f, 'press', 7, 0, { w: 3, T: 2.4 }); k.haz(f, 'press', 12, 0, { w: 3, T: 2.4, ph: .35 }); k.haz(f, 'press', 17, 0, { w: 3, T: 2.4, ph: .7 }); k.jar(f, 9.5); k.jar(f, 14.5); k.jar(f, 21, 0, 'boom'); k.jar(f, 22); }); x(12.5, { rise: -1 }, f => { k.sparks(f, 1.5, 0, 7, 1.5, 2.2); k.foe(f, 'mothling', 6, 0, { h: 3, r: 2 }); }); g(12, M, f => { k.foe(f, 'lampbot', 4, 0, { ds: 2 }); k.foe(f, 'prickle', 9, 0, { ds: 2 }); });
    b.turn('N'); b.cam = 'into'; g(20, { w: 8 }, f => { k.row(f, 4, [-2.4, 2.4], 'mystery'); k.end(f, 11); }); return k.done();
  } },
  w3: { name: 'Air Mail', kind: 'Flight', fly: 1, world: 2, th: 'sky', par: 45, tip: 'Fly through rings for a boost. Twirl or jump to fire letters.', build() {
    const { b, k } = rig('sky', 97); b.cam = 'fly'; b.p.set(0, 0, 0); const LEN = 760; b.gap(LEN, { bare: 1 }, f => {
      const A = (t, s, u, h, o) => G.addEnt(new Air(t, f.at(s, u, h), o)), R = (s, u, h) => G.addEnt(new Ring(f.at(s, u, h)));
      [[40, 0, 1], [70, -4, 2], [100, 3, 0], [150, 0, 3], [185, 5, 1], [262, -4, -1], [300, 0, 2], [340, 4, 3], [420, 0, 0], [455, -5, 2], [490, 0, 4], [575, 4, 0], [610, 0, 2], [655, -4, 1], [700, 0, 1]].forEach(r => { R(...r); k.ring(f, r[0], r[1], 6, 1.1, r[2] - .75); });
      [[60, 3, 1], [85, 1, 3], [125, -3, 1], [135, 3, 2], [210, 0, 1], [222, -4, 3], [232, 4, 0], [320, -4, 2], [365, 0, 2], [372, -5, 0], [379, 5, 4], [440, 4, 1], [470, 0, 3], [520, -3, 1], [528, 3, 2], [590, -4, 3], [600, 5, 1], [640, 2, 2], [680, 0, 3]].forEach(m => A('moth', ...m));
      [[115, 5, 3], [222, 0, 5], [372, 0, 5], [524, 0, 4], [625, -5, 3]].forEach(m => A('balloon', ...m)); [[165, -4, 0, 3], [172, 4, 4, 2.6], [205, 6, 3, 3], [275, 3, 3, 3], [285, -6, 3, 3.4], [355, -3, -2, 3], [405, 6, 0, 3.4], [410, -6, 3, 3.4], [505, 5, 4, 3], [560, -5, 0, 3.4], [566, 0, 5, 3], [665, 5, 3, 3]].forEach(m => A('rock', m[0], m[1], m[2], { s: m[3] }));
      A('gate', 245, 0, 1.2, { sp: .5 }); A('gate', 395, 0, 1.2, { sp: -.65 }); A('gate', 545, 0, 1.2, { sp: .75 });
      for (let s = 0; s < LEN + 60; s += 9) for (const sd of [-1, 1]) { const kd = b.R() < .6 ? 'house' : 'houseB', p = f.at(s + b.R() * 6, sd * b.r(46, 17)), y = b.r(-12, -24), sc = b.r(1.7, 1); b.inst(kd, p.x, y, p.z, sc, 0); b.inst(kd === 'house' ? 'windows' : 'windowsB', p.x, y, p.z, sc, 0); }
      G.addEnt(new Shard(f.at(LEN - 14, 0, 0), { free: 1 })); }); G.level.flyBox = { x: 8, y0: -3.4, y1: 6 }; G.ride = 'plane'; b.killY = -99; G.rings = 15; k.b.finish(); G.addEnt(new Sparks(k.sp)); return 0;
  } },
  b1: { name: 'King Gulpington', kind: 'Boss', world: 0, boss: 1, th: 'dusk', tip: 'He can jump. He cannot land. Wait until he sees stars.', help: 'Stay clear while he hops. When he sees stars, twirl into him.' },
  b2: { name: 'Donna Tuskana', kind: 'Boss', world: 1, boss: 2, th: 'storm', tip: 'Every critic knows: return what you are served.', help: 'When a glowing plate reaches you, twirl to send it back.' },
  b3: { name: 'Baron Mothsworth III', kind: 'Final boss', world: 2, boss: 3, th: 'factory', tip: 'Moths cannot resist a bright light. Neither can he.', help: 'Wait for a lamp to charge, twirl into it, then hit him when he flies to it.' },
};
export const ORDER = [['j1', 'j2', 'j3', 'b1'], ['s1', 's2', 's3', 'b2'], ['w1', 'w2', 'w3', 'b3']];
export const WORLDS = ['Wobble Jungle', 'Snowglobe Peaks', 'Moonwick Works'];
export { LV };
