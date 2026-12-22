# Living Rough
A 3D survival and life simulator about being homeless in a modern city. Produced by Jack Orville Rose Jr.

Open `index.html` from any web server (it uses ES modules, so not straight from disk). No build step. Everything is Three.js plus the files here: every model, texture and sound effect is made in code when the game loads. The music is in `music/`.

| | Keyboard and mouse | Controller |
|---|---|---|
| Walk, look | W A S D, mouse | Left stick, right stick |
| Use | E | A |
| Walk to your goal | F | D-pad right |
| What can I do here | G | X |
| Make something | R | X, then choose |
| Bag, journal, map | Tab, J, M | Y, LB, RB |
| Phone (pause) | Esc | Menu |
| Photo mode | O | Phone, then Photo |

New in 1.0: `js/gfx.js` (light map, weather, sky, post-processing), `js/facade.js` (building fronts), `js/surfaces.js`, `js/shapes.js`, `js/props.js`, `js/figures.js`, `js/cull.js` (what gets drawn), `js/dog3d.js`, `js/extra.js` (dog, skills, making, moments, victories), `js/auto.js`, `js/padctl.js`, `js/touch.js`, `js/photo.js`, `js/library.js`.

Tests: `node tests/selftest.mjs`, `node tests/maps.mjs`, `node tests/extra.mjs`.
