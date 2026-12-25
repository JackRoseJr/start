"""Writes models/recipes.json: every stock model as a tree of named clay parts.

Run with plain Python 3 (no Blender needed):  python3 tools/make_recipes.py
The app builds stand-ins from this file and tools/build_assets.py builds GLBs
from it, so both always agree on part names, joints and hierarchy.
"""
import json, os, copy

OUT = os.path.join(os.path.dirname(__file__), "..", "models", "recipes.json")

BLACK = "#222222"; WHITE = "#f4f1ea"; PINK = "#f29bb5"; RED = "#d9443b"
ORANGE = "#f08a2c"; YELLOW = "#f5cd3a"; GREEN = "#5bb04a"; DGREEN = "#2f7a3a"
BLUE = "#3a7bd5"; LBLUE = "#8cc8f0"; PURPLE = "#8a5bc4"; BROWN = "#8a5a35"
LBROWN = "#c98b4e"; GREY = "#8d8d8d"; DGREY = "#555555"; SKIN1 = "#f2c59b"
SKIN2 = "#c68a5d"; SKIN3 = "#8d5a3b"; TAN = "#e8c88a"; CREAM = "#f6e6c4"


def P(n, s, p, z, c, o=(0, 0, 0), r=(0, 0, 0), k=None):
    d = {"n": n, "s": s, "p": [round(v, 3) for v in p], "o": [round(v, 3) for v in o],
         "z": [round(v, 3) for v in z], "r": list(r), "c": c}
    if k:
        d["k"] = k
    return d


def scale(parts, f):
    out = copy.deepcopy(parts)
    def go(lst):
        for q in lst:
            q["p"] = [round(v * f, 3) for v in q["p"]]
            q["o"] = [round(v * f, 3) for v in q["o"]]
            q["z"] = [round(v * f, 3) for v in q["z"]]
            go(q.get("k", []))
    go(out)
    return out


def eyes(y, z, sp=0.06, size=0.06, prefix="eye"):
    return [P(prefix + "L", "ball", (-sp, y, z), (size, size * 1.15, size * 0.6), BLACK),
            P(prefix + "R", "ball", (sp, y, z), (size, size * 1.15, size * 0.6), BLACK)]


# ---------------------------------------------------------------- people
def person(skin, shirt, pants, hair, hat=None, extra_head=None, extra_body=None, shoes=DGREY):
    head_kids = eyes(0.17, 0.135) + [
        P("mouth", "ring", (0, 0.09, 0.14), (0.08, 0.02, 0.08), "#7a2b2b", r=(90, 0, 0)),
        P("nose", "ball", (0, 0.13, 0.155), (0.05, 0.05, 0.05), skin)]
    if hair:
        head_kids.append(P("hair", "ball", (0, 0.21, -0.02), (0.34, 0.2, 0.33), hair))
    if hat:
        head_kids.append(hat)
    if extra_head:
        head_kids += extra_head
    body_kids = [
        P("head", "ball", (0, 0.4, 0), (0.32, 0.32, 0.3), skin, o=(0, 0.15, 0), k=head_kids),
        P("armL", "sausage", (-0.2, 0.34, 0), (0.1, 0.3, 0.1), shirt, o=(0, -0.13, 0),
          k=[P("handL", "ball", (0, -0.3, 0), (0.1, 0.1, 0.1), skin)]),
        P("armR", "sausage", (0.2, 0.34, 0), (0.1, 0.3, 0.1), shirt, o=(0, -0.13, 0),
          k=[P("handR", "ball", (0, -0.3, 0), (0.1, 0.1, 0.1), skin)]),
        P("legL", "sausage", (-0.08, 0.02, 0), (0.12, 0.4, 0.12), pants, o=(0, -0.19, 0),
          k=[P("footL", "slab", (0, -0.39, 0.04), (0.13, 0.07, 0.2), shoes)]),
        P("legR", "sausage", (0.08, 0.02, 0), (0.12, 0.4, 0.12), pants, o=(0, -0.19, 0),
          k=[P("footR", "slab", (0, -0.39, 0.04), (0.13, 0.07, 0.2), shoes)]),
    ]
    if extra_body:
        body_kids += extra_body
    return [P("body", "sausage", (0, 0.42, 0), (0.34, 0.42, 0.24), shirt, o=(0, 0.18, 0), k=body_kids)]


# ---------------------------------------------------------------- four-legged animals
def quad(col, ear="flop", tail="thin", snout=True, belly=None, ear_col=None, leg_col=None,
         nose=BLACK, extra_head=None, head_size=0.3, body=(0.36, 0.62, 0.32), leg_len=0.3,
         tail_col=None, extra_body=None):
    ec = ear_col or col
    hk = eyes(0.12, 0.12, 0.07, 0.055)
    if snout:
        hk.append(P("snout", "ball", (0, 0.02, 0.14), (0.16, 0.12, 0.14), belly or col,
                    k=[P("nose", "ball", (0, 0.03, 0.07), (0.06, 0.05, 0.04), nose)]))
    if ear == "flop":
        hk += [P("earL", "slab", (-0.13, 0.12, 0), (0.06, 0.18, 0.12), ec, o=(-0.01, -0.06, 0), r=(0, 0, 15)),
               P("earR", "slab", (0.13, 0.12, 0), (0.06, 0.18, 0.12), ec, o=(0.01, -0.06, 0), r=(0, 0, -15))]
    elif ear == "point":
        hk += [P("earL", "cone", (-0.09, 0.13, 0), (0.1, 0.14, 0.06), ec, o=(0, 0.05, 0), r=(0, 0, 15)),
               P("earR", "cone", (0.09, 0.13, 0), (0.1, 0.14, 0.06), ec, o=(0, 0.05, 0), r=(0, 0, -15))]
    elif ear == "long":
        hk += [P("earL", "sausage", (-0.06, 0.13, 0), (0.07, 0.32, 0.04), ec, o=(0, 0.15, 0), r=(0, 0, 8)),
               P("earR", "sausage", (0.06, 0.13, 0), (0.07, 0.32, 0.04), ec, o=(0, 0.15, 0), r=(0, 0, -8))]
    elif ear == "round":
        hk += [P("earL", "ball", (-0.11, 0.13, 0), (0.1, 0.1, 0.05), ec),
               P("earR", "ball", (0.11, 0.13, 0), (0.1, 0.1, 0.05), ec)]
    elif ear == "horn":
        hk += [P("earL", "slab", (-0.15, 0.08, 0), (0.12, 0.05, 0.08), ec),
               P("earR", "slab", (0.15, 0.08, 0), (0.12, 0.05, 0.08), ec),
               P("hornL", "cone", (-0.08, 0.14, 0), (0.06, 0.12, 0.06), CREAM, o=(0, 0.05, 0)),
               P("hornR", "cone", (0.08, 0.14, 0), (0.06, 0.12, 0.06), CREAM, o=(0, 0.05, 0))]
    if extra_head:
        hk += extra_head
    lc = leg_col or col
    bx, bz, by = body[0], body[1], body[2]
    kids = [P("head", "ball", (0, by * 0.4, bz * 0.45), (head_size, head_size, head_size), col,
              o=(0, 0.06, 0.06), k=hk)]
    for nm, x, z in (("legFL", -1, 1), ("legFR", 1, 1), ("legBL", -1, -1), ("legBR", 1, -1)):
        kids.append(P(nm, "sausage", (x * bx * 0.32, -by * 0.25, z * bz * 0.3),
                      (0.1, leg_len, 0.1), lc, o=(0, -leg_len * 0.42, 0)))
    tc = tail_col or col
    if tail == "thin":
        kids.append(P("tail", "sausage", (0, by * 0.15, -bz * 0.48), (0.06, 0.26, 0.06), tc,
                      o=(0, 0.08, -0.06), r=(-45, 0, 0)))
    elif tail == "puff":
        kids.append(P("tail", "ball", (0, by * 0.15, -bz * 0.5), (0.13, 0.13, 0.13), tc))
    elif tail == "curl":
        kids.append(P("tail", "ring", (0, by * 0.2, -bz * 0.5), (0.12, 0.04, 0.12), tc, r=(0, 90, 0)))
    if belly:
        kids.append(P("belly", "ball", (0, -by * 0.18, 0), (bx * 0.8, by * 0.5, bz * 0.7), belly))
    if extra_body:
        kids += extra_body
    root_y = leg_len * 0.85 + by * 0.25
    return [P("body", "sausage", (0, root_y, 0), (bx, bz, by), col, r=(90, 0, 0), k=kids)]


def bird(col, beak=ORANGE, wing_col=None, legs=ORANGE, crest=None, size=1.0, belly=None):
    wc = wing_col or col
    hk = eyes(0.05, 0.1, 0.06, 0.05) + [P("beak", "cone", (0, 0.0, 0.13), (0.08, 0.12, 0.08), beak, r=(90, 0, 0))]
    if crest:
        hk.append(P("crest", "slab", (0, 0.13, 0), (0.03, 0.1, 0.12), crest))
    kids = [P("head", "ball", (0, 0.22, 0.08), (0.24, 0.24, 0.24), col, o=(0, 0.05, 0), k=hk),
            P("wingL", "slab", (-0.17, 0.08, 0), (0.05, 0.22, 0.28), wc, o=(-0.01, -0.06, 0), r=(0, 0, 10)),
            P("wingR", "slab", (0.17, 0.08, 0), (0.05, 0.22, 0.28), wc, o=(0.01, -0.06, 0), r=(0, 0, -10)),
            P("legL", "sausage", (-0.07, -0.12, 0), (0.04, 0.18, 0.04), legs, o=(0, -0.08, 0),
              k=[P("footL", "slab", (0, -0.17, 0.04), (0.08, 0.03, 0.1), legs)]),
            P("legR", "sausage", (0.07, -0.12, 0), (0.04, 0.18, 0.04), legs, o=(0, -0.08, 0),
              k=[P("footR", "slab", (0, -0.17, 0.04), (0.08, 0.03, 0.1), legs)]),
            P("tail", "slab", (0, 0.02, -0.18), (0.16, 0.04, 0.14), wc, o=(0, 0.02, -0.05), r=(-25, 0, 0))]
    if belly:
        kids.append(P("belly", "ball", (0, -0.02, 0.08), (0.26, 0.26, 0.2), belly))
    return scale([P("body", "ball", (0, 0.36, 0), (0.36, 0.36, 0.42), col, k=kids)], size)


M = []


def add(id_, name, emoji, cat, parts):
    M.append({"id": id_, "name": name, "emoji": emoji, "cat": cat, "parts": parts})


# people
add("boy", "Boy", "👦", "people", person(SKIN1, BLUE, "#2c4a7a", BROWN))
add("girl", "Girl", "👧", "people", person(SKIN2, PINK, PURPLE, "#3a2418",
    extra_head=[P("ponytail", "sausage", (0, 0.2, -0.16), (0.1, 0.24, 0.1), "#3a2418", o=(0, -0.08, -0.03), r=(-30, 0, 0))]))
add("grownup", "Grown-up", "🧑", "people", scale(person(SKIN3, GREEN, DGREY, BLACK), 1.25))
add("grandpa", "Grandpa", "👴", "people", scale(person(SKIN1, LBROWN, GREY, WHITE,
    extra_head=[P("beard", "ball", (0, 0.06, 0.1), (0.24, 0.16, 0.14), WHITE)]), 1.2))
add("astronaut", "Astronaut", "🧑‍🚀", "people", person(SKIN1, WHITE, WHITE, None,
    hat=P("helmet", "ball", (0, 0.15, 0), (0.42, 0.42, 0.42), "#d0e8f8"),
    extra_body=[P("pack", "slab", (0, 0.2, -0.17), (0.28, 0.32, 0.12), GREY)]))
add("pirate", "Pirate", "🏴‍☠️", "people", person(SKIN2, RED, BLACK, BLACK,
    hat=P("hat", "cone", (0, 0.29, 0), (0.42, 0.18, 0.3), BLACK)))
add("knight", "Knight", "🛡️", "people", person(GREY, GREY, DGREY, None,
    hat=P("plume", "sausage", (0, 0.32, 0), (0.06, 0.2, 0.18), RED),
    extra_body=[P("shield", "slab", (-0.27, 0.18, 0.06), (0.04, 0.3, 0.24), BLUE)]))
add("chef", "Chef", "👩‍🍳", "people", person(SKIN1, WHITE, DGREY, BROWN,
    hat=P("hat", "cyl", (0, 0.34, 0), (0.26, 0.2, 0.26), WHITE)))

# animals
add("dog", "Dog", "🐶", "animals", quad(LBROWN, "flop", "thin", belly=CREAM, ear_col=BROWN))
add("cat", "Cat", "🐱", "animals", quad(ORANGE, "point", "thin", belly=CREAM, nose=PINK,
    extra_head=[P("whiskers", "slab", (0, 0.02, 0.2), (0.3, 0.01, 0.01), BLACK)]))
add("bunny", "Bunny", "🐰", "animals", quad(WHITE, "long", "puff", nose=PINK, leg_len=0.18, body=(0.32, 0.4, 0.34)))
add("bear", "Bear", "🐻", "animals", scale(quad(BROWN, "round", "puff", belly=LBROWN, body=(0.46, 0.7, 0.42), head_size=0.36), 1.2))
add("pig", "Pig", "🐷", "animals", quad(PINK, "point", "curl", nose="#d77a96", leg_len=0.2, body=(0.42, 0.6, 0.38)))
add("cow", "Cow", "🐮", "animals", scale(quad(WHITE, "horn", "thin", belly=PINK, ear_col=BLACK,
    extra_body=[P("spot1", "ball", (0.15, 0.08, 0.05), (0.08, 0.2, 0.24), BLACK),
                P("spot2", "ball", (-0.14, 0.05, -0.15), (0.08, 0.18, 0.2), BLACK)],
    body=(0.42, 0.75, 0.4), leg_len=0.36), 1.25))
add("lion", "Lion", "🦁", "animals", quad(YELLOW, "round", "thin", belly=CREAM,
    extra_head=[P("mane", "ring", (0, 0.02, -0.02), (0.44, 0.14, 0.44), BROWN, r=(90, 0, 0))], tail_col=BROWN))
add("elephant", "Elephant", "🐘", "animals", scale(quad(GREY, "round", "thin", snout=False, body=(0.55, 0.75, 0.5),
    head_size=0.42, leg_len=0.4, ear_col="#a9a9a9",
    extra_head=[P("trunk", "sausage", (0, 0.0, 0.2), (0.1, 0.36, 0.1), GREY, o=(0, -0.14, 0.04), r=(20, 0, 0)),
                P("earBigL", "slab", (-0.22, 0.08, 0), (0.04, 0.3, 0.26), "#a9a9a9"),
                P("earBigR", "slab", (0.22, 0.08, 0), (0.04, 0.3, 0.26), "#a9a9a9")]), 1.3))
add("mouse", "Mouse", "🐭", "animals", scale(quad(GREY, "round", "thin", nose=PINK, ear_col=PINK, leg_len=0.15,
    body=(0.3, 0.42, 0.28)), 0.6))
add("chicken", "Chicken", "🐔", "animals", bird(WHITE, crest=RED))
add("duck", "Duck", "🦆", "animals", bird(YELLOW))
add("owl", "Owl", "🦉", "animals", bird(BROWN, beak=YELLOW, belly=CREAM, wing_col="#6b4428", size=1.1))
add("penguin", "Penguin", "🐧", "animals", bird(BLACK, belly=WHITE, size=1.2))
add("frog", "Frog", "🐸", "animals", [P("body", "ball", (0, 0.18, 0), (0.42, 0.3, 0.44), GREEN, k=[
    P("head", "ball", (0, 0.1, 0.1), (0.36, 0.22, 0.3), GREEN, o=(0, 0.05, 0.05), k=[
        P("eyeBumpL", "ball", (-0.1, 0.13, 0.05), (0.12, 0.12, 0.12), GREEN, k=eyes(0.02, 0.05, 0, 0.06, "eyeA")[:1]),
        P("eyeBumpR", "ball", (0.1, 0.13, 0.05), (0.12, 0.12, 0.12), GREEN, k=eyes(0.02, 0.05, 0, 0.06, "eyeB")[:1]),
        P("mouth", "slab", (0, 0.0, 0.15), (0.24, 0.02, 0.02), "#7a2b2b")]),
    P("legL", "sausage", (-0.18, -0.08, -0.05), (0.1, 0.3, 0.1), GREEN, o=(0, 0, 0), r=(90, 0, 30)),
    P("legR", "sausage", (0.18, -0.08, -0.05), (0.1, 0.3, 0.1), GREEN, o=(0, 0, 0), r=(90, 0, -30)),
    P("armL", "sausage", (-0.12, -0.08, 0.15), (0.07, 0.18, 0.07), GREEN, o=(0, -0.05, 0)),
    P("armR", "sausage", (0.12, -0.08, 0.15), (0.07, 0.18, 0.07), GREEN, o=(0, -0.05, 0))])])
add("fish", "Fish", "🐟", "animals", [P("body", "ball", (0, 0.4, 0), (0.18, 0.3, 0.46), ORANGE, k=
    eyes(0.04, 0.12, 0.08, 0.05) + [
    P("tail", "cone", (0, 0, -0.22), (0.04, 0.2, 0.24), ORANGE, o=(0, 0, -0.08), r=(-90, 0, 0)),
    P("finTop", "slab", (0, 0.14, -0.02), (0.03, 0.1, 0.18), YELLOW),
    P("finL", "slab", (-0.09, -0.04, 0.04), (0.02, 0.06, 0.12), YELLOW, o=(-0.02, 0, -0.04), r=(0, -30, 0)),
    P("finR", "slab", (0.09, -0.04, 0.04), (0.02, 0.06, 0.12), YELLOW, o=(0.02, 0, -0.04), r=(0, 30, 0))])])
add("snake", "Snake", "🐍", "animals", [P("tail3", "sausage", (0, 0.07, -0.5), (0.1, 0.34, 0.1), GREEN, r=(90, 0, 0), o=(0, 0, 0.14), k=[
    P("tail2", "sausage", (0, 0, 0.3), (0.12, 0.34, 0.12), GREEN, r=(90, 0, 0), o=(0, 0, 0.14), k=[
        P("body", "sausage", (0, 0, 0.3), (0.13, 0.34, 0.13), GREEN, r=(90, 0, 0), o=(0, 0, 0.14), k=[
            P("neck", "sausage", (0, 0, 0.3), (0.12, 0.26, 0.12), GREEN, o=(0, 0.1, 0), k=[
                P("head", "ball", (0, 0.24, 0.04), (0.2, 0.14, 0.24), GREEN, k=eyes(0.05, 0.08, 0.06, 0.045) + [
                    P("tongue", "slab", (0, -0.02, 0.15), (0.03, 0.01, 0.08), RED)])])])])])])

# monsters
add("blob", "Blob", "🟣", "monsters", [P("body", "ball", (0, 0.3, 0), (0.6, 0.55, 0.55), PURPLE, k=
    eyes(0.12, 0.24, 0.12, 0.1) + [P("mouth", "ring", (0, -0.02, 0.26), (0.2, 0.05, 0.2), BLACK, r=(90, 0, 0)),
    P("armL", "sausage", (-0.28, 0, 0), (0.1, 0.3, 0.1), PURPLE, o=(0, -0.1, 0), r=(0, 0, -20)),
    P("armR", "sausage", (0.28, 0, 0), (0.1, 0.3, 0.1), PURPLE, o=(0, -0.1, 0), r=(0, 0, 20))])])
add("cyclops", "Cyclops", "👁️", "monsters", scale(person(GREEN, BROWN, BROWN, None,
    extra_head=[P("bigEye", "ball", (0, 0.18, 0.13), (0.14, 0.14, 0.06), WHITE,
                  k=[P("pupil", "ball", (0, 0, 0.03), (0.07, 0.07, 0.03), BLACK)]),
                P("horn", "cone", (0, 0.3, 0), (0.06, 0.12, 0.06), CREAM, o=(0, 0.05, 0))]), 1.4))
add("ghost", "Ghost", "👻", "monsters", [P("body", "cone", (0, 0.1, 0), (0.5, 0.8, 0.5), WHITE, o=(0, 0.3, 0), k=[
    P("head", "ball", (0, 0.65, 0), (0.42, 0.42, 0.42), WHITE, k=eyes(0.03, 0.18, 0.08, 0.08) + [
        P("mouth", "ball", (0, -0.08, 0.19), (0.08, 0.1, 0.04), BLACK)]),
    P("armL", "sausage", (-0.2, 0.45, 0), (0.08, 0.24, 0.08), WHITE, o=(0, -0.09, 0), r=(0, 0, -40)),
    P("armR", "sausage", (0.2, 0.45, 0), (0.08, 0.24, 0.08), WHITE, o=(0, -0.09, 0), r=(0, 0, 40))])])
add("alien", "Alien", "👽", "monsters", person(LBLUE, PURPLE, PURPLE, None,
    extra_head=[P("antennaL", "sausage", (-0.08, 0.28, 0), (0.03, 0.18, 0.03), LBLUE, o=(0, 0.08, 0), r=(0, 0, 20),
                  k=[P("bobL", "ball", (-0.04, 0.17, 0), (0.07, 0.07, 0.07), YELLOW)]),
                P("antennaR", "sausage", (0.08, 0.28, 0), (0.03, 0.18, 0.03), LBLUE, o=(0, 0.08, 0), r=(0, 0, -20),
                  k=[P("bobR", "ball", (0.04, 0.17, 0), (0.07, 0.07, 0.07), YELLOW)])]))
add("dragon", "Dragon", "🐉", "monsters", scale(quad(RED, "horn", "thin", belly=YELLOW, ear_col=RED, nose=DGREY,
    extra_body=[P("wingL", "slab", (-0.2, 0.15, 0.05), (0.04, 0.45, 0.4), ORANGE, o=(-0.12, 0.12, 0), r=(0, 0, 50)),
                P("wingR", "slab", (0.2, 0.15, 0.05), (0.04, 0.45, 0.4), ORANGE, o=(0.12, 0.12, 0), r=(0, 0, -50))]), 1.4))
add("trex", "T-Rex", "🦖", "monsters", scale([P("body", "ball", (0, 0.62, 0), (0.46, 0.5, 0.7), DGREEN, r=(-20, 0, 0), k=[
    P("head", "ball", (0, 0.32, 0.26), (0.32, 0.3, 0.44), DGREEN, o=(0, 0.06, 0.1), k=eyes(0.12, 0.12, 0.12, 0.06) + [
        P("jaw", "slab", (0, -0.04, 0.12), (0.24, 0.08, 0.3), DGREEN, o=(0, -0.03, 0.06)),
        P("teeth", "slab", (0, 0.0, 0.24), (0.2, 0.04, 0.04), WHITE)]),
    P("armL", "sausage", (-0.17, 0.1, 0.25), (0.06, 0.16, 0.06), DGREEN, o=(0, -0.06, 0.02)),
    P("armR", "sausage", (0.17, 0.1, 0.25), (0.06, 0.16, 0.06), DGREEN, o=(0, -0.06, 0.02)),
    P("legL", "sausage", (-0.16, -0.18, 0), (0.16, 0.42, 0.18), DGREEN, o=(0, -0.18, 0),
      k=[P("footL", "slab", (0, -0.38, 0.06), (0.16, 0.07, 0.26), DGREEN)]),
    P("legR", "sausage", (0.16, -0.18, 0), (0.16, 0.42, 0.18), DGREEN, o=(0, -0.18, 0),
      k=[P("footR", "slab", (0, -0.38, 0.06), (0.16, 0.07, 0.26), DGREEN)]),
    P("tail", "cone", (0, -0.05, -0.3), (0.26, 0.7, 0.26), DGREEN, o=(0, 0, -0.25), r=(-100, 0, 0))])], 1.4))
add("longneck", "Long-neck", "🦕", "monsters", scale(quad("#6aa8a0", "round", "thin", snout=False, body=(0.5, 0.8, 0.46),
    leg_len=0.4, head_size=0.24, ear_col="#6aa8a0",
    extra_body=[P("neck", "sausage", (0, 0.1, 0.35), (0.14, 0.6, 0.14), "#6aa8a0", o=(0, 0.26, 0.06), r=(20, 0, 0))]), 1.4))

# vehicles
def wheels(xs, zs, y, d=0.22):
    out = []
    for i, x in enumerate(xs):
        for j, z in enumerate(zs):
            out.append(P("wheel%d%d" % (i, j), "cyl", (x, y, z), (d, 0.1, d), BLACK, r=(0, 0, 90)))
    return out

add("car", "Car", "🚗", "vehicles", [P("body", "slab", (0, 0.24, 0), (0.5, 0.22, 0.9), RED, k=[
    P("cabin", "slab", (0, 0.18, -0.05), (0.44, 0.2, 0.46), LBLUE),
    P("lightL", "ball", (-0.15, 0.02, 0.44), (0.08, 0.06, 0.03), YELLOW),
    P("lightR", "ball", (0.15, 0.02, 0.44), (0.08, 0.06, 0.03), YELLOW)] + wheels([-0.26, 0.26], [-0.28, 0.28], -0.1))])
add("truck", "Truck", "🚚", "vehicles", scale([P("body", "slab", (0, 0.3, 0), (0.55, 0.26, 1.2), BLUE, k=[
    P("cab", "slab", (0, 0.24, 0.38), (0.5, 0.26, 0.36), BLUE, k=[P("window", "slab", (0, 0.04, 0.17), (0.4, 0.14, 0.02), LBLUE)]),
    P("box", "slab", (0, 0.3, -0.18), (0.55, 0.42, 0.78), WHITE)] + wheels([-0.29, 0.29], [-0.4, 0.4], -0.12, 0.26))], 1.1))
add("bus", "Bus", "🚌", "vehicles", scale([P("body", "slab", (0, 0.42, 0), (0.6, 0.55, 1.5), YELLOW, k=[
    P("windows", "slab", (0, 0.1, 0), (0.62, 0.16, 1.3), LBLUE)] + wheels([-0.31, 0.31], [-0.5, 0.5], -0.26, 0.28))], 1.1))
add("rocket", "Rocket", "🚀", "vehicles", [P("body", "cyl", (0, 0.3, 0), (0.36, 0.8, 0.36), WHITE, o=(0, 0.4, 0), k=[
    P("nose", "cone", (0, 0.8, 0), (0.36, 0.34, 0.36), RED, o=(0, 0.15, 0)),
    P("window", "ball", (0, 0.55, 0.17), (0.14, 0.14, 0.05), LBLUE),
    P("finL", "slab", (-0.2, 0.1, 0), (0.12, 0.3, 0.04), RED),
    P("finR", "slab", (0.2, 0.1, 0), (0.12, 0.3, 0.04), RED),
    P("flame", "cone", (0, 0.0, 0), (0.22, 0.3, 0.22), ORANGE, o=(0, -0.12, 0), r=(180, 0, 0))])])
add("boat", "Boat", "⛵", "vehicles", [P("body", "slab", (0, 0.15, 0), (0.5, 0.22, 1.0), BROWN, k=[
    P("mast", "cyl", (0, 0.1, 0), (0.05, 0.9, 0.05), LBROWN, o=(0, 0.45, 0), k=[
        P("sail", "cone", (0, 0.45, 0.02), (0.06, 0.6, 0.5), WHITE, o=(0, 0.02, 0.16))])])])
add("plane", "Plane", "✈️", "vehicles", [P("body", "sausage", (0, 0.4, 0), (0.24, 1.0, 0.24), WHITE, r=(90, 0, 0), k=[
    P("wingL", "slab", (-0.4, 0, 0.05), (0.6, 0.04, 0.24), RED, o=(-0.1, 0, 0)),
    P("wingR", "slab", (0.4, 0, 0.05), (0.6, 0.04, 0.24), RED, o=(0.1, 0, 0)),
    P("tail", "slab", (0, 0.12, -0.42), (0.04, 0.24, 0.16), RED),
    P("prop", "slab", (0, 0, 0.52), (0.4, 0.05, 0.03), DGREY),
    P("window", "slab", (0, 0.1, 0.25), (0.16, 0.06, 0.14), LBLUE)])])
add("train", "Train", "🚂", "vehicles", scale([P("body", "cyl", (0, 0.42, 0.1), (0.4, 0.8, 0.4), DGREEN, r=(90, 0, 0), k=[
    P("cab", "slab", (0, 0.1, -0.45), (0.46, 0.5, 0.36), RED),
    P("chimney", "cyl", (0, 0.24, 0.28), (0.12, 0.22, 0.12), BLACK),
    P("front", "cyl", (0, 0, 0.42), (0.3, 0.04, 0.3), YELLOW, r=(90, 0, 0))] + wheels([-0.22, 0.22], [-0.4, 0.0, 0.35], -0.22, 0.24))], 1.1))

# food
add("apple", "Apple", "🍎", "food", [P("body", "ball", (0, 0.2, 0), (0.4, 0.38, 0.4), RED, k=[
    P("stem", "sausage", (0, 0.2, 0), (0.04, 0.1, 0.04), BROWN), P("leaf", "ball", (0.06, 0.22, 0), (0.12, 0.03, 0.06), GREEN)])])
add("banana", "Banana", "🍌", "food", [P("body", "sausage", (0, 0.1, 0), (0.14, 0.6, 0.14), YELLOW, r=(0, 0, 70),
    k=[P("tipL", "ball", (-0.28, 0.1, 0), (0.06, 0.06, 0.06), BROWN), P("tipR", "ball", (0.28, 0.1, 0), (0.06, 0.06, 0.06), BROWN)])])
add("cake", "Cake", "🎂", "food", [P("body", "cyl", (0, 0.18, 0), (0.6, 0.36, 0.6), PINK, k=[
    P("icing", "cyl", (0, 0.19, 0), (0.62, 0.06, 0.62), WHITE),
    P("candle", "cyl", (0, 0.3, 0), (0.05, 0.18, 0.05), BLUE, k=[P("flame", "cone", (0, 0.13, 0), (0.05, 0.08, 0.05), ORANGE)]),
    P("cherry", "ball", (0.18, 0.25, 0), (0.08, 0.08, 0.08), RED)])])
add("pizza", "Pizza", "🍕", "food", [P("body", "cyl", (0, 0.04, 0), (0.7, 0.06, 0.7), TAN, k=[
    P("sauce", "cyl", (0, 0.03, 0), (0.6, 0.03, 0.6), RED),
    P("pep1", "cyl", (0.12, 0.05, 0.1), (0.1, 0.02, 0.1), "#a12a2a"),
    P("pep2", "cyl", (-0.15, 0.05, 0.02), (0.1, 0.02, 0.1), "#a12a2a"),
    P("pep3", "cyl", (0.02, 0.05, -0.16), (0.1, 0.02, 0.1), "#a12a2a")])])
add("icecream", "Ice cream", "🍦", "food", [P("body", "cone", (0, 0.0, 0), (0.24, 0.4, 0.24), TAN, o=(0, 0.2, 0), r=(180, 0, 0), k=[
    P("scoop1", "ball", (0, 0.45, 0), (0.28, 0.24, 0.28), PINK, k=[P("scoop2", "ball", (0, 0.18, 0), (0.24, 0.22, 0.24), CREAM,
        k=[P("cherry", "ball", (0, 0.13, 0), (0.08, 0.08, 0.08), RED)])])])])
add("donut", "Donut", "🍩", "food", [P("body", "ring", (0, 0.07, 0), (0.5, 0.16, 0.5), TAN, k=[
    P("icing", "ring", (0, 0.04, 0), (0.48, 0.1, 0.48), PINK)])])
add("carrot", "Carrot", "🥕", "food", [P("body", "cone", (0, 0.0, 0), (0.18, 0.5, 0.18), ORANGE, o=(0, 0.25, 0), r=(180, 0, 0), k=[
    P("leaves", "cone", (0, 0.5, 0), (0.16, 0.2, 0.16), GREEN, o=(0, 0.08, 0))])])
add("cupcake", "Cupcake", "🧁", "food", [P("body", "cone", (0, 0.0, 0), (0.34, 0.24, 0.34), "#4aa3df", o=(0, 0.1, 0), r=(180, 0, 0), k=[
    P("top", "ball", (0, 0.26, 0), (0.36, 0.22, 0.36), PINK, k=[P("cherry", "ball", (0, 0.12, 0), (0.08, 0.08, 0.08), RED)])])])

# trees and plants
add("pinetree", "Pine tree", "🌲", "plants", [P("body", "cyl", (0, 0, 0), (0.18, 0.4, 0.18), BROWN, o=(0, 0.2, 0), k=[
    P("low", "cone", (0, 0.35, 0), (0.9, 0.7, 0.9), DGREEN, o=(0, 0.3, 0), k=[
        P("top", "cone", (0, 0.45, 0), (0.6, 0.6, 0.6), DGREEN, o=(0, 0.25, 0))])])])
add("roundtree", "Tree", "🌳", "plants", [P("body", "cyl", (0, 0, 0), (0.2, 0.7, 0.2), BROWN, o=(0, 0.35, 0), k=[
    P("leaves", "ball", (0, 0.85, 0), (0.9, 0.8, 0.9), GREEN, k=[P("leaves2", "ball", (0.25, 0.1, 0.1), (0.5, 0.45, 0.5), GREEN)])])])
add("palm", "Palm tree", "🌴", "plants", [P("body", "cyl", (0, 0, 0), (0.16, 1.2, 0.16), LBROWN, o=(0, 0.6, 0), r=(0, 0, 6), k=[
    P("frondA", "slab", (0, 1.2, 0), (0.7, 0.04, 0.2), GREEN, o=(0.3, -0.05, 0), r=(0, 0, -20)),
    P("frondB", "slab", (0, 1.2, 0), (0.7, 0.04, 0.2), GREEN, o=(-0.3, -0.05, 0), r=(0, 0, 20)),
    P("frondC", "slab", (0, 1.2, 0), (0.2, 0.04, 0.7), GREEN, o=(0, -0.05, 0.3), r=(20, 0, 0)),
    P("frondD", "slab", (0, 1.2, 0), (0.2, 0.04, 0.7), GREEN, o=(0, -0.05, -0.3), r=(-20, 0, 0)),
    P("coconut", "ball", (0.05, 1.12, 0.05), (0.12, 0.12, 0.12), BROWN)])])
add("cactus", "Cactus", "🌵", "plants", [P("body", "sausage", (0, 0, 0), (0.24, 0.9, 0.24), GREEN, o=(0, 0.45, 0), k=[
    P("armL", "sausage", (-0.12, 0.45, 0), (0.14, 0.34, 0.14), GREEN, o=(-0.1, 0.12, 0)),
    P("armR", "sausage", (0.12, 0.3, 0), (0.14, 0.3, 0.14), GREEN, o=(0.1, 0.1, 0))])])
add("mushroom", "Mushroom", "🍄", "plants", [P("body", "cyl", (0, 0, 0), (0.18, 0.3, 0.18), CREAM, o=(0, 0.15, 0), k=[
    P("cap", "ball", (0, 0.32, 0), (0.5, 0.26, 0.5), RED, k=[P("dot1", "ball", (0.12, 0.1, 0.06), (0.07, 0.04, 0.07), WHITE),
                                                           P("dot2", "ball", (-0.1, 0.09, -0.08), (0.07, 0.04, 0.07), WHITE)])])])
add("flower", "Flower", "🌸", "plants", [P("body", "cyl", (0, 0, 0), (0.04, 0.4, 0.04), GREEN, o=(0, 0.2, 0), k=[
    P("petals", "ring", (0, 0.42, 0), (0.24, 0.08, 0.24), PINK, r=(90, 0, 0), k=[P("middle", "ball", (0, 0, 0.01), (0.1, 0.1, 0.06), YELLOW)]),
    P("leaf", "ball", (0.06, 0.15, 0), (0.12, 0.03, 0.06), GREEN)])])
add("bush", "Bush", "🌿", "plants", [P("body", "ball", (0, 0.2, 0), (0.6, 0.42, 0.5), GREEN, k=[
    P("lump1", "ball", (0.2, 0.05, 0.05), (0.36, 0.32, 0.34), GREEN), P("lump2", "ball", (-0.2, 0.04, -0.04), (0.34, 0.3, 0.32), DGREEN)])])
add("coral", "Coral", "🪸", "plants", [P("body", "sausage", (0, 0, 0), (0.12, 0.5, 0.12), "#ff7f6e", o=(0, 0.25, 0), k=[
    P("branchL", "sausage", (0, 0.25, 0), (0.09, 0.3, 0.09), "#ff7f6e", o=(-0.07, 0.12, 0), r=(0, 0, 30)),
    P("branchR", "sausage", (0, 0.35, 0), (0.09, 0.26, 0.09), "#ff7f6e", o=(0.07, 0.1, 0), r=(0, 0, -30))])])
add("seaweed", "Seaweed", "🌱", "plants", [P("body", "sausage", (0, 0, 0), (0.08, 0.4, 0.08), DGREEN, o=(0, 0.2, 0), k=[
    P("mid", "sausage", (0, 0.38, 0), (0.07, 0.38, 0.07), DGREEN, o=(0, 0.18, 0), r=(0, 0, 12), k=[
        P("tip", "sausage", (0.04, 0.36, 0), (0.06, 0.3, 0.06), GREEN, o=(0, 0.14, 0), r=(0, 0, -15))])])])

# houses
add("house", "House", "🏠", "houses", scale([P("body", "slab", (0, 0.4, 0), (1.0, 0.8, 0.9), CREAM, k=[
    P("roof", "cone", (0, 0.4, 0), (1.3, 0.6, 1.2), RED, o=(0, 0.25, 0)),
    P("door", "slab", (0, -0.15, 0.45), (0.24, 0.42, 0.04), BROWN),
    P("windowL", "slab", (-0.3, 0.1, 0.45), (0.2, 0.2, 0.03), LBLUE),
    P("windowR", "slab", (0.3, 0.1, 0.45), (0.2, 0.2, 0.03), LBLUE)])], 1.3))
add("barn", "Barn", "🛖", "houses", scale([P("body", "slab", (0, 0.5, 0), (1.1, 1.0, 1.2), RED, k=[
    P("roof", "slab", (0, 0.56, 0), (1.2, 0.2, 1.3), DGREY),
    P("door", "slab", (0, -0.22, 0.6), (0.5, 0.56, 0.04), WHITE)])], 1.3))
add("castle", "Castle tower", "🏰", "houses", scale([P("body", "cyl", (0, 0, 0), (0.9, 1.6, 0.9), GREY, o=(0, 0.8, 0), k=[
    P("top", "cyl", (0, 1.6, 0), (1.05, 0.2, 1.05), GREY, k=[P("roof", "cone", (0, 0.1, 0), (1.0, 0.8, 1.0), BLUE, o=(0, 0.4, 0),
        k=[P("flag", "slab", (0.1, 0.9, 0), (0.2, 0.12, 0.02), RED)])]),
    P("door", "slab", (0, 0.25, 0.45), (0.3, 0.5, 0.04), BROWN),
    P("window", "slab", (0, 1.1, 0.45), (0.14, 0.24, 0.04), BLACK)])], 1.2))
add("igloo", "Igloo", "🧊", "houses", [P("body", "ball", (0, 0, 0), (1.2, 1.2, 1.2), "#e8f4fb", o=(0, 0.1, 0), k=[
    P("door", "cyl", (0, 0.2, 0.55), (0.4, 0.4, 0.4), "#d6ecf7", r=(90, 0, 0))])])
add("hut", "Hut", "🛖", "houses", [P("body", "cyl", (0, 0, 0), (1.0, 0.7, 1.0), TAN, o=(0, 0.35, 0), k=[
    P("roof", "cone", (0, 0.7, 0), (1.3, 0.8, 1.3), "#c4a04a", o=(0, 0.3, 0)),
    P("door", "slab", (0, 0.25, 0.5), (0.26, 0.42, 0.04), BROWN)])])

# props
add("rock", "Rock", "🪨", "props", [P("body", "ball", (0, 0.15, 0), (0.6, 0.35, 0.5), GREY, k=[P("lump", "ball", (0.15, 0.08, 0.05), (0.3, 0.24, 0.3), GREY)])])
add("fence", "Fence", "🚧", "props", [P("body", "slab", (0, 0.3, 0), (1.0, 0.08, 0.06), LBROWN, k=[
    P("bar2", "slab", (0, -0.16, 0), (1.0, 0.08, 0.06), LBROWN),
    P("postL", "slab", (-0.45, -0.05, 0.02), (0.1, 0.6, 0.08), BROWN),
    P("postR", "slab", (0.45, -0.05, 0.02), (0.1, 0.6, 0.08), BROWN)])])
add("ball", "Ball", "⚽", "props", [P("body", "ball", (0, 0.15, 0), (0.3, 0.3, 0.3), RED, k=[P("stripe", "ring", (0, 0, 0), (0.31, 0.04, 0.31), WHITE)])])
add("chair", "Chair", "🪑", "props", [P("body", "slab", (0, 0.4, 0), (0.42, 0.07, 0.42), LBROWN, k=[
    P("back", "slab", (0, 0.25, -0.19), (0.42, 0.5, 0.06), LBROWN)] +
    [P("leg%d" % i, "slab", (x, -0.2, z), (0.06, 0.4, 0.06), BROWN) for i, (x, z) in
     enumerate(((-0.17, -0.17), (0.17, -0.17), (-0.17, 0.17), (0.17, 0.17)))])])
add("table", "Table", "🍽️", "props", [P("body", "slab", (0, 0.6, 0), (1.0, 0.08, 0.7), LBROWN, k=
    [P("leg%d" % i, "slab", (x, -0.3, z), (0.08, 0.6, 0.08), BROWN) for i, (x, z) in
     enumerate(((-0.42, -0.28), (0.42, -0.28), (-0.42, 0.28), (0.42, 0.28)))])])
add("lamp", "Street lamp", "💡", "props", [P("body", "cyl", (0, 0, 0), (0.08, 1.4, 0.08), DGREY, o=(0, 0.7, 0), k=[
    P("light", "ball", (0, 1.45, 0), (0.24, 0.24, 0.24), YELLOW)])])
add("chest", "Treasure", "🧰", "props", [P("body", "slab", (0, 0.15, 0), (0.5, 0.3, 0.34), BROWN, k=[
    P("lid", "cyl", (0, 0.15, -0.17), (0.34, 0.5, 0.34), LBROWN, o=(0, 0, 0.17), r=(0, 0, 90)),
    P("lock", "slab", (0, 0.06, 0.18), (0.08, 0.1, 0.03), YELLOW),
    P("gold", "ball", (0, 0.2, 0), (0.3, 0.1, 0.2), YELLOW)])])
add("star", "Star", "⭐", "props", [P("body", "ball", (0, 0.35, 0), (0.24, 0.24, 0.1), YELLOW, k=
    [P("arm%d" % i, "cone", (0, 0, 0), (0.14, 0.24, 0.08), YELLOW, o=(0, 0.16, 0), r=(0, 0, i * 72)) for i in range(5)])])
add("cloud", "Cloud", "☁️", "props", [P("body", "ball", (0, 1.6, 0), (0.7, 0.4, 0.4), WHITE, k=[
    P("puffL", "ball", (-0.32, -0.05, 0), (0.44, 0.32, 0.34), WHITE), P("puffR", "ball", (0.32, -0.05, 0), (0.44, 0.32, 0.34), WHITE),
    P("puffT", "ball", (0.05, 0.15, 0), (0.4, 0.34, 0.32), WHITE)])])
add("sign", "Sign", "🪧", "props", [P("body", "slab", (0, 0.4, 0), (0.08, 0.8, 0.08), BROWN, k=[
    P("board", "slab", (0, 0.32, 0.05), (0.6, 0.32, 0.05), LBROWN)])])
add("candycane", "Candy cane", "🍭", "props", [P("body", "sausage", (0, 0, 0), (0.12, 0.9, 0.12), RED, o=(0, 0.45, 0), k=[
    P("hook", "ring", (0.12, 0.9, 0), (0.3, 0.1, 0.3), WHITE, r=(90, 0, 0))])])
add("lollipop", "Lollipop", "🍭", "props", [P("body", "cyl", (0, 0, 0), (0.05, 0.8, 0.05), WHITE, o=(0, 0.4, 0), k=[
    P("candy", "cyl", (0, 0.9, 0), (0.42, 0.08, 0.42), PINK, r=(90, 0, 0), k=[P("swirl", "ring", (0, 0, 0), (0.3, 0.06, 0.3), WHITE)])])])
add("snowman", "Snowman", "⛄", "props", [P("body", "ball", (0, 0.3, 0), (0.6, 0.56, 0.6), WHITE, k=[
    P("middle", "ball", (0, 0.42, 0), (0.44, 0.42, 0.44), WHITE, k=[
        P("head", "ball", (0, 0.36, 0), (0.32, 0.32, 0.32), WHITE, k=eyes(0.05, 0.14, 0.06, 0.05) + [
            P("nose", "cone", (0, 0, 0.16), (0.06, 0.16, 0.06), ORANGE, r=(90, 0, 0)),
            P("hat", "cyl", (0, 0.2, 0), (0.24, 0.2, 0.24), BLACK)]),
        P("armL", "sausage", (-0.22, 0.08, 0), (0.04, 0.34, 0.04), BROWN, o=(-0.12, 0.06, 0), r=(0, 0, 60)),
        P("armR", "sausage", (0.22, 0.08, 0), (0.04, 0.34, 0.04), BROWN, o=(0.12, 0.06, 0), r=(0, 0, -60))])])])
add("shell", "Shell", "🐚", "props", [P("body", "cone", (0, 0.06, 0), (0.3, 0.12, 0.26), PINK, r=(90, 0, 0))])
add("umbrella", "Umbrella", "⛱️", "props", [P("body", "cyl", (0, 0, 0), (0.05, 1.2, 0.05), WHITE, o=(0, 0.6, 0), k=[
    P("top", "cone", (0, 1.2, 0), (1.4, 0.36, 1.4), RED, o=(0, 0.1, 0))])])
add("flag", "Flag", "🚩", "props", [P("body", "cyl", (0, 0, 0), (0.05, 1.0, 0.05), GREY, o=(0, 0.5, 0), k=[
    P("cloth", "slab", (0, 0.85, 0), (0.4, 0.26, 0.03), RED, o=(0.2, 0, 0))])])
add("bench", "Bench", "🪑", "props", [P("body", "slab", (0, 0.32, 0), (1.0, 0.07, 0.34), LBROWN, k=[
    P("back", "slab", (0, 0.24, -0.15), (1.0, 0.24, 0.05), LBROWN),
    P("legL", "slab", (-0.4, -0.16, 0), (0.08, 0.32, 0.3), DGREY), P("legR", "slab", (0.4, -0.16, 0), (0.08, 0.32, 0.3), DGREY)])])
add("crate", "Box", "📦", "props", [P("body", "slab", (0, 0.25, 0), (0.5, 0.5, 0.5), TAN, k=[
    P("band", "slab", (0, 0, 0), (0.52, 0.08, 0.52), LBROWN)])])
add("bridge", "Bridge", "🌉", "props", [P("body", "slab", (0, 0.25, 0), (0.8, 0.1, 1.6), LBROWN, k=[
    P("railL", "slab", (-0.38, 0.2, 0), (0.05, 0.3, 1.6), BROWN), P("railR", "slab", (0.38, 0.2, 0), (0.05, 0.3, 1.6), BROWN)])])
add("crystal", "Crystal", "💎", "props", [P("body", "cone", (0, 0, 0), (0.3, 0.7, 0.3), "#b48ef0", o=(0, 0.35, 0), k=[
    P("small", "cone", (0.15, 0, 0.05), (0.18, 0.4, 0.18), "#d9b8ff", o=(0, 0.2, 0), r=(0, 0, -20))])])
add("bubble", "Bubble", "🫧", "props", [P("body", "ball", (0, 0.8, 0), (0.25, 0.25, 0.25), "#cfefff")])
add("planet", "Planet", "🪐", "props", [P("body", "ball", (0, 2.2, 0), (0.8, 0.8, 0.8), ORANGE, k=[
    P("ring", "ring", (0, 0, 0), (1.4, 0.06, 1.4), CREAM, r=(20, 0, 0))])])
add("pumpkin", "Pumpkin", "🎃", "props", [P("body", "ball", (0, 0.18, 0), (0.5, 0.36, 0.48), ORANGE, k=
    eyes(0.04, 0.22, 0.09, 0.07) + [P("stem", "cyl", (0, 0.2, 0), (0.06, 0.1, 0.06), DGREEN)])])
add("tent", "Tent", "⛺", "houses", [P("body", "cone", (0, 0, 0), (1.2, 0.9, 1.2), ORANGE, o=(0, 0.45, 0), k=[
    P("door", "cone", (0, 0, 0.5), (0.4, 0.5, 0.1), "#9a4b13", o=(0, 0.25, 0))])])
add("campfire", "Campfire", "🔥", "props", [P("body", "ring", (0, 0.05, 0), (0.6, 0.1, 0.6), GREY, k=[
    P("logs", "sausage", (0, 0.03, 0), (0.08, 0.5, 0.08), BROWN, r=(90, 40, 0)),
    P("fire", "cone", (0, 0.05, 0), (0.3, 0.45, 0.3), ORANGE, o=(0, 0.2, 0), k=[P("fire2", "cone", (0, 0.05, 0), (0.16, 0.3, 0.16), YELLOW, o=(0, 0.12, 0))])])])
add("well", "Well", "🪣", "props", [P("body", "cyl", (0, 0, 0), (0.7, 0.5, 0.7), GREY, o=(0, 0.25, 0), k=[
    P("roof", "cone", (0, 1.0, 0), (0.9, 0.3, 0.9), RED, o=(0, 0.1, 0)),
    P("postL", "slab", (-0.32, 0.5, 0), (0.06, 0.6, 0.06), BROWN, o=(0, 0.25, 0)),
    P("postR", "slab", (0.32, 0.5, 0), (0.06, 0.6, 0.06), BROWN, o=(0, 0.25, 0))])])
add("haybale", "Hay", "🌾", "props", [P("body", "cyl", (0, 0.25, 0), (0.6, 0.6, 0.6), YELLOW, r=(0, 0, 90))])
add("sandcastle", "Sandcastle", "🏖️", "props", [P("body", "cyl", (0, 0, 0), (0.6, 0.3, 0.6), TAN, o=(0, 0.15, 0), k=[
    P("tower", "cyl", (0, 0.3, 0), (0.3, 0.3, 0.3), TAN, o=(0, 0.15, 0), k=[P("flag", "slab", (0, 0.4, 0), (0.12, 0.08, 0.02), RED)])])])
add("gift", "Present", "🎁", "props", [P("body", "slab", (0, 0.2, 0), (0.4, 0.4, 0.4), RED, k=[
    P("ribbon", "slab", (0, 0, 0), (0.42, 0.42, 0.08), YELLOW), P("bow", "ring", (0, 0.22, 0), (0.16, 0.05, 0.16), YELLOW, r=(90, 0, 0))])])


def count(lst):
    return sum(1 + count(q.get("k", [])) for q in lst)


def check(models):
    ids = set()
    for m in models:
        assert m["id"] not in ids, m["id"]
        ids.add(m["id"])
        names = []
        def go(lst):
            for q in lst:
                names.append(q["n"]); go(q.get("k", []))
        go(m["parts"])
        dup = {n for n in names if names.count(n) > 1}
        assert not dup, (m["id"], dup)


if __name__ == "__main__":
    check(M)
    data = {"version": 1, "triBudget": 6000, "models": M}
    with open(OUT, "w") as f:
        json.dump(data, f, separators=(",", ":"))
    cats = {}
    for m in M:
        cats[m["cat"]] = cats.get(m["cat"], 0) + 1
    print("wrote %d models %s -> %s" % (len(M), cats, OUT))
