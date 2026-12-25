"""Builds every stock model in data/models.json to assets/models/*.glb.

    blender --background --factory-startup --python-exit-code 1 --python tools/build_assets.py
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import blender_common as common  # noqa: E402
import paperlib  # noqa: E402


def main():
    recipes = paperlib.load_json("data", "models.json")
    entries = {}
    for i, recipe in enumerate(recipes, 1):
        common.reset()
        count = common.build_model(recipe)
        rel = "models/%s.glb" % recipe["id"]
        common.export_glb(os.path.join(common.ASSETS, rel))
        entries[recipe["id"]] = rel
        print("[assets] %d/%d %s (%d triangles)" % (i, len(recipes), recipe["id"], count), flush=True)
    common.update_manifest("models", entries)
    print("[assets] done: %d models" % len(entries))


main()
