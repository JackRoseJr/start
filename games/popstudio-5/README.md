# PopStudio05 Storybooks (web app)

200 pop-up storybooks that run in any modern browser. No build step, no server code.
Tap the glowing part to animate it, tap the arrow for the next page. Hold the gear for 2 seconds for grown-up options.

* Publish: push this folder to a GitHub repository, then **Settings > Pages > Deploy from a branch > main / (root)**
  (a workflow in `.github/workflows/pages.yml` also deploys it automatically). The site appears at
  `https://<you>.github.io/<repo>/`.
* Try locally: `python -m http.server 8000` in this folder, open http://localhost:8000
* Direct link to a story: `?book=51`
* Regenerate the data from the desktop project: `python tools/export_web.py`
