import sys,math; sys.path.insert(0,'/home/claude/work')
from rl import *
import bmesh
from rl import _fin
def lathe(pr,m,seg=112,fn=None,thick=0,sub=0,loc=(0,0,0),rot=(0,0,0)):
    me=D.meshes.new('l'); bm=bmesh.new(); R=[]
    for i in range(seg):
        a=i/seg*2*math.pi; col=[]
        for (r,z) in pr:
            x,y=r*math.cos(a),r*math.sin(a); v=(x,y,z)
            if fn: v=fn(x,y,z,r,a)
            col.append(bm.verts.new(v))
        R.append(col)
    for i in range(seg):
        A,B=R[i],R[(i+1)%seg]
        for k in range(len(pr)-1): bm.faces.new((A[k],B[k],B[k+1],A[k+1]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    o=D.objects.new('l',me); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=rot
    if thick: x=o.modifiers.new('t','SOLIDIFY'); x.thickness=thick; x.offset=0
    return _fin(o,m,True,0,3,sub)
def curve(pts,n=9):
    # smooth a profile
    out=[]
    for i in range(len(pts)-1):
        p0=pts[max(0,i-1)];p1=pts[i];p2=pts[i+1];p3=pts[min(len(pts)-1,i+2)]
        for k in range(n):
            t=k/n; out.append(tuple(.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t**3) for j in (0,1)))
    out.append(pts[-1]); return out
T='/home/claude/start/games/dead-mile/surf/'
def wood(c): return mat(c,rough=.34,coat=.5,tex='/home/claude/work/surf/wood.png',texscale=.33,bump=.02)
def felt(c): return mat(c,rough=.92,sheen=.6,bump=.10,bscale=46,spec=.2)
def head(c,glasses='shade',g='#101014',gm='#c9a24a'):
    m=mat(c,rough=.36,coat=.45,vary=.10,vscale=3)
    ball((0,0,0),1,m,(.77,.86,1.02),seg=64); cyl((0,.05,-1.25),.30,.7,m); lathe(curve([(.30,-1.62),(.46,-1.78),(.98,-2.02),(1.32,-2.5),(1.36,-3.2)],8),m)
    b=box((0,-.83,-.02),(.13,.30,.42),m,.06); 
    if glasses:
        L=mat(g,rough=.05,coat=1,spec=.9); F=mat(gm,rough=.2,metal=1)
        for s in(-1,1):
            if glasses=='round': o=cyl((s*.33,-.90,.02),.25,.05,L,rot=(math.pi/2,0,s*.18),bev=.02); tor((s*.33,-.90,.02),.255,.028,F,rot=(math.pi/2,0,s*.18))
            elif glasses=='shade':
                o=ball((s*.34,-.86,.0),.30,L,(1,.22,.80),rot=(0,0,s*.20)); tor((s*.34,-.87,.0),.30,.020,F,rot=(math.pi/2,0,s*.20),s=(1,.80,1))
            else: o=box((s*.34,-.87,.02),(.54,.07,.36),L,.08,rot=(0,0,s*.20))
            tube([(s*.60,-.78,.16),(s*.78,-.35,.18),(s*.80,.15,.02)],.022,F)
        tube([(-.12,-.95,.08),(0,-.98,.12),(.12,-.95,.08)],.022,F)
# --- hats: z up, sitting on the brow at z=.42
def brimwave(a,r,r0,up,side): return (max(0,r-r0)**1.5)*(up*abs(math.cos(a))**2.2-side*abs(math.sin(a))**2.2)
def fedora(c,b,cow=False):
    m=felt(c); H=1.02 if not cow else 1.16
    def fn(x,y,z,r,a):
        zz=z
        if z>.35:
            k=(z-.35)/H; x*=1-.10*k; pinch=math.exp(-((y+.55)/.38)**2)*k; x*=1-.34*pinch
            if r<.62 and z>.9: zz-=.30*math.exp(-(x/.17)**2)*(1-.25*abs(y))
        if z<.12 and r>.8: zz+= (max(0,r-.8)**1.6)*((1.15 if cow else .34)*abs(math.cos(a))**3-(.30 if cow else .26)*max(0,-math.sin(a))**2+(.18 if not cow else -.1)*max(0,math.sin(a)))
        return (x,y*1.08,zz+.36)
    pr=curve([(1.62 if cow else 1.42,.02),(1.2,.0),(.92,.0),(.80,.06),(.79,.35),(.75,.75),(.70,1.0),(.55,1.12),(.3,1.14),(.0,1.13)],9); lathe(pr,m,fn=fn,thick=.045)
    lathe([(.835,.07),(.835,.24)],mat(b,rough=.4,sheen=.3),fn=lambda x,y,z,r,a:(x*(1-.02),y*1.08,z+.36),thick=.03)
    if cow: 
        bk=mat('#d8b25a',rough=.2,metal=1); box((.0,-.92,.53),(.22,.05,.16),bk,.03)
def bowler(c,b):
    pr=curve([(1.18,.17),(1.22,.10),(1.12,.0),(.95,-.02),(.80,.05),(.80,.3),(.76,.62),(.58,.90),(.3,1.02),(0,1.05)],9); lathe(pr,felt(c),thick=.05,fn=lambda x,y,z,r,a:(x,y*1.08,z+.40+(.10*max(0,r-.9)*abs(math.cos(a))**2)))
    lathe([(.83,.05),(.83,.20)],mat(b,rough=.35),fn=lambda x,y,z,r,a:(x,y*1.08,z+.40),thick=.03)
def topper(c,b):
    m=mat(c,rough=.30,sheen=.8,coat=.25,bump=.03,bscale=70); pr=curve([(1.26,.10),(1.16,.0),(.95,-.01),(.80,.04),(.78,.4),(.80,1.0),(.86,1.44)],9)+[(.84,1.48),(.0,1.49)]; lathe(pr,m,thick=.045,fn=lambda x,y,z,r,a:(x,y*1.06,z+.40+(.30*max(0,r-.85)*abs(math.cos(a))**2)))
    lathe([(.825,.05),(.815,.36)],mat(b,rough=.3,sheen=.4),fn=lambda x,y,z,r,a:(x,y*1.06,z+.40),thick=.03)
def boater(c,b,wide=False):
    st=mat(c,rough=.75,bump=.35,bscale=60)
    if wide:
        pr=curve([(1.80,-.10),(1.45,.0),(1.05,.02),(.82,.06),(.80,.35),(.74,.62),(.50,.80),(0,.84)],9); lathe(pr,st,thick=.045,fn=lambda x,y,z,r,a:(x,y,z+.42+.07*max(0,r-.95)*math.sin(3*a+.6)))
    else:
        lathe([(1.36,0),(.80,.0),(.80,.04)],st,thick=.05,fn=lambda x,y,z,r,a:(x,y*1.05,z+.42)); lathe([(.80,.0),(.80,.56),(.76,.60),(0,.60)],st,thick=.04,fn=lambda x,y,z,r,a:(x,y*1.05,z+.42))
    lathe([(.83,.05),(.825,.30)],mat(b,rough=.4,sheen=.4),fn=lambda x,y,z,r,a:(x,y*1.05,z+.42),thick=.03)
    bw=mat(b,rough=.4,sheen=.4)
    if wide:
        for s in(-1,1): ball((.62+s*.15,-.62,.60),.16,bw,(1,.5,.7),rot=(0,s*.5,.6))
def beret(c):
    pr=curve([(.74,.0),(.80,.06),(1.12,.20),(1.20,.38),(.95,.56),(.5,.62),(0,.62)],10); lathe(pr,felt(c),thick=.05,fn=lambda x,y,z,r,a:(x+.26*(z/.6),y+.05,z+.46-.26*(z/.6)*(x+.3))); cyl((.26,.05,1.08),.035,.16,felt(c),bev=.015)
def cap(c,b):
    m=mat(c,rough=.8,sheen=.3,bump=.08,bscale=60); lathe(curve([(.83,0),(.83,.18),(.76,.50),(.52,.76),(.24,.86),(0,.88)],9),m,thick=.04,fn=lambda x,y,z,r,a:(x,y*1.06,z+.38)); ball((0,0,1.27),.07,mat(b,rough=.6))
    def bill(x,y,z,r,a): return (x*1.0,y*1.55-.10 if y<0 else y*.2-.1,z+.40-.16*(x*x)+(.0 if y>0 else -.10*abs(y)))
    lathe(curve([(.0,.02),(.4,.02),(.70,.02),(.82,.0)],6),mat(b,rough=.7,sheen=.3),fn=bill,thick=.06)
    for k in range(6):
        a=k*math.pi/3+.5; tube([(math.cos(a)*r,math.sin(a)*r*1.06,z+.405) for r,z in((.835,.05),(.80,.36),(.60,.70),(.25,.87))],.010,mat(b,rough=.7))
def visor(c):
    g=mat(c,rough=.08,trans=.85,ior=1.45,coat=.6); lathe([(.83,.0),(.83,.26)],mat('#1b1b1e',rough=.5),fn=lambda x,y,z,r,a:(x,y*1.06,z+.40),thick=.05)
    def f(x,y,z,r,a):
        k=max(0,r-.80); s=max(0,-math.sin(a)); return (x,y*1.06,z+.42-.42*k*s) if s>.0 else (x*(.80/r),y*(.80/r)*1.06,z+.42)
    lathe(curve([(.80,.0),(1.1,.0),(1.46,-.04)],7),g,fn=f,thick=.05)
def beanie(c,b):
    m=mat(c,rough=.95,sheen=.7,bump=.0); rib=lambda x,y,z,r,a:(x*(1+.018*math.cos(44*a)),y*1.06*(1+.018*math.cos(44*a)),z+.30)
    lathe(curve([(.84,.30),(.82,.55),(.68,.86),(.40,1.05),(0,1.10)],9),m,seg=352,fn=rib,thick=.03); lathe(curve([(.86,.0),(.93,.10),(.93,.26),(.86,.34)],6),mat(b,rough=.95,sheen=.7),seg=352,fn=rib,thick=.04); rock((0,0,1.52),.25,mat(b,rough=1,sheen=1),seed=4,amp=.5,sub=6)
W=['#d9a066','#c98a55','#e6bd8b','#8a5432','#dcb07c','#b87a48','#e9c79c','#6e4128','#cf9763','#a96b3e']
P={'ava':lambda:(head(W[0],'round','#2a1420'),boater('#e9d6a4','#b3262f',True)),'max':lambda:(head(W[1],'shade'),fedora('#6d7078','#17171b')),'luna':lambda:(head(W[3],'round','#141428','#d9d9e2'),beret('#4b2a7a')),
 'rex':lambda:(head(W[5],'shade'),fedora('#8a5a30','#3a2212',True)),'zoe':lambda:(head(W[7],'box','#121216'),bowler('#8e1f2c','#1a1012')),'kai':lambda:(head(W[4],'box','#101828'),cap('#1f4fa3','#f0f0ea')),
 'ivy':lambda:(head(W[2],'round','#0f2418'),topper('#0f3d2a','#d6b258')),'jax':lambda:(head(W[8],None),visor('#1e9a4a')),'mia':lambda:(head(W[6],'shade','#201014'),boater('#ecd9a0','#1d3f8a')),'leo':lambda:(head(W[9],'shade'),beanie('#d9822b','#f2e6cf'))}
def eye(x,z,r,c,y=-1.0,es=5):
    tor((x,y,z),r*1.18,r*.20,mat('#c9ccd2',rough=.18,metal=1),rot=(math.pi/2,0,0)); cyl((x,y+.02,z),r*1.1,.10,mat('#15161a',rough=.2),rot=(math.pi/2,0,0)); ball((x,y-.03,z),r*.78,mat(c,rough=.2,emit=c,es=es),(1,.35,1))
def rivets(ps,m,r=.045):
    for p in ps: ball(p,r,m,seg=16)
steel=lambda:mat('#c9ccd2',rough=.24,metal=1); dark=lambda:mat('#2a2c31',rough=.35,metal=1)
def enamel(c): return mat(c,rough=.26,coat=1,vary=.10,vscale=2.2)
def robo():
    m=enamel('#e2a52c'); s=steel(); box((0,0,0),(2.0,1.8,1.66),m,.24,seg=8); box((0,-.90,.18),(1.62,.10,.80),dark(),.10,seg=5)
    for x in(-.42,.42): eye(x,.20,.24,'#8fe9ff')
    box((0,-.92,-.52),(1.0,.08,.26),dark(),.05); [box((x*.16,-.97,-.52),(.05,.05,.26),s,.015) for x in range(-3,4)]
    cyl((0,0,1.02),.16,.26,s); tube([(0,0,1.1),(0,0,1.55)],.035,s); ball((0,0,1.64),.15,mat('#d42a22',rough=.15,emit='#ff3a2a',es=1.2,coat=1))
    for x in(-1,1): cyl((x*1.08,0,.05),.34,.22,s,rot=(0,math.pi/2,0)); cyl((x*1.22,0,.05),.20,.14,m,rot=(0,math.pi/2,0))
    rivets([(x*.86,-.905,z) for x in(-1,1) for z in(-.68,.70)],s); cyl((0,0,-1.0),.55,.4,s); box((0,.1,-1.6),(2.7,1.6,.9),m,.3,seg=8)
def pixel():
    m=enamel('#2fa79a'); s=steel(); box((0,0,0),(2.05,1.7,1.62),m,.52,seg=10); box((0,-.80,.02),(1.62,.18,1.10),mat('#0c1518',rough=.08,coat=1),.22,seg=8); L=mat('#9bffdf',emit='#7dffd6',es=5)
    for x in(-.42,.42):
        for i in range(3):
            for j in range(3):
                if (i,j)!=(1,1) or True: box((x+(i-1)*.125,-.905,.20+(j-1)*.125),(.10,.03,.10),L,.01)
    for i in range(-2,3): box((i*.125,-.905,-.28-(0 if abs(i)==2 else .10)+.05),(.10,.03,.08),L,.01)
    for x in(-1,1): tube([(x*.5,0,.78),(x*.62,0,1.12),(x*.86,0,1.42)],.035,s); ball((x*.88,0,1.46),.12,mat('#f3f3ee',rough=.2,coat=1)); cyl((x*1.07,0,0),.26,.16,s,rot=(0,math.pi/2,0))
    cyl((0,0,-1.0),.5,.4,s); box((0,.1,-1.6),(2.6,1.6,.9),m,.36,seg=8)
def turbo():
    m=enamel('#c8301f'); s=steel(); lathe(curve([(.0,1.10),(.45,1.02),(.80,.72),(.98,.25),(1.0,-.2),(.98,-.80)],10),m); lathe([(1.03,-.16),(1.03,-.30)],s,thick=.06)
    def vis(x,y,z,r,a): return (x*1.02,y*1.02,z)
    o=box((0,-.72,.22),(1.42,.62,.42),mat('#101216',rough=.06,coat=1),.16,seg=8); tube([(-.70,-.90,.44),(0,-1.08,.46),(.70,-.90,.44)],.035,s); tube([(-.70,-.90,.0),(0,-1.08,-.02),(.70,-.90,.0)],.035,s)
    for x in(-.33,.33): ball((x,-1.02,.22),.13,mat('#ffb347',emit='#ff9a2a',es=6),(1.3,.3,.8))
    [box((x*.17,-.97+.05*abs(x),-.55),(.07,.08,.30),s,.02) for x in range(-2,3)]
    poly([(-.0,.6),(.16,.55),(.10,1.05),(.0,1.62),(-.10,1.05),(-.16,.55)],.9,s,.03,loc=(0,.1,.0),axis='x' if False else 'y')
    for x in(-1,1): tube([(x*1.0,.1,-.55),(x*1.26,.1,-.35),(x*1.30,.1,.55),(x*1.38,.1,.95)],.12,s)
    cyl((0,0,-1.0),.6,.4,s); box((0,.1,-1.6),(2.7,1.6,.9),m,.36,seg=8)
def bolt():
    m=enamel('#3f66c4'); s=steel(); cyl((0,0,0),.92,1.62,m,bev=.12); lathe(curve([(.94,.80),(.80,1.05),(.42,1.24),(0,1.28)],8),s); eye(0,.18,.40,'#ffe08a',y=-.92); [cyl((x*.2,-.90,-.50),.06,.1,dark(),rot=(math.pi/2,0,0)) for x in range(-2,3)]
    lathe([(.96,.66),(.96,.76)],s,thick=.05); lathe([(.96,-.70),(.96,-.78)],s,thick=.05)
    for x in(-1,1): cyl((x*1.0,0,.1),.24,.24,s,rot=(0,math.pi/2,0)); tube([(x*1.1,0,.2),(x*1.25,0,.7),(x*1.2,0,1.15)],.04,s); ball((x*1.2,0,1.2),.11,mat('#ffcf3a',emit='#ffcf3a',es=1))
    cyl((0,0,-1.0),.5,.4,s); box((0,.1,-1.6),(2.6,1.6,.9),m,.36,seg=8)
R={'robo':robo,'pixel':pixel,'turbo':turbo,'bolt':bolt}
os.makedirs(OUT,exist_ok=True)
for n in (sys.argv[1].split(',') if len(sys.argv)>1 else list(P)+list(R)):
    s=reset('front',env=.85,key=.95); tilt(5,'front')
    (P.get(n) or R.get(n))(); join_rot((0,0,math.radians(-13 if n in R or n in('max','kai','luna','ivy','mia') else 12)))
    if n in R: shot('p-'+n,320,320,3.5,48,cy=.12)
    else: shot('p-'+n,320,320,3.9 if n in('ava','ivy','rex') else 3.55,48,cy=.22 if n=='ivy' else .10)
