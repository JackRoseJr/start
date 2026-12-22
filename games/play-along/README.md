# Play-Along Studio

Turn Guitar Pro tabs and MIDI files into chord-chart play-along videos, with every instrument animated where the notes are actually played, and export them as MP4. Everything runs in the browser; nothing is uploaded.

**Live page:** once GitHub Pages is on for this repo, the app is at `https://<your-user>.github.io/<repo>/`.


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

## Built-in library (4,500 play-alongs and lessons)

Everything is generated in the browser from its number, so the site stays small. Each item is a full band arrangement (drums, bass, rhythm, pad, lead) that previews, plays and exports like an imported song, and can be saved as MIDI.

| Category | Items |
|---|---|
| Andalusian cadence songs | 500 |
| Blues progressions (12-bar, quick change, minor, 8/16-bar, jazz, funk, stop-time, Bird) | 500 |
| Bluegrass progressions (fiddle tunes, ragtime, Mixolydian, waltz, gospel…) | 500 |
| Jazz progressions (ii–V–I, rhythm changes, tritone subs, modal, bossa, Coltrane-style…) | 500 |
| Rock, Pop, Funk & soul, Reggae, Metal, Country, Latin & bossa, Lo-fi, Cinematic, 80s synthwave | 50 each |
| Scale lessons (12 scales and modes, every position, three levels) | 500 |
| Melodic patterns (20 sequences through the scales) | 500 |
| Interval lessons (16 intervals, string pairs, melodic / double stops / diatonic) | 500 |
| Chord lessons (open, power, barre E/A/D shapes, 7ths, extended, triads, progressions) | 500 |

Lessons alternate WATCH & LISTEN and YOUR TURN sections, show the shape to play on the fretboard with root and degree labels, list their steps and tips under "This song", and show every other instrument along the bottom. Songs show the chord shape being played on the main fretboard and the scale shape during the solo sections.

**Transpose:** pick a key for any library song in "This song", or set "Key for library songs" to move every library song you open into one key (chord lessons keep their shapes).

**Progression builder** (under the preview): lay out sections (intro, melody, your solo, backing, outro) and bars like a DAW timeline, then click or drag chords from the key's palette onto bars, or type chord names or Roman numerals (i, bVII, V7, ii7). Choose key, mode, band style and tempo, start from a preset (Andalusian, I–V–vi–IV, 12-bar blues, ii–V–I, Pachelbel…), and press **Create song** to get a full band arrangement with melody, solo section, video and MIDI. Progressions can be saved in the browser or as files.

## What it does

- **Import** Guitar Pro `.gp3 .gp4 .gp5 .gpx .gp` and MIDI `.mid`, one file, many files, or a whole folder (button or drag and drop). Long tabs (over 1,000 bars) work.
- **Pairing by name:** files that share a name belong together. A GP file gives the tab (string and fret of every note), a MIDI with the same name gives the exact timing (tempo changes, ritardandos) and section markers, and an MP3/WAV with the same name is the sound of the video. A song sheet `.txt` (the "Song Sheet" format) supplies chords per section, matched by song number.
- **Repeats** and alternate endings are played in order; time-signature and tempo changes are followed.
- **Chords:** from the song sheet, else chord names written in the tab, else detected from the notes. Edit the chart text and press *Apply chart* to correct it.
- **Recording or synth:** with a recording, the chart is auto-synced to it (offset and tempo cap are fitted by matching note onsets to the audio; both can be adjusted by hand). Without one, or if you choose *Built-in synth*, the score is played by the built-in synthesizer (plucked strings, amp distortion for overdriven parts, bass, keys, pads, drums, per-note bends), with EasyMix Studio's "make MIDI sound real" polish: human feel (timing, velocity and length scatter), smoothing, instrument body, slow volume drift, a real room, glue, and its presets (Concert Hall, Cozy Warm Room, Live Band Feel, Wide Orchestral, Vintage Synth on Tape). Per-track volume and mute for the synth.
- **Instruments on screen:** a fretboard for each fretted track with its own tuning and string count (7-string, drop tunings, 4/5-string bass, capo), showing the notes sounding now, the next notes as closing rings, and a fading trail; bends lift the note and show ↑½ / ↑full, slides travel, harmonics are diamonds, dead notes ×, tapping, palm mute, hammer-on/pull-off and vibrato are marked. Keys and synths get a keyboard, drums a kit that flashes on each hit. The default view is the main fretboard with the auto melody (the soloist named by the section, else the lead) and faint chord-tone markers.
- **Layout:** *Edit layout on the preview* lets you drag and resize every element; show or hide elements, add a panel for any track, switch a panel between fretboard/keyboard/drum kit, or press *Show every instrument*. Layouts can be saved to and loaded from a file and are remembered in the browser.
- **99 looks**, one for each Lemo-Opuscar style (Red Paper-cut is the default), plus **Polished**, a clean, high-contrast studio look. A text-size slider enlarges all lettering on the video.
- **Instruments:** choose which tracks you hear (built-in synth) and which get a panel on screen. **Fretboard options** per panel: number of frets, note names / scale degrees / none, chord shapes, scale shapes, trail, next-note rings, left-handed.
- **Reset all** (top bar) clears songs, layouts and settings. Add or tune a look by editing its row in `js/styles99.js` (or a hand-built theme in `js/themes.js`).
- **Export MP4** at 720p (default and fast: a 3–4 minute song takes well under 5 minutes in Chrome or Edge) or 1080p, 24/30/60 fps, faster than real time with WebCodecs (H.264 video; AAC or Opus audio, whichever the browser can encode). Long videos stream straight to disk in Chrome and Edge. *Export all* renders every song in the list, into a folder you pick (Chrome/Edge) or as downloads plus *Save all as ZIP*. Browsers without WebCodecs record the preview in real time instead.

Best in a current Chrome or Edge on a desktop computer.

## Put it on GitHub Pages

1. Copy all of these files into the repository (keep the folders): `index.html`, `styles.css`, `fonts.css`, `fonts/`, `js/`, `examples/`, `.nojekyll`.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
3. After a minute the app is live at `https://<user>.github.io/<repo>/`.

No build step, no server code. To try it locally, serve the folder over http (opening `index.html` as a file works too, but the example buttons need http):

```
python3 -m http.server 8000      # then open http://localhost:8000
```

## Files

| Path | What it is |
|---|---|
| `index.html`, `styles.css` | the page |
| `js/core.js` | import (GP via alphaTab, MIDI via @tonejs/midi), repeats, tempo map, sections, sheet/chart parsing, chord detection, key, melody, fingering |
| `js/synth.js` | built-in synth, EasyMix polish, audio decoding, count-in mix, auto-sync |
| `js/themes.js`, `js/styles99.js` | the 99 looks |
| `js/render.js` | the video frame renderer and instrument panels |
| `js/export.js` | MP4 export (WebCodecs + mp4-muxer) and the real-time fallback |
| `js/library.js` | the built-in library: theory, chord voicings, scale shapes, band styles, arranger, melody writer, catalogs |
| `js/app.js` | the interface |
| `js/alphaTab.js` | alphaTab 1.9.0, with its importer's bar/beat/track safety limits raised so long tabs load |
| `js/vendor/` | @tonejs/midi 2.0.28, mp4-muxer 5.2.2, JSZip 3.10.1 |
| `fonts/`, `fonts.css` | self-hosted open-licence fonts (Fontsource builds) |
| `examples/` | two example songs (GP3 + MIDI + MP3) and their song sheet |

## Credits and licences

- [alphaTab](https://alphatab.net) by Daniel Kuschny and contributors, MPL-2.0 (`js/alphaTab.LICENSE.txt`); the only change is the raised safety limits, marked `patched` in the file.
- [@tonejs/midi](https://github.com/Tonejs/Midi), MIT. [mp4-muxer](https://github.com/Vanilagy/mp4-muxer), MIT. [JSZip](https://stuk.github.io/jszip/), MIT or GPLv3.
- Fonts: SIL Open Font License or Apache 2.0, via [Fontsource](https://fontsource.org); licence files are in `fonts/`.
- Looks after the [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) style library. Realism after EasyMix Studio's MIDI polish.
- Example songs: Favs Progressions Vol. 1, composed and produced by Jack Orville Rose Jr. with ManicRulesGuitar.
