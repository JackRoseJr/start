"""Blender helpers shared by build_assets.py and build_maps.py.

Kept deliberately simple: meshes are made with mesh.from_pydata (no operators
that need a UI context), so it runs the same in headless Blender 3.6 LTS, 4.x and 5.x.
"""
import bpy
import clay_mesh as cm


_mats = {}


def reset_scene():
    _mats.clear()  # materials die with the old scene
    bpy.ops.wm.read_factory_settings(use_empty=True)


def material(hex_color):
    key = hex_color.lower()
    m = _mats.get(key)
    if m is not None:
        return m
    m = bpy.data.materials.new("clay_" + key.lstrip("#"))
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    r, g, b = cm.hex_to_linear(key)
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (r, g, b, 1.0)
        bsdf.inputs["Roughness"].default_value = 0.9
        if "Metallic" in bsdf.inputs:
            bsdf.inputs["Metallic"].default_value = 0.0
    m.diffuse_color = (r, g, b, 1.0)
    _mats[key] = m
    return m


def make_mesh(name, verts_yup, faces, shade=None, color="#cccccc"):
    me = bpy.data.meshes.new(name)
    me.from_pydata([cm.to_blender(v) for v in verts_yup], [], [tuple(f) for f in faces])
    me.update()
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if shade is not None:
        attr = me.color_attributes.new(name="Col", type="BYTE_COLOR", domain="POINT")
        for i, s in enumerate(shade):
            attr.data[i].color = (s, s, s, 1.0)
        try:
            me.color_attributes.active_color = attr
            me.color_attributes.render_color_index = 0
        except Exception:
            pass
    me.materials.append(material(color))
    return me


def build_part(rec, parent, q, coll, seed):
    v, f, shade = cm.part_mesh(rec, q, seed)
    ob = bpy.data.objects.new(rec["n"], make_mesh(rec["n"], v, f, shade, rec.get("c", "#cccccc")))
    coll.objects.link(ob)
    if parent is not None:
        ob.parent = parent  # matrix_parent_inverse stays identity: location is relative to the parent joint
    ob.location = cm.to_blender(rec.get("p", [0, 0, 0]))  # object origin = the joint
    tris = cm.tri_count(f)
    for i, k in enumerate(rec.get("k", [])):
        tris += build_part(k, ob, q, coll, seed + i * 1.7 + 0.3)[1]
    return ob, tris


def build_model(model, budget, coll=None, offset=(0, 0, 0), rot_y_deg=0.0, scale=1.0, seed=0.0):
    """Builds every part under an empty root. Returns (root, triangle count)."""
    import math
    coll = coll or bpy.context.scene.collection
    q, _ = cm.model_quality(model, budget)
    root = bpy.data.objects.new(model["id"], None)
    coll.objects.link(root)
    root.location = cm.to_blender(offset)
    root.rotation_euler = (0, 0, math.radians(rot_y_deg))
    root.scale = (scale, scale, scale)
    tris = 0
    for i, p in enumerate(model["parts"]):
        tris += build_part(p, root, q, coll, seed + i)[1]
    return root, tris


def export_glb(path):
    """Export the whole current scene as GLB with vertex colours, across Blender versions."""
    base = dict(filepath=path, export_format="GLB", export_yup=True, export_apply=False,
                export_materials="EXPORT", export_cameras=False, export_lights=False)
    tries = [dict(export_vertex_color="ACTIVE"), dict(export_colors=True), {}]
    last = None
    for extra in tries:
        try:
            res = bpy.ops.export_scene.gltf(**base, **extra)
            if "FINISHED" in res:
                return
        except TypeError as e:  # keyword not known in this Blender version
            last = e
            continue
    raise RuntimeError("glTF export failed for %s (%s)" % (path, last))
