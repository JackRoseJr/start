#!/usr/bin/env python3
"""Prints the box spines for the library.

Each game's spine is set in that game's own lettering. This cuts every font down to the
letters its title needs and packs them into library/spines.css, one small file.

Run it from the top of the repository after adding a game or renaming one:
    pip install fonttools brotli
    python3 library/make-spines.py

A game's entry in games.json says what its spine looks like:
    "spine": { "bg": "#12345a", "ink": "#ffffff", "font": "games/my-game/fonts/title.woff2", "size": 1 }
All of it is optional. A game without a spine gets a plain one.
"""
import base64, io, json, os
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

games = json.load(open('games.json', encoding='utf8'))['games']
out = ['/* Made by library/make-spines.py. Each font holds only the letters of one title; licenses are in the folder each came from. */']
for g in games:
    s = g.get('spine') or {}
    if not s.get('font'):
        continue
    f = TTFont(s['font'])
    if 'fvar' in f:
        want = s.get('axes', {'wght': 800})
        f = instancer.instantiateVariableFont(f, {a.axisTag: min(a.maxValue, max(a.minValue, want.get(a.axisTag, a.defaultValue))) for a in f['fvar'].axes})
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga']; o.name_IDs = [0, 13, 14]; o.hinting = False; o.notdef_outline = True
    sub = subset.Subsetter(o); sub.populate(text=g['title'] + ' '); sub.subset(f)
    b = io.BytesIO(); f.flavor = 'woff2'; f.save(b)
    out.append("@font-face{font-family:'spine-%s';font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % (g['id'], base64.b64encode(b.getvalue()).decode()))
open('library/spines.css', 'w', encoding='utf8').write('\n'.join(out) + '\n')
print(len(out) - 1, 'spines,', os.path.getsize('library/spines.css') // 1024, 'KB')
