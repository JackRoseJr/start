# Hollowbrook Library Simulator — Release 2

A single-file 3D browser game: the Hollowbrook Textbook Library (nine floors, including a Digital Textbook Wing with ten textbooks) plus 40 world libraries.

Produced by Jack Orville Rose Jr.

## Play
Open `index.html` in a modern desktop or mobile browser. It uses `vendor/three.min.js` and `../3d-sims/shared/deck.js`.

## Layout
- `index.html` — the built game
- `source/` — parts (`p*.js`), `front.html`, `index.base.html`, `merge.py` (builds `index.html`), `gen_tb.py` (textbook data)
- `tests/` — Playwright probe scripts
- `manifest.webmanifest`, `sw.js` — optional PWA files (untested)

## Build
`python3 merge.py` from the source folder, with the working files alongside it.

No copyright registration or publishing has been filed yet.

## Release 2
`source/p6a.js` adds After Hours (find nine lost pages at night), the live front page and links back to the game library. `python3 source/build2.py` puts it into `index.html`.
