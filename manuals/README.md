# Instruction books

One booklet for each game and app. `index.html` shows them all, and `index.html?book=zuzu` opens one. Add `&page=5` for a page, or `&view=flow` for one long page with larger type.

| File | What it does |
| --- | --- |
| `books/*.txt` | The words of each booklet |
| `book.js` | Reads those files, lays out the pages and turns them |
| `book.css` | Paper, type and colors |
| `icons.js` | The drawings, by name |

Pages, page numbers and the contents list are worked out when a booklet opens. Controls, screenshots and captions come from `games.json`, so they stay up to date by themselves.

## Add one

1. Write `books/my-game.txt`.
2. Add `"manual": "manuals/books/my-game.txt"` to the game in `games.json`.

If the file is missing, the game gets a short booklet made from its library entry.

## How to write one

The settings come first, one on each line:

```
logo ZUZU // and the Wind-Up Isles
code zuzu
band #e2a33e
frame #4f8f7c
deep #1f5a4c
icon windkey
save The game saves by itself as you go.
warn Contains flashing light.
```

`/` in the logo starts a new line, and `//` starts the small line below it. `band` colors the cover, `frame` and `deep` the story pages. `save` is printed in red on page 1, `warn` in the box above it.

Then the pages. A plain line is a paragraph.

| Mark | What it makes |
| --- | --- |
| `= story Title` | Story pages in a colored frame |
| `= quest Title` | The cream page about the aim of the game |
| `# Title` | A numbered chapter |
| `## Title` | A black bar with a yellow square |
| `### Title` | A centered bar with yellow dots |
| `-- Title` | A heading between rules, for story pages |
| `" line` | A line of a quotation |
| `- text` | A bullet |
| `+ icon Name: text` | An item with a drawing and a red bar |
| `* icon Name: text` | The same with a black bar |
| `@ icon Name: text` | A character, with the name in blue |
| `! text` | A green note |
| `$ text` | A yellow box |
| `\| a \| b \|` | A table row. The first row is the heading |
| `fig 3` or `fig 3 right` | Screenshot 3, wide or beside the text. The first is 0 |
| `screen 0` | Screenshot 0 with numbered callouts |
| `1 50,12 Name: text` | A callout, at 50% across and 12% down |
| `controls` | The controller picture and the list of controls |
| `& Action: text` | A few more words about one of the controls |

In place of an icon name, `s3:50,40,20` cuts a square out of screenshot 3, centered at 50% across and 40% down and 20% wide.

Inside a line, `**bold**`, `_italic_`, `[A]` for a button and `{Space}` for a key.
