from shot import *
from PIL import Image
import sys,io
O='./games/elk-river-bandit-4k/img/'
K=sys.argv[1:] or ['raccoon','possum','cat','dog','crow','armadillo','mouse','bear','coyote','duck']
import os;os.makedirs(O,exist_ok=True)
b=B('/work/view/folk.html',960,720);b.p.wait_for_function('window.ok',timeout=60000);b.p.set_default_timeout(400000)
b.ev("o=>show(o)",dict(k='forest',i=13,q='high',o=dict(h=720),gaps=[[90,91]],x=22))
def shot():
    b.p.screenshot(path='/tmp/w/_p.png');return Image.open('/tmp/w/_p.png').convert('RGB')
T=[]
for k in K:
    b.ev("k=>folk(k,0)",k);a=shot().resize((640,480),Image.LANCZOS);a.save(O+f'hero-{k}.webp',quality=84,method=6)
    b.ev("k=>folk(k,1)",k);f=shot().crop((120,0,840,720)).resize((192,192),Image.LANCZOS);f.save(O+f'face-{k}.webp',quality=84,method=6);T.append((a,f));print(k,flush=True)
S=Image.new('RGB',(5*340,((len(T)+4)//5)*430))
for i,(a,f) in enumerate(T): S.paste(a.resize((340,255)),(i%5*340,i//5*430));S.paste(f.resize((170,170)),(i%5*340,i//5*430+256))
S.save('/tmp/w/port.jpg',quality=90);b.close()
