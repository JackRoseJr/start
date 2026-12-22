# Music Toolkit 2

157 music tools in one page, with a band that plays along in your key and tempo. Produced by Jack Orville Rose Jr.

This copy is part of the game library: open it from there, or go straight to `games/music-toolkit/index.html`. It is adapted from [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/music-toolkit): the library's frame counts as the same site, so saving and the microphone work, and the Library link at the top left returns there.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (single file, no build step) |
| `fonts/` | Archivo, Archivo Narrow and JetBrains Mono, with their licenses |
| `vendor/` | lamejs for MP3 files and jsPDF for PDF files, with their licenses |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline use and installing as an app |
| `art/` | Pictures for the library page |

## Good to know

- **The band** plays under any tool: 19 styles, four energy levels, drums, bass, keys and lead. Loops you start join it on the next bar.
- **Keep last minute** saves what you just played. Record keeps up to ten minutes.
- Saved work stays in the browser. To bring it from another copy of the site, use **Export & Backup** in both.
- Tuners, recorders and sight-singing need a microphone, and the browser asks the first time.
- When `index.html` changes, visitors get it on their next visit with a connection. If fonts or files in `vendor/` change, raise the number in `C` at the top of `sw.js`.
