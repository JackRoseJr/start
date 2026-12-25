"""Builds scenery pieces and one terrain per map in maps/*.json.

    blender --background --factory-startup --python-exit-code 1 --python tools/build_maps.py
"""
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import blender_common as common  # noqa: E402
import paperlib  # noqa: E402


def terrain_tris(ground):
    """Same grid, heights and colour pattern as js/world.js."""
    n, size = paperlib.GROUND_CELLS, paperlib.GROUND_SIZE
    shape, seed = ground["shape"], ground["seed"]
    c1 = paperlib.hex_to_linear(ground["color"])
    c2 = paperlib.hex_to_linear(ground["color2"])
    rng = random.Random(seed)

    def point(i, j):
        x, z = -size / 2 + size * i / n, -size / 2 + size * j / n
        return (x, paperlib.ground_height(shape, seed, x, z), z)

    tris, colors = [], []
    for j in range(n):
        for i in range(n):
            a, b, c, d = point(i, j), point(i, j + 1), point(i + 1, j + 1), point(i + 1, j)
            pair = [(a, b, c), (a, c, d)] if (i + j) % 2 else [(a, b, d), (b, c, d)]
            for tri in pair:
                if shape == "checker":
                    base = c1 if (i // 3 + j // 3) % 2 else c2
                else:
                    base = c2 if rng.random() < 0.22 else c1
                tris.append(tri)
                colors.append(common.shade(base, rng))
    return tris, colors


def main():
    pieces = paperlib.load_json("data", "pieces.json")
    piece_entries = {}
    for recipe in pieces:
        common.reset()
        count = common.build_model(recipe)
        rel = "pieces/%s.glb" % recipe["id"]
        common.export_glb(os.path.join(common.ASSETS, rel))
        piece_entries[recipe["id"]] = rel
        print("[maps] piece %s (%d triangles)" % (recipe["id"], count), flush=True)
    common.update_manifest("pieces", piece_entries)

    ids = paperlib.load_json("maps", "index.json")
    terrain = {}
    for k, map_id in enumerate(ids, 1):
        recipe = paperlib.load_json("maps", map_id + ".json")
        common.reset()
        tris, colors = terrain_tris(recipe["ground"])
        if len(tris) > paperlib.TERRAIN_BUDGET:
            raise RuntimeError("%s terrain is over budget" % map_id)
        common.mesh_object("ground", tris, colors, common.paper_material())
        rel = "terrain/%s.glb" % map_id
        common.export_glb(os.path.join(common.ASSETS, rel))
        terrain[map_id] = rel
        print("[maps] terrain %d/%d %s" % (k, len(ids), map_id), flush=True)
    common.update_manifest("terrain", terrain)
    print("[maps] done: %d pieces, %d terrains" % (len(piece_entries), len(terrain)))


main()
