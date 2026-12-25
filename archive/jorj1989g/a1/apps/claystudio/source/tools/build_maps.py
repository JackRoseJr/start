"""Builds the terrain and prop pieces for all 50 maps.

Run headless (after build_assets.py):
    blender --background --python-exit-code 1 --python tools/build_maps.py
Optional:  -- --only farm,moon     -- --no-scenes  (skip the full scene files)

For every maps/<id>.json it writes:
  assets/maps/<id>_ground.glb   the clay ground (a 49x49 grid the app can sculpt;
                                 replaces the app's stand-in ground)
  assets/maps/<id>_scene.glb    ground + every prop placed, for opening the whole
                                 set in Blender
and the "maps" section of assets/manifest.json.
"""
import json, math, os, sys, time, traceback

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
ROOT = os.path.normpath(os.path.join(HERE, ".."))

import bpy  # noqa: E402
import clay_blender as cb  # noqa: E402
import clay_mesh as cm  # noqa: E402
from terrain import height, GROUND_SIZE, GROUND_SEGS  # noqa: E402
from build_assets import update_manifest  # noqa: E402

PROP_BUDGET = 1500  # props are seen from further away: fewer triangles each


def args():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    only = set(a[a.index("--only") + 1].split(",")) if "--only" in a else None
    return only, "--no-scenes" in a


def ground_mesh(g):
    """Same vertex grid and order as the app (PlaneGeometry rotated flat)."""
    n = GROUND_SEGS
    step = GROUND_SIZE / n
    verts = []
    for j in range(n + 1):
        for i in range(n + 1):
            x = i * step - GROUND_SIZE / 2
            z = j * step - GROUND_SIZE / 2
            y = height(g["kind"], x, z, g["seed"])
            y += (cm.noise3(x * 1.7, z * 1.7, g["seed"]) - 0.5) * 0.03  # a little hand-made lumpiness
            verts.append((x, y, z))
    faces = []
    for j in range(n):
        for i in range(n):
            a = j * (n + 1) + i
            faces.append((a, a + n + 1, a + n + 2, a + 1))  # counter-clockwise seen from above (+Y)
    shade = [0.9 + 0.1 * cm.noise3(x * 2, y * 2, z * 2) for x, y, z in verts]
    return verts, faces, shade


def build_ground(rec, coll):
    v, f, shade = ground_mesh(rec["ground"])
    ob = bpy.data.objects.new("ground", cb.make_mesh("ground", v, f, shade, rec["ground"]["color"]))
    coll.objects.link(ob)
    return ob


def build_water(rec, coll):
    w = rec.get("water")
    if not w:
        return
    s = GROUND_SIZE * 1.5
    v = [(-s, w["y"], -s), (s, w["y"], -s), (s, w["y"], s), (-s, w["y"], s)]
    ob = bpy.data.objects.new("water", cb.make_mesh("water", v, [(0, 3, 2, 1)], None, w["color"]))
    coll.objects.link(ob)


def main():
    only, no_scenes = args()
    recipes = {m["id"]: m for m in json.load(open(os.path.join(ROOT, "models", "recipes.json")))["models"]}
    index = json.load(open(os.path.join(ROOT, "maps", "index.json")))["maps"]
    out_dir = os.path.join(ROOT, "assets", "maps")
    os.makedirs(out_dir, exist_ok=True)
    entries, errors = [], []
    print("Clay Studio: building %d maps in Blender %s" % (len(index), bpy.app.version_string))
    for mi in index:
        mid = mi["id"]
        if only and mid not in only:
            continue
        try:
            rec = json.load(open(os.path.join(ROOT, "maps", mid + ".json")))
            # 1) ground on its own (the app loads this one)
            cb.reset_scene()
            coll = bpy.context.scene.collection
            build_ground(rec, coll)
            gpath = os.path.join(out_dir, mid + "_ground.glb")
            cb.export_glb(gpath)
            entry = {"id": mid, "name": rec["name"], "ground": "assets/maps/%s_ground.glb" % mid}
            # 2) the whole set with props, for Blender users
            if not no_scenes:
                cb.reset_scene()
                coll = bpy.context.scene.collection
                build_ground(rec, coll)
                build_water(rec, coll)
                tris = 0
                for k, p in enumerate(rec["props"]):
                    m = recipes.get(p["m"])
                    if not m:
                        raise RuntimeError("map uses unknown model '%s'" % p["m"])
                    y = height(rec["ground"]["kind"], p["x"], p["z"], rec["ground"]["seed"]) + p.get("y", 0)
                    _, t = cb.build_model(m, PROP_BUDGET, offset=(p["x"], y, p["z"]),
                                          rot_y_deg=p.get("ry", 0), scale=p.get("s", 1), seed=k * 0.7)
                    tris += t
                spath = os.path.join(out_dir, mid + "_scene.glb")
                cb.export_glb(spath)
                entry["scene"] = "assets/maps/%s_scene.glb" % mid
                entry["sceneTris"] = tris
            entries.append(entry)
            print("  OK   %-14s props %2d" % (mid, len(rec["props"])))
        except Exception as e:
            errors.append((mid, e))
            print("  FAIL %-14s %s" % (mid, e))
            traceback.print_exc()
    update_manifest("maps", entries)
    print("Built %d maps, %d failed." % (len(entries), len(errors)))
    if errors:
        print("\nERRORS:")
        for mid, e in errors:
            print("  %s: %s" % (mid, e))
        sys.exit(1)


if __name__ == "__main__":
    main()
