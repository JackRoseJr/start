"""Draws the cardboard, corrugated edge, paper and tape surfaces in ../tex. Every picture tiles.
   pip install numpy opencv-python ; python3 make-tex.py"""
import os
import cv2, numpy as np
R = np.random.default_rng(12); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tex')
def cloud(h, w, beta, lo=1, hi=1e9):  # seamless noise with a chosen roughness
    fy, fx = np.fft.fftfreq(h)[:, None] * h, np.fft.rfftfreq(w)[None] * w; f = np.sqrt(fx * fx + fy * fy); a = np.where((f >= lo) & (f <= hi), np.maximum(f, 1e-6) ** -beta, 0)
    n = np.fft.irfft2(a * np.exp(2j * np.pi * R.random(a.shape)), s=(h, w)); return ((n - n.mean()) / n.std()).astype('f4')
def fibres(h, w, n, ln, th, bend=.5):  # thin curved hairs, wrapped at the edges
    im = np.zeros((h, w), np.uint8)
    for _ in range(n):
        x, y, a, l = R.random() * w, R.random() * h, R.random() * np.pi, ln * (.4 + R.random()); b = (R.random() - .5) * bend; p = [(x, y)]
        for k in range(8): a += b / 2; x += np.cos(a) * l / 8; y += np.sin(a) * l / 8; p.append((x, y))
        p = np.array(p)
        for ox in (-w, 0, w):
            for oy in (-h, 0, h):
                q = p + (ox, oy)
                if q[:, 0].max() < 0 or q[:, 0].min() > w or q[:, 1].max() < 0 or q[:, 1].min() > h: continue
                cv2.polylines(im, [np.int32(q * 16)], False, int(90 + 165 * R.random()), th, cv2.LINE_AA, 4)
    return im.astype('f4') / 255
def normal(H, k):
    dx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * k; dy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * k; n = np.stack([-dx, dy, np.ones_like(H)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return np.uint8(np.clip(n * 127.5 + 127.5, 0, 255))
def save(n, a, q=88):
    a = np.uint8(np.clip(a, 0, 255)); cv2.imwrite(f'{OUT}/{n}.webp', a[..., ::-1] if a.ndim == 3 else a, [cv2.IMWRITE_WEBP_QUALITY, q]); print(n, a.shape, os.path.getsize(f'{OUT}/{n}.webp') // 1024, 'KB')
def tint(v, cols):  # 0..1 through a ramp of colours
    c = np.array(cols, 'f4'); t = np.clip(v, 0, 1) * (len(c) - 1); i = np.minimum(t.astype(int), len(c) - 2); f = (t - i)[..., None]; return c[i] * (1 - f) + c[i + 1] * f
S = 2048
# the outside of a box
big, mid, fine = cloud(S, S, 1.6, 1, 60), cloud(S, S, 1.0, 20, 400), cloud(S, S, .2, 200); dark, pale = fibres(S, S, 15000, 60, 1), fibres(S, S, 17000, 46, 1); long_ = fibres(S, S, 900, 150, 2, .9); x = np.arange(S) / S; flute = np.sin(x * 2 * np.pi * 44)[None].repeat(S, 0).astype('f4'); wob = cloud(S, S, 1.8, 1, 8)
v = .52 + big * .05 + mid * .035 + fine * .025 - dark * .2 + pale * .16 - long_ * .1 + flute * (.012 + .006 * np.clip(wob, -1, 1)); specks = cloud(S, S, .3, 90, 700); v -= np.clip(specks - 3.0, 0, 1) * .5
save('kraft_c', tint(v, [(96, 66, 38), (160, 118, 74), (196, 154, 106), (222, 186, 140), (240, 214, 176)]), 90); H = flute * 1.0 + mid * .35 + fine * .22 + pale * 1.1 + dark * .7 + big * .5; save('kraft_n', normal(cv2.GaussianBlur(H, (0, 0), .8), .55), 88); save('kraft_r', (.86 + fine * .02 + mid * .02 - pale * .08) * 255, 70)
# the cut edge: a wave of paper between two liners. One tile is 16 waves long
w, h = 2048, 256; X, Y = np.meshgrid(np.arange(w), np.arange(h)); ph = X / w * 2 * np.pi * 16; wave = h / 2 + np.sin(ph) * (h * .33); slope = np.abs(np.cos(ph)) * h * .33 * 2 * np.pi * 16 / w; d = np.abs(Y - wave) / np.sqrt(1 + slope ** 2); lin = np.minimum(np.abs(Y - 14), np.abs(Y - (h - 14))); jag = cloud(h, w, .7, 6, 500) * 2.2
paper = np.clip(1 - (np.minimum(d - 13, lin - 15) + jag) / 4, 0, 1); hole = np.clip(np.minimum(d, lin) / 60, 0, 1); n1 = cloud(h, w, .8, 8); face = tint(.62 + n1 * .06 - fibres(h, w, 1800, 24, 1) * .1, [(110, 76, 44), (178, 134, 88), (214, 174, 126), (238, 210, 170)]); inside = np.array([64, 40, 22], 'f4') * (1 - .55 * hole)[..., None]
save('edge_c', face * paper[..., None] + inside * (1 - paper[..., None]), 90); save('edge_n', normal(cv2.GaussianBlur(paper.astype('f4') * 30 + n1.astype('f4') * .6, (0, 0), 1.6), .12), 86)
# single-face corrugated card, for the roll: ridges run up and down, 24 to a tile
r = np.sin(x * 2 * np.pi * 24)[None].repeat(S // 2, 0).astype('f4'); a, b, c = cloud(S // 2, S, 1.2, 2, 200), fibres(S // 2, S, 9000, 40, 1), fibres(S // 2, S, 6000, 40, 1); save('ridge_c', tint(.5 + r * .16 + a * .04 + b * .14 - c * .14, [(84, 56, 32), (158, 114, 70), (198, 156, 108), (232, 200, 156)]), 88); save('ridge_n', normal(r * 9 + a * .4 + b * .8, .42), 86)
# white paper: writing paper with blue lines, and plain
p = 246 + cloud(1024, 1024, 1.2, 1, 80) * 2 + cloud(1024, 1024, .2, 100) * 1.4; pa = np.stack([p, p - 1, p - 5], -1); save('paper_c', pa, 86); pn = cloud(1024, 1024, 1.7, 2, 40) * 5 + cloud(1024, 1024, .4, 60) * .5; save('paper_n', normal(pn, .3), 84); li = pa.copy()
for k in range(16): yy = 32 + k * 64; li[yy - 1:yy + 2] = li[yy - 1:yy + 2] * .45 + np.array([96, 140, 200]) * .55
li[:, 150:153] = li[:, 150:153] * .4 + np.array([214, 92, 92]) * .6; save('lined_c', li, 86)
# brown parcel tape: shiny film with fine creases
t = cloud(512, 1024, 1.3, 2, 90); u = cloud(512, 1024, .5, 60); st = cloud(1, 1024, .6, 4).repeat(512, 0); save('tape_c', tint(.55 + t * .05 + st * .05, [(122, 80, 38), (168, 118, 62), (200, 152, 92)]), 86); save('tape_n', normal(st * 1.3 + t * 2.2 + u * .25, .35), 84)
# coir for the doormat
co = fibres(1024, 1024, 26000, 42, 2); cq = fibres(1024, 1024, 20000, 36, 2); save('coir_c', tint(.3 + co * .5 - cq * .22 + cloud(1024, 1024, 1.2, 2) * .05, [(52, 34, 18), (122, 84, 44), (180, 134, 78), (222, 184, 128)]), 82); save('coir_n', normal(cv2.GaussianBlur(co * 9 + cq * 6, (0, 0), 1), .5), 80)
