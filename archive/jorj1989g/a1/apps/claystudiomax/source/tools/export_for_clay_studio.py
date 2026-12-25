"""Export your own Blender model so Clay Studio can open it.

How to use (desktop Blender 3.6 or newer):
  1. Open your model. Select the objects you want (or select nothing to send them all).
  2. Open the Scripting tab, click Open, pick this file, then click Run Script.
  3. A file named clay-studio-export.glb appears next to your .blend file
     (or in your home folder if the .blend was never saved).
  4. In Clay Studio: Share > Bring in, then pick that file.

Tips: each separate object becomes a piece a child can pose, and its origin is the
joint it turns around. Parent the pieces to one body object. Colors come from each
material's Base Color. Keep the whole model under about 60,000 triangles.
"""
import os

import bpy

LIMIT = 60000


def main():
    picked = [o for o in bpy.context.selected_objects if o.type == "MESH"]
    use_selection = bool(picked)
    meshes = picked or [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not meshes:
        raise RuntimeError("There are no mesh objects to export.")
    deps = bpy.context.evaluated_depsgraph_get()
    tris = 0
    for ob in meshes:
        data = ob.evaluated_get(deps).to_mesh()
        data.calc_loop_triangles()
        tris += len(data.loop_triangles)
        ob.evaluated_get(deps).to_mesh_clear()
    if tris > LIMIT:
        print("Warning: %d triangles. Phones work best under %d. Try a Decimate modifier." % (tris, LIMIT))
    folder = os.path.dirname(bpy.data.filepath) if bpy.data.filepath else os.path.expanduser("~")
    path = os.path.join(folder, "clay-studio-export.glb")
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=use_selection,
                              export_yup=True, export_apply=True, export_animations=False)
    print("Saved %s (%d objects, %d triangles)" % (path, len(meshes), tris))


main()
