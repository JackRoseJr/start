# Clay Studio — architecture

Two halves that share one set of data recipes.

```
models/recipes.json   one recipe per stock model (a tree of named clay parts)
maps/index.json       list of the 50 default maps
maps/<id>.json        one recipe per map (ground, sky, light, weather, props)
        │                                   │
        ▼                                   ▼
 THE APP (js/)                       THE BLENDER PIPELINE (tools/)
 builds stand-in clay models         build_assets.py  -> assets/models/<id>.glb
 and ground from the same            build_maps.py    -> assets/maps/<id>_ground.glb
 recipes, in code, instantly.        both write       -> assets/manifest.json
        │                                   │
        └──────── reads assets/manifest.json ┘
          if a GLB is listed, it replaces the stand-in automatically
```

Because the stand-ins and the GLBs come from the same recipe, part names,
joint positions and hierarchy are identical, so saved poses and movies work
with either.

## Recipe part format

```json
{"n":"armL","s":"sausage","p":[-0.2,0.34,0],"o":[0,-0.14,0],"z":[0.1,0.32,0.1],
 "r":[0,0,0],"c":"#e04040","k":[ ...child parts... ]}
```
* `n` name (unique in the model), `s` shape: ball, sausage, slab, cone, ring, cyl
* `p` joint position relative to the parent joint (the object origin = the joint)
* `o` offset of the clay shape's centre from the joint, `z` full size x/y/z,
  `r` rotation of the shape in degrees, `c` colour, `k` children.

## App files (plain ES modules, no build step)

| file | job |
|---|---|
| index.html | shell, import map, tab bar |
| css/app.css | big-button kid UI, portrait first |
| js/main.js | boot, tabs, toasts, project state |
| js/three-loader.js | loads vendored Three.js + GLTF addons |
| js/clay.js | clay material (fingerprints, dents, 12 fps wobble), lights, renderer |
| js/stage.js | scene, camera, one/two-finger touch controls, picking, render loop |
| js/shapes.js | clay primitives (ball, sausage, slab, cone, ring, cyl) |
| js/models.js | recipe → stand-in model, manifest + GLB loading, serialise/deserialise |
| js/terrain.js | ground height functions (mirrored in tools/build_maps.py) |
| js/world.js | map building: ground, sky, time of day, light, weather, props |
| js/sculpt.js | Push / Pull / Smooth / Pinch / Flatten brushes with mirror |
| js/make.js | MAKE mode |
| js/set.js | SET mode |
| js/animate.js | ANIMATE mode: snap, onion skin, frame strip, shots, magic in-between |
| js/audio.js | Web Audio sounds, music loops, voice recording |
| js/share.js | SHARE mode: play, video, picture, GLB in/out, project file |
| js/store.js | IndexedDB: autosave, My Clay Box, My Maps |
| js/history.js | 60-step undo/redo of the whole project |
| js/tutorial.js | 5-step pointing-hand guide |
| js/ui.js | buttons, sheets, palette, toasts |
| sw.js, manifest.webmanifest | offline PWA |

## Pipeline files

| file | job |
|---|---|
| tools/make_recipes.py | writes models/recipes.json (source of the 70+ stock models) |
| tools/make_maps.py | writes maps/*.json (the 50 maps) |
| tools/clay_mesh.py | pure-Python clay mesh maker shared by the two Blender scripts |
| tools/build_assets.py | headless Blender: recipes → GLB models |
| tools/build_maps.py | headless Blender: map recipes → GLB ground pieces |
| tools/export_for_clay_studio.py | run inside desktop Blender to export your own model |
| tools/fetch_vendor.sh / .bat | downloads the pinned Three.js into vendor/ |
| .github/workflows/build.yml | Blender build + vendor + publish to GitHub Pages |
