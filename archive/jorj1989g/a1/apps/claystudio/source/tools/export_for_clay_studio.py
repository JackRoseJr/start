"""Export your own Blender model for Clay Studio.

How to use (desktop Blender):
  1. Select the objects of your model (or select nothing to export everything).
  2. Open the Scripting tab, click Open, choose this file, then click Run Script (▶).
  3. A file called <your .blend name>_clay.glb is saved next to your .blend file
     (or in your home folder if the .blend is not saved yet).
  4. In Clay Studio go to Share > 📥 Bring in and pick that file.

Tips for a model that poses well in Clay Studio:
  * Make each movable part (head, arms, legs) its own object.
  * Put each object's origin at its joint (Object > Set Origin > Origin to 3D Cursor).
  * Parent the parts: arm -> body, hand -> arm, and so on.
  * Keep it under about 6000 triangles so it stays fast on phones.
"""
import os
import bpy

TRI_BUDGET = 6000


def triangles(objs):
    deps = bpy.context.evaluated_depsgraph_get()
    total = 0
    for ob in objs:
        if ob.type != "MESH":
            continue
        me = ob.evaluated_get(deps).to_mesh()
        total += sum(len(p.vertices) - 2 for p in me.polygons)
        ob.evaluated_get(deps).to_mesh_clear()
    return total


def main():
    sel = [o for o in bpy.context.selected_objects]
    objs = sel or list(bpy.context.scene.objects)
    # include children of selected objects so a whole rig goes together
    if sel:
        for o in list(sel):
            for c in o.children_recursive:
                if c not in objs:
                    objs.append(c)
                    c.select_set(True)
    tris = triangles(objs)
    blend = bpy.data.filepath
    folder = os.path.dirname(blend) if blend else os.path.expanduser("~")
    name = (os.path.splitext(os.path.basename(blend))[0] if blend else "my_model") + "_clay.glb"
    path = os.path.join(folder, name)
    base = dict(filepath=path, export_format="GLB", use_selection=bool(sel), export_yup=True,
                export_apply=True,  # bake modifiers (subdivision, bevel...) into the mesh
                export_materials="EXPORT", export_cameras=False, export_lights=False, export_animations=False)
    done = False
    for extra in (dict(export_vertex_color="ACTIVE"), dict(export_colors=True), {}):
        try:
            bpy.ops.export_scene.gltf(**base, **extra)
            done = True
            break
        except TypeError:
            continue
    msg = ("Saved %s (%d triangles)." % (path, tris)) if done else "Export failed - see the System Console."
    if tris > TRI_BUDGET:
        msg += " That is more than %d triangles; it may be slow on phones (try a Decimate modifier)." % TRI_BUDGET
    print("Clay Studio:", msg)

    def draw(self, _ctx):
        self.layout.label(text=msg)
    bpy.context.window_manager.popup_menu(draw, title="Clay Studio export", icon="INFO")


if __name__ == "__main__":
    main()
