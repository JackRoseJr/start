from props2 import *
F='/home/claude/work/fitp/'; SLP='/home/claude/work/slp/'
import bpy as _b
def text(s,x,y,z,size,m,rot=(90,0,0),ext=.15,align='CENTER'):
    c=_b.data.curves.new('t','FONT'); c.body=s; c.size=size; c.extrude=ext; c.align_x=align; o=_b.data.objects.new('t',c); _b.context.scene.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=[math.radians(a) for a in rot]; o.data.materials.append(m); 
    try: c.font=_b.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')
    except Exception: pass
    return o
W1=mat
# ---- site objects ----
@sprite(-24,24,-4,110)
def exitdoor():
    f=paint((.2,.24,.27),wearcol=(.42,.28,.2)); d=paint((.13,.2,.24),wearcol=(.4,.27,.2)); [box(s*17.4,2,0,3.6,6,84,f,.4) for s in(-1,1)]; box(0,2,83,38.4,6,4,f,.4); box(0,3.4,.4,31,2,82,d,.5); box(0,2.2,38,31,.7,3,steel(),.4); box(12,1.6,36,3,1.4,8,steel(),.4)
    [box(0,2.2,z,25,.5,22,paint((.11,.17,.2)),.5) for z in(8,)]; g=mat(None,(.45,.55,.65),rough=.1,dirt=.2,emit=(.35,.5,.75),es=.35); box(0,2.2,50,22,.5,26,g,.4); [box(x,1.9,50,.7,.4,26,f,.1) for x in(-5.5,5.5)]; box(0,1.9,62.6,22,.4,.7,f,.1); box(0,0,0,36,9,.9,concrete(),.3)
    box(0,1.4,91,28,3.4,13,paint((.06,.07,.07)),.5); box(0,-.5,92.2,26,.3,10.6,mat(None,(.12,.5,.32),emit=(.08,.55,.3),es=.75,dirt=.2),.1); text('EXIT',0,-.8,94,8.6,mat(None,(1,1,.95),emit=(.95,1,.9),es=1.6,dirt=0))
@sprite(-13,13,-5,5,shadow=False)
def squeakboard(): box(0,1,-1,19,8,1.5,plank((2.0,1.6,1.2)),.3,(0,5,0)); [ball(x,-2.6,.4,.4,steel()) for x in(-8,8)]; box(3,-3,-.6,8,.4,.3,mat(None,(.02,.02,.02),dirt=0),.05,(0,8,0))
@sprite(-9,9,-3,9)
def brick(): b=mat('t_brick',(.62,.5,.46),46,.95,bump=.9,wear=.7,wearcol=(.6,.4,.3)); box(0,2,0,10,5,4.6,mat('Ground048',(1.6,.95,.75),20,.95,bump=.8,wear=.8,wearcol=(.62,.4,.3)),.5,(0,0,14)); [rock(x,-1,0,.7,b,seed=i) for i,x in enumerate((-6,6.4,7.4))]
@sprite(-18,18,-4,30)
def missioncrate():
    p=paint((.26,.31,.2),wearcol=(.45,.36,.25)); box(0,7,0,23,13,19,p,.5); box(0,7,19,24.4,14.4,3,p,.5); [box(s*7.6,-.2,0,1.8,1,22,iron((.1,.1,.09)),.2) for s in(-1,1)]; r=paint((.86,.84,.76),wear=.3); box(0,.2,4.4,9.6,.5,9.6,r,.1); c=paint((.72,.12,.08),wear=.3); box(0,-.1,8,7,.4,2.4,c,.05); box(0,-.1,5.7,2.4,.4,7,c,.05); [tube([(s*12.4,4,11),(s*13.6,4,10),(s*13.6,10,10),(s*12.4,10,11)],.5,cloth((.4,.34,.22))) for s in(-1,1)]
def goalstand():
    w=walnut((1.0,.7,.52)); box(0,6,0,16,12,3,w,.5); box(0,6,3,12,9,29,w,.5); box(0,6,32,24,14,2,w,.6); box(0,6.5,34,18,12,1.4,w,.3,(14,0,0)); [box(s*3.9,5.6,36.2,7.6,10,.7,paper((.95,.92,.82)),.2,(14,s*-6,0)) for s in(-1,1)]; [box(s*3.9+0,3.6+k*1.2,37.2+k*.3,5.4,.15,.1,mat(None,(.2,.17,.15),dirt=0),.01,(14,s*-6,0)) for s in(-1,1) for k in range(5)]
@sprite(-20,20,-4,48)
def goal(): goalstand()
@sprite(-26,26,-4,40,shadow=False)
def bell():
    b=brass((.42,.3,.14),rough=.42); lathe(0,9,8,[(15,0),(15.8,.6),(15,2),(12.6,6),(11,12),(10.2,18),(8,21.6),(3,23),(0,23.2)],b); [lathe(0,9,z,[(r,-.5),(r+.7,0),(r,.5)],b) for z,r in((12,13.4),(26,10.4))]; ball(0,9,6.4,3,iron()); w=plank((1.5,1.2,.95)); box(0,9,32,48,5,5,w,.5); [tube([(s*5,9,30),(s*6.6,9,37.4),(s*5,5.4,37.6)],.8,iron()) for s in(-1,1)]
@sprite(-20,20,-4,70)
def signal():
    i=iron((.09,.09,.09)); [tube([(0,6,40),(x,y,0)],1,i) for x,y in((-14,2),(13,1),(2,16))]; cyl(0,6,36,1.6,12,i); box(0,6,46,19,14,17,paint((.18,.21,.2)),1.6); cyl(0,-.6,55,8,3,steel(),rot=(90,0,0)); cyl(0,-1.6,55.6,6.6,1.2,mat(None,(.55,.6,.62),rough=.06,dirt=.1),rot=(90,0,0)); [box(-5.4+k*2.7,-2.8,48.6,.4,.6,13,i,.05) for k in range(5)]; tube([(-9.6,6,50),(-13,6,57),(-9.6,6,62)],.6,i)
@sprite(-22,26,-4,78)
def tuner():
    g=paint((.24,.28,.2),wearcol=(.45,.35,.25)); box(0,8,0,33,14,30,g,.9); box(0,.6,2,30,.6,26,paint((.1,.11,.1)),.3); box(-5.4,0,16.4,14,.6,9.6,mat(None,(1,.75,.4),emit=(1,.55,.18),es=1.1,dirt=0),.3); [box(-11.4+k*1.5,-.4,17.4,.25,.2,(6 if k%4==0 else 3.6),mat(None,(.1,.05,.02),dirt=0),.02) for k in range(9)]; box(-4,-.5,16.8,.4,.2,8.8,mat(None,(.7,.05,.03),dirt=0),.02); cyl(9.4,-.6,19.6,4,1.4,mat(None,(.07,.07,.07),rough=.35),rot=(90,0,0)); box(9.4,-1.6,22,.7,.5,2.6,paint((.9,.9,.9)),.1); [cyl(-11+k*5.6,-.5,6.4,1.5,1.3,mat(None,(.07,.07,.07),rough=.35),rot=(90,0,0)) for k in range(5)]; [box(-11+k*5.6,-.2,11.4,3.4,.2,1,paper(),.02) for k in range(5)]; tube([(12,12,30),(15,12,50),(22,12,75)],.35,steel(),smooth=False); tube([(-16,3,6),(-20,-1,1),(-14,-3,.6),(-6,-2,1)],.5,mat(None,(.05,.05,.05)))
@sprite(-26,26,-9,5,shadow=False)
def hole():
    dk=mat(None,(.004,.004,.006),dirt=0,rough=1); box(0,3,-7,45,16,7.4,dk,0); r=random.Random(4); p=plank((1.5,1.2,.95))
    for s in(-1,1):
        for k in range(5): box(s*(22-r.uniform(0,3)),-3.6+k*3.2,-.4,r.uniform(6,13),3,1.1,p,.15,(0,s*r.uniform(8,26),r.uniform(-6,6)))
    [tube([(s*20,2,-2),(s*(14-k),1+k,-4-k),(s*(11-k*2),0,-6)],.35,rusty()) for s in(-1,1) for k in range(2)]
@sprite(-20,20,-3,10)
def glassbits():
    g=mat(None,(.72,.86,.88),rough=.03,alpha=.62,dirt=0,bump=0,metal=.15); r=random.Random(7)
    for i in range(34):
        x=r.gauss(0,7); h=r.uniform(1.4,5.6) if i<11 else .5; w=r.uniform(1,3.4); y=r.uniform(-3,6); poly([(-w/2,0),(w/2,0),(r.uniform(-w/2,w/2),h)] if i<11 else [(-w/2,0),(w/2,.1),(r.uniform(-1,1),w*.7)],.18,g,0,0,(x,y,.1),(r.uniform(-30,30) if i<11 else 85,0,r.uniform(-40,40)))
@sprite(-16,16,-3,11)
def nailboard(): box(0,2,0,25,6,1.6,plank((1.9,1.5,1.15)),.3,(0,0,5)); [cyl(-10+k*5+(k%2),2+(k%3)-1,1.4,.28,6.4,rusty(),r2=.05,rot=((k%3-1)*7,(k%2)*8-4,0)) for k in range(5)]
@sprite(-26,26,-6,5,shadow=False)
def weakfloor():
    r=random.Random(9); p=plank((1.0,.8,.65)); [box(-20+k*5,1+r.uniform(-1,1),-1.5+r.uniform(-.7,.3),4.7,13,1.2,p,.2,(r.uniform(-4,4),r.uniform(-7,7),r.uniform(-5,5))) for k in range(9)]; [box(x,-3,-.4,r.uniform(5,9),.5,.25,mat(None,(.01,.01,.01),dirt=0),.02,(0,r.uniform(-30,30),0)) for x in(-12,-2,9)]
# ---- blockers (edge-on) ----
def wallcut(top=100,z0=80.8,m=None): box(0,4,z0,11,26,top-z0,m or mat('t_plaster',(.85,.82,.78),60,.9,dirt=.5,blotch=((.3,.12,.08),.12,.6)),.4)
@sprite(-20,20,-4,104)
def door_closed():
    f=walnut((1.15,.8,.6),'z'); d=walnut((1.6,1.0,.68),'z'); wallcut(); box(0,-8,0,11.5,3,80,f,.3); box(0,16,0,11.5,3,80,f,.3); box(0,4,77.8,13,30,3,f,.3); box(0,4,0,4.6,21,77.6,d,.4); [box(-2.7,4+s*4.8,z,.8,6.6,h,d,.3) for s in(-1,1) for z,h in((6,26),(40,32))]; [lathe(s*2.3,-3,36.5,[(0,0),(.7,0),(.6,1.4),(1.5,2.2),(1.2,3.3),(0,3.5)],brass(),16,(0,s*90,0)) for s in(-1,1)]; box(0,-6.45,30,3,.3,12,brass(),.1)
@sprite(-30,20,-4,104)
def door_open():
    f=walnut((1.15,.8,.6),'z'); d=walnut((1.6,1.0,.68),'z'); wallcut(); box(0,16,0,11.5,3,80,f,.3); box(0,4,77.8,13,30,3,f,.3); 
    box(-13,14,0,25,2,77.4,d,.4); [box(-13+s*5.6,12.8,z,8,.8,h,walnut((1.3,.8,.56),'z'),.3) for s in(-1,1) for z,h in((6,26),(40,32))]; lathe(-22.6,12.8,36.6,[(0,0),(.7,0),(.6,1.4),(1.5,2.2),(1.2,3.3),(0,3.5)],brass(),16,(90,0,0)); [box(-.6,13,z,1.4,1,5,brass(),.1) for z in(10,38,66)]
@sprite(-12,12,24,46,shadow=False)
def padlock():
    box(0,0,28,8.4,3.4,7.6,brass(),.7); tube([(-2.7,0,35),(-2.7,0,39.4),(0,0,41.6),(2.7,0,39.4),(2.7,0,35)],.75,steel(rough=.25)); cyl(0,-1.8,31,.8,.3,mat(None,(.02,.02,.02),dirt=0),rot=(90,0,0)); box(0,1.4,37,3,1,5,iron(),.2)
@sprite(-20,20,-4,96)
def homedoor():
    f=walnut((.85,.6,.46),'z'); d=paint((.36,.12,.1),wearcol=(.5,.36,.24)); box(0,-9,0,12.5,3,82,f,.4); box(0,17,0,12.5,3,82,f,.4); box(0,4,79.2,14,32,3.4,f,.4); box(0,4,0,5.6,23,79,d,.4); [box(-3.2,4+s*5,z,.8,7.4,h,d,.3) for s in(-1,1) for z,h in((6,28),(42,30))]; [lathe(s*2.8,-3.4,38,[(0,0),(.8,0),(.7,1.4),(1.6,2.2),(1.3,3.4),(0,3.6)],brass(),16,(0,s*90,0)) for s in(-1,1)]; [box(-3.6,-2,z,1.4,4,2.6,iron(),.3) for z in(46,56)]; tube([(-3.8,-3,51),(-4.4,-1,49),(-3.8,1,51)],.3,brass())
@sprite(-36,16,-4,96)
def homedoor_open():
    f=walnut((.85,.6,.46),'z'); d=paint((.36,.12,.1),wearcol=(.5,.36,.24)); box(0,17,0,12.5,3,82,f,.4); box(0,4,79.2,14,32,3.4,f,.4); box(-15,15,0,28,2.4,78.6,d,.4); [box(-15+s*6.4,13.6,z,9,.8,h,paint((.3,.1,.085)),.4) for s in(-1,1) for z,h in((6,28),(42,30))]; lathe(-26,13.4,38,[(0,0),(.8,0),(.7,1.4),(1.6,2.2),(1.3,3.4),(0,3.6)],brass(),16,(90,0,0)); box(-15,13.4,60,3,.4,3,brass(),.2)
@sprite(-20,20,-7,7,shadow=False)
def barboard(): box(0,0,-3.4,30,2,6.8,plank((2.0,1.6,1.2)),.3); [ball(s*11.6+k,-1.2,z,.55,steel()) for s in(-1,1) for k,z in((-1,1.6),(1.2,-1.4))]
@sprite(-22,22,-4,104)
def gapwall():
    b=mat('castle_brick_07',(.85,.78,.74),46,.95,bump=.9,dirt=.6); r=random.Random(3); box(0,4,23,13,26,77,b,.8); 
    for i in range(30): a=r.uniform(0,3.14); x=math.cos(a)*r.uniform(11,17); z=math.sin(a)*r.uniform(17,24); box(x*.42,-8+r.uniform(-1,2),max(0,z),6,5,2.9,b,.4,(r.uniform(-14,14),r.uniform(-14,14),r.uniform(-20,20)))
    [box(s*4.4,4,0,4,26,24,b,.8) for s in(-1,1)]; box(0,2,0,8.5,30,22,mat(None,(.008,.008,.01),dirt=0,rough=1),0); [rock(r.uniform(-13,13),-9,0,r.uniform(.8,2),concrete(),seed=i) for i in range(12)]
@sprite(-20,20,70,104,shadow=False)
def shutterbox(): g=paint((.42,.45,.46),wearcol=(.42,.26,.18)); wallcut(z0=88); box(0,4,76,24,28,12,g,2); [box(0,-10.4,z,22,.6,.7,paint((.3,.32,.33)),.2) for z in(79,82,85)]; [cyl(s*11,-10.4,80,1.4,.8,steel(),rot=(90,0,0)) for s in(-1,1)]
@sprite(-10,10,0,78,shadow=False)
def shutterslats():
    g=paint((.5,.53,.54),wearcol=(.42,.26,.18)); [cyl(0,3,k*4.4,2.5,24,g,rot=(90,0,0),b=.2).scale.__setitem__(0,1.0) for k in range(18)]; [box(s*3.8,3,0,2,26,78,steel((.4,.4,.42)),.3) for s in(-1,1)]; box(0,3,0,7,25,2.6,iron((.08,.08,.08)),.4)
# ---- ladder, stairs, pendants ----
@sprite(-13,13,0,44,shadow=False)
def ladder():
    w=plank((1.8,1.45,1.1),'z'); [box(s*7,0,-4,2.2,3.4,52,w,.4) for s in(-1,1)]; [cyl(0,0,3.5+k*11,.95,15,oak((1.3,.95,.65)),rot=(0,90,0)).location.__setitem__(2,3.5+k*11) for k in range(4)]
@sprite(-16,16,-14,6)
def hatch(): w=plank((1.5,1.2,.95)); [box(s*12.4,2,-1.4,3.4,18,3,w,.3) for s in(-1,1)]; box(0,-6.4,-1.4,28,3,3,w,.3); box(0,3,-10,22,14,10,mat(None,(.004,.004,.006),dirt=0,rough=1),0)
def stairs_(run,rise,broken=False):
    n=11; dx=run/n; dz=rise/n; t=plank((1.8,1.45,1.1)); r_=plank((1.05,.84,.68)); r=random.Random(5); ir=walnut((1.0,.7,.52))
    for i in range(n):
        if broken and 3<=i<=7: 
            if i in(3,7): box(i*dx+dx/2+(2 if i==3 else -2),-5,(i+1)*dz-3,dx*.8,5,1.2,t,.2,(0,30 if i==3 else -30,20))
            continue
        box(i*dx+dx/2+.4,3,(i+1)*dz-1.5,dx+2.2,18,1.5,t,.35); box((i)*dx+.5,3,i*dz,1,17,dz-1.4,r_,.1)
    a=math.degrees(math.atan2(rise,run)); L=math.hypot(run,rise)
    for y in(-6.4,12.4):
        if broken: box(run*.16,y,rise*.16-9,L*.33,1.6,6.4,r_,.3,(0,-a,0)); box(run*.84,y,rise*.84-9,L*.3,1.6,6.4,r_,.3,(0,-a,0))
        else: box(run/2-1,y,rise/2-10.5,L+1,1.6,6.4,r_,.3,(0,-a,0))
    if not broken:
        box(run/2,-6.4,rise/2+24.4,L+4,2.4,2,ir,.7,(0,-a,0)); [cyl(i*dx+dx/2,-6.4,(i+1)*dz-1,.55,25-1,ir) for i in range(n)]; [box(x,-6.4,z,3.2,3.2,32,ir,.5) for x,z in((-1,0),)]; ball(-1,-6.4,33,2.1,ir)
@sprite(-10,92,-6,128,shadow=False)
def stairs(): stairs_(80,95.5)
@sprite(-10,92,-6,128,shadow=False)
def stairs_broken(): stairs_(80,95.5,True)
@sprite(-16,16,-6,36,shadow=False)
def pendant():
    e=paint((.13,.2,.19),rough=.3); tube([(0,0,12),(0,0,40)],.35,mat(None,(.04,.04,.04))); lathe(0,0,0,[(12.4,0),(12.8,.3),(12,1.8),(8.4,5.6),(4,8),(2.2,9),(2.2,12),(0,12.6)],e); lathe(0,0,0,[(12.2,.4),(8.2,5.2),(3.8,7.4),(0,7.6)],mat(None,(.9,.88,.8),rough=.5,emit=(1,.85,.6),es=.12)); ball(0,0,2.6,2.9,mat(None,(.95,.92,.82),rough=.15,emit=(1,.8,.5),es=.25))
@sprite(-16,16,-6,36,shadow=False)
def pendant_dead():
    e=paint((.13,.2,.19),rough=.3); tube([(0,0,12),(0,0,40)],.35,mat(None,(.04,.04,.04))); lathe(0,0,0,[(12.4,0),(12.8,.3),(12,1.8),(8.4,5.6),(4,8),(2.2,9),(2.2,12),(0,12.6)],e,rot=(0,9,0)); g=mat(None,(.75,.85,.85),rough=.05,alpha=.7,dirt=0); [poly([(-.8+k*.5,4),(k*.5,4),(k*.5-.4,1.2+k%2)],.15,g,-.6+k*.3,0) for k in range(4)]; cyl(0,0,4,1.4,3,brass())
@sprite(-12,12,-4,30,shadow=False)
def bulbbare(): tube([(0,0,9),(0,0,34)],.35,mat(None,(.05,.05,.05))); cyl(0,0,5,1.5,5,mat(None,(.08,.07,.06))); ball(0,0,2,3.1,mat(None,(.95,.92,.82),rough=.1,emit=(1,.8,.5),es=.35),(1,1,1.12))
@sprite(-12,12,-4,30,shadow=False)
def bulbbare_dead(): tube([(0,0,9),(0,0,34)],.35,mat(None,(.05,.05,.05))); cyl(0,0,5,1.5,5,mat(None,(.08,.07,.06))); g=mat(None,(.75,.85,.85),rough=.05,alpha=.7,dirt=0); [poly([(-1.6+k*.9,5.4),(-.7+k*.9,5.4),(-1+k*.9,2+k%2*1.4)],.15,g,-.6+k*.3,0) for k in range(4)]
