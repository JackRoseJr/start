# Hollowbrook Library Simulator — Release 1

A single-file 3D browser game: the Hollowbrook Textbook Library (nine floors, including a Digital Textbook Wing with ten textbooks) plus 40 world libraries.

Produced by Jack Orville Rose Jr.

## Play
Open `index.html` in a modern desktop or mobile browser. It is one self-contained file (three.js is loaded from a CDN).

## Layout
- `index.html` — the built game
- `source/` — parts (`p*.js`), `front.html`, `index.base.html`, `merge.py` (builds `index.html`), `gen_tb.py` (textbook data)
- `tests/` — Playwright probe scripts
- `manifest.webmanifest`, `sw.js` — optional PWA files (untested)

## Build
`python3 merge.py` from the source folder, with the working files alongside it.

No copyright registration or publishing has been filed yet.
