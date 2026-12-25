import sys,json,base64,threading,functools,http.server,time
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
class B:
    def __init__(s,path,w=1280,h=720,errs=True,args=[]):
        srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start();s.port=srv.server_address[1]
        s.pw=sync_playwright().start();s.b=s.pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']+args)
        s.p=s.b.new_page(viewport={'width':w,'height':h},service_workers='block');s.err=[]
        s.p.on('pageerror',lambda e:print('PAGEERR',str(e)[:600],flush=True));s.p.on('console',lambda m:print('CON',m.type,m.text[:900],flush=True) if m.type in('error','warning') and errs and 'GPU stall' not in m.text and 'swiftshader' not in m.text.lower() else None)
        s.base=f'http://127.0.0.1:{s.port}'
        if path: s.p.goto(s.base+path)
    def ev(s,js,a=None): return s.p.evaluate(js,a)
    def save(s,out,sel='canvas',q=.92): d=s.ev("([s,q])=>document.querySelector(s).toDataURL('image/jpeg',q)",[sel,q]);open(out,'wb').write(base64.b64decode(d.split(',')[1]))
    def close(s): s.b.close();s.pw.stop()
