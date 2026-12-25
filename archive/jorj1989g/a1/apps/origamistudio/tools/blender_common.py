"""Blender helpers shared by build_assets.py and build_maps.py."""
import json
import math
import os
import random

import bpy

import paperlib

ASSETS = os.path.join(paperlib.ROOT, "assets")


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def paper_material():
    """Matte paper: the base colour comes from the vertex colours."""
    mat = bpy.data.materials.new("Paper")
    if mat.node_tree is None:
        mat.use_nodes = True
    nodes = mat.node_tree.nodes
    bsdf = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Roughness"].default_value = 0.95
    bsdf.inputs["Metallic"].default_value = 0.0
    attr = nodes.new("ShaderNodeVertexColor")
    attr.layer_name = "Color"
    mat.node_tree.links.new(attr.outputs["Color"], bsdf.inputs["Base Color"])
    return mat


def to_blender(p):
    """Y-up recipe space to Blender's Z-up space."""
    return (p[0], -p[2], p[1])


def crumple(p, amount):
    """Tiny lumps that depend only on position, so shared corners stay joined."""
    x, y, z = p
    return (x + amount * math.sin(y * 17.3 + z * 11.1),
            y + amount * math.sin(z * 13.7 + x * 19.9),
            z + amount * math.sin(x * 15.1 + y * 23.3))


def mesh_object(name, tris, colors, material, origin=(0, 0, 0)):
    """tris: list of 3 points (recipe space). colors: one linear RGB per tri."""
    verts, faces = [], []
    for tri in tris:
        base = len(verts)
        for p in tri:
            verts.append(to_blender((p[0] - origin[0], p[1] - origin[1], p[2] - origin[2])))
        faces.append((base, base + 1, base + 2))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    attr = mesh.color_attributes.new(name="Color", type="FLOAT_COLOR", domain="CORNER")
    for f, rgb in enumerate(colors):
        for k in range(3):
            attr.data[f * 3 + k].color = (rgb[0], rgb[1], rgb[2], 1.0)
    mesh.color_attributes.active_color_index = 0
    mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def shade(rgb, rng):
    k = rng.uniform(0.9, 1.06)
    return tuple(min(1.0, c * k) for c in rgb)


def build_model(recipe):
    """Creates one object per named part, origin at the joint, parented."""
    material = paper_material()
    rng = random.Random(recipe["id"])
    objects, joints, total = {}, {}, 0
    for part in recipe["parts"]:
        tris, colors = [], []
        for shape in part["s"]:
            color, shape_tris = paperlib.shape_tris(shape)
            rgb = paperlib.hex_to_linear(color)
            face_rgb = shade(rgb, rng)
            for tri in shape_tris:
                tris.append([crumple(p, 0.006) for p in tri])
                colors.append(face_rgb)
                face_rgb = shade(rgb, rng)
        total += len(tris)
        obj = mesh_object(part["n"], tris, colors, material, origin=part["j"])
        obj["part"] = part["n"]
        obj["order"] = len(objects)
        parent = part["p"]
        if parent:
            obj.parent = objects[parent]
            local = [part["j"][i] - joints[parent][i] for i in range(3)]
        else:
            local = part["j"]
        obj.location = to_blender(local)
        objects[part["n"]] = obj
        joints[part["n"]] = part["j"]
    if total > paperlib.MODEL_BUDGET:
        raise RuntimeError("%s has %d triangles (budget %d)" % (recipe["id"], total, paperlib.MODEL_BUDGET))
    return total


def export_glb(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_yup=True,
                              export_apply=True, export_extras=True, export_animations=False)
    if not os.path.isfile(path) or os.path.getsize(path) < 100:
        raise RuntimeError("export failed: " + path)


def update_manifest(section, entries):
    path = os.path.join(ASSETS, "manifest.json")
    data = {"version": 1, "models": {}, "pieces": {}, "terrain": {}}
    if os.path.isfile(path):
        with open(path) as f:
            data.update(json.load(f))
    data[section] = entries
    os.makedirs(ASSETS, exist_ok=True)
    with open(path, "w") as f:
        json.dump(data, f, indent=1, sort_keys=True)
        f.write("\n")
