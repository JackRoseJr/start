# Resident Not Nice

An original first-person survival-horror game that runs in the browser. You've just moved into Hollowgate Manor. The neighbours are not nice, and not human.

Built with **Three.js** using the **WebGPU renderer** (`WebGPURenderer`). On browsers without WebGPU it falls back to WebGL2 automatically. The badge in the top-right corner shows which backend is active.

## Modes

- **Default: the room.** A single creepy 40 m x 40 m room to walk around in. No enemies, no objectives, no game mode yet. Just the atmosphere.
  - Atmosphere: low-key lighting, one flickering bulb that dies as you approach, an underlit statue, red strobing emergency beacons (**T** / Select toggles them, `?nostrobe` disables them; this room contains flashing lights), and cold moonlight through three windows (blinds, ragged blinds, and a broken pane) with faint shafts and drifting dust. At the north end, six tall non-human silhouettes stand in layered, drifting fog lit from behind by a hazy glowing opening in the far wall. Four invisible figures pace the room and cast shadows from every light with nothing there to cast them (`?showphantoms` reveals them as magenta, for debugging); they also move while the bulb is blacked out. A swinging iron lantern (south-west) and a candle stub on the floor (south-east) flicker, gutter in draughts, and throw dancing cage and candle shadows. Three ceiling fluorescent fixtures (east side) buzz and flicker: one failing, one mostly steady, one dead that keeps trying to start. Flicker is staggered and the red strobes pause around it, so the room never flashes more than 3 times in any second; **T** / Select / `?nostrobe` turns all flashing and flickering off. **Sudden blackouts:** every minute or so the mains cut out with a thunk (bulb, statue uplight, tubes and the backlight behind the fog all die). Only the red emergency strobes, the guttering candle and lantern, a clouded moon and your flashlight (**F**) remain. Power then stutters back with a surge. Add `?blackout` to trigger the first one within seconds. **Sickly light:** the tubes are a sour green (the failing one sours towards yellow as it dims), the bulb is sodium orange that sickens to olive as it sags, a sodium wall lamp on the west wall starts deep pink and warms to amber (and cycles off and warms up again every minute or two), and a green emergency exit sign on the south wall runs on its own battery through blackouts. **Shadows with minds of their own:** your own shadow (a robed figure) trails you by about 1.6 s and now and then stops and lets you walk on; the statue's shadow turns to watch you and creeps up to 2 m closer whenever you look away, retreating when you look back; the centre chair's shadow circles the chair; three crates' shadows drift away from their crates. (`?showphantoms` shows the invisible casters.)
- **`?mode=manor`**: the full manor game (find three keys, avoid the creatures, reach the gate). Open `.../rs/?mode=manor`.

## Play (manor mode)

Find the three brass keys, stay out of the dark, and reach the front gate.

| Key | Action |
| --- | --- |
| WASD | Move |
| Mouse | Look |
| Shift | Run (loud: the neighbours hear it) |
| E | Open / close doors |
| F | Flashlight |
| Esc | Pause |

Gamepads work too (standard mapping, e.g. Xbox, PlayStation, Switch Pro): left stick moves, right stick looks, A or RB opens doors, X or Y toggles the flashlight, RT or B runs, Start pauses. Press A at the menu to begin. Rumble is used when you're hit.

Touch devices get an on-screen stick, look area, USE / LIGHT / RUN buttons.

Tips: the neighbours hate light (a flashlight beam slows them), but a lit torch also lets them see you from far away. Batteries and medkits are scattered around the house.

## The empty room

The default room has no objects in it: no crates, chair, statue, rug, bookshelves, fog figures, candle stub or lantern cage, and nothing to collide with except the walls. Everything that is light or look stays: the bulb, strobes, moonlight, fog, the candle's and lantern's flames (the lantern cage is invisible but still throws its lattice of shadows), fluorescent tubes, blackouts, sickly colours, shadows that wander or lag, and all the post-processing. Some shadows now fall from invisible casters, so they move with nothing there to cast them. Add `?props` to bring the furniture back.

## Colour and post-processing

One shader pass (`fx.js`, a TSL `RenderPipeline`) gives twelve effects: desaturated palette, green/yellow tint, single red accent, film grain, heavy vignette, chromatic aberration, VHS/CRT artifacts, blurred edges, bloom/halation, lens dirt, droplets and blood, PS1-style pixelation, and screen distortion that grows with danger. Danger comes from nearby shadow figures, silhouettes, the statue's creeping shadow, and blackouts.

- The "Look: colour & filters" panel on the title screen toggles each effect (saved in localStorage); **K** toggles the whole pass.
- `?nofx` turns it off, `?fxoff=grain,vhs` disables listed effects, `?danger=0..1` and `?blood=0..1` force values for testing.

## Environment and set dressing (dress.js)

The main room stays empty, but the air and surfaces are not: drifting ground mist, dust motes that glow only where light falls, a hole in the roof with rain, ripples, thunder and lightning (and dead trees growing under it), swinging bulb, chains and lamps, crows on the crossbeams that watch you, drips with rings and pings, peeling wallpaper over rot, cobwebs, mould and water stains, vines, scratches, handprints and scrawled writing, a dragged blood trail, portraits whose eyes follow you, mirrors that show a double, a table of rotting food with flies, and dolls and toys in the wrong places (some creep, turn or hop when you are not looking at them).

Three free-standing door frames in the room lead to side wings (built far outside the map, with their own line-segment walls): a **long hall** (doors left ajar, swinging or creaking open, a closet behind each, an endless north end that loops you back to the start), a **cramped corridor** (1.4 m wide, 2 m ceiling, zig-zag, webs across it, a mirror at the dead end) and an **impossible room** (angled walls, a 9.5 m ceiling, a giant chair, a tiny tea table, stairs on the ceiling, a giant door that spits you out of a tiny one). Walk back through the frame at each wing's start to return.

Lightning waits for the strobes and tubes to be quiet, flashes at most twice in about 0.3 s, and is replaced by a slow soft glow when flashing lights are off (**T**, or reduced-motion). `?nodress` turns the whole layer off, `?nomirror` disables live reflections (also off on touch devices).

## Sound design (sound.js, audio.js)

Everything is synthesised in the browser; there are no sound files. Headphones are best: one-shot sounds are placed in 3D with HRTF panners, so a whisper can sit behind your left shoulder and footsteps can cross the floor above you.

- **Always under the room:** low sub-bass drone and a 19 Hz infrasound tone (most speakers cannot reproduce it, and it is kept very quiet), howling wind that rises with gusts and tension, a clock you cannot see (it chimes, stops, and comes back running fast), and a radio between stations somewhere in the room with voices buried in the static.
- **Scheduled by a small director** that follows a slowly moving "tension" value: whispers (some played backwards), a presence breathing close behind you that stops if you turn round, footsteps in the next room or overhead, footsteps that answer yours a beat late, creaking boards, voices through a wall, distant children laughing, metal scraping on metal, a detuned music box that creeps closer and winds down, dissonant strings (tritones, clusters, a sliding cluster), a rising Shepard tone, and something circling you that goes silent when you look at it.
- **Takes over the whole mix:** a long silence broken by a sudden noise, sudden dropouts (sometimes stuttering), and after a shock the world goes underwater while a thin whine rings in and fades.
- **Your body:** heartbeat and breathing that follow threat, stamina and sprinting. In the silence you hear them.
- **A score that reacts:** a pad, a minor-second cluster, a quickening low pulse and a shriek fade in as `dress.danger` (or, in the manor mode, the nearest enemy) closes in.
- **Space:** reverb length follows where you are (huge in the room, long in the hall, almost none in the cramped corridor, vast in the odd-scale room). A limiter sits at the end of the chain.

Controls: **M** mutes. The title screen has a Sound panel with a volume slider and switches for sudden loud noises, voices, music, sub-bass and infrasound, and heartbeat. Choices are remembered. URL options: `?quiet` (no sudden loud noises, dropouts or ear-ringing), `?mute`, `?nosnd` (skip the director; the original ambience stays).

## Camera and framing (cinema.js)

The game places the camera as before; `cinema.js` then adds to it each frame, so what you can see and what can see you never depend on it.

- **Dutch angles:** the frame leans when fear spikes and in the odd-scale room, with a slow drift.
- **Handheld shake and breathing sway:** more when you run, tire or are afraid; head-bob adds a sideways sway; the camera rises and falls with your breath, in step with the breathing you hear.
- **Push-ins and the dolly zoom:** a slow creeping zoom that snaps back, and (after a bang, or when tension is high) a dolly pull-back or push-in with the field of view countering it so the middle of the picture holds still while the room stretches.
- **Restricted field of view:** it narrows with fear and tiredness, and per area (the cramped corridor is tighter, the odd-scale room wider).
- **Found footage:** a camcorder viewfinder (REC, battery, timecode, date, focus box, tracking band, autofocus hunting). By default it comes and goes; **V** cycles Now and then / Always / Never.
- **Long locked-off takes:** now and then, when you are calm in the main room, the view cuts to a fixed high corner camera for about 25 seconds and your controls lock. Space (or E / A) skips; **C** starts one on demand. Things in the room carry on as if you were still looking where you were, so watch the whole frame.
- **A thing at the edge of the frame:** a pale tall smear that holds itself just inside the dark edge of your view; if you turn to it, it slides away to the edge again. It only moves in jerks. In a locked-off take it stands at the far edge for a few seconds.

Title screen: a "Camera: what moves" panel switches each of these off (remembered). If your device asks for reduced motion, tilt, shake, sway and push-ins start off (`?cam` forces them on). `?nocam` turns the whole module off.

## Run locally

ES modules need a web server (opening `index.html` from disk will not work):

```
python3 -m http.server 8000
```

then open http://localhost:8000. WebGPU needs a recent Chrome, Edge, Safari or Firefox. Add `?webgl` to the URL to force the WebGL2 backend.

## Publish on GitHub Pages

Push this folder to the repo, then in **Settings > Pages** choose the `main` branch, root folder. No build step: Three.js is vendored in `vendor/`.

## Files

- `index.html`, `style.css`: page, HUD, menus
- `main.js`: renderer, map, player, enemies, game loop
- `fx.js`: colour grading and post-processing pass
- `dress.js`, `dress_tex.js`, `dress_things.js`: environment layer (wings, set dressing, weather, mirrors, doors)
- `cinema.js`: camera and framing effects, found-footage overlay, locked-off takes, the edge-of-frame figure
- `sound.js`: soundscape director (3D events, beds, score); `audio.js`: synth primitives and the output bus (reverb, muffle, dropout, limiter)
- `textures.js`: procedural textures (no image files)
- `audio.js`: procedural sound (no audio files)
- `vendor/`: Three.js r187 (`three.webgpu.js`, `three.core.js`, `three.tsl.js`) and its MIT license

## Test hooks

`?debug` skips pointer lock and `?manual` turns off the automatic render loop. `window.__rnn` exposes the game state for scripted tests.
