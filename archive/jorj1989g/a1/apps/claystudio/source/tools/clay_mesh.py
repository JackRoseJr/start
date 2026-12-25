"""Pure-Python clay mesh maker (no Blender needed, so it can be tested anywhere).

Coordinates are Y-up like the app. Every shape matches js/shapes.js:
ball, sausage, slab, cone, cyl, ring, smile. The clay finish is baked in:
rounded edges (lathe fillets / superellipsoid slabs), slight lumpy
displacement along the normal, and per-vertex shade for vertex colours.
"""
import math

# ---------------------------------------------------------------- noise
def _hash(x, y, z):
    h = (x * 374761393 + y * 668265263 + z * 2147483647) & 0xFFFFFFFF
    h = ((h ^ (h >> 13)) * 1274126177) & 0xFFFFFFFF
    return ((h ^ (h >> 16)) & 0xFFFF) / 65535.0


def noise3(x, y, z):
    xi, yi, zi = math.floor(x), math.floor(y), math.floor(z)
    xf, yf, zf = x - xi, y - yi, z - zi
    u, v, w = xf * xf * (3 - 2 * xf), yf * yf * (3 - 2 * yf), zf * zf * (3 - 2 * zf)
    def L(a, b, t): return a + (b - a) * t
    c = [[[_hash(xi + i, yi + j, zi + k) for k in (0, 1)] for j in (0, 1)] for i in (0, 1)]
    return L(L(L(c[0][0][0], c[1][0][0], u), L(c[0][1][0], c[1][1][0], u), v),
             L(L(c[0][0][1], c[1][0][1], u), L(c[0][1][1], c[1][1][1], u), v), w)


# ---------------------------------------------------------------- primitives
def lathe(profile, segs):
    """profile: list of (radius, y) from bottom to top. Ends with radius 0 become single pole vertices."""
    verts, faces, rings = [], [], []
    for (r, y) in profile:
        if r < 1e-6:
            verts.append((0.0, y, 0.0)); rings.append([len(verts) - 1])
        else:
            ring = []
            for i in range(segs):
                a = 2 * math.pi * i / segs
                verts.append((r * math.sin(a), y, r * math.cos(a))); ring.append(len(verts) - 1)
            rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        if len(a) == 1 and len(b) == 1:
            continue
        if len(a) == 1:
            for i in range(segs): faces.append((a[0], b[(i + 1) % segs], b[i]))
        elif len(b) == 1:
            for i in range(segs): faces.append((a[i], a[(i + 1) % segs], b[0]))
        else:
            for i in range(segs):
                j = (i + 1) % segs
                faces.append((a[i], a[j], b[j], b[i]))
    return verts, faces


def arc(cx, cy, r, a0, a1, n):
    return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cy + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


def uv_sphere(segs, rings):
    prof = [(math.sin(math.pi * i / rings) * 0.5, -math.cos(math.pi * i / rings) * 0.5) for i in range(rings + 1)]
    prof[0] = (0.0, -0.5); prof[-1] = (0.0, 0.5)
    return lathe(prof, segs)


def torus(R, t, segs, tube, arc_len=2 * math.pi):
    verts, faces = [], []
    closed = arc_len >= 2 * math.pi - 1e-6
    n_major = segs if closed else segs + 1
    for i in range(n_major):
        a = arc_len * i / segs
        for j in range(tube):
            b = 2 * math.pi * j / tube
            r = R + t * math.cos(b)
            # in the XZ plane (lying flat), like the app after rotateX(90)
            verts.append((r * math.cos(a), t * math.sin(b), -r * math.sin(a)))
    for i in range(segs):
        i2 = (i + 1) % n_major if closed else i + 1
        for j in range(tube):
            j2 = (j + 1) % tube
            faces.append((i * tube + j, i2 * tube + j, i2 * tube + j2, i * tube + j2))
    return verts, faces


def shape(s, z, q=1.0):
    """Mesh for one recipe shape at its real size (before rotation/offset)."""
    S = lambda n: max(6, int(round(n * q)))
    zx, zy, zz = z
    if s == "sausage":
        r = min(zx, zz) / 2; L = max(zy - 2 * r, 0.001); n = S(5)
        prof = arc(0, -L / 2, r, -math.pi / 2, 0, n)[:-1] + arc(0, L / 2, r, 0, math.pi / 2, n)
        prof = [(abs(x), y) for x, y in prof]; prof[0] = (0, prof[0][1]); prof[-1] = (0, prof[-1][1])
        v, f = lathe(prof, S(16))
        v = [(x * zx / (2 * r), y, zz_ * zz / (2 * r)) for x, y, zz_ in v]
        return v, f
    if s == "slab":
        segs, rings = S(16), S(10)
        v, f = uv_sphere(segs, rings)
        e = 0.28  # superellipsoid exponent: small = boxy with soft rounded edges
        out = []
        for x, y, zz_ in v:
            x, y, zz_ = x * 2, y * 2, zz_ * 2
            sx = math.copysign(abs(x) ** e, x); sy = math.copysign(abs(y) ** e, y); sz = math.copysign(abs(zz_) ** e, zz_)
            out.append((sx * zx / 2, sy * zy / 2, sz * zz / 2))
        return out, f
    if s in ("cone", "cyl"):
        rad, h = 0.5, 1.0
        if s == "cyl":
            rr = min(rad * 0.35, h * 0.3)
            prof = [(0, -h / 2)] + [(rad - rr + x, y) for x, y in arc(0, -h / 2 + rr, rr, -math.pi / 2, 0, 4)] \
                + [(rad - rr + x, y) for x, y in arc(0, h / 2 - rr, rr, 0, math.pi / 2, 4)] + [(0, h / 2)]
            segs = S(20)
        else:
            rr = min(rad * 0.3, h * 0.2)
            prof = [(0, -h / 2)] + [(rad - rr + x, y) for x, y in arc(0, -h / 2 + rr, rr, -math.pi / 2, 0, 3)] \
                + [(rad * 0.5, 0), (rad * 0.12, h / 2 - rad * 0.06), (0, h / 2)]
            segs = S(18)
        v, f = lathe(prof, segs)
        return [(x * zx, y * zy, zz_ * zz) for x, y, zz_ in v], f
    if s in ("ring", "smile"):
        t = zy / 2; R = max(zx / 2 - t, 0.01)
        # a smile is the front-back half arc (z <= 0), matching the app's torus
        v, f = torus(R, t, S(26), S(10), math.pi if s == "smile" else 2 * math.pi)
        return [(x, y, zz_ * zz / zx) for x, y, zz_ in v], f
    # ball
    v, f = uv_sphere(S(22), S(16))
    return [(x * zx, y * zy, zz_ * zz) for x, y, zz_ in v], f


# ---------------------------------------------------------------- transforms + clay finish
def euler_xyz(rx, ry, rz):
    cx, sx, cy, sy, cz, sz = math.cos(rx), math.sin(rx), math.cos(ry), math.sin(ry), math.cos(rz), math.sin(rz)
    # three.js Euler 'XYZ': R = Rx * Ry * Rz
    return ((cy * cz, -cy * sz, sy),
            (cx * sz + sx * sy * cz, cx * cz - sx * sy * sz, -sx * cy),
            (sx * sz - cx * sy * cz, sx * cz + cx * sy * sz, cx * cy))


def transform(verts, r_deg, o):
    m = euler_xyz(*[math.radians(a) for a in r_deg])
    return [(m[0][0] * x + m[0][1] * y + m[0][2] * z + o[0],
             m[1][0] * x + m[1][1] * y + m[1][2] * z + o[1],
             m[2][0] * x + m[2][1] * y + m[2][2] * z + o[2]) for x, y, z in verts]


def vertex_normals(verts, faces):
    n = [[0.0, 0.0, 0.0] for _ in verts]
    for f in faces:
        a, b, c = verts[f[0]], verts[f[1]], verts[f[2]]
        ux, uy, uz = b[0] - a[0], b[1] - a[1], b[2] - a[2]
        vx, vy, vz = c[0] - a[0], c[1] - a[1], c[2] - a[2]
        fx, fy, fz = uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx
        for i in f:
            n[i][0] += fx; n[i][1] += fy; n[i][2] += fz
    out = []
    for x, y, z in n:
        l = math.sqrt(x * x + y * y + z * z) or 1.0
        out.append((x / l, y / l, z / l))
    return out


def clay_finish(verts, faces, size, seed=0.0):
    """Lumpy displacement + per-vertex shade (0.86..1.0)."""
    nrm = vertex_normals(verts, faces)
    amp = 0.015 * min(max(size), 0.8) + 0.002
    out, shade = [], []
    for (x, y, z), (nx, ny, nz) in zip(verts, nrm):
        d = (noise3(x * 7 + seed, y * 7, z * 7) - 0.5) * 2 * amp + (noise3(x * 19, y * 19 + seed, z * 19) - 0.5) * amp * 0.5
        out.append((x + nx * d, y + ny * d, z + nz * d))
        shade.append(0.86 + 0.14 * noise3(x * 11, y * 11, z * 11 + seed))
    return out, shade


def tri_count(faces):
    return sum(len(f) - 2 for f in faces)


def part_mesh(rec, q=1.0, seed=0.0):
    v, f = shape(rec.get("s", "ball"), rec.get("z", [0.3, 0.3, 0.3]), q)
    v = transform(v, rec.get("r", [0, 0, 0]), rec.get("o", [0, 0, 0]))
    v, shade = clay_finish(v, f, rec.get("z", [0.3, 0.3, 0.3]), seed)
    return v, f, shade


def walk(parts):
    for p in parts:
        yield p
        yield from walk(p.get("k", []))


def model_quality(model, budget):
    """Pick a detail level so the whole model stays under the triangle budget."""
    q = 1.0
    for _ in range(6):
        total = sum(tri_count(shape(p.get("s", "ball"), p.get("z", [0.3] * 3), q)[1]) for p in walk(model["parts"]))
        if total <= budget:
            return q, total
        q *= math.sqrt(budget / total) * 0.95
    return q, total


def hex_to_linear(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def to_blender(v):
    """Y-up (app / glTF) -> Z-up (Blender). The glTF exporter converts back."""
    x, y, z = v
    return (x, -z, y)
