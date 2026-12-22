# Chord Chart Studio

Turn MIDI and Guitar Pro files into play-along chord chart videos, right in the browser, and export them as MP4.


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

- **Import** MIDI (`.mid`, `.midi`) and Guitar Pro (`.gp3`, `.gp4`, `.gp5`, `.gpx`, `.gp`) files: one at a time, many at once, or a whole folder (button or drag and drop).
- **Chords**: read from a `Song Sheet.txt` in the same folder (the format used by the Favs Progressions and Relaxation & Meditation packs), otherwise detected bar by bar from the notes. Every bar's chord can be edited. Two chords in a bar split it.
- **Every instrument animated**: guitars and basses on fretboards with the exact string and fret from the tab (any number of strings and any tuning), drums on a kit, keys and synths on a keyboard. Each instrument can be shown or hidden.
- **Guitar diagrams**: a playable voicing is generated for every chord. Click ‹ › to pick another voicing.
- **Layout editor**: press *Edit layout* and drag or resize any panel (masthead, chord grid, now playing, next up, place card, instruments). There are presets: Chord chart, Chord chart + instruments, Instruments only. Layouts are remembered.
- **99 styles** from the Lemo-Opuscar library (newsreel, chalkboard, blueprint, pixel RPG, neon, risograph, watercolor, art deco, CRT terminal…). The default is the 1920s Newsreel look.
- **Sound**: the band is synthesized from the file with a real soundfont (GeneralUser GS by default, or the lighter Sonivox). Humanize and the "make it not sound like MIDI" polish recipes follow EasyMix Studio's MIDI Polish: Make MIDI Sound Real, Concert Hall Piano, Cozy Warm Room, Vintage Synth on Tape, Wide Orchestral, Soft Glass, Live Band Feel. Each effect can also be adjusted by hand.
- **Your own audio**: an MP3/WAV with the same name as the MIDI/GP file is used automatically, or attach one to any song and set an offset. The chart still follows the MIDI/GP timing.
- **Export**: MP4 (H.264 + AAC, or Opus where AAC isn't available) at 720p or 1080p, 12/24/30 fps. *Export all* does a whole batch.
- **10 song categories, 50 songs each:** pop, rock, funk, reggae, bossa nova, lo-fi, country, metal, cinematic western and flamenco rumba. Each song has verse and chorus melodies and an open solo section.
- **Progression builder:** below the main screen, a small DAW for your own progressions. Sections are rows and bars are boxes. Click a box, then click chords from the key's palette (two chords split a bar), or type names. Set key, major/minor, style (any of the 23 bands, including 3/4 waltzes) and tempo; choose repeats, melody and a sparse feel per section. *Build & preview* turns it into a song like any other (play, export MP4). Save progressions in the browser, and export or import them as JSON.
- **Transpose:** -6 to +6 semitones for the current song, or *Apply to all in list*. Library songs and your progressions are rebuilt in the new key. Imported MIDI and Guitar Pro files shift their notes, frets, chords and synthesized sound.
- **Board settings:** text size, your own colours, film effects on or off, number of frets, fret numbers or note names on the dots, inlays, tuning names, chord and next-chord tags, beat dots, progress line, chord tones, key and scale, section hint, progress bar, and title and subtitle per song.
- **Library (4,240 items, generated in the browser):** 500 Andalusian cadence songs (with written melodies), 500 blues, 500 bluegrass and 500 jazz progressions (melody in the first and last chorus, open choruses to solo), 240 Christmas carols (12 public-domain tunes in 5 styles and 4 keys, transcribed for this app), 500 scale lessons, 500 melodic-pattern lessons, 500 interval lessons and 500 chord lessons. Every lesson runs Listen → Target → Echo (call and response) → Your turn. Each comes with a full band, chord chart and instruments. Lessons add a neck panel showing the shape to learn, the notes of the chord now playing ringed in gold, the formula and notes, and step-by-step instructions, plus a demo guitar part that plays it for you. Search, click to add, or use *Add all shown* then *Export all*.
- **Polished mode:** *Polished · Light* and *Polished · Dark* at the top of the style list give a clean, modern look (no film, chalk or hand-drawn lines).
- **Reset all** (top right, click twice) clears saved settings and layouts and reloads the page.
- **Instruments included:** choose which parts appear and play for all songs (melody and demo, rhythm, bass, pads and keys, drums), and override per track with *Show* and *Play*.
- **Video length:** exports stop at 5:00 by default, with a fade. Choose *Max 10:00* or *Full length* to change it.
- **Examples**: the Chopin pack (40 GP3 + 40 MIDI with its Song Sheet, plus four MP3s) is built in under *Load an example…*.

Everything runs locally in the browser. No files are uploaded anywhere.

## Put it on GitHub Pages

1. Copy everything in this folder to the root of your repository (keep the folders: `css`, `js`, `vendor`, `soundfonts`, `fonts`, `examples`).
2. Commit and push.
3. In the repository go to **Settings → Pages**, set **Source: Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. Open `https://<your-user>.github.io/<repo>/` after a minute.

The `.nojekyll` file makes GitHub serve every file as-is.

To try it on your computer, serve the folder with any static web server (opening `index.html` straight from disk won't work, because browsers block modules on `file://`):

```
python -m http.server 8000
```

then open http://localhost:8000.

## Browser support

Export uses WebCodecs: Chrome and Edge (recommended), Safari 17+, recent Firefox. Very long pieces (30 minutes and more) need plenty of memory; 720p is lighter than 1080p.

## Files

| Path | What |
|---|---|
| `index.html`, `css/`, `js/app.js` | the app |
| `js/styles.js` | the 99 Lemo-Opuscar style palettes and families |
| `vendor/alphatab.core.mjs` | alphaTab 1.9.0 (Guitar Pro import, MIDI generation, synthesizer), MPL-2.0. Changed: the importer's 1,000-bar and 100-beat safety limits are raised, so long Guitar Pro files load |
| `vendor/tonejs-midi.mjs` | @tonejs/midi 2.0.28 (MIDI import), MIT |
| `vendor/mp4-muxer.mjs` | mp4-muxer 5.2.2, MIT |
| `chord-charts/GeneralUser-GS.sf2` on the `app-data` branch | GeneralUser GS 2.0.3 by S. Christian Collins (license in `soundfonts/GeneralUser-GS-LICENSE.txt`) |
| `soundfonts/sonivox.sf2` | Sonivox EAS soundfont (Apache-2.0) |
| `fonts/` | style fonts from Fontsource / Google Fonts (SIL Open Font License) |
| `examples/chopin/` | Favs Progressions Vol. 1, Pack 003 (Chopin) |

Styles are after the Lemo-Opuscar style library: https://github.com/lemomo-ai/lemo-opuscar
Sound polish is after EasyMix Studio by Jack Orville Rose Jr.
