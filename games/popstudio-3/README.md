# PopStudio03 Storybooks (web app)

245 animated 3D pop-up books that run in the browser. There are nursery rhymes, fairy tales, Christmas stories,
funny stories, spooky-but-kind stories and learning stories. Pick a book, then tap where the hand points to open
the cover, turn the pages and work each pull-tab, wheel, flap and pop-up. Each story is read aloud with music and
paper sounds.

Everything is drawn in code: three.js geometry for the paper mechanics, and vector illustrations redrawn on canvas.
There are no image or video assets beyond the app icon. This is the web edition of **PopStudio03**.

## Publish on GitHub Pages
1. Create a new repository (for example `PopStudio03-Web`) and upload the contents of this folder to the root of the `main` branch.
2. In the repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/pages.yml`) deploys on every push to `main`. Your site is
   `https://<your-user>.github.io/<repo>/`.

(You can also choose **Deploy from a branch → main / root**, since the site is static and `.nojekyll` is included.)

## Run on Windows without installing anything
Double-click **`START_HERE_WEB.bat`**, then choose **1** to play in a window or **2** to play full screen. A tiny
local server (PowerShell, no admin rights) opens the books in Edge or Chrome and closes itself when you're done.

## Run anywhere else
Serve this folder with any static server, for example `python -m http.server 8000`, then open
`http://localhost:8000/`. Opening `index.html` straight from disk won't work, because browsers block ES modules
from `file://`.

## Grown-ups' settings
Press and hold the **gear** (top right) for about a second. You can set the voice and speed, turn music and sounds
on or off, turn on "play by itself", choose the picture quality, and **record this book** to a WebM video.

## Browser support
Current Edge, Chrome, Firefox and Safari need WebGL 2. Narration uses the browser's built-in speech voices.

## Licence
Code and books: MIT (see `LICENSE`). three.js r170: MIT, © three.js authors (`vendor/three/LICENSE`).
