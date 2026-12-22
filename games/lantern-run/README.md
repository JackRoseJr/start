# Lantern Run  v1.0

A 16-bit pixel platformer in a single HTML file. Play Wick the lamplighter, relight five Beacons and bring colour back to the realm.

- 20 levels in 5 overworlds, 5 bosses, a bonus stage, animated cutscenes, a Theater to replay them, and credits
- Keyboard, gamepad or touch. Remappable keys, assist options, hard mode after the first clear
- 99 art styles to pick from on the title menu (STYLE)
- Progress is saved in the browser (localStorage). The game still runs if storage is blocked, it just will not save

## Controls
Arrow keys move, Z jump, X flare, Left Shift run, Esc or P pause, F fullscreen. Keys can be remapped in OPTIONS. Gamepad: A/B and the d-pad or stick. On touch screens the on-screen buttons appear automatically.

## Build
`python3 build.py` joins the source files into `index.html`. `node test/<name>.mjs` runs a test, and `node test/bot.mjs 0 1 2 ...` plays levels with the test bot. `node test/record.mjs` records a full playthrough as PNG frames.

## Credits and licence
Code and art for Lantern Run were made with Claude. The 99 style palettes are adapted from the STYLE.md and DEMO.md docs of Lemo-Opuscar by Lemomo (LemoLab), https://github.com/lemomo-ai/lemo-opuscar, licensed CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/). Only colours and effect settings were taken, and they were changed. Because of the NC term, a commercial release of the game with the style picker needs a commercial licence from LemoLab, or the style picker has to be removed. Music and sound are synthesised live in the browser and are original.
