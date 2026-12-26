#!/usr/bin/env python3
"""Write everything in src/ into index.html.

Run:  python3 src/build.py      then bump the cache version in sw.js.

  store.js early.js game.js game.css hub.js   accessibility, layout and robustness layer; early.js also keeps every 3D picture 3D
  panels.css                                  tools, decks, music, scores, help and messages, on the home screen and in games
  covers.js home.js home.css slab.woff2       home screen and cover art
  fx.js fx.css                                in-game effects, desktop sizing, dice, wheels
  boards.js                                   board games in wood, stone, glass, chalk and paper
  deck.js glyphs.json                         the illustrated deck, card backs and robot opponents
  deck3.js index3.json                        the casino deck: court cards, engraved backs (pictures in ../real/courts.json)
  table3d.js                                  the 3D card table: draws every card, chip and pile as a lit object (WebGL2)
  cards.js cards.css                          solitaire, card and casino-card tables
  patience.js words.json                      solitaire is played by dragging; words.json holds the help texts that were changed for it
  real.js real.css                            wood, slate, felt, paper and rendered objects for the rest
  menus/                                      the look of every menu: menus.css, and the scripts that make its pictures (../real/u-*.webp)
  blocks3d/                                   Sudoku, Word Search and the Brain Teasers as real objects: engine.js draws, scenes.js lays each board out
  arcade.js atlas.json                        realistic pictures for the arcade games (files in ../real)
"""
import base64
import datetime
import json
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent
INDEX = SRC.parent / 'index.html'


def read(name):
    text = (SRC / name).read_text(encoding='utf-8')
    if '</script' in text.lower():
        raise SystemExit(name + ' must not contain a closing script tag')
    return text


def read_part(name):
    return (SRC / name).read_text(encoding='utf-8')


def as_js(name):
    return json.dumps(read(name)).replace('</', '<\\/')


slab = ("@font-face{font-family:'PS Slab';font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}"
        % base64.b64encode((SRC / 'slab.woff2').read_bytes()).decode())

blocks = {  # id: (tag, type, body)
    'gd__qae': ('script', 'text/plain', read('early.js')),
    'gd__qa': ('script', 'text/plain', read('game.js').replace('__QACSS__', json.dumps(read('game.css') + read('panels.css')).replace('</', '<\\/'))
               + '\n' + read('fx.js').replace('__FXCSS__', as_js('fx.css'))
                + '\n' + read('boards.js')
                + '\n' + read('deck.js').replace('__GLYPHS__', read('glyphs.json').strip())
                + '\n' + read('deck3.js').replace('__INDEX3__', read('index3.json').strip())
                + '\n' + read('table3d.js')
                + '\n' + read('cards.js').replace('__CARDCSS__', as_js('cards.css'))
                + '\n' + read('patience.js')
                + '\n' + read('real.js').replace('__REALCSS__', json.dumps(read('real.css') + read('menus/menus.css')).replace('</', '<\\/'))),
    'gd__qb': ('script', 'text/plain', read('blocks3d/engine.js') + '\n' + read('blocks3d/scenes.js').replace('/*BOARDS*/', read('blocks3d/boards.js')).replace('/*DICE*/', read('blocks3d/dice.js')).replace('/*REFLEX*/', read('blocks3d/reflex.js')).replace('/*WORDS*/', read('blocks3d/words.js')).replace('/*MIND*/', read('blocks3d/mind.js')).replace('/*QUIZ*/', read('blocks3d/quiz.js')).replace('/*MATHS*/', read('blocks3d/maths.js')).replace('/*CASINO*/', read('blocks3d/casino.js'))),
    'gd__qr': ('script', 'text/plain', read('arcade.js').replace('__ATLAS__', read('atlas.json').strip())),
    'psslab': ('style', None, slab),
    'pspan': ('style', None, read('panels.css')),
    'pshome': ('style', None, read('home.css') + read('menus/menus.css')),
    'qahub': ('script', None, read('hub.js')),
    'pscov': ('script', None, read('covers.js')),
    'psjs': ('script', None, read('home.js')),
}
head = '<script id="qastore">' + read('store.js') + '</script>'

with open(INDEX, encoding='utf-8', newline='') as f:
    html = f.read()

for ident, (name, kind, body) in blocks.items():
    tag = '<%s%s id="%s">' % (name, ' type="%s"' % kind if kind else '', ident)
    block = tag + body + '</%s>' % name
    if tag in html:
        html = re.sub(re.escape(tag) + r'.*?</%s>' % name, lambda m: block, html, count=1, flags=re.S)
    else:
        # game layers must be parsed before the loader can run, so they sit with gd__gx
        if kind:
            at = html.index('<script type="text/plain" id="gd__gx">')
        elif ident == 'pspan':
            at = html.index('</style>', html.index('<style id="implp">')) + len('</style>')
        elif name == 'style':
            at = html.index('<style id="implp">')
        else:
            at = html.rindex('</body>')
        html = html[:at] + block + html[at:]

# these games are kept as source in src/<game> and stored in the page like every other game;
# chess, checkers and Chinese checkers share the 3D table in src/board3d
TABLE = (('/*LOOK*/', '../board3d/look.css'), ('/*ENGINE*/', '../board3d/stage.js'), ('/*GAME*/', '../board3d/play.js'))
for game, parts in (
        ('jewel', (('/*LOOK*/', 'look.css'), ('/*GEMS3D*/', 'gems3d.js'), ('/*GAME*/', 'game.js'))),
        ('mahjong', (('/*LOOK*/', 'look.css'), ('/*ENGINE*/', 'tiles3d.js'), ('/*GAME*/', 'game.js'))),
        ('mancala', (('/*LOOK*/', 'look.css'), ('/*ENGINE*/', 'board3d.js'))),
        ('chess', TABLE), ('checkers', TABLE), ('chinese', TABLE)):
    page = read_part(game + '/page.html')
    for mark, name in parts:
        if page.count(mark) != 1:
            raise SystemExit(game + '/page.html: ' + mark + ' missing')
        page = page.replace(mark, read(game + '/' + name))
    packed = base64.b64encode(page.encode('utf-8')).decode()
    html, n = re.subn(r'(<script type="text/plain" id="gd_%s">)[^<]*(</script>)' % game, lambda m: m.group(1) + packed + m.group(2), html)
    if n != 1:
        raise SystemExit('gd_' + game + ' not found')

# help texts that differ from the ones inside the stored games: {game: [[old, new], ...]}, '*' is the library page itself
for game, pairs in json.loads(read('words.json')).items():
    if game == '*':
        for old, new in pairs:
            if old in html:
                html = html.replace(old, new)
            elif new not in html:
                raise SystemExit('words.json: not found: ' + old[:60])
        continue
    m = re.search(r'(<script type="text/plain" id="gd_%s">)([^<]*)(</script>)' % game, html)
    page = base64.b64decode(m[2]).decode('utf-8')
    for old, new in pairs:
        if old in page:
            page = page.replace(old, new)
        elif new not in page:
            raise SystemExit('words.json: %s: not found: %s' % (game, old[:60]))
    html = html[:m.start(2)] + base64.b64encode(page.encode('utf-8')).decode() + html[m.end(2):]

# the storage repair must run before any other script
if '<script id="qastore">' in html:
    html = re.sub(r'<script id="qastore">.*?</script>', lambda m: head, html, count=1, flags=re.S)
else:
    at = html.index('>', html.index('<meta charset')) + 1
    html = html[:at] + head + html[at:]

# make the game loader add the layer to every game document
hook = 'var qe=document.getElementById(\'gd__qae\'),qa=document.getElementById(\'gd__qa\');'
if hook not in html:
    old = "t=bi>=0?t.slice(0,bi)+gs+t.slice(bi):t+gs}return t}"
    if html.count(old) != 1:
        raise SystemExit('game loader not found')
    new = ("t=bi>=0?t.slice(0,bi)+gs+t.slice(bi):t+gs}" + hook +
           "if(qa){var qs='<script>'+qa.textContent+'<\\/script>',qi=t.lastIndexOf('</body>');"
           "t=qi>=0?t.slice(0,qi)+qs+t.slice(qi):t+qs}"
           "if(qe){var es='<script>'+qe.textContent+'<\\/script>';"
           "t=t.indexOf('<head>')>=0?t.replace('<head>',function(){return '<head>'+es}):es+t}return t}")
    html = html.replace(old, new)

# let the sound cues of each game also drive the visual effects
cue = ("t=t.replace('try{S[n]()}catch(e){}}','try{S[n]()}catch(e){}"
       "try{window.__fxev&&window.__fxev(n)}catch(e){}}');")
if cue not in html:
    html = html.replace(hook, cue + hook, 1)

# boards.js paints its own light, so the older dust, glow and flash are skipped there
for old, new in (
        ('FX.dust.forEach(function(d){', 'if(!window.__bdx)FX.dust.forEach(function(d){'),
        ("c.fillStyle=g;c.fillRect(0,0,W,H);\\n if(!FX.dust)", "c.fillStyle=g;if(!window.__bdx)c.fillRect(0,0,W,H);\\n if(!FX.dust)"),
        ("if(!B.over&&B.state==='play'&&B.s&&B.s.turn!=null){var col", "if(!window.__bdx&&!B.over&&B.state==='play'&&B.s&&B.s.turn!=null){var col"),
        ('if(B.over&&B.over.w>=0){if(!FX.cf)', 'if(!window.__bdx&&B.over&&B.over.w>=0){if(!FX.cf)'),
        ("if(B.busy){cx.fillStyle='rgba(0,0,0,.45)'", "if(B.busy&&!window.__bdx){cx.fillStyle='rgba(0,0,0,.45)'")):
    swap = 't=t.replace("%s","%s");' % (old.replace('"', '\\"'), new.replace('"', '\\"'))
    if swap not in html:
        html = html.replace(hook, swap + hook, 1)

# card sizes: the old upper limits left tiny cards on big screens
card = (r"""if(t.indexOf("className='card")>=0){t=t.replace(/,(104|96)\);/,',window.__cwx?__cwx($1):$1);')"""
        r""".replace(/cw=Math\.min\((\d+),/,'cw=Math.min(window.__cwx?__cwx($1):$1,')"""
        r""".split('mv(e,8,').join('mv(e,(window.__px?__px():8),').split("l.style.left='8px'").join("l.style.left=(window.__px?__px():8)+'px'")"""
        r""".replace('pad=6,gap=5;','pad=6,gap=innerWidth>=900?14:5;').replace('gap=cols>10?3:5','gap=innerWidth>=900?(cols>10?5:cols>8?9:14):cols>10?3:5').replace('Math.floor((W-8)/(cw*.9))','Math.floor((W-8)/(cw*(innerWidth>=760?.55:.9)))').replace('mv(e,d.W-cw-10,','mv(e,(d.W>700?d.W/2+cw*1.6:d.W-cw-10),')}""")
html = re.sub(r'if\(t\.indexOf\("className=\'card"\)>=0\)\{.*?\}(?=var qe=)', '', html, flags=re.S)
if card not in html:
    html = html.replace(hook, card + hook, 1)

# arcade games: hand the canvas, the sparks and the final grade over to arcade.js
arcade = (r"""/*real>*/if(t.indexOf('/* ---------- arcade framework')>=0){t=t.replace('function drawFx(c,dt){','function drawFx(c,dt){if(window.__fx2)return window.__fx2(c,dt);')"""
          r""".replace('function postFx(c,dt){if(ST.fx===false)return;','function postFx(c,dt){if(ST.fx===false)return;if(window.__post2)return window.__post2(c,dt);').replace(/\bX=\{/g,'X=window.__X={');"""
          r"""var qr=document.getElementById('gd__qr');if(qr){var rs='<script>'+qr.textContent+'<\/script>',ri=t.lastIndexOf('</body>');t=ri>=0?t.slice(0,ri)+rs+t.slice(ri):t+rs}}/*<real*/""")
html = re.sub(r'/\*real>\*/.*?/\*<real\*/', '', html, flags=re.S)
html = html.replace(hook, arcade + hook, 1)

# the deck sheet: share its lists of decks and tables, so card games can print every deck themselves
found = re.search(r"DECKB='([A-Za-z0-9+/=]+)'", html)
sheet = base64.b64decode(found.group(1)).decode('utf-8')
if 'window.__deckTH=' not in sheet:
    mark = "var P={t:'classic',m:false"
    if sheet.count(mark) != 1:
        raise SystemExit('deck sheet not found')
    sheet = sheet.replace(mark, 'window.__deckTH=TH;window.__deckBG=BGS;' + mark)
    html = html[:found.start(1)] + base64.b64encode(sheet.encode('utf-8')).decode() + html[found.end(1):]

# The old home screen used to show until the whole page had arrived, and again if a script was late.  The page now starts in the
# new look, and the opening stays up until the new home screen is ready.
for old, new in (
        ('<html lang="en">\n<head>', '<html lang="en" class="ps2">\n<head>'),
        ('setTimeout(function(){document.documentElement.classList.add("implr")},7000)',
         '(function f(n){setTimeout(function(){if(window.__ps2||n>240&&document.readyState==="complete")document.documentElement.classList.add("implr");else f(n+1)},n?250:7000)})(0)'),
        ("setTimeout(function(){D.documentElement.classList.add('implr')},w)}}",
         "setTimeout(function f(){if(window.__ps2||D.readyState==='complete')D.documentElement.classList.add('implr');else setTimeout(f,80)},w)}}"),
        # a game is shown once it is dressed: on slow devices it used to appear after 2.5 s in its old clothes
        ("setTimeout(showIt,2500);el.srcdoc", "setTimeout(showIt,15000);el.srcdoc"),
        ("z-index:2000;background:#0a1626';", "z-index:2000;background:#0e3f2d';")):
    if new not in html:
        if html.count(old) != 1:
            raise SystemExit('not found: ' + old[:70])
        html = html.replace(old, new)

today = datetime.datetime.now().strftime('%Y-%m-%d')
html = re.sub(r'Last updated: \d{4}-\d\d-\d\d[^<]*', 'Last updated: ' + today, html, count=1)

with open(INDEX, 'w', encoding='utf-8', newline='') as f:
    f.write(html)
print('Updated', INDEX)
