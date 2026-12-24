from props3 import *
import numpy as np, cv2
X0,X1=-40,520
def plane(x0,x1,z0,z1,y,m): 
    me=bpy.data.meshes.new('w'); me.from_pydata([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[],[(0,1,2,3)]); return link(me,m)
def slab(top,face='wood',fm=None,y0=-14,y1=46):
    """floor of this row and the one above it; the foot line is z=0"""
    for z in(0,100):
        box(240,(y0+y1)/2,z-1.6,640,y1-y0,1.6,top,.2)
        if face=='wood':
            j=plank((1.0,.8,.62)); [box(x,16,z-8.6,3.2,58,7,j,.25) for x in range(-32,530,24)]; box(240,-13.4,z-2.6,640,1.4,2,plank((1.5,1.2,.95)),.25); box(240,-12.6,z-11.8,640,1,10,plank((.95,.75,.6)),.2,jit=.05); box(240,16,z-12,640,57,1,mat('t_plaster',(.8,.76,.7),60,.95,norand=True),.1)
        elif face=='conc':
            c=concrete((.98,.96,.93),norand=True,blotch=((.16,.15,.14),.05,.62)); box(240,16,z-12,640,60,10.4,c,.5)
            rr=random.Random(5)
            for k in range(7): x=rr.randrange(0,480); [ (rock(x+d+rr.uniform(-5,5),-14,z-rr.uniform(2.5,10),rr.uniform(1.2,2.6),concrete((.6,.58,.56)),seed=k),tube([(x+d-8,-14.6,z-8.6),(x+d+8,-14.6,z-8.9)],.35,rusty())) for d in(0,480)]
        elif face=='steel':
            i=paint((.28,.17,.13),wearcol=(.4,.3,.24)); box(240,-12,z-3.4,640,4,1.6,i,.2); box(240,-11,z-11.4,640,1,8,i,.1); box(240,-12,z-12,640,4,1.4,i,.2); box(240,18,z-4.4,640,56,3,mat('corrug',(.9,.85,.8),40,.6,.4,norand=True),.1); [ball(x,-14.2,z-2.6,.6,i) for x in range(-36,520,16)]
        elif face=='stone':
            c=mat('large_grey_tiles',(.95,.92,.88),60,.9,norand=True,bump=.6); box(240,16,z-12,640,60,10.4,c,.6)
def window(x,z=34,w=34,h=44,boards=True,fr=None,arch=False):
    """glass sits in a recess at the back wall; x is its left edge"""
    y=44; f=fr or paint((.62,.6,.54),wearcol=(.36,.28,.2)); cx=x+w/2; g=mat(None,(.50,.62,.86),rough=.15,dirt=.35,noise=.35,emit=(.42,.58,.95),es=.42,bump=0); z=z+0
    box(cx,y+1,z,w,.6,h,g,.05); [box(cx+s*(w/2+1),y-1.4,z-1.4,2.8,4,h+3,f,.3) for s in(-1,1)]; [box(cx,y-1.4,z+q,w+5,4,2.6,f,.3) for q in(-1.8,h-.8)]; box(cx,y-.8,z,1.5,2,h,f,.2); box(cx,y-.8,z+h*.55,w,2,1.5,f,.2); box(cx,y-3.4,z-3.6,w+9,8,2,f,.4)
    if boards: p=plank((1.5,1.2,.92)); box(cx,y-4.4,z+h*.42,w+13,1.4,5.6,p,.25,(0,-15,0)); box(cx+1,y-5.2,z+h*.12,w+10,1.4,5,p,.25,(0,8,0)); [ball(cx+s*(w/2+3),y-6,z+h*.42+2.6+s*5.4,.5,steel()) for s in(-1,1)]
def pilaster(xs,m,w=12,d=5,cap=None):
    for x in xs: 
        box(x,46-d/2,0,w,d,90,m,.5)
        if cap: box(x,46-d/2-.6,82,w+4,d+1.4,6,cap,.5); box(x,46-d/2-.6,0,w+3,d+1.4,5,cap,.5)
def pipes(z,r,m,y=41,br=80): tube([(X0-60,y,z),(X1+60,y,z)],r,m,smooth=False); [ (box(x,y+2,z-r*1.5,2,5,r*3,m,.2),lathe(x+30,y,z,[(r,-1),(r*1.5,-1),(r*1.5,1),(r,1)],m,20,(0,90,0))) for x in range(-20,520,br)]
def radiator(x,z=2): r=paint((.66,.65,.58),wearcol=(.35,.25,.18)); [box(x+i*4.4,41,z+2,3.6,5,22,r,1.4) for i in range(9)]; [box(x+17.6,41,zz,40,2,2,r,.6) for zz in(z+4,z+20)]; tube([(x-4,41,z+6),(x-8,41,z+6),(x-8,42,0)],.8,r)
def frame_(x,z,w,h,pic): box(x,45,z,w,1.2,h,walnut((.7,.5,.4)),.3); box(x,44.3,z+1,w-2,.3,h-2,pic,.05)
PO=lambda i:mat('/home/claude/work/tx/ps%d.png'%i,(1,1,1),1,.9,dirt=.2)
def poster(x,z,i,w=17,h=24.5,tilt=0,y=45.5):
    me=bpy.data.meshes.new('p'); me.from_pydata([(-w/2,0,0),(w/2,0,0),(w/2,0,h),(-w/2,0,h)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); 
    for l,c in zip(uv.data,((0,0),(1,0),(1,1),(0,1))): l.uv=c
    m=bpy.data.materials.new('po'); m.use_nodes=True; N=m.node_tree.nodes; t=N.new('ShaderNodeTexImage'); t.image=img('/home/claude/work/tx/ps%d.png'%i); m.node_tree.links.new(t.outputs[0],N['Principled BSDF'].inputs['Base Color']); N['Principled BSDF'].inputs['Roughness'].default_value=.9; link(me,m,(x,y,z),(0,tilt,0))
def cornice(m,z=84,p=True): poly([(0,0),(0,4.6),(-3.4,4.6),(-2.4,2),(-.8,1),(-.8,0)],1,m) if 0 else [box(240,45-k*1.1,z+k*1.4,640,2+k*2.2,1.6,m,.3) for k in range(3)]
def skirting(m,h=6): box(240,45,0,640,2,h,m,.4); box(240,44.4,h,640,1.4,1.2,m,.3)
def cobweb(x,z,s): m=mat(None,(.8,.8,.78),alpha=.35,dirt=0,bump=0); [tube([(x,44,z),(x+s*(5+i*5),43,z-(20-i*5))],.08,m) for i in range(4)]; [tube([(x+s*(r*.25),44,z-r*.95),(x+s*r*.62,43,z-r*.62),(x+s*r*.95,44,z-r*.2)],.07,m) for r in(6,11,16,21)]
BAY={}
def bay(fn): BAY[fn.__name__]=fn; return fn
@bay
def shop0(v=0):
    slab(mat('t_tile',(.72,.68,.62),48,.45,dirt=.7,norand=True,bump=.2)); wl=mat('t_plaster',(.62,.72,.6),80,.9,norand=True,dirt=.6,blotch=((.22,.2,.14),.03,.6),peel=('brick',40,.66,.022,(.8,.75,.7)))
    plane(X0-60,X1+60,0,100,46,wl); wn=paint((.24,.31,.27),wearcol=(.5,.42,.32),dirt=.8); [box(x+7.8,45,0,15.4,2,31,wn,.5) for x in range(X0-60,X1+60,16)]; box(240,44,31,640,4,2,wn,.5); box(240,44.6,0,640,2.6,4.4,wn,.4); cornice(paint((.75,.73,.64),dirt=.6)); pilaster((0,160,320,480),wn,11,4,wn); window(60); pipes(80,1.1,paint((.4,.42,.38)))
    if v==0: poster(200,42,1); poster(222,44,2,14,20,3); w=walnut((1.1,.8,.6)); [box(400,41,z,62,8,1.4,w,.3) for z in(44,64)]; books(372,428,38,45.4,9,4,6); [cyl(376+i*8,41,65.4,2.2,6+i%3*2,mat(None,((.4,.2,.08),(.7,.68,.6),(.15,.3,.2))[i%3],rough=.2)) for i in range(7)]
    else: poster(395,42,4); radiator(200)
@bay
def shop1(): shop0(1)
@bay
def clinic0(v=0):
    slab(mat('vinyl',(.95,.95,.9),60,.35,dirt=.6,norand=True,bump=.1)); plane(X0-60,X1+60,0,100,46,mat('t_plaster',(.78,.88,.82),80,.8,norand=True,dirt=.55,blotch=((.36,.3,.2),.028,.62),peel=('concrete',60,.68,.02,(1,1,1)))); ti=mat('subway',(.86,.9,.86),40,.18,dirt=.7,norand=True,bump=.35,blotch=((.3,.22,.12),.05,.66)); box(240,45.4,0,640,1.6,40,ti,.1); box(240,44.6,40,640,3,2.2,paint((.18,.34,.3)),.5); cornice(paint((.8,.8,.75),dirt=.5),86); pilaster((0,160,320,480),mat('t_plaster',(.8,.9,.84),60,.8,dirt=.6),11,4); window(60)
    pipes(82,1.3,paint((.55,.56,.52))); pipes(77,.8,paint((.5,.2,.14)))
    if v==0: r=steel((.6,.62,.62)); tube([(182,42,30),(300,42,30)],1.1,r); [box(x,43.6,29,1.6,4,2,r,.3) for x in(186,240,296)]; poster(240,52,5,13,19); box(400,44,54,20,2,16,paint((.85,.85,.8)),.3); text('WARD 4',400,42.8,59,4.6,mat(None,(.1,.25,.22)))
    else: radiator(180); box(400,41,34,16,9,1.6,mat(None,(.85,.86,.84),rough=.15),.6); lathe(400,40,35,[(0,0),(3,0),(8,6),(8.6,6),(8.6,7),(7.4,7),(3,1.5),(0,1.4)],mat(None,(.88,.88,.85),rough=.12,dirt=.6)); tube([(400,44,50),(400,38,50),(400,36,47)],.8,steel()); box(400,45,56,15,.8,20,mat(None,(.55,.62,.65),rough=.08,metal=.7,dirt=.5),.3)
@bay
def clinic1(): clinic0(1)
@bay
def school0(v=0):
    slab(mat('herring',(.85,.75,.62),60,.45,dirt=.7,norand=True,bump=.15)); plane(X0-60,X1+60,0,100,46,mat('t_plaster',(.95,.87,.66),80,.9,norand=True,dirt=.6,blotch=((.3,.22,.12),.03,.62),peel=('brick',40,.69,.02,(.8,.75,.7)))); box(240,45.4,0,640,1.4,38,paint((.36,.2,.12),wearcol=(.6,.5,.36),norand=True,dirt=.7),.1); wd=oak((.9,.66,.48)); box(240,44.6,38,640,3,2.6,wd,.5); skirting(wd,6); cornice(paint((.78,.72,.6),dirt=.6)); pilaster((0,160,320,480),mat('t_plaster',(.95,.86,.66),60,.9,dirt=.6),11,4); window(60); pipes(80,1.1,paint((.6,.52,.38)))
    if v==0: 
        box(240,44.6,42,66,2.4,34,wd,.4); box(240,43.6,44,61,1,30,mat('t_plaster',(.05,.1,.08),50,.8,blotch=((.16,.2,.18),.06,.55)),.1); ch=mat(None,(.85,.86,.82),rough=1,dirt=0,bump=0); [tube([(214,43,68-i*5.6)]+[(214+q,43,68-i*5.6+math.sin(q*1.3+i)*.9) for q in range(3,18+(i*7)%16,2)],.2,ch) for i in range(4)]; lathe(256,43,58,[(6.4,-.2),(6.7,0),(6.4,.2)],ch,rot=(90,0,0)); [tube([(256+math.cos(a)*8.4,43,58+math.sin(a)*8.4),(256+math.cos(a)*11,43,58+math.sin(a)*11)],.2,ch) for a in[i*math.pi/4 for i in range(8)]]; box(240,42,41,60,4,1.2,wd,.3); poster(400,44,3)
    else: 
        box(236,44,50,70,2,4,wd,.4)
        for i in range(6):
            x=206+i*12; tube([(x,43,52),(x,39,51.6),(x,38.6,53)],.5,brass())
            if i%3!=1: cc=((.45,.14,.12),(.16,.26,.36),(.42,.36,.16),(.2,.32,.2))[i%4]; grid(lambda u,v,x=x:(x+math.sin((u-.5)*3.4)*(2.4+3.4*(1-v)**.7),40-math.cos((u-.5)*3.4)*2.4+math.sin(u*20)*.3*(1-v),50-20*(1-v)),20,14,cloth(cc),thick=.3)
        frame_(400,46,26,20,mat('w_grass',(1.4,1.3,1.0),40,.9))
@bay
def school1(): school0(1)
@bay
def flats0(v=0):
    wp=('/home/claude/work/tx/wp4.png',(1.35,1.2,1.1)) if v==0 else ('/home/claude/work/tx/wp1.png',(.85,.88,.8)); slab(mat('w_floor',(1.1,.95,.85),60,.5,dirt=.6,norand=True,bump=.25)); plane(X0-60,X1+60,0,100,46,mat(wp[0],wp[1],60,.92,norand=True,dirt=.55,bump=.05,blotch=((.2,.14,.09),.024,.64),peel=('brick',40,.60 if v==0 else .63,.02,(.85,.78,.72)))); wd=walnut((.9,.66,.52)); skirting(wd,8); box(240,45,72,640,1.8,2.2,wd,.4); cornice(paint((.74,.7,.62),dirt=.6)); window(60,fr=paint((.7,.68,.6))); pilaster((0,480),wd,9,3)
    if v==0: frame_(206,44,20,25,paper((.6,.5,.4))); frame_(232,50,12,15,paper((.7,.62,.5))); glb(F+'art.frame-landscape.glb',398,44,44,w=34); ball(206,44,58,4,mat(None,(.3,.25,.2)),(1,.06,1.2)); ball(206,44,50,5.6,mat(None,(.25,.2,.17)),(1,.06,1))
    else: radiator(190); glb(F+'art.frame-portrait.glb',400,44,42,h=27); box(290,45,44,5,1,8,mat(None,(.8,.77,.68),rough=.3),.3); poster(330,44,5,13,18,-4)
@bay
def flats1(): flats0(1)
@bay
def brick0(v=0):
    slab(concrete((.9,.88,.85),norand=True),'steel'); plane(X0-60,X1+60,0,100,46,mat('castle_brick_07',(.82,.72,.68),48,.95,norand=True,bump=.9,dirt=.6,blotch=((.1,.08,.07),.026,.62))); i=paint((.26,.17,.13),wearcol=(.42,.32,.26)); 
    for x in(0,160,320,480): box(x,42,0,11,1.6,90,i,.2); box(x,45,0,3,5,90,i,.2); box(x,38.6,0,11,1.6,90,i,.2); [ball(x+s*3.6,37.6,z,.6,i) for s in(-1,1) for z in range(6,88,12)]
    window(60,fr=i); pipes(80,2.2,rusty((.8,.7,.65))); pipes(74,1.1,paint((.2,.3,.34)))
    if v==0: box(240,43,40,26,4,30,paint((.3,.33,.32)),.6); [box(232+k*8,40.6,56,5,1,8,mat(None,(.08,.08,.08)),.3) for k in range(3)]; box(240,40.6,44,12,.6,6,paint((.75,.55,.1)),.1); tube([(240,43,70),(240,43,80)],.8,steel()); tube([(251,43,40),(262,43,30),(262,43,0)],.8,steel()); poster(400,40,1)
    else: lathe(236,40,48,[(7,-2.4),(10.4,-2.4),(10.4,2.4),(7,2.4),(7,-2.4)],paint((.55,.1,.07)),rot=(90,0,0)); [tube([(236+math.cos(a)*(5+k*.9),37+k,48+math.sin(a)*(5+k*.9)) for a in[j*.5 for j in range(14)]],.9,cloth((.5,.45,.36))) for k in range(3)]; text('FIRE',236,42,63,5,mat(None,(.7,.12,.08))); [box(400+dx,44,56,18,1.4,5,paint((.75,.72,.62)),.2) for dx in(0,)]; text('MIND YOUR HEAD',400,42.8,57.2,2.6,mat(None,(.1,.1,.1)))
@bay
def brick1(): brick0(1)
@bay
def nave0(v=0):
    slab(mat('monastery_stone_floor',(1.1,1.05,1.0),80,.8,dirt=.6,norand=True,bump=.5),'stone'); st=mat('medieval_blocks_05' if 0 else 'large_grey_tiles',(1.05,.98,.88),80,.9,norand=True,bump=.7,dirt=.6,blotch=((.2,.2,.14),.03,.64)); plane(X0-60,X1+60,0,100,46,st); s2=mat('w_sandstone',(.72,.66,.58),40,.85,bump=.4,dirt=.6)
    for x in(0,160,320,480): cyl(x,41,0,4.4,72,s2); [cyl(x+d,43,0,2.4,72,s2) for d in(-5.4,5.4)]; box(x,42,0,19,10,5,s2,.8); lathe(x,41,72,[(4.4,0),(5,1),(4.8,3),(8,8),(8.6,10),(0,10)],s2); box(x,42,82,20,10,4,s2,.6)
    for x in(0,160,320): tube([(x+7,42,82),(x+22,42,90),(x+46,42,97),(x+80,42,101),(x+114,42,97),(x+138,42,90),(x+153,42,82)],2.2,s2)
    # tall lancet window in the same place as every other window
    lead=mat(None,(.05,.05,.05)); rr=random.Random(4); gl=[(.42,.1,.09),(.1,.17,.42),(.5,.38,.13),(.12,.3,.24),(.55,.56,.5),(.6,.6,.52),(.5,.52,.5)]
    box(77,43.8,26,40,3,58,s2,.8)
    for cx in(68,86):
        box(cx,42.4,30,13.6,.8,44,lead,.1); lathe(cx,42.4,74,[(0,-.4),(6.8,-.4),(6.8,.4),(0,.4)],lead,rot=(90,0,0))
        for i in range(-3,4):
            for j in range(0,24):
                x=cx+i*4.4+(j%2)*2.2; z=31+j*2.2
                if abs(x-cx)>6 or (z>74 and math.hypot(x-cx,z-74)>5.6): continue
                ed=abs(x-cx)>4.2; c=gl[1] if ed and j%4<2 else gl[0] if ed else gl[rr.randrange(4,7)] if rr.random()<.8 else gl[rr.randrange(4)]
                o=box(x,41.8,z-1.4,2.75,.4,2.75,mat(None,c,rough=.12,emit=c,es=.5,dirt=.25,bump=0,noise=.3),.05,(0,45,0))
    if v==0: box(240,43,20,30,8,44,mat(None,(.05,.045,.04),dirt=0),2); lathe(240,38,20,[(0,0),(7,0),(7,2),(3,4),(3,6),(0,6)],s2); glb(SLP+'gothic_statue.glb',240,38,24,h=38,tint=(1.1,1.05,1)); box(240,37,16,34,14,4,s2,.8)
    else: [ (box(240+d,43.6,40,20,1,40,mat('t_velvet',(.5,.35,.3) if d<0 else (.35,.4,.62),30,.9,sat=.8),.2),box(240+d,42.8,56,3,.4,16,brass(),.1),box(240+d,42.8,64,10,.4,3,brass(),.1)) for d in(-16,16)]; tube([(218,42,81),(262,42,81)],.8,brass())
@bay
def nave1(): nave0(1)
@bay
def tunnel0(v=0):
    slab(mat('concrete2',(1.0,.98,.95),80,.7,norand=True,dirt=.6,bump=.3,blotch=((.12,.13,.13),.04,.55)),'conc'); [box(240,-11.6,z,640,2.6,.35,paint((.78,.6,.12),wear=.5,norand=True,noise=.4),.05) for z in(0,100)]; ti=mat('subway',(.74,.8,.76),40,.2,norand=True,dirt=.7,bump=.4,blotch=((.16,.14,.1),.022,.57),peel=('concrete2',70,.68,.02,(.8,.78,.75))); plane(X0-60,X1+60,0,100,46,ti); g=paint((.1,.26,.3),norand=True); box(240,45.4,52,640,1.2,7,mat('mosaic',(.4,.75,.8),40,.25,norand=True,dirt=.6),.1)
    for x in(0,160,320,480): box(x,42,0,13,8,90,concrete((.75,.75,.73)),1.2); [tube([(x+s*6,44,64),(x+s*12,43,80),(x+s*28,42,90)],2.4,concrete((.7,.7,.68))) for s in(-1,1)]
    [pipes(z,r,m,41-i,96) for i,(z,r,m) in enumerate(((78,1.3,mat(None,(.05,.05,.05))),(74,1.0,mat(None,(.09,.05,.04))),(70.6,1.0,mat(None,(.05,.07,.09))),(84,2.2,rusty())))]
    if v==0: box(240,44,30,88,2,18,g,.4); box(240,43,31.4,84,.6,15,paint((.84,.84,.78),wearcol=(.4,.3,.24),dirt=.6),.1); text('GREYWATER',240,42.4,35.6,9.4,mat(None,(.06,.12,.16))); box(400,45.4,18,24,1,33,steel((.4,.42,.42)),.3); poster(400,20,3,20,29,0,44.6)
    else: bn=oak((.8,.6,.45)); [box(240,38+k*3,14,70,2.6,1.2,bn,.3) for k in range(3)]; [box(240,43,20+k*5,70,1.2,3.4,bn,.3) for k in range(2)]; [box(240+d,40,0,3,9,14,iron(),.3) for d in(-28,28)]; box(400,45.4,18,24,1,33,steel((.4,.42,.42)),.3); poster(400,20,4,20,29,0,44.6)
@bay
def tunnel1(): tunnel0(1)
@bay
def timber0(v=0):
    slab(mat('boards',(1.5,1.2,.95),60,.8,norand=True,bump=.6,dirt=.6)); [box(x+7.9,45,0,15.5,2,100,mat('w_planks',(.8+.12*((x//16)%3),.72+.1*((x//16)%3),.66),60,.85,grain='z',bump=.7,dirt=.6),.4) for x in range(X0-60,X1+60,16)]; b=plank((1.1,.86,.66),'z'); pilaster((0,160,320,480),b,11,6); box(240,42,78,640,6,8,plank((1.1,.86,.66)),.6); [ (box(x+s*14,41,66,2.6,4,30,b,.4,(0,s*-45,0))) for x in(0,160,320,480) for s in(-1,1)]; window(60,fr=b)
    if v==0: [lathe(x,38,54,[(5,-1.6),(8,-1.6),(8,1.6),(5,1.6),(5,-1.6)],cloth((.5,.42,.28),12),rot=(90,0,0)) for x in(214,236)]; box(228,43,64,50,2,4,b,.4); tube([(396,41,70),(396,40,40),(400,40,20)],1.0,cloth((.5,.42,.28),12)); box(396,42,69,6,4,3,iron())
    else: w=plank((1.3,1.05,.82)); [box(240,40,z,70,9,1.6,w,.3) for z in(26,46)]; [cyl(214+i*13,39,27.6,4.4,8,paint(((.3,.34,.3),(.5,.2,.12),(.55,.5,.4))[i%3])) for i in range(5)]; [cyl(216+i*17,39,47.6,3.6,10,rusty()) for i in range(4)]; poster(396,42,2)
@bay
def timber1(): timber0(1)
@bay
def void0(v=0):
    """a bare shell where this storey has lost its floor"""
    plane(X0-60,X1+60,-20,120,46,mat('castle_brick_07',(.55,.48,.46),48,.95,norand=True,bump=1,dirt=.5,blotch=((.05,.045,.04),.026,.52),peel=('t_plaster',70,.62,.02,(.6,.56,.5)))); r=random.Random(3); [box(x,40,-7,4,14+r.uniform(-4,6),6,plank((.8,.65,.5)),.4,(r.uniform(-4,4),0,r.uniform(-6,6))) for x in range(-32,530,32)]; window(60,boards=False,fr=plank((.8,.65,.5))); pilaster((0,480),mat('castle_brick_07',(.6,.52,.5),48,.95,bump=1),12,5)
# open ground: transparent rows
def frame_row(v):
    slab_=mat('concrete2',(1.05,1.02,.98),60,.9,bump=.5,norand=True,blotch=((.2,.18,.16),.05,.6)); box(240,16,-12,640,60,12,slab_,.7); rr=random.Random(7+v)
    for k in range(9): x=rr.randrange(8,472); [ (rock(x+d,-14,-rr.uniform(3,10),rr.uniform(1.2,3),concrete((.6,.58,.56)),seed=k),tube([(x+d-9,-14.8,-8.6),(x+d+9,-14.8,-8.9)],.4,rusty())) for d in(0,480)]
    c=mat('concrete2',(.95,.92,.88),60,.9,bump=.5,dirt=.6,wear=.4,wearcol=(.62,.6,.56),blotch=((.2,.18,.16),.06,.6)); 
    for x in(0,160,320,480): box(x,30,0,13,13,100,c,.9); [rock(x+s*6,23,rr.uniform(10,80),2.2,concrete((.55,.53,.5)),seed=3) for s in(-1,1)]; tube([(x-5,23,20),(x-5.4,22.6,34),(x-5,23,46)],.4,rusty())
    b=mat('castle_brick_07',(.8,.7,.66),48,.95,norand=True,bump=1)
    if v==0: poly([(166,0),(312,0),(312,58),(300,54),(292,40),(276,44),(262,28),(240,31),(226,18),(204,22),(190,12),(166,15)],5,b,30,.5); 
    else: poly([(326,0),(474,0),(474,70),(456,66),(452,50),(440,54),(432,38),(410,36),(396,20),(360,24),(326,9)],5,b,30,.5); poly([(6,0),(70,0),(62,16),(40,14),(22,26),(6,24)],5,b,30,.5)
@bay
def frame0(): frame_row(0)
@bay
def frame1(): frame_row(1)
@bay
def ground0():
    box(240,16,-13,640,60,13,mat('cobble',(1.6,1.5,1.4),48,.7,norand=True,bump=.9,dirt=.4),.5); box(240,-15,-30,640,2,30,mat('w_soil',(.6,.55,.5),60,1,norand=True),.4); box(240,30,0,640,34,3,mat('paving' if 0 else 'slab_tiles' if 0 else 'concrete2',(1.1,1.08,1.04),80,.85,norand=True,bump=.4),.6); box(240,12.6,0,640,3,3.4,mat('large_grey_tiles',(1,1,1),40,.9,norand=True),.5); r=random.Random(2); [rock(r.uniform(0,470),r.uniform(-12,40),0,r.uniform(.5,1.8),concrete((.8,.78,.75)),seed=i) for i in range(40)]
def make_bay(n,ppu=4):
    reset(); random.seed(n); BAY[n](); tr=n.startswith(('frame','ground')); 
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.95,.97,1,1); bg.inputs[1].default_value=.75
    for x in(-40,140,320,500): l=bpy.data.lights.new('a','AREA'); l.size=130; l.size_y=60; l.shape='RECTANGLE'; l.energy=290000; l.color=(1,.97,.92); o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=(x-40,-190,175); o.rotation_euler=(Vector((x,30,30))-o.location).to_track_quat('-Z','Y').to_euler()
    z0=-30 if n=='ground0' else -12; cam(X0,X1,z0,40 if n=='ground0' else 88,ppu); render('bay_'+n,20)
    a=cv2.imread(OUT+'bay_'+n+'.png',cv2.IMREAD_UNCHANGED).astype(np.float32); f=40*ppu; W=480*ppu; b=a[:,f:f+W].copy(); k=np.linspace(0,1,f)[None,:,None]; b[:,:f]=a[:,f:2*f]*k+a[:,f+W:2*f+W]*(1-k); cv2.imwrite(OUT+'bay_'+n+'.png',np.clip(b,0,255).astype(np.uint8))
if __name__=='__main__':
    a=sys.argv[1:]; fz='-f' in a; a=[x for x in a if x!='-f'] or list(BAY)
    for n in a:
        if fz or not os.path.exists(OUT+'bay_'+n+'.png'):
            try: make_bay(n)
            except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
