#!/usr/bin/env python3
"""Sets goals and moves for the 200 campaign levels by letting a robot play them.

  python3 -m http.server 8099      (from the repository root, in another window)
  python3 tune.py                  about 20 minutes; rewrites TUNED and PACE in game.js, then run ../build.py

The robot is a casual player: six moves in ten it finds the best swap, otherwise it plays any swap that
matches.  Pass 1 plays every level with open goals and notes how fast points, colors and stones come in;
the goals are set so that they take the wanted number of moves.  Pass 2 plays the finished levels and gives
each as many moves as it takes for the wanted share of games to be won.
Needs Playwright and Chrome.
"""
import asyncio
import base64
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
PAGE = ROOT / 'jewel-tune.html'
SKILL = .6
JS = r"""async ([levels, games, cap, skill, open]) => {
 window.setTimeout = () => 0; const T = __T; T.quiet(); let end = 0; const out = {};
 T.lose = () => {}; T.bonus = async () => { end = 1; T.G.over = true };
 for (const [n, shape, tuned] of levels) { const all = []; T.tune(n, tuned);
  for (let g = 0; g < games; g++) { end = 0; T.setCfg({mode: 'campaign', level: n, shape}); T.startMode();
   const G = T.G, d = G.def, tr = []; if (open) { d.target = 1e9; d.collect.forEach(c => c[1] = 1e6) } G.movesLeft = 1e6; let m = 0;
   while (!end && m < cap) { let b; if (Math.random() < skill) b = T.bestMove(); else { const ms = T.findMoves(); b = ms[Math.floor(Math.random() * ms.length)] }
    if (!b) break; await T.trySwap(...b); m++; if (T.busy) throw Error('stuck');
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const o = T.B[r][c], a = T.SHAPES[d.shape].m[r][c] === '#'; if (!!o !== a || o && (o.r !== r || o.c !== c)) throw Error('hole on level ' + n) }
    if (open) tr.push([G.score, d.collect.map(c => G.cnt[c[0]] || 0), G.stones]) }
   all.push(open ? tr : end ? m : 99) }
  out[n + ':' + shape] = all }
 return out }"""


async def run(jobs, games, cap, open_goals):
    from playwright.async_api import async_playwright
    res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome', args=['--mute-audio', '--no-sandbox'])
        q = asyncio.Queue()
        for i in range(0, len(jobs), 3):
            q.put_nowait(jobs[i:i + 3])

        async def worker():
            pg = await b.new_page()
            while not q.empty():
                part = q.get_nowait()
                await pg.goto('http://localhost:8099/jewel-tune.html#test')
                await pg.reload()
                res.update(await pg.evaluate(JS, [part, games, cap, SKILL, open_goals]))
            await pg.close()
        await asyncio.gather(worker(), worker())
        await b.close()
    return res


def med(a, q=.5):
    a = sorted(a)
    return a[min(len(a) - 1, max(0, round(q * (len(a) - 1))))]


def length(n):
    """moves the robot should need: gently longer, with an easier breather after every fifth level"""
    i = (n - 1) % 20
    return 9 + min(n, 20) * .20 + n * .022 + (i % 5) * .45


def share(n):
    """share of robot games that should be won"""
    i = (n - 1) % 20
    base = .99 if n <= 5 else .97 if n <= 10 else .93 - .20 * (n - 10) / 190
    return base - (.08 if n > 10 and i in (9, 19) else .03 if n > 10 and i % 5 == 4 else 0)


def kind(n):
    return 'score' if n <= 3 else ['score', 'collect', 'stones', 'mix', 'score'][((n - 1) % 20) % 5]


def page():
    html = (ROOT / 'games/play-something/index.html').read_text(encoding='utf-8')
    h = base64.b64decode(re.search(r'id="gd_jewel">([^<]+)<', html).group(1)).decode()
    PAGE.write_text(h.replace('var J3=(function(){', 'window.J3=undefined;(function(){return;', 1), encoding='utf-8')


def main():
    quick = len(sys.argv) > 1
    levels = list(range(1, 201)) if not quick else list(range(1, 201, 23))
    page()
    try:
        tr = asyncio.run(run([[n, 0, None] for n in levels], 14, 30, True))
        tuned = {}
        for n in levels:
            games, m = tr['%d:0' % n], length(n)
            at = lambda f, x: med([f(g[min(len(g) - 1, max(0, int(round(x)) - 1))]) for g in games])
            score = at(lambda s: s[0], m)
            k = kind(n)
            two = kind(n) in ('collect',)
            t = [0, max(5, round(score * (1 if k == 'score' else .5) / 500) * 5)]
            for c in range(len(games[0][0][1])):
                t.append(max(8, at(lambda s: s[1][c], m * (.86 if two else .9))))
            tuned[n] = t
        print('pass 1 done', flush=True)
        won = asyncio.run(run([[n, 0, [99] + tuned[n][1:]] for n in levels], 40, 60, False))
        for n in levels:
            a = won['%d:0' % n]
            tuned[n][0] = max(9, med(a, share(n)))
            print(n, kind(n), tuned[n], 'median', med(a), 'spread', med(a, .1), med(a, .9), flush=True)
        # awkward board shapes: how fast do points and gems come in next to the square?
        shapes = list(range(0, 51)) if not quick else [0, 7, 42, 41]
        sp = asyncio.run(run([[22, s, None] for s in shapes], 12, 18, True))
        rate = {s: med([g[-1][0] for g in sp['22:%d' % s]]) for s in shapes}
        cnt = {s: med([sum(g[-1][1]) for g in sp['22:%d' % s]]) for s in shapes}
        pace = [round(min(1, max(.12, min(rate[s] / rate[0], cnt[s] / cnt[0]))), 2) for s in shapes]
        print('pace', pace)
    finally:
        PAGE.unlink(missing_ok=True)
    if quick:
        return
    f = HERE / 'game.js'
    s = f.read_text(encoding='utf-8')
    s = re.sub(r'/\*TUNED\*/.*?/\*END\*/', lambda m: '/*TUNED*/' + json.dumps([tuned[n] for n in levels], separators=(',', ':')) + '/*END*/', s)
    s = re.sub(r'/\*PACE\*/.*?/\*END\*/', lambda m: '/*PACE*/' + json.dumps(pace, separators=(',', ':')) + '/*END*/', s)
    f.write_text(s, encoding='utf-8')


if __name__ == '__main__':
    main()
