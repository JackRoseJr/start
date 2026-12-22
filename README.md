# Game library

A launcher for browser games. Open `index.html`, pick a game, press Play. It tracks play time and favorites, and works with a controller, keyboard, mouse or touch.

## Games

| Game | Folder |
| --- | --- |
| **LockDown** Keep a landing of neighbours alive through a siege winter, by lamplight, in 24 modes | `games/lockdown/` |
| **Street Illegal Rally** Outrun the police in a golf cart, reach the county line and collect the price on your head | `games/street-illegal-rally/` |
| **Rally!!** Rally driving on 740 real roads in 12 US states, Puerto Rico, Greenland and Antarctica | `games/rally/` |
| **Apex Rally** A rally championship against eleven rivals, in 135 vehicles | `games/apex-rally/` |
| **Time Served** Life inside the US justice system, as a prisoner or as an officer | `games/time-served/` |
| **ManicRulesGuitar** Play guitar along with a band and see which notes to land on | `games/fretlab/` |
| **TabForge X** Guitar tab editor, player and play-along stage | `games/tabforge/` |
| **Hollow Woods** A boy and his firefly cross ten dark worlds in 75 levels | `games/hollow-woods/` |
| **Music Toolkit** 157 music tools and a band that plays along | `games/music-toolkit/` |
| **Fretly** Guitar course with 24 songs to play on stage, and a tuner that hears you | `games/fretly/` |
| **Inkbound** A platformer where you draw the platforms, in 42 painted pages | `games/inkbound/` |
| **Living Rough** A survival and life sim about being homeless in a modern city, with 6 towns | `games/living-rough/` |
| **EasyMix Studio** Audio editor and mixer that splits songs into parts | `games/easymix/` |
| **Wild** (was Blackdamp) Survival above a gas that rises every night. A story in West Virginia, and endless Survival in 1,566 real places on 16 maps. Patch 1.0 adds 100 first-person upgrades, and 1.1 and 1.2 each add 100 quality of life changes | `games/wild/` |
| **Olly Olly Oxen Free** A Backrooms horror story in ten chapters | `games/oxen-free/` |
| **FreePlay** A 28-floor arcade tower with a kart track out front | `games/freeplay/` |
| **Ledgerwell** Small business books: bills, invoices, stock, customers and quality | `games/ledgerwell/` |
| **Pocket Ref** A trades and science handbook with instant answers and 637 calculators | `games/pocket-ref/` |
| **PlaySomething!** 263 card, puzzle, casino, word and arcade games | `games/play-something/` |
| **Hollow Woods II** A puzzle platformer where every level tears open into a second world | `games/hollow-woods-2/` |
| **Play-Along Studio 2** The chord now and next on the neck, song writing on a timeline, 5,650 songs and lessons | `games/play-along-2/` |
| **ChalkTab** Scrolling guitar and bass tab on a blackboard | `games/chalktab/` |
| **Chalk Band** Every instrument of the band drawn in chalk and played note by note | `games/chalk-band/` |
| **Backing Track Video Studio** A soloing board that shows the notes to land on | `games/backing-tracks/` |
| **Chord Chart Studio** Bar-by-bar chord charts on a 1920s newsreel | `games/chord-charts/` |
| **Play-Along Studio** The melody on one big fretboard, and a band that waits for you | `games/play-along/` |
| **DoingTime** A year across five jails with ninety-nine neighbours, or one night to break out | `games/doing-time/` |
| **Wild & Wonderful!** Race golf carts down 196 real West Virginia roads and sew all 55 counties into a quilt | `games/wild-and-wonderful/` |
| **Manufacturing Point** Run a factory for one four-minute shift, or explore 257 plants | `games/manufacturing-point/` |
| **Layer Shift** A 3D print shop with 155 machines and five-minute Rush Hour shifts | `games/3d-sims/layershift/` |
| **PrintLab** Build a 3D printer, take orders for it and film the prints | `games/3d-sims/printlab/` |
| **PrintFarm** Grow a print farm from nine printers to 64 | `games/3d-sims/printfarm/` |
| **HomeFix 3D** Five house calls a day, or 400 jobs at your own pace | `games/3d-sims/homefix3d/` |
| **Offcut Workshop** A walkable woodshop with 525 plans and a show stand | `games/3d-sims/offcut-workshop/` |
| **Hollowbrook Library** A nine-floor library by day, lost pages by flashlight at night | `games/hollowbrook-library/` |
| **LabSim** Twenty-five 3D labs, 696 topics and a timed field test | `games/biosim-3d/` |
| **Calculator Museum** A 3D hall of 51 working calculators with a stamp book | `games/calculator-museum/` |
| **Polyglot** Six languages side by side, with 50 lessons and 20 games | `games/polyglot/` |
| **Bible Verses** A King James Bible reader with notes, devotionals and prayers | `games/bible-verses/` |
| **Dead Mile** Outrun a zombie horde through eight zones, with a shotgun and a rear-view mirror | `games/dead-mile/` |
| **Patch and the Broken Moon** A Halloween platformer: a pumpkin kid and a ghost win back a moon made of candy, in 36 levels and 6 boss fights. 4.0 adds 100 quality of life changes and a new look, and 5.0 adds 100 more | `games/patch/` |
| **Frizz and the Nine Sunshards** A platformer about a lizard mail carrier relighting a lighthouse, and the Twirl engine's demo | `games/frizz/` |
| **Iron Perimeter** Defend twenty worlds from an alien invasion, in seven vehicles and nine modes | `games/iron-perimeter/` |
| **Acceptable Losses** A sarcastic real-time strategy game across Earth, the Moon, Mars and four worlds further out | `games/acceptable-losses/` |
| **Night and Day** Switch the world between night and day to cross 96 levels, or outrun the 25th Hour | `games/night-and-day/` |
| **Wick and the Long Dusk** A comic role-playing game sculpted in clay: a walking lantern, timed battles, sixteen places, 24 side missions and a story in three acts | `games/wick/` |
| **Tansy Hollow** Grow a farm, make a home, light the lanterns of a giant oak, and wake a lighthouse by the sea | `games/tansy-hollow/` |
| **Rain Walk** A quiet first-person walk through 116 places in up to 4K, from a rainy jungle river to a lava field, an old library and Mars | `games/rain-walk/` |

The six play-along apps share `games/practice-deck/` (loops, slow-down, listening, controller), and Chalk Band and Play-Along Studio use the recordings in `games/chalktab/samples/`, so keep those folders together.

Patch and Frizz both run on `games/twirl-engine/`, so keep it beside them. Its `README.md` explains how to build another game on it.

Layer Shift, PrintLab, PrintFarm, HomeFix 3D and Offcut Workshop share the `shared/`, `shapes-pack-1/` and `offline-fonts/` folders in `games/3d-sims/`, so keep that folder together. Hollowbrook Library, LabSim and Calculator Museum also use `games/3d-sims/shared/deck.js` for their menu and controller support. PrintFarm needs `printlab/` next to it. After editing `games/hollowbrook-library/source/p6a.js` or `games/biosim-3d/src/fieldtest.js`, run the build script beside it.

## Run it

Browsers block parts of the library when it is opened straight from a folder, so serve it:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Any static web host works too, with no build step.

## Add a game

1. Put the game in its own folder, such as `games/my-game/`, with an `index.html` inside.
2. Add an entry to `games.json`:

```json
{ "id": "my-game", "title": "My game", "path": "games/my-game/index.html" }
```

That is enough. A game with no artwork gets a plain cover. Optional fields:

| Field | What it is |
| --- | --- |
| `tagline` | One line under the title |
| `genres`, `input`, `features` | Lists of short words |
| `version`, `added` | Version, and the date as `2026-12-31` |
| `cover` | Portrait art, 600 × 900 |
| `hero` | Wide banner, about 1920 × 880 |
| `shots` | Screenshots, each `["picture.jpg", "Caption"]` |
| `about` | Paragraphs, one per list item |
| `controls` | Rows of `["Action", "Controller", "Keyboard"]` |
| `credits` | Credits and licenses |
| `exit` | `"own"` when the game has its own way back, so the library's Back button stays out of the way |
| `page` | `"full"` opens the game on a page of its own instead of inside the library, for games that cannot run in a frame |
| `action` | Button word for something that is not a game, such as `"Open"`; play time is then not shown |
| `claude` | Link to the game's page on claude.ai, used when the library itself runs there |

### Going back to the library

The library shows a Back button when the mouse moves, and holding Select and Start on a controller for a second also leaves the game. A game can add its own exit too. The library opens it with `?library` in the address, and this returns the player:

```js
parent.postMessage({ type: 'library:exit' }, location.origin);
```

A game where the mouse is busy can hide the floating Back button while you play, and bring it back in its menus:

```js
parent.postMessage({ type: 'library:back', show: false }, location.origin);
```

## Credits

- Layer Shift, PrintLab, PrintFarm, HomeFix 3D, Offcut Workshop, Hollowbrook Library, LabSim, Calculator Museum, Polyglot and Bible Verses are produced by Jack Orville Rose Jr. The originals are in [jackrose2029/bk](https://github.com/jackrose2029/bk). The 3D ones carry their own copies of three.js (MIT). Fonts and other bundled libraries keep their own licenses, in each game's folder. Layer Shift, PrintLab and PrintFarm download shape models from the `shape-models` branch of that repository. Pyodide (MPL 2.0) and Algebrite (MIT) are bundled with Calculator Museum.
- Manufacturing Point is produced by Jack Orville Rose Jr. It bundles three.js and related open-source libraries, listed in `games/manufacturing-point/CREDITS.md`.
- Ledgerwell is produced by Jack Orville Rose Jr. Its source is in [JORJ1989F/sb](https://github.com/JORJ1989F/sb).
- DoingTime is produced by Jack Orville Rose Jr. The original is in [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/doing-time); the files added or changed since 3.0 are in `games/doing-time/src/`. It carries its own copy of three.js (MIT) and the Barlow Semi Condensed and Saira Stencil One typefaces (SIL Open Font License 1.1), with licenses in `games/doing-time/licenses/`.
- Pocket Ref is produced by Jack Orville Rose Jr. Its source is in [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/pocket-ref). It uses the Overpass typeface (SIL Open Font License 1.1).
- Hollow Woods is produced by Jack Orville Rose Jr. Its lettering is IM Fell English, under the SIL Open Font License, in `games/hollow-woods/fonts/`.
- Music Toolkit by Jack Orville Rose Jr. lamejs, jsPDF and its fonts keep their own licenses, in `games/music-toolkit/`.
- ManicRulesGuitar by Jack Orville Rose Jr. Third-party notices are in `games/fretlab/THIRD-PARTY-NOTICES.txt`.
- Fretly by Jack Orville Rose Jr. Its songs are public domain or written for it. The Barlow typeface keeps its own license, in `games/fretly/fonts/OFL.txt`.
- TabForge X by Jack Orville Rose Jr. Its bundled sounds and amp models keep their own licenses, in `games/tabforge/`. Its song packs download from the `app-data` branch of [jackrose2029/bk](https://github.com/jackrose2029/bk) the first time a song is opened.
- EasyMix Studio is produced by Jack Orville Rose Jr. It includes Pyodide, NumPy, SciPy, lamejs, mp4-muxer, webm-muxer and the Archivo typeface; licenses are in `games/easymix/README.txt`, `games/easymix/vendor/` and `games/easymix/fonts/`.
- Rally!! uses roads, water and building data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License. `games/rally/wv.json`, `games/rally/more.json`, `games/rally/places.json` and the files in `games/rally/places/` are derived from it.
- Wild uses rivers, trails, roads, cliffs, buildings and land cover © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License. The map data inside `games/wild/index.html` and `games/wild/maps/` is derived from it. Hill heights are estimates.
- Apex Rally is produced by Jack Orville Rose Jr. Its real roads are derived from OpenStreetMap data (ODbL). Vehicle model credits are in `games/apex-rally/models/CREDITS.txt`, and its film looks come from Lemo-Opuscar, licensed in `games/apex-rally/lemo-opuscar/`. It needs an internet connection the first time.
- Time Served is produced by Jack Orville Rose Jr. Its copy of three.js and its license are in `games/time-served/vendor/`. Its characters are fictional, and its state rules and facility details are approximations.
- 3D graphics use [three.js](https://threejs.org) (MIT), loaded from a CDN. Rally!! keeps a copy in its `vendor/` folder as backup; FreePlay runs entirely from the copy in its own; Wild and Olly Olly Oxen Free load their copies first and only fall back to the CDN. Olly Olly Oxen Free also carries its own fonts, with licenses, in `games/oxen-free/fonts/`.
- Inkbound is produced by Jack Orville Rose Jr and made with the [Godot Engine](https://godotengine.org) (MIT). `games/inkbound/engine.bin` is the engine, compressed. Its lettering is Rubik Wet Paint, Caveat Brush and Patrick Hand, under the SIL Open Font License.
- Living Rough is produced by Jack Orville Rose Jr and built with [Three.js](https://threejs.org) (MIT, `games/living-rough/vendor/`). Its lettering is Barlow, Barlow Condensed and Kalam, under the SIL Open Font License.
- FreePlay's star data is adapted from [d3-celestial](https://github.com/ofrohn/d3-celestial) (BSD), and its lettering is Bungee and Familjen Grotesk, under the SIL Open Font License. Full texts are in `games/freeplay/LICENSES.txt`.
- Hollow Woods II is produced by Jack Orville Rose Jr. Its lettering is IM FELL Double Pica by Igino Marini, under the SIL Open Font License, in `games/hollow-woods-2/fonts/`.
- Street Illegal Rally is produced by Jack Orville Rose Jr. The original is in [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/street-illegal-rally). It carries its own copy of three.js (MIT), and its lettering is Barlow and IBM Plex Mono, under the SIL Open Font License, in `games/street-illegal-rally/fonts/`. Its engine recordings came with the original, which does not say where they were recorded. The chase music is synthesised by the game.
- Wild & Wonderful! is produced by Jack Orville Rose Jr. The original is in [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/wild-and-wonderful). Its roads, rivers and buildings are derived from © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) data, available under the Open Database License, and its county outlines from US Census Bureau data (public domain) by way of [us-atlas](https://github.com/topojson/us-atlas) (ISC). Hill heights come from public elevation tiles when online and are estimates otherwise. It carries its own copy of three.js (MIT) and the Archivo typeface (SIL Open Font License 1.1).
- Dead Mile is produced by Jack Orville Rose Jr. It carries its own copy of three.js (MIT, `games/dead-mile/vendor/`) and the Overpass typeface (SIL Open Font License 1.1, `games/dead-mile/fonts/`). Its characters, places, music and sounds are made in code.
- Iron Perimeter is produced by Jack Orville Rose Jr. It carries its own copy of three.js (MIT, `games/iron-perimeter/vendor/`) and the Big Shoulders Display and Saira Semi Condensed typefaces (SIL Open Font License 1.1, `games/iron-perimeter/fonts/`). Its machines, worlds, music and sounds are made in code.
- Acceptable Losses is produced by Jack Orville Rose Jr. It carries its own copy of three.js (MIT, `games/acceptable-losses/vendor/`) and the Saira Stencil One, Barlow and Barlow Condensed typefaces (SIL Open Font License 1.1, `games/acceptable-losses/fonts/`). Its characters, places, music and sounds are made in code.
- Patch and the Broken Moon, Frizz and the Nine Sunshards, and the Twirl engine are produced by Jack Orville Rose Jr. The engine carries its own copy of three.js (MIT, `games/twirl-engine/vendor/`). Their lettering is Ranchers, Libre Franklin, Bagel Fat One and Figtree, under the SIL Open Font License 1.1, in each game's `fonts/` folder. Their characters, places, music and sounds are made in code.
- LockDown is produced by Jack Orville Rose Jr. The original is in [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/lockdown); its full source, with the 3.0 changes, is in `games/lockdown/src/`. Everything in it is drawn and sounded in code. Its lettering is Sofia Sans and Vollkorn, under the SIL Open Font License 1.1, with licenses in `games/lockdown/fonts/`.
- Night and Day is produced by Jack Orville Rose Jr and made with the [Godot Engine](https://godotengine.org) (MIT). The original is in [jackrose2029/bk](https://github.com/jackrose2029/bk/tree/main/night-and-day). `games/night-and-day/engine.bin` is the engine, compressed. Its lettering is Caprasimo and Alegreya Sans, under the SIL Open Font License, in `games/night-and-day/fonts/`.
- Wick and the Long Dusk is produced by Jack Orville Rose Jr. It carries its own copy of three.js (MIT, `games/wick/vendor/`), and its lettering is Londrina Solid and Nunito, under the SIL Open Font License 1.1, in `games/wick/fonts/`. Its characters, places, story, music and sounds are made in code.
- Tansy Hollow is produced by Jack Orville Rose Jr. It carries its own copy of three.js (MIT, `games/tansy-hollow/vendor/`) and the Sansita and Asap typefaces (SIL Open Font License 1.1, `games/tansy-hollow/fonts/`). Its characters, places, music and sounds are original and made in code.
- Rain Walk is produced by Jack Orville Rose Jr. It carries its own copy of three.js (MIT, `games/rain-walk/vendor/`) and the National Park typeface (SIL Open Font License 1.1, `games/rain-walk/fonts/`). Its places, weather and sounds are made in code.
