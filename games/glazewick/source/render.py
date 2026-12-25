from scenes import *
import traceback
def have(n): return os.path.exists(OUT+n+'.png')
def one(name,f,px,spp=40,d=(0,-1,.24),**k):
    if have(name): return
    reset(); f(**k); c,ce,e=fitcam(d,pad=1.06); studio(ce,e); render(name,px,px,spp,alpha=True)
def go(n,f):
    if have(n): return
    try: f()
    except Exception: traceback.print_exc()
for n,f in GEAR.items(): one(n,f,320 if n[:2]=='t_' else 900 if n[:4] in('snuf','damp','clin') else 480,40)
for i in range(12): one('bead%d'%i,lambda:bead(i),200)
one('dollop',dollop,240,d=(0,-.45,1))
for n,f in {**CREATURES,**OBJECTS}.items(): one('s_'+n,f,640,40,**(dict(rot=(0,0,.4)) if n in('tansy','bodge','quill') else {}))
for o in(0,1): one('kiln%d'%o,kiln,1100,40,open=o,rot=(0,0,-.25))
go('hide_night',lambda:shoot_title(True,3840,2160,16))
go('bench',lambda:(bench(),render('bench',2560,1440,16)))
for n in('garden','pond','rooftops'): go(n,lambda:(globals()[n](),render(n,3840,2160,12)))
for n in PAGES: go('id_'+n+'4k',lambda:(PAGES[n](),render('pg_'+n,1920,1080,18),idpass(n+'4k')))
go('hide_day',lambda:shoot_title(False,3840,2160,12))
print('ALLDONE',flush=True)
