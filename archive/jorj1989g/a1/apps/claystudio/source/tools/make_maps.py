"""Writes the 50 default map recipes to maps/<id>.json and maps/index.json.

Run with plain Python 3:  python3 tools/make_maps.py
Prop placement is seeded, so the output is the same every run.
The ground height formula lives in tools/terrain.py and is mirrored in js/terrain.js.
"""
import json, os, math, random, sys
sys.path.insert(0, os.path.dirname(__file__))
from terrain import height

HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, "..", "maps")

# id, name, emoji, ground kind, ground colours, sky top/bottom, time, weather, water, props {model: count}
MAPS = [
 ("farm", "Farm", "🚜", "hills", ("#7cc455", "#5aa33c"), ("#6fb8ff", "#d8f0ff"), "day", "none", None,
  {"barn": 1, "cow": 2, "pig": 2, "chicken": 3, "fence": 4, "haybale": 3, "roundtree": 3, "well": 1}),
 ("moon", "Moon", "🌕", "craters", ("#bdbdbd", "#9a9a9a"), ("#05061a", "#1c1f45"), "night", "stars", None,
  {"rock": 8, "flag": 1, "rocket": 1, "planet": 1, "crystal": 3}),
 ("kitchen", "Kitchen table", "🍽️", "table", ("#c89060", "#b07a4c"), ("#f8e7c8", "#fff6e6"), "day", "none", None,
  {"apple": 2, "banana": 2, "cake": 1, "cupcake": 3, "donut": 3, "pizza": 1, "carrot": 2, "icecream": 1}),
 ("pirate", "Pirate beach", "🏴‍☠️", "island", ("#f0d79b", "#e2c27a"), ("#57b6ff", "#cdeeff"), "day", "none", ("#3aa0d8", -0.05),
  {"palm": 5, "chest": 2, "boat": 1, "shell": 5, "rock": 3, "umbrella": 1, "sandcastle": 1}),
 ("candy", "Candy land", "🍭", "hills", ("#ffb6d9", "#ff9ccb"), ("#ffd1f0", "#fff0fa"), "day", "sparkles", None,
  {"candycane": 5, "lollipop": 5, "cupcake": 4, "donut": 3, "icecream": 3, "gift": 2}),
 ("dino", "Dinosaur valley", "🦖", "valley", ("#6faa3f", "#4e8a2c"), ("#ffd18a", "#fff1d0"), "morning", "none", None,
  {"trex": 1, "longneck": 1, "palm": 6, "rock": 5, "bush": 5, "mushroom": 2}),
 ("castle", "Castle", "🏰", "hills", ("#76b84f", "#5a9a3a"), ("#7fbfff", "#e6f5ff"), "day", "none", None,
  {"castle": 2, "knight": 1, "flag": 2, "fence": 3, "roundtree": 4, "rock": 2}),
 ("city", "City street", "🏙️", "city", ("#7d7d85", "#6a6a72"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"house": 4, "car": 2, "bus": 1, "lamp": 4, "sign": 2, "bench": 2, "roundtree": 2}),
 ("reef", "Underwater reef", "🐠", "seabed", ("#e8d29a", "#d6bc7e"), ("#1c6fb0", "#3fb3d8"), "day", "bubbles", None,
  {"coral": 8, "seaweed": 8, "fish": 4, "shell": 4, "rock": 3, "chest": 1}),
 ("snowy", "Snowy mountain", "🏔️", "mountain", ("#f4f8fb", "#dfe9f2"), ("#a9cdf0", "#f0f6fc"), "day", "snow", None,
  {"pinetree": 8, "snowman": 2, "igloo": 1, "penguin": 2, "rock": 2}),
 ("forest", "Forest", "🌲", "hills", ("#4f8f3a", "#3c7a2c"), ("#86c5ff", "#e2f3ff"), "day", "leaves", None,
  {"pinetree": 8, "roundtree": 5, "mushroom": 4, "bear": 1, "bunny": 2, "rock": 3}),
 ("desert", "Desert", "🏜️", "dunes", ("#eac27a", "#d9a95c"), ("#ffbf6b", "#fff0c8"), "day", "none", None,
  {"cactus": 8, "rock": 5, "snake": 1, "tent": 1}),
 ("space", "Outer space", "🚀", "craters", ("#6b4fa0", "#4e3780"), ("#02030f", "#120a35"), "night", "stars", None,
  {"planet": 2, "rocket": 1, "alien": 1, "crystal": 5, "star": 4, "rock": 4}),
 ("jungle", "Jungle", "🌴", "hills", ("#3f8f3a", "#2f752b"), ("#8fd49a", "#e8fff0"), "day", "rain", None,
  {"palm": 7, "bush": 6, "frog": 2, "snake": 1, "flower": 4, "mushroom": 2}),
 ("pond", "Duck pond", "🦆", "island", ("#7cc455", "#64ad42"), ("#7ec8ff", "#e5f6ff"), "day", "none", ("#5fb4e0", -0.05),
  {"duck": 3, "frog": 2, "flower": 6, "roundtree": 3, "rock": 3, "bench": 1}),
 ("park", "Park", "🌳", "flat", ("#86cc5c", "#6db649"), ("#7ec8ff", "#e5f6ff"), "day", "none", None,
  {"roundtree": 6, "bench": 3, "flower": 6, "dog": 1, "ball": 2, "lamp": 2}),
 ("spooky", "Spooky night", "🎃", "hills", ("#4b4a3a", "#3a392c"), ("#1b1035", "#4a2b5e"), "night", "none", None,
  {"ghost": 2, "pumpkin": 5, "roundtree": 4, "fence": 3, "rock": 3, "mushroom": 2}),
 ("arctic", "North Pole", "🐧", "flat", ("#f4f8fb", "#e4edf5"), ("#b9dcff", "#f4f9ff"), "day", "snow", ("#6fb6dd", -0.1),
  {"penguin": 4, "igloo": 2, "snowman": 2, "rock": 2, "gift": 3}),
 ("volcano", "Volcano island", "🌋", "mountain", ("#5a4036", "#3f2c25"), ("#ff8a5c", "#ffd3a8"), "sunset", "none", None,
  {"rock": 8, "palm": 3, "trex": 1, "campfire": 2, "crystal": 2}),
 ("camp", "Campsite", "⛺", "hills", ("#6ba84a", "#56913a"), ("#ff9e6e", "#ffe0b8"), "sunset", "none", None,
  {"tent": 2, "campfire": 1, "pinetree": 7, "rock": 3, "bear": 1, "mushroom": 2}),
 ("meadow", "Flower meadow", "🌼", "hills", ("#9bd46a", "#84c255"), ("#8fd0ff", "#eefaff"), "morning", "leaves", None,
  {"flower": 14, "bunny": 2, "bush": 3, "roundtree": 2}),
 ("market", "Market square", "🧺", "city", ("#c9b49a", "#b59f84"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"crate": 6, "apple": 3, "carrot": 3, "umbrella": 2, "house": 3, "well": 1}),
 ("racetrack", "Race track", "🏁", "flat", ("#5c5c64", "#4d4d55"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"car": 3, "truck": 1, "flag": 4, "sign": 2, "fence": 4}),
 ("airport", "Airport", "🛫", "city", ("#8a8a92", "#77777f"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"plane": 2, "truck": 1, "bus": 1, "lamp": 3, "crate": 4, "flag": 2}),
 ("trainyard", "Train town", "🚂", "flat", ("#9a8f7a", "#857a66"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"train": 2, "house": 3, "lamp": 3, "crate": 3, "roundtree": 3, "sign": 1}),
 ("bakery", "Bake shop", "🧁", "table", ("#f2d2b0", "#e6bf98"), ("#fff0e0", "#fffaf2"), "day", "sparkles", None,
  {"cake": 2, "cupcake": 5, "donut": 4, "chef": 1, "icecream": 2}),
 ("pizzeria", "Pizza party", "🍕", "table", ("#c89060", "#b07a4c"), ("#ffe8c8", "#fff8ee"), "day", "none", None,
  {"pizza": 3, "chef": 1, "apple": 2, "gift": 2, "cupcake": 2, "chair": 2}),
 ("sunset_beach", "Sunset beach", "🌅", "island", ("#f2cf95", "#e3b878"), ("#ff7a59", "#ffd29a"), "sunset", "none", ("#3a7fc0", -0.05),
  {"palm": 4, "umbrella": 2, "shell": 6, "sandcastle": 2, "boat": 1, "ball": 1}),
 ("cave", "Crystal cave", "💎", "craters", ("#4a3d5c", "#382d47"), ("#140d24", "#2e2246"), "night", "sparkles", None,
  {"crystal": 10, "rock": 6, "mushroom": 3, "chest": 1}),
 ("swamp", "Swamp", "🐸", "valley", ("#5f7a3a", "#4b632c"), ("#9fb58a", "#d9e6c8"), "morning", "rain", ("#4f6f4a", -0.02),
  {"frog": 3, "mushroom": 4, "bush": 5, "seaweed": 4, "rock": 3, "snake": 1}),
 ("savanna", "Savanna", "🦁", "flat", ("#d9c06a", "#c4a94f"), ("#ffc27a", "#fff1d2"), "day", "none", None,
  {"lion": 1, "elephant": 1, "roundtree": 3, "rock": 4, "bush": 4}),
 ("ocean", "Open sea", "🌊", "seabed", ("#2f8fc4", "#2479ad"), ("#7ec8ff", "#dff3ff"), "day", "none", ("#2e8fd0", 0.25),
  {"boat": 2, "fish": 4, "cloud": 3, "rock": 2}),
 ("sky", "Cloud kingdom", "☁️", "hills", ("#ffffff", "#eaf2fa"), ("#8cc8ff", "#e9f6ff"), "day", "sparkles", None,
  {"cloud": 8, "castle": 1, "star": 4, "plane": 1}),
 ("toyroom", "Toy room", "🧸", "table", ("#86b7e8", "#73a3d6"), ("#ffe9b8", "#fff7e0"), "day", "none", None,
  {"ball": 3, "crate": 4, "train": 1, "car": 2, "star": 2, "gift": 3}),
 ("school", "School yard", "🏫", "flat", ("#86cc5c", "#6db649"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"house": 2, "bus": 1, "ball": 3, "bench": 2, "flag": 1, "roundtree": 3, "boy": 1, "girl": 1}),
 ("garden", "Veggie garden", "🥕", "flat", ("#7a5a3a", "#6a4c30"), ("#9fd0ff", "#eaf5ff"), "morning", "none", None,
  {"carrot": 8, "pumpkin": 4, "fence": 4, "flower": 4, "bunny": 1}),
 ("halloween", "Haunted house", "👻", "hills", ("#3e3d33", "#2f2e26"), ("#0f0a20", "#3b2050"), "night", "leaves", None,
  {"house": 1, "ghost": 3, "pumpkin": 4, "fence": 4, "roundtree": 3}),
 ("winter_town", "Winter town", "❄️", "flat", ("#f1f6fa", "#e1eaf2"), ("#b5c9e6", "#eef4fb"), "sunset", "snow", None,
  {"house": 3, "pinetree": 5, "snowman": 2, "lamp": 3, "gift": 3}),
 ("mars", "Red planet", "🔴", "craters", ("#c4643a", "#a84f2c"), ("#e8a070", "#f8d8b8"), "day", "none", None,
  {"rock": 8, "rocket": 1, "astronaut": 1, "alien": 1, "crystal": 2}),
 ("ice_cave", "Ice cave", "🧊", "craters", ("#cfe8f6", "#b6d8ec"), ("#5a8fc0", "#b8dcf5"), "day", "sparkles", None,
  {"crystal": 8, "igloo": 1, "penguin": 2, "snowman": 1, "rock": 3}),
 ("monster_land", "Monster land", "👾", "hills", ("#8a5bc4", "#7246a8"), ("#ff9ad6", "#ffe0f2"), "sunset", "sparkles", None,
  {"blob": 2, "cyclops": 1, "mushroom": 5, "crystal": 4, "rock": 3}),
 ("dragon_lair", "Dragon lair", "🐉", "mountain", ("#6a5a4a", "#544638"), ("#ff8650", "#ffcf9a"), "sunset", "none", None,
  {"dragon": 1, "chest": 3, "rock": 6, "castle": 1, "campfire": 1}),
 ("rainforest", "Rain forest", "🌧️", "valley", ("#3c8a3a", "#2c6e2a"), ("#8fb8a8", "#d6ebe2"), "day", "rain", ("#4f9fbf", -0.1),
  {"palm": 6, "bush": 6, "frog": 2, "flower": 4, "seaweed": 3}),
 ("autumn", "Autumn woods", "🍂", "hills", ("#c98a3a", "#b0742c"), ("#ffc78a", "#fff0d8"), "day", "leaves", None,
  {"roundtree": 7, "pumpkin": 3, "mushroom": 3, "bear": 1, "haybale": 2}),
 ("stadium", "Ball field", "⚽", "flat", ("#5fbf4a", "#4fa83c"), ("#9fd0ff", "#eaf5ff"), "day", "none", None,
  {"ball": 3, "flag": 4, "bench": 3, "lamp": 4, "boy": 1, "girl": 1}),
 ("fair", "Funfair", "🎡", "flat", ("#e0c69a", "#cfb284"), ("#ff9e7a", "#ffe6c8"), "sunset", "sparkles", None,
  {"umbrella": 3, "icecream": 2, "lollipop": 3, "gift": 3, "flag": 4, "lamp": 3}),
 ("night_city", "Night city", "🌃", "city", ("#4a4a58", "#3a3a48"), ("#0c1030", "#2a2f5c"), "night", "none", None,
  {"house": 5, "lamp": 6, "car": 2, "bus": 1, "bench": 1}),
 ("moon_base", "Moon base", "🛰️", "craters", ("#c8c8cc", "#a8a8ae"), ("#000008", "#151838"), "night", "stars", None,
  {"rocket": 2, "astronaut": 2, "crate": 4, "flag": 1, "lamp": 2, "rock": 3}),
 ("lake", "Mountain lake", "🏞️", "mountain", ("#6aa84a", "#56913a"), ("#7ec8ff", "#e5f6ff"), "morning", "none", ("#4aa0d0", -0.05),
  {"pinetree": 8, "boat": 1, "duck": 2, "rock": 4, "tent": 1}),
 ("empty", "Blank stage", "⬜", "flat", ("#e8e2d6", "#ddd6c8"), ("#f6f1e8", "#fffdf8"), "day", "none", None, {}),
]


def place(spec_props, seed, kind, water):
    rnd = random.Random(seed)
    out = []
    taken = []
    for m, cnt in spec_props.items():
        for _ in range(cnt):
            for _try in range(60):
                a = rnd.uniform(0, math.tau)
                r = rnd.uniform(3.2, 10.5)
                if m in ("cloud", "planet", "star", "bubble") and rnd.random() < 0.5:
                    r = rnd.uniform(4, 9)
                x, z = r * math.cos(a), r * math.sin(a) - 1.5
                if z > 4.5 and abs(x) < 5:  # keep the area in front of the camera clear
                    continue
                if any((x - tx) ** 2 + (z - tz) ** 2 < 1.4 ** 2 for tx, tz in taken):
                    continue
                h = height(kind, x, z, seed)
                if water and h < water[1] - 0.05 and m not in ("boat", "fish", "seaweed", "coral", "shell", "duck"):
                    continue
                taken.append((x, z))
                out.append({"m": m, "x": round(x, 2), "z": round(z, 2),
                            "s": round(rnd.uniform(0.85, 1.25), 2), "ry": round(rnd.uniform(-180, 180))})
                break
    return out


if __name__ == "__main__":
    assert len(MAPS) == 50, len(MAPS)
    os.makedirs(OUT, exist_ok=True)
    index = []
    known = {m["id"] for m in json.load(open(os.path.join(HERE, "..", "models", "recipes.json")))["models"]}
    for i, (mid, name, emoji, kind, gcol, sky, time, weather, water, props) in enumerate(MAPS):
        for m in props:
            assert m in known, (mid, m)
        seed = 1.3 + i * 0.77
        rec = {"id": mid, "name": name, "emoji": emoji,
               "ground": {"kind": kind, "seed": round(seed, 3), "color": gcol[0], "color2": gcol[1]},
               "sky": {"top": sky[0], "bottom": sky[1]}, "time": time, "light": "#fff4e6",
               "weather": weather,
               "water": {"color": water[0], "y": water[1]} if water else None,
               "props": place(props, seed, kind, water)}
        with open(os.path.join(OUT, mid + ".json"), "w") as f:
            json.dump(rec, f, indent=1)
        index.append({"id": mid, "name": name, "emoji": emoji, "sky": sky[0], "ground": gcol[0], "time": time, "weather": weather})
    with open(os.path.join(OUT, "index.json"), "w") as f:
        json.dump({"maps": index}, f, indent=1)
    print("wrote", len(index), "maps")
