"""Shape and terrain maths. Pure Python, so it runs inside or outside Blender.

Must stay in step with js/paper.js (shapes) and js/world.js (terrain heights).
All coordinates are Y up. Triangles wind counter-clockwise seen from outside.
"""
import json
import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_BUDGET = 1500
TERRAIN_BUDGET = 3200
GROUND_SIZE = 40.0
GROUND_CELLS = 40


def load_json(*parts):
    with open(os.path.join(ROOT, *parts)) as f:
        return json.load(f)


def _quad(out, a, b, c, d):
    out.append((a, b, c))
    out.append((a, c, d))


def unit_tris(kind, opt):
    out = []
    if kind == "box":
        t = opt.get("t", 1)
        b = [(-.5, -.5, -.5), (.5, -.5, -.5), (.5, -.5, .5), (-.5, -.5, .5)]
        u = [(x * t, .5, z * t) for x, _, z in b]
        _quad(out, b[0], b[1], b[2], b[3])
        _quad(out, u[3], u[2], u[1], u[0])
        for i in range(4):
            j = (i + 1) % 4
            _quad(out, b[j], b[i], u[i], u[j])
    elif kind == "prism":
        n, t = opt.get("n", 6), opt.get("t", 1)
        off = math.pi / 4 if n == 4 else 0
        rad = 0.5 * (math.sqrt(2) if n == 4 else 1)

        def ring(i, y, k):
            a = off + math.tau * i / n
            return (math.sin(a) * rad * k, y, math.cos(a) * rad * k)

        for i in range(n):
            a, b = ring(i, -.5, 1), ring(i + 1, -.5, 1)
            out.append(((0, -.5, 0), b, a))
            if t == 0:
                out.append((a, b, (0, .5, 0)))
            else:
                c, d = ring(i + 1, .5, t), ring(i, .5, t)
                _quad(out, a, b, c, d)
                out.append(((0, .5, 0), d, c))
    elif kind == "gem":
        p = (1 + math.sqrt(5)) / 2
        v = [(-1, p, 0), (1, p, 0), (-1, -p, 0), (1, -p, 0), (0, -1, p), (0, 1, p),
             (0, -1, -p), (0, 1, -p), (p, 0, -1), (p, 0, 1), (-p, 0, -1), (-p, 0, 1)]
        f = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4),
             (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8),
             (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]

        def norm(q):
            length = math.sqrt(sum(c * c for c in q))
            return tuple(0.5 * c / length for c in q)

        tris = [tuple(norm(v[i]) for i in face) for face in f]
        for _ in range(opt.get("d", 0)):
            nxt = []
            for a, b, c in tris:
                ab = norm([(a[i] + b[i]) / 2 for i in range(3)])
                bc = norm([(b[i] + c[i]) / 2 for i in range(3)])
                ca = norm([(c[i] + a[i]) / 2 for i in range(3)])
                nxt += [(a, ab, ca), (ab, b, bc), (ca, bc, c), (ab, bc, ca)]
            tris = nxt
        out = tris
    elif kind == "tri":
        f = [(-.5, -.5, .5), (.5, -.5, .5), (0, .5, .5)]
        k = [(x, y, -.5) for x, y, _ in f]
        out.append(tuple(f))
        out.append((k[1], k[0], k[2]))
        for i in range(3):
            j = (i + 1) % 3
            _quad(out, f[j], f[i], k[i], k[j])
    else:
        raise ValueError("unknown shape type: %r" % kind)
    return out


def rotate(p, deg):
    """Euler XYZ, same order as three.js: matrix = Rx * Ry * Rz."""
    x, y, z = p
    rx, ry, rz = (math.radians(a) for a in deg)
    x, y = x * math.cos(rz) - y * math.sin(rz), x * math.sin(rz) + y * math.cos(rz)
    x, z = x * math.cos(ry) + z * math.sin(ry), -x * math.sin(ry) + z * math.cos(ry)
    y, z = y * math.cos(rx) - z * math.sin(rx), y * math.sin(rx) + z * math.cos(rx)
    return (x, y, z)


def shape_tris(shape):
    kind, color, centre, size, rot = shape[:5]
    opt = shape[5] if len(shape) > 5 else {}
    out = []
    for tri in unit_tris(kind, opt):
        pts = []
        for p in tri:
            q = rotate((p[0] * size[0], p[1] * size[1], p[2] * size[2]), rot)
            pts.append((q[0] + centre[0], q[1] + centre[1], q[2] + centre[2]))
        out.append(pts)
    return color, out


def ground_height(shape, seed, x, z):
    r = math.hypot(x, z)
    edge = min(1.0, max(0.0, (r - 4.5) / 5.0))
    s = seed * 1.7
    if shape == "hills":
        return edge * (math.sin(x * 0.28 + s) + math.cos(z * 0.33 + s * 2)) * 0.8
    if shape == "bumpy":
        return (0.15 + edge) * (math.sin(x * 0.9 + s) * math.cos(z * 0.8 - s)) * 0.45
    if shape == "dunes":
        return edge * math.sin(x * 0.35 + z * 0.18 + s) * 1.1
    if shape == "crater":
        d = math.sin(x * 0.45 + s) * math.sin(z * 0.45 + s * 3)
        return edge * (-1.0 * max(0.0, d - 0.35) * 2 + 0.25 * max(0.0, d))
    if shape == "island":
        return -max(0.0, r - 10.0) * 0.45
    if shape == "valley":
        return max(0.0, r - 8.0) * 0.38 - (1.0 - edge) * 0.12
    if shape == "mountains":
        far = max(0.0, r - 9.0)
        return far * 0.35 * (1.2 + math.sin(x * 0.6 + s) * math.cos(z * 0.55 + s))
    if shape == "waves":
        return math.sin(x * 0.8 + s) * math.sin(z * 0.7) * 0.18
    return 0.0


def hex_to_linear(color):
    def lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return tuple(lin(int(color[i:i + 2], 16) / 255.0) for i in (1, 3, 5))
