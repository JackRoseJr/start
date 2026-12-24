from kit import *
# ---- shared materials ----
def oak(c=(.62,.5,.4),g='x',**k):
    a=dict(rough=.55,wear=.5,wearcol=(.62,.47,.33),sat=.7,val=.85); a.update(k); return mat('oak',c,60,grain=g,**a)
def walnut(c=(.8,.72,.66),g='x',**k):
    a=dict(rough=.5,wear=.55,grain=g,wearcol=(.5,.36,.25)); a.update(k); return mat('t_walnut',c,60,**a)
def rough_w(c=(.9,.85,.8),g='x',**k):
    a=dict(rough=.85,wear=.4,grain=g,bump=.5); a.update(k); return mat('t_oakw',c,70,**a)
def plank(c=(1.3,1.2,1.1),g='x',**k):
    a=dict(rough=.85,wear=.5,grain=g,bump=.6,wearcol=(.55,.45,.36)); a.update(k); return mat('boards',c,60,**a)
def paint(c,**k): 
    a=dict(rough=.42,wear=.8,wearcol=(.28,.2,.16),bump=.08,dirt=.75,noise=.16); a.update(k); return mat(None,c,**a)
def steel(c=(.62,.64,.67),**k):
    a=dict(rough=.38,metal=.85,wear=.4,bump=.06,wearcol=(.75,.75,.74)); a.update(k); return mat('w_metal',c,60,**a)
def iron(c=(.16,.15,.15),**k): 
    a=dict(rough=.55,metal=.6,wear=.7,wearcol=(.36,.3,.26),bump=.3); a.update(k); return mat('floorc',tuple(3.2*x for x in c),40,**a)
def rusty(c=(1,1,1),**k):
    a=dict(rough=.75,metal=.35,bump=.4,dirt=.6); a.update(k); return mat('rusty_metal_04',c,60,**a)
def brass(c=(.72,.48,.18),**k):
    a=dict(rough=.3,metal=.95,wear=.5,wearcol=(.95,.75,.4),dirt=.7,bump=.05); a.update(k); return mat(None,c,50,**a)
def cloth(c,s=26,**k): 
    a=dict(rough=.95,bump=.5,dirt=.35,noise=.2); a.update(k); return mat('w_fabric' if False else 't_wool',tuple(2.1*x for x in c),s,**a)
def glassm(c=(.8,.9,.9),a=.35): return mat(None,c,rough=.08,alpha=a,dirt=.3,bump=0,noise=.05)
def paper(c=(.82,.76,.64),**k):
    a=dict(rough=.9,bump=.05,dirt=.25); a.update(k); return mat('Ground055S',tuple(1.4*x for x in c),40,**a)
def concrete(c=(1,1,1),**k):
    a=dict(rough=.9,bump=.5,wear=.3,wearcol=(.62,.6,.56)); a.update(k); return mat('concrete2',c,60,**a)
def knob(x,y,z,r=.8,m=None): ball(x,y,z,r,m or brass(),seg=16)

@sprite(-22,24,-4,52)
def cabinet():
    w=walnut((1.5,1.0,.72)); dk=walnut((.95,.66,.5)); box(0,7,0,27,14,2.5,dk); box(0,7,2.5,26,13,42,w); box(0,6.5,44.5,28.5,15.5,2,dk,.6)
    for s in(-1,1):
        box(s*6.4,.1,4.5,11.6,1.2,37.5,w,.4); box(s*6.4,-.55,7.5,7.6,.8,13,dk,.4); box(s*6.4,-.55,23.5,7.6,.8,15,dk,.4); knob(s*1.7,-1.4,23,.8)
@sprite(-22,24,-4,52)
def cabinet_open():
    w=walnut((1.4,.95,.7)); dk=walnut((.85,.6,.46)); ins=walnut((.6,.45,.36)); box(0,7,0,27,14,2.5,dk); box(0,13,2.5,26,1.4,42,ins); 
    for s in(-1,1): box(s*12.3,7,2.5,1.4,13,42,w)
    box(0,6.5,44.5,28.5,15.5,2,dk,.6)
    for z in(3,16,30): box(0,7.5,z,24,11.5,1,dk)
    box(-13.6,-5.2,4.5,1.2,11.6,37.5,w,.4,(0,0,14)); box(13.9,-5.4,4.5,1.2,11.6,37.5,w,.4,(0,0,-24)); box(3,8,17,6,4,1.4,paper()); box(-5,9,4,5,5,1,cloth((.3,.28,.25)))
@sprite(-20,20,-4,34)
def crate():
    p=plank((2.0,1.55,1.15)); q=plank((1.6,1.2,.9)); 
    for i in range(4): box(0,.6,1.2+i*5.3,23.4,1.2,4.9,p,.25,jit=.12)
    box(0,8,1,22.6,13.5,20.5,mat(None,(.03,.02,.02),dirt=0)); 
    for s in(-1,1): box(s*10.2,-.3,.4,3.2,1.2,22,q,.25)
    box(0,-.9,9.6,25,.9,3,q,.2,(0,40,0)); 
    for i in range(5): box(0,1.6+i*3.2,22,24,2.9,1.1,p,.2,jit=.12)
    st=iron(); [ball(s*10.2,-.95,z,.35,st,seg=8) for s in(-1,1) for z in(2.5,7.5,13,18.5)]
@sprite(-20,20,-4,34)
def crate_open():
    p=plank((1.8,1.4,1.05)); q=plank((1.5,1.15,.85))
    for i in range(4): box(0,.6,1.2+i*5.3,23.4,1.2,4.9,p,.25,jit=.12); box(0,15,1.2+i*5.3,23.4,1.2,4.9,q,.25,jit=.12)
    for s in(-1,1): box(s*11.2,8,1,1.2,13,21,q,.25); box(s*10.2,-.3,.4,3.2,1.2,22,q,.25)
    box(0,8,.5,22,14,1,q); box(3,-2.6,0,24,1.3,14,p,.2,(-14,0,0)); straw=mat('t_oakw',(1.3,1.0,.5),12,.95)
    rnd=random.Random(3)
    for i in range(46): x=rnd.uniform(-9,9);y=rnd.uniform(3,13);z=rnd.uniform(16,20.5); a=rnd.uniform(0,6); tube([(x,y,z),(x+math.cos(a)*3,y+math.sin(a)*1.5,z+rnd.uniform(0,1.8)),(x+math.cos(a)*6,y+math.sin(a)*2,z-1)],.14,straw)
@sprite(-16,18,-4,60)
def locker():
    p=paint((.17,.27,.25)); d=paint((.13,.21,.2)); box(0,6,0,19,12,54.5,d,.5); box(0,-.2,2.5,17.4,1,50,p,.5); 
    for i in range(4): box(0,-.9,44.5-i*2.1,11,.7,.9,mat(None,(.02,.02,.02),dirt=0),.2)
    for i in range(3): box(0,-.9,8.5-i*2.1,11,.7,.9,mat(None,(.02,.02,.02),dirt=0),.2)
    box(5.9,-1.5,25,1.6,1.6,5.5,steel(),.4); box(0,-.95,34,6,.35,2.6,paper((.7,.66,.55)),.1); box(0,6,54.5,19.6,12.8,1,p,.3)
@sprite(-20,18,-4,60)
def locker_open():
    p=paint((.17,.27,.25)); d=paint((.09,.15,.14)); box(0,11.4,0,19,.8,54.5,d); 
    for s in(-1,1): box(s*9.1,6,0,.9,12,54.5,p,.2)
    box(0,6,54.2,19.6,12.8,1.2,p,.3); box(0,6,0,18,12,1.5,p); box(0,6,40,17.6,11,.8,p); box(-14.3,-5,2.5,12,.9,50,p,.4,(0,0,32)); 
    tube([(-8,6,38),(8,6,38)],.35,steel()); tube([(1,6,38),(1,6,36.5),(-3,6,34.5),(5,6,34.5),(1,6,36.5)],.18,steel()); box(3,6,1.5,7,6,1.2,cloth((.25,.2,.18)))
def shelfunit(full):
    p=paint((.3,.31,.3),wearcol=(.3,.18,.12)); w=plank((1.4,1.2,1.0))
    for x in(-15.4,15.4):
        for y in(1,11): box(x,y,0,1.2,1.2,50,p,.2)
    for i,z in enumerate((1.5,17.5,33.5,48.5)): box(0,6,z,31.5,11.5,1.2,w,.25)
    tube([(-15,12,3),(15,12,46)],.3,p,smooth=False); tube([(15,12,3),(-15,12,46)],.3,p,smooth=False)
    rnd=random.Random(8); T_=[(.45,.12,.08),(.5,.4,.15),(.16,.28,.36),(.55,.5,.42),(.2,.32,.2),(.4,.25,.12)]
    if full:
        for z in(2.7,18.7,34.7):
            x=-13
            while x<12:
                k=rnd.random()
                if k<.42: r=rnd.uniform(1.8,2.5); h=rnd.uniform(4.5,6.5); y=rnd.uniform(3,7); c=T_[rnd.randrange(6)]; cyl(x+r,y,z,r,h,paint(c,rough=.5)); cyl(x+r,y,z+h*.97,r*.93,.4,steel()); cyl(x+r,y,z+.1,r*1.03,.4,steel()); x+=2*r+rnd.uniform(.3,1.4)
                elif k<.75: a=rnd.uniform(3.5,7); box(x+a/2,rnd.uniform(4,7),z,a,5,rnd.uniform(5,10),mat('w_soil' if False else 'Ground055S',T_[rnd.randrange(6)] if rnd.random()<.6 else (.75,.6,.42),40,.9,dirt=.4),.25,(0,0,rnd.uniform(-8,8))); x+=a+.6
                else: r=1.7; h=8; lathe(x+r,5,z,[(0,0),(r,0),(r,h*.6),(.7,h*.8),(.7,h),(0,h)],mat(None,(.12,.2,.12) if rnd.random()<.5 else (.3,.16,.06),rough=.12,dirt=.3,bump=0)); x+=2*r+1
    else: box(-6,6,2.7,8,6,1,paper((.6,.5,.4))); cyl(8,7,18.7,2.2,5,rusty(),rot=(90,0,20)); box(5,6,34.7,5,5,.5,paper())
@sprite(-20,20,-4,54)
def shelf(): shelfunit(True)
@sprite(-20,20,-4,54)
def shelf_empty(): shelfunit(False)
def chest(open_,c=(1.25,.9,.68)):
    w=oak(c); d=oak(tuple(.72*x for x in c)); box(0,7,2,28,13.5,28,d); box(0,6.5,30,31,15.5,2,w,.7)
    for s in(-1,1): box(s*12.2,1.5,0,2.6,2.6,3,d); 
    for k in range(3):
        o=open_ and k==2; y=-5.5 if o else .2; z=3.2+k*9.2; box(0,y,z,25.5,1.3,8.2,w,.5)
        for s in(-1,1): lathe(s*7.2,y-.6,z+4.2,[(0,0),(.55,0),(.5,.7),(1.05,1.3),(.7,1.9),(0,2)],brass(),16,(90,0,0))
        if o: 
            for s in(-1,1): box(s*12.2,-.5,z+.4,.8,10,6.5,d)
            box(0,-.5,z+.4,24,10,.6,d); box(-3,-1,z+5,9,6,2.2,cloth((.42,.36,.3)),.8,(0,0,8))
@sprite(-22,22,-5,38)
def drawers(): chest(False)
@sprite(-22,22,-5,38)
def drawers_open(): chest(True)
def ward(o):
    w=walnut((1.15,.78,.6)); d=walnut((.75,.52,.42)); box(0,7,0,31,14,3.5,d,.5); box(0,7.4,3.5,29.6,13,53,d); poly([(-16.5,0),(16.5,0),(16.5,2.4),(9,3.4),(0,6),(-9,3.4),(-16.5,2.4)],16,w,-.8,.5,(0,0,56.5))
    for s in(-1,1):
        box(s*7.3,.2,5,14,1.3,50,w,.4); box(s*7.3,-.6,8,9.4,.9,18,d,.6); box(s*7.3,-.6,29.5,9.4,.9,22,d,.6); 
    knob(1.6,-1.4,28.5,.75); box(-1.6,-.9,27,1,.5,3,brass(),.2)
@sprite(-22,22,-4,66)
def wardrobe(): ward(0)
@sprite(-22,22,-4,66)
def coats():
    w=walnut((1.0,.7,.55)); box(0,12,58,32,1.4,5,w,.5)
    def coat(x,c,l,ph):
        def f(u,v):
            a=(u-.5)*math.pi*1.15; hw=(3.2+4.6*(1-(v))**.75); z=60-v*0; zz=59.5-(1-v)*l; fold=math.sin(u*22+ph)*.55*(1-v)+math.sin(u*9+ph*2)*.8*(1-v); top=max(0,(v-.86)/.14); hw*=1-.55*top
            return (x+math.sin(a)*hw,8.5-math.cos(a)*(3.0+fold)*(1-.5*top),zz)
        grid(f,46,36,cloth(c),thick=.5); 
        tube([(x-3,6.3,57),(x-1.2,5.2,52),(x-.6,5.0,46)],.55,cloth(tuple(.7*q for q in c))); tube([(x+3,6.3,57),(x+1,5.2,52),(x+.2,5.0,46)],.55,cloth(tuple(.7*q for q in c)))
        for sgn in(-1,1): tube([(x+sgn*3.6,7,55),(x+sgn*6.2,6.6,46),(x+sgn*6.8,5.6,34)],1.75,cloth(tuple(.92*q for q in c)))
    coat(-9.5,(.2,.1,.09),42,0); coat(9.5,(.12,.15,.2),45,2); coat(0,(.27,.2,.12),40,4)
    for x in(-10,0,10): tube([(x,11,60),(x,8,59.6),(x,7,61.2)],.45,brass())
@sprite(-20,20,-4,106)
def pillar():
    c=concrete((1.1,1.08,1.04)); box(0,8,0,21,16,100,c,.8); box(0,8,0,26,20,6,c,.8); box(0,8,94,27,21,7,c,.8); st=rusty(); 
    for z in(38,41.5): tube([(-3,-.1,z),(5,-.4,z+1)],.35,st)
    rnd=random.Random(2); [rock(rnd.uniform(-12,12),-3,0,rnd.uniform(.6,1.6),c,seed=i) for i in range(9)]
@sprite(-28,28,-4,52)
def understairs():
    p=plank((1.3,1.05,.85),'z'); q=plank((1.7,1.4,1.1)); dk=mat(None,(.012,.012,.014),dirt=0)
    poly([(-22,0),(22,0),(22,44)],10,dk,4,0); 
    for i in range(9): x=-21+i*4.9; h=44*(x+22)/44; 
    for i in range(6): 
        x=-1+i*4.6; h=(x+22)-3; box(x,2,0,4.3,1.1,max(2,h),p,.2,jit=.1)
    box(0,2,20.5,64,3,3.2,q,.3,(0,-45,0)); box(22,3,0,2.4,3,46,q,.3); box(9,.9,24,1,1.2,4,iron()); box(14,.8,8,20,.8,2.6,q,.2,(0,3,0)); box(14,.8,30,14,.8,2.6,q,.2,(0,-3,0))
@sprite(-32,32,-4,36)
def rubble():
    rnd=random.Random(5); c=concrete((1.05,1.02,.98)); b=mat('t_brick',(.8,.75,.72),36,.9,bump=.8)
    for i in range(90):
        x=rnd.gauss(0,11); lim=max(0,26-abs(x)*1.15); z=rnd.uniform(0,1)**1.4*lim; y=rnd.uniform(0,14); r=rnd.uniform(1.2,4.6)*(1 if z<14 else .7)
        if rnd.random()<.36: box(x,y,z,rnd.uniform(4,7),3.2,2.4,b,.35,(rnd.uniform(-40,40),rnd.uniform(-40,40),rnd.uniform(0,180)))
        else: rock(x,y,z,r,c,seed=i)
    p=plank((1.6,1.3,1.05)); box(-6,3,10,38,2.4,3,p,.25,(0,-32,6)); box(8,2,6,26,2,2.6,p,.25,(0,40,-8)); 
    for s in((-2,16),(4,18)): tube([(s[0],6,8),(s[0]+2,4,s[1]+6),(s[0]+7,2,s[1]+11)],.42,rusty())
