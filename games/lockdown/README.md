# LockDown

A survival drama about neighbours sharing one landing through a siege winter. Produced by Jack Orville Rose Jr.

`index.html` is the whole game, with its typefaces inside. It makes no network requests.

- `src/` is the source, in numbered parts that are joined in order. `./build.sh` joins them, checks the script with Node.js and writes `index.html`.
- `LockDown-Players-Guide.pdf` opens from the title menu. It was written for version 2.3, so it does not cover the 3.0 changes; those are in `CHANGELOG.md`.
- Add `?debug` to the address to unlock everything and show the frame counter.
- Saves live in the browser under `ashen-windows-v1`. To bring a save over from another copy of the game, use Settings > Save data > Save all to a file there, and Import all from a file here.
- `fonts/` holds the licenses for Sofia Sans and Vollkorn (SIL Open Font License 1.1). In this copy of Vollkorn, lining figures are the default.
