"""Builds every stock model as a clay GLB.

Run headless:
    blender --background --python-exit-code 1 --python tools/build_assets.py
Optional:  -- --only dog,cat   (build a few)

Reads models/recipes.json, writes assets/models/<id>.glb and the "models"
section of assets/manifest.json. Each movable part is its own named object with
its origin at the joint, parented like the recipe (body > head > ...).
"""
import json, os, sys, time, traceback

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
ROOT = os.path.normpath(os.path.join(HERE, ".."))

import bpy  # noqa: E402
import clay_blender as cb  # noqa: E402


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    only = None
    if "--only" in a:
        only = set(a[a.index("--only") + 1].split(","))
    return only


def update_manifest(section, entries):
    path = os.path.join(ROOT, "assets", "manifest.json")
    man = {"version": 1, "models": [], "maps": []}
    if os.path.exists(path):
        try:
            man.update(json.load(open(path)))
        except Exception:
            pass
    man[section] = entries
    man["version"] = 1
    man["blender"] = bpy.app.version_string
    man["built"] = time.strftime("%Y-%m-%d %H:%M:%S")
    man.pop("note", None)
    with open(path, "w") as f:
        json.dump(man, f, indent=1)


def main():
    only = args()
    data = json.load(open(os.path.join(ROOT, "models", "recipes.json")))
    budget = data.get("triBudget", 6000)
    out_dir = os.path.join(ROOT, "assets", "models")
    os.makedirs(out_dir, exist_ok=True)
    entries, errors = [], []
    print("Clay Studio: building %d models in Blender %s (budget %d triangles each)" % (len(data["models"]), bpy.app.version_string, budget))
    for m in data["models"]:
        if only and m["id"] not in only:
            continue
        try:
            cb.reset_scene()
            root, tris = cb.build_model(m, budget, seed=len(entries) * 3.1)
            if tris > budget:
                raise RuntimeError("%d triangles is over the budget of %d" % (tris, budget))
            path = os.path.join(out_dir, m["id"] + ".glb")
            cb.export_glb(path)
            if not os.path.exists(path) or os.path.getsize(path) < 200:
                raise RuntimeError("GLB was not written")
            entries.append({"id": m["id"], "name": m["name"], "cat": m["cat"], "file": "assets/models/%s.glb" % m["id"], "tris": tris})
            print("  OK   %-12s %5d tris  %6.1f KB" % (m["id"], tris, os.path.getsize(path) / 1024))
        except Exception as e:
            errors.append((m["id"], e))
            print("  FAIL %-12s %s" % (m["id"], e))
            traceback.print_exc()
    update_manifest("models", entries)
    print("Built %d models, %d failed." % (len(entries), len(errors)))
    if errors:
        print("\nERRORS:")
        for mid, e in errors:
            print("  %s: %s" % (mid, e))
        sys.exit(1)


if __name__ == "__main__":
    main()
