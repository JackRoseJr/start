# Clay Studio

A 3D claymation studio that runs in a phone browser. Pick clay models or shape
your own, choose one of 50 editable places, snap stop-motion pictures, and save
the movie. Blender builds the stock models, and models travel both ways between
the app and Blender as GLB files.

## Put it online in 5 steps

1. **Upload.** Make a new GitHub repository and upload everything in this zip
   (keep the folders as they are, including the hidden `.github` folder).
2. **Turn on Pages.** In the repository go to Settings > Pages and set
   **Source** to **GitHub Actions**.
3. **Wait for the green check.** Open the Actions tab. The first run takes a
   few minutes because it installs Blender and builds the models.
4. **Open the link on a phone.** The link is shown in Settings > Pages
   (it looks like `https://your-name.github.io/your-repo/`).
5. **Add to home screen.** In the browser menu choose "Add to Home screen" or
   "Install app". After that it opens like an app and works with no internet.

If the run ends with a red X on **Blender check**, the app is still published
and working. It is using its built-in stand-in models because a Blender script
had an error. The error text is in the `build` job of that run.

## Test on a computer first

Double-click `start.bat` (Windows) or run `./start.sh` (Mac, Linux), then open
`http://localhost:8080`. This needs Python installed. Opening `index.html`
directly from the folder does not work, because browsers block app files that
are not served from a web address.

## How the Blender part works

| File | What it does |
| --- | --- |
| `tools/gen_data.mjs` | Writes `data/models.json` (65 models), `data/maps.json` (50 maps) and `data/kit.json` (the Build kit: 84 designs the app makes in 10 colors each; app only, not built by Blender). Run `node tools/gen_data.mjs` after editing it. |
| `tools/build_assets.py` | Headless Blender builds every model in `data/models.json` as `assets/models/*.glb`. |
| `tools/build_maps.py` | Headless Blender builds each map as a full scene in `assets/maps/*.glb`, for opening in desktop Blender. |
| `tools/export_for_clay_studio.py` | Run inside desktop Blender to export your own model for the app. |
| `.github/workflows/build.yml` | Runs both build scripts on every push, then publishes to GitHub Pages. |

To run the Blender scripts on your own computer:

```
blender --background --python tools/build_assets.py
blender --background --python tools/build_maps.py
```

The app reads `assets/manifest.json`. Any model listed there replaces the
built-in stand-in with the same name. With an empty manifest the app uses the
stand-ins, so it always works.

**Blender to the app:** run `tools/export_for_clay_studio.py` in Blender, then in
the app tap Share > Bring in and pick the `.glb` file.

**The app to Blender:** tap Share > Model (the model you tapped) or Share > Scene
(everything, with the movie as a stepped animation). In Blender choose
File > Import > glTF 2.0.

## Two ways to open it

- `index.html` is the phone and tablet version.
- `pc.html` is the PC version: menu bar, tool panel on the right, mouse and
  keyboard shortcuts (Help > Keyboard shortcuts lists them all).

Both use the same movies and settings. `CHANGELOG.md` lists the 100
improvements in version 2.

## What is in the app

- **Version 4:** iPhone-style menus (bottom sheets with a grabber, large titles,
  action sheets), demos twice as long (3D demos run 2:03), a video size choice,
  and more 2D tools. Share > What's new lists all 42 changes.
- **2D Studio** (Start page > 2D Studio): a flat stick-figure animation mode
  with 1000 items: 400 stick people, 150 animals, 100 vehicles, 200 props, 50
  sprites and 100 backgrounds. Drag the blue squares to pose arms, legs, heads
  and tails; Adjust changes size, line, proportions, face, hat, outfit and
  color. It has its own pictures, Magic in-betweens, word bubbles, 20 scene
  demos, a demo for every item, and MP4, AVI and FLV export at 960 x 540. The
  code is in `js/two.js`.
- **Version 3:** iPad-style interface with square corners, a splash and start
  page, a pause menu, an arrow pad on the scene, several chat bubbles per
  picture, 500 toy-brick models, 100 demo movies, and video export to MP4, AVI
  and FLV. `CHANGELOG.md` lists all 100 interface improvements.
- **Demos:** 100 ready-made movies (45 little stories with word bubbles and 55
  nature scenes), each just over a minute long. Open one from Animate > More >
  Demos, press Play, then change anything. The recipes are in `js/demos.js`.
- **Build:** a scene builder with 500 props, 100 terrains, 100 skies, 100 walls,
  100 floors, 100 ceilings and 100 roofs. Pieces snap to a grid. Tap a thing and
  move it with the arrow keys (Shift for big steps, Page Up and Page Down to
  lift, T to turn, Delete to remove) or with the on-screen arrows.
- **Characters:** besides the 65 stock models there are 500 spooky gothic
  characters and 500 felt-style puppets (tap the plus button, then Spooky or
  Puppets). Each is built from its own number, with jointed arms, legs, necks,
  fingers, eyes and (for puppets) a hinged jaw.
- **Adjust:** tap a model or pick any part from the list, then use sliders to
  move, spin, nod, lean and resize it.
- **Make:** 65 stock models, six clay pieces to build with, finger sculpting
  (Poke, Pull, Smooth, Pinch, Flat, with Mirror), paint, stick-on faces, and a
  Clay Box for your own models.
- **Set:** 50 places. Change the sky, sun, weather, ground color and ground
  shape, and move, resize, copy or delete anything. Keep your own maps.
- **Animate:** pose, tap the red button, repeat. Ghost of the last picture,
  hold and drag to reorder pictures, Magic in-betweens, three speeds, sounds,
  music, voice, and word bubbles on any picture. Press R to take a picture
  (T turns the selected thing).
- **Share:** watch, save a video or a picture, save GLB files for Blender,
  bring in GLB files, save and open movie files.

Everything is saved on the device after every change. Undo goes back 60 steps.

## Technical notes

- No build step and no outside libraries. The renderer is a small WebGL2 engine
  in `js/gl.js`, so the app is fully self-contained and works offline.
- Triangle budget: 25,000 per stock model (the largest is far below that).
- Video export: MP4 uses the browser's own recorder (H.264 with sound where the
  browser has it, otherwise WebM). AVI is Motion JPEG and FLV is Screen Video;
  both are written by the app itself, have no sound, and were checked with
  ffprobe.
