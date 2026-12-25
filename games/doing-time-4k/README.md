# DoingTime 4K

Produced by Jack Orville Rose Jr

DoingTime with a new picture. The rules, story, people, music and sounds are the same as in
`games/doing-time/`, which is unchanged. Everything you see is new.

- Every map is modelled again: the five-storey cell block dressed five ways, the gym, segregation,
  the infirmary, the visiting room and the yard with its towers, fences, grass and town.
- The light in each map was traced ahead of time and stored in small 3D grids, so lamps, daylight and
  night lights can be mixed as the clock turns, and people are lit by the room they stand in.
- Floors reflect the room, torches and searchlights throw shadows, and the air has haze in it.
- The picture goes up to 3840 x 2160. Automatic picks what the computer can hold.

## Files

| Path | What it is |
| --- | --- |
| `index.html`, `game.js` | The game. Made from `src/` by `node tools/build.mjs` |
| `src/05_carry.js` | Copies saves from DoingTime the first time |
| `src/10_game.js`, `src/50_story.js`, `src/29_pod.js` | The game itself, from DoingTime 4.0 |
| `src/20_light.js` | Light grids, the film response, file loading |
| `src/22_folk.js` | The people |
| `src/24_kit.js` | Shapes, surfaces, glass, wire and lettering |
| `src/26_maps.js`, `src/27_yard.js` | The maps |
| `src/28_draw.js`, `src/30_first.js`, `src/31_views.js` | The renderer and the cameras |
| `gfx/` | Light, surfaces, people, motion, trees and skies |
| `tools/` | How the files in `gfx/` were made |

To trace the light again: open the game with `tools/export.js` to write out the triangles of a map,
compile `tools/bake.c`, and run `tools/pack.py`.

Licenses are in `LICENSES.txt`.
