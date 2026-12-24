from props3 import *
# ---- set dressing for the sites; it all stands against the back wall ----
def D(x0,x1,z1,ppu=5,**k): return sprite(x0,x1,-4,z1,ppu=ppu,**k)
def WALL(x0,x1,z0,z1,ppu=5): return sprite(x0,x1,z0,z1,ppu=ppu,shadow=False)
VEG=lambda c:mat(None,c,rough=.5,noise=.35,bump=.2,dirt=.3)
@D(-60,60,52)
def d_counter():
    w=walnut((1.1,.78,.6)); box(0,14,0,104,16,31,w,.5); [box(-39+k*26,5.6,3,22,1,24,walnut((.8,.56,.44)),.5) for k in range(4)]; box(0,13,31,110,21,2.4,mat('w_sandstone',(.8,.78,.74),40,.3,bump=.1),.5); box(-30,12,33.4,16,11,10,paint((.55,.5,.4)),.6); box(-30,9.4,43.4,13,6,3,paint((.2,.2,.2)),.4); [cyl(6+i*6,12,33.4,2.2,7+i%2*2,mat(None,((.42,.2,.07),(.15,.32,.2),(.7,.68,.6))[i%3],rough=.15)) for i in range(4)]; box(40,12,33.4,14,9,1.4,paper((.85,.8,.68)),.2,(0,0,8)); tube([(-46,12,33.4),(-46,12,47),(-40,10,49)],.5,brass()); lathe(-39,9.4,46,[(5,0),(2,3.4),(0,3.6)],paint((.1,.26,.18)))
@WALL(-15,15,50,102)
def d_cross(): [box(s*8,4,88,.7,.7,14,iron(),.1) for s in(-1,1)]; box(0,4,62,25,5,25,paint((.86,.86,.82)),.8); g=mat(None,(.12,.5,.24),emit=(.1,.6,.25),es=.35,dirt=.3); box(0,.8,65.5,6.4,2,18,g,.5); box(0,.8,71.3,18,2,6.4,g,.5)
@D(-34,34,70)
def d_bottles():
    w=walnut((1.0,.72,.56)); [box(s*30,6,0,2,11,64,w,.4) for s in(-1,1)]; [box(0,6,z,60,11,1.6,w,.3) for z in(1,17,33,49,63)]; box(0,11.4,0,60,.7,64,walnut((.6,.42,.34))); r=random.Random(5)
    for z in(2.6,18.6,34.6,50.6):
        x=-27
        while x<26:
            rr=r.uniform(1.3,2.3); h=r.uniform(5,11); c=r.choice([(.4,.18,.06),(.13,.3,.18),(.72,.7,.62),(.12,.2,.38),(.6,.58,.5)])
            if r.random()<.8: lathe(x+rr,r.uniform(4,8),z,[(0,0),(rr,0),(rr,h*.62),(rr*.4,h*.8),(rr*.4,h),(0,h)],mat(None,c,rough=.12,dirt=.35,bump=0),18)
            x+=2*rr+r.uniform(.2,2.4)
def stall(c1,c2):
    w=plank((1.4,1.15,.9),'z'); [box(s*47,y,0,2.6,2.6,(66 if y<10 else 74),w,.3) for s in(-1,1) for y in(2,24)]; box(0,12,22,96,26,2,plank((1.5,1.2,.95)),.3); [box(0,-.4,5+k*5.6,96,1.2,5.2,plank((1.3,1.05,.82)),.2) for k in range(3)]
    for i in range(12): 
        m=cloth(c1 if i%2 else c2,20); x=-54+i*9
        grid(lambda u,v,x=x:(x+u*9,-6+v*32,62+v*13-math.sin(v*math.pi)*1.6+math.sin(u*3+x)*.1),4,14,m,thick=.3); grid(lambda u,v,x=x:(x+u*9,-6-.3*math.sin(v*3),62-7*v-(abs(math.sin(u*math.pi)))*2.4*v),8,6,m,thick=.3)
    r=random.Random(3)
    for k,(c,s) in enumerate((((.62,.3,.08),1.7),((.32,.45,.16),3),((.55,.42,.24),2.1),((.5,.12,.1),1.8),((.7,.62,.4),2.2))):
        x=-37+k*18.6; [box(x+q*8,10,24,.8,15,5,plank((1.6,1.3,1.0)),.15) for q in(-1,1)]; [box(x,y,24,16.4,.8,5,plank((1.6,1.3,1.0)),.15) for y in(2.6,17.4)]; [ball(x+r.uniform(-6.6,6.6),r.uniform(4,16),27+r.uniform(0,3.4),s*r.uniform(.8,1.1),VEG(c),(1,1,.9),(r.uniform(0,90),0,0),14) for _ in range(26 if s<2.5 else 12)]
@D(-62,62,84)
def d_stall1(): stall((.5,.12,.1),(.72,.68,.58))
@D(-62,62,84)
def d_stall2(): stall((.13,.26,.3),(.7,.66,.55))
@D(-34,34,34)
def d_cabbages():
    r=random.Random(4)
    for x,z in((-15,0),(13,0),(-3,14)): [box(x,1+q*14,z+k*4.4,26,1,3.8,plank((1.5,1.2,.95)),.2) for q in(0,1) for k in range(3)]; [box(x+s*12.6,8,z,1,14,13,plank((1.4,1.1,.85),'z'),.2) for s in(-1,1)]; [ball(x+r.uniform(-9,9),r.uniform(3,12),z+13+r.uniform(-1,1.4),r.uniform(2.6,3.6),VEG((r.uniform(.25,.36),r.uniform(.4,.5),.18)),(1,1,.85),seg=14) for _ in range(9)]
@D(-44,44,40)
def d_schooldesks():
    for x in(-28,0,28):
        w=oak((1.1,.8,.58)); i=iron((.1,.1,.11)); box(x,8,21,20,12,1.6,w,.4,(6,0,0)); box(x,9,16,18,10,4,i,.3); [tube([(x+s*8,3,0),(x+s*8,9,8),(x+s*8,9,17)],.7,i) for s in(-1,1)]; [tube([(x+s*8,3,.6),(x+s*8,16,.6)],.6,i) for s in(-1,1)]; box(x,-6,12,13,9,1.2,w,.4); box(x,-10.6,18,13,1,9,w,.4); [tube([(x+s*5.4,-10,0),(x+s*5.4,-10,27)],.6,i) for s in(-1,1)]; [tube([(x+s*5.4,-2,0),(x+s*5.4,-2,12)],.6,i) for s in(-1,1)]
@D(-46,46,54)
def d_hospbed():
    s=paint((.8,.82,.8),wearcol=(.4,.35,.3)); [tube([(x,2,3),(x,2,h),(x,18,h),(x,18,3)],.9,s,smooth=False) for x,h in((-34,36),(34,28))]; [tube([(x,2+k*4,8),(x,2+k*4,h)],.4,s) for x,h in((-34,35),(34,27)) for k in range(1,4)]; box(0,10,14,66,17,1.4,s); box(0,10,15.4,64,16,5,cloth((.8,.8,.76),16),1.4); [cyl(x,y,0,1.7,1.4,iron(),rot=(90,0,0)) for x in(-34,34) for y in(2,18)]; blanket(-14,31,-.2,19,20.6,cloth((.36,.47,.5),18),.4,6,4); grid(lambda u,v:(-31+u*14,3+v*14,21+3.6*(max(0,1-(2*u-1)**4)**.5)*(max(0,1-(2*v-1)**4)**.5)),20,20,cloth((.85,.85,.82),16),thick=.3); cyl(-40,12,0,.6,50,steel()); [tube([(-40,12,49),(-40+q*5,12,51),(-40+q*5,12,48)],.3,steel()) for q in(-1,1)]; box(-35,12,38,5,1.6,9,mat(None,(.82,.86,.84),rough=.1,alpha=.75,dirt=.1),.7); tube([(-35,12,38),(-34,8,30),(-30,6,24)],.2,glassm())
@D(-24,24,40)
def d_wheelchair():
    s=steel(); [lathe(0,y,13,[(12,-.6),(13,-.6),(13,.6),(12,.6),(12,-.6)],iron(),40,(90,0,0)) for y in(2,16)]; [tube([(0,y,13),(12*math.cos(a),y,13+12*math.sin(a))],.16,s) for y in(2,16) for a in[k*math.pi/6 for k in range(12)]]; [lathe(16,y,4,[(3,-.6),(4,-.6),(4,.6),(3,.6),(3,-.6)],iron(),24,(90,0,0)) for y in(4,14)]; sb=mat('t_leather',(.25,.35,.42),20,.6,sat=.6); box(2,9,17,17,13,1.6,sb,.6); box(-8,9,19,1.6,13,17,sb,.6,(0,-8,0)); [tube([(-10,y,36),(-8,y,16),(10,y,16),(15,y,5),(19,y,3)],.6,s,smooth=False) for y in(2.6,15.4)]; [tube([(-9,y,26),(8,y,26),(9,y,18)],.6,s,smooth=False) for y in(2.6,15.4)]; [tube([(-10,y,36),(-14,y,36.4)],.8,iron()) for y in(2.6,15.4)]
@D(-20,20,44)
def d_xraytrolley(): s=steel(); [cyl(x,y,2,.6,30,s) for x in(-14,14) for y in(2,16)]; [box(0,9,z,32,18,1,s,.3) for z in(8,20,32)]; [cyl(x,y,0,1.2,1.4,iron(),rot=(90,0,0)) for x in(-14,14) for y in(2,16)]; lathe(-7,8,33,[(0,0),(4,0),(5.6,3),(5.2,3),(3.6,.6),(0,.6)],steel()); box(7,9,33,9,7,4,paint((.8,.8,.76))); [cyl(-10+i*5,8,21,1.6,6,mat(None,((.4,.18,.06),(.75,.73,.68))[i%2],rough=.15)) for i in range(5)]; box(0,9,9,20,10,5,cloth((.78,.78,.74)),1.4)
@D(-52,52,42)
def d_pews():
    for x in(-34,0,34): w=walnut((.95,.62,.46)); box(x-2,8,13,24,18,1.6,w,.4); box(x+11,8,0,1.8,20,34,w,.5,(0,5,0)); box(x-13,8,0,1.8,18,14,w,.5); box(x+12.4,8,33,3,21,2,w,.7); box(x+15.4,8,24,5,18,1,w,.3)
@D(-20,20,66)
def d_candelabra():
    i=iron((.08,.07,.07)); lathe(0,8,0,[(0,0),(7,0),(7,1),(2,3),(1,5),(1,44),(0,44)],i); [tube([(0,8,38),(s*6,8,39),(s*12,8,42),(s*12,8,46)],.6,i) for s in(-1,1)]; [tube([(0,8,40),(s*3.4,8,41),(s*6.4,8,43),(s*6.4,8,46)],.6,i) for s in(-1,1)]
    for k,x in enumerate((-12,-6.4,0,6.4,12)): lathe(x,8,46,[(0,0),(2.4,0),(2.6,.8),(0,.8)],i); h=(7,10,12,8,5)[k]; cyl(x,8,46.6,1.05,h,mat(None,(.92,.87,.73),rough=.4))
def bag(x,y,z,m,seed): 
    r=random.Random(seed); grid(lambda u,v:(x+7.4*(abs(math.cos(u*2*math.pi))**.6)*math.copysign(1,math.cos(u*2*math.pi))*math.sin(math.pi*max(.03,min(.97,v)))**.35,y+5*(abs(math.sin(u*2*math.pi))**.7)*math.copysign(1,math.sin(u*2*math.pi))*math.sin(math.pi*max(.03,min(.97,v)))**.35,z+3.1-3.1*math.cos(math.pi*v)+math.sin(u*18+seed)*.16),26,12,m)
@D(-40,40,30)
def d_sandbags():
    m=[cloth((.42,.36,.25),12),cloth((.38,.34,.25),12),cloth((.46,.39,.27),12)]; [bag(-30+i*13.4+(j%2)*6.6+(j>2)*4,6+(i%2)*.7,j*5.3,m[(i+j)%3],i*7+j) for j in range(4) for i in range(5-j//2-(j>1))]
@D(-56,56,44)
def d_wreck():
    r=rusty((.75,.68,.64)); dk=mat(None,(.012,.012,.014),dirt=0); side=[(-50,8),(-51,17),(-47,22),(-28,24),(-17,37),(14,37),(27,25),(46,22),(50,17),(50,8),(38,8),(35,13),(29,15),(23,13),(20,8),(-20,8),(-23,13),(-29,15),(-35,13),(-38,8)]; poly(side,30,r,0,.8); [poly(p,.6,dk,-.4,0) for p in([(-25,24.4),(-15.6,34.6),(-3,34.6),(-3,24.4)],[(0,24.4),(0,34.6),(12.6,34.6),(23,25.4)])]; [cyl(x,1.6,0,7.4,5,mat(None,(.05,.045,.045),rough=.9),rot=(90,0,0)).location.__setitem__(2,6.6) for x in(-29,29)]; [cyl(x,-1.2,0,4,1,rusty(),rot=(90,0,0)).location.__setitem__(2,6.6) for x in(-29,29)]; [tube([(x,-.3,10),(x,-.4,24)],.25,dk) for x in(-3.4,-26,16)]; box(1.6,-.6,20,4,.6,1,steel(),.2); [rock(rnd,-4,0,1,mat(None,(.7,.8,.8),rough=.1,dirt=0),seed=i) for i,rnd in enumerate((-20,-14,-6,3,9,31))]; box(-49,10,10,2,8,4,mat(None,(.6,.6,.5),rough=.2),.5)
@D(-46,46,112,ppu=4)
def d_tree():
    b=mat('w_bark',(.55,.5,.46),24,.95,bump=1,dirt=.4,sat=.4); r=random.Random(12)
    def br(p,d,l,t,n):
        q=[Vector(p)]; v=Vector(d).normalized(); 
        for k in range(5): v=(v+Vector((r.uniform(-.24,.24),r.uniform(-.2,.2),r.uniform(-.05,.2)))).normalized(); q.append(q[-1]+v*l/5)
        cu=tube([tuple(x) for x in q],t,b); 
        for i,pt in enumerate(cu.data.splines[0].points): pt.radius=1-.55*i/5
        if n:
            for k in range(3 if n>1 else 2): a=q[r.randrange(2,6)]; w=Vector((v.x+r.uniform(-1.1,1.1),v.y+r.uniform(-.6,.6),abs(v.z)*.6+r.uniform(0,.7))); br(tuple(a),w,l*r.uniform(.55,.75),t*.5,n-1)
    br((0,10,-1),(.05,0,1),46,3,0); br((1,10,40),(-.5,.1,1),34,1.9,3); br((1,10,42),(.6,0,1),36,1.9,3); br((0,10,30),(.9,.1,.6),26,1.2,2); br((0,10,34),(-.9,0,.7),26,1.2,2); [rock(x,7,0,1.4,concrete(),seed=x) for x in(-6,5,8)]
@D(-16,16,108,ppu=4)
def d_lamppost(): i=iron((.07,.08,.08)); lathe(0,8,0,[(0,0),(5,0),(5,3),(3,8),(2,12),(1.6,20),(1.4,80),(2.4,82),(0,82)],i); lathe(0,8,82,[(0,0),(3,0),(5,10),(6.2,11),(0,16),(1,18),(0,19)],i,6); lathe(0,8,82.6,[(2.8,0),(4.7,9.6),(0,9.8)],mat(None,(.75,.78,.7),rough=.15,alpha=.8),6); tube([(-7,8,76),(7,8,76)],.7,i)
@D(-48,48,42)
def d_fence(): i=iron((.09,.09,.09)); [tube([(-46,8,z),(46,8,z)],.8,i) for z in(6,32)]; [tube([(x,8,0),(x+(3 if x in(4,10) else 0),8-(6 if x in(4,10) else 0),37)],.6,i) for x in range(-44,46,6)]; [ball(x,8,38,1,i,(1,1,1.6)) for x in range(-44,46,6) if x not in(4,10)]
@D(-46,46,42)
def d_barrier(): c=concrete((.95,.93,.9),blotch=((.2,.17,.14),.06,.58)); poly([(-9,0),(9,0),(9,3),(4,12),(3,30),(-3,30),(-4,12),(-9,3)],1,c,0,.2).scale.__setitem__(1,1) ; bpy.context.scene.collection.objects[-1].hide_render=True; box(0,8,0,84,16,4,c,.6); box(0,8,4,84,9,24,c,1.4); [box(-34+k*17,3.2,12,8,.4,8,paint((.75,.55,.1) if k%2 else (.1,.1,.1)),.05,(0,30,0)) for k in range(5)]
@D(-44,44,44)
def d_sofa(): glb(F+'sofa.three-seat.glb',0,12,0,w=80,tint=(.62,.5,.42),dark=.9); box(-22,6,18,12,4,10,cloth((.4,.14,.1)),2,(10,0,12))
@D(-20,20,46)
def d_armchair(): glb(F+'chair.arm-classic.glb',0,12,0,h=36,tint=(.55,.42,.36))
@D(-34,34,40)
def d_dining(): glb(F+'table.coffee-rect.glb',0,10,0,h=22,tint=(.75,.6,.5)); glb(F+'chair.dining.glb',-26,8,0,h=33,rot=70,tint=(.7,.58,.5)); glb(F+'chair.dining.glb',25,6,0,h=33,rot=-110,tint=(.7,.58,.5)); lathe(-4,8,22,[(0,0),(4,0),(5,1),(0,.6)],paint((.8,.8,.76))); lathe(6,9,22,[(0,0),(1.8,0),(2.4,6),(2,6),(1.6,.6),(0,.6)],paint((.3,.4,.5)))
@D(-50,50,46)
def d_washers():
    for k,x in enumerate((-33,-11,11,33)): p=paint((.8,.81,.78),wearcol=(.4,.28,.2)); box(x,10,0,21,19,34,p,1); cyl(x,.6,16-1,6.6,1.4,steel(),rot=(90,0,0)); cyl(x,-.2,16-.6,5.2,.8,mat(None,(.05,.07,.09),rough=.05,dirt=.3),rot=(90,0,0)); box(x,.2,27,18,.8,4.6,paint((.3,.4,.42)),.2); [cyl(x-6+q*4,-.4,29,1,1,steel(),rot=(90,0,0)) for q in range(3)]
    box(33,-6,2,17,1,24,mat(None,(.05,.05,.06)),.3,(0,0,0)).hide_render=True; box(-11,6,34,15,11,7,plank((1.5,1.2,.9)),.4); grid(lambda u,v:(-18+u*14,2+v*9,41+2*math.sin(u*7)*math.sin(v*5)),20,20,cloth((.6,.3,.25)),thick=.4)
@D(-44,44,86)
def d_oven():
    b=mat('castle_brick_07',(.9,.78,.72),40,.95,bump=.9,dirt=.7); box(0,14,0,80,26,74,b,.6); d=mat(None,(.015,.012,.01),dirt=0); [ (box(x,.6,34,26,1,15,iron((.08,.08,.08)),.5),box(x,-.2,40,16,.8,1.4,steel(),.2)) for x in(-19,19)]; [box(x,.6,8,20,1,14,iron((.08,.08,.08)),.4) for x in(-19,19)]; box(0,-1,28,84,5,3,concrete(),.5); box(0,10,74,86,30,5,b,.6); tube([(30,-4,2),(35,-3,74)],1,oak((1.2,.9,.65))); box(35,-3.4,68,9,1,13,oak((1.2,.9,.65)),.4,(0,4,0)); [ball(-24+i*9,-1,33,3,mat(None,(.5,.28,.1),rough=.7,noise=.4),(1.4,.9,.8)) for i in range(4)]
@D(-48,48,44)
def d_seats():
    v=mat('t_velvet',(.55,.3,.28),30,.9,sat=.9,dirt=.5); i=iron((.12,.1,.08))
    for k in range(5): x=-36+k*18; box(x,11,14,15,4,24,v,1.8,(-9,0,0)); box(x,4,11,14,12,4,v,1.6,(-4 if k!=2 else 58,0,0)); 
    [box(-45+k*18,6,0,2,14,21,i,.7) for k in range(6)]; [box(-45+k*18,3.4,21,3,12,1.6,walnut(),.7) for k in range(6)]
@D(-46,46,50)
def d_bar():
    w=walnut((.9,.55,.4),rough=.3,coat=.3); box(0,14,0,86,14,34,w,.5); [box(-34+k*17,6.4,4,14,1,24,walnut((.65,.4,.3)),.6) for k in range(5)]; box(0,12,34,92,20,2.4,w,.8); tube([(-44,2,6),(44,2,6)],.9,brass()); [glb(F+'stool.bar-metal.glb',x,-2,0,h=27,tint=(.7,.6,.55)) for x in(-26,14)]; [tube([(-6+k*5,12,36.4),(-6+k*5,12,46)],.9,(brass(),walnut(),brass())[k]) for k in range(3)]; [lathe(24+i*5,10,36.4,[(0,0),(1.6,0),(1.9,5),(1.6,5),(1.4,.5),(0,.5)],glassm()) for i in range(3)]; lathe(-30,11,36.4,[(0,0),(2,0),(2,7),(.7,9.6),(.7,12),(0,12)],mat(None,(.12,.28,.14),rough=.1))
@D(-24,24,58)
def d_barberchair(): s=steel(rough=.2); l=mat('t_leather',(.75,.4,.35),20,.45,coat=.3); lathe(0,9,0,[(0,0),(11,0),(11,1.4),(3,3),(2.4,16),(0,16)],s); box(0,8,17,19,18,5,l,2); box(0,18,20,18,4,22,l,1.8,(-12,0,0)); box(0,23,43,11,3.4,7,l,1.4,(-12,0,0)); [ (box(s_*11,8,25,3,15,2,l,.8),tube([(s_*11,2,17),(s_*11,2,25)],.8,s)) for s_ in(-1,1)]; box(0,-7,5,13,6,1.4,s,.4,(24,0,0))
@D(-36,36,64)
def d_weights():
    i=iron((.08,.08,.085)); [tube([(x,6,0),(x,12,40)],1.2,paint((.45,.1,.08)),smooth=False) for x in(-28,28)]; [box(0,7+k*2,8+k*13,58,6,1.4,paint((.45,.1,.08)),.4) for k in range(3)]; [ (cyl(-23+q*11.5,8+k*2,0,(2.2+k*.4),8,iron(),rot=(0,90,0)).location.__setitem__(2,12+k*13),[cyl(-23+q*11.5+s*3.4,8+k*2,0,3.2-.3*k,2.4,i,rot=(0,90,0)).location.__setitem__(2,12.4+k*13) for s in(-1,1)]) for k in range(3) for q in range(5)]
@D(-20,20,72)
def d_punchbag(): tube([(0,8,56),(0,8,72)],.5,steel()); lathe(0,8,14,[(0,0),(7.4,.6),(8,3),(8.2,20),(7.8,39),(5,42),(0,42.6)],mat('t_leather',(.7,.42,.32),24,.5,wear=.4)); [lathe(0,8,z,[(8.1,-1),(8.5,0),(8.1,1)],iron()) for z in(20,34,48)]
@D(-28,28,74)
def d_telescope(): w=walnut(); b=brass(); [tube([(0,8,38),(x,y,0)],1.1,w) for x,y in((-15,0),(15,0),(1,20))]; o=cyl(0,0,0,4.4,36,b); o.location=(2,8,48); o.rotation_euler=(0,math.radians(52),0); o=cyl(0,0,0,5.6,9,b); o.location=(19,8,61.4); o.rotation_euler=(0,math.radians(52),0); o=cyl(0,0,0,2,9,iron()); o.location=(-16,8,34); o.rotation_euler=(0,math.radians(52),0); cyl(0,8,36,2.6,8,iron())
@D(-56,56,44)
def d_boat():
    h=paint((.17,.3,.36),wearcol=(.5,.4,.3),dirt=.8); 
    def f(u,v): x=-46+92*u; w=15*(1-abs(2*u-1)**2.6); z=5+18*v+7*abs(2*u-1)**2.4; return (x*(1+.08*v),10-w*(math.sin(v*math.pi/2)**.6),z)
    grid(f,50,14,h,thick=.6); tube([f(i/20,1) for i in range(21)],1,walnut()); [box(s*24,10,0,4,26,7,plank(),.4) for s in(-1,1)]; [box(x,9,18,3,22,1.4,plank((1.5,1.2,.95)),.3) for x in(-16,12)]; tube([(-34,2,30),(38,-2,12)],.9,oak()); 
@D(-28,28,76)
def d_vat(): c=mat(None,(.62,.3,.16),rough=.28,metal=.95,wear=.4,wearcol=(.9,.55,.3),dirt=.7,noise=.2); [cyl(x,y,0,1.4,12,iron()) for x in(-14,14) for y in(4,24)]; lathe(0,14,10,[(0,0),(10,0),(19,6),(20,12),(20,40),(17,48),(8,54),(4,58),(4,64),(0,64)],c); [lathe(0,14,z,[(20,-.8),(20.8,0),(20,.8)],brass()) for z in(24,48)]; cyl(0,-7,34,4,1.4,brass(),rot=(90,0,0)); cyl(9,-5,22,1.6,3,steel(),rot=(90,0,0)); tube([(4,14,72),(12,14,73),(18,14,68),(24,14,50),(24,14,0)],1.3,c)
@D(-58,58,40)
def d_conveyor(): i=paint((.3,.34,.34)); box(0,8,22,108,15,3,mat(None,(.05,.05,.05),rough=.9),1.2); [box(0,y,19.6,108,1.6,6,i,.3) for y in(0,16)]; [box(x,8,0,3,15,20,i,.3) for x in(-44,0,44)]; [cyl(x,8,21,2.6,14,steel(),rot=(90,0,0)) for x in(-54,54)]; r=random.Random(2); [ (cyl(-44+k*10,8+r.uniform(-3,3),25,2.8,7,steel()),cyl(-44+k*10,8,25,2.85,4,paint(((.6,.15,.1),(.15,.3,.45))[k%2]))) for k in range(9)]
@D(-50,50,66)
def d_crates():
    r=random.Random(6)
    for x,z,w,h in((-30,0,34,26),(6,0,30,24),(36,0,24,20),(-34,26,24,19),(-6,25,28,22),(-20,46,22,16)):
        p=plank((1.5+r.uniform(-.2,.3),1.2,.92)); n=max(3,int(h//5)); [box(x,2,z+k*h/n,w,1,h/n-.5,p,.2,jit=.1) for k in range(n)]; box(x,10,z,w-1,15,h-.4,plank((.9,.72,.58)),.2); [box(x+s*(w/2-2),1.2,z,3.2,1,h-.2,plank((1.3,1.05,.82),'z'),.2) for s in(-1,1)]
    text('GREYWATER DOCKS',6,.6,10,3,mat(None,(.12,.08,.06)))
@D(-72,72,72,ppu=4)
def d_tram():
    p=paint((.5,.12,.09),wearcol=(.35,.25,.2),dirt=.9); c=paint((.72,.66,.5),dirt=.9); box(0,16,10,134,30,22,p,1.6); box(0,16,32,134,30,24,c,1.4); box(0,16,56,138,32,5,paint((.3,.3,.3)),2); g=mat(None,(.05,.07,.09),rough=.06,dirt=.4,bump=0); [box(-56+k*16,.4,35,12.4,1,17,g,.8) for k in range(8)]; [box(0,.3,z,134,.6,.8,brass(),.1) for z in(31.6,14)]; [cyl(x+s*8,4,0,6,3,iron(),rot=(90,0,0)).location.__setitem__(2,6) for x in(-40,40) for s in(-1,1)]; box(0,8,6,120,10,5,iron(),.5); text('12',0,-.4,19,9,mat(None,(.8,.68,.4))); [tube([(-10,16,61),(0,16,70),(10,16,61)],.6,iron(),smooth=False)]; box(24,.0,35,12.4,.6,17,mat(None,(.7,.8,.8),rough=.1,alpha=.25),.2)
@D(-40,40,58)
def d_greens():
    [box(0,.6+q*16,0+k*6,70,1.2,5.6,plank((1.3,1.05,.82)),.3) for q in(0,1) for k in range(2)]; box(0,9,0,68,15,11,mat('w_soil',(.55,.5,.46),20,1)); glb(SLP+'fern_02.glb',-22,8,11,h=20); glb(SLP+'nettle_plant.glb',2,8,11,h=34); glb(SLP+'shrub_04.glb',24,8,11,h=24); glb(SLP+'weed_plant_02.glb',-8,4,11,h=17); glb(SLP+'anthurium_botany_01.glb',14,4,11,h=18)
@D(-24,24,70)
def d_potplant(): glb(F+'plant.floor-tall.glb',0,10,0,h=60,dark=.85)
@D(-20,20,50)
def d_potplant2(): glb(F+'plant.floor-02.glb',0,10,0,h=42,dark=.85)
@D(-42,42,54)
def d_desk():
    w=walnut((1.1,.75,.56)); box(0,11,26,76,20,2.4,w,.5); [box(s*27,11,0,20,18,26,w,.5) for s in(-1,1)]; [box(s*27,1.6,3+k*7.4,16,1,6.4,walnut((.85,.58,.44)),.4) for s in(-1,1) for k in range(3)]; [knob(s*27,.6,6+k*7.4) for s in(-1,1) for k in range(3)]; tube([(-24,14,28.4),(-24,14,41),(-17,10,45)],.5,brass()); lathe(-16,9,41,[(6,0),(2.4,4),(0,4.4)],paint((.1,.28,.2),rough=.2)); [box(6+k*.6,10,28.4+k*1.4,13,9,1.3,mat('Ground055S',lin(BC[k%8]),20,.7),.2,(0,0,r_)) for k,r_ in enumerate((4,-8,12))]; box(24,9,28.4,14,10,7,iron((.07,.07,.08)),1.2); [box(20+q*2.2,3.6,31+z*1.5,1.6,.6,1,paint((.8,.78,.7)),.2) for q in range(5) for z in range(2)]; box(24,12,35.4,12,.4,7,paper((.9,.88,.8)),.05,(-8,0,0))
@D(-30,30,58)
def d_filing():
    for k,x in enumerate((-19,0,19)): p=paint((.33,.38,.33) if k!=1 else (.42,.42,.38)); box(x,9,0,18,17,52,p,.5); [ (box(x,.2+(-6 if (k==2 and q==2) else 0),1.6+q*12.6,16.4,1.4,11.6,p,.4),box(x,-.9+(-6 if (k==2 and q==2) else 0),7+q*12.6,5,1.2,1.2,steel(),.2),box(x,-.6+(-6 if (k==2 and q==2) else 0),9.6+q*12.6,5,.3,2,paper(),.05)) for q in range(4)]
    box(19,-2,30,15,7,8,paper((.8,.74,.6)),.2)
@D(-22,22,76)
def d_vending(): p=paint((.6,.13,.1),wearcol=(.35,.25,.2)); box(0,11,0,36,20,70,p,1.4); box(-4,.6,20,24,.8,44,mat(None,(.05,.06,.07),rough=.08,dirt=.3),.6); [box(-4,.2,22+k*8.4,22,.5,.8,steel(),.1) for k in range(5)]; r=random.Random(1); [cyl(-12+q*4,-.2,23+k*8.4,1.4,4.4,mat(None,r.choice([(.7,.15,.1),(.1,.3,.5),(.75,.6,.1),(.15,.45,.2)]),rough=.2)) for k in range(5) for q in range(5) if r.random()<.4]; box(13,.4,34,5,1,16,steel(),.3); box(-4,.2,5,22,1,9,mat(None,(.02,.02,.02)),.5); text('COLD DRINKS',-3,.1,65.6,3.4,mat(None,(.92,.88,.78)))
@D(-24,24,92)
def d_phonebox():
    p=paint((.52,.1,.08),wearcol=(.35,.25,.2)); [box(s*17,y,0,3.4,3.4,82,p,.4) for s in(-1,1) for y in(1,33)]; box(0,17,80,40,38,8,p,1.4); box(0,17,0,38,36,3,concrete()); box(0,34,3,32,1,78,p); box(0,-.4,76,32,.6,5,paint((.9,.88,.8)),.1); text('TELEPHONE',0,-.8,77,4,mat(None,(.1,.1,.1))); g=mat(None,(.7,.8,.82),rough=.05,alpha=.2,dirt=.2,bump=0); box(0,1,4,31,.4,72,g,0); [box(0,.8,4+k*14.4,31,1,1.2,p,.1) for k in range(6)]; [box(x,.8,4,1.2,1,72,p,.1) for x in(-5,5)]; box(0,30,34,13,6,20,iron((.07,.07,.07)),.8); tube([(-5,26,50),(-8,24,46),(-8,24,38)],1.1,iron((.05,.05,.05)))
@D(-34,34,30)
def d_tyres(): t=mat(None,(.045,.043,.042),rough=.9,noise=.4,bump=.4,dirt=.3); [lathe(x,y,z,[(6,-3),(10,-3.6),(12,-2.4),(12.6,0),(12,2.4),(10,3.6),(6,3),(6,-3)],t,36,r_) for x,y,z,r_ in((-14,14,4,(0,0,0)),(-13,14,11,(0,0,0)),(-15,13,18,(0,0,0)),(14,14,4,(0,0,0)),(13,13,11,(3,0,0)),(28,6,12,(90,12,0)))]
@D(-26,26,46)
def d_drums(): [ (lathe(x,y,0,[(0,0),(9.6,0),(9.9,.6),(9.6,1.2),(9.6,11),(10.1,11.6),(9.6,12.2),(9.6,22),(10.1,22.6),(9.6,23.2),(9.6,33),(9.9,33.6),(9.3,34),(0,33.4)],paint(c,wearcol=(.4,.22,.14),dirt=.9))) for x,y,c in((-13,16,(.14,.28,.4)),(10,18,(.55,.14,.08)),(1,3,(.6,.5,.12)))]
@D(-40,40,84)
def d_hosetower(): w=plank((1.2,.95,.74),'z'); [box(x,10,0,3,3,80,w,.4) for x in(-30,30)]; box(0,10,76,66,4,4,plank((1.2,.95,.74)),.4); [grid(lambda u,v,x=x,c=c:(x+(u-.5)*3.4,8+math.sin(v*9+x)*.8,76-(70+x%7)*v),4,30,cloth(c,12),thick=.6) for x,c in((-20,(.55,.5,.4)),(-10,(.5,.16,.12)),(0,(.58,.52,.4)),(10,(.55,.5,.4)),(20,(.5,.16,.12)))]
@D(-30,30,62)
def d_mirrorstand(): w=walnut((.9,.6,.45)); box(0,10,0,54,14,24,w,.6); box(0,14,26,44,2,32,w,1); box(0,12.6,28,39,.6,28,mat(None,(.45,.52,.55),rough=.04,metal=.9,dirt=.5,noise=.1),.2); [cyl(-20+i*6,8,24,1.7,6+i%2*3,mat(None,((.2,.4,.3),(.55,.3,.1),(.7,.7,.65))[i%3],rough=.12)) for i in range(4)]; box(16,8,24,12,7,2,cloth((.72,.7,.64)),.8)
@D(-34,34,72)
def d_mannequin():
    for x,c in((-16,(.16,.18,.24)),(16,(.36,.12,.12))): lathe(x,9,0,[(0,0),(7,0),(7,1),(1,3),(.8,28),(0,28)],walnut()); m=cloth(c,18); grid(lambda u,v,x=x:(x+math.cos(u*2*math.pi)*(6.4+2.4*math.cos(v*6.5-.4)+(2.4 if v>.7 else 0)*(v-.7)*-3),9+math.sin(u*2*math.pi)*(4.4+1.4*math.cos(v*6.5-.4)),26+34*v),40,30,m,thick=.3); lathe(x,9,60,[(4,0),(2.4,2),(2.2,5),(0,6)],cloth((.7,.62,.5)))
@D(-52,52,58)
def d_ropes(): m=cloth((.55,.45,.3),10); [ [lathe(x,10,z*3+1.5,[(r0-1.5,-1.5),(r0+1.5,-1.5),(r0+1.5,1.5),(r0-1.5,1.5)],m,30) for z in range(n) for r0 in(9.5,)] for x,n in((-30,8),(-4,5))]; w=plank(); [lathe(30,y,22,[(0,-1),(18,-1),(18,1),(0,1)],w,30,(90,0,0)) for y in(0,20)]; cyl(30,10,22-9,9,18,m,rot=(90,0,0)); [box(30+s*10,10,0,3,24,8,plank(),.4) for s in(-1,1)]
@WALL(-30,30,30,84)
def d_noticeboard(): glbm=mat('w_sandstone',(.55,.42,.3),24,.95,bump=.3); w=walnut(); box(0,3,38,50,2,38,glbm,.2); [box(0,2.4,z,53,3,2.2,w,.4) for z in(36.6,75)]; [box(s*25.6,2.4,37,2.2,3,40,w,.4) for s in(-1,1)]; r=random.Random(8); [box(-18+(i%5)*9+r.uniform(-1,1),1.7,42+(i//5)*16+r.uniform(-2,2),r.uniform(6,9),.2,r.uniform(8,12),paper((r.uniform(.8,.95),r.uniform(.78,.9),r.uniform(.6,.85))),.02,(0,r.uniform(-8,8),0)) for i in range(10)]; [ball(-18+(i%5)*9,1.3,51.6+(i//5)*16,.7,paint(((.7,.1,.08),(.1,.3,.6),(.8,.6,.1))[i%3],wear=0)) for i in range(10)]
@WALL(-13,13,44,72)
def d_clock(): cyl(0,4,48,11,3,walnut((.8,.5,.4)),rot=(90,0,0)).location=(0,3,58); cyl(0,1.4,48,9.4,.6,mat(None,(.86,.83,.74),rough=.3,dirt=.4),rot=(90,0,0)).location=(0,1.2,58); [box(math.sin(a)*7.6,.8,58+math.cos(a)*7.6-.8,.5,.2,1.6,mat(None,(.1,.1,.1)),.02,(0,math.degrees(a),0)) for a in[i*math.pi/6 for i in range(12)]]; tube([(0,.6,58),(-3,.6,61.4)],.4,mat(None,(.05,.05,.05))); tube([(0,.6,58),(5,.6,63)],.28,mat(None,(.05,.05,.05)))
@WALL(-28,28,20,100)
def d_curtain(): tube([(-26,3,96),(26,3,96)],.9,brass()); [grid(lambda u,v,s=s:(s*(26-(u*17)*(1-.35*math.sin(v*math.pi*.6))),3+math.sin(u*26)*1.7,95-72*v),50,20,mat('t_velvet',(.42,.2,.18),30,.9,dirt=.5),thick=.4) for s in(-1,1)]
@WALL(-26,26,34,82)
def d_glow_xray(): box(0,4,46,36,4,28,paint((.7,.72,.7)),.6); box(0,1.8,48,32,.4,24,mat(None,(.75,.86,.95),emit=(.55,.72,.9),es=.7,dirt=.1,bump=0),.1); k=mat(None,(.12,.16,.22),dirt=0,bump=0); [tube([(s*2,1.4,67-i*3.6),(s*9,1.4,66-i*3.6),(s*10,1.4,62.4-i*3.4)],.5,k) for i in range(5) for s in(-1,1)]; tube([(0,1.4,49),(0,1.4,70)],1.1,k)
for i in range(3):
    def f(i=i):
        r=random.Random(20+i); m=mat(None,((.62,.08,.07),(.08,.09,.11),(.12,.25,.42))[i],rough=1,dirt=0,bump=0,noise=.3); 
        if i==0: text('GO HOME',0,1,50,13,m,ext=.05); tube([(-30,.9,47),(28,.9,48.4)],.6,m)
        elif i==1: text('6 PM = NO MORE',0,1,54,9,m,ext=.05); [tube([(x,.9,53),(x+.2,.9,53-r.uniform(4,11))],.3,m) for x in(-26,-9,14,27)]
        else: tube([(-24,.9,46),(-14,.9,62),(-6,.9,47),(4,.9,63),(12,.9,48),(24,.9,60)],1.1,m); text('we are still here',0,1,38,6,m,ext=.05)
    f.__name__='d_graffiti%d'%i; sprite(-44,44,30,72,ppu=5,shadow=False)(f)
