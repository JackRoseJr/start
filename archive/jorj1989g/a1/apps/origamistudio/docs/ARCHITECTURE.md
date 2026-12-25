# Origami Studio: architecture

Two halves, one source of truth.

    data/*.json, maps/*.json  (recipes)
          |                         |
          v                         v
    A) web app (stand-ins)    B) Blender scripts --> assets/*.glb + manifest.json
          ^                                               |
          +------- GLBs replace stand-ins when listed ----+

## App (no build step)
| File | Job |
|---|---|
| index.html, style.css | shell, big buttons |
| js/main.js | boot, tabs, touch routing, loop, autosave |
| js/state.js | project document, undo/redo, IndexedDB |
| js/engine.js | renderer, lights, camera, gestures |
| js/paper.js | paper material, textures, shape geometry |
| js/fold.js | flat-folding a square sheet |
| js/models.js | library, GLB loading, building creations, poses, bending |
| js/world.js | ground, sky, backdrop, light, weather |
| js/ui.js | buttons, trays, pickers, thumbnails |
| js/make.js, set.js, animate.js, share.js | the four modes |
| js/audio.js | built-in sounds, music, voice |
| js/tutorial.js | 5-step guide |
| js/menus.js, prefs.js | splash, start page, pause menu, settings, keys |
| js/move.js | arrow pad, arrow keys, R to snap |
| js/text.js | speech bubbles and captions |
| js/bricks.js | 500 brick models (25 families x 20), built when first used |
| js/demos.js | 100 3D demo movies (20 stories x 5 casts, 120 pictures) |
| js/flat/library.js | 1000 2D items as part recipes (no DOM) |
| js/flat/draw.js | canvas drawing, hit testing, little pictures |
| js/flat/studio.js | the 2D studio screen; its own saved project and undo |
| js/flat/demos.js | 60 2D stories and a demo per item |
| js/chrome.js | folding and hiding menus |
| js/export.js, mux.js | frame-by-frame rendering and MP4 / AVI / FLV writers |
| sw.js, manifest.webmanifest | offline install |

## Pipeline
| File | Job |
|---|---|
| tools/make_recipes.py | writes the recipe JSON (only needed to change recipes) |
| tools/paperlib.py | pure-Python shape maths shared by both builds |
| tools/build_assets.py | stock models -> GLB |
| tools/build_maps.py | scenery pieces and 50 terrains -> GLB |
| tools/export_for_origami_studio.py | export your own model from desktop Blender |

## Shared rules
- Units: Y up. Python converts to Blender's Z up when making meshes.
- A model is a list of named parts, each with a joint and a parent.
- Triangle budget: 1500 per model or piece, 3200 per terrain.
