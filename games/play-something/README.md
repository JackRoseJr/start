# PlaySomething!

263 card, casino, puzzle, word and arcade games in one offline page. No sign-up, no ads, no tracking: saves stay on the device.

## Updating the games
Replace `index.html` with the new build, then bump the version in `sw.js` and `VERSION` in `index.html`.

## Card Room theme
In-game design for the Solitaire, Poker and Blackjack games. Source lives in `theme-src/` (`theme.css`, `theme.js`, subsetted fonts). After editing it, run `python3 theme-src/build.py` to write it into `index.html`, then bump the version in `sw.js`.

## Shared improvement layer
Everything shared by the games and the home screen lives in `src/`:

| Files | What they do |
|---|---|
| `store.js`, `early.js`, `game.js`, `game.css`, `hub.js` | Accessibility, layout and robustness fixes |
| `home.js`, `home.css` | Home screen: deal me three, daily quests, levels, shelves, search |
| `covers.js` | Cover art for every game, drawn in code. Add one line to `C` for a new game |
| `fx.js`, `fx.css` | In-game effects: particles, streaks, dice, roulette wheel, desktop sizing, number keys |
| `boards.js` | Board games in wood, stone, glass, chalk and paper, with moving pieces |
| `deck.js`, `glyphs.json` | The house deck: faces, court portraits, card backs, robot opponents, all drawn as vectors |
| `cards.js`, `cards.css` | Solitaire, card and casino-card tables, gliding cards, the Cards and table chooser |
| `slab.woff2` | Display font, a subset of Alfa Slab One (SIL Open Font License 1.1), renamed PS Slab |

 After editing, run `python3 src/build.py` to write them into `index.html`, then bump the version in `sw.js`.
