#!/usr/bin/env python3
"""Models the chess set and the draughts and packs them into real/ch-set.bin and real/ck-set.bin.
Round parts are turned from a profile; the horse's head, the mitre cut, battlements, coronet and cross are carved as solids.
Every point also stores how much of the sky it can see, so pieces look right even while they move.
usage: pieces.py folder      needs: numpy numba scikit-image bpy
One square of the board is 1 unit."""
import sys, math, struct, zlib
import numpy as np
from numba import njit, prange
from skimage import measure
import bpy, bmesh
from mathutils.bvhtree import BVHTree
from mathutils import Vector

# ------------------------------------------------------------------ profiles
def path(start, *segs):
    """segs: (r,z) straight, (r1,z1,r2,z2,r,z) curve.  Returns runs of smooth points; a new run starts at every corner."""
    runs, cur = [], [np.array(start, float)]
    for s in segs:
        a = cur[-1]
        if len(s) == 2:
            pts = [np.array(s, float)]
        else:
            b, c, d = [np.array(s[i:i + 2], float) for i in (0, 2, 4)]
            ln = np.linalg.norm(b - a) + np.linalg.norm(c - b) + np.linalg.norm(d - c)
            n = max(4, min(16, int(ln / .016)))
            pts = [(1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d for t in np.linspace(0, 1, n + 1)[1:]]
        run = [a] + pts
        if runs:                                   # join when the direction carries on
            q = runs[-1]; u = q[-1] - q[-2]; v = run[1] - run[0]
            if np.dot(u, v) / (np.linalg.norm(u) * np.linalg.norm(v) + 1e-12) > .94:
                q.extend(run[1:])
            else:
                runs.append(run)
        else:
            runs.append(run)
        cur = [run[-1]]
    return [np.array(r) for r in runs]

def ball(zc, R, r0):
    """a ball from the neck radius r0 to its top"""
    a0 = -math.acos(min(1, r0 / R)); n = 18
    return [(R * math.cos(a), zc + R * math.sin(a)) for a in np.linspace(a0, math.pi / 2, n)]

def base(R, top_r, top_z):
    k = R / .30
    return [(.955 * R, 0), (1.05 * R, .012, 1.05 * R, .078 * k, .955 * R, .090 * k), (.900 * R, .092 * k), (.905 * R, .104 * k),
            (.86 * R, .150 * k, top_r + .34 * (R - top_r), top_z - .062, top_r + .012, top_z - .012)]

def bead(r, z, w, h):
    """a small ring standing proud of the stem"""
    return [(r, z), (r + w * 1.33, z + h * .05, r + w * 1.33, z + h * .95, r, z + h)]

def pawn():
    p = base(.283, .150, .215); s = p[0]
    zc = .690
    return path(s, *p[1:], *bead(.152, .206, .017, .030), (.118, .285, .090, .400, .084, .505), (.105, .514, .128, .512, .146, .518), (.166, .522, .166, .548, .146, .553), (.118, .560, .094, .566, .086, .580), *ball(zc, .138, .083)[1:])
def rook():
    p = base(.330, .200, .235); s = p[0]
    return path(s, *p[1:], *bead(.206, .226, .020, .034), (.172, .320, .152, .430, .152, .560), (.176, .566, .196, .566, .214, .572), (.236, .576, .236, .604, .214, .610), (.186, .618), (.186, .640, .200, .668, .232, .682), (.240, .690))
def stem(R, zt, r0, r1, ztop, col):
    p = base(R, r0, zt); s = p[0]
    segs = p[1:] + bead(r0 + .004, zt - .010, .021, .036) + [(r0 * .74, zt + (ztop - zt) * .26, r1 * 1.04, zt + (ztop - zt) * .62, r1, ztop)]
    z = ztop
    for w, h, r in col:                             # stacked collars
        segs += [(r1 + (w - r1) * .5, z + .006, w * .95, z + .002, w - .012, z + .008), (w + .010, z + .012, w + .010, z + h - .010, w - .012, z + h - .004), (w - .030, z + h + .004, r + .012, z + h + .004, r, z + h + .014)]
        z += h + .014; r1 = r
    return s, segs, z, r1
def bishop():
    s, g, z, r = stem(.318, .235, .172, .082, .650, [(.176, .036, .112), (.140, .026, .092)])
    return path(s, *g, (.100, z + .012)), z + .012
def queen():
    s, g, z, r = stem(.365, .262, .208, .100, .860, [(.214, .040, .140), (.172, .028, .116)])
    return path(s, *g, (.116, z + .02)), z + .02
def king():
    s, g, z, r = stem(.380, .270, .220, .108, .960, [(.226, .042, .150), (.184, .030, .124)])
    return path(s, *g, (.124, z + .02)), z + .02
def knight():
    p = base(.330, .215, .225); s = p[0]
    return path(s, *p[1:], *bead(.218, .214, .024, .036), (.205, .262), (.0, .262))
def disc(top):
    """a draught: a milled edge line, a dished ring and turned grooves; the top one has a plain middle for the crown"""
    R, h = .408, .205; m = h / 2
    seg = [(R - .016, 0), (R + .008, .003, R + .010, .030, R, m - .016), (R - .012, m), (R, m + .016), (R + .010, h - .030, R + .008, h - .003, R - .018, h)]
    seg += [(R - .056, h), (R - .066, h - .004, R - .070, h - .026, R - .086, h - .026), (R - .102, h - .026, R - .106, h - .006, R - .116, h - .004)]
    for r in ((.262,) if top else (.262, .222, .182, .142)): seg += [(r + .009, h - .004), (r, h - .017), (r - .009, h - .004)]
    seg += [(0, h - .004)] if top else [(.106, h - .004), (.098, h - .006, .092, h - .022, .076, h - .024), (.040, h - .034, .020, h - .036, 0, h - .036)]
    return path(seg[0], *seg[1:])

# ------------------------------------------------------------------ carved solids (signed distance)
@njit(fastmath=True, cache=True)
def pdist(px, py, X, Y, n):
    """signed distance to a closed outline, negative inside; also how far along the outline"""
    best = 1e18; ins = False; at = 0.; L = 0.
    for i in range(n):
        j = i + 1 if i + 1 < n else 0
        ax = X[i]; ay = Y[i]; ex = X[j] - ax; ey = Y[j] - ay; wx = px - ax; wy = py - ay
        l2 = ex * ex + ey * ey + 1e-18; t = (wx * ex + wy * ey) / l2
        t = 0. if t < 0 else 1. if t > 1 else t
        dx = wx - ex * t; dy = wy - ey * t; d = dx * dx + dy * dy; l = math.sqrt(l2)
        if d < best: best = d; at = L + t * l
        L += l
        if (ay > py) != (Y[j] > py) and px < ex * (py - ay) / (Y[j] - ay + 1e-18) + ax: ins = not ins
    d = math.sqrt(best)
    return (-d if ins else d), at

@njit(fastmath=True, cache=True)
def ss(a, b, x):
    t = (x - a) / (b - a); t = 0. if t < 0 else 1. if t > 1 else t
    return t * t * (3 - 2 * t)
@njit(fastmath=True, cache=True)
def smax(a, b, k):
    h = max(k - abs(a - b), 0.) / k; return max(a, b) + h * h * k * .25
@njit(fastmath=True, cache=True)
def smin(a, b, k): return -smax(-a, -b, k)

def spline(P, n=14):
    P = np.array(P, float); out = []
    for i in range(len(P)):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % len(P)], P[(i + 2) % len(P)]
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3))
    return np.array(out)

# the horse, seen from its right: (forward, up)
HORSE = spline([(.150, .170), (.166, .236), (.212, .296), (.246, .372), (.226, .450), (.176, .520), (.132, .575), (.128, .606), (.160, .612), (.205, .592), (.262, .570), (.308, .572), (.330, .596),
                (.352, .628), (.350, .672), (.318, .722), (.268, .784), (.216, .846), (.182, .896), (.160, .944), (.150, .996), (.122, 1.050), (.084, 1.008), (.052, .968),
                (-.010, .962), (-.086, .930), (-.158, .866), (-.214, .776), (-.250, .666), (-.268, .548), (-.268, .430), (-.246, .336), (-.214, .262), (-.200, .170)])

@njit(fastmath=True, cache=True)
def seg2(px, py, ax, ay, bx, by):
    ex = bx - ax; ey = by - ay; t = ((px - ax) * ex + (py - ay) * ey) / (ex * ex + ey * ey); t = 0. if t < 0 else 1. if t > 1 else t
    return math.hypot(px - ax - ex * t, py - ay - ey * t), t

@njit(fastmath=True, cache=True)
def horse(x, y, z, X, Y, n, total, s0, s1):
    d, at = pdist(y, z, X, Y, n); e = -d; ax = abs(x)
    if e < -.03: return max(e * -1., ax - .25)
    # half thickness: broad at the chest, slim at the nose and ears
    w = .205 - .085 * ss(.27, .62, z) + .018 * math.exp(-((y - .10) ** 2 + (z - .74) ** 2) / .012)
    w -= .042 * ss(.20, .34, y) * ss(.50, .60, z); w -= .036 * ss(.90, 1.03, z)
    ro = .118 - .030 * ss(.20, .33, y) * ss(.5, .6, z) - .045 * ss(.92, 1.0, z)
    t = max(0., min(1., e / ro)); h = w * (1. - (1. - t) ** 2.3) ** (1. / 2.0)
    # jaw: a raised plate with a firm rear edge
    dj = math.hypot(y - .118, (z - .708) * .92); h += .017 * ss(.118, .100, dj) * ss(.40, .60, z)
    h -= .010 * math.exp(-((dj - .126) / .012) ** 2) * ss(.20, .04, y)
    # cheek bone, a ridge from the eye to the nose
    q, tt = seg2(y, z, .186, .800, .312, .672); h += .010 * math.exp(-(q / .020) ** 2)
    q, tt = seg2(y, z, .165, .742, .262, .640); h -= .008 * math.exp(-(q / .020) ** 2)
    # eye: socket, ball and brow
    ey = y - .176; ez = z - .826; a = ey * .80 + ez * -.60; b = ey * .60 + ez * .80
    r = math.hypot(a / .040, b / (.027 - .10 * a)); h -= .013 * math.exp(-((r - 1.12) / .26) ** 2); h += .013 * math.sqrt(max(0., 1. - r * r)) if r < 1. else 0.
    q, tt = seg2(y, z, .130, .846, .172, .868); h += .011 * math.exp(-(q / .013) ** 2); q, tt = seg2(y, z, .172, .868, .212, .846); h += .011 * math.exp(-(q / .013) ** 2)
    # nostril and mouth
    q, tt = seg2(y, z, .314, .660, .330, .642); h -= .026 * math.exp(-(q / .0100) ** 2); h += .008 * math.exp(-((q - .019) / .009) ** 2)
    q, tt = seg2(y, z, .345, .612, .238, .634); h -= .020 * math.exp(-(q / .0062) ** 2) * (1. - .5 * tt)
    # mane: locks combed back from a parting line
    if s0 < at < s1:
        s = (at - s0) / (s1 - s0); wd = .118 - .030 * s; u = e / wd
        if u < 1.25:
            m = ss(1.12, .90, u) * ss(0., .05, s) * ss(1., .95, s); ph = s * 8.6 + .85 * u * u + .06 * math.sin(u * 6.); f = ph - math.floor(ph)
            lock = 1. - abs(2. * f - 1.) ** 2.6; f2 = ph * 3. - math.floor(ph * 3.); fine = 1. - abs(2. * f2 - 1.) ** 2.
            h += m * (.010 + .015 * lock + .0050 * fine)
    g = ax - h
    # a gap between the ears, and hollows in them
    g = smax(g, (.010 + (z - .962) * .22) - ax, .012) if z > .945 and y > .02 else g
    if z > .955:
        q, tt = seg2(y, z, .146, .972, .122, 1.022); g += .012 * math.exp(-(q / .009) ** 2)
    g = smax(g, d, .010)
    if z < .36: g = smin(g, max(math.hypot(x, y) - (.196 + .020 * ss(.30, .25, z)), z - .272), .045)
    return g * .8

@njit(parallel=True, fastmath=True, cache=True)
def grid_horse(xs, ys, zs, X, Y, n, total, s0, s1):
    out = np.empty((len(xs), len(ys), len(zs)), np.float32)
    for i in prange(len(xs)):
        for j in range(len(ys)):
            for k in range(len(zs)): out[i, j, k] = horse(xs[i], ys[j], zs[k], X, Y, n, total, s0, s1)
    return out

@njit(fastmath=True, cache=True)
def top(kind, x, y, z, X, Y, n, zb):
    r = math.hypot(x, y); a = math.atan2(y, x)
    if kind == 0:                                    # rook: a hollow turret with six merlons
        d, _ = pdist(r, z, X, Y, n); sec = math.pi / 3; am = (a / sec - math.floor(a / sec) - .5) * sec
        gap = max(abs(am) * max(r, .02) - .034, .872 - z); gap = max(gap, .10 - r); return smax(d, -gap, .010)
    if kind == 1:                                    # bishop: the mitre cut
        d, _ = pdist(r, z, X, Y, n); c = math.cos(.62); s = math.sin(.62); u = (y - .062) * c + (z - 1.030) * s; v = -(y - .062) * s + (z - 1.030) * c
        cut = max(abs(v) - .0125, -(u + .078)); return smax(d, -cut, .006)
    if kind == 2:                                    # queen: a coronet of nine points
        d, _ = pdist(r, z, X, Y, n); sec = 2 * math.pi / 9; am = (a / sec - math.floor(a / sec) - .5) * sec
        c = math.hypot(am * .205, z - zb) - .034; c = max(c, .125 - r); return smax(d, -c, .010)
    d, _ = pdist(r, z, X, Y, n)                       # king: dome and a cross with spread arms
    cz = zb; ax = abs(x); ay = abs(y)
    arm1 = max(max(abs(z - cz) - .064, ax - (.017 + .30 * abs(z - cz))), 0.) if False else max(abs(z - cz) - .088, ax - (.0215 + .30 * abs(z - cz)))
    arm2 = max(ax - .082, abs(z - cz) - (.0215 + .30 * ax)); cr = min(arm1, arm2); cr = smax(cr, ay - .030, .012)
    ft = max(max(ax - .027, ay - .027), abs(z - (cz - .094)) - .036)
    return smin(d, smin(cr, ft, .008), .010)

@njit(parallel=True, fastmath=True, cache=True)
def grid_top(kind, xs, ys, zs, X, Y, n, zb):
    out = np.empty((len(xs), len(ys), len(zs)), np.float32)
    for i in prange(len(xs)):
        for j in range(len(ys)):
            for k in range(len(zs)): out[i, j, k] = top(kind, xs[i], ys[j], zs[k], X, Y, n, zb)
    return out

def outline(runs):
    P = np.concatenate(runs); keep = [0]
    for i in range(1, len(P)):
        if np.linalg.norm(P[i] - P[keep[-1]]) > 1e-6: keep.append(i)
    return P[keep]

def carve(fn, lo, hi, res, tris):
    ax = [np.arange(lo[i] - res * 2, hi[i] + res * 3, res) for i in range(3)]
    g = fn(*ax); v, f, _, _ = measure.marching_cubes(g, 0.); v = np.stack([ax[i][0] + v[:, i] * res for i in range(3)], 1)
    me = bpy.data.meshes.new('c'); me.from_pydata(v.tolist(), [], f[:, ::-1].tolist()); ob = bpy.data.objects.new('c', me); bpy.context.collection.objects.link(ob)
    m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, tris / len(f)); m.use_collapse_triangulate = True
    ev = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V = np.array([q.co[:] for q in ev.vertices]); F = np.array([p.vertices[:] for p in ev.polygons])
    bpy.data.objects.remove(ob); e = res * .55; N = np.zeros_like(V)
    for i in range(3):                               # crisp normals straight from the solid
        for sg in (1, -1):
            q = V.copy(); q[:, i] += sg * e; N[:, i] += sg * np.array([fn(np.array([a]), np.array([b]), np.array([c]))[0, 0, 0] for a, b, c in q])
    N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
    a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; fl = (np.cross(b - a, c - a) * (N[F[:, 0]] + N[F[:, 1]] + N[F[:, 2]])).sum(1) < 0; F[fl] = F[fl][:, ::-1]
    print('  carved', len(f), '->', len(F)); return V, N, F

def turn(runs, seg):
    """spin a profile"""
    V, N, F = [], [], []; b = 0
    for P in runs:
        t = np.gradient(P, axis=0); 
        t[0] = P[1] - P[0]; t[-1] = P[-1] - P[-2]
        if len(P) > 2: t[0] = 2 * (P[1] - P[0]) - (P[2] - P[0]) / 2; t[-1] = 2 * (P[-1] - P[-2]) - (P[-1] - P[-3]) / 2
        nr = np.stack([t[:, 1], -t[:, 0]], 1); nr /= np.linalg.norm(nr, axis=1, keepdims=True) + 1e-12
        for i in range(len(P)):
            for k in range(seg):
                a = 2 * math.pi * k / seg; V.append((P[i][0] * math.cos(a), P[i][0] * math.sin(a), P[i][1])); N.append((nr[i][0] * math.cos(a), nr[i][0] * math.sin(a), nr[i][1]))
        for i in range(len(P) - 1):
            for k in range(seg):
                q, w = b + i * seg + k, b + i * seg + (k + 1) % seg
                if P[i][0] > 1e-6: F.append((q, w, q + seg))
                if P[i + 1][0] > 1e-6: F.append((w, w + seg, q + seg))
        b += len(P) * seg
    return np.array(V), np.array(N), np.array(F)

def join(*M):
    V, N, F = [], [], []; b = 0
    for v, n, f in M: V.append(v); N.append(n); F.append(f + b); b += len(v)
    return np.concatenate(V), np.concatenate(N), np.concatenate(F)

# ------------------------------------------------------------------ how much sky each point sees
def rays(n):
    out = []
    for i in range(n):
        z = (i + .5) / n; a = i * 2.399963; r = math.sqrt(1 - z * z); out.append((r * math.cos(a), r * math.sin(a), z))
    return np.array(out)
def sky(M, n=110):
    V, N, F = M; tr = BVHTree.FromPolygons(V.tolist(), F.tolist()); D = rays(n); DV = [Vector(d) for d in D]; A = np.zeros(len(V))
    for i in range(len(V)):
        c = D @ N[i]; o = Vector(V[i] + N[i] * .004); s = 0.
        for k in np.nonzero(c > .02)[0]:
            if tr.ray_cast(o, DV[k], 3.)[0] is None: s += c[k]
        A[i] = 2 * s / n
    return A
def ground(M, n=200, m=24, far=1.6):
    """sky seen by the board at growing distances from the piece"""
    V, N, F = M; tr = BVHTree.FromPolygons(V.tolist(), F.tolist()); D = rays(n); out = []
    for i in range(m):
        d = far * i / (m - 1); s = t = 0.
        for q in D:
            t += q[2]; s += q[2] if tr.ray_cast(Vector((d, 0, .001)), Vector(q), 4.)[0] is None else 0.
        out.append(s / t)
    return out

# ------------------------------------------------------------------ build
def closed(P, *extra): return np.array(list(P) + list(extra))
def build():
    S = {}; seg = 56
    S['P'] = turn(pawn(), 48)
    rk = rook(); z0 = .690
    wall = np.array([(.0, .60), (.10, .60), (.236, z0 - .004), (.246, .720), (.252, .760), (.252, .925), (.246, .931), (.196, .931), (.190, .925), (.186, .838), (.150, .826), (.0, .826)])
    f = lambda x, y, z: grid_top(0, x, y, z, wall[:, 0].copy(), wall[:, 1].copy(), len(wall), 0.)
    v = carve(f, (-.27, -.27, .664), (.27, .27, .94), .0052, 4200); S['R'] = join(turn(rk, seg), v)
    bp, zb = bishop(); H = 1.150
    pr = np.array([(0, zb - .03), (.092, zb - .03), (.100, zb + .004)] + [(.100 + .052 * math.sin(math.pi * .5 * min(1, t / .36)) if t < .36 else .152 * math.cos(math.pi * .5 * ((t - .36) / .64) ** 1.35), zb + .004 + t * (H - zb)) for t in np.linspace(.04, 1, 46)])
    pr = pr[pr[:, 1] < H - .012]; zc = H + .010; rb = .034; r0 = pr[-1][0]
    fin = [(rb * math.cos(a), zc + rb * math.sin(a)) for a in np.linspace(-.95, math.pi / 2, 16)]
    pr = np.concatenate([pr, np.array([p for p in fin if p[1] > pr[-1][1]])]); 
    f = lambda x, y, z: grid_top(1, x, y, z, pr[:, 0].copy(), pr[:, 1].copy(), len(pr), 0.)
    S['B'] = join(turn(bp, seg), carve(f, (-.17, -.17, zb - .008), (.17, .17, zc + rb), .0048, 4600))
    qp, zq = queen(); T = 1.330
    pr = np.array([(0, zq - .03), (.110, zq - .03), (.114, zq)] + [(.114 + .096 * t ** 1.9 + .010 * math.sin(math.pi * t), zq + t * (T - zq)) for t in np.linspace(.04, 1, 34)] + [(.206, T + .010), (.190, T + .010), (.172, T - .022), (.160, T - .026)] + [(.158 * math.cos(a), T - .026 + .088 * math.sin(a)) for a in np.linspace(.05, 1.38, 18)] + [(.018, T + .064)] + [(.040 * math.cos(a), T + .098 + .040 * math.sin(a)) for a in np.linspace(-1.0, math.pi / 2, 16)])
    f = lambda x, y, z: grid_top(2, x, y, z, pr[:, 0].copy(), pr[:, 1].copy(), len(pr), T + .012)
    S['Q'] = join(turn(qp, 60), carve(f, (-.23, -.23, zq - .008), (.23, .23, T + .14), .0052, 6400))
    kp, zk = king(); T = 1.420
    pk = np.array([(0, zk - .03), (.118, zk - .03), (.122, zk)] + [(.122 + .070 * t ** 1.5 + .012 * math.sin(math.pi * t), zk + t * (T - zk)) for t in np.linspace(.04, 1, 34)] + [(.202, T + .006), (.206, T + .018), (.200, T + .030), (.186, T + .034)] + [(.184 * math.cos(a), T + .034 + .072 * math.sin(a)) for a in np.linspace(.06, 1.36, 18)] + [(.028, T + .108), (0., T + .110)])
    f = lambda x, y, z: grid_top(3, x, y, z, pk[:, 0].copy(), pk[:, 1].copy(), len(pk), T + .222)
    S['K'] = join(turn(kp, 60), carve(f, (-.23, -.23, zk - .008), (.23, .23, T + .33), .0052, 5400))
    X, Y = HORSE[:, 0].copy(), HORSE[:, 1].copy(); sl = np.concatenate([[0], np.cumsum(np.linalg.norm(np.roll(HORSE, -1, 0) - HORSE, axis=1))]); s0 = sl[24 * 14 - 6]; s1 = sl[32 * 14 - 2]
    f = lambda x, y, z: grid_horse(x, y, z, X, Y, len(X), sl[-1], s0, s1)
    v = carve(f, (-.24, -.30, .246), (.24, .38, 1.06), .0044, 15000); S['N'] = join(turn(knight(), seg), v)
    S['D'] = turn(disc(False), 72); S['C'] = turn(disc(True), 72)
    return S

def order(F, nv):
    """walk the surface so neighbouring triangles sit together in the file, then number the points by first use"""
    adj = {}
    for i, t in enumerate(F):
        for a, b in ((0, 1), (1, 2), (2, 0)): adj.setdefault((min(t[a], t[b]), max(t[a], t[b])), []).append(i)
    seen = np.zeros(len(F), bool); out = []
    for s in range(len(F)):
        if seen[s]: continue
        q = [s]; seen[s] = True
        while q:
            i = q.pop(); out.append(i); t = F[i]
            for a, b in ((0, 1), (1, 2), (2, 0)):
                for j in adj[(min(t[a], t[b]), max(t[a], t[b]))]:
                    if not seen[j]: seen[j] = True; q.append(j)
    F = F[out]; mp = np.full(nv, -1); n = 0; idx = []
    for v in F.ravel():
        if mp[v] < 0: mp[v] = n; idx.append(v); n += 1
    return mp[F], np.array(idx)

def pack(S, A, G, names):
    """streams of small differences, deflated: positions, normals, sky, then triangles counted back from the newest point"""
    head = [struct.pack('<4sI', b'CHS2', len(names))]; streams = [bytearray() for _ in range(5)]
    zz = lambda d: ((d << 1) ^ (d >> 31)).astype(np.uint32)
    for k in names:
        V, N, F = S[k]; F, idx = order(F, len(V)); V, N, a = V[idx], N[idx], A[k][idx]
        head.append(struct.pack('<2I24B', len(V), len(F), *[round(g * 255) for g in G[k]]))
        p = np.round(V * 16000).astype(np.int32); d = zz(np.diff(p, axis=0, prepend=p[:1] * 0)).T.ravel(); streams[0] += (d & 255).astype(np.uint8).tobytes(); streams[1] += (d >> 8).astype(np.uint8).tobytes()
        q = np.round(N * 127).astype(np.int32); streams[2] += (np.diff(q, axis=0, prepend=q[:1] * 0).T.ravel() & 255).astype(np.uint8).tobytes()
        q = np.round(np.clip(a, 0, 1) * 255).astype(np.int32); streams[3] += (np.diff(q, prepend=0) & 255).astype(np.uint8).tobytes()
        hw = 0
        for v in F.ravel():
            c = hw - v
            if c == 0: hw += 1
            while c > 127: streams[4].append(128 | (c & 127)); c >>= 7
            streams[4].append(int(c))
    head.append(struct.pack('<5I', *map(len, streams))); return zlib.compress(b''.join(head) + b''.join(map(bytes, streams)), 9)

if __name__ == '__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True)
    S = build(); fast = '--fast' in sys.argv; A, G = {}, {}
    for k in S: A[k] = np.ones(len(S[k][0])) if fast else sky(S[k]); G[k] = [1.] * 24 if fast else ground(S[k])
    for k in S: print(k, len(S[k][0]), 'points', len(S[k][2]), 'triangles, height %.3f' % S[k][0][:, 2].max(), ' '.join('%.2f' % g for g in G[k][::4]))
    for name, ks in (('ch-set.bin', 'PNBRQK'), ('ck-set.bin', 'DC')):
        z = pack(S, A, G, ks); open(sys.argv[1] + '/' + name, 'wb').write(z); print(name, len(z), 'bytes')
    np.savez('/tmp/chset.npz', **{k + n: v for k in S for n, v in zip('VNF', S[k])})
