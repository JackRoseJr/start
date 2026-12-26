#!/usr/bin/env python3
"""Flat, seamless materials for the menus: walnut boards, mahogany, leather, baize, paper and brushed brass.

    python3 src/menus/materials.py OUTDIR [name ...]

Every picture repeats without a seam because all noise is made in the frequency domain.
Each surface has a colour map and a height map; the light comes from the upper left."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(sys.argv[1])
ONLY = sys.argv[2:]
OUT.mkdir(parents=True, exist_ok=True)


def noise(h, w, seed, lx=1.0, ly=1.0, beta=2.0, low=0.0, high=1e9):
    """Periodic noise; lx and ly are the stretch along x and y, low and high limit the waves per picture."""
    r = np.random.default_rng(seed)
    f = np.fft.rfft2(r.standard_normal((h, w)).astype(np.float32))
    fy = np.fft.fftfreq(h)[:, None] * h
    fx = np.fft.rfftfreq(w)[None, :] * w
    k = np.sqrt((fx * lx) ** 2 + (fy * ly) ** 2)
    k[0, 0] = 1
    a = k ** (-beta / 2.0)
    a[(k < low) | (k > high)] = 0
    a[0, 0] = 0
    n = np.fft.irfft2(f * a, s=(h, w)).astype(np.float32)
    return n / n.std()


def blur(a, s):
    h, w = a.shape
    fy = np.fft.fftfreq(h)[:, None]
    fx = np.fft.rfftfreq(w)[None, :]
    return np.fft.irfft2(np.fft.rfft2(a) * np.exp(-2 * (np.pi * s) ** 2 * (fx ** 2 + fy ** 2)), s=(h, w)).astype(np.float32)


def sm(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def ramp(t, stops):
    t = np.clip(t, 0, 1)
    xs = [s[0] for s in stops]
    return np.stack([np.interp(t, xs, [(s[1][c] / 255.0) ** 2.2 for s in stops]) for c in range(3)], -1).astype(np.float32)


def light(col, height, bump=1.0, gloss=0.0, rough=30.0, spec=(1.0, 0.95, 0.88), ao=0.0):
    """Lambert and a broad highlight from the upper left, with a little shade in the hollows."""
    gx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) * bump
    gy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) * bump
    nz = 1 / np.sqrt(1 + gx * gx + gy * gy)
    nx, ny = -gx * nz, -gy * nz
    L = np.array([-0.42, -0.62, 0.66]); L /= np.linalg.norm(L)
    H = L + np.array([0, 0, 1.0]); H /= np.linalg.norm(H)
    d = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1) / L[2]
    s = np.clip(nx * H[0] + ny * H[1] + nz * H[2], 0, 1) ** rough
    s0 = H[2] ** rough
    out = col * (0.32 + 0.68 * d)[..., None]
    if ao:
        out *= np.clip(1 + ao * (height - blur(height, 9)), .35, 1.25)[..., None]
    if gloss:
        out += (gloss * (s - s0 * .35))[..., None].clip(0) * np.array(spec, np.float32)
    return out


def save(name, rgb, q=80, size=None):
    im = Image.fromarray((np.clip(rgb, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8))
    if size:
        im = im.resize(size, Image.LANCZOS)
    im.save(OUT / (name + '.webp'), quality=q, method=6)
    im.save(OUT / (name + '.png'))
    print(name, im.size, (OUT / (name + '.webp')).stat().st_size // 1024, 'KB', 'mean', np.asarray(im).mean((0, 1)).round().astype(int).tolist(), flush=True)


def wood(h, w, seed, stops, rings=9.0, wide=1.0, pores=1.0, wave=1.0):
    """One board, its grain along x: rings cut at a slant, fibres, pores and a little figure across the grain."""
    y = (np.arange(h, dtype=np.float32) / h)[:, None]
    r = np.random.default_rng(seed)
    slow = noise(h, w, seed + 1, 1.0, .35, 4.2)
    yc = r.uniform(.2, .8)
    z = .25 + .55 * (noise(1, w, seed + 2, 1, 1, 4.0, 0, 5) * .5 + .8).clip(.05, 3)
    d = (y - yc) * wide + .035 * wave * slow
    f = np.sqrt((d * 2.1) ** 2 + (z * .55) ** 2) * rings + .10 * noise(h, w, seed + 3, 6, 1, 2.2, 6)
    p = f - np.floor(f)
    ring = sm(0, .72, p) * (1 - sm(.90, 1.0, p))
    fib = noise(h, w, seed + 4, 46, 1, 1.0, 14)
    fib2 = noise(h, w, seed + 5, 18, 1, 1.4, 6)
    fig = noise(h, w, seed + 6, 1.0, .16, 2.4, 5, 60)
    pr = noise(h, w, seed + 7, 26, 1, .55, h * .10, h * .42)
    pr = sm(1.25, 2.3, pr + .5 * (1 - ring)) * pores
    tone = .56 - .30 * ring + .055 * fib + .06 * fib2 + .035 * fig + .05 * blur(slow, 20)
    col = ramp(tone, stops)
    col *= (1 - .55 * pr)[..., None]
    height = .12 * fib - 1.0 * pr - .10 * ring
    return col, height


WALNUT = [(0, (24, 13, 8)), (.3, (52, 30, 18)), (.55, (84, 51, 31)), (.8, (112, 73, 46)), (1, (138, 96, 64))]
MAHOG = [(0, (34, 10, 5)), (.3, (74, 27, 13)), (.55, (112, 46, 22)), (.8, (142, 66, 34)), (1, (170, 92, 52))]


def boards():
    """Dark walnut boards with fine joints, for the wall and the table behind everything."""
    S, n = 2048, 6
    edges = np.linspace(0, S, n + 1).round().astype(int)
    col = np.zeros((S, S, 3), np.float32); hgt = np.zeros((S, S), np.float32)
    r = np.random.default_rng(5)
    for i in range(n):
        a, b = edges[i], edges[i + 1]
        c, z = wood(b - a, S, 100 + 17 * i, WALNUT, rings=r.uniform(5, 10), wide=r.uniform(.7, 1.3))
        c *= r.uniform(.80, 1.12) * np.array([1, r.uniform(.96, 1.02), r.uniform(.92, 1.04)], np.float32)
        s = int(r.uniform(0, S)); c = np.roll(c, s, 1); z = np.roll(z, s, 1)
        # a butt joint somewhere along the board
        x = np.abs((np.arange(S) - r.uniform(.1, .9) * S + S / 2) % S - S / 2)
        yy = np.minimum(np.arange(b - a), (b - a - 1) - np.arange(b - a)).astype(np.float32)
        gap = np.minimum(yy[:, None], x[None, :] * 1.0)
        edge = 1 - sm(0, 9, gap)
        groove = 1 - sm(0.5, 2.6, gap)
        z = z - 9.0 * edge ** 2
        c *= (1 - .88 * groove)[..., None]
        col[a:b] = c; hgt[a:b] = z
    save('walnut', light(col, hgt, .20, .030, 26), 72)


def mahogany():
    c, z = wood(1024, 4096, 900, MAHOG, rings=8, wide=1.1, wave=1.2)
    save('mahogany', light(c, z, .14, .0), 82)


def leather():
    """Pebbled hide: cells from many points, creased along their borders, with fine pores."""
    S = 1536; r = np.random.default_rng(11)
    G = 92; cell = S / G
    pts = (np.stack(np.meshgrid(np.arange(G), np.arange(G)), -1).reshape(-1, 2) + .5 + r.uniform(-.48, .48, (G * G, 2))) * cell
    from scipy.spatial import cKDTree
    P = np.concatenate([pts + [dx * S, dy * S] for dx in (-1, 0, 1) for dy in (-1, 0, 1)])
    keep = ((P > -80) & (P < S + 80)).all(1); P = P[keep]
    wx, wy = noise(S, S, 21, beta=3, low=6) * 5, noise(S, S, 22, beta=3, low=6) * 5
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    q = np.stack([(xx + wx).ravel(), (yy + wy).ravel()], 1)
    d = cKDTree(P).query(q, k=2, workers=-1)[0].astype(np.float32).reshape(S, S, 2)
    e = (d[..., 1] - d[..., 0])
    dome = sm(0, 11, e) * .8 + .2 * (1 - (d[..., 0] / cell).clip(0, 1) ** 2)
    fine = noise(S, S, 23, beta=1.2, low=90)
    big = noise(S, S, 24, beta=3.4, low=2, high=18)
    h = dome * 4.4 + fine * .22
    tone = .50 + .20 * (dome - .6) + .05 * big + .02 * fine
    col = ramp(tone, [(0, (20, 9, 6)), (.35, (48, 25, 17)), (.6, (74, 41, 27)), (1, (112, 68, 46))])
    save('leather', light(col, h, .42, .075, 20, ao=.05), 62)


def baize():
    """Card-table cloth: a dense nap of short fibres over a woven ground."""
    S = 2048; r = np.random.default_rng(31)
    nap = sum(noise(S, S, 40 + i, *(l, 1.0), 1.1, S * .06, S * .40) for i, l in enumerate((1, 2.2))) + noise(S, S, 43, 1.0, 2.2, 1.1, S * .06, S * .40)
    nap /= nap.std()
    clump = noise(S, S, 44, beta=2.6, low=8, high=160)
    big = noise(S, S, 45, beta=3.6, low=1, high=7)
    # loose fibres
    fib = np.zeros((S, S), np.float32)
    n = 26000; x = r.uniform(0, S, n); y = r.uniform(0, S, n); a = r.uniform(0, np.pi, n); k = r.normal(0, .05, n); v = r.uniform(.4, 1, n) * r.choice([-1, 1], n, p=[.35, .65])
    for t in range(26):
        fib[(y.astype(int) % S, x.astype(int) % S)] += v
        x += np.cos(a); y += np.sin(a); a += k
    fib = blur(fib, .7)
    h = nap * .8 + fib * 1.1 + clump * .5
    tone = .47 + .075 * nap + .018 * clump + .022 * big + .10 * fib
    col = ramp(tone, [(0, (4, 40, 30)), (.35, (9, 72, 54)), (.6, (18, 100, 76)), (1, (62, 150, 120))])
    save('baize', light(col, h, .10, .0), 58)


def paper():
    S = 1024
    f = noise(S, S, 61, 1.5, 1, 1.3, 40); m = noise(S, S, 62, beta=2.8, low=2, high=60); sp = noise(S, S, 63, beta=.6, low=150)
    tone = .62 + .035 * f + .05 * m - .10 * sm(3.1, 3.9, sp)
    col = ramp(tone, [(0, (150, 122, 82)), (.4, (214, 194, 156)), (.7, (240, 228, 200)), (1, (252, 246, 228))])
    save('paper', light(col, f * .6 + m, .10, .0), 72)


def brushed():
    """Brushed brass, its lines along x."""
    H, W = 512, 1024
    a = noise(H, W, 71, 90, 1, .5, 20); b = noise(H, W, 72, 30, 1, 1.2, 4)
    c = noise(H, W, 73, 1, 1, 3.4, 1, 5)
    tone = .58 + .045 * a + .05 * b + .05 * c
    col = ramp(tone, [(0, (104, 70, 24)), (.4, (172, 126, 52)), (.62, (210, 166, 84)), (.82, (238, 206, 132)), (1, (255, 238, 190))])
    save('brushed', light(col, a * .35 + b * .2, .25, .05, 40), 76)
    np.save(OUT / 'brushed.npy', a)


for fn in (boards, mahogany, leather, baize, paper, brushed):
    if not ONLY or fn.__name__ in ONLY:
        fn()
