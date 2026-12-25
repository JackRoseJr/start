"""Export your own model from desktop Blender for Origami Studio.

1. Open your model in Blender.
2. Go to the Scripting tab, open this file, press Run Script.
3. The .glb is saved next to your .blend file (or in your home folder).
4. On the phone: Share tab, Import.

Selected objects are exported; with nothing selected, everything visible is.
Keep movable parts as separate, named objects with the origin at the joint,
parented to the body.
"""
import os

import bpy


def main():
    picked = [o for o in bpy.context.selected_objects if o.type in {"MESH", "EMPTY"}]
    meshes = [o for o in (picked or bpy.context.visible_objects) if o.type == "MESH"]
    if not meshes:
        raise RuntimeError("No mesh to export")
    for obj in meshes:
        obj["part"] = obj.name
    if bpy.data.filepath:
        base = os.path.splitext(bpy.data.filepath)[0]
    else:
        base = os.path.join(os.path.expanduser("~"), "my_model")
    path = base + "_origami.glb"
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_yup=True, export_apply=True,
                              export_extras=True, export_animations=False, use_selection=bool(picked),
                              use_visible=True)
    triangles = sum(len(p.vertices) - 2 for o in meshes for p in o.data.polygons)
    print("Saved", path, "(%d triangles before modifiers)" % triangles)
    if triangles > 20000:
        print("Warning: this is heavy for a phone. Try a Decimate modifier.")


main()
