# Backing Track Video Studio

Turn MIDI and Guitar Pro files into backing-track videos you can play along with, then export them as MP4.
Everything runs in the browser: nothing is uploaded anywhere.

**Live page:** publish this folder with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).


## Practice deck

Under the picture in every one of the six play-along apps (code in `../practice-deck/`):

- **The map** shows the whole song bar by bar. Press a bar to go there; drag across bars to repeat them; drag the ends of a loop to change it.
- **Speed** from 40% to 130% at the same pitch. **Build up** starts at 60% and adds 5% each time round.
- **Count-in** and **Click**.
- **Listen to me** hears your guitar through the microphone (or a MIDI keyboard) and colours each bar by how well you fit the chords, or how much of the melody you played. It doubles as a tuner while the song is stopped. Wear headphones so it does not hear the band. Nothing is recorded or sent anywhere.
- **Wait for me** stops the band at each change until you play a note that fits.
- Keys: space, `\` loop, `[` and `]` loop ends, `-` and `=` speed, `L` listen, `F` full screen.
- Controller: A plays, X loops, Y listens, B clears the loop, LB and RB move by section, the D-pad moves by bar and changes speed, LT and RT change song, and the stick buttons change the look.

Produced by Jack Orville Rose Jr

## What it does

- **Library** (built in, generated in the browser): 500 demo songs in 40+ styles, 500 blues progressions, 500 bluegrass
  progressions, 500 jazz progressions, 500 scale lessons, 500 interval lessons and 500 chord lessons. Search, filter,
  open one, or add a whole set to the queue for batch export. Lessons come with their own backing track, a lesson line on
  the guitar fretboard (also shown on the piano and bass), the scale window or chord voicing on the board, and step-by-step text.

- **Import** `.mid` `.midi` `.gp3` `.gp4` `.gp5` `.gpx` `.gp` — one file, many files, or a whole folder (button or drag and drop).
  Guitar Pro files keep every note's real string and fret, the tuning (7-string, 5-string bass, drop and half-step tunings)
  and the section names. Long files (1,000+ bars) are fine.
- **Analyse**: bars, sections, chords (editable chord chart), key, the melody line, the bass line and the keys part.
- **Board** (default "Classic", the layout of the Blues Backing Tracks videos):
  title, key and tempo; section and bar counter; the section's bar grid with the current bar underlined;
  the chord name with beat taps and the next chord; a guitar chord box; a piano that lights the keys actually played;
  a scale for every chord (fretboard and piano) with roots and chord tones; the melody line and the bass line animated on fretboards.
  **"Band" layout** gives every instrument its own panel: fretboards with the real tuning, keyboards, drum pads.
- **Move diagrams**: drag, resize or hide every panel; the layout is remembered.
- **99 styles**: every style of the Lemo-Opuscar film library, each with its own palette, texture and lettering
  (Chalkboard, Blueprint, Neon Tubes, Whiteboard, 16-bit Pixel RPG, Watercolor, Risograph, …).
- **Sound that doesn't sound like MIDI** (as in EasyMix Studio): real recorded instruments (piano, guitars, basses, drum kit,
  brass, strings), a modelled tonewheel organ with rotary speaker, electric piano and synths, an amp on electric guitars, a room;
  humanize, swing, legato, dynamics and even-out; glue compression; loudness to −14 LUFS. Load any **SoundFont (.sf2)** to use its instruments.
- **Or use a recording**: attach an MP3 / WAV / OGG (or drop it next to the MIDI with the same name) and the video plays it,
  with an offset to line it up.
- **Export MP4** (H.264 + AAC, or Opus where AAC isn't available), one at a time or the whole queue, and save all as a ZIP.
  The default, **Auto (about 5 min per video)**, measures your computer first and picks the size (1080p down to 432p) and frame
  rate (30 down to 8 fps) so each video takes about five minutes to make; choose 1080p 30 fps for full quality.

Export needs a browser with WebCodecs: current Chrome or Edge on a computer works best.

## Files

| Path | What it is |
|---|---|
| `index.html` | the page |
| `js/app.js` | the user interface: queue, song, sound, layout, preview, export |
| `js/importer.js` | MIDI and Guitar Pro import |
| `js/analysis.js` | bars, sections, chord detection, key, melody / bass / keys |
| `js/theory.js` | chord shapes, piano voicings, scales, spelling, fret positions |
| `js/styles/chalkboard.js` | the board: panels, layouts, everything that is written |
| `js/styles/themes.js` | palette, family and lettering for each of the 99 styles |
| `js/chalk.js` | the stroke engine and renderer (only changed regions are redrawn) |
| `js/hershey.js` | single-stroke fonts |
| `js/audio.js` | instruments, mixing, humanize/swing/legato, loudness |
| `js/sf2.js` | SoundFont player (ported from EasyMix Studio) |
| `js/exporter.js` | WebCodecs MP4 export and ZIP |
| `js/demos.js` | the song generator and the 500 demo songs |
| `js/progressions.js` | 500 blues, 500 bluegrass and 500 jazz progressions |
| `js/lessons.js` | 500 scale, 500 interval and 500 chord lessons |
| `js/library.js` | the library: builds any item into a song for the board |
| `lib/` | alphaTab (Guitar Pro reader), @tonejs/midi, mp4-muxer |
| `samples/` | the instrument sample bank |
| `examples/` | example songs: Blues Backing Tracks Vol. 2 (pack 5) and Favs Progressions Vol. 1 (pack 3, Chopin), MIDI and Guitar Pro 3 |

Produced by Jack Orville Rose Jr. Credits and licences: see `CREDITS.md`.
