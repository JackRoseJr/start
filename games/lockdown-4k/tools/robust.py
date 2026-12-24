import sys,json,time,base64
sys.path.insert(0,'/home/claude/work/tools'); import shot
from playwright.sync_api import sync_playwright
port=shot.serve(); U=f'http://127.0.0.1:{port}/games/lockdown-4k/index.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-background-networking','--disable-component-update'])
    def page(vp,q='?debug',block=None,seed=None,touch=False,dsf=1):
        c=b.new_context(viewport=vp,has_touch=touch,is_mobile=touch,device_scale_factor=dsf); p=c.new_page(); p.errs=[]; p.on('pageerror',lambda e:p.errs.append(str(e)[:200]))
        if block: p.route('**/gfx/**',lambda r:r.abort())
        if seed: p.add_init_script(seed)
        p.goto(U+q); return c,p
    save=lambda p,f: open(f,'wb').write(p.screenshot(type='jpeg',quality=85))
    # 1 seeding
    c,p=page({'width':1280,'height':720},'',seed="if(!localStorage.getItem('ashen-windows-v1'))localStorage.setItem('ashen-windows-v1',JSON.stringify({v:1,embers:77,settings:{look:'ember',music:0.2}}));localStorage.setItem('ashen-year-1','{\"a\":1}')")
    p.wait_for_timeout(9000); print('seed',p.evaluate("()=>{const a=JSON.parse(localStorage.getItem('ashen-windows-v1')),b=JSON.parse(localStorage.getItem('lockdown-4k-v1'));return [a.embers,a.settings.look,b.embers,b.settings.look,b.settings.music,localStorage.getItem('lockdown-4k-year')]}"),p.errs); save(p,'/home/claude/work/out/r_splash.jpg'); c.close()
    # 2 no art at all
    c,p=page({'width':1280,'height':720},block=True); p.wait_for_timeout(6000)
    p.evaluate(json.loads(open('/home/claude/work/tools/scenes.json').read())['s_pharmacy']['js'].join(['()=>{','}'])); p.wait_for_timeout(5000); save(p,'/home/claude/work/out/r_noart.jpg'); print('noart',p.evaluate("()=>[__ashen.Game.name,__ashen.Game.crashed]"),p.errs[:3]); c.close()
    # 3 older styles
    c,p=page({'width':1280,'height':720}); p.wait_for_function('()=>window.__ashen&&__ashen.Real.all',timeout=60000,polling=300)
    for lk in ('night','ember','classic','real'):
        p.evaluate("k=>{__ashen.Save.s.look=k}",lk); p.evaluate(json.loads(open('/home/claude/work/tools/scenes.json').read())['home_day']['js'].join(['()=>{','}'])); p.wait_for_timeout(3500); save(p,f'/home/claude/work/out/r_{lk}.jpg'); print(lk,p.evaluate("()=>[__ashen.Game.name,!!__ashen.Game.crashed,document.getElementById('c').width,__ashen.Render.S,Math.round(__ashen.Game.fps)]"),p.errs[:3]); p.errs.clear()
    c.close()
    # 4 phone
    c,p=page({'width':844,'height':390},touch=True,dsf=3); p.wait_for_function('()=>window.__ashen&&__ashen.Real.all',timeout=60000,polling=300)
    p.evaluate(json.loads(open('/home/claude/work/tools/scenes.json').read())['s_pharmacy']['js'].join(['()=>{','}'])); p.wait_for_timeout(5000); save(p,'/home/claude/work/out/r_phone.jpg'); print('phone',p.evaluate("()=>[__ashen.Game.name,!!__ashen.Game.crashed,document.getElementById('c').width,Math.round(__ashen.Game.fps),performance.memory&&Math.round(performance.memory.usedJSHeapSize/1e6)]"),p.errs[:3]); c.close()
    b.close()
