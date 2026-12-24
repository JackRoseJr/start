from props1 import *
def leg4(w,d,h,t,m,y=0,x=0,b=.3):
    for sx in(-1,1):
        for sy in(0,1): box(x+sx*(w/2-t/2),y+(t/2 if not sy else d-t/2),0,t,t,h,m,b)
def table(w,d,h,m,t=1.6,leg=2,x=0,y=0,apron=2.6): box(x,y+d/2,h-t,w,d,t,m,.4); leg4(w-2.4,d-2,h-t,leg,m,y+1,x); box(x,y+1.6,h-t-apron,w-4,.9,apron,m,.2)
def label(x,y,z,w,h,c=(.8,.74,.6)): box(x,y,z,w,.15,h,paper(c),.05)
def blanket(x0,x1,y0,y1,z,m,amp=.5,drop=6,seed=0,front=True):
    r=random.Random(seed); p=[r.uniform(0,6) for _ in range(6)]
    def f(u,v):
        x=x0+(x1-x0)*u; w=math.sin(u*13+p[0])*math.sin(v*5+p[1])*amp+math.sin(u*29+v*7+p[2])*amp*.35
        if v<.45: k=v/.45; return (x+w*.3,y0-.7-w*.25,z-drop*(1-k)+w*.2)
        k=(v-.45)/.55; return (x,y0+(y1-y0)*k,z+.5+w)
    return grid(f,60,34,m,thick=.4)
@sprite(-32,32,-5,30)
def bed():
    ir=iron((.12,.12,.13)); m=cloth((.62,.58,.5),18,dirt=.5); 
    for s,h in((-1,24),(1,17)):
        for y in(0,18): cyl(s*26,y,0,.85,h,ir); ball(s*26,y,h+.5,1.15,ir)
        tube([(s*26,0,h-2),(s*26,18,h-2)],.6,ir); tube([(s*26,0,9),(s*26,18,9)],.6,ir)
        for k in range(1,5): tube([(s*26,k*3.6,9),(s*26,k*3.6,h-2)],.32,ir)
    box(0,9,8.6,51,18,1,ir); box(0,9,9.6,50,18,5,m,1.6); 
    grid(lambda u,v:(-17+math.sin((v-.5)*3)*0+((u-.5)*13),1.5+v*15,15+3.6*(max(0,1-(2*u-1)**4)**.5)*(max(0,1-(2*v-1)**4)**.5)+math.sin(u*9)*.25),26,26,cloth((.72,.7,.64),16),thick=.3)
    blanket(-8,25.5,-.4,18.4,14.9,cloth((.34,.13,.11),20),.55,7,3); blanket(-10,-4,-.6,18.4,15.5,cloth((.7,.66,.58),18),.4,5.5,5)
@sprite(-20,20,28,60,shadow=False)
def medshelf():
    p=paint((.86,.86,.8),wearcol=(.45,.4,.34)); box(0,4,31,27,8,20.5,paint((.7,.71,.66)),.4); box(0,-.3,32,25.4,.8,18.4,p,.4); r=paint((.7,.1,.08),wear=.3); box(0,-.9,36.5,3.4,.4,9.6,r,.1); box(0,-.9,39.6,9.6,.4,3.4,r,.1); box(11,-1,40,.9,.9,3,steel()); box(0,3.6,51.4,28.4,9.4,1,p)
@sprite(-26,26,-4,34)
def medtable():
    p=paint((.82,.84,.8),wearcol=(.4,.36,.3)); s=steel(); box(0,6,15,41,12,1.2,p); 
    for x in(-19,19):
        for y in(1,11): cyl(x,y,0,.6,15,s)
    box(0,6,4,38,11,.7,p); st=mat(None,(.75,.78,.8),rough=.2,metal=.9,bump=0); lathe(-11,4,16.2,[(0,0),(3.4,0),(4,1.6),(3.7,1.6),(3.2,.4),(0,.4)],st); g=glassm((.75,.85,.8),.5)
    for x,c,h in((-3,(.45,.22,.08),6.5),(1,(.8,.8,.78),5),(4.5,(.45,.22,.08),5.2)): cyl(x,5,16.2,1.4,h,mat(None,c,rough=.15,dirt=.2)); cyl(x,5,16.2+h,.9,1.2,paint((.15,.15,.15)))
    box(12,5,16.2,9,6,5.5,paint((.86,.86,.82))); box(12,1.85,17.6,1.1,.2,3,paint((.75,.1,.08),wear=0)); box(12,1.85,18.55,3,.2,1.1,paint((.75,.1,.08),wear=0)); cyl(-9,8,4.7,2,8,cloth((.8,.78,.72)),rot=(90,0,90)); cyl(2,6,4.7,2,7,cloth((.8,.78,.72)),rot=(90,0,80))
@sprite(-14,14,-4,34)
def plantstand():
    w=walnut((1.1,.8,.62)); table(17,12,20,w,1.4,1.5); lathe(0,6,20,[(0,0),(4.4,0),(5.8,8.4),(6.6,8.4),(6.6,10.2),(5.6,10.2),(5.2,8.6),(0,8.6)],mat('w_sandstone',(.75,.34,.2),30,.85,dirt=.6)); cyl(0,6,28.2,5.2,.9,mat('w_soil',(.6,.55,.5),14,1))
LEAF=lambda c=(.16,.3,.1):mat(None,c,rough=.45,dirt=.15,noise=.35,bump=.1)
def leaf(x,y,z,l,w,az,el,m,curl=.4):
    a=math.radians(az); 
    def f(u,v):
        t=v; ww=w*math.sin(min(1,t*1.02)*math.pi)**.8*(u-.5)*2; r=l*t; e=math.radians(el)-curl*t*1.6; X=r*math.cos(e); Z=l*(math.sin(math.radians(el))*t-curl*.55*t*t)-abs(ww)*.28
        return (x+math.cos(a)*X-math.sin(a)*ww,y+math.sin(a)*X*.8+math.cos(a)*ww*.8,z+Z)
    grid(f,7,12,m,thick=.08)
def growth(n,h,flower=False):
    st=LEAF((.24,.36,.14)); tube([(0,6,0),(.8,6,h*.5),(.2,6,h)],.4,st); r=random.Random(n)
    for i in range(n): z=h*(.25+.75*i/max(1,n-1)) if n>1 else h; leaf(.3,6,z,r.uniform(5,7.5),1.7,i*137+20,r.uniform(20,55),LEAF((.17+r.uniform(-.03,.05),.33+r.uniform(-.05,.06),.1)))
    if flower:
        p=mat(None,(.82,.25,.45),rough=.5,dirt=0,noise=.2); 
        for i in range(8): leaf(.2,5,h,4.2,1.3,i*45,30+(i%2)*22,p,.5)
        ball(.2,4.6,h+1.2,1.1,mat(None,(.95,.75,.2),rough=.8,dirt=0))
@sprite(-13,13,-2,32,shadow=False)
def plant1(): growth(3,7)
@sprite(-13,13,-2,32,shadow=False)
def plant2(): growth(6,14)
@sprite(-13,13,-2,32,shadow=False)
def plant3(): growth(10,21)
@sprite(-13,13,-2,32,shadow=False)
def plant4(): growth(11,22,True)
@sprite(-22,24,-4,36)
def sewing():
    w=walnut((1.2,.85,.62)); ir=iron((.05,.05,.05),wear=.3,rough=.3); box(0,6,18.5,30,13,1.6,w,.4)
    for s in(-1,1):
        for z in((0,18.5),): tube([(s*11,1,0),(s*9,4,9),(s*11,1,18.5)],.6,ir); tube([(s*11,11,0),(s*9,8,9),(s*11,11,18.5)],.6,ir); tube([(s*11,1,.5),(s*11,11,.5)],.5,ir)
    box(0,5,3,13,7,.6,ir); lathe(8,2,9,[(5.2,-.5),(5.9,0),(5.2,.5)],ir,rot=(90,0,0)); tube([(-9,9,14),(9,9,14)],.4,ir)
    box(1,5,20.1,17,6,1.2,ir); cyl(8,5,21,1.9,8,ir); box(1.5,5,27.2,15,3.4,3.2,ir,1.2); box(-5.2,5,22.5,2.6,3,6,ir,.8); lathe(10.6,5,28.6,[(0,-.4),(2.8,-.4),(2.8,.4),(0,.4)],steel(),rot=(0,90,0)); tube([(-5.2,4.6,20.5),(-5.2,4.6,23)],.2,steel()); cyl(3,5,30.4,.9,2.4,paint((.7,.15,.12),wear=0)); 
    for s in(-1,1): box(1,3.2,28.2,8,.1,.35,brass())
    blanket(-13,-2,-.8,10,20.1,cloth((.25,.36,.42),18),.3,7,2)
@sprite(-22,22,34,64,shadow=False)
def photoshelf():
    w=walnut((1.3,.9,.65)); box(0,3,39.5,29,7,1.3,w); [poly([(-1,0),(1,0),(1,4)],1,w,0,.1,(s*10,2,35.6)) for s in(-1,1)]
    def fr(x,z,w_,h,m,seed): 
        box(x,3,z,w_,.9,h,m,.25,(8,0,0)); box(x,2.4,z+1,w_-2,.3,h-2,paper((.75,.68,.55)),.05,(8,0,0)); d=mat(None,(.22,.18,.15),dirt=0); r=random.Random(seed)
        for k in range(2+seed%2): px=x-1.6+k*2.6; ball(px,2.0,z+h*.62,.95,d,(1,.15,1)); ball(px,2.0,z+h*.36,1.5,d,(1,.12,1.4))
    fr(-6,40.8,12,15,walnut((.9,.6,.4)),1); fr(6.5,40.8,8,10,brass(),2); lathe(12,3,40.8,[(0,0),(1.4,0),(1.8,2.4),(.8,4),(1.1,5),(0,5)],mat(None,(.2,.3,.42),rough=.2))
@sprite(-15,15,32,70,shadow=False)
def drawing():
    box(0,-.2,37,24,.25,30,paper((.93,.9,.82)),.02,(0,2,0)); k=mat(None,(.1,.12,.2),dirt=0,bump=0,rough=1); r=random.Random(2)
    L=lambda p,m=k,t=.28:tube([(a,-.45,b) for a,b in p],t,m,smooth=False)
    L([(-8,43),(-8.2,55),(2,56),(2.2,43)]); L([(-9.5,55),(-3,61),(3.5,55.5)],mat(None,(.7,.16,.1),rough=1,dirt=0,bump=0)); L([(-9.5,42.6),(9.5,42.2)],mat(None,(.2,.42,.16),rough=1,dirt=0,bump=0),.4)
    for i in range(4): x=-5.4+i*4.4; h=(5,4.2,5.6,3)[i]; c=((.75,.15,.12),(.8,.6,.12),(.1,.5,.45),(.85,.45,.1))[i]; m=mat(None,c,rough=1,dirt=0,bump=0); L([(x,43),(x,43+h)],m,.45); ball(x,-.5,44+h,.95,k,(1,.2,1)); L([(x-1.4,44.4),(x+1.4,45)],m)
    L([(6,60.5),(8,62.5),(6.2,64),(4.4,62.2),(6,60.6)],mat(None,(.95,.5,.08),rough=1,dirt=0,bump=0),.5); [box(s*11,-.5,z,2.6,.1,1.3,mat(None,(.8,.75,.55),alpha=.8),.02,(0,s*40,0)) for s in(-1,1) for z in(65.5,)]
@sprite(-22,30,-4,72)
def radio():
    table(32,12,20.5,walnut((1.1,.8,.6))); w=oak((1.35,.75,.42),rough=.35,coat=.4); box(0,6,20.6,25,9,17,w,2.2); box(-4.5,1.4,23,11.5,.6,12,mat('t_linen',(1.0,.75,.45),6,1,sat=.35),.2); [box(-4.5,1.0,24.2+i*2.3,11.5,.3,.45,brass(),.1) for i in range(5)]
    cyl(6.5,1.6,30.6,3.4,.6,mat(None,(1,.82,.5),emit=(1,.62,.25),es=1.3,dirt=0),rot=(90,0,0)); lathe(6.5,1.5,30.9,[(3.3,0),(4,.2),(3.9,.9),(3.3,.9)],brass(),rot=(90,0,0)); box(6.9,.9,31.5,.3,.2,4.6,mat(None,(.6,.08,.05)),.02,(0,24,0))
    for x in(3.4,6.5,9.6): cyl(x,1.1,23.6,1.05,1.6,mat(None,(.12,.08,.06),rough=.3),rot=(90,0,0))
    tube([(10,8,37.5),(14,8,52),(18,8,68)],.28,steel(),smooth=False); ball(18,8,68.3,.6,steel())
@sprite(-28,28,-4,32)
def cards():
    glb('/home/claude/work/fitp/table.cafe-round.glb',0,8,0,h=22,tint=(.8,.62,.5),sx=1.15); r=random.Random(4); cd=paper((.95,.93,.88)); red=mat(None,(.6,.1,.1),dirt=0)
    for i in range(11): x=r.uniform(-14,14); y=r.uniform(3,13); a=r.uniform(-50,50); box(x,y,22.1+i*.06,2.6,3.6,.12,cd if i%3 else red,.02,(0,0,a))
    for i in range(5): box(-6,8,22.2+i*.2,2.8,3.8,.2,red,.03,(0,0,15+i))
    lathe(8,8,22.2,[(0,0),(1.5,0),(1.8,3.4),(1.5,3.4),(1.2,.4),(0,.4)],paint((.75,.75,.7))); 
    for i in range(6): cyl(r.uniform(-3,4),r.uniform(5,11),22.2+.35*(i%2),.7,.35,mat(None,((.4,.2,.1),(.1,.2,.4),(.7,.65,.5))[i%3]))
@sprite(-18,20,-4,38)
def musicbox():
    table(24,11,20.5,walnut((1.1,.8,.6))); w=oak((1.0,.45,.25),rough=.25,coat=.5); box(0,5.5,20.6,14,8,8,w,.7); box(0,8.8,28.5,14.5,.9,8,w,.4,(-14,0,0)); box(0,1.4,22.4,9,.2,4,brass(),.1); cyl(0,5.4,27.6,1.2,10,brass(),rot=(0,90,0)); lathe(0,5.4,28.4,[(0,0),(1.6,0),(1.2,1.2),(.4,2.4),(.6,3.6),(0,4)],mat(None,(.9,.85,.8),rough=.3)); tube([(7,5.5,24.5),(9,5.5,24.5),(11.4,5.5,27.4)],.3,steel(),smooth=False); ball(11.4,5.2,28,.8,walnut())
@sprite(-20,20,-4,36)
def candletable():
    table(28,11,20.5,walnut((1.15,.82,.6))); br=brass(); lathe(0,5.5,20.6,[(0,0),(6.4,0),(7,.9),(6.6,1),(5.6,.5),(1.4,.6),(1.2,1.6),(2.0,2.2),(2,4),(1.7,4),(1.7,2.8),(0,2.8)],br); lathe(7.2,5.5,21.2,[(1.3,-.3),(1.7,0),(1.3,.3)],br,rot=(90,0,0)); wx=mat(None,(.93,.88,.74),rough=.35,dirt=.1,noise=.05); lathe(0,5.5,23.4,[(0,0),(1.75,0),(1.8,6),(1.7,9.8),(1.4,10.4),(.5,9.9),(0,9.8)],wx)
    for i,a in enumerate((200,250,300,340)): x=math.cos(math.radians(a))*1.75; y=math.sin(math.radians(a))*1.75; tube([(x,5.5+y,33.4),(x*1.08,5.5+y*1.08,33.4-3-i),(x*1.05,5.5+y*1.05,33-4.4-i)],.38,wx)
    tube([(0,5.5,33),(.1,5.5,34.6)],.17,mat(None,(.05,.04,.03))); box(-9,5,20.6,5,3.4,1.8,paper((.7,.2,.12)),.2,(0,0,18))
@sprite(-20,20,-4,38)
def dresser(): chest(False,(.95,.55,.42))
@sprite(-20,20,-5,38)
def dresser_open(): chest(True,(.95,.55,.42))
def safe_(o):
    g=paint((.2,.23,.24),wearcol=(.42,.36,.3)); d=paint((.13,.15,.16)); [cyl(s*10,y,0,1.4,1.6,iron()) for s in(-1,1) for y in(2,13)]
    if not o:
        box(0,8,1.6,26,15,26,g,1); box(0,.4,3.6,22,1,22,g,.8); box(0,-.1,5.2,18.6,.6,18.8,d,.6); cyl(-3,-.9,14.4,3,1.2,steel(),rot=(90,0,0)); [box(-3+math.cos(a)*2.4,-1.6,15+math.sin(a)*2.4-.2,.3,.1,.5,mat(None,(.1,.1,.1)),.02) for a in[i*math.pi/6 for i in range(12)]]; lathe(5,-1.4,14.6,[(0,0),(.9,0),(.9,.8),(0,.8)],brass(),rot=(90,0,0)); [tube([(5,-2,14.6),(5+3.4*math.cos(a),-2,14.6+3.4*math.sin(a))],.4,brass()) for a in(.5,2.6,4.7)]; box(0,-.6,23.4,8,.3,1.8,brass(),.1)
    else:
        for s in(-1,1): box(s*12,8,1.6,2,15,26,g,.5)
        box(0,8,25.6,26,15,2,g,.6); box(0,8,1.6,26,15,2,g,.5); box(0,14.8,3,23,.8,23,d); box(0,8,14,22,12,.6,d); box(-19.4,-6,3,1.4,15,23,g,.6,(0,0,38)); box(-3,6,3.6,8,5,2,paper((.8,.76,.62)),.1,(0,0,10)); box(5,7,14.6,5,4,2.4,paper((.5,.6,.45)),.1)
@sprite(-19,19,-4,32)
def safe(): safe_(0)
@sprite(-30,19,-6,32)
def safe_open(): safe_(1)
@sprite(-18,18,36,78,shadow=False)
def painting():
    f=brass((.55,.38,.15),rough=.4); 
    for a in((0,1.5,40,27,2.4),(0,1.5,71,27,2.4)): box(a[0],.8,a[2],a[3],1.8,a[4],f,.8)
    for s in(-1,1): box(s*12.4,.8,40,2.4,1.8,33.4,f,.8)
    bpy_img=mat('w_wood',(.35,.3,.26),30,.5,bump=.2); box(0,1,42,23,.4,30,bpy_img,.05); sk=mat(None,(.74,.55,.42),rough=.6,noise=.1,dirt=.1); ck=mat(None,(.1,.1,.12),noise=.2,dirt=.1)
    ball(0,.9,59.5,4.4,sk,(.86,.14,1.12)); ball(0,.95,48.4,6.2,ck,(1.5,.1,1)); ball(0,.8,63,4.3,mat(None,(.4,.38,.36),noise=.3),(.95,.12,.62)); box(0,.3,50.6,3.4,.3,4,paper((.9,.88,.8)),.2); tube([(-1.8,.2,56.2),(0,.1,56.6),(1.8,.2,56.2)],.22,mat(None,(.4,.15,.12))); [ball(s*1.6,.4,60.2,.42,mat(None,(.05,.05,.06),dirt=0)) for s in(-1,1)]
@sprite(-20,20,34,56,shadow=False)
def jarshelf():
    w=walnut((1.3,.9,.65)); box(0,4,38.6,29,8,1.4,w); [poly([(-.6,0),(.6,0),(.6,4)],5,w,1,.1,(s*11,0,34.7)) for s in(-1,1)]; g=glassm((.85,.92,.9),.28)
    for i,(c,h) in enumerate((((.45,.12,.08),10),((.62,.5,.16),9),((.25,.33,.12),11))): x=-9+i*9; lathe(x,4,40,[(0,0),(3.1,0),(3.4,.6),(3.4,h*.78),(2.4,h*.92),(2.4,h),(0,h)],g); cyl(x,4,40.3,3.05,h*.62,mat(None,c,rough=.4,noise=.4,bump=.6,dirt=.2)); cyl(x,4,40+h-.2,2.8,1.5,paint((.55,.5,.4)))
@sprite(-13,13,-4,30)
def buttons():
    box(0,5,0,19,10,12,plank((1.6,1.25,1.0)),.4); g=glassm((.85,.92,.9),.25); lathe(0,5,12,[(0,0),(4.6,0),(5,.6),(5,9),(4,10.6),(4,11.6),(0,11.6)],g); cyl(0,5,23.4,4.3,2,paint((.5,.42,.3))); r=random.Random(6)
    for i in range(80): a=r.uniform(0,6.28); q=r.uniform(0,4.2)**1; c=r.choice([(.75,.7,.6),(.5,.1,.1),(.1,.25,.45),(.15,.15,.15),(.6,.45,.1),(.15,.4,.3)]); cyl(q*math.cos(a),5+q*math.sin(a),12.6+r.uniform(0,7),.8,.32,mat(None,c,rough=.3,dirt=.1),rot=(r.uniform(-60,60),r.uniform(-60,60),0),seg=12,b=.08)
@sprite(-17,17,-4,64)
def fridge():
    p=paint((.86,.85,.78),wearcol=(.42,.3,.22),rough=.25); box(0,7.5,1.5,24,14,56,p,2.2); box(0,.2,2.6,22.6,1.6,34.4,p,1.1); box(0,.2,38.6,22.6,1.6,17.4,p,1.1); s=steel(rough=.2); box(8.6,-1.3,26,1.4,1.4,9,s,.5); box(8.6,-1.3,42,1.4,1.4,7,s,.5); box(-6,-.8,52,7,.3,1.6,s,.1); [cyl(sx*9.6,3,0,1,1.6,iron()) for sx in(-1,1)]; label(-3,-.75,25,5,6,(.9,.85,.7)); box(-2.4,-.95,30.6,1.4,.4,1.4,paint((.8,.15,.1),wear=0),.3); label(3.6,-.75,43,4,3,(.65,.75,.8))
@sprite(-24,24,-4,46)
def stove():
    i=iron((.05,.05,.055),rough=.42,wear=.5); [tube([(s*13,2,0),(s*14.5,2,2),(s*12,3,4.5)],1,i) for s in(-1,1)]; [tube([(s*13,12,0),(s*14.5,12,2),(s*12,11,4.5)],1,i) for s in(-1,1)]
    box(0,7.5,4,32,15,24,i,.9); box(0,7.3,27.8,36.5,17,2.2,i,.7); box(-4.6,.1,9,16,1.4,13,i,.6); box(9.6,.1,8,9.4,1.2,15,i,.5); [cyl(-8,7,29.6,4.4,.8,i),cyl(6,7,29.6,3.6,.8,i)]; box(10,-.7,17,4.5,1,.9,steel()); box(3.8,-.8,13,1,1.2,5,steel()); box(-4.6,-.5,20.8,6,.5,.5,brass(),.1)
    for k in range(5): box(-10.2+k*2.8,-.65,11.4,1.5,.5,7.6,mat(None,(1,.35,.08),emit=(1,.27,.05),es=2.2,dirt=0,bump=0),.3)
    tube([(-18,-1.2,25),(18,-1.2,25)],.55,steel()); [tube([(s*17,-1.2,25),(s*17,1,26)],.4,steel()) for s in(-1,1)]
    st=steel((.5,.5,.52),wear=.6); lathe(-8,7,30.4,[(0,0),(5.6,0),(6,1),(6,7),(5.6,7),(5.4,.8),(0,.8)],st); cyl(-8,7,37.4,6.1,.7,st); ball(-8,7,39,1,iron()); [tube([(-8+s*6,7,35),(-8+s*8,7,35),(-8+s*8,7,33.4),(-8+s*6,7,33.2)],.35,iron()) for s in(-1,1)]
    lathe(6,7,30.4,[(0,0),(4,0),(4.6,1.6),(4.2,4),(2.4,5.4),(1,5.8),(1,6.4),(0,6.5)],paint((.16,.3,.42),rough=.2)); tube([(9.6,7,32.6),(11.6,7,34.4),(12.4,7,35.4)],.6,paint((.16,.3,.42),rough=.2)); tube([(3,7,35),(6,7,40.4),(9,7,35)],.3,iron())
@sprite(-5,5,0,70,shadow=False)
def pipe():
    i=iron((.07,.07,.075),wear=.5); cyl(0,4,0,3.1,70,i,.1); [cyl(0,4,z,3.6,1.6,i) for z in(3,24,45,66)]
@sprite(-20,20,-4,62)
def pantry():
    w=plank((1.5,1.2,.95)); d=plank((.8,.62,.5)); [box(s*15.6,6.5,0,1.4,13,57,plank((1.4,1.1,.9),'z'),.3) for s in(-1,1)]; box(0,12.6,0,31,.8,57,d); [box(0,6.5,z,30.5,12,1.3,w,.3) for z in(1.5,18.6,37.6,56.4)]; poly([(-16,0),(16,0),(15,3),(-15,3)],1,w,-.4,.2,(0,0,56))
for i,c in enumerate(((.62,.16,.1),(.66,.52,.18),(.2,.34,.42),(.3,.42,.22))):
    def f(c=c,i=i):
        cyl(0,3,0,2.7,8.4,paper(c,rough=.5) if i%2 else paint(c,wear=.2)); s=steel(rough=.25); cyl(0,3,8.2,2.75,.5,s); cyl(0,3,0,2.8,.5,s); box(0,.2,2.6,3.6,.2,3.2,paper((.9,.85,.7)),.03)
    f.__name__='tin%d'%i; sprite(-4,4,-1.5,10,ppu=8)(f)
@sprite(-26,26,-4,40)
def workbench():
    w=plank((1.9,1.5,1.15)); table(41,15,24.4,w,3,3.2,apron=3); box(0,8,6,34,11,1.2,w); s=steel(); i=iron()
    box(12,3,24.4,7,6,3,i,.6); box(12,1.4,27.4,7,2.4,4.6,i,.4); box(12,6.4,27.4,7,2.4,4.6,i,.4); tube([(12,-2,26.4),(12,4,26.4)],.6,s); tube([(9,-1.6,26.4),(15,-1.6,26.4)],.35,s)
    box(-11,6,24.4,13,1.6,1.4,oak((1.3,.8,.5)),.5,(0,0,14)); box(-17.4,4.4,24.2,2.6,5,2.6,s,.4,(0,0,14)); cyl(-1,10,24.4,2.4,5.4,rusty()); [tube([(-1+a,10,28),(-1+a*2.2,10+a*.4,33.6)],.35,(s if k%2 else oak((1.4,.7,.35)))) for k,a in enumerate((-1.2,-.4,.5,1.3))]
    poly([(-6,0),(6,1.4),(6,3.2),(-6,4.4)],.25,s,0,.02,(2,3,24.6),(90,0,-12)); box(9,9,7.2,12,8,6,plank((1.5,1.1,.8))); cyl(-9,8,7.2,3.6,7,paint((.25,.32,.2)))
@sprite(-16,16,-4,40)
def heater():
    i=iron((.07,.065,.065),wear=.6); [cyl(s*7,3+k*7,0,.9,4,i) for s in(-1,1) for k in(0,1)]; cyl(0,7,3.4,9.4,1.6,i); lathe(0,7,5,[(0,0),(8.6,0),(9.6,4),(9.9,13),(9.4,24),(8.4,28),(0,28)],i); cyl(0,7,32.6,10.6,2.2,i); [lathe(0,7,z,[(9.5,-.6),(10.4,0),(9.5,.6)],i) for z in(12,24)]; box(0,-3.1,11.6,11,1.4,11.4,i,.7); box(5.2,-4,16,1.2,1.2,3.4,steel()); box(0,-3,7,8,1,3,i)
@sprite(-7,7,-7,7,shadow=False,amb=0,key=0)
def heatglow():
    for k in range(4): box(0,0,-5+k*2.7,9,.5,1.3,mat(None,(1,.4,.1),emit=(1,.3,.05),es=3,dirt=0,bump=0),.4)
@sprite(-17,17,-4,36)
def barrel():
    w=oak((1.2,.72,.45),'z'); ir=iron(); 
    def rr(z): return 10.4+1.9*math.sin(math.pi*z/30)
    for k in range(18):
        a=k*20; 
        def f(u,v,a=a): z=v*30; r=rr(z); t=math.radians(a+(u-.5)*19.3); return (r*math.cos(t),12+r*math.sin(t),z)
        grid(f,4,14,w,thick=1.0)
    for z in(3,9,21,27): lathe(0,12,z,[(rr(z)+.1,-1),(rr(z)+.45,-1),(rr(z+1)+.45,1),(rr(z+1)+.1,1)],ir)
    cyl(0,12,24,10.4,.6,mat(None,(.12,.16,.17),rough=.05,dirt=0,bump=.05))
@sprite(-16,16,-4,56)
def filter():
    w=plank((1.6,1.25,1.0)); [box(s*8.6,6,0,1.6,1.6,50,w,.25) for s in(-1,1)]; [box(0,6,z,20,8,1.2,w,.25) for z in(14,31)]; box(0,6,49,20,8,1.4,w)
    lathe(0,6,34,[(0,0),(1,0),(1,2),(6,6),(6.4,14),(6,14),(5.6,6.4),(0,3)],paint((.5,.55,.5))); cyl(0,6,40,5.6,6,mat('gravel',(1.2,1.1,1),14,1)); lathe(0,6,17,[(0,0),(1,0),(1,2),(6,5),(6.4,13),(6,13),(0,5)],paint((.55,.56,.52))); cyl(0,6,22,5.6,6,mat('w_sandstone',(1,.8,.55),14,1)); g=glassm((.75,.87,.9),.4); lathe(0,6,0,[(0,0),(5.4,0),(5.8,1),(5.8,10),(4,12),(4,13),(0,13)],g); cyl(0,6,.5,5.2,6,mat(None,(.4,.6,.68),rough=.05,alpha=.55,dirt=0)); tube([(0,6,15),(0,6,17.4)],.5,steel())
@sprite(-32,32,-4,48)
def raincatcher():
    w=plank((1.5,1.2,.95),'z'); [box(s*24,8,0,2,2,(43 if s<0 else 34),w,.3) for s in(-1,1)]; cv=mat('canvas',(.42,.5,.44),30,.85,dirt=.4,noise=.2)
    def f(u,v): x=-25+50*u; z=42-9*u-4*math.sin(math.pi*u)*3.4*(1-.25*abs(2*v-1))+math.sin(u*24)*.25; return (x,1+15*v,z)
    grid(f,40,14,cv,thick=.35); lathe(0,8,0,[(0,0),(6,0),(7,13),(7.5,13),(7.4,14),(6.5,14),(6,1),(0,1)],steel((.5,.52,.54),wear=.6)); cyl(0,8,10,6.4,.4,mat(None,(.2,.27,.3),rough=.04,dirt=0,bump=.04)); tube([(-24,8,42),(-30,8,18),(-31,8,0)],.22,cloth((.5,.4,.28)))
@sprite(-30,30,-4,26)
def gardenbox():
    w=plank((1.6,1.25,1.0)); [box(0,.6,.6+k*6.1,49,1.4,5.7,w,.3,jit=.1) for k in range(2)]; box(0,8,0,47.4,14,11,mat('w_soil',(.55,.5,.46),20,1)); [box(s*24,7.4,0,1.5,15,12.6,w,.3) for s in(-1,1)]; box(0,14.6,0,49,1.2,12,w,.3); r=random.Random(3); [rock(r.uniform(-22,22),r.uniform(2,13),11,r.uniform(.4,1.1),mat('w_soil',(.6,.55,.5),9,1),seed=i) for i in range(50)]
def sprouts(k):
    r=random.Random(11); g=LEAF((.25,.42,.14))
    for i in range(6):
        x=-20+i*8; 
        for j in range(4+k*3): leaf(x+r.uniform(-.8,.8),8+r.uniform(-3,3),0,2.6+k*2.9+r.uniform(-.6,1.2),.55+.32*k,r.uniform(0,360),r.uniform(45,82),LEAF((.2+r.uniform(-.04,.06),.38+r.uniform(-.07,.08),.12)),.35)
        if k==3: ball(x,5,.4,1.6,mat(None,(.85,.4,.1),rough=.5),(1,1,.7))
for k in range(4):
    def f(k=k): sprouts(k)
    f.__name__='sprout%d'%k; sprite(-30,30,-2,18,shadow=False)(f)
@sprite(-28,28,-4,56)
def coop():
    w=plank((1.5,1.2,.95)); [box(0,1,3+k*5.1,36,1.3,4.8,w,.25,jit=.1) for k in range(6)]; box(0,9,3,35,15,31,plank((.7,.55,.45))); [box(s*18,9,0,1.8,17,34,plank((1.5,1.2,.95),'z'),.3) for s in(-1,1)]; r=mat('corr',(.8,.6,.52),30,.6,.4,bump=.8); box(-11.5,8,34+7,27,24,1,r,.1,(0,-35,0)); box(11.5,8,34+7,27,24,1,r,.1,(0,35,0)); poly([(-18,0),(18,0),(0,13)],1.2,w,1,.2,(0,0,34)); box(0,.1,9,13,1.2,13,mat(None,(.02,.02,.02),dirt=0),.2); mw=steel((.5,.5,.5)); [tube([(-6+i*2.4,-.7,9),(-6+i*2.4,-.7,22)],.16,mw) for i in range(6)]; [tube([(-6.4,-.7,9.6+i*2.4),(6.4,-.7,9.6+i*2.4)],.16,mw) for i in range(6)]; box(0,-2.2,7.6,18,4,.9,w)
def pigeon_(c1,c2):
    b=mat(None,c1,rough=.6,noise=.3,dirt=.2); n=mat(None,c2,rough=.35,noise=.3,dirt=.1,metal=.2); ball(0,3,5.2,3.6,b,(1.5,.95,.95),(0,18,0)); ball(3.9,3,8.6,1.9,n,(1,.95,1.1)); ball(3.2,3,7,2.1,n); ball(5.7,3,8.5,.55,mat(None,(.25,.2,.18)),(1.8,.8,.7)); ball(4.6,1.4,9,.33,mat(None,(.8,.35,.05),rough=.1,dirt=0)); poly([(-9.5,3.6),(-3,3.2),(-2.6,6.4),(-9,4.8)],2.2,b,2,.3); [box(-1.2,.6,4.6+k*1.2,5.4-k,.5,.45,mat(None,(.15,.15,.18)),.1,(0,14,0)) for k in(0,1)]; [tube([(s,3,2.6),(s+.2,3,.4),(s+1.6,2.4,.2)],.25,mat(None,(.65,.25,.2))) for s in(-.6,.9)]
@sprite(-12,9,-2,13,ppu=8)
def pigeon1(): pigeon_((.48,.5,.54),(.2,.34,.32))
@sprite(-12,9,-2,13,ppu=8)
def pigeon2(): pigeon_((.72,.7,.68),(.35,.24,.36))
@sprite(-17,17,-4,34)
def firebarrel():
    r=rusty((.75,.6,.52)); lathe(0,11,0,[(0,0),(10.6,0),(10.9,.5),(10.7,1),(10.6,9),(11.1,9.6),(10.6,10.2),(10.6,18),(11.1,18.6),(10.6,19.2),(10.6,28),(11,28.4),(10.4,28.6),(10.2,28),(10.2,8),(0,8)],r); rnd=random.Random(3); dk=mat(None,(.02,.015,.01),dirt=0)
    for i in range(12): a=rnd.uniform(3.3,6.1); x=math.cos(a)*10.75; y=11+math.sin(a)*10.75; cyl(x,y,rnd.uniform(4,15),1,.5,mat(None,(1,.4,.1),emit=(.9,.22,.03),es=1.2,dirt=0),rot=(90,0,math.degrees(a)+90)); 
    [box(rnd.uniform(-6,6),11+rnd.uniform(-4,4),18,2,2,13,plank((.4,.3,.25),'z'),.2,(rnd.uniform(-25,25),rnd.uniform(-25,25),0)) for _ in range(6)]
@sprite(-24,24,-4,32)
def sawhorse():
    w=plank((2.0,1.6,1.2)); box(0,6,21,30,3,3.6,w,.3); [box(x,6+s*4,0,2.2,1.6,22.6,plank((1.9,1.5,1.1),'z'),.25,(s*-18,sg*8,0)) for x,sg in((-11,1),(11,-1)) for s in(-1,1)]; box(2,4,24.6,34,6,1.4,w,.2,(0,0,4)); poly([(-9,0),(8,1.6),(8,3.6),(-9,6)],.3,steel(),0,.02,(0,.6,26)); box(-10,.7,27,5,1.2,6,oak((1.3,.75,.4)),.6); [tube([(x,4,26.4),(x,4,28)],.25,steel()) for x in(12,14,16)]
@sprite(-13,13,-6,8,shadow=False)
def stash():
    box(0,3,-.2,20,7,1,mat(None,(.015,.012,.01),dirt=0)); box(-3,-1.4,.6,22,3.4,1.2,plank((1.8,1.4,1.1)),.2,(0,3,8)); box(2,4,.6,8,4,3.4,paper((.7,.5,.3)),.3,(0,0,12))
@sprite(-8,8,-3,24)
def lantern(): glb('/home/claude/work/slp/Lantern_01.glb',0,4,0,h=19)
@sprite(-22,22,44,78,shadow=False)
def potrack():
    i=iron(); box(0,3,70.5,32,1.2,3.2,walnut((1.3,.9,.6))); tube([(-15,1,70),(15,1,70)],.4,i)
    for k,(x,r_) in enumerate(((-11,4.4),(0,5.4),(11,4))): tube([(x,1,70.4),(x+.8,.4,71),(x,.2,69),(x,.4,66)],.25,i); m=(steel((.55,.56,.58),wear=.8),iron((.05,.05,.05)),mat(None,(.75,.36,.2),rough=.3,metal=.95,wear=.6,dirt=.6))[k]; box(x,.4,63-r_*.2,1.3,.7,6,m,.3); lathe(x,.4,63-r_*1.15,[(0,0),(r_*.86,0),(r_,1.8),(r_*.94,1.8),(r_*.8,.5),(0,.5)],m,rot=(90,0,0))
@sprite(-20,20,-3,10)
def blanketroll():
    m=cloth((.4,.32,.26),18); 
    def f(u,v): a=v*2*math.pi; x=-15+30*u; e=(abs(math.cos(a))**.35)*(1 if math.cos(a)>0 else -1); s_=(abs(math.sin(a))**.6)*(1 if math.sin(a)>0 else -1); return (x+math.sin(v*9)*.4,5+6*e,3.2+3.1*s_+math.sin(u*17)*.12)
    grid(f,40,40,m); [box(x,5,.2,1.4,12.6,6.3,cloth((.62,.5,.36),12),.5) for x in(-11.5,11.5)]
@sprite(-17,17,-4,72)
def mailbox():
    w=plank((1.5,1.2,.95),'z'); box(0,6,0,3.6,3.6,40,w,.4); p=paint((.12,.2,.34),wearcol=(.45,.3,.2)); box(0,6,40,24,10,11,p,.5); 
    o=cyl(0,6,41,5.4,24,p,rot=(0,90,0)); o.location=(0,6,51); o.scale=(.9,.93,1); box(0,.6,48,17,.5,1.8,mat(None,(.02,.02,.02),dirt=0),.2); box(0,.7,42.4,10,.3,3.4,brass(),.1)
@sprite(-22,22,-4,26)
def salvage():
    r=random.Random(9); 
    for i in range(16): x=r.gauss(0,7); z=max(0,9-abs(x)*.6)*r.random(); y=r.uniform(1,11); k=i%5; rt=(r.uniform(-60,60),r.uniform(-60,60),r.uniform(0,180)); [lambda:cyl(x,y,z,2.4,6,rusty(),rot=rt),lambda:box(x,y,z,8,5,.4,mat('corrug',(1,1,1),20,.5,.5),.05,rt),lambda:tube([(x-7,y,z+1),(x,y-2,z+4),(x+7,y,z+2)],.7,rusty()),lambda:lathe(x,y,z+3,[(1.5,-.7),(4,-.7),(4,.7),(1.5,.7),(1.5,-.7)],iron(),rot=rt),lambda:box(x,y,z,7,4,4,steel(),.4,rt)][k]()
    tube([(-9,2,8),(-2,0,14),(4,1,10),(10,2,13)],.35,mat(None,(.7,.3,.08),rough=.4)); tube([(-12,3,3),(-4,0,9),(5,1,5),(13,3,8)],.3,mat(None,(.1,.1,.1)))
@sprite(-20,20,-4,32)
def strongbox():
    g=paint((.24,.27,.2),wearcol=(.45,.34,.24)); box(0,7,0,30,14,22,g,.7); box(0,7,22,31,15,4.4,g,.8); i=iron((.1,.1,.1)); [box(x,-.4,0,2.6,1,26.6,i,.2) for x in(-11,11)]; box(0,-.7,15.6,6.4,1.2,8,brass(),.4); cyl(0,-1.6,18.8,1,1,i,rot=(90,0,0)); box(0,-1.5,16.4,.6,.4,2.4,mat(None,(.01,.01,.01),dirt=0),.1); [ball(s*13.6,-.2,z,.5,i) for s in(-1,1) for z in(3,11,19)]; tube([(-5,-.6,9),(-5,-2.4,8),(5,-2.4,8),(5,-.6,9)],.6,steel())
def fuse(on):
    g=paint((.35,.38,.37),wearcol=(.4,.28,.2)); box(0,3,32,18.6,6,24.5,g,.6); box(-11,-3,32.4,.8,8,23.6,g,.3,(0,0,-24)); [cyl(x,3,24-24,.9,32,steel((.45,.45,.46))) for x in(0,)]; box(0,-.2,34,15,.4,20.5,paint((.16,.17,.17)),.1)
    for k,(x,z) in enumerate(((-4,45),(4,45),(-4,37),(4,37))): cyl(x,-.8,z,2.4,1.4,mat(None,(.8,.78,.72),rough=.2),rot=(90,0,0)); cyl(x,-1.6,z+.8,1.3,.6,mat(None,(1,.7,.25),emit=(1,.55,.15),es=2.5 if on else 0,dirt=0) if on else mat(None,(.15,.1,.08)),rot=(90,0,0))
    box(0,-.7,51.4,8,.3,2,paint((.85,.65,.1),wear=.2),.05)
@sprite(-15,13,-3,60)
def fusebox(): fuse(1)
@sprite(-15,13,-3,60)
def fusebox_off(): fuse(0)
@sprite(-20,20,-4,14)
def chore0():
    p=plank((1.8,1.45,1.15)); box(-2,4,2.4,30,4.4,1.3,p,.2,(0,-9,4)); box(3,2,0,26,4,1.3,p,.2,(0,0,-6)); box(-4,7,0,24,4,1.2,p,.2,(0,3,9)); [tube([(x,1,1.3),(x+.4,1,4.4)],.22,steel()) for x in(-4,2,7)]; box(12,2,0,2,8,1.6,oak((1.4,.8,.45)),.5,(0,0,50)); box(15,4.6,0,5.4,2.2,2.2,steel(),.3,(0,0,50))
@sprite(-10,10,32,58,shadow=False)
def chore1():
    tube([(0,3,56),(0,3,46),(1,2,42)],.45,mat(None,(.1,.1,.1))); box(0,3,53,7,3,4,mat(None,(.75,.7,.6),rough=.4)); [tube([(1,2,42),(1+s*3,1,39),(1+s*4,1,36)],.22,mat(None,(.75,.38,.15),metal=.9,rough=.3)) for s in(-1,.2,1)]
@sprite(-22,22,34,56,shadow=False)
def chore2():
    s=steel((.42,.43,.44),wear=.7); cyl(-20,4,46,2.6,40,s,rot=(0,90,0)).location=(0,4,46); [lathe(x,4,46,[(2.6,-1),(3.6,-1),(3.6,1),(2.6,1)],rusty(),rot=(0,90,0)) for x in(-10,1,12)]; cyl(1,4,40,.8,4,rusty()); box(-4,1,48,7,.4,3,cloth((.6,.55,.45)),.3,(0,20,0))
@sprite(-24,24,-4,30)
def genparts():
    box(-3,6,0,28,12,7,paint((.2,.27,.18))); cyl(-7,6,7,4,10,steel(),rot=(0,90,0)); cyl(9,5,0,5,4,rusty()); box(14,3,0,7,5,5,steel(),.4,(0,0,30)); [tube([(-14+i*3,1,7),(-12+i*4,-1,10),(-9+i*5,0,6)],.3,mat(None,((.6,.1,.1),(.1,.1,.1),(.7,.6,.1))[i])) for i in range(3)]; label(-8,-.3,2,7,3)
@sprite(-26,26,-4,48)
def generator():
    y=paint((.72,.5,.1),wearcol=(.3,.2,.13)); i=iron((.07,.07,.07)); [tube([(x,1,1),(x,1,30),(x,14,30),(x,14,1)],.8,y,smooth=False) for x in(-19,19)]; [tube([(-19,yy,z),(19,yy,z)],.8,y,smooth=False) for yy in(1,14) for z in(1,30)]; box(-7,8,5,18,11,14,i,.8); [box(-7,2,6+k*2,16,.6,.8,steel(),.1) for k in range(6)]; cyl(8,8,6,6,14,steel(),rot=(0,90,0)); box(0,8,22,30,11,7,paint((.55,.12,.08)),1.6); cyl(-6,8,29,1.6,1.4,i); cyl(12.6,8,27,1.8,14,rusty()); cyl(12.6,8,41,2.3,1,rusty()); box(10,1.5,19,9,1,7,paint((.25,.26,.26)),.3); cyl(8,.6,21,1.4,.6,mat(None,(.9,.88,.8)),rot=(90,0,0)); box(12.6,.8,21,2.4,.4,2.4,paint((.6,.1,.08)))
@sprite(-34,34,-4,50)
def piano():
    w=mat('t_walnut',(.62,.36,.24),60,.28,coat=.5,wear=.5,wearcol=(.5,.32,.2),dirt=.6); box(0,11,0,57,12,44,w,.7); box(0,10,44,60,15,1.8,w,.7); box(0,2.4,19,56,13,3.4,w,.6); iv=mat(None,(.9,.86,.74),rough=.25,dirt=.35); bk=mat(None,(.03,.03,.03),rough=.2)
    n=30; [box(-24+k*48/n+.8,-.6,22.4,48/n-.14,8,1.1,iv,.12) for k in range(n)]; [box(-24+(k+1)*48/n,1.4,23.2,.95,5,1.5,bk,.15) for k in range(n-1) if k%7 not in(2,6)]; [box(s*26.4,-.2,19,3.6,10,6.4,w,.6) for s in(-1,1)]; [lathe(s*24,-1.2,0,[(0,0),(1.6,0),(1.2,2),(2.0,8),(1.4,14),(2.2,19),(0,19)],w) for s in(-1,1)]; box(0,4.6,31,22,.8,10,w,.3,(-14,0,0)); box(-3,3.6,31.6,8,.3,9,paper((.9,.86,.74)),.05,(-14,0,0)); box(5,3.6,31.6,7.6,.3,9,paper((.88,.84,.72)),.05,(-14,0,2)); [box(s*17,4.6,28,16,.4,12,mat('t_walnut',(.42,.24,.17),50,.3,coat=.4),.8) for s in(-1,1)]; [box(x,3.6,1.4,3,3,.7,brass(),.3) for x in(-3,3)]
    [lathe(s*18,5,34,[(0,0),(.5,0),(.5,2.6),(1.4,3),(1.2,3.6),(0,3.6)],brass()) for s in(-1,1)]; [cyl(s*18,5,37.4,.8,4.4,mat(None,(.92,.88,.76))) for s in(-1,1)]
BC=[(.42,.12,.1),(.14,.22,.34),(.16,.28,.18),(.5,.38,.16),(.3,.2,.14),(.55,.48,.38),(.22,.14,.25),(.1,.1,.12)]
def books(x0,x1,y,z,h,seed,d=7):
    r=random.Random(seed); x=x0
    while x<x1-1.4:
        w=r.uniform(1.2,2.7); hh=h*r.uniform(.72,.97); c=r.choice(BC); tilt=0
        if r.random()<.1: tilt=-12; x+=1.4
        b=mat('t_leather' if False else 'Ground055S',tuple(1.3*q for q in lin(c)),20,.6,bump=.1,wear=.5,wearcol=(.6,.5,.38),dirt=.4); box(x+w/2,y+d/2,z,w*.95,d*r.uniform(.85,1),hh,b,.25,(0,tilt,0)); 
        if r.random()<.6: [box(x+w/2,y+d/2-d*.5-.02,z+hh*q,w*.8,.12,.3,brass(),.02,(0,tilt,0)) for q in(.2,.78)]
        x+=w+.08+(1.6 if tilt else 0)
@sprite(-23,23,-4,80)
def bookshelf():
    w=walnut((1.1,.72,.5)); [box(s*17,6,0,1.8,12,74,w,.4) for s in(-1,1)]; box(0,11.6,0,34,.8,74,walnut((.6,.42,.32))); [box(0,6,z,33.4,11.4,1.4,w,.3) for z in(2,19.4,37,54.6)]; box(0,5.6,73,38,14,2,w,.6); [books(-15,15,.8,z+1.4,13.6,i+20) for i,z in enumerate((2,19.4,37,54.6))]
@sprite(-22,22,-4,80)
def lookout():
    w=plank((1.6,1.3,1.0),'z'); q=plank((1.7,1.35,1.05)); [box(s*10,y,0,2.2,2.2,73,w,.3,(0,s*-7,0)) for s in(-1,1) for y in(2,14)]; [box(0,1,z,ww,1.4,2,q,.2) for z,ww in((14,25),(32,21),(50,17))]; box(0,1,20,28,1.2,1.8,q,.2,(0,38,0)); [box(-14+k*4.7,8,74,4.5,18,1.4,plank((1.7,1.35,1.05),'y'),.2) for k in range(7)]
@sprite(-4,26,-6,6,shadow=False)
def spyglass():
    b=brass(); cyl(0,0,0,2.3,10,b).location=(4,0,0); bpy.context.scene.collection.objects[-1].rotation_euler=(0,math.pi/2,0); o=cyl(0,0,0,2.8,8,mat('t_leather',(.8,.5,.3),20,.6)); o.location=(12,0,0); o.rotation_euler=(0,math.pi/2,0); o=cyl(0,0,0,3.4,5,b); o.location=(18.6,0,0); o.rotation_euler=(0,math.pi/2,0)
@sprite(-34,34,-4,60)
def greenhouse():
    p=paint((.72,.74,.7),wearcol=(.35,.25,.18)); g=mat(None,(.75,.88,.86),rough=.05,alpha=.16,dirt=.1,bump=0); 
    for y in(0,15):
        tube([(-28,y,11),(-28,y,40),(0,y,54),(28,y,40),(28,y,11)],.8,p,smooth=False); [tube([(x,y,11),(x,y,40+(28-abs(x))/2)],.5,p,smooth=False) for x in(-14,0,14)]; tube([(-28,y,26),(28,y,26)],.5,p,smooth=False)
    [tube([(x,0,z),(x,15,z)],.7,p,smooth=False) for x,z in((-28,40),(0,54),(28,40),(-28,11),(28,11))]; poly([(-28,11),(28,11),(28,40),(0,54),(-28,40)],.2,g,0,0); poly([(-28,11),(28,11),(28,40),(0,54),(-28,40)],.2,g,15,0)
@sprite(-50,50,-4,66)
def linepoles():
    w=plank((1.5,1.2,.95),'z'); [box(s*44.6,5,0,2.6,2.6,63,w,.4) for s in(-1,1)]; [box(s*44.6,5,58,10,1.8,1.8,plank((1.5,1.2,.95)),.3) for s in(-1,1)]
WASH=[((.72,.7,.64),16,0),((.45,.16,.14),20,1),((.2,.3,.4),15,0),((.62,.55,.4),20,1),((.35,.4,.3),15,0)]
for i,(c,l,k) in enumerate(WASH):
    def f(c=c,l=l,k=k,i=i):
        def g(u,v): x=(u-.5)*13*(1+.05*v); z=-l*(1-v); return (x,2+math.sin(u*9+i)*.9*(1-v*.6)+math.sin(z*.4+i)*.3,z)
        grid(g,26,26,cloth(c,16),thick=.25)
        if k: [grid(lambda u,v,s=s:(s*(6.4+(u)*4.6*(1-v*.0)),2+math.sin(u*6)*.5,-2.4-u*6-(1-v)*4.6),10,10,cloth(c,16),thick=.25) for s in(-1,1)]
        [box(x,1.4,-1.4,.8,1,3,oak((1.8,1.4,.9)),.15) for x in(-4.6,4.6)]
    f.__name__='wash%d'%i; sprite(-14,14,-24,4,shadow=False)(f)
