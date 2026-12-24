# paints the plant, fence and wire cut-outs for Dead Mile
import cv2,numpy as np,math,random,sys
S=1024;random.seed(3);R=random.random;U=random.uniform
def new(): return np.zeros((S,S,3),np.float32),np.zeros((S,S),np.float32)
def leaf(c,a,x,y,an,l,w,col,sh=1,vein=1):
    t=np.linspace(0,1,9);wd=np.sin(np.pi*t**.8)*w;ca,sa=math.cos(an),math.sin(an)
    L=[(x+ca*l*q-sa*b,y+sa*l*q+ca*b) for q,b in zip(t,wd)]+[(x+ca*l*q+sa*b,y+sa*l*q-ca*b) for q,b in zip(t[::-1],wd[::-1])]
    p=np.array(L);k=(np.array(col)*sh).tolist();cv2.fillPoly(c,[np.int32(p*16)],k,cv2.LINE_AA,4);cv2.fillPoly(a,[np.int32(p*16)],1,cv2.LINE_AA,4)
    h=np.array(L[:9]+[(x+ca*l*q,y+sa*l*q) for q in t[::-1]]);cv2.fillPoly(c,[np.int32(h*16)],(np.array(col)*sh*1.22).tolist(),cv2.LINE_AA,4)
    if vein and l>26: cv2.line(c,(int(x),int(y)),(int(x+ca*l*.95),int(y+sa*l*.95)),(np.array(col)*sh*1.5).tolist(),1,cv2.LINE_AA)
def stem(c,a,p,w,col):
    for (x0,y0),(x1,y1),q in zip(p[:-1],p[1:],np.linspace(1,.35,len(p)-1)):
        W=max(1,int(w*q));cv2.line(c,(int(x0),int(y0)),(int(x1),int(y1)),col,W,cv2.LINE_AA);cv2.line(a,(int(x0),int(y0)),(int(x1),int(y1)),1,W,cv2.LINE_AA)
        if W>4: cv2.line(c,(int(x0-W*.2),int(y0)),(int(x1-W*.2),int(y1)),(np.array(col)*1.5).tolist(),max(1,W//3),cv2.LINE_AA)
G=(.13,.36,.20) # bgr leaf green
def conifer():
    c,a=new() # one bough, root at the left middle
    def tw(x,y,an,l,d):
        p=[(x,y)];n=max(4,int(l/14))
        for i in range(n): x+=math.cos(an)*l/n;y+=math.sin(an)*l/n;an+=U(-.05,.05)+.008;p.append((x,y))
        stem(c,a,p,8-3*d,(.07,.10,.14))
        for i,(px,py) in enumerate(p[1:],1):
            t=i/n
            if d<2 and i%2==0:
                for s in(-1,1): tw(px,py,an+s*U(.75,1.0),l*(.50-.34*t)*(1 if d==0 else .8),d+1)
            for _ in range(7):
                for s in(-1,1): q=an+s*U(.35,1.1);ln=U(13,24);sh=U(.45,1.15);cv2.line(c,(int(px),int(py)),(int(px+math.cos(q)*ln),int(py+math.sin(q)*ln)),(np.array((.12,.27,.15))*sh).tolist(),3,cv2.LINE_AA);cv2.line(a,(int(px),int(py)),(int(px+math.cos(q)*ln),int(py+math.sin(q)*ln)),1,3,cv2.LINE_AA)
    tw(10,S/2,0,S*.94,0);return c,a
def clump(n=900,l=(46,78),col=G,rad=.45,w=.24):
    c,a=new()
    for i in range(14):
        an=U(0,6.28);r=S*rad*U(.6,.95);stem(c,a,[(S/2,S*.55),(S/2+math.cos(an)*r*.5,S/2+math.sin(an)*r*.5),(S/2+math.cos(an)*r,S/2+math.sin(an)*r)],9,(.10,.14,.18))
    for i in range(n):
        an=U(0,6.28);k=.72+.28*math.sin(an*5+1)*math.sin(an*3);r=S*rad*math.sqrt(R())*k;x,y=S/2+math.cos(an)*r,S/2+math.sin(an)*r;ln=U(*l);t=i/n;sh=.35+.75*t*(1.15-.5*y/S)+U(-.1,.1);leaf(c,a,x,y,U(0,6.28),ln,ln*w,[v*U(.85,1.15) for v in col],sh)
    return c,a
def bare():
    c,a=new()
    def br(x,y,an,l,w):
        if w<1.2 or l<14: return
        p=[(x,y)]
        for i in range(6): x+=math.cos(an)*l/6;y+=math.sin(an)*l/6;an+=U(-.16,.16);p.append((x,y))
        stem(c,a,p,w,(.16,.18,.20))
        for _ in range(3 if w>5 else 2): br(x,y,an+U(-.75,.75),l*U(.62,.86),w*.62)
        q=p[3];br(q[0],q[1],an+random.choice((-1,1))*U(.5,1),l*.6,w*.5)
    br(S/2,S-4,-math.pi/2,S*.21,26);return c,a
def blades(n,h,w,cols,sp=.42,lean=.45):
    c,a=new()
    for i in range(n):
        x=S/2+S*sp*U(-1,1)*U(.3,1);H=S*U(*h);ln=(x/S-.5)*lean*2+U(-.25,.25)*lean;t=np.linspace(0,1,12);X=x+ln*H*t**1.8;Y=S-2-H*(t-.12*abs(ln)*t**3);W=w*(1-t**1.6)+.6;p=np.r_[np.c_[X-W,Y],np.c_[X+W,Y][::-1]];k=np.array(random.choice(cols))*U(.55,1.2)*(.45+.6*i/n);cv2.fillPoly(c,[np.int32(p*16)],k.tolist(),cv2.LINE_AA,4);cv2.fillPoly(a,[np.int32(p*16)],1,cv2.LINE_AA,4)
    return c,a
def fern():
    c,a=new()
    for f in sorted([U(-1,1) for _ in range(13)],key=lambda q:-abs(q)):
        L=S*U(.62,.9)*(1-.2*abs(f));x,y=S/2,S-6;an=-math.pi/2+f*.95;n=34;sh=U(.6,1.15)
        for i in range(n):
            t=i/n;x+=math.cos(an)*L/n;y+=math.sin(an)*L/n;an+=f*.028+(.02 if f>0 else -.02);l=S*.115*math.sin(math.pi*min(1,t*.9+.12));
            for s in(-1,1): leaf(c,a,x,y,an+s*1.15,l,l*.15,(.12,.38,.20),sh*(.75+.4*t),0)
    return c,a
def palm():
    c,a=new();x,y=8,S*.42;an=-.22;n=90;L=S*.97
    for i in range(n):
        t=i/n;nx=x+math.cos(an)*L/n;ny=y+math.sin(an)*L/n;cv2.line(c,(int(x),int(y)),(int(nx),int(ny)),(.16,.34,.34),max(2,int(11*(1-t))),cv2.LINE_AA);cv2.line(a,(int(x),int(y)),(int(nx),int(ny)),1,max(2,int(11*(1-t))),cv2.LINE_AA);x,y=nx,ny;an+=.0092;l=S*.36*math.sin(math.pi*min(1,t*.86+.12))**.7
        for s in(-1,1): leaf(c,a,x,y,an+s*(1.05-.5*t)+U(-.09,.09),l*U(.8,1.05),l*.034,(.12,.36,.20),U(.6,1.2),0)
    return c,a
def bamboo():
    c,a=new()
    for k in range(9):
        x,y=S/2+U(-60,60),S*.05;an=math.pi/2+U(-1.0,1.0);p=[(x,y)]
        for i in range(8): x+=math.cos(an)*S*.09;y+=math.sin(an)*S*.09;an+=(math.pi/2-an)*.12;p.append((x,y))
        stem(c,a,p,6,(.14,.36,.30))
        for q in p[1:]:
            for _ in range(7): leaf(c,a,q[0],q[1],math.pi/2+U(-1.1,1.1),U(90,170),U(8,13),(.13,.42,.24),U(.5,1.2))
    return c,a
def reeds():
    c,a=blades(70,(.55,.95),7,[(.14,.34,.26),(.16,.40,.36)],.40,.22)
    for i in range(9): x=int(S/2+U(-.36,.36)*S);y=int(S*U(.05,.25));cv2.line(c,(x,y),(x,S),(.2,.4,.38),5,cv2.LINE_AA);cv2.line(a,(x,y),(x,S),1,5,cv2.LINE_AA);[cv2.line(q,(x,y+30),(x,y+140),v,24,cv2.LINE_AA) for q,v in((c,(.08,.13,.22)),(a,1))]
    return c,a
def sunfl():
    c,a=new();stem(c,a,[(S/2,S),(S/2-14,S*.7),(S/2+6,S*.36)],22,(.14,.34,.22))
    for y,s in((.92,1),(.84,-1),(.74,1),(.64,-1),(.55,1)): leaf(c,a,S/2,S*y,(-.25 if s>0 else math.pi+.25),S*.36,S*.115,(.10,.32,.17),U(.7,1.1))
    cx,cy=S/2+6,S*.24
    for r,k in((.235,.75),(.215,1.)):
        for i in range(30): leaf(c,a,cx,cy,i/30*6.283+U(-.05,.05),S*r*U(.92,1.06),S*.026,(.03,.62,.98),k*U(.8,1.1))
    cv2.circle(c,(int(cx),int(cy)),int(S*.105),(.05,.11,.20),-1,cv2.LINE_AA)
    for i in range(420): q=i*2.39996;r=S*.0050*math.sqrt(i);cv2.circle(c,(int(cx+math.cos(q)*r),int(cy+math.sin(q)*r)),3,(np.array((.06,.16,.30))*U(.4,1.4)).tolist(),-1,cv2.LINE_AA)
    return c,a
def vine():
    c,a=new()
    for x in range(-40,S+80,60): stem(c,a,[(x,S*.55),(x+U(-30,30),S*.3),(x+U(-60,60),S*.05)],7,(.10,.16,.22))
    for i in range(620): leaf(c,a,U(0,S),S*(.06+.62*R()**.9),U(0,6.28),U(60,100),U(22,32),(.12,.40,.25),(.35+.8*i/620))
    for g in range(11):
        gx,gy=U(60,S-60),S*U(.56,.72)
        for i in range(46): t=i/46;x=gx+U(-1,1)*46*(1-t);y=gy+t*150;cv2.circle(c,(int(x),int(y)),13,(np.array((.32,.10,.20))*U(.5,1.2)).tolist(),-1,cv2.LINE_AA);cv2.circle(a,(int(x),int(y)),13,1,-1,cv2.LINE_AA);cv2.circle(c,(int(x-4),int(y-4)),3,(.6,.4,.5),-1,cv2.LINE_AA)
    return c,a
def ivy(moss=0):
    c,a=new()
    for k in range(34):
        x=U(20,S-20);y=0;L=S*U(.35,.98)
        if moss:
            for _ in range(26): x1=x+U(-30,30);yy=np.linspace(0,L*U(.5,1),14);p=np.c_[x1+np.cumsum(np.random.default_rng(int(R()*1e6)).normal(0,5,14)),yy];q=[np.int32(p)];cv2.polylines(c,q,False,(np.array((.34,.42,.40))*U(.5,1.1)).tolist(),3,cv2.LINE_AA);cv2.polylines(a,q,False,1,3,cv2.LINE_AA)
        else:
            while y<L: y+=U(14,26);x+=U(-9,9);leaf(c,a,x,y,U(.3,2.8),U(40,66),U(16,24),(.12,.33,.17),U(.45,1.2))
    return c,a
def scrub():
    c,a=new()
    for i in range(1500): an=-math.pi/2+U(-1.35,1.35);r=S*U(.1,.46);x,y=S/2+U(-60,60),S-20;x+=math.cos(an)*r*1.0;y+=math.sin(an)*r*1.1;leaf(c,a,x,y,an+U(-.7,.7),U(26,60),U(3,6),(.24,.42,.38),U(.45,1.2),0)
    for i in range(24): an=-math.pi/2+U(-1.2,1.2);stem(c,a,[(S/2,S),(S/2+math.cos(an)*S*.2,S+math.sin(an)*S*.2),(S/2+math.cos(an)*S*.42,S+math.sin(an)*S*.45)],6,(.2,.27,.32))
    return c,a
def link():
    c,a=new();k=128
    for o in range(-S,S*2,k):
        for d in(1,-1): p=[(o,0),(o+d*S,S)];[cv2.line(q,p[0],p[1],v,9,cv2.LINE_AA) for q,v in((c,(.50,.51,.50)),(a,1))];cv2.line(c,(p[0][0]-2,0),(p[1][0]-2,S),(.75,.76,.75),3,cv2.LINE_AA)
    return c,a
def razor():
    c,a=new()
    for i in range(-1,14):
        for q,v,w in((c,(.45,.46,.46),12),(a,1,12),(c,(.8,.81,.8),4)): cv2.ellipse(q,(int(i*S/12),S//2),(int(S*.13),int(S*.42)),12,0,360,v,w,cv2.LINE_AA)
        for t in np.linspace(0,6.28,22):
            x=i*S/12+math.cos(t)*S*.13;y=S/2+math.sin(t)*S*.42
            for q,v in((c,(.7,.71,.7)),(a,1)): cv2.line(q,(int(x-15),int(y-9)),(int(x+15),int(y+9)),v,6,cv2.LINE_AA)
    return c,a
cells=[conifer(),clump(),bare(),blades(260,(.35,.95),6,[(.10,.36,.20),(.12,.42,.30),(.10,.30,.16)]),fern(),palm(),bamboo(),reeds(),sunfl(),vine(),blades(220,(.45,.98),5,[(.24,.52,.66),(.20,.44,.58),(.28,.56,.62)],.42,.35),ivy(),ivy(1),scrub(),link(),razor()]
Z=int(sys.argv[2]) if len(sys.argv)>2 else 512;O=np.zeros((Z*4,Z*4,4),np.float32)
for i,(c,a) in enumerate(cells):
    a=np.clip(a,0,1);c=np.clip(c,0,1.3);b=c*a[...,None];k=a.copy()
    for s in(4,12,40): b=b+cv2.GaussianBlur(c*a[...,None],(0,0),s)*.03;k=k+cv2.GaussianBlur(a,(0,0),s)*.03
    c=b/np.maximum(k,1e-4)[...,None];q=np.dstack([c,a]);m=0 if i>=14 else 8
    if m: q[:2,:,3]*=1
    O[i//4*Z:i//4*Z+Z,i%4*Z:i%4*Z+Z]=cv2.resize(q,(Z,Z),interpolation=cv2.INTER_AREA)
O=(np.clip(O,0,1)*255+.5).astype(np.uint8)
from PIL import Image
Image.fromarray(O[...,[2,1,0,3]]).save(sys.argv[1],quality=82,method=6,exact=True)
