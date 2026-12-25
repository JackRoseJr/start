# Tests (not published to the site)

* `python3 tests/ui_test.py` — headless Chrome walks through all four modes on a phone-sized screen
  (tutorial, add, snap, undo/redo, magic, Make tools, Clay Box, 50 maps, sky, save map, Share, autosave reload)
  and checks every button is at least 56px. Uses `tests/three_stub.js` in place of Three.js, so no 3D is drawn.
* `python3 tests/shader_test.py` — compiles the clay and sky shader code on real WebGL2.
* `PYTHONPATH=<folder with a fake bpy.py> python3 tools/build_assets.py` — dry run of the pipeline maths.
* `python3 tests/export_test.py` — makes a real AVI and FLV in Chrome; check them with `ffprobe /tmp/clay_test.avi`.
