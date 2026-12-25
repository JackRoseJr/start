import sys,json,time,re;sys.path.insert(0,'./work/view')
from shot import *
class Game(B):
    def __init__(s,w=640,h=360,q='low',extra='',store=None):
        s.log=[]
        super().__init__(None,w,h)
        s.p.on('console',lambda m:s.log.append((m.type,m.text[:400])));s.p.on('pageerror',lambda e:s.log.append(('ERR',str(e)[:600])))
        src=open('./games/elk-river-bandit-4k/app.js',encoding='utf8').read();i=src.rindex('})();')
        s.p.route('**/elk-river-bandit-4k/app.js*',lambda r:r.fulfill(body=src[:i]+'window.E=s=>eval(s);'+src[i:],content_type='text/javascript'))
        s.p.route('**/sw.js',lambda r:r.abort());s.p.route('**/audio/*',lambda r:r.abort())
        s.p.set_default_timeout(300000)
        if getattr(s,'raf',None): s.p.add_init_script(s.raf)
        s.p.goto(s.base+'/start/games/elk-river-bandit-4k/index.html?gfx='+q+extra)
    def E(s,c): return s.p.evaluate('c=>window.E(c)',c)
    def ready(s,t=240): s.p.wait_for_function('()=>window.erb3d&&erb3d.now&&!erb3d.busy',timeout=t*1000)
    def problems(s): return [l for l in s.log if l[0] in('error','ERR','warning') and '404' not in l[1] and 'NonInd' not in l[1]]
class Still(Game):
    """the same game with its clock stopped: frames are drawn only when asked for"""
    def __init__(s,w,h,q='high',extra=''):
        s.raf="window.__q=[];window.requestAnimationFrame=f=>{window.__q.push(f);return window.__q.length};window.__t=performance.now();window.__step=(n,dt=16.7)=>{for(let i=0;i<n;i++){const q=window.__q;window.__q=[];window.__t+=dt;for(const f of q)f(window.__t)}}"
        Game.__init__(s,w,h,q,extra)
    def step(s,n=1,dt=16.7): s.p.evaluate("([n,d])=>window.__step(n,d)",[n,dt])
    def load(s,t=300):
        t0=time.time();s.step(1)
        while not s.p.evaluate("()=>!!(window.erb3d&&erb3d.now&&!erb3d.busy)"):
            s.p.wait_for_timeout(120);s.step(1)
            if time.time()-t0>t: raise Exception('stuck '+str(s.p.evaluate("()=>[erb3d&&erb3d.key,erb3d&&erb3d.loading,String(erb3d&&erb3d.err&&erb3d.err.stack)]")))
    def hud(s,on): s.p.evaluate("o=>{document.getElementById('c').style.visibility=o?'':'hidden';document.getElementById('gear').style.visibility=o?'':'hidden'}",on)
