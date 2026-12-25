# Clay Studio 🟠🎬

Make claymation movies on a phone. Build clay friends, pick a world, snap
frames, add sounds, and save a video. Made for kids: big buttons, pictures,
one word each.

## Put it on your phone in 5 steps

1. **Upload.** On GitHub make a new repository (Public). Click **uploading an existing file**.
   Unzip `clay-studio.zip`, open the folder, select everything inside it
   (Ctrl+A — make sure the `.github` folder is included), drag it onto the page and click **Commit changes**.
2. **Turn on Pages.** In the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. **Wait for the green check.** Open the **Actions** tab. If the first run failed (Pages was not on yet),
   click **Build clay and publish → Run workflow**. In about 5–10 minutes it shows a green check ✅.
4. **Open the link on the phone.** The link is `https://YOUR-NAME.github.io/YOUR-REPO/`
   (it is also shown in **Settings → Pages**).
5. **Add to home screen.** iPhone: Share button → **Add to Home Screen**. Android: ⋮ menu → **Add to Home screen** / **Install app**.
   After that it works with no internet.

## Fun things to try

* **Longer demos**: every demo (100 in 3D, 1000 + 10 stories in 2D) now plays five acts — about 15–20 seconds —
  and ends with a card: Watch again, Next demo, Surprise me, Pick a demo, Change this one, Back to my movie.
  Pick which demo plays behind the start page with **Start-up demo**.
* **See the whole picture**: ⌄ Less (or C) folds the tool bars away; 🙈 Hide (or H) hides every menu and leaves
  a small 👁️ button to bring them back.

* **✏️ 2D tab**: a whole second studio for flat cartoons. Pick from **1000** things — 300 stick-figure people,
  150 animals, 100 vehicles, 200 props, 150 sprites (monsters, robots, effects, shapes) and 100 backgrounds.
  🎨 Change opens every setting (colours, sizes, faces, hats, hair, clothes, held things, species, vehicle type…);
  🦴 Pose shows blue squares on every joint to drag; also Move, Turn, Size, Flip, Front/Back, Copy, words,
  sound, Magic in-between and onion skin. **Every one of the 1000 has its own demo**, plus 10 stories with
  several characters (🎞️ Demos). Saves as MP4, AVI, FLV, WebM or a picture, wide or tall.

* **Start page and ⏸️ Menu**: keep going, new movie, play or pick a demo, open a file, learn how, and settings
  (loudness, bigger buttons, strong colours, calm mode, left-handed, arrow pad, key hints). Esc or P opens the menu.
  See `UI_CHANGES.md` for the full list of 100 interface improvements.

* **🎞️ Demos** (Animate or Share): 100 ready-made movies to watch and change.
* **🧱 Bricks** (in every ➕ Add list): 500 toy-brick models — figures, animals, vehicles,
  buildings and robots. Every piece moves: 💪 Bend turns a piece, 🧲 Pull slides it, ↕️ Size resizes,
  and each snapped frame remembers all of it.
* **💬 Talk**: speech, thought and shout bubbles, captions and floating words. Tap a friend first to
  make them talk. Each frame keeps its own words, and they show up in saved videos.
* **Keyboard**: arrow keys move what you picked (Shift + ↑/↓ or Page Up/Down lifts it, Q / E turns it),
  **R** snaps a frame, Space plays, Ctrl+Z undoes. On a tablet or phone use the on-screen arrow pad.
* **🎬 Video** (Share): MP4, AVI, FLV or WebM. AVI (MJPEG) and FLV (Screen Video) are made inside the
  app and work in every browser; MP4 uses the browser's own recorder (Chrome, Edge, Safari).

## Try it on a computer

* Windows: double-click `start.bat`. Mac/Linux: run `./start.sh`.
* It downloads Three.js once into `vendor/` and opens `http://localhost:8080`.
* Without the Blender step the app uses its built-in clay stand-ins, so everything works straight away.

## What's inside

| Part | Where |
|---|---|
| The app (Three.js, plain JS modules, no build step, no backend) | `index.html`, `js/`, `css/` |
| 89 stock models as recipes (people, animals, monsters, vehicles, food, trees, houses, things) | `models/recipes.json` (made by `tools/make_recipes.py`) |
| 50 maps as recipes | `maps/*.json` (made by `tools/make_maps.py`) |
| Blender pipeline (headless) | `tools/build_assets.py`, `tools/build_maps.py` → `assets/` + `assets/manifest.json` |
| Export your own Blender model | `tools/export_for_clay_studio.py` (instructions at the top of the file) |
| Build + publish | `.github/workflows/build.yml` |
| Offline app | `manifest.webmanifest`, `sw.js` |
| One-file version (needs internet once, for Three.js) | `dist/clay-studio.html` (made by `tools/make_single_html.py`) |

The app and the Blender scripts read the **same recipes**, so part names, joints and
hierarchy always match. When `assets/manifest.json` lists a GLB, the app uses it
instead of the stand-in automatically.

### Running the Blender scripts yourself

```
blender --background --python-exit-code 1 --python tools/build_assets.py
blender --background --python-exit-code 1 --python tools/build_maps.py
```
Add `-- --only dog,cat` to build just a few. Every model stays under 6000 triangles
(map props under 1500). If anything fails the script prints `FAIL <name>` with the reason
and exits with an error, which turns the GitHub run red.

## If something goes wrong

* **No run appears in Actions:** the `.github` folder did not upload. Upload it again
  (it must be at the top of the repository, not inside another folder).
* **Red cross in Actions:** open the run; the red step says which model or map failed.
  The full Blender logs are attached to the run as **blender-build-logs**.
* **The phone shows an old version:** close the app fully and open it again.
