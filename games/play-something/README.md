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
| `covers.js` | Covers: a picture of the real game from `real/c/<id>.webp`, over a drawn label that shows if the picture is missing. Add one line to `C` and one picture for a new game |
| `deck3.js`, `index3.json` | The casino deck: faces, engraved backs. Court cards are in `real/courts.json` |
| `deck3.js`, `deck.js`: `skin()` | Every deck in "More decks and backgrounds" is printed from the same drawings in its own colours, with a back engraved from its own pattern, so all 61 work the same on the 3D table. `build.py` shares the sheet's lists as `__deckTH` and `__deckBG` |
| `table3d.js` | The 3D card table (WebGL2). It reads where every card, pile and chip sits on the page and draws it as a lit object, so game code and input stay as they are. Without WebGL2 the flat table shows. `window.__t3._()` lists what it sees |
| `jewel/` | Jewels Game, kept as source: `page.html`, `look.css`, `game.js` (rules, levels, controls) and `gems3d.js` (the cut stones, WebGL2). `build.py` packs them into the page. `tune.py` sets goals and moves for the 200 levels by letting a robot play them; run it after changing the rules |
| `mahjong/` | Mahjong Solitaire, kept as source: `page.html`, `look.css`, `game.js` (boards, rules, modes) and `tiles3d.js` (the tiles and table, WebGL2). `faces.py` draws the engraved faces into `real/mj-faces.webp` |
| `mancala/` | Mancala's page, `look.css` and `board3d.js` (the carved board and glass stones, WebGL2). The rules are in the page; `boards.js` decides where each stone rests |
| `board3d/` | The 3D table shared by Chess, Checkers and Chinese Checkers: `stage.js` (light, boards, pieces and marbles, WebGL2), `play.js` (reads the position from each game, moves the pieces, taps and dragging), `look.css`, and `pieces.py`, which models the chess set and the draughts into `real/ch-set.bin` and `real/ck-set.bin` |
| `blocks3d/` | Sudoku, Sudoku Shapes, Word Search, the 25 Brain Teasers, 15 board games, the 25 dice games, the 20 Reflex & Focus games, the 25 word games, 7 casino games and the 75 games of the Memory Lab, the Quiz Arcade and the Math Gym as real objects: `engine.js` (tiles, balls, rods, turned shapes, glass and light, WebGL2), `scenes.js` (what lies on the table in each puzzle) `boards.js` (the same for the board games) and `dice.js` (the Dice & Luck shelf) , `reflex.js` (the Reflex & Focus shelf), `words.js` (the Word Games shelf) , `casino.js` (Roulette, Craps, Sic Bo, Keno, Big Six Wheel, Bingo Rush, Scratch Cards), `mind.js` (the Memory Lab, and the parts shared with the next two), `quiz.js` and `maths.js`. `build.py` puts these eight into `scenes.js` and stores all of it once, as `gd__qb`; `real.js` loads it only into those 195 games |
| `chess/`, `checkers/`, `chinese/` | The pages of those three games: rules, computer player, menus |
| `arcade.js`, `atlas.json` | Realistic drawing for the 15 arcade games, using the sprite sheets in `real/` |
| `real.css`, `real.js` | Realistic materials for every table-top game: slate, felt, wood, steel, paper, dice, bulbs, keys |
| `panels.css` | Everything that opens on top of a game or the home screen, in walnut and brass: tool menus, sheets, dialogs, toasts, high scores. It goes into every page, so a new panel needs its colours here |
| `fx.js`, `fx.css` | In-game effects: particles, streaks, dice, roulette wheel, desktop sizing, number keys |
| `boards.js` | Board games in wood, stone, glass, chalk and paper, with moving pieces |
| `deck.js`, `glyphs.json` | The house deck: faces, court portraits, card backs, robot opponents, all drawn as vectors |
| `cards.js`, `cards.css` | Solitaire, card and casino-card tables, gliding cards, the Cards and table chooser |
| `patience.js`, `words.json` | Solitaire by hand: a tap never plays a card unless Tap to move is on (`deck.tapmove`). Golf, Aces Up, Pyramid, TriPeaks and Accordion only knew taps; `PICK` says what may be picked up there and where it may be dropped. `words.json` holds help texts that `build.py` changes inside the stored games |
| `menus/` | The look of every menu: `menus.css`, and the scripts that make its pictures in `real/u-*.webp`: `materials.py` (walnut, mahogany, leather, baize, paper, brushed brass) and `parts.py` (frame, buttons, wells, plates, label holders, shelf, rendered in Blender) |
| `slab.woff2` | Display font, a subset of Alfa Slab One (SIL Open Font License 1.1), renamed PS Slab |

 After editing, run `python3 src/build.py` to write them into `index.html`, then bump the version in `sw.js`.

## How the gems are drawn
Each cut stone in `src/jewel/gems3d.js` is a list of facet planes. When a level opens, a ray is traced through every pixel of every stone at the size it has on that screen (refraction, total internal reflection, distance travelled) and the result is kept in a texture. Each frame only looks up where the ray leaves the stone in a small lighting studio, so facets flash as the light moves and the picture is sharp on any screen. Polished domes, rocks, ore and dynamite are baked the same way as surfaces. Slow devices drop bloom, then samples, then resolution; without WebGL2, or with "3D gems" off, the drawn gems show. Nothing is downloaded for it except the cave backdrop (`real/jw-cave*.webp`, from `src/blender/cave.py`).

## How Mahjong and Mancala are drawn
`tiles3d.js` draws each tile as a rounded box in two materials, with its face pressed into the surface, and works out soft shadows from a height map of the whole stack. The camera is fixed so every tile stays under the finger that taps it. Settings: 3D tiles on or off, four tile backs, wood or cloth table.

`board3d.js` keeps the Mancala board as a height field cut from a solid block, so the wood grain runs through the hollows the way it does in real carving. Light bouncing in the hollows builds up over the first second or so. The stones are ray-traced glass. Both use the same quality steps as the gems: slow devices get fewer samples, then a lower resolution, and without WebGL2 the drawn boards show.

## How Chess, Checkers and Chinese Checkers are drawn
`pieces.py` turns the round parts of each piece from a profile and carves the rest (horse's head, mitre cut, battlements, coronet, cross) as solids, then stores how much sky every point sees. The boards, marble and wood are painted in the browser at the size the screen needs; the marbles are ray-traced glass.

While something moves, `stage.js` draws one quick frame at a time. When everything stands still it adds up 44 passes, each with the lamp, the sky and the camera moved a hair, which gives real soft shadows and smooth edges, and then stops drawing. Slow devices first draw moving frames smaller, then use fewer passes and a lower resolution. Without WebGL2, or with "3D pieces" off, the drawn boards show. The page's own squares lie unseen over the 3D board (`--lay`), so controllers and keyboards work as before.

`pieces.py` needs numpy, numba, scikit-image and bpy: `python3 src/board3d/pieces.py real`.

## How Sudoku, Word Search and the Brain Teasers are drawn
Each of these games still builds its own page after every move. `scenes.js` reads where the cells, keys and buttons are, and the game's own numbers, and lists the objects that should be there: `{k: name, x, y, w, d, h, m: material, c: colour, l: lettering, ...}`. `engine.js` keeps an object as long as its name stays in the list and glides it to its new place, size and colour, so a new game needs only a function in `SC`. The page's own drawing is made invisible but keeps every tap, drag and key press.

The camera looks straight down through a shifted lens. Whatever lies on the table is exactly where the page has it, and things with height show their fronts. Materials are painted by the graphics chip: wood, bone, stone, marble, glass, metal, brick, sand, bulbs, liquid. Numbers and letters are drawn once into a sheet and pressed into the tiles. Moving frames are quick; at rest 40 passes add up to soft shadows and smooth edges, and then drawing stops.

Slow devices get smaller moving frames, then fewer passes and a lower resolution, but never the drawn look: see below. That look shows only without WebGL2 and when "Real-life 3D" is off in a game's menu. On bigger screens `roomy()` tries a few board sizes and keeps the largest that fits.

## How the other board games are drawn
`boards.js` does the same for Tic-Tac-Toe Plus, Ultimate Tic-Tac-Toe, Four Drop, Disc Flip, Five in a Row, Dots & Boxes, Nine Men's Morris, Hex, Breakthrough, Fox & Geese, Snakes & Ladders, Nim Stones, Konane, Pentago and Property Tycoon. The first 14 used to paint a canvas on every frame. That canvas is now invisible and only takes the taps; a scene reads the position in `B.s` and lists the pieces. `aim()` stretches the canvas so that the board fills the table, and taps follow along.

`men()` gives every piece a name that stays with it from one position to the next, so moves, captures, undo and redo all glide. Pentago keeps each block's marbles in the block's own frame, so a turn carries them round. Pawns, draughtsmen, rings, cones, hexagons, houses and the holed plates of Four Drop are small meshes that `engine.js` builds when they are first needed.

## How the dice games are drawn
`dice.js` covers the whole Dice & Luck shelf. The pages still write their own text, buttons and panels; `row()` finds each die on the page, reads its number and lays a solid die there. The number is always the game's own. `W.tumble` is wrapped so that the result is drawn once and the dice then roll for about a second, instead of flickering through random faces. `rollKey()` decides which dice have to be thrown again, so held dice stay put.

Trays, plaques, chips, leather cups, the clipboard, beetles, the golf hole and the other props are lists of simple parts. `tagD()` names parts of the page before anything is measured, `DCSS` spaces them out for the trays, and `dfit()` scales the page until all of it fits, down on small phones and up on big screens.

## How the reflex games are drawn
`reflex.js` covers the Reflex & Focus shelf. These games are about speed, so the page's own parts still take every tap and the game's own clock decides. Things that change at once in the game (a lamp, a target, a flash of marbles) change at once on the table too: `rate:LIVE` skips the usual glide.

Aim Trainer, Beat Tapper, Stop the Line, Tower Stack and Lane Dodge move something on every frame. `FASTR` names the function that each of them calls per frame; `hookR()` wraps it, and the scene is laid out again straight after it, in well under a millisecond. Tower Stack and Lane Dodge used to paint a canvas, which is now invisible. Lane Dodge's road, its markings and the grass are drawn by the table shader (`scn.rd`), and night driving dims every light but the lamps (`scn.nt`).

A device that cannot keep these games smooth gets smaller pictures, sooner than in the puzzles (`scn.fast` in `engine.js`). The panes in Odd One Out give off exactly the colour the game asks for, so the lamp above the table never gives a tile away.

## How the word games and the casino games are drawn
`words.js` and `casino.js` work like the dice games. `kboard()` turns the on-screen keyboard into moulded caps, `letterT()` lays a tile where the page has a letter, `rackB()` and `typedL()` make the racks, and `wheel3()` builds any prize wheel from a list of sectors. The result is always the game's own: a wheel runs free while the game picks and then eases to a stop on what was picked. `LCSS` and `CCSS` space the page out for all this. They hold one layout for wide screens (board on the left, keyboard on the right), one for a phone held upright, and roulette has its layout stood on end there. Widths are given in `vw`, not `%`, because `dfit()` scales the page and a percentage would grow as the page shrinks.

A scene may add a class to a part of the page only with `tagC()`, which does nothing if the class is there already. Adding it again would wake the observer that redraws the scene, for ever.

## How the memory, quiz and math games are drawn
These 75 games come from two small engines in the pages: one shows something and then asks for it, the other asks questions with choices or a keypad. `mind.js` holds what they share: `scK()` opens a table and puts the prompt on a nameplate, `answers()`, `kpad()` and `typing()` draw the choices, the keypad and what has been typed, `fitT()` picks smaller letters when a word is too wide for its plate. `ask3()` in `quiz.js` calls one function per game that lays out the thing the question is about; `QH` holds how much room it gets, upright and beside the answers. `eqT()` sets any sum in digit tiles with brass signs.

Words, clock faces, maps, flags and rulers are not painted by the graphics chip: `ink()` lays them over the picture as SVG that darkens what is below it, so they are as sharp as the screen and still take the light and grain of the paper.

## How the menus are made
Every surface repeats without a seam and is shown at half its size or less, so it stays sharp on a 4K screen and on phones. Buttons, wells, plates, label holders and frames are `border-image` pictures made four times as large as they are shown: corners keep their shape, the middle stretches. `menus.css` names them once (`--k-wood`, `--k-brass`, `--k-well`, `--k-book`, ...) and then only says which part of a page gets which. It goes into the library page and into every game, after everything else.

To make the pictures again: `python3 src/menus/materials.py WORK`, then `pip install bpy` and `python3 src/menus/parts.py WORK OUT`. Copy `OUT/u-*.webp` to `real/`, and from WORK `walnut`, `leather`, `baize` and `paper` as `u-wall`, `u-hide`, `u-cloth` and `u-paper`. `u-back.webp` is the classic red back of `deck3.js` with a linen finish.

## Why a game stays in 3D
A browser allows only so many drawing surfaces at once and takes one away when there are too many, or when the device sleeps. Every engine here (`engine.js`, `stage.js`, `tiles3d.js`, `board3d.js`, `gems3d.js`, `table3d.js`) handles that the same way: `trouble()` steps the quality down, `revive()` asks for a new surface, again and again if it has to, and `retry` tries later if none was to be had at the start. `window.__ctx()` in `early.js` first asks for a fast surface and takes a slow one if there is no other. A game that is put away gives its surface back after half a second and gets it again when it returns.

The page itself starts in the new look (`<html class="ps2">`), and the splash stays until the home screen is ready, so the old home screen cannot flash by on a slow line. `sw.js` asks the network for the page first and uses the stored copy only when offline or after 4 seconds, and an open home screen that nobody has touched reloads itself after an update.

## Pictures for the realistic look
`real/` holds the sprite sheets (`a-*`), landscapes (`b-*`), surfaces (`t-*`), single objects (`s-*`), menu pictures (`u-*`), flags and maps (`k-*`) and game covers (`c/`). If they cannot load, each game falls back to its drawn look. The Blender and packing scripts that made them are in `src/blender/`. They read and write a work folder at `/home/claude/work`; change that path to run them elsewhere. A new file in `real/` also needs adding to the offline list in `sw.js`.
