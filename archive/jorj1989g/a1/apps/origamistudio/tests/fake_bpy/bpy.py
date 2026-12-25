"""A tiny stand-in for Blender's bpy, only what tools/blender_common.py uses.

It lets the build scripts run without Blender and writes simple GLB files.
Passing here does NOT prove the scripts work in real Blender.
"""
import json
import struct
from types import SimpleNamespace as NS

_scene = []


class _Obj(dict):
    def __init__(self, name, data):
        super().__init__()
        self.name, self.data, self.parent, self.location = name, data, None, (0, 0, 0)


class _Attr:
    def __init__(self, n):
        self.data = [NS(color=(1, 1, 1, 1)) for _ in range(n)]


class _Mesh:
    def __init__(self, name):
        self.verts, self.faces, self.materials, self.attr = [], [], [], None
        self.color_attributes = self

    def from_pydata(self, verts, edges, faces):
        self.verts, self.faces = verts, faces

    def update(self):
        pass

    def new(self, name, type, domain):
        assert type == "FLOAT_COLOR" and domain == "CORNER"
        self.attr = _Attr(len(self.faces) * 3)
        return self.attr


def _material(name):
    socket = lambda: NS(default_value=0)
    bsdf = NS(type="BSDF_PRINCIPLED", inputs={"Roughness": socket(), "Metallic": socket(), "Base Color": socket()})

    class Nodes(list):
        def new(self, kind):
            return NS(type=kind, outputs={"Color": socket()}, layer_name="")

    return NS(node_tree=NS(nodes=Nodes([bsdf]), links=NS(new=lambda a, b: None)), use_nodes=True)


def _write_glb(path):
    y_up = lambda p: [p[0], p[2], -p[1]]
    blob, views, accessors, meshes, nodes = bytearray(), [], [], [], []

    def add(rows, kind):
        data = b"".join(struct.pack("<%df" % len(r), *r) for r in rows)
        views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(data)})
        blob.extend(data)
        acc = {"bufferView": len(views) - 1, "componentType": 5126, "count": len(rows), "type": kind}
        if kind == "VEC3":
            acc["min"] = [min(r[i] for r in rows) for i in range(3)]
            acc["max"] = [max(r[i] for r in rows) for i in range(3)]
        accessors.append(acc)
        return len(accessors) - 1

    for obj in _scene:
        pos = [y_up(obj.data.verts[i]) for f in obj.data.faces for i in f]
        col = [list(c.color) for c in obj.data.attr.data]
        meshes.append({"primitives": [{"attributes": {"POSITION": add(pos, "VEC3"), "COLOR_0": add(col, "VEC4")}}]})
        nodes.append({"name": obj.name, "mesh": len(meshes) - 1, "translation": y_up(obj.location), "extras": dict(obj)})
    for i, obj in enumerate(_scene):
        if obj.parent is not None:
            nodes[_scene.index(obj.parent)].setdefault("children", []).append(i)
    doc = {"asset": {"version": "2.0"}, "scene": 0, "nodes": nodes, "meshes": meshes, "accessors": accessors,
           "scenes": [{"nodes": [i for i, o in enumerate(_scene) if o.parent is None]}],
           "bufferViews": views, "buffers": [{"byteLength": len(blob)}]}
    text = json.dumps(doc).encode()
    text += b" " * (-len(text) % 4)
    blob.extend(b"\0" * (-len(blob) % 4))
    with open(path, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, 28 + len(text) + len(blob)))
        f.write(struct.pack("<II", len(text), 0x4E4F534A) + text)
        f.write(struct.pack("<II", len(blob), 0x004E4942) + bytes(blob))


data = NS(materials=NS(new=_material), meshes=NS(new=_Mesh), objects=NS(new=_Obj))
context = NS(scene=NS(collection=NS(objects=NS(link=_scene.append))))
ops = NS(wm=NS(read_factory_settings=lambda use_empty: _scene.clear()),
         export_scene=NS(gltf=lambda filepath, **kw: _write_glb(filepath)))
