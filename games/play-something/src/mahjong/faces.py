#!/usr/bin/env python3
"""Draws the mahjong tile faces and packs them into one picture (real/mj-faces.webp).
Cell = 100 x 130 units.  Order: c1-9 d1-9 b1-9 wE wS wW wN gR gG gW f0-7, then the easy-to-read c1-9 and winds, then a row of corner numbers.
Characters: LXGW WenKai TC (SIL OFL 1.1).  Latin: Domine (SIL OFL 1.1).
usage: faces.py fontdir out.webp   (fontdir holds the unpacked npm package @fontsource/lxgw-wenkai-tc)"""
import base64, glob, math, os, random, sys, asyncio, io
from fontTools.ttLib import TTFont
FD, OUT = sys.argv[1], sys.argv[2]
BL, GN, RD, BK = '#16429c', '#0c6b39', '#b8171c', '#15182a'
CH = '一二三四五六七八九'
need = CH + '萬東南西北中發梅蘭菊竹春夏秋冬'
css = ''
left = set(need)
for f in sorted(glob.glob(FD + '/x_fontsource-lxgw-wenkai-tc*/package/files/*-700-normal.woff2')):
    c = TTFont(f).getBestCmap(); h = [x for x in left if ord(x) in c]
    if h:
        left -= set(h); css += "@font-face{font-family:K;src:url(data:font/woff2;base64,%s);unicode-range:%s}" % (base64.b64encode(open(f, 'rb').read()).decode(), ','.join('U+%X' % ord(x) for x in h))
assert not left
css += "@font-face{font-family:DM;src:url(data:font/woff2;base64,%s)}" % base64.b64encode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../real/3-domine.woff2'), 'rb').read()).decode()
f1 = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')
P = lambda d, fill='none', st=None, w=0, ex='': '<path d="%s" fill="%s"%s %s/>' % (d, fill, ' stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"' % (st, w) if st else '', ex)
C = lambda x, y, r, fill='none', st=None, w=0: '<circle cx="%s" cy="%s" r="%s" fill="%s"%s/>' % (f1(x), f1(y), f1(r), fill, ' stroke="%s" stroke-width="%s"' % (st, w) if st else '')
def T(s, x, y, z, col, fam='K', ex=''):
    return '<text x="%s" y="%s" font-family="%s" font-size="%s" text-anchor="middle" fill="%s" stroke="%s" stroke-width="%s" stroke-linejoin="round" paint-order="stroke" %s>%s</text>' % (x, y, fam, z, col, col, 1.1 if fam == 'K' else .4, ex, s)
def G(s, x=0, y=0, r=0, k=1, kx=None): return '<g transform="translate(%s %s) rotate(%s) scale(%s %s)">%s</g>' % (f1(x), f1(y), f1(r), f1(kx if kx is not None else k), f1(k), s)
# ---------------------------------------------------------------- circles
def pip(x, y, r, a, b):
    s = C(x, y, r * .90, 'none', a, r * .20)
    n = 8
    for i in range(n):
        t = i * math.tau / n; s += G(P('M0 %s Q%s %s 0 %s Q%s %s 0 %s Z' % (f1(-r * .30), f1(r * .17), f1(-r * .48), f1(-r * .70), f1(-r * .17), f1(-r * .48), f1(-r * .30)), a), x, y, math.degrees(t))
    return s + C(x, y, r * .20, b)
def rosette():
    x, y = 50, 65; s = C(x, y, 41, 'none', GN, 4.6) + C(x, y, 35.6, 'none', GN, 1.2)
    for i in range(24): s += G(P('M0 -26 Q4 -30 0 -34.4 Q-4 -30 0 -26Z', RD if i % 2 else BL), x, y, i * 15)
    s += C(x, y, 24.4, 'none', BL, 2.6)
    for i in range(12): s += G(P('M0 -11 C5.4 -14 4.6 -20 0 -22.6 C-4.6 -20 -5.4 -14 0 -11Z', RD), x, y, i * 30)
    s += C(x, y, 9.8, 'none', GN, 2.4)
    for i in range(6): s += G(P('M0 0 C3.6 -2.4 2.6 -6.2 0 -7.6 C-2.6 -6.2 -3.6 -2.4 0 0Z', RD), x, y, i * 60)
    return s
A, Bb, Cc = (GN, RD), (BL, RD), (RD, GN)
D = {2: [(50, 35, 21, A), (50, 95, 21, Bb)], 3: [(25, 28, 17.5, Bb), (50, 65, 17.5, Cc), (75, 102, 17.5, A)],
     4: [(28, 36, 19, Bb), (72, 36, 19, A), (28, 94, 19, A), (72, 94, 19, Bb)],
     5: [(25, 28, 17, Bb), (75, 28, 17, A), (50, 65, 17, Cc), (25, 102, 17, A), (75, 102, 17, Bb)],
     6: [(28, 26, 17, A), (72, 26, 17, A)] + [(x, y, 17, Cc) for y in (68, 105) for x in (28, 72)],
     7: [(21, 21, 13.5, A), (50, 33, 13.5, A), (79, 45, 13.5, A)] + [(x, y, 14.5, Cc) for y in (78, 109) for x in (31, 69)],
     8: [(x, y, 14.2, Bb) for y in (20, 50, 80, 110) for x in (30, 70)],
     9: [(x, y, 14.4, k) for y, k in ((25, A), (65, Cc), (105, Bb)) for x in (19, 50, 81)]}
# ---------------------------------------------------------------- bamboo
def stick(x, y, h, w, c, rot=0):
    hw, hh = w / 2, h / 2
    def half(t):   # t from -1 to 1 along the cane: swollen ends and a node in the middle
        e = max(0, 1 - ((1 - abs(t)) * hh / (hw * 1.5)) ** 2); m = max(0, 1 - (t * hh / (hw * .8)) ** 2)
        k = .60 + .42 * max(0, 1 - abs((1 - abs(t)) * hh - hw * .75) / (hw * 1.1)) ** 1.2 + .46 * m
        return hw * k * (1 if e == 0 else max(0, 1 - max(0, 1 - (1 - abs(t)) * hh / (hw * .55)) ** 2) ** .5)
    pts = [(half(-1 + 2 * i / 44), -hh + h * i / 44) for i in range(45)]
    d = 'M' + ' L'.join('%s %s' % (f1(a), f1(b)) for a, b in pts) + ' L' + ' L'.join('%s %s' % (f1(-a), f1(b)) for a, b in reversed(pts)) + 'Z'
    s = P(d, c) + P('M0 %s V%s M0 %s V%s' % (f1(-hh + hw * .8), f1(-hw * 1.1), f1(hw * 1.1), f1(hh - hw * .8)), 'none', '#f3ead6', f1(w * .13)) + P('M%s 0 H%s' % (f1(-hw * .66), f1(hw * .66)), 'none', '#f3ead6', f1(w * .11))
    return G(s, x, y, rot)
def bamboo(n):
    if n == 2: return stick(50, 35, 50, 18, GN) + stick(50, 95, 50, 18, BL)
    if n == 3: return stick(50, 35, 50, 18, GN) + stick(28, 95, 50, 18, BL) + stick(72, 95, 50, 18, GN)
    if n == 4: return stick(28, 35, 50, 18, BL) + stick(72, 35, 50, 18, GN) + stick(28, 95, 50, 18, GN) + stick(72, 95, 50, 18, BL)
    if n == 5: return stick(23, 35, 50, 16.5, GN) + stick(77, 35, 50, 16.5, BL) + stick(50, 65, 52, 16.5, RD) + stick(23, 95, 50, 16.5, BL) + stick(77, 95, 50, 16.5, GN)
    if n == 6: return ''.join(stick(x, 35, 50, 16.5, GN) + stick(x, 95, 50, 16.5, BL) for x in (22, 50, 78))
    if n == 7: return stick(50, 23, 32, 15, RD) + ''.join(stick(x, y, 32, 15, c) for y, c in ((66, GN), (107, BL)) for x in (22, 50, 78))
    if n == 8:
        s = stick(16, 36, 48, 13.5, GN) + stick(84, 36, 48, 13.5, GN) + stick(39, 38, 44, 13.5, GN, -28) + stick(61, 38, 44, 13.5, GN, 28)
        return s + stick(16, 94, 48, 13.5, BL) + stick(84, 94, 48, 13.5, BL) + stick(39, 92, 44, 13.5, BL, 28) + stick(61, 92, 44, 13.5, BL, -28)
    return ''.join(stick(x, y, 33, 15, c) for x, c in ((21, GN), (50, RD), (79, BL)) for y in (24, 65, 106))
def bird():
    s = P('M16 116 C34 108 60 112 86 104', 'none', '#6b4318', 4) + P('M70 108 C78 100 84 102 90 95', 'none', GN, 2.2)
    for i, (a, c) in enumerate(((-58, GN), (-46, BL), (-34, GN), (-22, BL), (-10, GN))):   # tail feathers
        s += G(P('M0 0 C9 18 9 42 0 62 C-9 42 -9 18 0 0Z', c) + P('M0 6 V54', 'none', '#f3ead6', 1.1) + C(0, 49, 5.4, RD) + C(0, 49, 2.5, '#e9b93a'), 58, 66, a + 8)
    s += P('M30 34 C24 48 28 74 46 84 C62 90 76 78 74 64 C70 52 54 52 48 42 C45 36 44 30 38 27 C33 26 31 30 30 34Z', GN)
    for k, (x, y, c) in enumerate(((41, 60, BL), (49, 67, RD), (57, 73, BL))):
        for j in range(4): s += G(P('M0 0 C5 3 5 10 0 13 C-5 10 -5 3 0 0Z', c, '#f3ead6', .7), x + j * 5.2 - k * 1.5, y - 7 + j * 1.6, -38 + j * 5)
    for j in range(5): s += P('M%s %s q3 -2.4 6 0' % (31.5 + j * .8, 42 + j * 6.4), 'none', '#f3ead6', 1)
    s += C(35, 26, 10, GN) + C(32.5, 24.5, 3.5, '#f3ead6') + C(32, 24.6, 1.8, BK) + P('M26 25 L15 29.500 L27 31.500Z', RD)
    for a in (-28, -8, 12): s += G(P('M0 0 Q2 -8 0 -14', 'none', RD, 1.8) + C(0, -15, 2.6, RD), 38, 17, a)
    return s + P('M48 84 L46 108 M56 84 L58 107 M46 108 l-6 3 M46 108 l5 3 M58 107 l-5 3.500 M58 107 l6 2', 'none', RD, 2.4)
# ---------------------------------------------------------------- flowers
def leaf(x, y, l, w, r, c=GN, v='#cfe3b4'): return G(P('M0 0 C%s %s %s %s 0 %s C%s %s %s %s 0 0Z' % tuple(f1(q) for q in (w, -l * .25, w * .8, -l * .7, -l, -w * .8, -l * .7, -w, -l * .25)), c) + P('M0 %s V%s' % (f1(-l * .08), f1(-l * .84)), 'none', v, .9), x, y, r)
def bloom(x, y, r, n, c1, c2, shape='round', cen='#e0a21a', stam=0, rot=0):
    s = ''
    for i in range(n):
        if shape == 'round': d = 'M0 0 C%s %s %s %s 0 %s C%s %s %s %s 0 0Z' % tuple(f1(r * q) for q in (.62, -.22, .60, -1.0, -1.0, -.60, -1.0, -.62, -.22))
        elif shape == 'notch': d = 'M0 0 C%s %s %s %s %s %s L0 %s L%s %s C%s %s %s %s 0 0Z' % tuple(f1(r * q) for q in (.55, -.3, .62, -.8, .22, -1.02, -.88, -.22, -1.02, -.62, -.8, -.55, -.3))
        else: d = 'M0 0 C%s %s %s %s 0 %s C%s %s %s %s 0 0Z' % tuple(f1(r * q) for q in (.26, -.3, .24, -.75, -1.0, -.24, -.75, -.26, -.3))
        s += G(P(d, c1, c2, f1(max(.7, r * .055))) + P('M0 %s V%s' % (f1(-r * .32), f1(-r * .72)), 'none', c2, f1(max(.6, r * .05))), x, y, rot + i * 360 / n)
    for i in range(stam): t = math.radians(rot + 14 + i * 360 / stam); s += P('M%s %s L%s %s' % (f1(x), f1(y), f1(x + math.cos(t) * r * .46), f1(y + math.sin(t) * r * .46)), 'none', cen, .9) + C(x + math.cos(t) * r * .48, y + math.sin(t) * r * .48, r * .065, cen)
    return s + C(x, y, r * .17, cen)
def mark(ch, n, col): return T(ch, 17, 27, 21, col) + T(str(n), 85, 25, 17, col, 'DM', 'font-weight="700"')
def flowers():
    o = []; PK, DP = '#d8426b', '#8f1738'
    s = P('M22 122 C34 102 28 88 46 72 C60 60 62 48 82 34', 'none', '#5a3517', 5) + P('M44 74 C34 62 34 52 27 44 M60 60 C70 66 78 66 88 74', 'none', '#5a3517', 3)
    for x, y, r, q in ((48, 74, 17, 0), (70, 46, 15, 20), (28, 46, 12, 10), (84, 76, 11, 30), (32, 104, 11, 5)): s += bloom(x, y, r, 5, PK, DP, 'round', '#f0c23c', 8, q)
    o.append(s + C(86, 32, 4, PK) + C(60, 58, 3.4, PK) + mark('梅', 1, RD))
    s = ''.join(P('M50 122 C%s %s %s %s %s %s' % q, 'none', GN, w) for q, w in (((40, 90, 26, 72, 8, 66), 4.6), ((44, 80, 34, 52, 16, 42), 4), ((54, 84, 66, 54, 92, 52), 4.6), ((58, 94, 78, 80, 94, 84), 4), ((50, 90, 54, 60, 50, 34), 3)))
    for x, y, r, q in ((50, 46, 18, 0), (70, 78, 14, 24), (34, 82, 13, -20)): s += bloom(x, y, r, 5, '#7a4bc0', '#3f1f80', 'slim', '#e8b62e', 0, q) + bloom(x, y, r * .55, 3, '#c46ad0', '#6d2480', 'round', '#f3d15a', 0, q + 36)
    o.append(s + mark('蘭', 2, BL))
    s = P('M50 74 C48 92 52 108 48 122', 'none', GN, 4) + leaf(50, 104, 30, 9, -62) + leaf(49, 112, 32, 9, 58) + leaf(50, 92, 24, 8, 66)
    for r, n, q, c in ((34, 22, 0, '#e2951b'), (27, 18, 9, '#eeb02a'), (19, 14, 4, '#f6c840'), (11, 9, 12, '#fbdc6c')): s += bloom(50, 62, r, n, c, '#a4600c', 'slim', '#b06a10', 0, q)
    o.append(s + mark('菊', 3, '#a8620c'))
    s = ''
    for x, w, c, t in ((36, 8.5, GN, 0), (60, 7, '#2b8a4c', 9), (76, 5, '#1c7a45', 3)):
        for k in range(4): y = 122 - k * 27 - t; s += '<rect x="%s" y="%s" width="%s" height="25" rx="2.4" fill="%s"/>' % (f1(x - w / 2), f1(y - 25), w, c) + P('M%s %s v18' % (f1(x - w * .22), f1(y - 21)), 'none', '#bfe0b0', 1)
    for x, y, r in ((36, 70, -58), (36, 70, -84), (36, 70, -110), (60, 58, 64), (60, 58, 92), (60, 58, 116), (76, 86, 70), (76, 86, 104), (36, 42, 52), (36, 42, 28), (60, 32, -40), (60, 32, 20)): s += leaf(x, y, 25, 4.6, r, '#13683a')
    o.append(s + mark('竹', 4, GN))
    s = P('M50 78 C48 96 54 108 50 122', 'none', GN, 4) + leaf(50, 100, 36, 12, -64) + leaf(51, 104, 36, 12, 62) + leaf(50, 116, 24, 9, -40)
    for r, n, q, c in ((31, 9, 0, '#e0527e'), (25, 8, 20, '#ea6d92'), (18, 7, 8, '#f28dab'), (11, 6, 30, '#f8b3c6')): s += bloom(50, 62, r, n, c, '#a01c4c', 'notch', '#f0c23c', 0, q)
    o.append(s + mark('春', 1, GN))
    s = P('M8 106 Q50 92 92 106 Q50 124 8 106Z', '#1f8052') + P('M50 106 L20 103 M50 106 L80 103 M50 106 L36 114 M50 106 L66 114 M50 106 L50 98', 'none', '#9fd3a6', 1) + P('M50 102 C52 92 48 86 50 78', 'none', GN, 3.6)
    for a in (-74, -50, -26, 0, 26, 50, 74): s += G(P('M0 0 C12 -12 11 -34 0 -46 C-11 -34 -12 -12 0 0Z', '#e8709c' if abs(a) % 50 else '#f293b4', '#a8265c', 1.1) + P('M0 -8 V-36 M-3 -10 Q-6 -22 -3 -33 M3 -10 Q6 -22 3 -33', 'none', '#b83a6c', .7), 50, 84, a)
    o.append(s + P('M42 82 Q50 72 58 82 Q50 90 42 82Z', '#f0c23c') + mark('夏', 2, RD))
    s = P('M86 28 C70 44 56 62 30 116', 'none', '#6b3a14', 3.6)
    def maple(x, y, k, r, c, e): return G(P('M0 24 L-1 10 L-10 14 L-9 8 L-22 6 L-17 1 L-24 -8 L-14 -8 L-13 -15 L-6 -9 L-6 -22 L0 -30 L6 -22 L6 -9 L13 -15 L14 -8 L24 -8 L17 1 L22 6 L9 8 L10 14 L1 10Z', c, e, .9) + P('M0 22 V-22 M0 6 L-17 -5 M0 6 L17 -5 M0 9 L-14 6 M0 9 L14 6', 'none', e, .9), x, y, r, k)
    s += maple(50, 62, 1.12, -14, '#d2441b', '#7c1d08') + maple(28, 92, .74, 24, '#e08a1e', '#8c4a08') + maple(76, 88, .82, -36, '#c32a1c', '#6e120a') + maple(72, 36, .6, 30, '#e6a326', '#8c5608')
    o.append(s + mark('秋', 3, '#a8480c'))
    s = P('M14 118 C30 96 44 92 58 70 C68 54 78 48 90 30', 'none', '#4a3a30', 4.6) + P('M46 86 C36 74 32 66 20 62 M66 58 C76 64 82 72 92 74', 'none', '#4a3a30', 2.8)
    for x, y, r, q in ((56, 68, 15, 0), (80, 44, 13, 24), (24, 64, 11, 12), (88, 76, 10, 8), (32, 98, 12, 32)): s += bloom(x, y, r, 5, '#cfe2f3', '#2f66ad', 'round', '#e0a21a', 8, q)
    def flake(x, y, r): return ''.join(G(P('M0 0 V%s M0 %s l%s %s M0 %s l%s %s' % tuple(f1(v) for v in (-r, -r * .55, r * .28, -r * .26, -r * .55, -r * .28, -r * .26)), 'none', '#3f78bd', 1.3), x, y, i * 60) for i in range(6))
    o.append(s + flake(44, 32, 8.5) + flake(66, 104, 9.5) + flake(12, 88, 6) + mark('冬', 4, BL)); return o
def frame():
    s = ''
    for m, w in ((10, 4.2), (17.5, 1.5)): s += '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="none" stroke="%s" stroke-width="%s"/>' % (m, m, 100 - 2 * m, 130 - 2 * m, 7 if m < 12 else 3, BL, w)
    for x, y, r in ((24, 24, 0), (76, 24, 90), (76, 106, 180), (24, 106, 270)): s += G(P('M0 14 V4 Q0 0 4 0 H14 M5 12 V8 Q5 5 8 5 H12', 'none', BL, 2), x, y, r)
    for i in range(6): s += P('M%s 13.8 l3 3.4 l3 -3.4 M%s 116.2 l3 -3.4 l3 3.4' % (28 + i * 7.6, 28 + i * 7.6), 'none', BL, .9)
    for i in range(9): s += P('M13.8 %s l3.4 3 l-3.4 3 M86.2 %s l-3.4 3 l3.4 3' % (32 + i * 7.6, 32 + i * 7.6), 'none', BL, .9)
    return s
cells = [T(CH[i], 50, 58, 60, BL) + T('萬', 50, 119, 58, RD) for i in range(9)]
cells += [rosette()] + [''.join(pip(x, y, r, *k) for x, y, r, k in D[n]) for n in range(2, 10)]
cells += [G(bird(), 3, 6, 0, .91)] + [bamboo(n) for n in range(2, 10)]
cells += [T(c, 50, 96, 88, BK) for c in '東南西北'] + [T('中', 50, 98, 96, RD), T('發', 50, 97, 90, GN), frame()] + [G(x, 4, 5, 0, .92) for x in flowers()]
cells += [T(str(i + 1), 50, 67, 76, BL, 'DM', 'font-weight="700"') + T('萬', 50, 119, 46, RD) for i in range(9)]
cells += [T(a, 50, 68, 70, BK, 'DM', 'font-weight="700"') + T(b, 50, 118, 44, BL) for a, b in zip('ESWN', '東南西北')]
W, H, NX = 288, 374, 7; rows = math.ceil(len(cells) / NX); GH = 144
svg = ''.join('<svg x="%d" y="%d" width="%d" height="%d" viewBox="0 0 100 130" overflow="hidden">%s</svg>' % (i % NX * W, i // NX * H, W, H, c) for i, c in enumerate(cells))
svg += ''.join('<svg x="%d" y="%d" width="144" height="144" viewBox="0 0 100 100">%s</svg>' % (i * 144, rows * H, T(g, 50, 80, 84, BK, 'DM', 'font-weight="700"')) for i, g in enumerate(['1', '2', '3', '4', '5', '6', '7', '8', '9', 'E', 'S', 'W', 'N']))
TW, TH = W * NX, rows * H + GH; print(len(cells), rows, TW, TH)
async def main():
    from playwright.async_api import async_playwright
    from PIL import Image
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); pg = await b.new_page(viewport={'width': TW, 'height': TH})
        await pg.set_content('<style>%s body{margin:0;background:transparent}</style><svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" style="display:block">%s</svg>' % (css, TW, TH, svg)); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(800)
        im = Image.open(io.BytesIO(await pg.screenshot(omit_background=True))).convert('RGBA'); await b.close(); im.save(OUT, quality=86, method=6, alpha_quality=90); im.save(OUT.replace('.webp', '.png'))
        bg = Image.new('RGB', im.size, '#ece2cc'); bg.paste(im, (0, 0), im); bg.save(OUT.replace('.webp', '-view.jpg'), quality=88)
asyncio.run(main())
