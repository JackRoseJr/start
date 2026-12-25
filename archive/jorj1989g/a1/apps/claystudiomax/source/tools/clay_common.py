"""Shared helpers for the Clay Studio Blender scripts.

Everything is built in the web app's own coordinates (Y is up) and exported with
export_yup=False, so the numbers in the GLB files match data/models.json exactly.
Blender's own importer then turns the files upright when a person opens them.
"""
import json
import math
import os

import bmesh
import bpy
from mathutils import Matrix, Quaternion, Vector, noise

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TRIANGLE_BUDGET = 25000  # per model, so phones stay fast

_materials = {}
_meshes = {}


def load(name):
    with open(os.path.join(ROOT, "data", name), encoding="utf-8") as f:
        return json.load(f)


def slug(name):
    return name.lower().replace(" ", "-")


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _materials.clear()
    _meshes.clear()


def material(hex_color):
    if hex_color not in _materials:
        mat = bpy.data.materials.new("clay " + hex_color)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes.get("Principled BSDF")
        rgb = [pow(int(hex_color[i:i + 2], 16) / 255.0, 2.2) for i in (1, 3, 5)]
        bsdf.inputs["Base Color"].default_value = (rgb[0], rgb[1], rgb[2], 1.0)
        bsdf.inputs["Roughness"].default_value = 0.9
        bsdf.inputs["Metallic"].default_value = 0.0
        _materials[hex_color] = mat
    return _materials[hex_color]


def _z_to_y(bm):
    bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(-math.pi / 2, 3, "X"), verts=bm.verts[:])


def _ring(bm, big=0.36, small=0.14, seg=24, tube=12):
    verts = []
    for i in range(seg):
        a = i / seg * math.tau
        for j in range(tube):
            b = j / tube * math.tau
            k = big + small * math.cos(b)
            verts.append(bm.verts.new((math.cos(a) * k, small * math.sin(b), math.sin(a) * k)))
    for i in range(seg):
        for j in range(tube):
            a = verts[i * tube + j]
            b = verts[((i + 1) % seg) * tube + j]
            c = verts[((i + 1) % seg) * tube + (j + 1) % tube]
            d = verts[i * tube + (j + 1) % tube]
            bm.faces.new((a, d, c, b))


def shape_mesh(shape, size, off, color):
    """One clay piece as mesh data, with size and offset baked in."""
    key = (shape, tuple(size), tuple(off), color)
    if key in _meshes:
        return _meshes[key]
    bm = bmesh.new()
    if shape in ("ball", "dot"):
        bmesh.ops.create_icosphere(bm, subdivisions=3 if shape == "ball" else 2, radius=0.5)
    elif shape == "sausage":
        bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=0.25)
        _z_to_y(bm)
        for v in bm.verts:
            if v.co.y > 1e-5:
                v.co.y += 0.25
            elif v.co.y < -1e-5:
                v.co.y -= 0.25
    elif shape in ("block", "slab"):
        bmesh.ops.create_cube(bm, size=1.0)
        if shape == "slab":
            for v in bm.verts:
                v.co.y *= 0.3
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=0.14 if shape == "block" else 0.1, segments=4, profile=0.5, affect="EDGES")
    elif shape == "cone":
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=24, radius1=0.5, radius2=0.05, depth=1.0)
        _z_to_y(bm)
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=0.04, segments=3, profile=0.5, affect="EDGES", clamp_overlap=True)
    elif shape == "ring":
        _ring(bm)
    else:
        raise ValueError("unknown clay shape: " + shape)

    for v in bm.verts:
        v.co = Vector((v.co.x * size[0] + off[0], v.co.y * size[1] + off[1], v.co.z * size[2] + off[2]))
    # the clay finish: soft lumps so nothing looks machine-made
    bm.normal_update()
    for v in bm.verts:
        v.co += v.normal * (noise.noise(v.co * 2.6) * 0.015)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bm.normal_update()

    mesh = bpy.data.meshes.new(shape)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.materials.append(material(color))
    _meshes[key] = mesh
    return mesh


def build_model(model, x=0.0, z=0.0, ground=0.0, scale=1.0, rot_y=0.0):
    """Build one model. Every movable piece is its own object with its origin at the joint."""
    objs = []
    for i, part in enumerate(model["parts"]):
        mesh = shape_mesh(part["shape"], part["size"], part["off"], part["color"])
        ob = bpy.data.objects.new(model["name"] if i == 0 else part["name"], mesh)
        bpy.context.scene.collection.objects.link(ob)
        ob.rotation_mode = "QUATERNION"
        qx, qy, qz, qw = part["quat"]
        ob.rotation_quaternion = Quaternion((qw, qx, qy, qz))
        ob.location = part["pos"]
        if part["parent"] >= 0:
            ob.parent = objs[part["parent"]]
        objs.append(ob)
    root = objs[0]
    px, py, pz = model["parts"][0]["pos"]
    root.location = (px * scale + x, ground + py * scale, pz * scale + z)
    root.scale = (scale, scale, scale)
    root.rotation_quaternion = Quaternion((0, 1, 0), math.radians(rot_y)) @ root.rotation_quaternion
    return objs


def triangles(objs):
    return sum(len(o.data.polygons) for o in objs if o.type == "MESH")


def export_glb(path, objs):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    for ob in bpy.context.view_layer.objects:
        ob.select_set(False)
    for ob in objs:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_yup=False, export_apply=True, export_animations=False)


def hill_height(x, z, amp, seed):
    """Same rolling-hills formula as js/shapes.js (hillHeight)."""
    r = math.hypot(x, z)
    k = min(1.0, max(0.0, (r - 4) / 6))
    e = k * k * (3 - 2 * k)
    return amp * e * (math.sin(x * 0.33 + seed) * math.cos(z * 0.29 + seed * 1.7) * 0.6
                      + math.sin(x * 0.71 + z * 0.53 + seed * 2.3) * 0.25 + 0.35)


def read_manifest():
    path = os.path.join(ROOT, "assets", "manifest.json")
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def write_manifest(data):
    path = os.path.join(ROOT, "assets", "manifest.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=1)
