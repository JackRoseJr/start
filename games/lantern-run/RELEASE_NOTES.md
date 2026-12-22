# Lantern Run v1.0 - release notes

## What is in the release
- 20 levels in 5 overworlds, 5 bosses, a bonus stage, 13 animated cutscenes with a Theater to replay them, credits and a sequel teaser
- Hard mode after the first clear, records, medals, secret warp rooms, trail colours and a rainbow trail
- Keyboard, gamepad and touch controls, remappable keys, assist and timer options
- 99 art styles from the title menu (STYLE), saved between sessions
- One self-contained HTML file (about 284 KB), no downloads, no network use

## Final-pass changes
- Crash recovery: an unexpected error now returns to the title screen with a message instead of freezing
- F toggles fullscreen, the right-click menu is blocked in the game
- Version number on the title screen, page description, theme colour, favicon, noscript message, canvas label
- Game boots and runs with browser storage blocked (progress just will not save)
- Credits now carry the Lemo-Opuscar attribution for the style palettes

## Tested
- 22 automated UI tests (menus, options, maps, touch layouts, timers, warp rooms, enemies, story, styles, performance, release checks), all passing
- Test bot clears all 21 levels and all 5 bosses with no invulnerability
- Full title-to-credits run on the release build completes with no script errors
- Rendering costs about 0.6 ms per frame, 1.7 ms with a style applied

## Not tested
- Real devices: phones, tablets, physical gamepads. Touch was tested only through emulated layouts
- Audio by ear. The audio code runs without errors but nobody listened to it
- Browsers other than Chrome
- Human difficulty. The bot is not a person, so balance is untested (level 13 cost the bot 4 lives)
- The debug overlay, boss slow-motion and hard-mode toggle were never checked visually

## Licence note
The 99 style palettes are adapted from Lemo-Opuscar docs (CC BY-NC 4.0, Lemomo / LemoLab). Free, non-commercial release needs only the credit that is in place. For commercial release, get a licence (lemomo.studio@gmail.com) or remove the style picker.
