# Tumblewick, Rainhare and Hourmouse

Three original 3D side-scrolling platform games in one app. Produced by Jack Orville Rose Jr.

The first screen asks which game to play. Each game has its own story, map, music, enemies, bosses and save.

- **Tumblewick**: Pim, a pangolin courier, rolls, climbs, swims, glides and tongue-swings through six islands to relight the beacons put out by Madame Hush. 24 stages.
- **Rainhare**: Tansy, a hare with a watering can, double jumps, slides, dives and rides ropes through six worlds to get the rain back from Baron Siphon, who has bottled it. 24 stages.
- **Hourmouse**: Wink, a dormouse with a pocket watch, dashes, climbs chains and stops time for three seconds at a stretch through six giant-sized worlds, to get the key back from the Cuckoo. 24 stages.

## Play
Open `index.html` in a current browser. It is one self-contained file and works offline.

## Put it on GitHub Pages
Upload everything here to a repository, then choose Settings > Pages > Deploy from a branch > main > / (root).

## Controls
| | Keyboard | Controller |
|---|---|---|
| Run, look, swim | Arrows or WASD | Stick or D-pad |
| Jump (Pim climbs walls, Tansy jumps again in the air, Wink leaps off chains) | Space, Z or K | A |
| Pim curls and rolls. Tansy slides, or dives in the air. Wink dashes | X, J or Shift | X or B |
| Pim's tongue swing. Tansy's rain, which grows dry buds into platforms. Wink stops the clock | C, L or E | Y or RB |
| Pause | Esc or P | Start |

If play is not smooth, lower the picture quality in Options.

Touch buttons appear on phones and tablets. Progress saves in the browser, separately for each game.

## Change it
Source is in `source/`. To rebuild: `cd source`, `npm install`, `node build.mjs`, which writes `source/dist/index.html`.

| File | What it holds |
|---|---|
| `src/levels.js`, `src/levels2.js`, `src/levels3.js` | Stages for Tumblewick, Rainhare and Hourmouse |
| `src/art.js`, `src/art2.js`, `src/art3.js` | Characters, enemies and bosses |
| `src/scene.js`, `src/scene3.js`, `src/real.js`, `src/surf.js` | Worlds, houses, clouds, lighting and surfaces |
| `src/core.js` | Movement, enemies and boss behaviour |
| `src/audio.js` | Music and sound effects |

Checks: `node test/solve.mjs` (every stage can be finished and every collectible reached), `node test/fair.mjs` (checkpoints are safe), `node test/boss.mjs` and `node test/boss2.mjs` (bosses can be beaten), `node test/foes.mjs` (enemies), `node test/still.mjs` (stopping the clock).

Uses three.js (MIT) and the Grandstander font (SIL OFL).
