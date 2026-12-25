"""Ground height for every map kind. Mirrored exactly in js/terrain.js."""
import math

GROUND_SIZE = 24.0
GROUND_SEGS = 48
KINDS = ("flat", "table", "city", "hills", "dunes", "craters", "mountain", "valley", "island", "seabed")


def _clamp(v, a, b):
    return a if v < a else b if v > b else v


def height(kind, x, z, s):
    n = (0.18 * math.sin(0.9 * x + s) * math.cos(0.7 * z + 2 * s)
         + 0.10 * math.sin(1.7 * x + 0.5 * z + 3 * s)
         + 0.06 * math.cos(2.3 * z - 0.8 * x + s))
    r = math.sqrt(x * x + z * z)
    e = _clamp((r - 2.5) / 4.0, 0.0, 1.0)
    e = e * e * (3 - 2 * e)
    if kind in ("table", "city"):
        return 0.0
    if kind == "flat":
        return n * 0.4 * e
    if kind == "hills":
        return n * 0.4 + e * (n * 2.5 + 0.5 * (math.sin(0.4 * x + s) + 1))
    if kind == "dunes":
        return e * (0.6 * math.sin(0.45 * x + 0.25 * z + s) + 0.5) + n * 0.3
    if kind == "craters":
        h = n * 0.5 * e
        for i in range(6):
            cx = 7 * math.sin(s * 3 + i * 2.1)
            cz = 7 * math.cos(s * 5 + i * 1.7)
            d = math.sqrt((x - cx) ** 2 + (z - cz) ** 2)
            h += e * (-0.5 * math.exp(-d * d / 1.5) + 0.25 * math.exp(-((d - 1.5) ** 2) / 0.25))
        return h
    if kind == "mountain":
        return (n * 0.5 * e + 5.0 * math.exp(-(x * x + (z + 9) ** 2) / 14.0)
                + 3.0 * math.exp(-((x - 7) ** 2 + (z + 7) ** 2) / 10.0))
    if kind == "valley":
        return n * 0.5 * e + e * 0.06 * x * x
    if kind == "island":
        return 0.15 + n * 0.4 * e - e * max(0.0, r - 6.5) * 0.35
    if kind == "seabed":
        return e * (0.08 * math.sin(2 * x + s) + n * 0.5)
    return 0.0
