# the things people carry: one small picture each -> spr/i_<id>.png, 10 x 10 units, seen from a little above
from props1 import *
import numpy as np
from PIL import Image, ImageDraw, ImageFont
LD='/home/claude/work/tx/lab/'; os.makedirs(LD,exist_ok=True)
FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FS='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def lab(t,bg,fg='#2a201a',sub='',w=384,h=192,band=None,pic=None,serif=True,frame=True):
    f=LD+str(abs(hash_((t,bg,fg,sub,w,h,band,pic,serif))))+'.png'; im=Image.new('RGB',(w,h),bg); d=ImageDraw.Draw(im)
    if band: d.rectangle((0,int(h*.30),w,int(h*.70)),fill=band)
    if frame: d.rectangle((7,7,w-8,h-8),outline=fg,width=4)
    s=10; 
    while s<120 and d.textlength(t,ImageFont.truetype(FS if serif else FB,s+2))<w*.44: s+=2      # only the front half of a tin is ever seen
    ft=ImageFont.truetype(FS if serif else FB,s); d.text((w/2,h*.5),t,font=ft,fill=fg if not band else '#f4ead2',anchor='mm')
    if sub: d.text((w/2,h*.80),sub,font=ImageFont.truetype(FB,18),fill=fg,anchor='mm')
    if pic: 
        x,y,r=w/2,h*.22,h*.13; d.ellipse((x-r,y-r,x+r,y+r),fill=pic); d.arc((x-r*1.6,y-r*1.6,x+r*1.6,y+r*1.6),200,340,fill=fg,width=4)
    a=np.asarray(im).astype(np.float32); r=np.random.default_rng(len(t)); n=r.random((h//24+2,w//24+2)); n=np.asarray(Image.fromarray((n*255).astype(np.uint8)).resize((w,h),Image.BICUBIC)).astype(np.float32)/255; a*=(.80+.28*n)[...,None]; Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f); return f
def hash_(x): 
    h=5381
    for c in repr(x): h=(h*33+ord(c))&0xffffffff
    return h
def pmat(f,rough=.6,metal=0):
    m=bpy.data.materials.new('lab'); m.use_nodes=True; n=m.node_tree.nodes; t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f); m.node_tree.links.new(t.outputs[0],n['Principled BSDF'].inputs['Base Color']); n['Principled BSDF'].inputs['Roughness'].default_value=rough; n['Principled BSDF'].inputs['Metallic'].default_value=metal; return m
def uvmesh(P,m,nx,nz,rot=(0,0,0),loc=(0,0,0)):
    vs=[P(i/(nx-1),j/(nz-1)) for j in range(nz) for i in range(nx)]; fs=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(nz-1) for i in range(nx-1)]; me=bpy.data.meshes.new('u'); me.from_pydata(vs,[],fs); u=me.uv_layers.new()
    for p in me.polygons:
        for li,vi in zip(p.loop_indices,p.vertices): u.data[li].uv=((vi%nx)/(nx-1),(vi//nx)/(nz-1))
    return link(me,m,loc,rot,True)
def wrapc(x,y,z,r,h,f,rough=.6,rot=(0,0,0)): return uvmesh(lambda u,v:(-math.cos(u*2*math.pi+math.pi/2)*r*-1*-1 if 0 else r*math.sin((u-.5)*2*math.pi),-r*math.cos((u-.5)*2*math.pi),v*h),pmat(f,rough),49,2,rot,(x,y,z))
def card(cx,cy,cz,w,h,f,rot=(0,0,0),rough=.7): return uvmesh(lambda u,v:((u-.5)*w,0,(v-.5)*h),pmat(f,rough),2,2,rot,(cx,cy,cz))
def flat(cx,cy,cz,w,d,f,rz=0,rough=.7): return uvmesh(lambda u,v:((u-.5)*w,(v-.5)*d,0),pmat(f,rough),2,2,(0,0,rz),(cx,cy,cz))
tinm=lambda:mat(None,(.72,.73,.74),metal=.95,rough=.28,dirt=.4,bump=.03,noise=.08)
def tin(x,y,r,h,f=None,z=0,rot=(0,0,0),lid=True):
    lathe(x,y,z,[(0,0),(r*.96,0),(r,.15),(r,h-.15),(r*.98,h),(r*.92,h),(r*.90,h-.28),(0,h-.28)],tinm(),40,rot); 
    if f: wrapc(x,y,z+h*.10,r*1.008,h*.80,f,.5,rot)
def jar(x,y,r,h,con,lidc=(.55,.12,.08),fill=.86,f=None,lidm=None):
    lathe(x,y,.15,[(0,.15),(r*.86,.15),(r*.9,.5),(r*.9,h*.74*fill),(0,h*.74*fill)],con,32); lathe(x,y,0,[(0,0),(r*.9,0),(r,.3),(r,h*.72),(r*.80,h*.84),(r*.80,h*.9)],mat(None,(.86,.93,.94),rough=.05,alpha=.24,dirt=0,bump=0),36); cyl(x,y,h*.86,r*.88,h*.14,lidm or paint(lidc,wear=.4),.15)
    if f: wrapc(x,y,h*.18,r*1.012,h*.42,f)
def bot(x,y,r,h,c,a=.5,liq=None,f=None,cap=(.12,.10,.09),neck=.34,corkm=None):
    if liq: lathe(x,y,.1,[(0,.1),(r*.88,.1),(r*.9,.4),(r*.9,h*.52),(0,h*.52)],liq,28)
    lathe(x,y,0,[(0,0),(r*.92,0),(r,.3),(r,h*.60),(r*.86,h*.68),(r*neck,h*.80),(r*neck,h*.93),(r*neck*1.2,h*.94),(r*neck*1.2,h*.97)],mat(None,c,rough=.06,alpha=a,dirt=0,bump=0),36); cyl(x,y,h*.93,r*neck*1.05,h*.09,corkm or paint(cap,wear=.2),.1)
    if f: wrapc(x,y,h*.12,r*1.012,h*.38,f)
def pbox(x,y,z,w,d,h,f,side,rz=0,topc=None): box(x,y,z,w,d,h,paint(side,wear=.2,bump=.03),.12,(0,0,rz)); a=math.radians(rz); card(x+math.sin(a)*(d/2+.03),y-math.cos(a)*(d/2+.03),z+h/2,w*.98,h*.97,f,(0,0,rz))
def sack(x,y,w,h,m,seed=1,tie=True):
    r=random.Random(seed); ph=[r.uniform(0,6) for _ in range(6)]
    def P(u,v): a=u*2*math.pi; s=(math.sin(min(1,v*1.25+.12)*math.pi*.98)**.42) if v<.72 else max(.24,(1-(v-.72)/.28*1.02))**.7*.86+(.12 if v>.93 else 0); q=1+.05*math.sin(a*3+ph[0]+v*4)+.035*math.sin(a*7+ph[1]-v*6)+(.10*math.sin(a*9+ph[2]) if v>.7 else 0); return (x+math.cos(a)*w/2*s*q,y+math.sin(a)*w/2*.86*s*q,v*h)
    grid(P,60,34,m); 
    if tie: tube([(x+math.cos(a)*w*.17,y+math.sin(a)*w*.155,h*.83) for a in[k*2*math.pi/14 for k in range(14)]],.16,cloth((.45,.36,.24)),True)
def pile(n,rad,h,mk,seed=1):
    r=random.Random(seed)
    for i in range(n): a=r.uniform(0,6.28); q=rad*math.sqrt(r.random()); mk(q*math.cos(a),q*.8*math.sin(a),h*(1-q/rad)*r.uniform(.3,1),r)
def coil(x,y,z,r,t,n,m,sq=.45): tube([(x+math.cos(a)*(r+.12*math.sin(a*3.7)),y+math.sin(a)*(r+.12*math.sin(a*3.7))*.9,z+t+a/(2*math.pi)*t*1.5) for a in[k*.42 for k in range(int(n*15))]],t,m)
def fold(x,y,z,w,d,h,n,m,rz=0): [box(x+random.uniform(-.12,.12),y,z+i*h/n,w,d,h/n*.96,m,h/n*.42,(0,0,rz+random.uniform(-1.5,1.5))) for i in range(n)]
hess=lambda:mat('t_wool',(1.30,1.02,.66),7,.95,bump=.9,dirt=.5)
woodr=lambda:rough_w((1.3,1.05,.8))
I={}
def it(s=1.0,rz=0,dz=0):
    def deco(fn): I[fn.__name__[1:]]=(fn,s,rz,dz); return fn
    return deco
@it()
def _can(): tin(-1.6,.8,2.1,5.6,lab('BEANS','#c8452e','#f6e8c8',band='#8c2318',pic='#e8c050')); tin(2.0,-.6,2.1,5.2,lab('PEAS','#3f7a4a','#f2ead0',band='#24502f',pic='#a8c860'))
@it()
def _raw(): _carrot(); [ball(-2.2,1.2,1.6,1.7,mat(None,(.42,.12,.24),rough=.5,bump=.2),(1,1,.92))]; tube([(-2.2,1.2,3),(-2.6,1.3,5),(-3.6,1.2,6.4)],.22,mat(None,(.34,.42,.14))); ball(1.8,1.8,1.5,1.55,mat('Ground055S',(1.5,1.05,.62),12,.9),(1.2,1,.9))
@it()
def _soup(): lathe(0,0,0,[(0,.2),(1.8,0),(2.0,.4),(3.6,2.4),(3.9,3.2),(3.65,3.2),(3.3,2.5),(0,2.5)],mat(None,(.78,.74,.66),rough=.25,dirt=.3,bump=.03),48); cyl(0,0,2.5,3.36,.16,mat(None,(.62,.28,.08),rough=.12,dirt=0,bump=.1),.05); pile(9,2.4,.1,lambda x,y,z,r:ball(x,y,2.72,r.uniform(.24,.46),mat(None,r.choice([(.85,.36,.08),(.86,.74,.42),(.30,.44,.14)]),rough=.3),(1,1,.5))); tube([(2.2,-1.2,2.9),(4.6,-1.9,4.6)],.22,steel()); 
@it()
def _egg(): [ball(x,y,1.35,1.5,mat(None,c,rough=.45,bump=.05,noise=.1,dirt=.2),(.82,.82,1.05),(q,20,0)) for x,y,c,q in((-1.7,.4,(.90,.84,.74),16),(1.5,-.5,(.84,.76,.64),-22),(.2,2.2,(.93,.90,.84),5))]; [tube([(math.cos(a)*r,math.sin(a)*r*.8,.2+k*.16),(math.cos(a+.7)*(r+.5),math.sin(a+.7)*(r+.4)*.8,.4+k*.2),(math.cos(a+1.4)*r,math.sin(a+1.4)*r*.8,.2+k*.16)],.09,mat(None,(.62,.48,.26),rough=.9)) for k in range(5) for a,r in[(random.uniform(0,6.3),random.uniform(2.6,3.9)) for _ in range(9)]]
@it()
def _water(): bot(0,0,2.2,8.6,(.70,.88,.95),.34,mat(None,(.42,.68,.80),rough=.05,alpha=.6,dirt=0,bump=0),lab('WATER','#e8f0f4','#1c5a80',serif=False),(.12,.34,.60),.42)
@it()
def _dirty(): bot(0,0,2.2,8.4,(.66,.70,.58),.40,mat(None,(.34,.30,.16),rough=.1,alpha=.85,dirt=0,bump=0),None,(.40,.30,.20),.42)
@it(.92)
def _fuel(): r=paint((.55,.09,.06),wear=1.2); box(-.3,0,0,6,2.6,7,r,.8); [box(-.3+s*.0,-1.36,1,4.4,.2,.5,r,.1,(0,s*45,0)) for s in(-1,1)]; box(-.3,-1.38,3,4.6,.16,.45,r,.1,(0,48,0)); box(-.3,-1.38,3,4.6,.16,.45,r,.1,(0,-48,0)); [box(-1.8+i*1.5,0,7,.55,1.8,1.0,r,.2) for i in range(3)]; box(-.3,0,7.8,4.2,.6,.5,r,.2); cyl(2.3,0,6.9,.75,1.0,steel()); 
@it()
def _wood(): [cyl(x,y,z,r,8,rough_w((1.1,.86,.62)),.1,(90+q,0,72+p),18) for x,y,z,r,q,p in((-1.6,0,-2.5,1.35,0,0),(1.5,.3,-2.6,1.25,0,6),(0,.2,-.4,1.3,0,-5))]; [cyl(x,y,z,r*.93,.1,mat('oak',(1.5,1.1,.7),6,.8),0,(90,0,72),18) for x,y,z,r in((-2.84,-3.86,1.38,1.3),)] if 0 else None
@it()
def _parts(): lathe(-1.4,.6,0,[(.9,0),(2.4,0),(2.4,.9),(.9,.9),(.9,0)],steel(),36); [box(-1.4+math.cos(a)*2.6,.6+math.sin(a)*2.6,0,.9,.9,.9,steel(),.15,(0,0,math.degrees(a))) for a in[k*math.pi/5 for k in range(10)]]; cyl(2.2,-.6,0,.9,.9,brass(),.1,seg=6); cyl(2.6,1.8,0,.55,2.6,iron(),.1); cyl(2.6,1.8,2.4,1,.7,iron(),.1,seg=6); lathe(.8,-2.6,0,[(.5,0),(1.2,0),(1.2,.25),(.5,.25),(.5,0)],steel())
@it()
def _cloth(): fold(0,0,0,6.4,5,1.5,3,cloth((.42,.20,.18)),8); fold(.1,.1,1.5,6,4.8,1.2,2,cloth((.52,.48,.38)),4); fold(-.1,0,2.7,5.7,4.6,1.2,2,cloth((.20,.28,.36)),11)
@it()
def _herbs():
    r=random.Random(3)
    for i in range(15):
        a=r.uniform(-.55,.55); x1,z1=math.sin(a)*5,4+math.cos(a)*3.6; y=r.uniform(-.7,.7); tube([(a*.8,y*.3,0),(a*1.4,y*.6,2.2),(x1*.8,y,z1)],.09,mat(None,(.26,.34,.12)))
        for k in range(7): q=.35+k*.1; ball(a*1.4+(x1*.8-a*1.4)*q+r.uniform(-.35,.35),y+r.uniform(-.3,.3),2.2+(z1-2.2)*q,.5,mat(None,(r.uniform(.14,.26),r.uniform(.30,.44),r.uniform(.08,.16)),rough=.7),(1,.3,.55),(0,r.uniform(-60,60),0),8)
    tube([(math.cos(a)*.95,math.sin(a)*.7,1.6) for a in[k*.6 for k in range(11)]],.2,cloth((.55,.44,.28)),True)
@it()
def _tea(): lathe(-.4,0,0,[(0,.1),(1.7,0),(2.3,.4),(2.6,3.6),(2.75,4),(2.5,4),(2.35,3.5),(0,3.5)],mat(None,(.86,.85,.80),rough=.2,dirt=.15,bump=0),44); cyl(-.4,0,3.45,2.36,.1,mat(None,(.44,.17,.035),rough=.06,dirt=0,bump=0),0); tube([(2.0,0,3.3),(3.7,0,3.1),(3.7,0,1.3),(2.0,0,1)],.3,mat(None,(.86,.85,.80),rough=.2,bump=0)); [ball(-.4+math.sin(k)*.7,0,5+k*1.0,.8+k*.12,mat(None,(1,1,1),alpha=.10,dirt=0,bump=0)) for k in range(3)]
@it()
def _meds(): jar(-1.3,.5,1.8,5.4,mat(None,(.90,.88,.80),rough=.6),(.9,.9,.88),.8,lab('Rx','#f4f2ea','#a82820')); pile(6,1.9,.1,lambda x,y,z,r:ball(x+2.6,y-1.4,.4,.55,mat(None,r.choice([(.86,.24,.20),(.92,.90,.84)]),rough=.3,bump=0),(1.5,.8,.8),(0,0,r.uniform(0,180))))
@it()
def _bandage(): w=mat('t_wool',(2.0,1.94,1.8),12,.95,bump=.4,dirt=.2); lathe(-1.2,.3,0,[(.4,0),(2.4,0),(2.45,.2),(2.45,3.6),(2.4,3.8),(.4,3.8)],w,44); [lathe(-1.2,.3,3.82,[(r,0),(r+.1,.05),(r+.2,0)],mat(None,(.7,.68,.62))) for r in(.8,1.3,1.8)]; cyl(2.6,-.4,-1.0,1.6,3.6,w,.2,(90,0,30)); grid(lambda u,v:(1.2+u*3.2-v*.6,-2.4+v*1.4,.12+.1*math.sin(u*5)),10,4,w,thick=.08)
@it()
def _antibio(): pbox(-.8,.8,0,4.6,1.8,5.4,lab('PENICILLIN','#e8ecee','#1c4a7a','500 mg',band='#1f5c94',serif=False),(.78,.80,.80),6); bot(2.9,-1.2,.9,3.4,(.42,.20,.06),.75,mat(None,(.88,.86,.80)),None,(.74,.74,.76),.6)
@it()
def _syrup(): bot(-.8,0,1.9,8,(.32,.13,.04),.74,mat(None,(.30,.05,.03),rough=.1),lab('SYRUP','#efe2c4','#6a2418','for coughs'),(.88,.86,.80),.44); tube([(2.2,-1.6,.5),(4.6,-2.2,.9)],.18,steel()); ball(1.6,-1.4,.5,.95,steel(),(1.3,.9,.4))
@it()
def _battery(): [(cyl(x,y,0,1.35,5.4,paint(c,wear=.1,rough=.3),.12),cyl(x,y,4.2,1.37,1.25,brass(),.12),cyl(x,y,5.4,.5,.5,steel(),.1)) for x,y,c in((-1.5,.5,(.05,.05,.06)),(1.7,-.4,(.05,.05,.06)))]; [wrapc(x,y,.7,1.375,2.6,lab('VOLTA','#1c1c20','#e8a030',serif=False,frame=False),.35) for x,y in((-1.5,.5),(1.7,-.4))]
@it()
def _matches(): pbox(0,.6,0,6.6,4.4,1.7,lab('SWALLOW','#d8a838','#7a1c14',band='#b83a22'),(.36,.24,.16),12); flat(.0,.55,1.73,6.4,4.2,lab('SWALLOW','#d8a838','#7a1c14','safety matches',band='#b83a22',w=384,h=256),12); [(box(x,-3.0+i*.25,.05+i*.1,4.2,.3,.3,mat('oak',(1.9,1.5,1.05),8,.8),.03,(0,0,a)),ball(x+math.cos(math.radians(a))*2.1,-3.0+i*.25+math.sin(math.radians(a))*2.1,.22+i*.1,.32,mat(None,(.55,.05,.04),rough=.8),(1.3,1,1))) for i,(x,a) in enumerate(((-1,8),(.4,-14),(1.2,24)))]
@it()
def _candle(): lathe(0,0,0,[(0,0),(3.2,0),(3.6,.7),(3.4,.75),(3.0,.3),(0,.3)],brass(),40); tube([(3.3,0,.6),(4.7,0,.9),(4.6,0,2),(3.3,0,1.6)],.22,brass()); lathe(0,0,.3,[(0,0),(1.1,0),(1.05,5.0),(.8,5.2),(.3,5.0),(0,5.0)],mat(None,(.93,.88,.74),rough=.35,bump=.1,dirt=.1),24); [ball(math.cos(a)*1.05,math.sin(a)*1.05,z,.24,mat(None,(.93,.88,.74),rough=.35),(1,1,2.6)) for a,z in((-1.2,4.4),(-2.2,3.9),(-.4,4.6))]; tube([(0,0,5.2),(.1,0,5.9)],.1,mat(None,(.05,.04,.04))); ball(.1,0,6.9,.62,mat(None,(1,.72,.25),emit=(1,.62,.18),es=2.2),(.8,.8,1.75))
@it()
def _bottle(): bot(0,0,1.9,9.2,(.12,.30,.16),.62,None,lab('BREWERY','#d8ccaa','#3a2a1a'),neck=.36,corkm=mat('Ground055S',(1.3,.95,.6),5,.9))
@it()
def _brick(): b=mat('w_sandstone',(.72,.32,.20),14,.95,bump=.7); box(0,0,0,7.2,3.6,2.7,b,.35,(0,0,24),jit=.1); pile(8,4,.1,lambda x,y,z,r:rock(x,y-1.5,.2,r.uniform(.2,.45),b,seed=r.randrange(99)))
@it(.95)
def _pan(): lathe(-1,0,0,[(0,.2),(2.9,.1),(3.3,.5),(3.8,1.9),(3.6,1.9),(3.1,.6),(0,.45)],iron((.10,.10,.11)),48); box(4.4,-1.2,1.3,4.4,.9,.45,iron((.12,.11,.11)),.18,(0,-8,-15)); lathe(6.1,-1.66,1.55,[(.2,0),(.5,0),(.5,.3),(.2,.3)],iron((.14,.13,.13)),16)
@it()
def _book(): c=mat('Leather012' if 'Leather012' in T else 't_wool',(.9,.24,.18),20,.6,bump=.3); box(0,0,0,5.6,7,.3,c,.12,(0,0,24)); box(.1,-.05,.3,5.2,6.6,1.3,paper((.9,.84,.7)),.08,(0,0,24)); box(0,0,1.6,5.6,7,.3,c,.12,(0,0,24)); a=math.radians(24); cyl(-2.8*math.cos(a),-2.8*math.sin(a),-2.55,1.0,7,c,.1,(90,0,24)); flat(.1,0,1.93,3.6,4.4,lab('POEMS','#7a2018','#d8b060','',w=256,h=320),24)
@it()
def _toy(): m=paint((.66,.12,.09),wear=.7,rough=.3); y=paint((.86,.64,.14),wear=.6,rough=.3); box(0,0,2.0,3.2,2.2,3.0,m,.4); ball(0,0,6.1,1.35,y,(1,.9,1)); [ball(s*.5,-1.2,6.3,.24,mat(None,(.03,.03,.03),rough=.1)) for s in(-1,1)]; [box(s*.85,-.2,0,1.1,1.9,2.1,mat(None,(.12,.22,.42),rough=.35),.3) for s in(-1,1)]; [box(s*2.1,-.3,2.6,.7,.9,2.4,y,.3,(0,s*16,0)) for s in(-1,1)]; tube([(0,1.2,3.6),(0,2.4,3.6)],.2,brass()); [lathe(s*.7+.9,2.6,3.6,[(.3,-.12),(.7,-.12),(.7,.12),(.3,.12)],brass(),20,(90,0,0)) for s in(-1,1)]; card(0,-1.13,3.6,2.2,1.6,lab('TIN','#e8c040','#7a1c14',w=128,h=96)); cyl(0,0,7.3,.7,.5,m,.15)
@it()
def _coat(): fold(0,0,0,7,5.4,2.6,3,cloth((.36,.24,.15)),10); fold(.2,0,2.6,6.4,5,1.6,2,cloth((.42,.30,.19)),7); tube([(-2.4,-2.7,3.8),(-1,-3.0,4.4),(1.4,-2.8,4.2),(3,-2.2,3.9)],.7,cloth((.55,.42,.28))); [knob(x,-2.75,3.1,.28,mat(None,(.12,.08,.05),rough=.3)) for x in(-1.4,.2,1.8)]
@it()
def _musicbox(): w=walnut((1.3,.7,.5)); box(0,0,0,6.4,4.4,2.6,w,.25); box(0,2.3,2.6,6.4,.35,3.8,w,.15,(-18,0,0)); box(0,.05,2.4,5.6,3.6,.3,cloth((.42,.08,.12)),.1); cyl(-.4,-.1,1.4,.7,3.4,brass(),.1,(0,90,0)); tube([(3.2,-.4,1.3),(4.4,-.4,1.3),(4.4,-.4,2.6)],.16,brass()); ball(4.4,-.4,2.9,.36,mat(None,(.86,.80,.66),rough=.3)); lathe(1.2,0,2.7,[(0,0),(1.0,.1),(.2,1.0),(.25,1.6),(0,1.8)],mat(None,(.93,.80,.82),rough=.5),16); ball(1.2,0,4.75,.32,mat(None,(.86,.68,.56)))
@it()
def _keepsake(): lathe(0,0,.2,[(0,0),(2.2,0),(2.6,.3),(2.6,.8),(2.2,1.1),(0,1.1)],brass(),44,(12,0,0)); card(0,-.4,1.4,3,3,lab('','#e8dcc0','#8a5a34',w=128,h=128,pic='#c89878',frame=False),(-78,0,0)) if 0 else None; ball(0,-.05,1.25,1.7,mat(None,(.90,.86,.76),rough=.15),(1,1,.12),(12,0,0)); tube([(2.4,.4,1),(3.8,1.6,.3),(3.0,3.2,.2),(.4,3.4,.2),(-2.6,2.9,.2),(-3.8,1,.2)],.13,brass()); ball(0,-.1,1.42,.8,mat(None,(.42,.27,.20),rough=.4),(1,1.2,.14),(12,0,0))
I['keep']=(I['keepsake'][0],1.,0,0)
@it(.84)
def _crate(): p=plank((2.0,1.55,1.15)); q=plank((1.6,1.2,.9)); [box(0,-2.6,.2+i*1.9,8,.5,1.75,p,.12) for i in range(3)]; box(0,0,0,7.8,5.2,5.6,mat(None,(.2,.14,.09),dirt=0)); [box(4.0,0,.2+i*1.9,.5,5.2,1.75,p,.12) for i in range(3)]; [box(0,-2.1+i*1.45,5.6,8.2,1.3,.45,p,.1) for i in range(4)]; [box(s*3.6,-2.95,0,.9,.4,5.8,q,.1) for s in(-1,1)]; box(0,-2.95,2.5,8.2,.35,.9,q,.1,(0,32,0))
@it()
def _flour(): sack(0,0,6,8.4,hess(),2); card(0,-2.66,3.1,3.6,2.6,lab('FLOUR','#d6c49c','#4a3420',frame=False),(-4,0,0))
@it()
def _bread(): ball(0,0,1.7,2.6,mat('Ground055S',(1.35,.80,.40),16,.85,bump=.5,dirt=.2),(1.55,.95,.78),(0,0,14)); [box(-2+i*1.35,-.4,3.3-abs(i-1.5)*.22,.35,2.6,.28,mat(None,(.86,.70,.46),rough=.9),.12,(0,0,34)) for i in range(4)]; pile(12,4.6,.05,lambda x,y,z,r:ball(x,y-1,.1,r.uniform(.07,.16),mat(None,(.72,.50,.26)))) 
@it()
def _salt(): cyl(0,0,0,2.2,6.6,paint((.12,.20,.38),wear=.3,rough=.5),.15); wrapc(0,0,.6,2.215,5.4,lab('SALT','#e6e2d4','#1c3a6a',band='#1c3a6a',serif=False),.7); cyl(0,0,6.5,2.24,.3,tinm(),.1); box(.7,-.2,6.75,1.2,.9,.1,tinm(),.02,(0,-24,0)); pile(26,1.6,.35,lambda x,y,z,r:box(x+2.8,y-2.4,z*.8,.22,.22,.22,mat(None,(.95,.95,.96),rough=.2,dirt=0),.02,(0,0,r.uniform(0,90)))) 
@it()
def _jam(): jar(0,0,2.5,6.6,mat(None,(.50,.03,.05),rough=.12,bump=.1),f=lab('PLUM','#f2ead2','#5a1430','preserves'),lidm=cloth((.55,.14,.16)))
@it()
def _coffee(): tin(0,0,2.5,6.6,lab('COFFEE','#7a2a16','#f0d8a0',band='#3c160c',pic='#d8a848')); pile(12,2,.2,lambda x,y,z,r:ball(x+1.4,y-3.4,.3,.42,mat(None,(.16,.07,.03),rough=.3),(1.35,.9,.6),(0,0,r.uniform(0,180)))) 
@it()
def _choc(): b=mat(None,(.19,.075,.035),rough=.28,dirt=.1,bump=.03); box(0,0,0,7.4,4,.45,b,.1,(0,0,16)); a=math.radians(16); [box(math.cos(a)*x-math.sin(a)*y,math.sin(a)*x+math.cos(a)*y,.42,1.55,1.55,.4,b,.2,(0,0,16)) for x in(-2.8,-1,.8) for y in(-.95,.95)]; box(2.2,.65,-.1,3.4,4.3,1.1,mat(None,(.70,.70,.72),metal=.9,rough=.3,bump=.6),.25,(0,0,16)); box(2.6,.75,-.2,2.8,4.5,1.25,paint((.50,.08,.10),wear=.05),.2,(0,0,16))
@it()
def _soap(): ball(0,0,.95,2.6,mat(None,(.86,.78,.58),rough=.32,bump=.05,dirt=.1),(1.25,.82,.42),(0,0,14)); flat(0,-.05,1.98,3.2,1.4,lab('SAVON','#dcc894','#a88c50',frame=False,w=192,h=84),14); [ball(x,y,z,r,mat(None,(.9,.95,1),alpha=.22,rough=.03,dirt=0,bump=0)) for x,y,z,r in((2.9,-1.6,.6,.6),(3.7,-.7,.4,.4),(2.3,-2.3,.35,.35),(-2.8,-1.6,.5,.5),(3.3,-1.5,1.4,.34))]
@it()
def _painkill(): jar(-1.0,.4,1.7,4.8,mat(None,(.93,.92,.88),rough=.5),(.86,.86,.86),.8,lab('CODEINE','#f2efe4','#1c6a4a',band='#1c6a4a',serif=False)); pile(7,1.7,.1,lambda x,y,z,r:cyl(x+2.5,y-1.5,.05,.55,.3,mat(None,(.94,.93,.90),rough=.6),.1)) 
@it()
def _vitamins(): jar(-.8,.3,1.9,5.6,mat(None,(.86,.46,.08),rough=.3),(.86,.80,.20),.8,lab('VITA-C','#f6e8b0','#b84a10',pic='#e88a20',serif=False)); pile(6,1.6,.1,lambda x,y,z,r:ball(x+2.8,y-1.5,.4,.5,mat(None,(.92,.52,.10),rough=.25),(1,1,.7))) 
@it()
def _blanket(): fold(0,0,0,7.4,5.4,4.2,4,cloth((.40,.32,.24)),9); [box(0,-2.76,.2+i*1.05,7.2,.12,.32,cloth((.62,.16,.12)),.04,(0,0,9)) for i in range(4)] if 0 else None; box(-1.8,-.3,4.2,.9,5.5,.1,cloth((.58,.16,.12)),.04,(0,0,9)); box(1.8,.3,4.2,.9,5.5,.1,cloth((.58,.16,.12)),.04,(0,0,9))
@it()
def _clatter(): jar(0,0,2.4,6.4,mat(None,(.4,.4,.4),alpha=.02),(.35,.35,.36),.1); pile(24,1.7,2.4,lambda x,y,z,r:cyl(x,y,.4+z,r.uniform(.3,.55),.35,r.choice([steel(),brass(),rusty()]),.05,(r.uniform(0,90),r.uniform(0,90),0),8)); tube([(-2.1,0,5.6),(-2.6,-.4,8.2),(1.6,-.4,8.8),(2.1,0,5.6)],.13,cloth((.5,.4,.26)))
@it()
def _rope(): coil(0,0,0,2.9,.42,4.6,cloth((.62,.48,.30),6)); tube([(3.1,0,1.2),(4.4,-1.4,.6),(3.2,-3.2,.42),(.8,-3.9,.42)],.42,cloth((.62,.48,.30),6))
@it()
def _seeds(): card(-1.4,.6,3.3,4.6,6.4,lab('CARROT','#ede2c0','#2c5a2c','grow in spring',w=230,h=320,pic='#e07820'),(-12,-8,0)); card(1.4,-.2,3.0,4.4,6.0,lab('BEET','#ede2c0','#6a1c3a','sow early',w=230,h=320,pic='#8a1c40'),(-12,10,0)); pile(14,1.9,.1,lambda x,y,z,r:ball(x+.6,y-3,.14,.2,mat(None,(.36,.24,.12)),(1.4,.9,.7),(0,0,r.uniform(0,180)))) 
@it()
def _harmonica(): box(0,0,.3,8,2.4,1.1,steel((.7,.72,.74)),.4,(0,0,16)); box(0,0,.65,8.2,2.2,.4,paint((.42,.07,.05)),.05,(0,0,16)); a=math.radians(16); [box(math.cos(a)*x+math.sin(a)*1.13,math.sin(a)*x-math.cos(a)*1.13,.68,.42,.12,.34,mat(None,(.02,.02,.02)),0,(0,0,16)) for x in[-3.2+i*.72 for i in range(10)]]; flat(0,0,1.43,4.4,1.1,lab('ECHO','#c8c8c4','#3a3a3a',w=256,h=64,frame=False),16,.3)
def sackitem(t,c,m2=None,k=2):
    sack(0,0,6,7.4,hess(),k); card(0,-2.72,2.9,3.8,2.4,lab(t,'#d2be94','#4a3420',frame=False),(-4,0,0))
    if m2: pile(22,1.8,.5,lambda x,y,z,r:ball(x+2.6,y-2.8,z*.7+.1,.27,m2,(1.5,.9,.8),(0,0,r.uniform(0,180))))
@it()
def _rice(): sackitem('RICE',0,mat(None,(.93,.91,.84),rough=.5),4)
@it()
def _beans(): sackitem('BEANS',0,mat(None,(.44,.13,.08),rough=.3),5)
@it()
def _oats(): cyl(0,0,0,2.5,7,paint((.80,.70,.50),wear=.1),.15); wrapc(0,0,.4,2.515,6,lab('OATS','#e8d8ac','#7a3014','rolled',band='#a8481c'),.8); cyl(0,0,6.9,2.55,.5,paint((.55,.16,.08),wear=.2),.15)
@it()
def _potato(): m=mat('Ground055S',(1.45,1.0,.60),12,.92,bump=.5); [ball(x,y,z,r,m,(1.35,1,.88),(0,q,q*3)) for x,y,z,r,q in((-2,.6,1.4,1.7,10),(1.6,.8,1.4,1.6,-24),(-.2,-1.4,1.3,1.5,40),(.1,.7,3.4,1.5,15))]
@it()
def _onion(): m=mat(None,(.70,.36,.12),rough=.28,bump=.1,noise=.4); [(ball(x,y,1.7,1.9,m,(1,1,.86)),lathe(x,y,3.0,[(.7,0),(.25,.6),(.2,1.7),(0,1.8)],mat(None,(.62,.44,.22),rough=.8),12)) for x,y in((-1.9,.6),(1.7,-.6))]
@it()
def _carrot(): [(lathe(x,y,.8,[(0,0),(.25,.2),(.85,3.6),(1.0,5.2),(.7,5.8),(0,5.8)],mat(None,(.88,.36,.06),rough=.5,bump=.35,noise=.3),20,(84,0,rz)),[tube([(x+math.sin(math.radians(rz))*5.9,y-math.cos(math.radians(rz))*5.9,1.0),(x+math.sin(math.radians(rz+q))*7.6,y-math.cos(math.radians(rz+q))*7.6,1.6)],.16,mat(None,(.20,.40,.10))) for q in(-9,-3,4,10)]) for x,y,rz in((-3.6,-1.2,74),(-3.4,-2.6,86))]
@it()
def _apple(): [(ball(x,y,1.7,1.85,mat(None,c,rough=.3,bump=.15,noise=.35),(1,1,.9)),tube([(x,y,3.1),(x+.3,y,4.1)],.12,mat(None,(.22,.14,.08)))) for x,y,c in((-1.8,.6,(.62,.10,.07)),(1.8,-.4,(.66,.34,.08)))]
@it()
def _honey(): jar(0,0,2.5,6.2,mat(None,(.86,.46,.05),rough=.06,bump=0),(.80,.62,.16),.92,lab('HONEY','#f6e6b0','#7a4a10',pic='#e8a020'))
@it()
def _sugar(): pbox(0,.5,0,5,3,6.6,lab('SUGAR','#e6eaf0','#2a5a9a',band='#2a5a9a',w=250,h=330,serif=False),(.74,.78,.84),8); [box(x,y,z,.95,.95,.95,mat(None,(.96,.96,.95),rough=.6,bump=.3),.08,(0,0,q)) for x,y,z,q in((2.6,-2.4,0,10),(3.7,-1.8,0,40),(3.1,-2.1,.95,25))]
@it()
def _lard(): fold(0,0,0,6.2,4.4,2.4,1,mat(None,(.92,.89,.80),rough=.35,bump=.05),12); box(0,0,-.05,6.5,4.7,1.2,paper((.86,.80,.66)),.2,(0,0,12)); tube([(-3.2,-.6,1.3),(0,-.1,2.5),(3.2,.7,1.3)],.13,cloth((.5,.38,.24)))
@it()
def _sardines(): box(0,0,0,7.4,4.8,1.5,tinm(),.7,(0,0,14)); flat(0,0,1.54,6,3.6,lab('SARDINES','#e8c040','#1c3a6a',band='#1c4a80',w=384,h=230),14,.35); tube([(2.6,-1.4,1.7),(3.6,-1.8,2.3)],.14,tinm())
@it()
def _crackers(): m=mat('Ground055S',(1.5,1.12,.66),9,.9,bump=.4); [box(-.6+i*.3,0,.2+i*.62,4.6,4.6,.5,m,.12,(0,0,10+i*5)) for i in range(5)]; [cyl(-.6+1.2+x*1.3,y*1.3,3.28,.13,.08,mat(None,(.36,.22,.1)),0,seg=8) for x in(-1,0,1) for y in(-1,0,1)]
@it()
def _biscuit(): m=mat('Ground055S',(1.45,.95,.50),9,.9,bump=.5); [cyl(x,y,z,2.0,.6,m,.22) for x,y,z in((-1.2,.4,0),(-1.0,.5,.62),(-1.3,.3,1.24),(-1.1,.4,1.86))]; cyl(2.2,-1,-.9,2.0,.6,m,.22,(64,0,30)); pile(9,1.6,.05,lambda x,y,z,r:ball(x+.6,y-2.9,.1,.13,m))
@it()
def _driedfruit(): lathe(0,0,0,[(0,.1),(2.4,0),(3.6,1.6),(3.5,1.7),(2.4,.4),(0,.4)],oak((.9,.7,.5)),40); pile(30,2.8,1.7,lambda x,y,z,r:ball(x,y,.9+z,.62,mat(None,r.choice([(.42,.14,.05),(.76,.36,.07),(.26,.07,.07)]),rough=.45,bump=.4),(1.2,.9,.6),(0,0,r.uniform(0,180))))
@it()
def _cheese(): m=mat(None,(.88,.66,.22),rough=.45,bump=.15,noise=.08); poly([(-3.8,0),(3.8,0),(3.8,3.2),(-3.8,3.2)],4.6,m,-2.3,.15) if 0 else None; me=grid(lambda u,v:((u-.5)*0,0,0),2,2,m) if 0 else None; bmw=bpy.data.meshes.new('w'); bmw.from_pydata([(-4,-1.6,0),(3.4,-2.6,0),(3.0,2.4,0),(-4,-1.6,3.4),(3.4,-2.6,3.4),(3.0,2.4,3.4)],[],[(0,2,1),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)]); bev(link(bmw,m),.15); [ball(x,-1.6-(x+4)*.135,z,r,mat(None,(.70,.48,.14),rough=.5),(1,.3,1)) for x,z,r in((-1,1.2,.5),(1.2,2.2,.65),(2.2,.9,.4),(-.2,2.6,.32))]; box(3.35,0,-.02,.35,5.2,3.45,mat(None,(.62,.20,.08),rough=.4),.1,(0,0,4))
@it()
def _sausage(): m=mat(None,(.44,.12,.07),rough=.3,bump=.25,noise=.35); [(tube([(x0,y0,.95),((x0+x1)/2,(y0+y1)/2-.9,.95),(x1,y1,.95)],.95,m),ball(x0,y0,.95,.3,m),ball(x1,y1,.95,.3,m)) for x0,y0,x1,y1 in((-4,.8,3.6,1.8),(-3.4,-1.4,3.8,-.6))]; tube([(3.6,1.8,.95),(4.6,1.2,1.2),(3.8,-.6,.95)],.12,cloth((.6,.48,.3)))
@it()
def _milk(): tin(-1.2,.4,2.0,4.6,lab('MILK','#e8eef4','#1c4a8a',band='#1c4a8a')); tin(2.4,-1.0,1.7,3.8,lab('MILK','#e8eef4','#1c4a8a',band='#1c4a8a'))
@it()
def _cocoa(): tin(0,0,2.4,6.4,lab('COCOA','#5a2a14','#f0d49a',band='#8a3a18',pic='#c07a30')); cyl(0,0,6.2,2.5,.7,brass(),.12)
@it()
def _stockcube(): [ (box(x,y,z,1.7,1.7,1.5,paint((.72,.52,.12),wear=.05,rough=.25,metal=.7),.14,(0,0,q)),flat(x,y,z+1.53,1.4,1.4,lab('OX','#c83a20','#f6e0a0',w=96,h=96),q)) for x,y,z,q in((-1.8,.2,0,10),(.6,1,0,-12),(1.6,-1.6,0,30),(-.5,.4,1.5,22))]
@it()
def _mushroom(): [(cyl(x,y,0,r*.42,h,mat(None,(.86,.80,.68),rough=.8,bump=.2),.1),lathe(x,y,h-.3,[(r*.3,0),(r,.1),(r*.95,.6),(r*.6,1.2),(0,1.5)],mat(None,(.72,.60,.44),rough=.6,bump=.2),32)) for x,y,r,h in((-1.7,.6,2.1,3.2),(1.5,-.3,1.6,2.2),(-.3,-2.2,1.1,1.2),(2.8,1.6,1.2,2.6))]
@it()
def _iodine(): bot(0,0,1.7,6.8,(.34,.12,.03),.8,mat(None,(.22,.05,.02)),lab('IODINE','#f0e6cc','#7a1c10','poison'),(.10,.08,.08),.5)
@it()
def _gauze(): w=mat('t_wool',(2.1,2.05,1.95),10,.95,bump=.5,dirt=.1); [box(x,y,.0+i*.5,4.6,4.6,.45,w,.15,(0,0,q)) for i,(x,y,q) in enumerate(((-.3,.4,12),(-.1,.3,8),(-.4,.4,15),(-.2,.3,10)))]; pbox(1.4,-2.6,0,4.4,1.2,2.8,lab('GAUZE','#e6eef2','#1c5a80',serif=False),(.76,.80,.82),14)
@it()
def _splint(): p=mat('oak',(1.6,1.2,.8),20,.7); [box(0,s*1.0,.3,8.6,1.4,.5,p,.12,(0,0,20)) for s in(-1,1)]; w=mat('t_wool',(2,1.95,1.85),10,.95,bump=.4); a=math.radians(20); [box(math.cos(a)*x,math.sin(a)*x,.05,1.3,3.9,1.1,w,.3,(0,0,20)) for x in(-2.4,.2,2.7)]
@it()
def _aspirin(): pbox(0,1,0,6,1.6,3.6,lab('ASPIRIN','#f2ecd8','#1c6a3a',band='#1c7a44',serif=False),(.80,.78,.70),7); pile(6,2,.1,lambda x,y,z,r:cyl(x+.6,y-2.2,.02,.7,.35,mat(None,(.95,.95,.93),rough=.7),.1))
@it()
def _salve(): lathe(0,0,0,[(0,0),(2.7,0),(2.8,.2),(2.8,1.7),(0,1.7)],tinm(),44); cyl(0,0,1.6,2.95,.8,tinm(),.12); flat(0,0,2.43,3.9,3.9,lab('SALVE','#dfe6c8','#3a5a24',w=200,h=200,pic='#6a9a40'),0)
@it()
def _suture(): box(0,0,0,6.6,4.6,.9,steel(),.3,(0,0,12)); box(0,0,.8,6,4,.15,cloth((.20,.34,.30)),.05,(0,0,12)); tube([(-1.8,-.2,1.1),(-.9,.9,1.15),(.5,.8,1.15),(1.3,-.5,1.1)],.1,steel((.8,.8,.82))); tube([(-1.8,-.2,1.1),(-2.4,-1.2,1.1),(-.4,-1.4,1.1),(1.4,-1.6,1.1),(2.2,-.4,1.1)],.05,mat(None,(.05,.05,.08))); [tube([(1.0+s*.5,1.6,1.15),(2.1,.2,1.2),(3.4-s*.5,-1.4,1.15)],.13,steel((.8,.8,.82))) for s in(-1,1)]
@it()
def _spirit(): bot(0,0,2.1,7.8,(.55,.66,.86),.42,mat(None,(.55,.42,.72),rough=.05,alpha=.55,dirt=0,bump=0),lab('SPIRIT','#f0f2f4','#3a2a6a','surgical',serif=False),(.16,.14,.24),.42)
@it()
def _lozenge(): lathe(0,.4,0,[(0,0),(2.9,0),(3,.2),(3,1.5),(0,1.5)],tinm(),44); flat(0,.4,1.53,4.1,4.1,lab('PASTILLES','#7a1c24','#f0d8a0',w=200,h=200),0,.4); pile(6,1.8,.1,lambda x,y,z,r:ball(x+1.6,y-3.4,.35,.5,mat(None,(.56,.14,.10),rough=.15,alpha=.9),(1.2,.9,.6)))
@it()
def _thermo(): box(0,0,.2,8.8,1.5,.35,paint((.86,.84,.76),wear=.1),.12,(0,0,22)); a=math.radians(22); tube([(-3.6*math.cos(a),-3.6*math.sin(a),.75),(3.8*math.cos(a),3.8*math.sin(a),.75)],.24,mat(None,(.9,.95,.96),rough=.05,alpha=.5,dirt=0)); tube([(-3.6*math.cos(a),-3.6*math.sin(a),.76),(1.2*math.cos(a),1.2*math.sin(a),.76)],.12,mat(None,(.72,.05,.05),rough=.2)); ball(-3.7*math.cos(a),-3.7*math.sin(a),.78,.42,mat(None,(.72,.05,.05),rough=.2)); [box(math.cos(a)*x-math.sin(a)*.45,math.sin(a)*x+math.cos(a)*.45,.55,.07,.36 if i%5 else .6,.03,mat(None,(.1,.1,.1)),0,(0,0,22)) for i,x in enumerate([-2.8+k*.42 for k in range(16)])]
@it()
def _eyedrops(): bot(-.4,0,1.3,4.6,(.70,.80,.86),.5,mat(None,(.70,.85,.92),rough=.05,alpha=.5,dirt=0),lab('EYES','#eef4f6','#1c5a80',serif=False),(.12,.12,.14),.55); lathe(-.4,0,4.3,[(.62,0),(.75,.6),(.72,1.6),(.3,2.1),(0,2.2)],mat(None,(.42,.08,.07),rough=.5),20)
@it()
def _nails(): pile(20,2.7,1.4,lambda x,y,z,r:(lambda a,t:(tube([(x-math.cos(a)*2,y-math.sin(a)*2,z*.5+.12-t),(x+math.cos(a)*2,y+math.sin(a)*2,z*.5+.12+t)],.16,steel(),res=2),ball(x+math.cos(a)*2,y+math.sin(a)*2,z*.5+.12+t,.34,steel(),(1,1,.8),seg=10)))(r.uniform(0,6.28),r.uniform(0,.35)))
@it()
def _screws(): pile(13,2.6,1.1,lambda x,y,z,r:(lambda a:(tube([(x-math.cos(a)*1.6,y-math.sin(a)*1.6,z*.4+.2),(x+math.cos(a)*1.3,y+math.sin(a)*1.3,z*.4+.25)],.24,brass(),res=2),[ball(x+math.cos(a)*q,y+math.sin(a)*q,z*.4+.23,.32,brass(),(.35,.35,1) if 0 else (.6,.6,1),(0,0,0),8) for q in(-1.1,-.7,-.3,.1,.5)],cyl(x+math.cos(a)*1.45,y+math.sin(a)*1.45,z*.4-.05,.58,.4,brass(),.08,(0,90,math.degrees(a)),14)))(r.uniform(0,6.28)))
@it()
def _wire(): coil(0,0,0,2.8,.2,6.5,mat(None,(.76,.36,.16),metal=.95,rough=.28,dirt=.2,bump=0)); tube([(2.8,0,1.4),(4.6,-1.2,.6),(3.4,-3,.2),(1,-3.6,.2)],.2,mat(None,(.76,.36,.16),metal=.95,rough=.28,dirt=.2,bump=0))
@it()
def _tape(): lathe(0,0,0,[(1.6,0),(3,0),(3,1.7),(1.6,1.7),(1.6,0)],mat(None,(.10,.10,.11),rough=.35,bump=.03),48); lathe(0,0,.05,[(1.4,0),(1.65,0),(1.65,1.6),(1.4,1.6),(1.4,0)],paper((.7,.56,.4)),40); grid(lambda u,v:(2.6+u*2.6,-1.6-u*1.8,.1+v*1.5*(1-u*.4)+.2*u),8,3,mat(None,(.10,.10,.11),rough=.35),thick=.06)
@it()
def _glue(): jar(0,0,2.2,5.8,mat(None,(.80,.68,.42),rough=.2),(.30,.26,.22),.85,lab('GLUE','#e8dcb8','#3a2a1a',serif=False)); tube([(2.4,-1.6,.4),(4.4,-2.6,.9)],.24,oak()); ball(2.0,-1.4,.42,.6,mat(None,(.36,.26,.16)),(1.5,.8,.6),(0,0,-28))
@it()
def _tinsheet(): m=mat('corrug',(1,1.02,1.05),14,.35,.8,bump=.3); [grid(lambda u,v,i=i:((u-.5)*7.6+i*.5,(v-.5)*5.4,.3+i*.7+.22*math.sin(u*38)),110,2,m,thick=.08) for i in range(3)]
@it()
def _pipe(): m=steel((.42,.42,.44)); tube([(-4,1.4,1),(1.6,1.4,1),(2.8,1.4,1),(3.0,1.2,1.2),(3,0,4.4)],.85,m); lathe(-3.6,1.4,1,[(1.1,-.6),(1.1,.6)],m,24,(0,90,0)); [cyl(x,-1.8+i*.1,.2,.9,.0001+5.6,m,.1,(0,90,-8)) for i,x in enumerate(())]; cyl(3,.0,3.7,1.15,1.1,brass(),.12,(20,0,0),6)
@it()
def _spring(): [tube([(x+math.cos(a)*r,y+math.sin(a)*r,.2+a*.105*k) for a in[q*.45 for q in range(int(80*(1 if k==1 else .75)))]],.17,steel((.74,.75,.78))) for x,y,r,k in((-1.4,.4,1.6,1.),(2.2,-.8,1.1,.8))]
@it()
def _cog():
    for x,y,r,n,z in((-1.3,.5,2.5,16,.2),(2.3,-1.4,1.5,11,.45)): lathe(x,y,z,[(r*.3,0),(r,0),(r,.4),(r*.3,.4),(r*.3,0)],brass(),40); [box(x+math.cos(a)*(r+.2),y+math.sin(a)*(r+.2),z,.55,r*.17,.4,brass(),.05,(0,0,math.degrees(a))) for a in[k*2*math.pi/n for k in range(n)]]; cyl(x,y,z,.25,1.4,steel(),.05)
@it()
def _glass(): box(0,1.4,0,6.6,.4,7.2,mat(None,(.70,.88,.86),rough=.03,alpha=.34,dirt=0,bump=0),.05,(-10,0,0)); [box(s*3.25,1.4,0,.12,.46,7.2,mat(None,(.42,.72,.66),rough=.1,alpha=.8),0,(-10,0,0)) for s in(-1,1)]; box(0,.85,7.1,6.6,.46,.12,mat(None,(.42,.72,.66),rough=.1,alpha=.8),0,(-10,0,0)); box(-.6,.9,2.2,.5,.1,5.5,mat(None,(1,1,1),alpha=.35,rough=.1),0,(-10,28,0)); box(.8,.9,2.6,.25,.1,5,mat(None,(1,1,1),alpha=.3,rough=.1),0,(-10,28,0))
@it()
def _leather(): m=mat('Leather012' if 'Leather012' in T else 't_wool',(1.1,.62,.36),14,.55,bump=.4); cyl(0,.8,-2.2,1.7,7,m,.1,(0,90,8)); grid(lambda u,v:((u-.5)*7,-1.2-v*2.9+.25*math.sin(u*9),.12+.9*(1-v)**4+.12*math.sin(u*7+v*4)),24,12,m,thick=.14); [tube([(x,.8+math.cos(a)*1.75,1.3+math.sin(a)*1.75) for a in[k*.6 for k in range(11)]],.12,cloth((.5,.38,.24)),True) for x in(-2,2)]
@it()
def _wool(): 
    m=cloth((.52,.20,.24),7); ball(0,0,2.7,2.65,m); r=random.Random(2)
    for i in range(26): ax=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized(); p=ax.orthogonal().normalized(); q=ax.cross(p); off=r.uniform(-1.3,1.3); R_=math.sqrt(max(.2,2.7**2-off**2)); tube([tuple(Vector((0,0,2.7))+ax*off+p*math.cos(a)*R_+q*math.sin(a)*R_) for a in[k*.5 for k in range(13)]],.17,m,True,3)
    tube([(2,-1.6,.2),(3.4,-2.6,.2),(4.4,-1.4,.2),(3.6,-3.6,.2)],.17,m)
@it()
def _twine(): m=cloth((.62,.48,.28),6); cyl(0,0,.4,1.8,5,m,.3); [tube([(math.cos(a)*1.95,math.sin(a)*1.95,.8+i*.42+.10*math.sin(a+i)) for a in[k*.5 for k in range(13)]],.22,m,True,3) for i in range(11)]; [cyl(0,0,z,1.4,.4,oak(),.1) for z in(0,5.4)]; tube([(1.9,-.4,1),(3.6,-1.8,.3),(2.2,-3.4,.2)],.18,m)
@it()
def _canvas(): m=mat('t_wool',(1.35,1.22,.92),8,.95,bump=.5); fold(0,0,0,7.2,5.2,3.4,4,m,10); [lathe(-2.6+i*2.4,-2.4+i*.42,3.42,[(.18,0),(.42,0),(.42,.08),(.18,.08)],brass(),16) for i in range(3)]
@it()
def _plank(): p=plank((1.9,1.45,1.05)); [box(0,y,z,9.4,1.9,.65,p,.1,(0,q,rz)) for y,z,q,rz in((-1.2,0,0,16),(1.1,0,0,19),(0,.68,0,11))]
@it()
def _coal(): m=mat(None,(.030,.030,.034),rough=.32,dirt=.2,bump=.7); pile(16,2.8,2.2,lambda x,y,z,r:rock(x,y,.7+z,r.uniform(.9,1.5),m,(1,1,.85),r.randrange(999)))
@it()
def _charcoal(): m=mat('t_oakw',(.13,.12,.12),16,.95,bump=.8,wear=.5,wearcol=(.34,.33,.33)); pile(11,2.4,1.8,lambda x,y,z,r:cyl(x,y,z*.6-1,r.uniform(.6,.85),3.6,m,.1,(90+r.uniform(-14,14),0,r.uniform(0,180)),10))
@it()
def _wax(): m=mat(None,(.90,.70,.26),rough=.35,bump=.05); [box(x,y,z,4.6,2.6,1.5,m,.35,(0,0,q)) for x,y,z,q in((-1.4,.8,0,12),(1.6,-1.2,0,-8),(.2,.1,1.5,24))]
@it()
def _paraffin(): bot(0,0,2.4,8,(.70,.76,.90),.40,mat(None,(.36,.30,.78),rough=.05,alpha=.6,dirt=0,bump=0),lab('PARAFFIN','#e8ecf0','#7a1c14',serif=False),(.55,.08,.06),.36)
@it()
def _lampoil(): tin(0,0,2.5,5.6,lab('LAMP OIL','#1c3a2a','#e8c868',band='#0f2418')); lathe(0,0,5.4,[(2.4,0),(.8,1.6),(.6,2.6)],tinm(),30); cyl(0,0,7.8,.75,.8,brass(),.1)
@it()
def _sand(): sack(0,0,6.6,5.6,hess(),7,False); lathe(0,0,4.2,[(2.4,0),(1.4,.9),(0,1.4)],mat('Ground055S',(1.5,1.2,.76),6,.98,bump=.6),24); pile(30,2.2,.2,lambda x,y,z,r:ball(x+2.2,y-3,.05,.18,mat(None,(.72,.58,.36)),seg=6))
@it()
def _tarp(): m=mat('w_fabric' if 'w_fabric' in T else 't_wool',(.28,.48,.30),9,.6,bump=.4); fold(0,0,0,7.4,5.2,3,3,m,8); tube([(-3.8,-1,1),(-1,-1.6,3.3),(2.6,-1,3.2),(3.9,.6,1)],.16,cloth((.62,.5,.32))); [lathe(-2.6+i*2.6,-2.3+i*.36,3.02,[(.18,0),(.42,0),(.42,.08),(.18,.08)],brass(),16) for i in range(3)]
@it()
def _chain(): pts=[(-3.6+k*.95,math.sin(k*1.0)*1.7,.5) for k in range(9)]+[(3.2-k*.9,-2.9+.3*math.sin(k),.5) for k in range(6)]; [(lambda p,q,i:(lambda d:tube([(p[0]+math.cos(a)*.95*d[0]-math.sin(a)*.5*d[1]*(1 if i%2 else .25),p[1]+math.cos(a)*.95*d[1]+math.sin(a)*.5*d[0]*(1 if i%2 else .25),p[2]+(0 if i%2 else math.sin(a)*.48)) for a in[k*.62 for k in range(10)]],.21,steel((.55,.56,.58)),True,3))(tuple(Vector((q[0]-p[0],q[1]-p[1],0)).normalized())))(pts[i],pts[i+1],i) for i in range(len(pts)-1)]
@it()
def _hinge(): m=brass((.60,.42,.18)); [(box(x-1.6,y,.0,2.9,4.6,.35,m,.08,(0,0,q)),box(x+1.6,y,.0,2.9,4.6,.35,m,.08,(0,0,q)),cyl(x,y,-2.0,.42,4.8,m,.05,(90,0,q)),[cyl(x+sx*1.8,y+sy*1.4,.33,.34,.06,mat(None,(.08,.06,.04)),0,seg=12) for sx in(-1,1) for sy in(-1,1)]) for x,y,q in((0,0,0),)]
@it(.92)
def _bucket(): m=mat('w_metal',(1,1.02,1.05),20,.4,.8,bump=.2); lathe(0,0,0,[(0,.2),(2.3,.2),(2.4,0),(3.4,6),(3.6,6.1),(3.55,6.25),(3.2,6),(2.3,.5),(0,.5)],m,44); tube([(-3.5,0,5.8),(-3.2,-1.4,8.0),(0,-2.2,9.0),(3.2,-1.4,8.0),(3.5,0,5.8)],.14,steel()); cyl(0,-2.2,8.35,.36,2.2,oak(),.1,(0,90,0)) if 0 else None
@it()
def _firecracker(): [(cyl(-2.2+i*1.5,.3*(i%2),.2,.72,5.2,paint((.68,.08,.06),wear=.1,rough=.6),.1,(90,0,0) if 0 else (0,0,0)),cyl(-2.2+i*1.5,.3*(i%2),4.9,.74,.4,brass(),.05),tube([(-2.2+i*1.5,.3*(i%2),5.4),(-1.8+i*1.0,-.2,7),(0,-.3,8)],.08,cloth((.4,.34,.26)))) for i in range(4)]; tube([(0,-.3,8),(.6,-.3,9),(1.6,-.4,9.4)],.1,cloth((.4,.34,.26))); ball(1.7,-.4,9.4,.3,mat(None,(1,.8,.3),emit=(1,.6,.2),es=2.5))
@it()
def _pebble(): pile(8,2.4,.9,lambda x,y,z,r:ball(x,y,.7+z*.7,r.uniform(.8,1.3),mat('Ground055S',r.choice([(1,1,1.02),(1.2,1.1,.95),(.76,.78,.82)]),14,.75,bump=.2),(1.25,1,.72),(0,0,r.uniform(0,180))))
@it()
def _lighter(): m=mat(None,(.72,.72,.74),metal=.95,rough=.22,dirt=.3,wear=.3,bump=.02); box(0,0,0,3.4,1.5,4.4,m,.3); box(-2.5,0,5.0,3.2,1.5,2.2,m,.3,(0,-64,0)); box(.3,0,4.4,2.0,1.1,1.6,steel(),.15); cyl(1.0,-.4,5.2,.5,.8,iron(),.08,(90,0,0)); ball(-.1,0,7.4,.6,mat(None,(1,.7,.25),emit=(1,.6,.18),es=2.2),(.7,.7,1.9))
@it()
def _flint(): rock(-1.4,.6,1.5,2.4,mat(None,(.16,.15,.16),rough=.25,bump=.3,noise=.3),(1.2,1,.8),5); tube([(1.0,-1.9,.5),(1.6,-3.2,.5),(3.6,-3.2,.5),(4.4,-1.6,.5),(3.6,-.4,.5)],.38,iron()); [ball(x,y,z,.12,mat(None,(1,.7,.3),emit=(1,.6,.2),es=3)) for x,y,z in((1.4,-1.2,2.8),(2.2,-1.4,3.6),(.8,-1.6,3.4),(2.8,-.8,2.6))]
@it()
def _penknife(): r=mat(None,(.52,.06,.05),rough=.2,bump=.02,dirt=.2); a=16; box(-1.2,0,.2,5.4,1.5,.9,r,.42,(0,0,a)); poly([(1.0,0),(5.0,.1),(5.6,.5),(4.6,1.0),(1.0,1.1)],.12,steel((.85,.86,.88)),0,.02,(-.2,.45,.6),(-90,0,a)); [ball(x,.0+x*.28+.0,.95,.2,brass(),(1,1,.5),seg=10) for x in(-3.1,.9)]
@it()
def _scissors(): m=steel((.80,.81,.83)); [poly([(-.4,0),(4.6,.25),(4.8,.45),(-.4,1.0)],.2,m,0,.03,(.2,s*.1,.4+(.2 if s>0 else 0)),(-90,0,20*s+4)) for s in(-1,1)]; [lathe(-2.7,s*1.5-.3,.45,[(.75,0),(1.15,0),(1.15,.35),(.75,.35),(.75,0)],mat(None,(.08,.08,.09),rough=.35),28) for s in(-1,1)]; [tube([(-1.8,s*1.1-.3,.6),(.2,-s*.2,.6)],.3,m) for s in(-1,1)]; cyl(.2,0,.5,.32,.4,brass(),.05)
@it()
def _needle(): cyl(-1.6,.6,0,1.5,3.4,mat(None,(.76,.68,.52),rough=.8),.1); [cyl(-1.6,.6,z,1.9,.4,oak(),.1) for z in(0,3.2)]; [tube([(-1.6+math.cos(a)*1.55,.6+math.sin(a)*1.55,.6+i*.27) for a in[k*.6 for k in range(11)]],.16,cloth((.12,.22,.46),6),True,3) for i in range(10)]; tube([(.8,-2.6,.2),(4.4,.2,.35)],.10,steel((.9,.9,.92))); tube([(-.2,.0,1.2),(1.4,-.4,.4),(3.2,-1.2,.2),(4.3,.1,.35)],.06,cloth((.12,.22,.46),6))
@it()
def _crowbar(): m=paint((.10,.16,.24),wear=1.3); tube([(-4.4,-1.6,.6),(-3.4,-1.2,.5),(3,1.6,.5),(4.2,2.2,.9),(4.6,1.6,2.0),(3.8,.6,2.4)],.42,m); box(-4.6,-1.7,.4,1.2,.9,.25,steel(),.05,(0,0,24)); box(3.5,.3,2.2,.9,.9,.25,steel(),.05,(0,-20,40))
@it(.88)
def _lantern(): m=paint((.36,.07,.05),wear=.8); lathe(0,0,0,[(0,0),(2.5,0),(2.6,.4),(2.3,1.6),(1.2,1.9),(1.1,2.3)],m,40); lathe(0,0,2.3,[(1.1,0),(1.9,1.2),(1.8,2.8),(1.1,3.8)],mat(None,(.95,.96,.92),rough=.04,alpha=.25,dirt=0,bump=0),36); ball(0,0,3.5,.55,mat(None,(1,.72,.28),emit=(1,.62,.2),es=2.2),(.8,.8,1.7)); lathe(0,0,6.1,[(1.2,0),(1.5,.3),(1.2,1.0),(.6,1.5),(0,1.6)],m,36); [tube([(s*2.2,0,1.2),(s*2.6,0,3.8),(s*1.3,0,6.6)],.22,m) for s in(-1,1)]; tube([(-1.8,0,6.4),(-1.9,0,8.8),(0,0,9.8),(1.9,0,8.8),(1.8,0,6.4)],.14,steel())
@it()
def _bulb(): lathe(0,0,0,[(0,0),(.4,.1),(1.0,.5),(1.05,2.2),(1.2,2.4)],brass((.62,.5,.26)),28); [lathe(0,0,.6+i*.42,[(1.02,0),(1.16,.12),(1.02,.24)],brass((.62,.5,.26)),24) for i in range(4)]; lathe(0,0,2.3,[(1.1,0),(1.5,1.0),(2.5,2.8),(2.6,4.0),(2.0,5.2),(1.0,5.8),(0,5.95)],mat(None,(.98,.92,.74),rough=.03,alpha=.32,dirt=0,bump=0),40); tube([(-.4,0,2.6),(-.8,0,5.2),(-.3,0,5.7),(0,0,5.2),(.3,0,5.7),(.8,0,5.2),(.4,0,2.6)],.07,mat(None,(1,.7,.3),emit=(1,.6,.2),es=2))
@it()
def _deck(): [box(-1.2+i*.02,.6,i*.2,3.6,5.2,.17,paper((.92,.90,.84)),.04,(0,0,14)) for i in range(7)]; flat(-1.1,.6,1.45,3.5,5.1,lab('','#8a1c1c','#e8d8b0',w=160,h=230,pic='#e8d8b0'),14); [flat(1.6+i*.9,-1.6+i*.5,.1+i*.06,3.2,4.7,f,-14-i*14) for i,f in enumerate((lab('A','#f2efe4','#1a1a1a',w=150,h=220),lab('K','#f2efe4','#b01c1c',w=150,h=220)))]
@it()
def _dice(): m=mat(None,(.92,.89,.80),rough=.25,bump=.02,dirt=.15); d=mat(None,(.08,.06,.06)); 
@it()
def _postcard(): flat(-.4,.6,.1,7.6,5,lab('GREYWATER','#6a94a8','#f4ecd6','greetings from',w=384,h=256,pic='#e8c060'),12); flat(1.2,-1.6,.2,7.2,4.7,lab('','#e8dcc0','#6a4a34','Dear all, still here.',w=384,h=256),-9)
@it()
def _photo(): box(0,0,0,5.6,6.8,.3,paper((.93,.90,.82)),.04,(0,0,10)); flat(0,.3,.33,4.7,5.2,phot(),10)
def phot():
    f=LD+'family.png'; im=Image.new('RGB',(320,360),'#b8a488'); d=ImageDraw.Draw(im); d.rectangle((0,230,320,360),fill='#8a7458')
    for x,h,c,s in((90,150,'#4a3a2c',34),(180,130,'#6a4a3a',32),(250,190,'#5a5040',24)): d.ellipse((x-s*.62,h-s*.8,x+s*.62,h+s*.7),fill='#d8b894'); d.pieslice((x-s*.7,h-s,x+s*.7,h+s*.3),180,360,fill='#3a2a20'); d.rounded_rectangle((x-s,h+s*.7,x+s,360),20,fill=c)
    im=im.resize((160,180),Image.BICUBIC).resize((320,360),Image.BICUBIC); im.save(f); return f
@it()
def _comic(): [flat(x,y,z,5.6,7.6,f,q) for x,y,z,f,q in((-.8,.5,.1,lab('NO.7','#2a5a9a','#f0e0a0',w=260,h=350,pic='#c83a28',serif=False),20),(.6,-.3,.35,lab('ROCKET','#c83a28','#f8e070','10 cents',w=260,h=350,pic='#f0c040',serif=False),-6))]
@it()
def _marbles(): [ball(x,y,r,r,mat(None,c,rough=.03,coat=1,bump=0,dirt=0,noise=.8)) for x,y,r,c in((-1.8,.6,1.5,(.08,.24,.56)),(1.2,1.2,1.3,(.10,.42,.22)),(.4,-1.6,1.4,(.62,.12,.08)),(3.0,-.8,1.1,(.78,.52,.10)),(-2.6,-1.9,1.0,(.66,.68,.72)))]
@it()
def _chess(): w=mat(None,(.86,.78,.62),rough=.3,bump=.02); b=mat(None,(.10,.06,.05),rough=.3,bump=.02); [box(-2.7+i*1.35,-2.7+j*1.35,.0,1.35,1.35,.35,(w if (i+j)%2 else walnut()),.02) for i in range(5) for j in range(5)]; [(lathe(x,y,.35,[(0,0),(.9*s,0),(.95*s,.3),(.55*s,.7),(.38*s,2.0*s),(.6*s,2.4*s),(.3*s,2.6*s)],m,24),ball(x,y,.35+3.0*s,.55*s,m)) for x,y,s,m in((-1.3,.2,1.1,w),(1.5,-1.4,.9,b),(1.4,1.4,1.5,b))]
@it()
def _crayons(): pbox(0,1.0,0,5.6,1.8,4.4,lab('CRAYONS','#e8c030','#1c5a34',band='#1c7a44',serif=False),(.72,.58,.14),4); [(cyl(-2+i*1.0,1.0,3.4,.42,2.4+.3*(i%3),mat(None,c,rough=.5),.05,seg=14),lathe(-2+i*1.0,1.0,5.8+.3*(i%3),[(.42,0),(.12,.8),(0,.85)],mat(None,c,rough=.5),14)) for i,c in enumerate(((.72,.10,.08),(.86,.42,.08),(.14,.42,.18),(.12,.26,.60),(.42,.16,.46)))]; cyl(.6,-1.8,-1.7,.45,4,mat(None,(.86,.42,.08),rough=.5),.05,(90,0,66),14)
@it()
def _record(): b=mat(None,(.018,.018,.022),rough=.22,bump=0,dirt=.1); cyl(0,0,.2,4.2,.18,b,.05,seg=64); [lathe(0,0,.385,[(r,0),(r+.05,.025),(r+.1,0)],mat(None,(.10,.10,.12),rough=.18,bump=0,dirt=0),64) for r in[1.7+i*.24 for i in range(10)]]; cyl(0,0,.38,1.45,.05,mat(None,(.60,.12,.10),rough=.5),0); flat(0,-.45,.45,2.0,.9,lab('WALTZ','#9a2a20','#f0d8a0',w=160,h=72,frame=False)); cyl(0,0,.4,.16,.1,mat(None,(.8,.8,.8)),0)
@it()
def _perfume(): box(0,0,0,4.4,2.2,4,mat(None,(.86,.62,.70),rough=.03,alpha=.5,dirt=0,bump=0),.6); box(0,0,.4,3.6,1.5,2.4,mat(None,(.80,.42,.40),rough=.05,alpha=.75,dirt=0,bump=0),.4); cyl(0,0,4,.7,.7,brass(),.1); ball(0,0,5.7,1.05,mat(None,(.95,.92,.96),rough=.03,alpha=.7,dirt=0,bump=0),(1,1,.9)); card(0,-1.14,1.7,2.2,1.4,lab('Soir','#f2e6d8','#8a4a5a',w=128,h=84))
@it()
def _scrap(): m=rusty(); box(-1.4,.6,.2,5,3,.25,m,.05,(12,-10,24)); [tube([(x0,y0,z0),(x1,y1,z1)],.35,rusty()) for x0,y0,z0,x1,y1,z1 in((-3.6,-1.6,.5,3.4,1.8,1.6),(-1,2.4,.6,2.6,-2.4,2))]; lathe(1.6,-1.4,.5,[(.6,0),(1.5,0),(1.5,.7),(.6,.7),(.6,0)],m,28,(24,10,0)); box(2.4,1.6,.2,2.4,1.8,1.6,m,.15,(0,14,40)); tube([(-3,1,1.6),(-2,0,3.4),(.4,.4,2.4),(1.4,1.8,3.6)],.13,mat(None,(.7,.34,.16),metal=.9,rough=.35))
def dice2():
    m=mat(None,(.92,.89,.80),rough=.25,bump=.02,dirt=.15); d=mat(None,(.07,.05,.05),rough=.4)
    for x,y,q,z in((-1.6,.6,18,0),(1.9,-.9,-24,0)):
        box(x,y,z,3.1,3.1,3.1,m,.45,(0,0,q)); a=math.radians(q); R=lambda u,v,w:(x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a),z+w)
        [ball(*R(u*.85,v*.85,3.1),.3,d,(1,1,.3),seg=12) for u,v in((-1,-1),(1,1),(0,0),(-1,1),(1,-1))]; [ball(*R(u*.85,-1.55,1.55+v*.85),.3,d,(1,.3,1),(0,0,q),12) for u,v in((-1,-1),(1,1),(0,0))]; [ball(*R(1.55,u*.85,1.55+v*.85),.3,d,(.3,1,1),(0,0,q),12) for u,v in((-1,1),(1,-1))]
I['dice']=(dice2,1.,0,0)
# extras the interface uses
@it()
def _sandwich(): b=mat('Ground055S',(1.6,1.2,.74),9,.95,bump=.4); c=mat(None,(.70,.42,.18),rough=.8); [ (box(0,0,z,6.2,5,1.0,b,.4,(0,0,14)),) for z in(0,2.0)]; box(0,0,1.0,6.6,5.3,.3,mat(None,(.30,.50,.14),rough=.5),.1,(0,0,17)); box(0,0,1.3,6.1,4.9,.35,mat(None,(.90,.68,.22)),.1,(0,0,10)); box(0,0,1.65,6.0,4.8,.4,mat(None,(.66,.24,.20)),.1,(0,0,16))
@it()
def _button(): [ (lathe(x,y,z,[(0,.12),(1.2,.12),(1.5,.35),(1.7,.3),(1.75,0),(0,0)],mat(None,c,rough=.3,bump=.02),32),[cyl(x+math.cos(a)*.5,y+math.sin(a)*.5,z+.1,.2,.06,mat(None,(.05,.04,.04)),0,seg=10) for a in(.8,2.4,3.9,5.5)]) for x,y,z,c in((-1.8,.4,0,(.60,.20,.12)),(1.4,1.0,0,(.16,.26,.42)),(.2,-1.8,0,(.78,.70,.52)),(.4,.2,.42,(.20,.38,.24)))]
@it()
def _ember(): m=mat(None,(.10,.05,.03),rough=.8,emit=(1,.28,.05),es=.5); pile(9,2.1,1.4,lambda x,y,z,r:rock(x,y,.7+z,r.uniform(.7,1.2),mat(None,(.16,.06,.03),rough=.9,emit=(1,r.uniform(.22,.42),.05),es=r.uniform(.25,1.0)),(1,1,.8),r.randrange(99))); ball(-.3,0,3.4,1.25,mat(None,(1,.55,.16),emit=(1,.42,.08),es=1.6),(.8,.8,1.6)); ball(1.1,.2,2.8,.8,mat(None,(1,.55,.16),emit=(1,.42,.08),es=1.6),(.8,.8,1.6))
def icon(n,ppu=16):
    fn,s,rz,dz=I[n]; reset(); random.seed(n); before=0; fn(); lights(.021,.5); s_=bpy.context.scene
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: o.location=o.location*.16; o.data.size*=.30
    catcher(60,40); h=5.6/s; cam(-h,h,-2.3/s,2*h-2.3/s,ppu*s,.50); render('i_'+n,24)
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if x!='-f'] or list(I)
    for n in a:
        if '-f' in sys.argv or not os.path.exists(OUT+'i_'+n+'.png'):
            try: icon(n)
            except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
