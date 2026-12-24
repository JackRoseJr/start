# LockDown 4K

The realistic edition of [LockDown](../lockdown/), a survival drama about neighbours sharing one landing through a siege winter. Produced by Jack Orville Rose Jr.

`index.html` is the game, with its typefaces inside. The pictures are in `gfx/`. It loads nothing from other servers. Serve the folder over HTTP: opened straight from a disk, a browser may refuse to load the people.

- `src/` is the source, in numbered parts that are joined in order. `./build.sh` joins them, checks the script with Node.js and writes `index.html`.
- `gfx/` holds the finished pictures: sprite sheets, walls, skies and `p/`, the people. `src/15_exZg_index.js` says where each sprite sits.
- `tools/` holds the scripts that made them. `tools/blender/` models the rooms, objects and items, `tools/people/` builds the figures from MakeHuman data, `tools/pack.py` packs the sheets, and `tools/shot.py` takes test pictures of any scene at 3840 x 2160. They keep the paths of the machine they were written on, so change those first.
- `LockDown-Players-Guide.pdf` opens from the title menu. It was written for version 2.3; `CHANGELOG.md` has what came after.
- Add `?debug` to the address to unlock everything and show the frame counter.
- Saves live in the browser under `lockdown-4k-v1`. The first visit copies the original's save from `ashen-windows-v1`, which is left as it was.
- `LICENSES.txt` lists the CC0 photographs, furniture and body data used. `fonts/` holds the licenses for Sofia Sans and Vollkorn.
