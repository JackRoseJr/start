# Animation

A library for the animation apps, styled like a game store. Pick an app to read about it, see its screenshot, and open it.

## Layout

```
index.html              the library (open this first)
hub/
  apps.js               app catalogue: title, description, facts, tags, launch buttons
  hub.js                list, search, detail panel, launch
  style.css             styles (square edges throughout)
  version.js            generated "Last updated" time (tools/stamp.sh)
  stamp-badge.js        shows the stamp inside each app page
apps/<slug>/
  index.html            the playable single-file build
  screenshot.png        the one real in-app screenshot shown on the library
  source/               the app's source tree
tools/stamp.sh          run before every commit
```

## Apps

- **ClayStudioMax**: 3D claymation studio. Phone / tablet build (`index.html`) and PC build (`pc.html`).
- **ClayStudio**: kid-friendly claymation studio, phone build (`apps/claystudio/index.html`). Needs internet on first open (three.js from CDN).
- **OrigamiStudio**: 3D paper stop-motion studio, phone build (`apps/origamistudio/index.html`).

## Running it

Open `index.html`, or serve the folder (`python3 -m http.server`) and go to `http://localhost:8000`.

## Adding an app

1. Put the single-file build at `apps/<slug>/index.html` (extra pages beside it).
2. Add a real in-app screenshot at `apps/<slug>/screenshot.png`.
3. Add an entry to `hub/apps.js`.
4. Add `<script src="../../hub/version.js"></script><script src="../../hub/stamp-badge.js"></script>` just before `</body>` in each page of the app.

## Last updated stamp (required on every update)

Before every commit/push, run `sh tools/stamp.sh` and commit the result.
