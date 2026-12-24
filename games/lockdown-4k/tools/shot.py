# usage: shot.py GAME_DIR OUTDIR WIDTH scenes...   (scenes from SC table, or all)
import sys, os, json, time, base64, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
ROOT='/home/claude/start'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def serve():
    h=functools.partial(H,directory=ROOT)
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h); threading.Thread(target=s.serve_forever,daemon=True).start(); return s.server_address[1]
INIT='''
window.__raf=[]; window.requestAnimationFrame=f=>{window.__raf.push(f);return window.__raf.length}; window.cancelAnimationFrame=()=>{};
let __s=1234567; Math.random=()=>{__s=(__s*1103515245+12345)&0x7fffffff;return __s/0x7fffffff};
'''
SC=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/scenes.json')) if os.path.exists(os.path.dirname(os.path.abspath(__file__))+'/scenes.json') else {}
class Runner:
    def __init__(s,game,width=1920,extra='',query='debug'):
        s.port=serve(); s.pw=sync_playwright().start()
        s.b=s.pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--allow-file-access-from-files','--font-render-hinting=none'])
        s.ctx=s.b.new_context(viewport={'width':width,'height':width*9//16},device_scale_factor=1)
        s.p=s.ctx.new_page(); s.err=[]
        s.p.on('pageerror',lambda e:s.err.append(str(e)[:300])); s.p.on('console',lambda m:s.err.append(m.text[:400]) if m.type in('error','warning') else None)
        s.p.add_init_script(INIT+extra)
        s.p.goto(f'http://127.0.0.1:{s.port}/games/{game}/index.html?{query}',wait_until='load'); (s.p.wait_for_function('()=>!window.__ashen||!window.__ashen.Real||!window.__ashen.Real.started||window.__ashen.Real.all',timeout=60000,polling=250), s.p.wait_for_timeout(300))
        s.p.evaluate("()=>{const A=window.__ashen; if(!A) return; A.Save.data.tutorialDone=true; A.Game.debug=false; window.__play=(n)=>{A.Game.rdt=1/60; for(let i=0;i<n;i++){A.Input.dev.main.conn=true; A.Game.update(1/60);} A.Game.alpha=1; for(let i=0;i<6;i++) A.Game.render();}; }")
    def ev(s,js,arg=None): return s.p.evaluate(js,arg)
    def step(s,n): s.p.evaluate('n=>window.__play(n)',n)
    def shot(s,path,q=88):
        d=s.p.evaluate("q=>document.getElementById('c').toDataURL('image/jpeg',q/100)",q); open(path,'wb').write(base64.b64decode(d.split(',')[1]))
    def close(s): s.b.close(); s.pw.stop()
if __name__=='__main__':
    game,out,w=sys.argv[1],sys.argv[2],int(sys.argv[3]); names=sys.argv[4:] or list(SC); os.makedirs(out,exist_ok=True)
    R=Runner(game,w)
    for n in names:
        sc=SC[n]; t=time.time()
        try:
            R.ev('()=>{'+sc['js']+'}'); R.step(sc.get('n',90))
            if sc.get('ms'): R.p.wait_for_timeout(sc['ms'])
            if sc.get('js2'): R.ev('()=>{'+sc['js2']+'}'); R.step(sc.get('n2',30))
            R.shot(f'{out}/{n}.jpg'); print(n,'ok',R.ev("()=>window.__ashen.Game.name+(window.__ashen.Game.crashed?' CRASHED':'')"),round(time.time()-t,1),'s')
        except Exception as e: print(n,'FAIL',str(e)[:300])
        if R.err: print('  errs:',R.err[:4]); R.err.clear()
    R.close()
