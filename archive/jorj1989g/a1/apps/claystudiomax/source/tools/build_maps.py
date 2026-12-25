"""Build each of the 50 default maps as a complete GLB scene (ground plus every prop).

Run:  blender --background --python-exit-code 1 --python tools/build_maps.py

Reads data/maps.json and data/models.json, writes assets/maps/<id>-<name>.glb and
lists them under "maps" in assets/manifest.json. These files are for opening a
whole set in desktop Blender (File > Import > glTF). The web app itself builds
its maps from the same recipes so that every hill and prop stays editable.
"""
import os
import sys

import bmesh
import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clay_common as cc  # noqa: E402

GRID, SIZE = 48, 64.0


def build_ground(m):
    bm = bmesh.new()
    verts = []
    for iz in range(GRID + 1):
        for ix in range(GRID + 1):
            x = (ix / GRID - 0.5) * SIZE
            z = (iz / GRID - 0.5) * SIZE
            verts.append(bm.verts.new((x, cc.hill_height(x, z, m["amp"], m["seed"]), z)))
    w = GRID + 1
    for iz in range(GRID):
        for ix in range(GRID):
            a = verts[iz * w + ix]
            bm.faces.new((a, verts[(iz + 1) * w + ix], verts[(iz + 1) * w + ix + 1], verts[iz * w + ix + 1]))
    bm.normal_update()
    mesh = bpy.data.meshes.new("Ground")
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.materials.append(cc.material(m["ground"]))
    ob = bpy.data.objects.new("Ground", mesh)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def main():
    models = {m["name"]: m for m in cc.load("models.json")}
    listed = {}
    for m in cc.load("maps.json"):
        cc.reset()
        objs = [build_ground(m)]
        for prop in m["props"]:
            h = cc.hill_height(prop["x"], prop["z"], m["amp"], m["seed"])
            objs += cc.build_model(models[prop["m"]], prop["x"], prop["z"], h, prop["s"], prop["r"])
        rel = "assets/maps/%02d-%s.glb" % (m["id"], cc.slug(m["name"]))
        cc.export_glb(os.path.join(cc.ROOT, rel), objs)
        listed[m["name"]] = rel
        print("built map %2d %-18s %3d props" % (m["id"], m["name"], len(m["props"])))
    manifest = cc.read_manifest()
    manifest["maps"] = listed
    cc.write_manifest(manifest)
    print("Done: %d maps" % len(listed))


main()
