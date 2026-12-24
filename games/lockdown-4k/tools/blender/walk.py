# The Long Walk: five backdrops (960 units wide, they repeat) and the ground of each chapter
from city import *
from props1 import *
def tree(x,y,z,s,seed):
    b=mat('w_bark',(.55,.5,.46),24,.95,bump=1,dirt=.4,sat=.4); r=random.Random(seed)
    def br(p,d,l,t,n):
        q=[Vector(p)]; v=Vector(d).normalized()
        for k in range(5): v=(v+Vector((r.uniform(-.28,.28),r.uniform(-.2,.2),r.uniform(-.08,.18)))).normalized(); q.append(q[-1]+v*l/5)
        cu=tube([tuple(a) for a in q],t,b,res=3)
        for i,pt in enumerate(cu.data.splines[0].points): pt.radius=1-.55*i/5
        if n:
            for k in range(3): a=q[r.randrange(2,6)]; w=Vector((v.x+r.uniform(-1.2,1.2),v.y+r.uniform(-.6,.6),abs(v.z)*.6+r.uniform(0,.7))); br(tuple(a),w,l*r.uniform(.55,.78),t*.52,n-1)
    br((x,y,z),(r.uniform(-.15,.15),0,1),44*s,3.4*s,0); [br((x,y,z+(36+q)*s),(d,.1*r.random(),1),r.uniform(30,42)*s,2*s,3) for q,d in((0,-.6),(5,.6),(2,.1))]; br((x,y,z+26*s),(r.choice([-1,1]),0,.6),26*s,1.3*s,2)
def both(x,w,f): # things near an edge are drawn on both sides so the picture repeats
    f(x); 
    if x-w<0: f(x+960)
    if x+w>960: f(x-960)
def w0():
    r=random.Random(9); [both(x,60,lambda X,x=x,i=i:tree(X,14+(i%3)*26,-4,r.uniform(.8,1.5) if 0 else (1.0,1.45,.8,1.25,.95,1.6,1.1,.85)[i%8],i+3)) for i,x in enumerate((50,150,262,390,498,610,742,870))]
    w=rough_w((.8,.7,.6)); [box(q*48+24,-4,-6,3,3,26,w,.4) for q in range(20)]; [box(480,-5.6,z,960,1.2,3.4,w,.3,jit=.3) for z in(6,14)]; box(330,60,-4,84,30,46,grimy('t_oakw',(.8,.7,.6),40),.5); poly([(284,40),(376,40),(368,46),(330,78),(292,46)],36,mat('corrug',(.4,.36,.34),20,.6,.3),42,.3); hay=mat('w_fabric' if 'w_fabric' in T else 't_wool',(1.1,.85,.45),14,.95,bump=1); [ball(x,8,3,11,hay,(1.25,1,.85)) for x in(196,452,808)]
def wagon(X,c,open_=False):
    b=grimy('w_metal',c,40,rough=.6); i=iron((.12,.11,.11)); box(X,10,14,132,30,4,i,.5); [(lathe(X+s*q,-3,9,[(0,-2),(8.6,-2),(9.6,-1),(9.6,1),(0,1.4)],i,32,(90,0,0)),box(X+s*q,-4,8,16,2,5,i,.4)) for s in(-1,1) for q in(38,58)]
    if open_: [box(X,s,18,130,2,26,b,.4) for s in(-4,24)]; [box(X-60+k*20,-5.4,17,2.6,2,28,i,.3) for k in range(7)]; pile_(X)
    else: box(X,10,18,130,28,54,b,.8); [box(X-60+k*13.4,-4.6,18,2.2,1.6,53,b,.3) for k in range(10)]; box(X+4,-5.4,20,40,2,48,grimy('w_metal',(c[0]*.8,c[1]*.8,c[2]*.8),40),.5); poly([(X-67,72),(X+67,72),(X+60,78),(X,82),(X-60,78)],32,grimy('w_metal',(.34,.32,.32),40),-6,.4)
def pile_(X): [rock(X+random.uniform(-54,54),random.uniform(2,18),44+random.uniform(-3,4),random.uniform(5,9),mat(None,(.05,.05,.055),rough=.5,bump=.6),seed=k) for k in range(22)]
def w1():
    i=rusty((.8,.72,.66)); wagon(110,(.62,.30,.22)); wagon(256,(.34,.42,.40),True); wagon(700,(.42,.40,.36)); wagon(846,(.60,.34,.22),True)
    [box(480,y,-2.5,960,2,2,steel(),.2) for y in(-6,20)]; [box(q*16+8,7,-6,8,40,3.4,rough_w((.6,.52,.46)),.3) for q in range(60)]
    for x in(410,600): [tube([(x+s*14,44,-6),(x+s*3,44,230)],2,i,smooth=False) for s in(-1,1)]; [tube([(x-13+k*1.1,44,k*24),(x+13-k*1.1,44,k*24+24)],1,i,smooth=False) for k in range(9)]
    [box(505,44,z,330,7,3,i,.4) for z in(214,238)]; [tube([(345+k*20,44,216),(355+k*20,44,240)],1.1,i,smooth=False) for k in range(16)]; box(470,44,196,34,24,20,grimy('w_metal',(.7,.55,.2),40),.8); tube([(470,40,196),(470,40,120)],.7,i); lathe(470,40,110,[(0,0),(4,2),(3,10),(0,12)],i)
    both(30,20,lambda X:(tube([(X,50,-6),(X,50,130)],1.8,i,smooth=False),box(X,46,96,12,5,34,mat(None,(.03,.03,.035),dirt=.2),.8),[ball(X,42.5,103+q*10,3.4,mat(None,c,rough=.2),(1,.4,1)) for q,c in((0,(.30,.05,.04)),(1,(.34,.24,.06)),(2,(.05,.22,.12)))])); box(560,70,-6,150,30,60,grimy('castle_brick_07',(.6,.5,.46),40),.4); poly([(480,54),(640,54),(560,80)],34,mat('t_tile',(.4,.3,.28),14,.8),54,.3)
def w2():
    r=random.Random(5); x=8; k=0; wm=mat(None,(.05,.07,.085),rough=.06,dirt=0,bump=0)
    while x<900:
        w=r.uniform(96,150); w=min(w,952-x); h=r.uniform(62,120); y=14+(k%2)*24; fm=facades(r); lime=grimy('large_grey_tiles',(.9,.87,.82),40); box(x+w/2,y+20,-30,w,40,h+30,fm,.4); poly([(x-4,h),(x+w+4,h),(x+w/2+4,h+w*.36),(x+w/2-4,h+w*.36)],44,mat('t_tile',((.50,.28,.22),(.36,.34,.36),(.44,.34,.28))[k%3],14,.8,bump=.6),y-2,.4); box(x+w*.24,y+20,h+6,13,12,w*.36+4,grimy('castle_brick_07',(.6,.5,.46),30),.4); n=max(2,int(w/34))
        for j in range(2 if h>80 else 1):
            for q in range(n):
                cx=x+w*(q+.5)/n; z=h-34-j*44; box(cx,y-.4,z-3,20,2.4,2.4,lime,.3); box(cx,y-.1,z,16,1,24,mat(None,(.035,.045,.06),rough=.1,bump=0,dirt=.3),0); [box(cx+s*7.6,y-.2,z,1.6,1.4,24,paint((.62,.6,.55)),.2) for s in(-1,0,1)]; box(cx,y-.2,z+12,16,1.4,1.4,paint((.62,.6,.55)),.2)
                if r.random()<.3: [box(cx,y-1,z+5+b*8,21,.9,5,plank(),.2,(0,r.uniform(-8,8),0)) for b in range(3)]
        x+=w+r.uniform(4,34); k+=1
    [tube([(X,4,-30),(X+r.uniform(-8,8),4,110)],1.8,rough_w((.6,.5,.44)),smooth=False) for X in(180,520,830)]; box(330,-2,1,60,16,5,rough_w((.8,.66,.5)),.6,(0,3,0)); box(640,-3,-1,44,20,6,grimy('w_metal',(.5,.2,.16),30),1.2,(0,-6,0))
def w3():
    r=random.Random(8); b=lambda s=0:grimy('castle_brick_07',((.62,.42,.36),(.52,.40,.36))[s%2],40); i=rusty((.7,.64,.6))
    for k,(x,w,h) in enumerate(((10,220,86),(250,190,70),(470,240,96),(740,200,78))):
        box(x+w/2,40,-6,w,60,h+6,b(k),.5); n=int(w/44); [poly([(x+q*w/n,h),(x+(q+1)*w/n,h),(x+(q+.92)*w/n,h+24)],60,mat('corrug',(.42,.42,.42),18,.6,.4),10,.3) for q in range(n)]; [ (box(x+w*(q+.5)/(n+1)+10,9.4,h-50,20,1.4,36,mat(None,(.05,.06,.07),rough=.15,dirt=.5),0),[box(x+w*(q+.5)/(n+1)+10+s*6.6,8.8,h-50,1.1,1,36,i,.1) for s in(-1,0,1)],[box(x+w*(q+.5)/(n+1)+10,8.8,h-50+g*12,20,1,1.1,i,.1) for g in(1,2)]) for q in range(n+1)]
    for x,h,rr in((236,250,13),(452,212,11),(724,276,14),(930,200,10)): lathe(x,60,-6,[(rr*1.35,0),(rr*1.2,20),(rr*.86,h-14),(rr*1.05,h-12),(rr*1.05,h-4),(rr*.86,h),(rr*.7,h)],b(1),40); [lathe(x,60,z,[(rr*(1.22-.36*z/h)+.4,0),(rr*(1.22-.36*z/h)+.4,1.6)],i,40) for z in range(30,h,34)]
    [tube([(0,2,z),(240,2,z),(480,2,z),(720,2,z),(960,2,z)],2.6,i,smooth=False) for z in(34,42)]; [box(q*96+48,4,-6,3,3,42,i,.3) for q in range(10)]; cyl(620,20,-6,30,64,grimy('w_metal',(.55,.55,.52),50),.8,seg=48); lathe(620,20,58,[(30,0),(20,8),(0,11)],grimy('w_metal',(.5,.5,.48),50),48)
def w4():
    i=grimy('w_metal',(.46,.50,.54),40,rough=.55); st=grimy('large_grey_tiles',(.7,.72,.76),40)
    for x in(240,720):
        [box(x,y,-14,20,12,250,st,1.2) for y in(6,54)]; [box(x,30,z,24,60,10,st,1) for z in(40,140,226)]; [box(x,30,236+q*5,28-q*5,64-q*8,5,st,.6) for q in range(3)]
    for y in(2,58):
        cb=lambda x:78+152*(abs(((x-240)%480)-0 if ((x-240)%480)<240 else 480-((x-240)%480))*-1/240+1)**2.0; pts=[(x,y,cb(x)) for x in range(-20,981,20)]; tube(pts,1.8,i); [tube([(x,y,20),(x,y,cb(x))],.45,i,smooth=False) for x in range(10,960,20)]
    box(480,30,8,990,62,8,i,.5); box(480,-2,2,990,4,20,i,.5); [tube([(q*40,-4,3),(q*40+20,-4,21),(q*40+40,-4,3)],.9,i,smooth=False) for q in range(-1,25)]; [box(480,-3,z,990,1.2,1.4,i,.2) for z in(28,34)]
def ground(k):
    reset(); random.seed(k); r=random.Random(k+1); D=60
    top,fc=[(mat('Ground055S',(.50,.42,.34),50,.98,bump=.8),mat('Ground055S',(.42,.34,.27),44,.98,bump=1,dirt=.6)),(mat('concrete2',(.46,.44,.42),30,.95,bump=1),mat('Ground055S',(.40,.36,.33),40,.98,bump=1,dirt=.6)),(mat('Ground055S',(.34,.32,.30),40,.6,bump=.8),mat('castle_brick_07',(.42,.36,.34),40,.8,bump=.8,dirt=.9)),(mat('concrete2',(.60,.58,.56),60,.9,bump=.6),mat('concrete2',(.50,.48,.46),70,.95,bump=.8,dirt=.8)),(mat(None,(.86,.90,.96),rough=.7,bump=.3,noise=.05,dirt=0),mat('large_grey_tiles',(.62,.64,.70),60,.9,bump=.8,dirt=.6))][k]
    box(160,D/2,-170,440,D,170,fc,.2); lum=[1.2,1.6,1.,1.,2.6][k]
    grid(lambda u,v:(-60+u*440,-1.4+v*D,.2+lum*(.5+.5*math.sin(u*2*math.pi*(440/320)*3+v*5)*math.sin(u*2*math.pi*(440/320)*7+1)) - (1.2 if v<.03 else 0)),150,12,top)
    wrap=lambda f,x,*a:[f(x+d,*a) for d in(-320,0,320) if -50<x+d<370]
    if k in(0,2): 
        gm=[mat(None,c,rough=.9,bump=0,dirt=.1) for c in((.20,.17,.09),(.27,.22,.12),(.14,.13,.08))]
        def tuft(x,y,s,h):
            q=random.Random(s)
            for _ in range(7): a=q.uniform(-.6,.6); l=h*q.uniform(.6,1.2); tube([(x+q.uniform(-1.4,1.4),y,0),(x+a*l*.3,y,l*.6),(x+a*l,y-q.uniform(-.6,1.2),l*(.9-abs(a)*.3))],.17,gm[q.randrange(3)],res=2)
        [wrap(tuft,r.uniform(0,320),r.uniform(-1,14),j,r.uniform(3,9)) for j in range(70 if k==0 else 34)]
    if k<3: [wrap(lambda x,y,z,s,j:rock(x,y,z,s,mat('Ground055S',(.62,.58,.54),20,.95,bump=.6),seed=j),r.uniform(0,320),-.6,-r.uniform(4,150),r.uniform(1.2,4),j) for j in range(46)]
    if k==1: [wrap(lambda x,y,s,j:rock(x,y,.6,s,mat('Ground055S',(.70,.68,.66),20,.95),seed=j),r.uniform(0,320),r.uniform(-1,20),r.uniform(.8,1.9),j) for j in range(170)]
    if k==3: [box(q*80+.0,-.6,-6,1.2,1.4,7,mat(None,(.03,.03,.03)),0) for q in range(-1,6)]; [box(160,-1.2,-9-q*.0,440,2,3,rusty(),.3) for q in range(1)]; [wrap(lambda x,z:tube([(x,-.4,z),(x+1.4,-1.4,z-5),(x+.3,-1,z-12)],.4,rusty()),r.uniform(0,320),-r.uniform(14,90)) for _ in range(9)]
    if k==4: [wrap(lambda x,w,s:ball(x,-.8,-.4,w,top,(1,.5,s)),r.uniform(0,320),r.uniform(5,14),r.uniform(.25,.5)) for _ in range(30)]; [wrap(lambda x,l:lathe(x,-1.4,-2-l,[(0,0),(.7,l*.6),(1.2,l)],mat(None,(.80,.88,.96),rough=.08,alpha=.7,dirt=0,bump=0),10),r.uniform(0,320),r.uniform(4,13)) for _ in range(26)]
    w=bpy.data.worlds.new('w'); s=bpy.context.scene; s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.85,.9,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.7; l=bpy.data.lights.new('s','SUN'); l.energy=2.6; l.angle=.3; o=bpy.data.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(math.radians(48),0,math.radians(-26)); cam(0,320,-140,16,4); render('walk_t%d'%k,18)
def back(k):
    reset(); random.seed(k); globals()['w%d'%k](); w=bpy.data.worlds.new('w'); s=bpy.context.scene; s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.87,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6; l=bpy.data.lights.new('s','SUN'); l.energy=2.8; l.angle=.25; l.color=(1,.95,.88); o=bpy.data.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(math.radians(52),0,math.radians(-36)); cam(0,960,-10,(240,250,210,290,262)[k],2.6,.03); render('walk_b%d'%k,16)
if __name__=='__main__':
    a=sys.argv[1:] or ['t0','t1','t2','t3','t4','b0','b1','b2','b3','b4']
    for n in a:
        if os.path.exists(OUT+'walk_'+n+'.png') and len(sys.argv)<2: continue
        try: (ground if n[0]=='t' else back)(int(n[1]))
        except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
