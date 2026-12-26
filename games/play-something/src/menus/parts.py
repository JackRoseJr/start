#!/usr/bin/env python3
"""The solid parts of the menus, modelled and rendered with Blender: frame, brass and wooden buttons, wells, nameplates, label holders, stitched leather, shelf.

    pip install bpy ; python3 src/menus/parts.py MATERIALS_DIR OUTDIR [name ...]

One image pixel is one unit; everything is made four times as large as it is shown. The light is a picture of a room infinitely far away,
so an edge looks the same all along and the middle parts can be repeated or stretched by border-image."""
import math
import sys
from pathlib import Path
import bpy
import numpy as np

MAT, OUT = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve()
ONLY = sys.argv[3:]
OUT.mkdir(parents=True, exist_ok=True)
U = .01


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.samples = 96
    s.cycles.use_adaptive_sampling = True
    s.cycles.adaptive_threshold = .02
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 5
    s.render.film_transparent = True
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA'
    s.render.filter_size = 1.1
    # the room: a window up on the left, a lamp at the top, a warm wall at the right
    H, W = 256, 512
    v, u = np.mgrid[0:H, 0:W]
    lat = (v / H - .5) * np.pi; lon = (.5 - u / W) * 2 * np.pi
    d = np.stack([np.cos(lat) * np.cos(lon), np.cos(lat) * np.sin(lon), np.sin(lat)], -1)

    def box(c, size, soft):
        c = np.array(c, float); c /= np.linalg.norm(c)
        a = np.arccos(np.clip((d * c).sum(-1), -1, 1))
        return 1 / (1 + np.exp((a - size) / soft))
    e = np.zeros((H, W, 3)) + np.array([.25, .21, .17])
    e += box((-.62, .80, .95), .40, .05)[..., None] * np.array([5.2, 4.9, 4.4])
    e += box((.05, .30, 1), .16, .05)[..., None] * np.array([2.3, 2.15, 1.95])
    e += box((.95, -.55, .55), .30, .10)[..., None] * np.array([.55, .42, .30])
    im = bpy.data.images.new('room', W, H, float_buffer=True)
    im.pixels.foreach_set(np.concatenate([e, np.ones((H, W, 1))], -1).astype(np.float32).ravel())
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    nt = w.node_tree; t = nt.nodes.new('ShaderNodeTexEnvironment'); t.image = im
    nt.links.new(t.outputs[0], nt.nodes['Background'].inputs[0])
    return s


def camera(w, h):
    s = bpy.context.scene
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(w, h) * U; c.clip_end = 100
    o = bpy.data.objects.new('c', c); o.location = (0, 0, 20); s.collection.objects.link(o); s.camera = o
    s.render.resolution_x, s.render.resolution_y = w, h


def mat(name, color=None, image=None, rough=.4, metal=0.0, coat=0.0, bump=0.0, mul=1.0, bumpimg=None, sheen=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat
    b.inputs['Coat Roughness'].default_value = .16
    b.inputs['Sheen Weight'].default_value = sheen
    if color:
        b.inputs['Base Color'].default_value = (*color, 1)
    tex = None
    if image:
        tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = bpy.data.images.load(str(MAT / (image + '.png')), check_existing=True); tex.interpolation = 'Cubic'
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
        nt.links.new(tex.outputs[0], mx.inputs[6])
        c = mul if isinstance(mul, tuple) else (mul,) * 3
        mx.inputs[7].default_value = (*c, 1)
        nt.links.new(mx.outputs[2], b.inputs['Base Color'])
    if bump:
        src = tex
        if bumpimg:
            src = nt.nodes.new('ShaderNodeTexImage'); src.image = bpy.data.images.load(str(MAT / (bumpimg + '.png')), check_existing=True); src.image.colorspace_settings.name = 'Non-Color'
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .02
        nt.links.new(src.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], b.inputs['Normal'])
    return m


def rrect(w, h, r, n=14):
    """A rounded rectangle, anticlockwise; every ring has the same number of points, so rings can be joined."""
    r = max(0.0, min(r, w / 2, h / 2)); P = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n); P.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return P


def swept(name, w, h, r, prof, mats, fill=True, uv=None, at=(0, 0, 0), smooth=True, n=14):
    """prof: [(inset, height, material index)] from the outside in; fill closes the middle. uv(x, y, inset, side) -> (u, v)."""
    V, F, MI, UV = [], [], [], []
    rings = []
    for ins, z, _ in prof:
        P = rrect(w - 2 * ins, h - 2 * ins, r - ins if r > ins else min(r, 2.0) * .5, n)
        rings.append(len(V)); V += [((x + at[0]) * U, (y + at[1]) * U, (z + at[2]) * U) for x, y in P]
    N = 4 * (n + 1)
    uv = uv or (lambda x, y, i, s: (x / 1024, y / 512))
    for a in range(len(prof) - 1):
        for i in range(N):
            j = (i + 1) % N
            F.append((rings[a] + i, rings[a] + j, rings[a + 1] + j, rings[a + 1] + i)); MI.append(prof[a + 1][2])
            seg = i // (n + 1); mid = i % (n + 1) == n
            side = {0: 1, 1: 0, 2: 1, 3: 0}[seg] if not mid else {0: 0, 1: 1, 2: 0, 3: 1}[seg]  # 0 runs along x, 1 along y
            if not mid:
                side = 1 if (seg in (0, 2)) == (i % (n + 1) < n / 2) else 0
            for q, ins in ((F[-1][0], prof[a][0]), (F[-1][1], prof[a][0]), (F[-1][2], prof[a + 1][0]), (F[-1][3], prof[a + 1][0])):
                x, y = V[q][0] / U - at[0], V[q][1] / U - at[1]; UV.append(uv(x, y, ins, side))
    if fill:
        last = rings[-1]; F.append(tuple(last + i for i in range(N))); MI.append(prof[-1][2])
        for i in range(N):
            x, y = V[last + i][0] / U - at[0], V[last + i][1] / U - at[1]; UV.append(uv(x, y, prof[-1][0], 0))
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update()
    for m in mats:
        me.materials.append(m)
    me.polygons.foreach_set('material_index', MI)
    l = me.uv_layers.new(name='uv'); l.data.foreach_set('uv', [c for p in UV for c in p])
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free()
    if smooth:
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        for p in me.polygons:
            if len(p.vertices) > 4:
                p.use_smooth = False
        bpy.context.view_layer.objects.active = o; o.select_set(True)
        try:
            bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38))
        except Exception:
            pass
        o.select_set(False)
    return o


def arc(i0, z0, i1, z1, k, m, quarter='out'):
    """Points of a quarter round from (i0, z0) to (i1, z1)."""
    P = []
    for t in range(1, k + 1):
        a = math.pi / 2 * t / k
        if quarter == 'out':
            P.append((i0 + (i1 - i0) * (1 - math.cos(a)), z0 + (z1 - z0) * math.sin(a), m))
        else:
            P.append((i0 + (i1 - i0) * math.sin(a), z0 + (z1 - z0) * (1 - math.cos(a)), m))
    return P


def screw(x, y, z, r, m, turn=.6):
    prof = [(0, 0, 0), (0, 2, 0)] + arc(0, 2, r * .45, r * .34, 6, 0) + [(r * .9, r * .40, 0)]
    o = swept('screw', 2 * r, 2 * r, r, prof, [m], at=(0, 0, 0), n=10); o.location = (x * U, y * U, z * U)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x * U, y * U, (z + r * .40) * U)); c = bpy.context.object
    c.scale = (r * 1.7 * U, r * .26 * U, r * .30 * U); c.rotation_euler = (0, 0, turn)
    c.data.materials.append(mat('slot', (.02, .012, .006), rough=.8))


def shoot(name, q=88, size=None):
    s = bpy.context.scene; s.render.filepath = str(OUT / (name + '.png')); bpy.ops.render.render(write_still=True)
    from PIL import Image
    im = Image.open(OUT / (name + '.png')).convert('RGBA')
    if size:
        im = im.resize(size, Image.LANCZOS)
    im.save(OUT / ('u-' + name + '.webp'), quality=q, alpha_quality=92, method=6)
    print(name, im.size, (OUT / ('u-' + name + '.webp')).stat().st_size // 1024, 'KB', flush=True)


GOLD = (.86, .60, .24)


def gold(rough=.24, bump=0.0):
    return mat('gold', GOLD, rough=rough, metal=1, bump=bump, bumpimg='brushed' if bump else None)


def frame():
    """A mahogany picture frame with mitred corners and a gilded bead; slice 160."""
    W, S = 2048, 160
    reset(); camera(W, W)
    wood = mat('m', image='mahogany', rough=.42, coat=.28, bump=.10, mul=(2.1, 1.95, 1.8)); g = gold(.26)
    prof = [(0, 0, 0), (0, 30, 0)] + arc(0, 30, 16, 52, 6, 0) + [(24, 54, 0), (52, 58, 0), (70, 57, 0)] + arc(70, 57, 100, 30, 8, 0) + [(106, 29, 0), (106, 24, 1)]
    prof += [(106 + 14 - 14 * math.cos(math.pi * t / 12), 24 + 17 * math.sin(math.pi * t / 12), 1) for t in range(1, 13)] + [(136, 22, 0), (150, 12, 0), (160, 6, 0), (160, 0, 0)]
    L = W - 2 * S

    def uv(x, y, i, s):
        t = (x if s == 0 else y) / L + .5
        return (t + (.37 if (y if s == 0 else x) > 0 else 0), (i / L * 4.0) + (.1 if s == 0 else .45) + (.25 if (y if s == 0 else x) > 0 else 0))
    swept('frame', W, W, 0, prof, [wood, g], fill=False, uv=uv, n=1)
    shoot('frame', 86)


def key(name, m, W=512, H=256, r=44, line=None, h=24, q=88, pillow=2.0):
    reset(); camera(W, H)
    mm = [m()]
    prof = [(1, 0, 0), (1, 8, 0)] + arc(1, 8, 13, h, 8, 0)
    if line:
        mm.append(line())
        prof += [(20, h + .4, 0), (21, h - 3, 1), (25, h - 3, 1), (26, h + .5, 0)]
    prof += [(40, h + pillow * .5, 0), (60, h + pillow * .8, 0), (90, h + pillow, 0)]
    swept(name, W, H, r, prof, mm, uv=lambda x, y, i, s: (x / 1024 + .13, y / 512 + .37))
    shoot(name, q)


def brass():
    key('brass', lambda: mat('b', image='brushed', rough=.30, metal=1, bump=.14, mul=(1.18, 1.08, .92)), line=lambda: mat('l', (.20, .10, .02), rough=.6, metal=.6))


def walnut():
    key('walnut', lambda: mat('w', image='mahogany', rough=.46, coat=.14, bump=.12, mul=(.98, 1.16, .92)), h=22)


def ivory():
    key('ivory', lambda: mat('i', image='paper', rough=.32, coat=.35, mul=(.92, .89, .82)), h=22, q=84)


def green():
    key('green', lambda: mat('g', (.010, .20, .075), rough=.32, coat=.35), h=22, q=84)


def red():
    key('red', lambda: mat('r', (.42, .018, .012), rough=.32, coat=.35), h=22, q=84)


def well():
    """A recess milled into the wood, with a brass lip; slice 56."""
    W, H = 512, 256
    reset(); camera(W, H)
    g = gold(.34, .2); floor = mat('f', image='leather', rough=.62, mul=(.30, .28, .27), bump=.2)
    prof = [(0, 0, 0), (0, 3, 0)] + arc(0, 3, 4, 7, 4, 0) + [(9, 7, 0)] + [(12, 4, 0), (13, -20, 1), (15, -26, 1), (20, -28, 1), (60, -28, 1)]
    swept('well', W, H, 40, prof, [g, floor], uv=lambda x, y, i, s: (x / 1024, y / 1024))
    shoot('well', 84)


def nameplate():
    """An engraved brass plate held by two screws; slice 40 at the sides of the edge, 120 left and right."""
    W, H = 1024, 188
    reset(); camera(W, H)
    b = mat('b', image='brushed', rough=.36, metal=1, bump=.18, mul=(1.12, 1.02, .86)); l = mat('l', (.16, .08, .02), rough=.6, metal=.5)
    h = 14
    prof = [(1, 0, 0), (1, 6, 0)] + arc(1, 6, 8, h, 6, 0) + [(18, h, 0), (19, h - 3, 1), (22, h - 3, 1), (23, h, 0), (30, h, 0)]
    swept('np', W, H, 22, prof, [b, l], uv=lambda x, y, i, s: (x / 1024 + .5, y / 512 + .2))
    s = mat('s', (.72, .48, .18), rough=.22, metal=1)
    screw(-W / 2 + 60, 0, h, 17, s, .5); screw(W / 2 - 60, 0, h, 17, s, 2.2)
    shoot('nameplate', 88)


def label():
    """A brass label holder with an ivory card in it; slice 40."""
    W, H = 640, 208
    reset(); camera(W, H)
    g = gold(.27, .25); p = mat('p', image='paper', rough=.85, mul=(.93, .90, .83))
    prof = [(1, 0, 0), (1, 6, 0)] + arc(1, 6, 7, 13, 5, 0) + [(12, 13, 0)] + arc(12, 13, 18, 6, 4, 0, 'in') + [(18.5, 1, 0), (19, 0, 1), (40, 0, 1)]
    swept('lb', W, H, 20, prof, [g, p], uv=lambda x, y, i, s: (x / 900 + .4, y / 900 + .3))
    shoot('label', 86)


def shelf():
    """The front of a shelf, seen from the front; repeats along x every 2048."""
    W, H = 2048, 112
    s = reset(); camera(W, H)
    wood = mat('m', image='mahogany', rough=.42, coat=.25, bump=.12, mul=(2.0, 1.9, 1.75))
    ys = [(56, -40)] + [(56 - 14 * (1 - math.cos(math.pi / 2 * t / 7)), -14 + 14 * math.sin(math.pi / 2 * t / 7)) for t in range(0, 8)] + [(20, 1.5), (-20, 1.5), (-36, 0)] + [(-36 - 20 * math.sin(math.pi / 2 * t / 7), -20 + 20 * math.cos(math.pi / 2 * t / 7)) for t in range(1, 8)] + [(-56, -40)]
    V, F, UV = [], [], []
    for i, (y, z) in enumerate(ys):
        V += [(-W / 2 * U, y * U, z * U), (W / 2 * U, y * U, z * U)]
        if i:
            F.append((2 * i - 2, 2 * i, 2 * i + 1, 2 * i - 1)); a, b = ys[i - 1][0], y
            UV += [(0, a / 512 + .62), (0, b / 512 + .62), (1, b / 512 + .62), (1, a / 512 + .62)]
    me = bpy.data.meshes.new('s'); me.from_pydata(V, [], F); me.update(); me.materials.append(wood)
    l = me.uv_layers.new(name='uv'); l.data.foreach_set('uv', [c for q in UV for c in q])
    me.polygons.foreach_set('use_smooth', [True] * len(F))
    me.flip_normals()
    s.collection.objects.link(bpy.data.objects.new('s', me))
    shoot('shelf', 84)


def book():
    """The edge of a leather panel: stitches that repeat, and brass caps on the corners; slice 160. Everything else is see-through."""
    W, S = 1184, 160
    s = reset(); camera(W, W)
    thread = mat('t', (.72, .55, .32), rough=.75, sheen=.4); g = gold(.25, .25)
    bpy.ops.mesh.primitive_plane_add(size=W * 2 * U, location=(0, 0, 0)); pl = bpy.context.object; pl.is_shadow_catcher = True
    # stitches: 27 of 32 units along each edge
    L = W - 2 * S; n = L // 32; st = []
    for i in range(-1, n + 1):
        a = -L / 2 + 16 + i * 32
        for x, y, r in ((a, W / 2 - 40, 0), (a, -W / 2 + 40, 0), (W / 2 - 40, a, 90), (-W / 2 + 40, a, 90)):
            st.append((x, y, r))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=1); base = bpy.context.object
    base.scale = (11.5 * U, 3.4 * U, 3.0 * U); base.data.materials.append(thread)
    for p in base.data.polygons:
        p.use_smooth = True
    for x, y, r in st:
        o = bpy.data.objects.new('st', base.data); o.scale = base.scale; o.rotation_euler = (0, 0, math.radians(r + 9)); o.location = (x * U, y * U, 1.2 * U); s.collection.objects.link(o)
    base.hide_render = True
    # corner caps: a square with a scooped inner side
    for sx in (-1, 1):
        for sy in (-1, 1):
            C = 150; R = 34; P = []
            for t in range(13):
                a = math.pi / 2 * t / 12; P.append((R - R * math.sin(a), R - R * math.cos(a)))   # the outer corner
            P = P[::-1] if False else P
            Q = [(0, C)] + [(10, C + 2), (22, C - 6)]
            for t in range(17):
                a = math.pi / 2 * t / 16; q = 108
                Q.append((22 + q * (1 - math.cos(a)) + 6 * math.sin(math.pi * t / 16), C - 6 - q * math.sin(a) + 0 * t))
            Q += [(C - 6, 22), (C + 2, 10), (C, 0)]
            path = [(x, y) for x, y in P] + Q  # from (R,0)->(0,R) up to (0,C) across to (C,0)
            hgt = 9
            import bmesh
            bm = bmesh.new(); vs = [bm.verts.new(((sx * (W / 2 - 2 - x)) * U, (sy * (W / 2 - 2 - y)) * U, 0)) for x, y in path]
            f = bm.faces.new(vs); bm.normal_update()
            if f.normal.z < 0:
                f.normal_flip()
            e = bmesh.ops.extrude_face_region(bm, geom=[f]); up = [v for v in e['geom'] if isinstance(v, bmesh.types.BMVert)]
            for v in up:
                v.co.z = hgt * U
            bm.normal_update(); top = [ed for ed in bm.edges if all(abs(v.co.z - hgt * U) < 1e-6 for v in ed.verts)]
            bmesh.ops.bevel(bm, geom=top, offset=4.5 * U, segments=4, profile=.6, affect='EDGES')
            uvl = bm.loops.layers.uv.new('uv')
            for fc in bm.faces:
                fc.smooth = True
                for lp in fc.loops:
                    c = lp.vert.co / U; lp[uvl].uv = ((c.x + c.y) / 900, (c.x - c.y) / 700)
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            me = bpy.data.meshes.new('cap'); bm.to_mesh(me); me.materials.append(g); o = bpy.data.objects.new('cap', me); s.collection.objects.link(o)
            bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35)); o.select_set(False)
            bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=(sx * (W / 2 - 46) * U, sy * (W / 2 - 46) * U, hgt * U)); k = bpy.context.object
            k.scale = (11 * U, 11 * U, 7 * U); k.data.materials.append(g)
            for p in k.data.polygons:
                p.use_smooth = True
    shoot('book', 86)


def knob():
    """The brass button of a switch."""
    reset(); camera(192, 192)
    g = mat('b', (.86, .62, .28), rough=.26, metal=1)
    prof = [(2, 0, 0), (2, 10, 0)] + arc(2, 10, 20, 26, 8, 0) + [(30, 26, 0)] + arc(30, 26, 50, 18, 6, 0, 'in') + [(94, 14, 0)]
    swept('kn', 192, 192, 96, prof, [g], n=24)
    shoot('knob', 90)


for fn in (frame, brass, walnut, ivory, green, red, well, nameplate, label, shelf, book, knob):
    if not ONLY or fn.__name__ in ONLY:
        fn()
