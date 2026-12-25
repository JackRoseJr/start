# How Glazewick's pictures were made

Every picture in `../img/` was modelled and path-traced for the game with Blender's Cycles renderer, driven from Python.

```
pip install bpy fonttools brotli opencv-python pillow
python3 render.py          # every sprite, scene and colouring page, into renders/ (hours on a small computer)
python3 cover.py 1200 1800 20
python3 pack.py            # crops, glows, line art and WebP files, into ../img/
```

| File | What it holds |
| --- | --- |
| `lib.py` | Shapes, materials, lights and the renderer |
| `cast.py` | Tansy, Bodge and Quill |
| `things.py` | The stamps |
| `gear.py` | Tools, the kiln, glow-bugs, soot-moths and bosses |
| `scenes.py` | The studio, the three arcade places, the bench and the five colouring pages |

The colouring pages are drawn from the same models: `idpass` paints every part a flat colour, and `pack.py` inks the edges between them.
