# Twirl engine

A small 3D mascot-platformer engine that runs in the browser on three.js. No build step: plain ES modules.
It holds everything that is the same from game to game. A game supplies its characters, scenery, levels, music and words.

Two games use it: **Frizz and the Nine Sunshards** (the demo) and **Patch and the Broken Moon** (Halloween).

## What the engine gives you

- Hero movement: run, variable jump, double jump, glide, twirl, slide, long jump, belly flop, ice, conveyors, checkpoints, lives, shields
- Level types: into the screen, side-on, chase towards the camera, auto-running mount, flight, boss arena, free-roaming hub
- Things to place: breakables (9 kinds), pickups, moving / crumbling / sinking / turning platforms, big wheels to ride, rising air, 7 enemy behaviours, 8 traps, a giant chaser, flight rings and targets
- Three boss brains: `HopBoss`, `ServeBoss`, `LureBoss`
- Cutscenes, live-synthesised music and effects, controller / keyboard / touch input, saves, time trials
- Start-up safety: missing files are fetched again, blank pictures drop to simpler graphics, and anything else shows a plain message (the small script at the end of `index.html` plus `fail()` in `main.js`)
- Rendering: triplanar surfaces, wind, water or cloud sea, procedural sky, bloom, light shafts, up to 4K

## Files

| File | Job |
|---|---|
| `game.js` | The registry a game fills in with `defineGame({...})` |
| `main.js` | Loop, camera, rules, menus. `start()` boots the game |
| `kit.js` | Level-building kit used by level scripts |
| `world.js` | Collision, terrain, path, `Builder`, shape helpers |
| `deco.js` | Grows scenery along a path: `nature`, `skyline` |
| `entities.js` | Breakables, enemies, traps, platforms, prizes |
| `player.js`, `hero.js` | Movement, and the hero's skeleton and animations |
| `bosses.js`, `hub.js`, `cut.js` | Boss brains, level doorways, cutscenes |
| `sdf.js`, `rig.js` | Organic modeller, eyes, feet, small helpers |
| `gfx.js`, `audio.js`, `pad.js`, `core.js` | Renderer, sound, controllers, input and saves |
| `menus.js`, `menus.css` | Settings, extras, save slots, photo mode, counters, and their plain styles |
| `improvements.js` | The 200 quality-of-life improvements, as listed in the game under Extras |

## Making a new game

Copy `games/frizz/` or `games/patch/` to a new folder in `games/`, add it to `games.json`, and change these parts of `defineGame`:

| Field | What it is |
|---|---|
| `save` | Storage name. Must be different for every game |
| `hero`, `buddy`, `mount`, `flyer` | Functions returning models. `hero` is a `Hero` with your skin |
| `foes` | Enemy models. Flags choose behaviour: `still` lunges, `fly`, `slides`, `spiky` (no stomping), `saw` (no twirling), otherwise walks |
| `skins` | How breakables, traps, platforms, prizes and doorways look |
| `props`, `mats`, `themes` | Scenery, materials, and colour / light / ground per world |
| `levels`, `order`, `worlds` | Level scripts and how they are grouped |
| `buildBoss`, `buildHub`, `scenes` | Arenas, hub world, story |
| `songs`, `voices`, `names`, `text`, `icons` | Music, speech blips and every word on screen |
| `ui` | Optional. Your own drawings for the map, level card and results: `map(model)`, `card(id)`, `results({ t, st, par })`. With it the engine leaves out `menus.css`, so your `style.css` must style every menu. Patch does this in `patch/game/ui.js` |

## Writing a level

```js
const { b, k, g, x } = rig('acres', 131);          // theme, random seed
g(28, { w: 7 }, f => {                             // 28 m of ground, 7 m wide
  k.sparks(f, 9, 0, 6);                            // 6 pickups from 9 m in
  k.row(f, 20, [-2, 0, 2]);                        // three breakables
  k.foe(f, 'bonehead', 14, 0, { du: 2.2 });        // enemy pacing side to side
});
x(8.8, {}, f => k.plat(f, 4.4, 0, { w: 3, d: 3 })); // a gap with a platform
b.turn('E'); b.cam = 'side';                       // turn, and go side-on
```

Also: `k.wheel(f, s, u, { R, n, T, h })` a turning ring of platforms, `k.gust(f, s, u, { y, h, r })` rising air, `k.fly(f, length, rings)` a flight level (mark it `fly: 1`). `bank: 1` or `2` leaves out the hillside where a side-on camera has to stand. `k.carousel(f, s, u, { R, n, T })` turns platforms flat round a pole, `k.cannon(f, s, by, { hi, dh })` fires the hero across a big gap, and `G.level.grav = .5` halves gravity. These need `skins.wheel`, `gust`, `carousel` and `cannon`; see Patch.

A long game can have several hubs. Give a doorway in `levels` an `act` number, say which hub a level belongs to with `actOf(id)`, and build the right one in `buildHub(night, act)`. `scenes.finale` plays an ending part-way through; `scenes.act` plays the first time a hub is entered.
A world is a row in `order`: any number of levels, with its boss last.

`s` is metres along the piece, `u` is metres sideways, `h` is height.
Safe gaps from flat ground: 4.2 m with one jump, 7.5 m with a double jump, 12.5 m with a glide.
End with `k.end(f, s)` and `return k.done()`.
