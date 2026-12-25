# Apex Rally X

Seven rally games merged into one. Produced by Jack Orville Rose Jr.

| From | What came across |
| --- | --- |
| Apex Rally | The engine: physics, world builder, championship, rivals, ghosts, replays, cameras, sound. 10 generated rallies, 8,794 real roads, 135 vehicles |
| Rally!! | 740 real roads with their own heights and baked hills (five new maps: Maine, Mississippi, Montana, Nebraska, Puerto Rico), 12 vehicles |
| Splitline Rally | 983 real West Virginia roads and 21 interstate runs (19 more were the same road Apex already had) |
| Wild & Wonderful! | 176 real West Virginia roads and 20 interstate runs, with their seasons and weather |
| TurfWarRally | 190 fixed stages in 22 countries |
| OffCourseRally | 190 fixed stages in 17 countries |
| Street Illegal Rally | 145 fixed stages in 31 places, with their names, times of day and weather |
| The garage those four share | 400 vehicles. 40 are the same cars Apex has and keep Apex's bodies; the other 358 are built by the kit's own builders |

New in X: real hills under every real road (`src/relief.js`), 26 more countries with their own look (`src/packs.js`), eight more kinds of tree, a road of the day, and search boxes for rallies and vehicles.

Added in 1.1:

- **Real map detail** (`src/mapdetail.js`): the real buildings, creeks, rivers, railways, power lines, side roads and marked bridges that Rally!! and Wild & Wonderful! carry, and Wild & Wonderful!'s own hills.
- **Each merged stage's own scenery** (`src/kitscene.js`, `kit/rich.js`): the kit's trees, rocks, plants, houses, people and set pieces, five fantasy realms, and northern lights. Settings can switch back to Apex's scenery.
- **Names**: all 525 kit stages carry the names and words they had in their own games, with their times of day.
- **Police** (`src/law.js`): speed trap, chases, roadblocks, spike strips, helicopter, charge sheet, one warrant a place, wanted posters.
- **Garage** (`src/club.js`): credits, nine tuning parts, set-up, paint, thirteen accessories, twelve teams with a perk each. Rivals and par always go by the vehicle as it was built.
- **Weapons** (`src/weapons.js`): the six kit weapons, on tanks or bolted to anything, with target boards. Off while the police are out.
- **County quilt and postcards**: a patch for each West Virginia county you finish a road in.
- **Cameras** (`kit/views.js`, `src/kitcams.js`): 307 more views, 632 in all.
- **Preview pictures** (`stages/`) for 721 merged stages, and Rally!!'s five invented stages.

Left in their own games: the music (Street Illegal Rally's surf band, Wild & Wonderful!'s string band), landmarks and most animals of the kit games (Apex's own roadside life stands in), and knocking scenery down with a weapon.

## Layout

- `index.html`, `apex.css`, `src/`: the game. `src/main.js` is the loop and menus, `src/world.js` builds a stage.
- `src/packs.js`: the merged rallies. `src/relief.js`: real hills. `src/kitcars.js`, `src/morecars.js`: the merged garages.
- `kit/`: the shared garage's builders and baked shapes, copied from TurfWarRally and Street Illegal Rally.
- `data/<map>/index.json` lists groups of stages; each group is one file of roads. `k_*` folders are a country's fixed stages.
- `data/scenes.json` is what each merged stage's scenery is made of; `data/wvquilt.json` the county outlines; `stages/` the preview pictures.
- `tools/merge_stages.py` rebuilds every merged pack from the other games' folders, from what `tools/kit_routes.mjs`, `tools/kit_meta.py` and `tools/invented.mjs` read out of them. `tools/manifest.py` rebuilds `offline.json`.

## Credits

County outlines: US Census Bureau (public domain), via us-atlas. Real roads are derived from OpenStreetMap data, © OpenStreetMap contributors, Open Database License. Real hills come from
Terrain Tiles on AWS (USGS 3DEP, SRTM and others; see https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
3D graphics by three.js (MIT). Some vehicles by Kenney, KayKit, Quaternius, Cesium and others: `models/CREDITS.txt`.
Film looks from Lemo-Opuscar by Lemomo: `lemo-opuscar/`.
