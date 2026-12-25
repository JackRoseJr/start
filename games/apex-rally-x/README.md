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

Not merged yet: Street Illegal Rally's police chases, Wild & Wonderful!'s county quilt and postcards, the garage and parts shop of TurfWarRally and OffCourseRally, the real buildings, creeks and side roads that Rally!! and Wild & Wonderful! carry, and Rally!!'s five invented world stages.

## Layout

- `index.html`, `apex.css`, `src/`: the game. `src/main.js` is the loop and menus, `src/world.js` builds a stage.
- `src/packs.js`: the merged rallies. `src/relief.js`: real hills. `src/kitcars.js`, `src/morecars.js`: the merged garages.
- `kit/`: the shared garage's builders and baked shapes, copied from TurfWarRally and Street Illegal Rally.
- `data/<map>/index.json` lists groups of stages; each group is one file of roads. `k_*` folders are a country's fixed stages.
- `tools/merge_stages.py` rebuilds every merged pack from the other games' folders. `tools/manifest.py` rebuilds `offline.json`.

## Credits

Real roads are derived from OpenStreetMap data, © OpenStreetMap contributors, Open Database License. Real hills come from
Terrain Tiles on AWS (USGS 3DEP, SRTM and others; see https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
3D graphics by three.js (MIT). Some vehicles by Kenney, KayKit, Quaternius, Cesium and others: `models/CREDITS.txt`.
Film looks from Lemo-Opuscar by Lemomo: `lemo-opuscar/`.
