# Animation repo notes (for Claude)

- This repo is a Steam-style library (`index.html`, `hub/`) for the user's animation apps in `apps/<slug>/`.
- **Every update, before committing: run `sh tools/stamp.sh`.** It writes the current America/New_York time into `hub/version.js`, which the library shows as "Last updated" at the bottom right (8pt). Never skip this, never hand-edit that file.
- UI must have square edges: no `border-radius` anywhere (user preference).
- Each app needs `apps/<slug>/screenshot.png` (one real in-app screenshot, shown at the bottom of its page) and an entry in `hub/apps.js`. An entry's `launch` list sets its buttons (for example a phone build and a PC build).
- Push to `main`. Pushes from Claude's sandbox do not trigger GitHub Pages; a commit made on github.com from the user's account does.
- Every page of every app (`apps/<slug>/*.html`) must load `hub/version.js` and `hub/stamp-badge.js` before `</body>`, so it shows the "Last updated" timestamp (bottom right, 8pt).
- The library holds three apps (complete): ClayStudioMax, ClayStudio, OrigamiStudio. All three have real screenshots. ClayStudio now vendors three.js (apps/claystudio/vendor/three), so it works offline.
- 3D art: hub/art/<slug>-{cover,banner,splash,shot}.jpg and apps/<slug>/thumbs/{art,maps,demos}/ are rendered with each app's own engine (headless) or, on a PC, by Blender via windows/Animation-Menu.bat options L (build Blender models) and V (render art). The hub's detail page uses the banner/cover art.
- ClayStudioMax: edit source/js and source/*.html; the deployed index.html/pc.html are single-file bundles of the same code (keep both in step). ClayStudio: edit source/, then run `python3 source/tools/make_single_html.py` and copy dist/clay-studio.html to apps/claystudio/index.html with the hub/version.js + hub/stamp-badge.js scripts before </body>.
- Windows app: windows/ (Animation.exe launcher, Animation-Menu.bat with run/install/Blender options). "START HERE - Windows.bat" at the repo root opens the menu.
