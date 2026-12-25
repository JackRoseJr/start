#!/usr/bin/env python3
"""Writes data/models.json, data/pieces.json and maps/*.json.

Run with plain Python (no Blender): python3 tools/make_recipes.py
A shape is [type, color, centre, size, rotationDegrees, options].
Types: box (opt t=top scale), prism (opt n=sides, t=top scale), gem (opt d=detail), tri.
Part joints and shape centres are in model space, Y up, model faces +Z.
"""
import json
import math
import os
import random

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

RED, ORANGE, YELLOW, LIME = "#e8483f", "#f58a2e", "#f9d13c", "#9ccc45"
GREEN, TEAL, SKY, BLUE = "#3f9e5a", "#2fb5a8", "#68c3ef", "#3d6fd1"
NAVY, PURPLE, PINK, ROSE = "#33407a", "#8a5cc7", "#f58bb4", "#d6456f"
BROWN, TAN, SKIN, DARK_SKIN = "#8c5a3b", "#d9b07c", "#f6c9a0", "#a86b45"
WHITE, CREAM, GREY, DGREY = "#f7f4ec", "#f2e4c4", "#a9adb5", "#5d616b"
BLACK, GOLD, ICE, MINT = "#2b2a30", "#e3ad2f", "#cfeaf7", "#bfe8cf"


def sh(kind, color, c, s, r=(0, 0, 0), **opt):
    out = [kind, color, [round(v, 3) for v in c], [round(v, 3) for v in s], list(r)]
    if opt:
        out.append(opt)
    return out


def box(color, c, s, r=(0, 0, 0), t=1):
    return sh("box", color, c, s, r) if t == 1 else sh("box", color, c, s, r, t=t)


def prism(color, c, s, n=6, t=1, r=(0, 0, 0)):
    return sh("prism", color, c, s, r, n=n, t=t)


def cone(color, c, s, n=4, r=(0, 0, 0)):
    return prism(color, c, s, n=n, t=0, r=r)


def gem(color, c, s, r=(0, 0, 0), d=0):
    return sh("gem", color, c, s, r, d=d)


def tri(color, c, s, r=(0, 0, 0)):
    return sh("tri", color, c, s, r)


def leaf_rotation(angle, droop):
    """Euler XYZ degrees for a flat triangle lying out from a trunk, tip drooping."""
    d = (math.sin(angle) * math.cos(droop), -math.sin(droop), math.cos(angle) * math.cos(droop))
    n = (math.sin(angle) * math.sin(droop), math.cos(droop), math.cos(angle) * math.sin(droop))
    x = (d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0])
    ry = math.asin(max(-1.0, min(1.0, n[0])))
    rx = math.atan2(-n[1], n[2])
    rz = math.atan2(-d[0], x[0])
    return tuple(round(math.degrees(v), 2) for v in (rx, ry, rz))


def part(name, parent, joint, shapes):
    return {"n": name, "p": parent, "j": [round(v, 3) for v in joint], "s": shapes}


def eyes(x, y, z, size=0.07):
    return [gem(BLACK, (sx * x, y, z), (size, size, size * 0.6)) for sx in (-1, 1)]


MODELS = []


def model(mid, name, cat, parts):
    MODELS.append({"id": mid, "name": name, "cat": cat, "parts": parts})


# ---------- people ----------
def person(mid, name, shirt, legs, hair, skin=SKIN, hat=None, extra=None, skirt=False):
    head = [gem(skin, (0, 1.55, 0), (0.55, 0.55, 0.5), d=1)] + eyes(0.1, 1.58, 0.24)
    head.append(box(ROSE, (0, 1.44, 0.24), (0.14, 0.035, 0.03)))
    head.append(cone(hair, (0, 1.82, -0.02), (0.62, 0.24, 0.56), n=6))
    head += hat or []
    torso = [prism(shirt, (0, 0.98, 0), (0.62, 0.66, 0.42), n=4, t=0.55 if skirt else 0.75)]
    if skirt:
        torso.append(cone(shirt, (0, 0.68, 0), (0.85, 0.62, 0.65), n=6))
    parts = [part("body", None, (0, 0.65, 0), torso + (extra or [])),
             part("head", "body", (0, 1.3, 0), head)]
    for side, sx in (("left", -1), ("right", 1)):
        parts.append(part(side + "_arm", "body", (sx * 0.27, 1.22, 0),
                          [prism(shirt, (sx * 0.4, 0.98, 0), (0.17, 0.55, 0.17), n=4, r=(0, 0, sx * 28)),
                           gem(skin, (sx * 0.54, 0.7, 0), (0.15, 0.15, 0.15))]))
        parts.append(part(side + "_leg", "body", (sx * 0.14, 0.68, 0),
                          [prism(legs, (sx * 0.14, 0.38, 0), (0.2, 0.6, 0.2), n=4),
                           box(BROWN, (sx * 0.14, 0.06, 0.06), (0.2, 0.12, 0.3))]))
    model(mid, name, "People", parts)


person("kid", "Kid", RED, BLUE, BROWN)
person("girl", "Girl", PINK, PURPLE, ORANGE, skirt=True)
person("friend", "Pal", GREEN, NAVY, BLACK, skin=DARK_SKIN)
person("grandpa", "Grandpa", TEAL, DGREY, WHITE, extra=[box(BROWN, (0, 1.1, 0.2), (0.1, 0.3, 0.03))])
person("astronaut", "Space", WHITE, WHITE, GREY,
       hat=[prism(SKY, (0, 1.56, 0.27), (0.46, 0.04, 0.38), n=8, r=(90, 0, 0)),
            gem(WHITE, (0, 1.62, -0.08), (0.7, 0.68, 0.55), d=1)],
       extra=[box(GREY, (0, 1.0, -0.28), (0.45, 0.5, 0.18))])
person("pirate", "Pirate", RED, BLACK, BLACK,
       hat=[tri(BLACK, (0, 1.95, 0.02), (0.85, 0.38, 0.1)), box(BLACK, (0.1, 1.58, 0.27), (0.14, 0.12, 0.04))])
person("princess", "Princess", PINK, PINK, YELLOW, skirt=True, hat=[cone(PURPLE, (0, 2.12, 0), (0.28, 0.55, 0.28), n=6)])
person("knight", "Knight", GREY, DGREY, GREY,
       hat=[prism(GREY, (0, 1.8, 0), (0.62, 0.3, 0.56), n=8, t=0.4), tri(RED, (0, 2.08, 0), (0.2, 0.3, 0.06))],
       extra=[box(BLUE, (-0.55, 0.9, 0.18), (0.36, 0.45, 0.06))])
person("wizard", "Wizard", PURPLE, NAVY, WHITE, skirt=True,
       hat=[cone(NAVY, (0, 2.18, 0), (0.7, 0.75, 0.7), n=6), tri(WHITE, (0, 1.28, 0.27), (0.35, 0.34, 0.05), r=(180, 0, 0))])
person("chef", "Chef", WHITE, DGREY, BROWN,
       hat=[prism(WHITE, (0, 2.05, 0), (0.42, 0.35, 0.42), n=8), gem(WHITE, (0, 2.25, 0), (0.55, 0.3, 0.55))])


# ---------- four-legged animals ----------
def beast(mid, name, color, belly, scale=1.0, ears="tri", tail="tri", snout=None, extra=None, head_extra=None, neck=0.0):
    k = scale
    body = [prism(color, (0, 0.62 * k, 0), (0.62 * k, 1.05 * k, 0.55 * k), n=6, r=(90, 0, 0)),
            box(belly, (0, 0.42 * k, 0), (0.36 * k, 0.12 * k, 0.8 * k))]
    hy, hz = (0.98 + neck) * k, 0.68 * k
    head = [gem(color, (0, hy, hz), (0.56 * k, 0.52 * k, 0.5 * k), d=1),
            prism(snout or belly, (0, hy - 0.08 * k, hz + 0.27 * k), (0.28 * k, 0.2 * k, 0.22 * k), n=6, r=(90, 0, 0)),
            gem(BLACK, (0, hy - 0.04 * k, hz + 0.38 * k), (0.1 * k, 0.08 * k, 0.06 * k))]
    head += eyes(0.13 * k, hy + 0.09 * k, hz + 0.22 * k, 0.07 * k)
    if neck:
        head.append(prism(color, (0, hy - neck * k * 0.7, hz - 0.1 * k), (0.28 * k, neck * k + 0.35 * k, 0.28 * k), n=4, r=(25, 0, 0)))
    for sx in (-1, 1):
        if ears == "long":
            head.append(tri(color, (sx * 0.14 * k, hy + 0.5 * k, hz - 0.05), (0.18 * k, 0.65 * k, 0.07), r=(0, 0, -sx * 8)))
        elif ears == "flop":
            head.append(tri(snout or BROWN, (sx * 0.32 * k, hy + 0.02, hz), (0.22 * k, 0.4 * k, 0.07), r=(180, 0, sx * 15)))
        elif ears == "big":
            head.append(prism(color, (sx * 0.4 * k, hy + 0.05, hz - 0.08), (0.45 * k, 0.06, 0.55 * k), n=6, r=(90, 0, 0)))
        else:
            head.append(tri(color, (sx * 0.19 * k, hy + 0.3 * k, hz - 0.02), (0.22 * k, 0.26 * k, 0.08), r=(0, 0, -sx * 18)))
    head += head_extra or []
    parts = [part("body", None, (0, 0.62 * k, 0), body + (extra or [])),
             part("head", "body", (0, 0.82 * k, 0.48 * k), head)]
    legs = (("front_left_leg", -1, 1), ("front_right_leg", 1, 1), ("back_left_leg", -1, -1), ("back_right_leg", 1, -1))
    for pname, sx, sz in legs:
        parts.append(part(pname, "body", (sx * 0.2 * k, 0.5 * k, sz * 0.34 * k),
                          [prism(color, (sx * 0.2 * k, 0.25 * k, sz * 0.34 * k), (0.19 * k, 0.5 * k, 0.19 * k), n=4, t=1.25)]))
    tz = -0.52 * k
    tails = {"tri": [tri(color, (0, 0.86 * k, tz - 0.14 * k), (0.2 * k, 0.55 * k, 0.07), r=(-50, 0, 0))],
             "puff": [gem(belly, (0, 0.74 * k, tz - 0.05), (0.26 * k, 0.26 * k, 0.26 * k))],
             "bushy": [cone(color, (0, 0.82 * k, tz - 0.25 * k), (0.36 * k, 0.7 * k, 0.36 * k), n=6, r=(-65, 0, 0)),
                       gem(WHITE, (0, 0.97 * k, tz - 0.55 * k), (0.15, 0.15, 0.15))],
             "curl": [prism(color, (0, 0.8 * k, tz - 0.05), (0.07, 0.25, 0.07), n=4, r=(-50, 0, 0))]}
    parts.append(part("tail", "body", (0, 0.72 * k, tz), tails[tail]))
    model(mid, name, "Animals", parts)


beast("dog", "Dog", TAN, CREAM, ears="flop")
beast("cat", "Cat", ORANGE, CREAM, scale=0.85)
beast("fox", "Fox", ORANGE, WHITE, scale=0.9, tail="bushy")
beast("cow", "Cow", WHITE, PINK, scale=1.2, tail="curl",
      extra=[box(BLACK, (0.34, 0.85, 0.15), (0.08, 0.35, 0.4)), box(BLACK, (-0.34, 0.75, -0.3), (0.08, 0.3, 0.35))],
      head_extra=[cone(CREAM, (sx * 0.14, 1.55, 0.8), (0.12, 0.22, 0.12)) for sx in (-1, 1)])
beast("pig", "Pig", PINK, PINK, tail="curl", snout=ROSE)
beast("horse", "Horse", BROWN, TAN, scale=1.15, neck=0.4, head_extra=[tri(BLACK, (0, 1.85, 0.55), (0.1, 0.45, 0.4))])
beast("sheep", "Sheep", WHITE, CREAM, tail="puff", snout=DGREY,
      extra=[gem(WHITE, (0, 0.82, z), (0.8, 0.65, 0.55)) for z in (-0.28, 0.2)])
beast("rabbit", "Bunny", GREY, WHITE, scale=0.8, ears="long", tail="puff")
beast("elephant", "Elephant", GREY, GREY, scale=1.35, ears="big",
      head_extra=[prism(GREY, (0, 0.95, 1.3), (0.2, 0.75, 0.2), n=6, t=1.4, r=(-20, 0, 0))])


# ---------- other animals ----------
def bird(mid, name, color, wing, beak=ORANGE, crane=False):
    body = [gem(color, (0, 0.62, 0), (0.62, 0.55, 0.9), d=0),
            tri(wing, (0, 0.86, -0.55), (0.35, 0.65 if crane else 0.4, 0.06), r=(-45 if not crane else -25, 0, 0))]
    hy = 1.55 if crane else 1.08
    head = [gem(color, (0, hy, 0.45), (0.34, 0.34, 0.34), d=1),
            cone(beak, (0, hy - 0.03, 0.74), (0.16, 0.32, 0.12), r=(90, 0, 0))] + eyes(0.11, hy + 0.06, 0.58, 0.06)
    if crane:
        head.append(prism(color, (0, 1.12, 0.37), (0.13, 0.85, 0.13), n=4, r=(10, 0, 0)))
    parts = [part("body", None, (0, 0.6, 0), body), part("head", "body", (0, 0.78, 0.3), head)]
    for side, sx in (("left", -1), ("right", 1)):
        w = 1.05 if crane else 0.55
        parts.append(part(side + "_wing", "body", (sx * 0.27, 0.72, 0),
                          [tri(wing, (sx * (0.27 + w / 2), 0.74, 0), (0.55, w, 0.05), r=(90, 0, -sx * 90))]))
        parts.append(part(side + "_leg", "body", (sx * 0.12, 0.42, 0),
                          [box(beak, (sx * 0.12, 0.21, 0), (0.06, 0.42, 0.06)), tri(beak, (sx * 0.12, 0.02, 0.1), (0.2, 0.22, 0.04), r=(90, 0, 0))]))
    model(mid, name, "Animals", parts)


bird("crane", "Crane", WHITE, RED, beak=BLACK, crane=True)
bird("duck", "Duck", YELLOW, GOLD)
bird("penguin", "Penguin", BLACK, NAVY)
bird("owl", "Owl", BROWN, TAN)

model("frog", "Frog", "Animals", [
    part("body", None, (0, 0.35, 0), [gem(GREEN, (0, 0.4, 0), (0.85, 0.55, 0.8)), box(LIME, (0, 0.2, 0.15), (0.45, 0.12, 0.45))]),
    part("head", "body", (0, 0.55, 0.2), [gem(GREEN, (0, 0.68, 0.3), (0.62, 0.42, 0.5), d=1), box(ROSE, (0, 0.6, 0.55), (0.32, 0.04, 0.04))]
         + [gem(WHITE, (sx * 0.2, 0.92, 0.36), (0.24, 0.24, 0.24)) for sx in (-1, 1)] + eyes(0.2, 0.93, 0.48, 0.1)),
    part("left_leg", "body", (-0.35, 0.3, -0.2), [tri(GREEN, (-0.55, 0.12, -0.15), (0.35, 0.7, 0.1), r=(90, 0, 55))]),
    part("right_leg", "body", (0.35, 0.3, -0.2), [tri(GREEN, (0.55, 0.12, -0.15), (0.35, 0.7, 0.1), r=(90, 0, -55))])])


def swimmer(mid, name, color, fin, k=1.0, spout=False):
    body = [gem(color, (0, 0.7 * k, 0.1 * k), (0.5 * k, 0.75 * k, 1.3 * k), d=1 if spout else 0),
            tri(fin, (0, 1.14 * k, 0), (0.08, 0.35 * k, 0.45 * k), r=(0, 90, 0))] + eyes(0.22 * k, 0.8 * k, 0.5 * k, 0.1 * k)
    if spout:
        body += [tri(SKY, (0, 1.4 * k, 0.25 * k), (0.4 * k, 0.4 * k, 0.05), r=(180, 0, 0))]
    model(mid, name, "Animals", [
        part("body", None, (0, 0.7 * k, 0), body),
        part("tail", "body", (0, 0.7 * k, -0.48 * k), [tri(fin, (0, 0.7 * k, -0.78 * k), (0.6 * k, 0.55 * k, 0.06), r=(90, 0, 0))]),
        part("left_fin", "body", (-0.23 * k, 0.55 * k, 0.15 * k), [tri(fin, (-0.4 * k, 0.45 * k, 0.1 * k), (0.24 * k, 0.4 * k, 0.05), r=(0, 0, 120))]),
        part("right_fin", "body", (0.23 * k, 0.55 * k, 0.15 * k), [tri(fin, (0.4 * k, 0.45 * k, 0.1 * k), (0.24 * k, 0.4 * k, 0.05), r=(0, 0, -120))])])


swimmer("fish", "Fish", ORANGE, YELLOW)
swimmer("whale", "Whale", BLUE, NAVY, k=1.7, spout=True)
swimmer("shark", "Shark", GREY, DGREY, k=1.4)

model("butterfly", "Butterfly", "Animals", [
    part("body", None, (0, 0.9, 0), [prism(BLACK, (0, 0.9, 0), (0.14, 0.7, 0.14), n=6, r=(90, 0, 0)), gem(BLACK, (0, 0.92, 0.42), (0.22, 0.22, 0.22))]
         + [box(BLACK, (sx * 0.1, 1.12, 0.52), (0.025, 0.32, 0.025), r=(0, 0, -sx * 28)) for sx in (-1, 1)]),
    part("left_wing", "body", (-0.06, 0.9, 0), [tri(PURPLE, (-0.46, 0.91, 0.18), (0.55, 0.85, 0.04), r=(90, 0, -90)), tri(PINK, (-0.36, 0.9, -0.25), (0.45, 0.65, 0.04), r=(90, 0, -90))]),
    part("right_wing", "body", (0.06, 0.9, 0), [tri(PURPLE, (0.46, 0.91, 0.18), (0.55, 0.85, 0.04), r=(90, 0, 90)), tri(PINK, (0.36, 0.9, -0.25), (0.45, 0.65, 0.04), r=(90, 0, 90))])])
model("turtle", "Turtle", "Animals", [
    part("body", None, (0, 0.3, 0), [cone(GREEN, (0, 0.55, 0), (1.1, 0.5, 1.2), n=6), prism(LIME, (0, 0.26, 0), (1.15, 0.12, 1.25), n=6)]),
    part("head", "body", (0, 0.3, 0.55), [gem(LIME, (0, 0.42, 0.78), (0.4, 0.36, 0.45))] + eyes(0.11, 0.5, 0.96, 0.07))]
    + [part(n, "body", (sx * 0.4, 0.25, sz * 0.4), [box(LIME, (sx * 0.52, 0.12, sz * 0.46), (0.28, 0.24, 0.24))])
       for n, sx, sz in (("front_left_leg", -1, 1), ("front_right_leg", 1, 1), ("back_left_leg", -1, -1), ("back_right_leg", 1, -1))])


# ---------- monsters ----------
def dragonish(mid, name, color, belly, wings):
    parts = [part("body", None, (0, 0.8, 0), [gem(color, (0, 0.85, 0), (0.75, 0.9, 1.0)), box(belly, (0, 0.75, 0.38), (0.4, 0.55, 0.15), r=(-15, 0, 0))]
                  + [tri(belly, (0, 1.34 - i * 0.08, -0.05 - i * 0.28), (0.07, 0.26, 0.24), r=(0, 90, 0)) for i in range(3)]),
             part("head", "body", (0, 1.15, 0.28), [prism(color, (0, 1.4, 0.4), (0.24, 0.55, 0.24), n=4, r=(30, 0, 0)), box(color, (0, 1.7, 0.65), (0.44, 0.38, 0.6), t=0.8),
                  box(WHITE, (0, 1.54, 0.88), (0.32, 0.07, 0.08))] + eyes(0.17, 1.82, 0.85, 0.1)
                  + [cone(belly, (sx * 0.14, 2.0, 0.48), (0.12, 0.3, 0.12), r=(-20, 0, 0)) for sx in (-1, 1)]),
             part("tail", "body", (0, 0.7, -0.45), [cone(color, (0, 0.52, -0.98), (0.4, 1.15, 0.35), r=(-105, 0, 0))])]
    for side, sx in (("left", -1), ("right", 1)):
        parts.append(part(side + "_leg", "body", (sx * 0.28, 0.6, 0), [prism(color, (sx * 0.32, 0.32, 0), (0.28, 0.6, 0.28), n=5, t=1.3), box(color, (sx * 0.32, 0.07, 0.1), (0.3, 0.14, 0.45))]))
        parts.append(part(side + "_arm", "body", (sx * 0.32, 1.0, 0.25), [prism(color, (sx * 0.4, 0.85, 0.38), (0.13, 0.4, 0.13), n=4, r=(-45, 0, sx * 20))]))
        if wings:
            parts.append(part(side + "_wing", "body", (sx * 0.3, 1.15, -0.1), [tri(belly, (sx * 0.85, 1.45, -0.2), (0.7, 1.1, 0.04), r=(0, 0, -sx * 65))]))
    model(mid, name, "Monsters", parts)


dragonish("dragon", "Dragon", RED, GOLD, True)
dragonish("dino", "Dino", GREEN, LIME, False)
model("ghost", "Ghost", "Monsters", [
    part("body", None, (0, 0.3, 0), [cone(WHITE, (0, 0.75, 0), (1.0, 1.2, 0.8), n=6), gem(WHITE, (0, 1.25, 0), (0.65, 0.65, 0.55), d=1), gem(BLACK, (0, 1.12, 0.3), (0.12, 0.18, 0.06))] + eyes(0.13, 1.35, 0.27, 0.12)),
    part("left_arm", "body", (-0.28, 0.95, 0), [tri(WHITE, (-0.55, 0.95, 0), (0.3, 0.55, 0.08), r=(0, 0, 90))]),
    part("right_arm", "body", (0.28, 0.95, 0), [tri(WHITE, (0.55, 0.95, 0), (0.3, 0.55, 0.08), r=(0, 0, -90))])])
model("robot", "Robot", "Monsters", [
    part("body", None, (0, 0.6, 0), [box(GREY, (0, 0.95, 0), (0.75, 0.7, 0.5)), box(RED, (-0.15, 1.05, 0.27), (0.14, 0.14, 0.05)), box(YELLOW, (0.12, 1.05, 0.27), (0.14, 0.14, 0.05))]),
    part("head", "body", (0, 1.3, 0), [box(SKY, (0, 1.58, 0), (0.55, 0.45, 0.45)), box(DGREY, (0, 1.93, 0), (0.04, 0.26, 0.04)), gem(RED, (0, 2.08, 0), (0.14, 0.14, 0.14))] + eyes(0.13, 1.62, 0.24, 0.13))]
    + [part(s + "_arm", "body", (sx * 0.42, 1.2, 0), [box(DGREY, (sx * 0.52, 0.9, 0), (0.17, 0.68, 0.17)), box(GREY, (sx * 0.52, 0.5, 0), (0.24, 0.16, 0.24))]) for s, sx in (("left", -1), ("right", 1))]
    + [part(s + "_leg", "body", (sx * 0.2, 0.6, 0), [box(DGREY, (sx * 0.2, 0.33, 0), (0.2, 0.55, 0.2)), box(GREY, (sx * 0.2, 0.07, 0.06), (0.28, 0.14, 0.4))]) for s, sx in (("left", -1), ("right", 1))])
model("alien", "Alien", "Monsters", [
    part("body", None, (0, 0.4, 0), [cone(PURPLE, (0, 0.65, 0), (0.7, 0.8, 0.6), n=6)]),
    part("head", "body", (0, 0.95, 0), [gem(LIME, (0, 1.35, 0), (0.9, 0.75, 0.65), d=1), gem(BLACK, (-0.2, 1.4, 0.3), (0.24, 0.32, 0.1), r=(0, 0, 30)), gem(BLACK, (0.2, 1.4, 0.3), (0.24, 0.32, 0.1), r=(0, 0, -30))]),
    part("left_leg", "body", (-0.15, 0.35, 0), [box(LIME, (-0.18, 0.18, 0), (0.12, 0.36, 0.12))]),
    part("right_leg", "body", (0.15, 0.35, 0), [box(LIME, (0.18, 0.18, 0), (0.12, 0.36, 0.12))])])
model("cyclops", "One-Eye", "Monsters", [
    part("body", None, (0, 0.5, 0), [gem(TEAL, (0, 1.0, 0), (1.15, 1.2, 0.9)), gem(WHITE, (0, 1.2, 0.4), (0.45, 0.45, 0.2), d=1), gem(BLACK, (0, 1.2, 0.51), (0.18, 0.18, 0.07)), box(NAVY, (0, 0.78, 0.43), (0.5, 0.08, 0.05))]
         + [cone(CREAM, (sx * 0.3, 1.68, 0), (0.2, 0.4, 0.2), r=(0, 0, -sx * 20)) for sx in (-1, 1)])]
    + [part(s + "_arm", "body", (sx * 0.5, 1.0, 0), [prism(TEAL, (sx * 0.68, 0.75, 0), (0.18, 0.6, 0.18), n=5, r=(0, 0, sx * 30))]) for s, sx in (("left", -1), ("right", 1))]
    + [part(s + "_leg", "body", (sx * 0.25, 0.5, 0), [box(TEAL, (sx * 0.27, 0.22, 0.05), (0.28, 0.44, 0.36))]) for s, sx in (("left", -1), ("right", 1))])


# ---------- vehicles ----------
def wheels(zs, x=0.48, y=0.24, d=0.46):
    return [part("wheel_%d" % i, "body", (sx * x, y, z), [prism(BLACK, (sx * x, y, z), (d, 0.16, d), n=8, r=(0, 0, 90)), box(GREY, (sx * (x + 0.09), y, z), (0.03, d * 0.4, d * 0.4))])
            for i, (z, sx) in enumerate([(z, sx) for z in zs for sx in (-1, 1)])]


model("car", "Car", "Vehicles", [part("body", None, (0, 0.4, 0), [box(RED, (0, 0.46, 0), (0.88, 0.34, 1.7)), box(RED, (0, 0.82, -0.12), (0.8, 0.4, 0.9), t=0.7), box(SKY, (0, 0.82, 0.29), (0.6, 0.28, 0.1), r=(-20, 0, 0)),
      box(YELLOW, (-0.28, 0.5, 0.86), (0.18, 0.12, 0.03)), box(YELLOW, (0.28, 0.5, 0.86), (0.18, 0.12, 0.03))])] + wheels((0.55, -0.55)))
model("truck", "Truck", "Vehicles", [part("body", None, (0, 0.4, 0), [box(BLUE, (0, 0.75, 0.75), (0.95, 0.8, 0.65)), box(SKY, (0, 0.9, 1.09), (0.7, 0.32, 0.03)), box(CREAM, (0, 0.9, -0.38), (1.0, 1.0, 1.4)), box(DGREY, (0, 0.38, 0.1), (0.8, 0.14, 2.1))])] + wheels((0.7, -0.35, -0.85), x=0.52))
model("bus", "Bus", "Vehicles", [part("body", None, (0, 0.4, 0), [box(YELLOW, (0, 0.9, 0), (1.0, 1.05, 2.4)), box(DGREY, (0, 0.55, 0), (1.03, 0.1, 2.42))]
      + [box(SKY, (sx * 0.51, 1.1, z), (0.03, 0.34, 0.38)) for sx in (-1, 1) for z in (-0.8, -0.27, 0.27, 0.8)] + [box(SKY, (0, 1.1, 1.21), (0.8, 0.4, 0.03))])] + wheels((0.8, -0.8), x=0.52))
model("train", "Train", "Vehicles", [part("body", None, (0, 0.4, 0), [prism(GREEN, (0, 0.85, 0.35), (0.8, 1.2, 0.8), n=8, r=(90, 0, 0)), box(RED, (0, 1.05, -0.6), (0.95, 1.1, 0.75)), box(YELLOW, (0, 1.2, -0.6), (0.98, 0.4, 0.45)),
      box(DGREY, (0, 0.42, 0), (0.9, 0.18, 2.1)), prism(BLACK, (0, 1.45, 0.7), (0.24, 0.5, 0.24), n=8, t=1.4), tri(GREY, (0, 0.3, 1.2), (0.9, 0.45, 0.2), r=(60, 0, 0))])] + wheels((0.6, 0.05, -0.65), x=0.5))
model("rocket", "Rocket", "Vehicles", [part("body", None, (0, 0.5, 0), [prism(WHITE, (0, 1.3, 0), (0.75, 1.5, 0.75), n=8), cone(RED, (0, 2.38, 0), (0.78, 0.68, 0.78), n=8), prism(SKY, (0, 1.55, 0.36), (0.34, 0.06, 0.34), n=8, r=(90, 0, 0))]
      + [tri(RED, (sx * 0.5, 0.72, 0), (0.42, 0.68, 0.07)) for sx in (-1, 1)] + [tri(RED, (0, 0.72, -0.5), (0.07, 0.68, 0.42), r=(0, 90, 0))]),
      part("flame", "body", (0, 0.55, 0), [cone(ORANGE, (0, 0.28, 0), (0.5, 0.55, 0.5), n=6, r=(180, 0, 0)), cone(YELLOW, (0, 0.36, 0), (0.3, 0.38, 0.3), n=6, r=(180, 0, 0))])])
model("boat", "Boat", "Vehicles", [part("body", None, (0, 0.2, 0), [box(BROWN, (0, 0.32, 0), (1.0, 0.45, 1.5), t=1.25), tri(BROWN, (0, 0.38, 1.18), (1.22, 0.62, 0.4), r=(90, 0, 0)), box(DGREY, (0, 1.35, 0), (0.08, 1.7, 0.08))]),
      part("sail", "body", (0, 1.3, 0), [tri(WHITE, (0, 1.5, 0.45), (0.05, 1.3, 0.9), r=(0, 0, 0)), tri(RED, (0, 2.32, -0.2), (0.04, 0.28, 0.4))])])
model("plane", "Plane", "Vehicles", [part("body", None, (0, 0.9, 0), [prism(WHITE, (0, 0.9, 0), (0.5, 1.7, 0.5), n=6, r=(90, 0, 0)), cone(RED, (0, 0.9, 1.05), (0.5, 0.42, 0.5), n=6, r=(90, 0, 0)), box(SKY, (0, 1.13, 0.5), (0.32, 0.16, 0.34)),
      tri(RED, (0, 1.3, -0.72), (0.07, 0.55, 0.42)), tri(BLUE, (0, 0.95, -0.7), (1.0, 0.42, 0.05), r=(90, 0, 0))]),
      part("left_wing", "body", (-0.22, 0.9, 0.1), [tri(BLUE, (-0.85, 0.9, 0.1), (0.75, 1.3, 0.05), r=(90, 0, 90))]),
      part("right_wing", "body", (0.22, 0.9, 0.1), [tri(BLUE, (0.85, 0.9, 0.1), (0.75, 1.3, 0.05), r=(90, 0, -90))]),
      part("propeller", "body", (0, 0.9, 1.28), [box(DGREY, (0, 0.9, 1.29), (0.9, 0.1, 0.04))])])


# ---------- single-part things ----------
def thing(mid, name, cat, shapes):
    model(mid, name, cat, [part("body", None, (0, 0, 0), shapes)])


thing("apple", "Apple", "Food", [gem(RED, (0, 0.35, 0), (0.7, 0.66, 0.7), d=1), box(BROWN, (0, 0.73, 0), (0.06, 0.2, 0.06)), tri(GREEN, (0.14, 0.76, 0), (0.18, 0.3, 0.04), r=(0, 0, -60))])
thing("cake", "Cake", "Food", [prism(PINK, (0, 0.2, 0), (1.0, 0.4, 1.0), n=10), prism(CREAM, (0, 0.52, 0), (0.75, 0.28, 0.75), n=10), box(BLUE, (0, 0.8, 0), (0.07, 0.3, 0.07)), cone(YELLOW, (0, 1.03, 0), (0.13, 0.2, 0.13))])
thing("pizza", "Pizza", "Food", [tri(YELLOW, (0, 0.08, 0), (0.9, 1.1, 0.12), r=(-90, 0, 0)), box(TAN, (0, 0.11, 0.56), (0.95, 0.2, 0.14))]
      + [prism(RED, (x, 0.16, z), (0.17, 0.05, 0.17), n=8) for x, z in ((0, -0.1), (-0.17, 0.27), (0.18, 0.3))])
thing("icecream", "Ice Pop", "Food", [cone(TAN, (0, 0.42, 0), (0.55, 0.85, 0.55), n=6, r=(180, 0, 0)), gem(PINK, (0, 0.95, 0), (0.62, 0.5, 0.62), d=1), gem(MINT, (0, 1.28, 0), (0.48, 0.42, 0.48), d=1), gem(RED, (0, 1.55, 0), (0.16, 0.16, 0.16))])
thing("carrot", "Carrot", "Food", [cone(ORANGE, (0, 0.45, 0), (0.35, 0.9, 0.35), n=6, r=(180, 0, 0))] + [tri(GREEN, (sx * 0.1, 1.08, 0), (0.16, 0.42, 0.04), r=(0, 0, -sx * 25)) for sx in (-1, 0, 1)])
thing("cheese", "Cheese", "Food", [tri(YELLOW, (0, 0.3, 0), (0.9, 0.6, 0.55)), gem(GOLD, (0.1, 0.2, 0.28), (0.14, 0.14, 0.06)), gem(GOLD, (-0.15, 0.13, 0.28), (0.1, 0.1, 0.06))])

thing("tree", "Tree", "Trees", [prism(BROWN, (0, 0.55, 0), (0.34, 1.1, 0.34), n=6, t=0.7), gem(GREEN, (0, 1.55, 0), (1.45, 1.25, 1.45)), gem(LIME, (0.3, 2.05, 0.15), (0.8, 0.7, 0.8))])
thing("pine", "Pine", "Trees", [prism(BROWN, (0, 0.25, 0), (0.28, 0.5, 0.28), n=6)] + [cone(GREEN, (0, 0.85 + i * 0.5, 0), (1.35 - i * 0.32, 0.85, 1.35 - i * 0.32), n=6) for i in range(3)])
thing("palm", "Palm", "Trees", [prism(TAN, (0, 0.5, 0), (0.28, 1.0, 0.28), n=6, t=0.85), prism(TAN, (0.07, 1.42, 0), (0.24, 0.95, 0.24), n=6, t=0.8, r=(0, 0, -9))]
      + [tri(GREEN, (0.14 + 0.62 * math.sin(a), 1.92, 0.62 * math.cos(a)), (0.4, 1.25, 0.04), r=leaf_rotation(a, 0.3)) for a in (0, 1.26, 2.51, 3.77, 5.03)])
thing("cactus", "Cactus", "Trees", [prism(GREEN, (0, 0.8, 0), (0.42, 1.6, 0.42), n=6, t=0.85), box(GREEN, (-0.32, 0.8, 0), (0.4, 0.22, 0.22)), box(GREEN, (-0.48, 1.06, 0), (0.22, 0.5, 0.22)), box(GREEN, (0.32, 1.05, 0), (0.4, 0.22, 0.22)), box(GREEN, (0.48, 1.3, 0), (0.22, 0.46, 0.22)), gem(PINK, (0, 1.65, 0), (0.22, 0.16, 0.22))])
thing("blossom", "Pink Tree", "Trees", [prism(BROWN, (0, 0.6, 0), (0.3, 1.2, 0.3), n=5, t=0.6), gem(PINK, (0, 1.6, 0), (1.5, 1.0, 1.3)), gem(WHITE, (-0.45, 1.95, 0.2), (0.7, 0.55, 0.7)), gem(PINK, (0.45, 2.0, -0.1), (0.8, 0.65, 0.8))])


def house(mid, name, wall, roof, w=2.0, h=1.4, d=1.7):
    thing(mid, name, "Houses", [box(wall, (0, h / 2, 0), (w, h, d)), tri(roof, (0, h + 0.45, 0), (w * 1.18, 0.9, d * 1.08)), box(BROWN, (0, 0.38, d / 2 + 0.02), (0.42, 0.76, 0.05)),
          box(SKY, (-w * 0.3, h * 0.62, d / 2 + 0.02), (0.38, 0.38, 0.05)), box(SKY, (w * 0.3, h * 0.62, d / 2 + 0.02), (0.38, 0.38, 0.05))])


house("house", "House", CREAM, RED)
house("cottage", "Cottage", MINT, PURPLE, w=1.6, h=1.1)
house("barn", "Barn", RED, DGREY, w=2.4, h=1.6, d=2.0)
house("shop", "Shop", SKY, ORANGE, w=2.2, h=1.3)
thing("tower", "Tower", "Houses", [prism(GREY, (0, 1.4, 0), (1.5, 2.8, 1.5), n=8), cone(BLUE, (0, 3.35, 0), (1.85, 1.2, 1.85), n=8), box(BROWN, (0, 0.4, 0.72), (0.45, 0.8, 0.08)), box(BLACK, (0, 1.9, 0.72), (0.3, 0.45, 0.06)), tri(RED, (0.18, 4.15, 0), (0.4, 0.3, 0.04), r=(0, 0, -90))])
thing("tent", "Tent", "Houses", [tri(ORANGE, (0, 0.7, 0), (1.8, 1.4, 1.7)), tri(BLACK, (0, 0.45, 0.86), (0.7, 0.9, 0.04))])
thing("igloo", "Igloo", "Houses", [gem(ICE, (0, 0.2, 0), (2.1, 1.7, 2.1), d=1), prism(ICE, (0, 0.35, 1.0), (0.8, 0.5, 0.7), n=6, r=(90, 0, 0)), box(NAVY, (0, 0.3, 1.27), (0.42, 0.5, 0.04))])

thing("chair", "Chair", "Stuff", [box(ORANGE, (0, 0.55, 0), (0.8, 0.12, 0.8)), box(ORANGE, (0, 1.05, -0.35), (0.8, 0.9, 0.1))] + [box(BROWN, (x, 0.26, z), (0.1, 0.52, 0.1)) for x in (-0.32, 0.32) for z in (-0.32, 0.32)])
thing("table", "Table", "Stuff", [box(TAN, (0, 0.85, 0), (1.7, 0.14, 1.1))] + [box(BROWN, (x, 0.39, z), (0.12, 0.78, 0.12)) for x in (-0.72, 0.72) for z in (-0.43, 0.43)])
thing("ball", "Ball", "Stuff", [gem(BLUE, (0, 0.35, 0), (0.7, 0.7, 0.7), d=1), prism(YELLOW, (0, 0.35, 0), (0.72, 0.1, 0.72), n=10)])
thing("flag", "Flag", "Stuff", [box(GREY, (0, 0.9, 0), (0.07, 1.8, 0.07)), tri(RED, (0.4, 1.58, 0), (0.45, 0.75, 0.03), r=(0, 0, -90))])
thing("lamp", "Lamp", "Stuff", [prism(DGREY, (0, 0.05, 0), (0.55, 0.1, 0.55), n=8), box(DGREY, (0, 0.7, 0), (0.08, 1.3, 0.08)), prism(YELLOW, (0, 1.45, 0), (0.75, 0.45, 0.75), n=8, t=0.55)])
thing("chest", "Treasure", "Stuff", [box(BROWN, (0, 0.3, 0), (1.0, 0.6, 0.65)), prism(BROWN, (0, 0.6, 0), (0.64, 1.0, 0.64), n=8, r=(0, 0, 90)), box(GOLD, (0, 0.48, 0.34), (0.18, 0.24, 0.05))] + [box(GOLD, (x, 0.45, 0), (0.08, 0.94, 0.68)) for x in (-0.38, 0.38)])
thing("fence", "Fence", "Stuff", [box(WHITE, (0, y, 0), (1.7, 0.1, 0.07)) for y in (0.3, 0.6)] + [prism(WHITE, (x, 0.4, 0.05), (0.18, 0.8, 0.08), n=4) for x in (-0.65, -0.22, 0.22, 0.65)] + [tri(WHITE, (x, 0.87, 0.05), (0.13, 0.14, 0.06)) for x in (-0.65, -0.22, 0.22, 0.65)])
thing("flower", "Flower", "Stuff", [box(GREEN, (0, 0.35, 0), (0.05, 0.7, 0.05)), tri(LIME, (0.14, 0.25, 0), (0.14, 0.32, 0.03), r=(0, 0, -65))]
      + [tri(PINK, (0.19 * math.sin(a), 0.75 + 0.19 * math.cos(a), 0), (0.2, 0.28, 0.04), r=(0, 0, 180 - round(math.degrees(a)))) for a in (0, 1.26, 2.51, 3.77, 5.03)] + [gem(YELLOW, (0, 0.75, 0.04), (0.18, 0.18, 0.1))])
thing("star", "Star", "Stuff", [tri(YELLOW, (0, 0.62, 0), (0.75, 0.9, 0.18)), tri(YELLOW, (0, 0.4, 0), (0.75, 0.9, 0.2), r=(0, 0, 180))])
thing("balloon", "Balloon", "Stuff", [gem(RED, (0, 1.7, 0), (0.75, 0.9, 0.75), d=1), cone(RED, (0, 1.2, 0), (0.18, 0.16, 0.18)), box(DGREY, (0, 0.6, 0), (0.025, 1.15, 0.025))])
thing("present", "Present", "Stuff", [box(PURPLE, (0, 0.35, 0), (0.7, 0.7, 0.7)), box(YELLOW, (0, 0.36, 0), (0.14, 0.73, 0.73)), box(YELLOW, (0, 0.36, 0), (0.73, 0.73, 0.14))] + [tri(YELLOW, (sx * 0.16, 0.82, 0), (0.22, 0.34, 0.08), r=(0, 0, sx * 90)) for sx in (-1, 1)])

# ---------- scenery pieces (built by build_maps.py) ----------
PIECES = []


def scene(mid, name, shapes):
    PIECES.append({"id": mid, "name": name, "cat": "Scenery", "parts": [part("body", None, (0, 0, 0), shapes)]})


scene("rock", "Rock", [gem(GREY, (0, 0.28, 0), (1.0, 0.7, 0.85), r=(8, 20, 5)), gem(DGREY, (0.45, 0.14, 0.2), (0.45, 0.35, 0.4))])
scene("bush", "Bush", [gem(GREEN, (0, 0.32, 0), (0.9, 0.7, 0.8)), gem(LIME, (0.35, 0.25, 0.2), (0.55, 0.5, 0.55)), gem(GREEN, (-0.38, 0.22, 0.1), (0.55, 0.45, 0.5))])
scene("crater", "Crater", [prism(DGREY, (0, 0.1, 0), (1.8, 0.22, 1.8), n=9, t=0.8), prism(BLACK, (0, 0.22, 0), (1.1, 0.04, 1.1), n=9)])
scene("coral", "Coral", [prism(ROSE, (0, 0.5, 0), (0.22, 1.0, 0.22), n=5, t=0.7), prism(ROSE, (0.28, 0.65, 0), (0.15, 0.7, 0.15), n=5, t=0.6, r=(0, 0, -40)), prism(PINK, (-0.26, 0.5, 0), (0.15, 0.65, 0.15), n=5, t=0.6, r=(0, 0, 45)), gem(PINK, (0, 1.05, 0), (0.24, 0.24, 0.24))])
scene("seaweed", "Seaweed", [tri(GREEN, (x, h / 2, z), (0.28, h, 0.05), r=(0, a, l)) for x, h, z, a, l in ((0, 1.7, 0, 0, 5), (0.25, 1.1, 0.1, 50, -10), (-0.2, 1.3, 0.05, -40, 12))])
scene("mushroom", "Mushroom", [prism(CREAM, (0, 0.35, 0), (0.35, 0.7, 0.35), n=7, t=0.8), cone(RED, (0, 0.9, 0), (1.15, 0.6, 1.15), n=8)] + [gem(WHITE, (x, y, z), (0.14, 0.09, 0.14)) for x, y, z in ((0.26, 0.9, 0.2), (-0.2, 0.97, 0.17), (0.04, 0.84, -0.4))])
scene("lollipop", "Lollipop", [box(WHITE, (0, 0.65, 0), (0.1, 1.3, 0.1)), prism(PINK, (0, 1.55, 0), (0.95, 0.16, 0.95), n=10, r=(90, 0, 0)), prism(WHITE, (0, 1.55, 0.04), (0.58, 0.14, 0.58), n=10, r=(90, 0, 0)), prism(ROSE, (0, 1.55, 0.08), (0.28, 0.12, 0.28), n=10, r=(90, 0, 0))])
scene("candycane", "Cane", [box(RED if i % 2 else WHITE, (0, 0.14 + i * 0.26, 0), (0.22, 0.26, 0.22)) for i in range(6)] + [box(RED, (0.17, 1.62, 0), (0.55, 0.22, 0.22)), box(WHITE, (0.34, 1.42, 0), (0.22, 0.24, 0.22))])
scene("snowman", "Snowman", [gem(WHITE, (0, 0.45, 0), (1.0, 0.95, 1.0), d=1), gem(WHITE, (0, 1.15, 0), (0.68, 0.65, 0.68), d=1), gem(WHITE, (0, 1.65, 0), (0.48, 0.48, 0.48), d=1), cone(ORANGE, (0, 1.64, 0.34), (0.1, 0.34, 0.1), r=(90, 0, 0)), prism(BLACK, (0, 2.0, 0), (0.34, 0.3, 0.34), n=8)] + eyes(0.09, 1.74, 0.21))
scene("cloud", "Cloud", [gem(WHITE, (0, 0, 0), (1.5, 0.75, 0.8)), gem(WHITE, (0.7, -0.08, 0), (0.9, 0.55, 0.6)), gem(WHITE, (-0.7, -0.05, 0.05), (1.0, 0.6, 0.65))])
scene("crystal", "Crystal", [cone(SKY, (0, 0.75, 0), (0.5, 1.5, 0.5), n=5), cone(PURPLE, (0.3, 0.45, 0.1), (0.34, 0.95, 0.34), n=5, r=(0, 0, -22)), cone(TEAL, (-0.28, 0.38, 0), (0.3, 0.8, 0.3), n=5, r=(0, 0, 25))])
scene("pyramid", "Pyramid", [cone(TAN, (0, 1.1, 0), (3.2, 2.2, 3.2), n=4)])
scene("volcano", "Volcano", [prism(BROWN, (0, 1.2, 0), (3.6, 2.4, 3.6), n=8, t=0.25), prism(RED, (0, 2.43, 0), (0.9, 0.12, 0.9), n=8), cone(ORANGE, (0, 2.75, 0), (0.5, 0.65, 0.5), n=6)])
scene("bone", "Bone", [box(CREAM, (0, 0.14, 0), (1.1, 0.16, 0.18))] + [gem(CREAM, (x, 0.14, z), (0.26, 0.24, 0.24)) for x in (-0.57, 0.57) for z in (-0.1, 0.1)])
scene("building", "Building", [box(ORANGE, (0, 1.5, 0), (1.8, 3.0, 1.6)), box(DGREY, (0, 3.08, 0), (1.9, 0.16, 1.7))] + [box(SKY, (x, y, 0.82), (0.36, 0.42, 0.04)) for x in (-0.48, 0, 0.48) for y in (0.75, 1.55, 2.35)])
scene("skyscraper", "Skyscraper", [box(NAVY, (0, 2.5, 0), (1.5, 5.0, 1.5)), box(GREY, (0, 5.3, 0), (0.9, 0.6, 0.9)), box(GREY, (0, 5.95, 0), (0.08, 0.7, 0.08))] + [box(YELLOW, (x, 0.7 + i * 0.7, 0.77), (0.3, 0.34, 0.04)) for x in (-0.38, 0.38) for i in range(6)])
scene("streetlight", "Light", [box(DGREY, (0, 1.2, 0), (0.1, 2.4, 0.1)), box(DGREY, (0.25, 2.4, 0), (0.55, 0.09, 0.09)), gem(YELLOW, (0.48, 2.28, 0), (0.3, 0.26, 0.3))])
scene("haybale", "Hay", [prism(GOLD, (0, 0.42, 0), (0.84, 1.1, 0.84), n=8, r=(0, 0, 90)), box(BROWN, (-0.25, 0.42, 0), (0.06, 0.86, 0.86)), box(BROWN, (0.25, 0.42, 0), (0.06, 0.86, 0.86))])
scene("windmill", "Windmill", [prism(CREAM, (0, 1.2, 0), (1.2, 2.4, 1.2), n=6, t=0.65), cone(RED, (0, 2.75, 0), (1.15, 0.7, 1.15), n=6)] + [tri(WHITE, (0.55 * math.sin(a), 2.2 + 0.55 * math.cos(a), 0.62), (0.4, 1.1, 0.04), r=(0, 0, -round(math.degrees(a)) + 180)) for a in (0.5, 2.07, 3.64, 5.21)])
scene("fountain", "Fountain", [prism(GREY, (0, 0.2, 0), (1.8, 0.4, 1.8), n=10), prism(SKY, (0, 0.42, 0), (1.55, 0.06, 1.55), n=10), prism(GREY, (0, 0.8, 0), (0.26, 0.8, 0.26), n=8), prism(GREY, (0, 1.22, 0), (0.75, 0.14, 0.75), n=10), cone(SKY, (0, 1.55, 0), (0.3, 0.55, 0.3), n=6)])
scene("lilypad", "Lily Pad", [prism(GREEN, (0, 0.05, 0), (1.0, 0.07, 1.0), n=9), gem(PINK, (0.15, 0.16, 0), (0.32, 0.24, 0.32))])
scene("shell", "Shell", [tri(PINK, (x * 0.14, 0.18, 0), (0.2, 0.42, 0.14), r=(0, 0, -x * 28)) for x in (-2, -1, 0, 1, 2)])
scene("planet", "Planet", [gem(ORANGE, (0, 0, 0), (1.4, 1.4, 1.4), d=1), prism(CREAM, (0, 0, 0), (2.4, 0.06, 2.4), n=12, r=(18, 0, 14))])
scene("mug", "Mug", [prism(BLUE, (0, 0.85, 0), (1.3, 1.7, 1.3), n=10), prism(BROWN, (0, 1.71, 0), (1.1, 0.03, 1.1), n=10), box(BLUE, (0.82, 1.25, 0), (0.4, 0.18, 0.2)), box(BLUE, (0.97, 0.85, 0), (0.18, 0.95, 0.2)), box(BLUE, (0.82, 0.45, 0), (0.4, 0.18, 0.2))])
scene("fork", "Fork", [box(GREY, (0, 0.06, 0.55), (0.22, 0.1, 1.7)), box(GREY, (0, 0.06, -0.4), (0.6, 0.1, 0.24))] + [box(GREY, (x, 0.06, -0.78), (0.1, 0.1, 0.55)) for x in (-0.24, 0, 0.24)])
scene("pencil", "Pencil", [prism(YELLOW, (0, 0.18, 0), (0.34, 2.4, 0.34), n=6, r=(90, 0, 0)), cone(TAN, (0, 0.18, 1.4), (0.34, 0.42, 0.34), n=6, r=(90, 0, 0)), prism(PINK, (0, 0.18, -1.35), (0.36, 0.32, 0.36), n=6, r=(90, 0, 0))])
scene("books", "Books", [box(c, (x, 0.14 + i * 0.28, 0), (1.5, 0.26, 1.1), r=(0, a, 0)) for i, (c, x, a) in enumerate(((RED, 0, 0), (BLUE, 0.1, 12), (GREEN, -0.05, -9)))])
scene("lantern", "Lantern", [box(DGREY, (0, 0.7, 0), (0.08, 1.4, 0.08)), prism(RED, (0, 1.6, 0), (0.55, 0.5, 0.55), n=8), box(GOLD, (0, 1.9, 0), (0.35, 0.09, 0.35)), box(GOLD, (0, 1.32, 0), (0.35, 0.09, 0.35))])
scene("gate", "Gate", [box(RED, (-1.0, 1.2, 0), (0.24, 2.4, 0.24)), box(RED, (1.0, 1.2, 0), (0.24, 2.4, 0.24)), box(BLACK, (0, 2.48, 0), (3.0, 0.22, 0.34)), box(RED, (0, 2.0, 0), (2.4, 0.16, 0.18))])
scene("gravestone", "Stone", [box(GREY, (0, 0.45, 0), (0.7, 0.9, 0.18)), prism(GREY, (0, 0.9, 0), (0.7, 0.18, 0.7), n=10, r=(90, 0, 0)), box(DGREY, (0, 0.7, 0.1), (0.36, 0.07, 0.03))])
scene("pumpkin", "Pumpkin", [gem(ORANGE, (0, 0.35, 0), (0.9, 0.7, 0.85), d=1), box(GREEN, (0, 0.76, 0), (0.1, 0.22, 0.1), r=(0, 0, 15))])

# ---------- 50 maps ----------
# (id, name, shape, ground, ground2, skyTop, skyBottom, backdrop, backColor, time, weather, [(piece, count, near, far, smin, smax)])
M = []


def m(mid, name, shape, g1, g2, top, bot, back, bc, time, weather, props):
    M.append((mid, name, shape, g1, g2, top, bot, back, bc, time, weather, props))


DAY, LOW = "#6fb7ea", "#e8f4fb"
m("farm", "Farm", "hills", LIME, GREEN, DAY, LOW, "hills", "#7fb356", "noon", "none", [("barn", 1, 9, 10, 1.2, 1.2), ("fence", 8, 7, 8, 1, 1), ("haybale", 5, 6, 12, .8, 1.1), ("tree", 6, 11, 17, 1, 1.5), ("windmill", 1, 13, 15, 1.3, 1.3)])
m("moon", "Moon", "crater", GREY, DGREY, "#05061a", "#242a52", "stars", "#ffffff", "night", "none", [("crater", 10, 6, 17, .6, 1.5), ("rock", 14, 6, 18, .5, 1.4), ("rocket", 1, 8, 10, 1.4, 1.4), ("planet", 1, 15, 16, 2, 2), ("flag", 1, 5, 7, 1.2, 1.2)])
m("kitchen", "Kitchen", "checker", CREAM, TAN, "#f7d9a8", "#fff3dc", "none", GREY, "noon", "none", [("mug", 2, 7, 11, 1.5, 2), ("fork", 2, 6, 9, 2, 2.4), ("apple", 3, 6, 12, 2, 2.5), ("cake", 1, 9, 11, 3, 3), ("cheese", 2, 7, 12, 2, 2.5)])
m("pirate_beach", "Pirate Beach", "island", "#f0d595", TAN, DAY, LOW, "waves", BLUE, "noon", "none", [("palm", 7, 7, 11, 1, 1.6), ("chest", 2, 5, 8, 1, 1.3), ("boat", 2, 14, 17, 1.6, 2), ("shell", 8, 5, 10, .7, 1.2), ("rock", 5, 9, 12, .8, 1.4)])
m("candy", "Candy Land", "hills", PINK, "#f9b9d2", "#c7a8f0", "#ffe4f1", "hills", "#bfe8cf", "morning", "confetti", [("lollipop", 10, 6, 16, .9, 1.9), ("candycane", 8, 6, 15, 1, 1.6), ("mushroom", 5, 7, 13, .8, 1.4), ("icecream", 3, 9, 13, 2, 3), ("cake", 1, 10, 11, 3, 3)])
m("dino_valley", "Dino Valley", "valley", "#8fb04c", BROWN, "#f0a766", "#fbe3bb", "mountains", "#a86b45", "morning", "none", [("volcano", 1, 15, 16, 1.6, 1.6), ("palm", 8, 7, 15, 1, 1.8), ("bone", 5, 5, 11, .9, 1.5), ("rock", 8, 7, 15, .8, 1.8), ("dino", 2, 10, 13, 1.4, 2)])
m("castle", "Castle", "flat", GREEN, LIME, DAY, LOW, "hills", "#5f9a58", "noon", "none", [("tower@-5,-9", 1, 0, 0, 1.5, 1.5), ("tower@5,-9", 1, 0, 0, 1.5, 1.5), ("shop@0,-10", 1, 0, 0, 2, 2), ("flag", 4, 6, 8, 1.4, 1.4), ("pine", 8, 11, 17, 1, 1.6), ("bush", 6, 7, 10, .7, 1)])
m("city", "City Street", "flat", DGREY, DGREY, DAY, LOW, "city", "#7d8fb3", "noon", "none", [("building", 10, 9, 13, .9, 1.3), ("skyscraper", 4, 15, 18, 1, 1.4), ("streetlight", 6, 6, 7, 1, 1), ("car", 2, 6, 8, 1, 1), ("bus", 1, 7, 9, 1, 1)])
m("reef", "Reef", "bumpy", "#dcc38a", TAN, "#0b4f8a", "#4fb6d1", "waves", "#1d6f9e", "noon", "bubbles", [("coral", 14, 5, 15, .8, 1.8), ("seaweed", 14, 6, 16, .8, 1.6), ("shell", 6, 4, 9, .8, 1.3), ("rock", 8, 8, 16, .8, 2), ("fish", 4, 7, 12, .7, 1.1)])
m("snow_mountain", "Snowy Mountain", "mountains", WHITE, ICE, "#8fc3e8", "#eef6fc", "mountains", "#b7cfe6", "noon", "snow", [("pine", 14, 6, 17, .8, 1.6), ("snowman", 2, 5, 8, 1, 1.3), ("rock", 6, 8, 15, 1, 1.8), ("igloo", 1, 9, 10, 1.2, 1.2)])
m("meadow", "Meadow", "hills", LIME, GREEN, DAY, LOW, "hills", "#7fb356", "noon", "leaves", [("flower", 30, 4, 14, .7, 1.3), ("tree", 5, 10, 16, 1, 1.5), ("bush", 6, 7, 13, .7, 1.2)])
m("forest", "Forest", "bumpy", "#6b9a45", BROWN, "#7db4c9", "#d8ecd6", "mountains", "#3f7a4f", "noon", "leaves", [("pine", 18, 7, 17, .9, 1.8), ("tree", 10, 7, 16, .9, 1.6), ("mushroom", 6, 4, 9, .4, .8), ("bush", 6, 5, 10, .7, 1)])
m("desert", "Desert", "dunes", "#efcd83", "#dfae62", "#7cc3e8", "#fbe8c0", "hills", "#dfae62", "noon", "none", [("cactus", 12, 6, 17, .8, 1.7), ("rock", 7, 6, 15, .7, 1.5), ("bone", 2, 5, 9, .8, 1.2)])
m("pyramids", "Pyramids", "dunes", "#efcd83", "#dfae62", "#f09a62", "#fbdca4", "hills", "#c98d52", "evening", "none", [("pyramid@-6,-11", 1, 0, 0, 2, 2), ("pyramid@4,-13", 1, 0, 0, 2.6, 2.6), ("pyramid@11,-8", 1, 0, 0, 1.2, 1.2), ("palm", 5, 6, 10, .9, 1.3), ("cactus", 4, 8, 15, .8, 1.2)])
m("jungle", "Jungle", "bumpy", GREEN, "#2f7a45", "#7fc6bd", "#dcf0d0", "hills", "#2f7a45", "noon", "rain", [("palm", 16, 6, 16, 1, 2), ("bush", 14, 5, 13, .8, 1.6), ("flower", 8, 4, 9, 1, 2), ("rock", 4, 8, 13, 1, 1.6)])
m("village", "Village", "flat", LIME, TAN, DAY, LOW, "hills", "#7fb356", "morning", "none", [("house", 3, 8, 12, 1, 1.2), ("cottage", 4, 8, 13, 1, 1.2), ("fountain", 1, 6, 7, 1, 1), ("tree", 5, 11, 16, .9, 1.3), ("fence", 5, 6, 9, 1, 1)])
m("park", "Park", "flat", "#86bf55", LIME, DAY, LOW, "city", "#9db0cc", "noon", "none", [("tree", 8, 8, 16, 1, 1.5), ("fountain", 1, 7, 8, 1.2, 1.2), ("streetlight", 4, 6, 8, 1, 1), ("flower", 16, 5, 10, .8, 1.1), ("balloon", 3, 6, 9, 1, 1)])
m("playroom", "Playroom", "checker", "#7cc3e8", "#a9daf2", "#ffd9a8", "#fff1d8", "none", GREY, "noon", "none", [("books", 3, 7, 11, 1.4, 2), ("pencil", 3, 5, 10, 1.6, 2), ("ball", 3, 6, 9, 1.5, 2.2), ("present", 3, 7, 12, 1.5, 2.4), ("robot", 1, 9, 10, 2, 2)])
m("desk", "Desk", "flat", BROWN, TAN, "#c9d6e8", "#f2f0ea", "none", GREY, "evening", "none", [("books", 3, 7, 11, 2, 2.5), ("pencil", 6, 5, 10, 1.5, 2.2), ("mug", 1, 8, 9, 2, 2), ("lamp", 1, 8, 9, 3, 3), ("crane", 3, 6, 9, .8, 1.2)])
m("birthday", "Party", "flat", PURPLE, PINK, "#3d3a78", "#a77fc4", "stars", "#fff3b0", "evening", "confetti", [("balloon", 14, 6, 14, 1, 1.6), ("present", 7, 5, 9, .8, 1.4), ("cake", 1, 7, 8, 2.5, 2.5), ("flag", 6, 9, 11, 1.2, 1.2)])
m("mars", "Mars", "crater", "#c4603c", "#9c4530", "#6b2f2a", "#e8a574", "mountains", "#8a3a28", "evening", "none", [("rock", 18, 6, 17, .6, 2), ("crater", 6, 7, 15, .8, 1.4), ("crystal", 4, 7, 12, .7, 1.2), ("rocket", 1, 9, 10, 1.2, 1.2)])
m("space", "Space Base", "flat", "#4a4f78", "#363a5e", "#02030f", "#1c1f47", "stars", "#ffffff", "night", "stars", [("planet", 3, 13, 18, 1, 2.5), ("rocket", 2, 8, 11, 1, 1.4), ("crystal", 8, 7, 13, .8, 1.4), ("alien", 3, 6, 10, 1, 1)])
m("crystal_cave", "Crystal Cave", "bumpy", "#4b3f6b", "#2f2848", "#140f2b", "#3c2a63", "mountains", "#2a1f4d", "night", "stars", [("crystal", 26, 5, 16, .7, 2.4), ("rock", 10, 7, 16, 1, 2)])
m("volcano_land", "Volcano", "mountains", "#5a4340", "#c2491f", "#552033", "#e8793c", "mountains", "#3d2526", "evening", "none", [("volcano@0,-13", 1, 0, 0, 2.4, 2.4), ("volcano", 2, 14, 18, 1, 1.4), ("rock", 18, 6, 15, .8, 2)])
m("north_pole", "North Pole", "bumpy", WHITE, ICE, "#101c46", "#4b6fa8", "stars", "#ffffff", "night", "snow", [("igloo", 2, 8, 11, 1, 1.3), ("snowman", 3, 6, 10, .9, 1.2), ("penguin", 6, 5, 11, .7, 1), ("crystal", 5, 10, 15, 1, 1.8), ("pine", 5, 12, 17, 1, 1.4)])
m("winter_town", "Snow Town", "flat", WHITE, ICE, "#7d94bd", "#e1e8f2", "city", "#8a9cc0", "evening", "snow", [("house", 3, 8, 12, 1, 1.2), ("cottage", 3, 8, 12, 1, 1.2), ("snowman", 2, 5, 8, .9, 1.1), ("pine", 8, 10, 16, 1, 1.5), ("streetlight", 4, 6, 8, 1, 1)])
m("pond", "Pond", "valley", "#6fae59", "#3f8fbf", DAY, LOW, "hills", "#6a9e50", "morning", "none", [("lilypad", 12, 2, 8, .7, 1.4), ("frog", 3, 5, 8, .7, 1), ("seaweed", 8, 7, 10, .6, 1), ("tree", 6, 11, 16, 1, 1.4), ("duck", 2, 5, 8, .8, 1)])
m("ocean", "Open Sea", "waves", "#2f86c4", "#5fb0dd", DAY, LOW, "waves", "#1f6aa8", "noon", "none", [("boat", 3, 9, 15, 1, 1.5), ("whale", 1, 11, 13, 1.5, 1.5), ("fish", 5, 6, 12, .8, 1.2), ("cloud", 5, 10, 16, 1.2, 2)])
m("deep_sea", "Deep Sea", "bumpy", "#2b4a63", "#1c3347", "#020a1f", "#0f3a5c", "waves", "#082742", "night", "bubbles", [("seaweed", 18, 5, 16, 1, 2.2), ("coral", 7, 6, 14, .8, 1.6), ("shark", 2, 9, 12, 1, 1.3), ("chest", 2, 5, 8, 1, 1.2), ("crystal", 4, 8, 13, .6, 1.1)])
m("sky_clouds", "Cloud World", "bumpy", WHITE, "#e3eefa", "#4f9ce0", "#cfe8fb", "none", GREY, "noon", "none", [("cloud", 22, 6, 17, 1, 2.5), ("balloon", 5, 6, 11, 1, 1.6), ("plane", 1, 10, 12, 1, 1)])
m("rainbow", "Rainbow Hills", "hills", "#8fd16a", "#f9d13c", "#8a5cc7", "#f9b9d2", "hills", "#f58a2e", "morning", "confetti", [("flower", 26, 4, 14, .8, 1.6), ("blossom", 6, 9, 15, 1, 1.4), ("butterfly", 5, 5, 10, .5, .9)])
m("cherry", "Pink Garden", "flat", "#9cc77a", PINK, "#a9cdee", "#ffe9ef", "mountains", "#b8a2c8", "morning", "leaves", [("blossom", 12, 7, 16, 1, 1.6), ("lantern", 6, 6, 8, 1, 1), ("gate@0,-9", 1, 0, 0, 1.6, 1.6), ("rock", 5, 6, 10, .6, 1)])
m("temple", "Red Gate", "hills", "#7aa75e", GREY, "#e89a70", "#fbe0b8", "mountains", "#7f6f96", "evening", "leaves", [("gate@0,-7", 1, 0, 0, 1.5, 1.5), ("gate@0,-11", 1, 0, 0, 1.5, 1.5), ("lantern", 10, 5, 9, 1, 1), ("pine", 10, 10, 16, 1, 1.5), ("crane", 2, 6, 9, 1, 1)])
m("camp", "Campsite", "bumpy", "#5f8f45", BROWN, "#141f4a", "#5d6aa0", "stars", "#fff3b0", "night", "none", [("tent", 3, 6, 9, 1, 1.3), ("pine", 18, 9, 17, 1, 1.7), ("lantern", 3, 4, 7, .8, 1), ("rock", 5, 5, 10, .6, 1)])
m("spooky", "Spooky Night", "bumpy", "#3d4a3a", "#2a2f33", "#150c2e", "#4a2f66", "stars", "#e8e0ff", "night", "leaves", [("gravestone", 10, 6, 12, .8, 1.2), ("pumpkin", 9, 4, 11, .7, 1.4), ("ghost", 3, 7, 12, .8, 1.2), ("pine", 7, 12, 17, 1, 1.8), ("tower", 1, 13, 14, 1.2, 1.2)])
m("pumpkins", "Pumpkin Patch", "hills", "#a88a45", BROWN, "#f08c4a", "#fbd79c", "hills", "#a86b45", "evening", "leaves", [("pumpkin", 26, 5, 14, .6, 1.6), ("haybale", 5, 7, 11, .9, 1.1), ("barn", 1, 12, 13, 1.1, 1.1), ("fence", 6, 8, 10, 1, 1)])
m("mushroom_wood", "Mushroom Woods", "bumpy", "#5b8a63", "#46705a", "#4a3a7a", "#c59fd1", "hills", "#4f5a8a", "evening", "stars", [("mushroom", 24, 5, 16, .6, 3), ("flower", 10, 4, 9, .8, 1.4), ("bush", 6, 8, 14, .8, 1.3)])
m("windy_fields", "Windmills", "hills", "#d9c35a", LIME, DAY, LOW, "hills", "#8fb04c", "morning", "none", [("windmill", 5, 9, 16, 1, 1.6), ("haybale", 8, 6, 12, .8, 1.1), ("sheep", 4, 6, 10, .8, 1), ("fence", 4, 8, 10, 1, 1)])
m("zoo", "Zoo", "flat", "#b9c76a", TAN, DAY, LOW, "hills", "#7fb356", "noon", "none", [("fence", 14, 7, 8, 1, 1), ("elephant", 1, 10, 11, 1.2, 1.2), ("horse", 2, 9, 12, 1, 1), ("tree", 7, 12, 16, 1, 1.4), ("balloon", 3, 5, 7, .8, 1)])
m("race", "Race Track", "flat", "#6d7078", WHITE, DAY, LOW, "hills", "#7fb356", "noon", "none", [("flag", 12, 6, 7, 1, 1.4), ("car", 3, 8, 10, 1, 1), ("haybale", 8, 9, 11, .8, 1), ("tree", 8, 13, 17, 1, 1.4)])
m("airport", "Airport", "flat", GREY, DGREY, DAY, LOW, "city", "#9db0cc", "morning", "none", [("plane", 3, 8, 13, 1.4, 1.8), ("tower", 1, 13, 14, 1.2, 1.2), ("truck", 2, 8, 10, 1, 1), ("cloud", 5, 11, 16, 1, 1.6)])
m("station", "Train Station", "flat", TAN, BROWN, DAY, LOW, "mountains", "#8a9cc0", "morning", "none", [("train@0,-7", 1, 0, 0, 1.5, 1.5), ("shop", 1, 11, 12, 1.2, 1.2), ("streetlight", 4, 6, 8, 1, 1), ("pine", 8, 12, 17, 1, 1.5)])
m("night_city", "City Night", "flat", "#3a3d4a", DGREY, "#070b24", "#35386e", "city", "#171b3d", "night", "none", [("skyscraper", 9, 11, 17, .9, 1.4), ("building", 6, 8, 11, .9, 1.2), ("streetlight", 8, 5, 8, 1, 1), ("car", 3, 6, 8, 1, 1)])
m("rainy_day", "Rainy Day", "flat", "#6d8a62", GREY, "#5d6b80", "#a9b4c2", "city", "#6d7a8c", "noon", "rain", [("house", 2, 8, 11, 1, 1.2), ("tree", 6, 8, 14, 1, 1.4), ("streetlight", 3, 6, 8, 1, 1), ("lilypad", 7, 3, 7, 1, 2), ("duck", 2, 5, 7, .8, 1)])
m("island", "Tiny Island", "island", "#f0d595", GREEN, "#5fb0e8", "#d9f1fb", "waves", "#2f86c4", "noon", "none", [("palm@-3,-4", 1, 0, 0, 1.8, 1.8), ("palm", 3, 5, 8, 1, 1.3), ("shell", 6, 4, 8, .8, 1.1), ("rock", 3, 7, 9, .7, 1.1), ("cloud", 4, 11, 16, 1, 2)])
m("sunset_beach", "Sunset Beach", "dunes", "#e9bd80", "#d99a62", "#7a4f9e", "#ffb26b", "waves", "#4f5aa0", "evening", "none", [("palm", 6, 7, 13, 1, 1.6), ("tent", 1, 8, 9, 1, 1), ("ball", 2, 4, 7, .8, 1), ("shell", 8, 4, 9, .7, 1.1)])
m("dragon_peak", "Dragon Peak", "mountains", "#7d7a8c", "#5a566b", "#4a2f5e", "#e8967a", "mountains", "#473a5c", "evening", "none", [("rock", 16, 6, 16, 1, 2.4), ("tower", 2, 11, 14, 1, 1.4), ("crystal", 6, 6, 11, .7, 1.3), ("bone", 4, 5, 9, .8, 1.2), ("dragon", 1, 11, 12, 2, 2)])
m("fairy_garden", "Fairy Garden", "hills", "#7fc27a", MINT, "#4f4a9e", "#d4a6e0", "stars", "#fff3b0", "evening", "stars", [("mushroom", 8, 5, 12, .8, 1.8), ("flower", 24, 4, 13, 1, 2.2), ("butterfly", 6, 4, 9, .4, .8), ("lantern", 5, 6, 9, .7, 1), ("cottage", 1, 10, 11, 1.1, 1.1)])
m("lake", "Crane Lake", "valley", "#9cc77a", "#4f9fd0", "#f0a0a8", "#ffe6c9", "mountains", "#8a86b8", "morning", "none", [("crane", 5, 5, 10, .7, 1.2), ("lilypad", 7, 5, 9, .8, 1.3), ("blossom", 4, 10, 15, 1, 1.4), ("rock", 5, 8, 12, .8, 1.4), ("pine", 6, 12, 17, 1, 1.5)])
m("blank", "Plain Paper", "flat", "#f2ead8", "#e9dfc8", "#bcd9ee", "#f6f3ea", "none", GREY, "noon", "none", [])


def build_maps():
    maps = []
    for idx, (mid, name, shape, g1, g2, top, bot, back, bc, time, weather, props) in enumerate(M):
        rng = random.Random(1000 + idx)
        placed = []
        for kind, count, near, far, smin, smax in props:
            fixed = None
            if "@" in kind:
                kind, xz = kind.split("@")
                fixed = [float(v) for v in xz.split(",")]
            for _ in range(count):
                if fixed:
                    x, z = fixed
                else:
                    # keep the camera side (+z, middle) clear so the stage stays visible
                    for _try in range(40):
                        a = rng.uniform(0, math.tau)
                        r = rng.uniform(near, far)
                        x, z = r * math.sin(a), r * math.cos(a)
                        if not (z > 2.5 and abs(x) < 6):
                            break
                lift = rng.uniform(4, 8) if kind in ("cloud", "planet", "plane", "butterfly") and mid != "sky_clouds" else 0
                if kind in ("fish", "shark", "whale") and mid != "ocean":
                    lift = rng.uniform(1, 4)
                placed.append({"k": kind, "p": [round(x, 2), round(lift, 2), round(z, 2)],
                               "ry": round(rng.uniform(-0.5, 0.5), 2), "s": round(rng.uniform(smin, smax), 2)})
        maps.append({"id": mid, "name": name, "order": idx,
                     "ground": {"shape": shape, "color": g1, "color2": g2, "seed": idx},
                     "sky": [top, bot], "backdrop": {"kind": back, "color": bc},
                     "time": time, "light": "#ffffff", "weather": weather, "props": placed})
    return maps


def dump(path, obj):
    with open(os.path.join(ROOT, path), "w") as f:
        json.dump(obj, f, separators=(",", ":"))
        f.write("\n")


if __name__ == "__main__":
    maps = build_maps()
    assert len(maps) == 50, len(maps)
    ids = {x["id"] for x in MODELS + PIECES}
    for mp in maps:
        for p in mp["props"]:
            assert p["k"] in ids, (mp["id"], p["k"])
    dump("data/models.json", MODELS)
    dump("data/pieces.json", PIECES)
    for mp in maps:
        dump("maps/%s.json" % mp["id"], mp)
    dump("maps/index.json", [mp["id"] for mp in maps])
    print("models", len(MODELS), "pieces", len(PIECES), "maps", len(maps))
