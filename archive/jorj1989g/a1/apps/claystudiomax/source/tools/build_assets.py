"""Build every stock clay model as a GLB file.

Run:  blender --background --python-exit-code 1 --python tools/build_assets.py

Reads data/models.json, writes assets/models/<name>.glb and lists them in
assets/manifest.json. The web app loads these in place of its built-in stand-ins.
The manifest is only written at the very end, so a failed run leaves the app
on its stand-in models instead of half a set.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clay_common as cc  # noqa: E402


def main():
    models = cc.load("models.json")
    listed = {}
    for model in models:
        cc.reset()
        objs = cc.build_model(model)
        tris = cc.triangles(objs)
        if tris > cc.TRIANGLE_BUDGET:
            raise SystemExit("%s has %d triangles, over the budget of %d" % (model["name"], tris, cc.TRIANGLE_BUDGET))
        rel = "assets/models/%s.glb" % cc.slug(model["name"])
        cc.export_glb(os.path.join(cc.ROOT, rel), objs)
        listed[model["name"]] = rel
        print("built %-14s %2d pieces %6d triangles" % (model["name"], len(objs), tris))
    manifest = cc.read_manifest()
    manifest["models"] = listed
    cc.write_manifest(manifest)
    print("Done: %d models" % len(listed))


main()
