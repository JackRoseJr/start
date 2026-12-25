# Elk River Bandit 4K

The realistic 3D edition of [Elk River Bandit](../elk-river-bandit/): the same rules, maps, levels, words and songs, with every place, animal and object made again in 3D. Produced by Jack Orville Rose Jr.

`index.html` is the game. It loads nothing from other servers. Serve the folder over HTTP: opened straight from a disk, a browser will not load the 3D parts.

| Path | What it is |
| --- | --- |
| `app.js` | The rules, menus and panels. It knows nothing about 3D |
| `gfx/` | The 3D picture. `engine.js` reads the rules every frame and draws them; `maps.js` says how each of the 130 places looks |
| `gfx/data/` | Animals, people, plants, scanned rocks and photographed surfaces |
| `launch.js` | Settings, statistics, backups and offline play |
| `img/` | Portraits, menu pictures and the map gallery, all shot in the game |
| `tools/` | The scripts that made the models and pictures |
| `vendor/` | three.js |

Add `?gfx=low`, `medium`, `high` or `ultra` to the address to fix the picture quality for one visit.
