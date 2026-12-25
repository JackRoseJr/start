# Reads each kit game's own worlds and stages (names, words, plants, colours) out of the running page.
import json,sys
from playwright.sync_api import sync_playwright
G='/home/claude/start/games/'; out={}
def patch(dir,fn):
    s=open(G+dir+'/game.js',encoding='utf8').read(); r=fn(s); assert r!=s, dir; return r
P={'turf':('turf-war-rally',lambda s: s[:s.rstrip().rfind('})();')]+';window.__W=WORLDS;})();'),
   'off':('off-course-rally',lambda s: s.replace('addEventListener("DOMContentLoaded"','window.__W=$t;window.__C=Co_;addEventListener("DOMContentLoaded"',1)),
   'street':('street-illegal-rally',lambda s: s.replace('window.__game=nd;','window.__game=nd;window.__W=Hn;window.__L=LL_;',1))}
subs=json.loads(sys.argv[1]) if len(sys.argv)>1 else {}
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",args=["--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    for k,(d,fn) in P.items():
        src=patch(d,fn)
        for a,c in subs.items(): src=src.replace(a,c)
        pg=b.new_page(); pg.on('pageerror',lambda e:print(k,'ERR',str(e)[:160]))
        pg.route('**/%s/game.js*'%d,(lambda s:(lambda r:r.fulfill(body=s,content_type='text/javascript')))(src))
        pg.goto('http://localhost:8123/games/%s/index.html'%d); pg.wait_for_function('window.__W',timeout=60000)
        out[k]=json.loads(pg.evaluate("""()=>{const seen=new WeakSet(); const f=(k,v)=>{ if(typeof v==='function') return undefined; if(v&&v.isColor) return '#'+v.getHexString(); if(k==='src'||k==='real') return undefined; return v;};
          const tr=(o,d)=>{ if(d>9||o==null) return o==null?o:undefined; if(typeof o==='function') return undefined; if(typeof o!=='object') return o; if(o.isColor) return '#'+o.getHexString(); if(Array.isArray(o)) return o.slice(0,400).map(x=>tr(x,d+1)); const r={}; for(const k of Object.keys(o)){ if(k==='src'||k==='pts'||(k==='courses'&&d>2)) continue; let v; try{v=tr(o[k],d+1)}catch(e){} if(v!==undefined) r[k]=v;} return r;};
          return JSON.stringify({W:tr(window.__W,0),C:tr(window.__C||null,0),L:tr(window.__L||null,0)});}"""))
        print(k,len(json.dumps(out[k])))
        pg.close()
    b.close()
json.dump(out,open('/home/claude/work/out/kitmeta.json','w'))
