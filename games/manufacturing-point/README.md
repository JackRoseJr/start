# Manufacturing Point

A 3D industrial-campus simulator that runs in the browser (Three.js, no install).

**Play:** https://jackrosejr.github.io/start/#manufacturing-point

Modes on the start screen:
- **Shift Boss**: run one plant for a four-minute shift. Diagnose breakdowns, lock machines out, finish each repair by hand, send your crew to a second job, steady drifting readings, inspect parts and catch missing safety gear. Twelve career shifts, a shift of the day, any plant at three speeds, and upgrades.
- **Simulator** — the Master Campus with all 257 plants, or any single plant on a campus of its own.
- **Tycoon** — build a manufacturing company from an empty campus. An advisor suggests the next step and says why.
- **Lessons Learned** — 200 real industrial disasters and 50 quality failures as animated 3D cases.
- **Quality University** — 103 narrated quality courses taught at real campus locations, with assessments and certificates.

The graphics level is chosen for your computer; change it under View and tools, or with the `[` and `]` keys. Esc opens the pause menu.

The game is static files. The page loads the bundles in `dist/`, which `tools/build.py` makes from the source files next to it. After changing any `.js` or `.css` file, install [esbuild](https://esbuild.github.io) and run:

    ESBUILD=path/to/esbuild python3 tools/build.py 2026-12-22-r62 2.1.0

That also stamps the build number and rebuilds the offline file list.

Produced by Jack Orville Rose Jr. No copyright or publishing terms have been set for this project yet.
