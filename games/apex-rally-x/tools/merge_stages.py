#!/usr/bin/env python3
"""Merge every stage from Rally!!, Splitline Rally, Wild & Wonderful!, TurfWarRally, OffCourseRally and
Street Illegal Rally into Apex Rally X's pack format (the format Apex Rally already used for its real roads).

World axes everywhere: x runs west, z runs north, metres. A road record is
  { name, near, km, surface, step:4, d:[decimetre steps from 0,0], src,
    lonlat:[lon,lat] of the start, rot (radians, only Wild & Wonderful),
    yd:[decimetre steps of height along the road], dem:{x0,z0,cell,w,h,lo,hi,b} (baked hills),
    w (road width, m), tod (time of day and weather) }
Produced by Jack Orville Rose Jr
"""
import json, gzip, math, os, re, base64, sys, glob, unicodedata
from collections import defaultdict, Counter

G = '/home/claude/start/games/'
OUT = G + 'apex-rally-x/data/'
SRC_APEX = G + 'apex-rally/data/'   # pristine copies, so the script can be run again
STEP = 4.0

def norm(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'\b(county|municipio|parish|census area|borough)\b', '', s)
    return re.sub(r'[^a-z0-9]+', '', s)
def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-') or 'x'

# ---------- geometry ----------
def catmull(P, per=4):
    """Smooth a coarse line: Catmull-Rom through the points."""
    if len(P) < 3: return P[:]
    out = []
    n = len(P)
    for i in range(n - 1):
        p0 = P[max(0, i - 1)]; p1 = P[i]; p2 = P[i + 1]; p3 = P[min(n - 1, i + 2)]
        for k in range(per):
            t = k / per; t2 = t * t; t3 = t2 * t
            out.append(tuple(0.5 * ((2 * p1[a]) + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3) for a in range(len(p1))))
    out.append(P[-1])
    return out
def resample(P, step=STEP):
    """Points every `step` metres along the line. Any extra columns (height) are carried along."""
    out = [P[0]]; acc = 0.0
    for k in range(len(P) - 1):
        a = list(P[k]); b = P[k + 1]
        d = math.hypot(b[0] - a[0], b[1] - a[1])
        while acc + d >= step and d > 1e-9:
            t = (step - acc) / d
            a = [a[i] + (b[i] - a[i]) * t for i in range(len(a))]
            out.append(tuple(a)); d = math.hypot(b[0] - a[0], b[1] - a[1]); acc = 0.0
        acc += d
    return out
def encode(P):
    """Decimetre steps from 0,0 (rounding error does not build up)."""
    x0, z0 = P[0][0], P[0][1]; d = [0, 0]; px = pz = 0
    for p in P[1:]:
        x = round((p[0] - x0) * 10); z = round((p[1] - z0) * 10)
        d += [x - px, z - pz]; px, pz = x, z
    return d
def enc_y(Y):
    lo = min(Y); out = []; p = 0
    for i, y in enumerate(Y):
        v = round((y - lo) * 10); out.append(v - p if i else v); p = v
    return out
def smooth(Y, w):
    n = len(Y); out = []
    for i in range(n):
        a = max(0, i - w); b = min(n, i + w + 1); out.append(sum(Y[a:b]) / (b - a))
    return out
def length(P): return sum(math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) for i in range(len(P) - 1))
def twist(P):
    t = 0; ph = None
    for i in range(0, len(P) - 5, 5):
        h = math.atan2(P[i + 5][0] - P[i][0], P[i + 5][1] - P[i][1])
        if ph is not None:
            dh = (h - ph + math.pi) % (2 * math.pi) - math.pi; t += abs(dh)
        ph = h
    km = max(0.5, length(P) / 1000)
    return round(t / km, 1)
def b64(u8): return base64.b64encode(bytes(u8)).decode()

def record(name, near, P, surface, src, **kw):
    """P: [(x, z[, y])] already every 4 m, in world axes, any origin."""
    r = {'name': name, 'near': near or '', 'km': round(length(P) / 1000, 2), 'surface': surface, 'twist': twist(P), 'step': 4, 'd': encode(P), 'src': src}
    if len(P[0]) > 2:
        Y = smooth([p[2] for p in P], 3); r['yd'] = enc_y(Y); r['ylo'] = round(min(Y), 1)
    for k, v in kw.items():
        if v is not None: r[k] = v
    return r

# ---------- what stands and runs beside a real road ----------
# det: b buildings [x, z, length, width, yaw in degrees of the long side, kind] ; c water lines [half width dm, x, z, dx, dz...] ;
# s side roads [half width dm, paved, x, z, dx, dz...] ; r railways [disused, x, z, ...] ; p power lines [x, z, ...] ; w a grid of open water ;
# t place names [[name, metres along]]. Everything in decimetres from the start of the road.
# kinds: 0 house 1 chapel 2 commercial 3 shed or trailer 4 big shed 5 outbuilding 6 shop
def near_fn(P, r=330.0, cell=60.0):
    S = set()
    n = int(r // cell) + 1
    for p in P[::8]:
        a, b = int(p[0] // cell), int(p[1] // cell)
        for i in range(-n, n + 1):
            for j in range(-n, n + 1): S.add((a + i, b + j))
    return lambda x, z: (int(x // cell), int(z // cell)) in S
def clip_line(L, near):
    runs = []; cur = []
    for i, q in enumerate(L):
        if near(*q): cur.append(q)
        else:
            if len(cur) > 1: runs.append(cur)
            cur = []
    if len(cur) > 1: runs.append(cur)
    return runs
def dm_line(L):
    out = []; px = pz = 0
    for i, (x, z) in enumerate(L):
        X, Z = round(x * 10), round(z * 10); out += [X - px, Z - pz] if i else [X, Z]; px, pz = X, Z
    return out
def rally_det(r, x0, z0, P):
    near = near_fn(P); tr = lambda c: [(-c[i] / 10 - x0, c[i + 1] / 10 - z0) for i in range(0, len(c) - 1, 2)]
    d = {'b': [], 'c': [], 's': []}
    for b in r.get('bld') or []:
        x, z = -b[0] / 10 - x0, b[1] / 10 - z0
        if near(x, z): d['b'].append([round(x * 10), round(z * 10), b[2], b[3], round(b[4] - 90) % 360, {0: 0, 1: 4, 2: 1, 3: 3, 4: 6}.get(b[5], 0)])
    for wide, c in r.get('creeks') or []:
        for L in clip_line(tr(c), near): d['c'].append([17] + dm_line(L))
    for wide, c in r.get('rivers') or []:
        for L in clip_line(tr(c), near): d['c'].append([round((wide or 12) * 5)] + dm_line(L))
    for paved, c in r.get('side') or []:
        for L in clip_line(tr(c), near): d['s'].append([20, 1 if paved else 0] + dm_line(L))
    return {k: v for k, v in d.items() if v} or None
def wild_det(j, x0, z0, P):
    near = near_fn(P); d = {'b': [], 'c': [], 's': [], 'r': [], 'p': []}
    def tr(l, f):
        x = z = 0; o = []
        for i in range(f, len(l) - 1, 2): x += l[i]; z += l[i + 1]; o.append((x / 10 - x0, z / 10 - z0))
        return o
    for b in j['bld']:
        x, z = b[0] / 10 - x0, b[1] / 10 - z0
        if near(x, z): d['b'].append([round(x * 10), round(z * 10), b[2], b[3], round(b[4]) % 360, b[5]])
    for l in j['cr']:
        for L in clip_line(tr(l, 1), near): d['c'].append([26 if l[0] else 15] + dm_line(L))
    for l in j['side']:
        for L in clip_line(tr(l, 2), near): d['s'].append([l[1], 1 if l[0] == 0 else 0] + dm_line(L))
    for l in j['rail']:
        for L in clip_line(tr(l, 1), near): d['r'].append([1 if l[0] else 0] + dm_line(L))
    for l in j['pow']:
        for L in clip_line(tr(l, 0), near): d['p'].append(dm_line(L))
    C = j['cov']; g = []; 
    for i in range(0, len(C['r']), 2): g += [C['r'][i]] * C['r'][i + 1]
    if 2 in g:
        # rows of open water as [row, first column, how many]
        w = C['w']; rows = []
        for y in range(C['h']):
            x = 0
            while x < w:
                if g[y * w + x] == 2:
                    a = x
                    while x < w and g[y * w + x] == 2: x += 1
                    rows += [y, a, x - a]
                else: x += 1
        d['w'] = {'x': round(C['x'] - x0, 1), 'z': round(C['z'] - z0, 1), 's': C['s'], 'w': w, 'h': C['h'], 'r': rows}
    i = 0; k = []
    for q in range(0, len(j['br']), 2):
        if j['br'][q]: k.append([i * 2, (i + j['br'][q + 1]) * 2])
        i += j['br'][q + 1]
    if k: d['k'] = k  # where the map says the road is on a bridge, in metres along it
    if j.get('town'): d['t'] = [[t[0], round(t[2] * 2)] for t in j['town']]
    return {k: v for k, v in d.items() if v} or None

# ---------- packs on disk ----------
class Pack:
    def __init__(self, d, fresh=False):
        self.dir = d; self.idx = []; self.files = {}
        src = SRC_APEX + d + '/index.json'
        if not fresh and os.path.exists(src):
            self.idx = json.load(open(src))
            keep = []
            for c in self.idx:
                f = SRC_APEX + d + '/' + c['file']
                if not os.path.exists(f): STATS['apex groups whose file was missing (dropped)'] += 1; continue
                self.files[c['file']] = json.load(open(f)); keep.append(c)
                for e in c['stages']: e.setdefault('src', 'apex')
            self.idx = keep
    def county(self, name, gen=None):
        k = norm(name)
        for c in self.idx:
            if norm(c['county']) == k: return c
        c = {'county': name, 'file': slug(name) + '.json', 'stages': []}
        n = 2
        while c['file'] in self.files: c['file'] = slug(name) + '-' + str(n) + '.json'; n += 1
        if gen: c['gen'] = True
        self.idx.append(c); self.files[c['file']] = []
        return c
    def add(self, county, rec):
        c = self.county(county)
        self.files[c['file']].append(rec)
        e = {'name': rec['name'], 'near': rec['near'], 'km': rec['km'], 'surface': rec['surface'], 'src': rec['src']}
        if rec.get('pic'): e['pic'] = rec['pic']
        c['stages'].append(e)
    def save(self):
        os.makedirs(OUT + self.dir, exist_ok=True)
        for c in self.idx:
            if c.get('gen'): continue
            json.dump(self.files[c['file']], open(OUT + self.dir + '/' + c['file'], 'w'), separators=(',', ':'), ensure_ascii=False)
        json.dump(self.idx, open(OUT + self.dir + '/index.json', 'w'), separators=(',', ':'), ensure_ascii=False)
        return sum(len(c['stages']) for c in self.idx)
PACKS = {}
def pack(d, fresh=False):
    if d not in PACKS: PACKS[d] = Pack(d, fresh)
    return PACKS[d]

STATS = Counter()

# ---------- Rally!! ----------
SKY = {'autumn': 'autumn_afternoon', 'summer': 'summer_heat', 'night': 'summer_night', 'fog': 'autumn_mist', 'storm': 'summer_storm', 'winter': 'winter_snow', 'day': 'noon', 'dusk': 'autumn_golden', 'dawn': 'spring_dawn', 'snow': 'winter_snow', 'spring': 'spring_evening'}
def rally_rec(r, near=None):
    e = n = 0; EN = []
    for i in range(0, len(r['p']), 2):
        e += r['p'][i]; n += r['p'][i + 1]; EN.append((e / 10, n / 10))
    ys = r.get('y') or []
    ybase = r['g'][5] if r.get('g') else 0.0   # heights are decimetres above the lowest point of the road's grid
    P = [(-EN[i][0], EN[i][1], ybase + float(ys[min(i, len(ys) - 1)]) / 10) for i in range(len(EN))]
    if not ys: P = [p[:2] for p in P]
    P = resample(catmull(P, 2))
    x0, z0 = P[0][0], P[0][1]
    lat, lon = r.get('lat'), r.get('lon'); ll = None
    if lat is not None:
        kx = 111320 * math.cos(math.radians(lat)); ky = 110574
        ll = [round(lon + EN[0][0] / kx, 6), round(lat + EN[0][1] / ky, 6)]
    dem = None
    if r.get('g') and r.get('z'):
        gx0, gy0, cell, w, h, lo, hi = r['g']; raw = base64.b64decode(r['z'])
        if len(raw) == w * h:
            # columns run east; the world's x runs west, so the columns are turned round
            out = bytearray(w * h)
            for j in range(h):
                row = raw[j * w:(j + 1) * w]; out[j * w:(j + 1) * w] = row[::-1]
            dem = {'x0': round(-(gx0 + (w - 1) * cell) - x0, 1), 'z0': round(gy0 - z0, 1), 'cell': cell, 'w': w, 'h': h, 'lo': lo, 'hi': hi, 'b': b64(out)}
    surf = {'p': 'tarmac', 'u': 'gravel', 'i': 'snow'}.get(r.get('surf'), 'gravel')
    if r.get('sky') == 'winter' and surf != 'tarmac': surf = 'snow'
    return record(r.get('road') or r['id'], near or r.get('near') or r.get('county'), P, surf, 'rally', lonlat=ll, dem=dem, tod=SKY.get(r.get('sky')), det=rally_det(r, x0, z0, P))

def do_rally():
    R = G + 'rally/'
    for r in json.load(open(R + 'wv.json')) + json.load(open(R + 'more.json')):
        pack('wv').add(r['county'], rally_rec(r)); STATS['rally wv'] += 1
    pl = json.load(open(R + 'places.json'))
    for r in pl['courses']:
        pack(r['pack']).add(re.sub(r' County$', '', r['county']), rally_rec(r)); STATS['rally ' + r['pack']] += 1
    for p in json.load(open(R + 'places/index.json')):
        d = json.load(open(R + p['file']))
        for r in d['courses']:
            pack(p['id']).add(re.sub(r' (County|Municipio)$', '', r['county']), rally_rec(r)); STATS['rally ' + p['id']] += 1

# ---------- Splitline Rally ----------
def do_split():
    s = open(G + 'splitline-rally/courses.js').read()
    C = json.JSONDecoder().raw_decode(s[s.index('window.WV_COURSES = ') + 20:])[0]
    wv = pack('wv')
    # where each county is, from the roads Apex already has there
    cen = {}
    for c in wv.idx:
        L = [r['lonlat'] for r in wv.files[c['file']] if r.get('lonlat')]
        if L: cen[c['county']] = (sum(l[0] for l in L) / len(L), sum(l[1] for l in L) / len(L))
    have = defaultdict(list)
    for c in wv.idx:
        for r in wv.files[c['file']]:
            if r.get('lonlat'): have[r['name']].append(r['lonlat'])
    inter = []
    for c in C:
        x = z = 0; P = []
        for i in range(0, len(c['d']), 2):
            x += c['d'][i]; z += c['d'][i + 1]; P.append((x / 10, z / 10))
        P = resample(catmull(P, 3))
        ll = [round(c['lon'], 6), round(c['lat'], 6)]
        if c.get('interstate'):
            inter.append((c, P, ll)); continue
        if any(abs(l[0] - ll[0]) < 0.0007 and abs(l[1] - ll[1]) < 0.0006 for l in have.get(c['name'], [])):
            STATS['split same road skipped'] += 1; continue
        county = c.get('county')
        if not county: county = min(cen, key=lambda k: (cen[k][0] - ll[0]) ** 2 + (cen[k][1] - ll[1]) ** 2)
        surf = 'tarmac' if c.get('cls') == 'paved' or c.get('surface') == 'paved' else 'gravel'
        wv.add(county, record(c['name'], c.get('near'), P, surf, 'split', lonlat=ll)); STATS['split wv'] += 1
        have[c['name']].append(ll)
    return inter

# ---------- Wild & Wonderful! ----------
def do_wild(inter_out):
    t = open(G + 'wild-and-wonderful/index.js').read()
    W = json.JSONDecoder().raw_decode(t[t.index('{'):])[0]
    SE = {'fall': 'autumn', 'autumn': 'autumn', 'spring': 'spring', 'summer': 'summer', 'winter': 'winter'}
    def tod(st):
        se = SE.get(st.get('se'), 'summer'); td = st.get('tod', 'day'); wx = st.get('wx', 'clear')
        if se == 'winter': return {'night': 'winter_night_snow', 'evening': 'winter_sunset', 'dusk': 'winter_sunset', 'morning': 'winter_frost'}.get(td, 'winter_snow' if wx != 'clear' else 'winter_overcast')
        if wx in ('rain', 'storm'): return {'spring': 'spring_showers', 'summer': 'summer_storm', 'autumn': 'autumn_drizzle'}[se] if td != 'night' else 'autumn_night_rain'
        if wx in ('fog', 'mist'): return 'spring_mist' if se == 'spring' else 'autumn_mist'
        if td == 'night': return 'summer_night'
        if td in ('evening', 'dusk', 'sunset'): return {'spring': 'spring_evening', 'summer': 'sunset', 'autumn': 'autumn_golden'}[se]
        if td in ('morning', 'dawn'): return {'spring': 'spring_dawn', 'summer': 'summer_sunrise', 'autumn': 'autumn_mist'}[se]
        return {'spring': 'spring_evening', 'summer': 'noon', 'autumn': 'autumn_afternoon'}[se]
    for st in W['stages']:
        f = G + 'wild-and-wonderful/data/' + st['id'] + '.wv'
        if not os.path.exists(f): STATS['wild missing'] += 1; continue
        j = json.loads(gzip.open(f).read())
        lo, la, kx, ky, a, cx, cz = j['geo']; ca, sa = math.cos(a), math.sin(a)
        x = z = 0; P = []
        for i in range(j['n']):
            x += j['p'][2 * i]; z += j['p'][2 * i + 1]; P.append((x / 1000, z / 1000))
        # the baked hills: rows of height steps
        H = j['hill']; hw, hh = H['w'], H['h']; hs = [0.0] * (hw * hh); c0 = 0
        for yy in range(hh):
            c0 += H['d'][yy * hw]; v = c0; hs[yy * hw] = v / 10
            for xx in range(1, hw):
                v += H['d'][yy * hw + xx]; hs[yy * hw + xx] = v / 10
        def hill(px, pz):
            u = min(max((px - H['x']) / H['s'], 0), hw - 1.001); v = min(max((pz - H['z']) / H['s'], 0), hh - 1.001)
            i0, j0 = int(u), int(v); fx, fy = u - i0, v - j0; k = j0 * hw + i0
            return (hs[k] * (1 - fx) + hs[k + 1] * fx) * (1 - fy) + (hs[k + hw] * (1 - fx) + hs[k + hw + 1] * fx) * fy
        # Wild & Wonderful fetches the real hills as it loads and falls back on the ones in its own file, graded through as a
        # road crew would. Its hills come along for the same job (soft: the game grades them the same way)
        P = resample(P)
        x0, z0 = P[0][0], P[0][1]
        u = -(x0 + cx); v = z0 + cz; e = u * ca - v * sa; n = u * sa + v * ca
        ll = [round(lo + e / kx, 6), round(la + n / ky, 6)]
        hlo, hhi = min(hs), max(hs); rng = max(1e-6, hhi - hlo)
        dem = {'x0': round(H['x'] - x0, 1), 'z0': round(H['z'] - z0, 1), 'cell': H['s'], 'w': hw, 'h': hh, 'lo': round(hlo, 1), 'hi': round(hhi, 1), 'b': b64(bytearray(min(255, max(0, round((h - hlo) / rng * 255))) for h in hs))}
        surf = 'tarmac' if st.get('sf', 0) == 0 else 'gravel'
        rec = record(st['n'], st.get('pl'), P, surf, 'wild', lonlat=ll, rot=round(a, 5) if abs(a) > 1e-6 else None, dem=dem, tod=tod(st), det=wild_det(j, x0, z0, P), pic='wild-' + st['id'], season=st.get('se'))
        rec['dem']['soft'] = 1
        if st.get('b'): rec['blurb'] = st['b']
        if j.get('inter') or st.get('r') == 'inter':
            inter_out.append((rec, st)); STATS['wild interstate'] += 1
        else:
            pack('wv').add(st['co'], rec); STATS['wild wv'] += 1

# ---------- interstates ----------
def do_inter(split_inter, wild_inter):
    src = SRC_APEX + 'wvi/'
    idx = json.load(open(src + 'index.json'))
    os.makedirs(OUT + 'wvi', exist_ok=True)
    for e in idx: e['src'] = 'apex'
    n = len(idx)
    for c, P, ll in split_inter:
        n += 1; f = 'run%02d.json' % n
        rec = {'name': c['name'], 'ref': c.get('ref', ''), 'county': c.get('county', ''), 'km': round(length(P) / 1000, 1), 'step': 4, 'd': encode(P), 'lonlat': ll, 'src': 'split'}
        json.dump(rec, open(OUT + 'wvi/' + f, 'w'), separators=(',', ':'))
        idx.append({'name': rec['name'], 'ref': rec['ref'], 'county': rec['county'], 'km': rec['km'], 'file': f, 'src': 'split'}); STATS['split interstate'] += 1
    for rec, st in wild_inter:
        n += 1; f = 'run%02d.json' % n
        rec = dict(rec); rec['ref'] = (re.match(r'I-\d+', rec['name']) or [''])[0] if re.match(r'I-\d+', rec['name']) else ''; rec['county'] = st.get('co', '')
        json.dump(rec, open(OUT + 'wvi/' + f, 'w'), separators=(',', ':'))
        idx.append({'name': rec['name'], 'ref': rec['ref'], 'county': rec['county'], 'km': rec['km'], 'file': f, 'src': 'wild'})
    json.dump(idx, open(OUT + 'wvi/index.json', 'w'), separators=(',', ':'))
    STATS['interstates total'] = len(idx)

# ---------- the three kit games ----------
# canonical country -> (pack dir, [turf id, off id, street id])
KIT = [
    ('fin', 'k_fin', 'finland', None, 'fin'), ('swe', 'k_swe', 'sweden', 'sweden', 'swe'), ('mon', 'k_mon', 'monaco', None, None), ('wal', 'k_wal', 'wales', None, None),
    ('ken', 'k_ken', 'kenya', 'kenya', 'ken'), ('gre', 'k_gre', 'greece', None, 'gre'), ('jap', 'k_jap', 'japan', 'japan', 'jpn'), ('chl', 'k_chl', 'chile', None, None),
    ('isl', 'k_isl', 'iceland', 'iceland', 'isl'),
    ('mex', 'k_mex', 'mexico', 'mexico', 'mex'), ('por', 'k_por', 'portugal', None, None), ('aus', 'k_aus', 'australia', 'australia', 'aus'), ('sco', 'k_sco', 'scotland', 'scotland', 'sco'),
    ('nor', 'k_nor', 'norway', 'norway', 'nor'), ('cro', 'k_cro', 'croatia', None, None), ('arg', 'k_arg', 'argentina', None, 'arg'), ('nzl', 'k_nzl', 'newzealand', None, 'nzl'),
    ('mar', 'k_mar', 'morocco', None, 'mar'), ('can', 'k_can', 'canada', 'canada', 'can'), ('ita', 'k_ita', None, 'italy', 'ita'), ('irl', 'k_irl', None, 'ireland', 'irl'),
    ('egy', 'k_egy', None, 'egypt', None), ('bra', 'k_bra', None, 'brazil', 'bra'), ('sui', 'k_sui', None, 'switzerland', None), ('fra', 'k_fra', None, None, 'fra'),
    ('tha', 'k_tha', None, None, 'tha'), ('mtn', 'k_mtn', 'montana', None, None), ('usa', 'k_usa', None, None, 'usa'), ('ufl', 'k_ufl', None, 'florida', 'ufl'),
    ('uaz', 'k_uaz', None, None, 'uaz'), ('uco', 'k_uco', None, None, 'uco'), ('uak', 'k_uak', None, None, 'uak'), ('uhi', 'k_uhi', None, None, 'uhi'),
    ('offr', 'k_offr', 'offroad', 'offroad', 'off'), ('fan', 'k_fan', 'fantasy', 'fantasy', 'fan'),
]
APEX_GEN = {'fin': ['Kivijärvi', 'Ylämaa Crest', 'Peltola', 'Mustalahti', 'Rautaharju', 'Koivumäki']}  # filled from data.js below
def surface_of(sf, default='gravel'):
    if not sf: return default
    top = sf.split(',')[0].strip().lower()
    if re.search(r'tarmac|asphalt|cobble|concrete', top): return 'tarmac'
    if re.search(r'snow|ice', top): return 'snow'
    return 'gravel'
STREET_TOD = {('day', 'clear'): 'noon', ('dusk', 'clear'): 'autumn_golden', ('dawn', 'fog'): 'spring_mist', ('overcast', 'clear'): 'winter_overcast', ('night', 'clear'): 'summer_night'}
def street_tod(td, wx, snow):
    if snow: return {'night': 'winter_night_snow', 'dusk': 'winter_sunset', 'dawn': 'winter_frost'}.get(td, 'winter_blizzard' if wx == 'blizzard' else 'winter_snow' if wx in ('snow', 'storm') else 'winter_overcast')
    if wx in ('rain', 'storm'): return 'autumn_night_rain' if td == 'night' else 'summer_storm' if wx == 'storm' else 'autumn_drizzle'
    if wx in ('fog', 'mist', 'groundfog'): return 'spring_mist' if td in ('dawn', 'morning') else 'autumn_mist'
    return {'night': 'summer_night', 'dusk': 'autumn_golden', 'dawn': 'spring_dawn', 'morning': 'summer_sunrise', 'overcast': 'autumn_afternoon'}.get(td, 'noon')

def kit_rec(r, name, near, src, default_surf='gravel', tod=None, pic=None):
    p = r['p']; P = [(float(p[i]), float(p[i + 1])) for i in range(0, len(p), 2)]
    h = r.get('h') or []
    if len(h) > 1:
        # heights are spread evenly along the outline
        L = [0.0]
        for i in range(1, len(P)): L.append(L[-1] + math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
        tot = L[-1] or 1; Q = []
        for i, q in enumerate(P):
            f = L[i] / tot * (len(h) - 1); a = min(len(h) - 2, int(f)); t = f - a
            Q.append((q[0], q[1], h[a] * (1 - t) + h[a + 1] * t))
        P = Q
    P = resample(catmull(P, 4))
    d = r.get('d') or {}
    surf = surface_of(d.get('sf'), default_surf)
    rec = record(name, near, P, surf, src, w=round(min(9.0, max(4.6, d['w'] + 1.0)), 1) if d.get('w') else None, tod=tod, pic=pic)
    facts = []
    if d.get('c'): facts.append('%d corners' % d['c'])
    if d.get('hp'): facts.append('%d hairpins' % d['hp'])
    if d.get('j'): facts.append('%d jumps' % d['j'])
    if d.get('ford'): facts.append('%d fords' % d['ford'])
    if d.get('sf'): facts.append(d['sf'].split(',')[0].strip().split(' ')[0].lower() if False else d['sf'].split(',')[0].strip())
    if facts: rec['near'] = ' · '.join(facts)
    return rec

# ---- each kit stage's own name, words, time of day and scenery, read out of the running games by kitmeta.py
KM = json.load(open('/home/claude/work/out/kitmeta.json')); SCENES = {}
KBIO = dict(monaco='alpine', sweden='snow', mexico='desert', portugal='med', kenya='savanna', finland='forest', greece='med', wales='forest', japan='forest', australia='desert', scotland='links', montana='meadow', iceland='volcanic', chile='desert', norway='snow', croatia='med', argentina='savanna', newzealand='meadow', morocco='desert', canada='forest', ireland='meadow', egypt='desert', italy='med', brazil='jungle', switzerland='alpine', florida='meadow',
  usa='links', sco='links', fin='forest', ken='savanna', fra='alpine', swe='snow', aus='desert', jpn='forest', mex='desert', nzl='meadow', isl='volcanic', ita='med', arg='savanna', can='forest', gre='med', mar='desert', nor='snow', tha='jungle', bra='jungle', irl='meadow', uaz='desert', uco='alpine', ufl='meadow', uak='snow', uhi='jungle')
KBLD = dict(monaco='villa', sweden='redcottage', mexico='adobe', portugal='villa', kenya='hut', finland='redcottage', greece='villa', wales='farmhouse', japan='jhouse', australia='shed', scotland='farmhouse', montana='cabin', iceland='shed', chile='adobe', norway='redcottage', croatia='villa', argentina='shed', newzealand='farmhouse', morocco='adobe', canada='cabin', ireland='farmhouse', egypt='adobe', italy='villa', brazil='hut', switzerland='chalet', florida='villa',
  usa='house', sco='farmhouse', fin='redcottage', ken='hut', fra='chalet', swe='redcottage', aus='shed', jpn='jhouse', mex='adobe', nzl='farmhouse', isl='shed', ita='villa', arg='shed', can='cabin', gre='villa', mar='adobe', nor='redcottage', tha='hut', bra='hut', irl='farmhouse', uaz='adobe', uco='cabin', ufl='villa', uak='cabin', uhi='hut')
REALM = {'fx-mush': ('jungle', 'hut'), 'fx-crystal': ('desert', 'adobe'), 'fx-ember': ('volcanic', 'hut'), 'fx-frost': ('snow', 'cabin'), 'fx-gold': ('meadow', 'chalet')}
FX = {'fmh': 'fx-mush', 'fcw': 'fx-crystal', 'fep': 'fx-ember', 'fff': 'fx-frost', 'fgv': 'fx-gold'}
TREE = {'pine', 'larch', 'spruce', 'snowpine', 'cedar', 'birch', 'gum', 'cypress', 'olive', 'acacia', 'saguaro', 'cherry', 'maple', 'bamboo', 'oak', 'broadleaf', 'palm', 'deadtree', 'toadstool', 'crystal', 'glowleaf', 'emberleaf', 'frostleaf', 'goldleaf'}
ALIAS = {'eucalyptus': 'gum', 'gumtree': 'gum', 'cactus': 'saguaro', 'sakura': 'cherry'}
EXTRA = {'golfflag': 'flag', 'flagpin': 'flag', 'bunker': 'bunker', 'lantern': 'lantern', 'torii': 'torii', 'termite': 'termite'}
def hexof(v): return v if isinstance(v, str) else '#%06x' % int(v)
def linhex(h):  # OffCourseRally keeps its colours the other way round
    f = lambda v: (v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4)
    return '#%02x%02x%02x' % tuple(min(255, round(f(int(h[i:i + 2], 16) / 255) * 255)) for i in (1, 3, 5))
def kit_scene(src, w):
    wid = FX.get(w['id'], w['id']); key = src + ':' + wid
    if key in SCENES: return key
    kt = w.get('ktree') or {}; t, ex = {}, set()
    items = [(f['t'], f['d'] * 0.5) for f in w['flora']] if src == 'turf' else [(f['t'], f.get('n', 0) / 100) for f in w['props']] if src == 'off' else [(f[0], f[1] * 0.9) for f in w['flora']]
    if src == 'street': ex |= {EXTRA[e] for e in w.get('extras', []) if e in EXTRA}
    for n, d in items:
        n = kt.get(n, n); n = ALIAS.get(n, n)
        if n in EXTRA: ex.add(EXTRA[n])
        if n in TREE: t[n] = round(t.get(n, 0) + d, 3)
    if wid == 'japan' or wid == 'jpn': ex.add('torii')
    if src == 'turf': c = w['colors']; cc = [c['ground'], c['ground2'], c['rock'], c['verge']]
    elif src == 'off': p = w['palette']; cc = [linhex(p[k]) for k in ('grass', 'grass2', 'rock', 'shoulder')]
    else: g = w['ground']; cc = [hexof(g[k]) for k in ('a', 'b', 'rock', 'dirt')]
    bio, bld = REALM[wid] if wid in REALM else (KBIO.get(wid, 'meadow'), KBLD.get(wid, 'farmhouse'))
    SCENES[key] = {'name': w.get('name'), 'bio': bio, 'bld': bld, 'trees': t, 'ex': sorted(ex), 'col': cc, **({'fx': wid} if wid in REALM else {})}
    return key
def kit_tod(td, wx, snow):
    if td in ('faerie', 'ember', 'moonlit') or wx in ('faerie', 'ember', 'moonlit', 'aurora'): return wx if wx in ('faerie', 'ember', 'moonlit', 'aurora') else td
    td = {'afternoon': 'day', 'sunset': 'dusk'}.get(td, td)
    if td == 'day' and wx in ('night', 'dusk', 'dawn'): td = wx
    if wx in ('golden',): td = 'dusk'
    if snow or wx in ('snow', 'snowfall', 'arctic', 'blizzard', 'hail'):
        return street_tod(td, 'blizzard' if wx == 'blizzard' else 'snow' if wx in ('snow', 'snowfall', 'hail') else wx, True) if wx not in ('clear', 'arctic', 'dawn', 'golden') or td != 'day' else 'winter_frost'
    if wx in ('storm', 'monsoon', 'gale'): return street_tod(td, 'storm', False)
    if wx in ('rain', 'drizzle'): return 'autumn_night_rain' if td == 'night' else 'autumn_drizzle' if wx == 'drizzle' else 'spring_showers'
    if wx in ('fog', 'mist'): return street_tod(td, 'fog', False)
    if wx in ('dust', 'haze', 'heatwave', 'sandstorm', 'safari') and td == 'day': return 'summer_heat'
    if wx == 'overcast' and td == 'day': return 'autumn_afternoon'
    return {'night': 'summer_night', 'dusk': 'summer_evening', 'dawn': 'spring_dawn', 'morning': 'summer_sunrise'}.get(td, 'noon')
TURFC = {c['id']: (c, c.get('land') or w) for w in KM['turf']['W'] for c in w['courses']}
STREETC = {s['id']: (s, KM['street']['W'][s['world']]) for s in KM['street']['L']}
def own(rec, src, k):
    if src == 'turf': c, w = TURFC[k]; w = dict(w, id=c['realm']) if c.get('realm') else w; td, wx = c.get('tod', 'day'), c.get('weather', 'clear')
    elif src == 'off': c = KM['off']['C'][k]; w = c.get('land') or KM['off']['W'][c['world']]; td, wx = 'day', c.get('weather', 'clear')
    else: c, w = STREETC[k]; td, wx = c.get('tod', 'day'), c.get('wx', 'clear')
    rec['name'] = c['name']; rec['kit'] = kit_scene(src, w); rec['tod'] = kit_tod(td, wx, rec.get('surface') == 'snow')
    if rec['kit'].endswith('fx-frost') and rec['tod'] in ('winter_night_snow', 'summer_night'): rec['tod'] = 'aurora'  # the realm's own lights in the sky
    if c.get('blurb') and not rec.get('blurb'): rec['blurb'] = c['blurb']
    return rec

OUT_SCENES = G + 'apex-rally-x/data/scenes.json'
def do_kit():
    K = json.load(open('/home/claude/work/out/kit.json'))
    # the Apex rallies' own stage names, for the first group of a merged rally
    dj = open(G + 'apex-rally/src/data.js').read()
    gen = {m.group(1): json.loads('[' + re.sub(r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"", lambda q: json.dumps((q.group(1) if q.group(1) is not None else q.group(2)).replace("\\'", "'")), m.group(2)) + ']')
           for m in re.finditer(r"\{ id: '([a-z]+)', name: '[^']*', title: '[^']*', surface.*?stages: \[(.*?)\] \}", dj, re.S)}
    # Street Illegal Rally's named stages, in the order its worlds list them
    sj = open(G + 'street-illegal-rally/game.js').read()
    sw = [(m.start(), m.group(1), m.group(2), m.group(3)) for m in re.finditer(r'\{id:"([a-z]+)",name:"([^"]*)",country:"([^"]*)"', sj)]
    street_names = {}
    for i, (pos, wid, wname, country) in enumerate(sw):
        chunk = sj[pos:sw[i + 1][0] if i + 1 < len(sw) else pos + 6000]
        street_names[wid] = [(m.group(1), m.group(4), m.group(5)) for m in re.finditer(r'Xe\("([^"]*)",(\d+),([\d.e]+),([\d.]+),"([a-z]*)","([a-z]*)"', chunk)]
    meta = {}
    for cid, d, t, o, s in KIT:
        P = pack(d, fresh=True)
        if cid in gen:
            c = P.county('Apex stages', gen=True); c['stages'] = [{'name': n, 'near': '', 'km': 0, 'surface': '', 'src': 'apex'} for n in gen[cid]]
        if t:
            ids = sorted([k for k in K['turf']['routes'] if re.sub(r'-\d+$', '', k) == t], key=lambda k: int(k.split('-')[-1]))
            for k in ids:
                P.add('TurfWarRally', own(kit_rec(K['turf']['routes'][k], '', '', 'turf', pic='turf-' + k), 'turf', k)); STATS['turf'] += 1
        if o:
            ids = sorted([k for k in K['off']['routes'] if re.sub(r'-\d+$', '', k) == o], key=lambda k: int(k.split('-')[-1]))
            for k in ids:
                P.add('OffCourseRally', own(kit_rec(K['off']['routes'][k], 'Stage %d' % int(k.split('-')[-1]), '', 'off', default_surf='snow' if o in ('sweden', 'norway') else 'gravel', pic='off-' + k), 'off', k)); STATS['off'] += 1
        if s:
            ids = sorted([k for k in K['street']['routes'] if re.sub(r'\d+$', '', k) == s], key=lambda k: int(re.search(r'\d+$', k).group()))
            names = street_names.get(s, [])
            for n, k in enumerate(ids):
                r = K['street']['routes'][k]; dd = r.get('d') or {}
                nm = names[n][0] if n < len(names) else 'Stage %d' % (n + 1)
                surf = surface_of(dd.get('sf'))
                P.add('StreetIllegalRally', own(kit_rec(r, nm, '', 'street', tod=street_tod(dd.get('tod', 'day'), dd.get('wx', 'clear'), surf == 'snow'), pic='street-' + k), 'street', k)); STATS['street'] += 1
        meta[cid] = d
    json.dump(SCENES, open(OUT_SCENES, 'w'), separators=(',', ':'), ensure_ascii=False)
    return meta

def do_invented():
    where = {'kaarna': ('k_fin', 'gravel', None), 'brume': ('k_fra', 'tarmac', 'autumn_mist'), 'vinter': ('k_nor', 'snow', 'winter_frost'), 'soda': ('k_ken', 'gravel', 'sunset'), 'nos': ('k_wal', 'gravel', 'autumn_night_rain')}
    for s in json.load(open('/home/claude/work/out/invented.json')):
        d, surf, tod = where[s['id']]; P = resample([tuple(p) for p in s['p']])
        rec = record(s['name'], s['region'], P, surf, 'rally', w=round(s['hw'] * 2, 1), tod=tod); rec['blurb'] = s['blurb']
        pack(d, fresh=True).add('Rally!!', rec); STATS['rally invented'] += 1
def do_pics():
    import shutil
    dst = G + 'apex-rally-x/stages/'; os.makedirs(dst, exist_ok=True)
    for tag, g in (('turf', 'turf-war-rally'), ('off', 'off-course-rally'), ('street', 'street-illegal-rally'), ('wild', 'wild-and-wonderful')):
        for f in glob.glob(G + g + '/stages/*.webp'): shutil.copy(f, dst + tag + '-' + os.path.basename(f)); STATS['pictures'] += 1

if __name__ == '__main__':
    do_rally()
    si = do_split()
    wi = []
    do_wild(wi)
    do_inter(si, wi)
    do_kit()
    do_invented()
    do_pics()
    tot = {}
    for d, P in PACKS.items(): tot[d] = P.save()
    print(json.dumps(STATS, indent=0).replace('\n', ' '))
    print('packs', len(tot), 'stages in touched packs', sum(tot.values()))
    json.dump({d: {'groups': len(P.idx), 'stages': tot[d]} for d, P in PACKS.items()}, open('/home/claude/work/out/packs.json', 'w'), indent=1)
