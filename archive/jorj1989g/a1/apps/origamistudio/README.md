# Origami Studio

A 3D paper stop-motion studio for a phone browser. Fold paper, make friends, pick one of 50 worlds, snap pictures, share a movie. No accounts, no server.

Also inside: a start page and pause menu, 100 demo movies, 500 toy-brick models whose pieces can each be moved, speech bubbles and captions, arrow-button and keyboard moving (**R** snaps), and movie export to MP4, AVI and FLV. `docs/UI-IMPROVEMENTS.md` lists the menu improvements.

**2D studio** (start page → *2D studio*): 1,000 items (300 stick people, 200 animals, 150 vehicles, 150 props, 100 effects, 100 backgrounds). *Style* changes an item's shape choices, colours and line width; *Parts* turns, resizes, recolours or hides one piece. Drag limbs to pose, drag the body to move, pinch to size and turn, **R** snaps. It exports the same movie formats as 3D.

**Demos:** 100 3D movies of 120 pictures each, 60 2D stories, and one 2D demo for each of the 1,000 items (*2D Demos* → *Item demos*). When a demo ends you can choose the next one, and *At start* picks a demo to play when the app opens.

**See the whole movie:** *Hide* removes every menu (tap *Show*, or press **H**, to bring them back). *Fold* hides bars one at a time. Menus, pickers and the pause menu have their own *Hide* button, and section headings fold.

## Put it online (5 steps)

1. **Upload the zip's contents.** Unzip `origami-studio.zip` on a computer. Make a new GitHub repository, choose **Add file > Upload files**, and drag in what is *inside* the `origami-studio` folder (GitHub does not unzip for you). GitHub takes at most 100 files per upload and there are more than that, so do it in two goes: first everything except the `maps` folder, commit, then **Add file > Upload files** again and drag in `maps`. Make sure the hidden `.github` folder goes too.
2. **Turn on Pages.** In the repository: **Settings > Pages > Source: GitHub Actions**.
3. **Wait for the green check.** Open the **Actions** tab. If the first run failed because Pages was not on yet, press **Re-run all jobs**.
4. **Open the link on a phone.** The address is shown under Settings > Pages and on the finished run.
5. **Add to home screen.** Android Chrome: menu > *Add to Home screen* (or *Install app*). iPhone Safari: Share > *Add to Home Screen*. After the first load it works with no internet.

If `.github` did not upload (macOS hides it; press `Cmd+Shift+.` to show it), use **Add file > Create new file**, name it `.github/workflows/build.yml`, and paste that file's contents.

## Test on a computer

Run `start.sh` (Mac/Linux) or `start.bat` (Windows), then open http://localhost:8000. Needs Python 3. The app uses built-in stand-in models until the Blender build has run.

## Blender pipeline

    blender --background --factory-startup --python-exit-code 1 --python tools/build_assets.py
    blender --background --factory-startup --python-exit-code 1 --python tools/build_maps.py

- Output goes to `assets/`, listed in `assets/manifest.json`. The app uses whatever is listed.
- Triangle budgets: **1500** per model or scenery piece, **3200** per terrain. The build stops if one is over.
- Recipes: `data/models.json`, `data/pieces.json`, `maps/*.json`. They are written by `python3 tools/make_recipes.py`; if you hand-edit the JSON, do not run it again.
- Your own model: run `tools/export_for_origami_studio.py` inside desktop Blender, then use **Share > Bring in** on the phone.

## Tests

    node tests/unit.mjs      # folding, shapes, recipes (needs only Node)
    node tests/browser.mjs   # drives the app in headless Chromium (needs Playwright and ffmpeg)
    node tests/mux.mjs movie.mp4   # checks the video file writers with ffmpeg

## Movie files

- **MP4** is H.264 where the browser can encode it; the sound is AAC, or Opus if the browser has no AAC encoder (some players cannot play Opus in MP4). Without an H.264 encoder the app records the screen instead, and if that is impossible it suggests AVI.
- **AVI** is Motion JPEG with plain PCM sound. Large files, made on any browser.
- **FLV** is H.264 with PCM sound, or the lossless Screen Video format where H.264 is missing.

The 500 brick models are built by the app itself (`js/bricks.js`), not by Blender.

See `docs/ARCHITECTURE.md` for the layout. Three.js 0.187.0 is included in `vendor/` (MIT, see `vendor/three/LICENSE`).
