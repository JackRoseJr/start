from cast import *
FONT=os.path.join(HERE,'renders','caprasimo.ttf')
if not os.path.exists(FONT):   # Blender reads TTF, the game ships WOFF2
    from fontTools.ttLib import TTFont
    t_=TTFont(os.path.join(HERE,'..','fonts','caprasimo-latin-400-normal.woff2')); t_.flavor=None; t_.save(FONT)
def circ(r,n=48,cx=0,cz=0,a0=0): return [(cx+r*math.cos(2*pi*i/n+a0),cz+r*math.sin(2*pi*i/n+a0)) for i in range(n)]
def eyes(e,x,y,z,r,look=(0,-1,.05)):
    for s in(-1,1): eye((s*x,y,z),r,e,look)
# --- creatures, all facing the camera (-Y) or in profile
def whale(p=None,**k):
    e=empty(parent=p,**k); c=cer('#4f86a8','#cfe3e6')
    b=fuse([ball((-.45,0,0),1,sc=(.85,.7,.68)),ball((.25,0,.02),1,sc=(.7,.52,.5)),ball((.85,0,.2),1,sc=(.42,.28,.26)),ball((1.15,0,.5),.17),ball((1.25,-.32,.72),1,sc=(.2,.36,.09),rot=(.3,.3,0)),ball((1.25,.32,.72),1,sc=(.2,.36,.09),rot=(-.3,.3,0))],c,.035,12); b.parent=e
    ball((-.25,-.72,-.28),1,c,(.3,.1,.17),(.5,.5,0),e); eye((-.86,-.53,.02),.09,e)
    tube([(-1.2,-.33,-.16),(-1.0,-.52,-.24),(-.72,-.62,-.2)],.02,matte('#24465c'),e)
    for a in(-.5,0,.5): tube([(-.5,0,.62),(-.5+a*.3,0,.95),(-.5+a*.9,0,1.05-abs(a)*.25)],.045,cer('#d6eef2'),e)
    return e
def koi(p=None,c='#f08a3c',c2='#fff1dc',**k):
    e=empty(parent=p,**k); m=mat('koi',c,rough=.2,coat=1,color2=c2,vscale=1.7)
    ball((0,0,0),1,m,(.85,.36,.5),parent=e)
    def fin(P,l,r=(0,0,0)): plate(P,.07,m,l,r,1,.03,6,e)
    fin([(0,0),(.5,.42),(.62,.3),(.42,0),(.62,-.3),(.5,-.42)],(.72,0,0)); fin([(-.35,0),(-.1,.36),(.35,.3),(.4,0)],(.05,0,.42)); fin([(0,0),(.32,-.1),(.3,-.34),(.05,-.2)],(-.1,-.33,-.12),(.5,0,.2)); fin([(-.1,0),(.25,0),(.3,-.25),(.05,-.2)],(.1,0,-.44))
    eye((-.55,-.24,.12),.085,e); tube([(-.83,-.1,-.05),(-.74,-.2,-.1),(-.66,-.25,-.08)],.018,matte('#7a2f16'),e)
    return e
def octopus(p=None,**k):
    e=empty(parent=p,**k); c=cer('#c9566b','#f4c5b8'); ball((0,0,.55),1,c,(.62,.56,.66),parent=e)
    for i in range(8):
        a=2*pi*i/8+.2; d=(math.cos(a),math.sin(a)); s=1 if i%2 else -1
        tube([(d[0]*.3,d[1]*.3,.25),(d[0]*.6,d[1]*.6,-.02),(d[0]*.95,d[1]*.95,-.1),(d[0]*1.2-d[1]*.12*s,d[1]*1.2+d[0]*.12*s,.08),(d[0]*1.12-d[1]*.3*s,d[1]*1.12+d[0]*.3*s,.24)],.19,c,e,taper=lambda t:1-.72*t)
    eyes(e,.23,-.5,.62,.1); tube([(-.13,-.57,.4),(0,-.61,.34),(.13,-.57,.4)],.02,matte('#6d2333'),e); return e
def crab(p=None,**k):
    e=empty(parent=p,**k); c=cer('#d9502e','#f3a46a'); ball((0,0,.3),1,c,(.72,.5,.38),parent=e)
    for s in(-1,1):
        for i in range(3): tube([(s*.5,.1-.18*i,.25),(s*(.95-.05*i),.05-.25*i,.38-.06*i),(s*(1.15-.08*i),-.02-.3*i,-.05)],.065,c,e,taper=lambda t:1-.5*t)
        tube([(s*.55,-.2,.4),(s*.95,-.35,.6),(s*.92,-.42,.85)],.09,c,e)
        ball((s*.92,-.42,1.02),1,c,(.22,.13,.25),(0,s*.3,0),e); tube([(s*.8,-.42,1.15),(s*.72,-.42,1.32),(s*.86,-.42,1.42)],.075,c,e,taper=lambda t:1-.6*t); tube([(s*1.04,-.42,1.14),(s*1.14,-.42,1.3),(s*1.0,-.42,1.42)],.075,c,e,taper=lambda t:1-.6*t)
        cyl((s*.2,-.35,.55),(s*.22,-.42,.82),.045,c,parent=e); eye((s*.22,-.43,.9),.12,e)
    tube([(-.16,-.47,.34),(0,-.51,.28),(.16,-.47,.34)],.02,matte('#6b1d0e'),e); return e
def turtle(p=None,**k):
    e=empty(parent=p,**k); s1=cer('#6f8f3f','#c9c27a'); sk=cer('#b7c98a')
    lathe([(0,.7),(.35,.64),(.68,.4),(.85,.08),(.86,0),(.6,-.05),(0,-.05)],s1,(0,0,.22),(0,0,0),(1.05,.85,.95),parent=e)
    for x,y in[(0,-.36),(.42,-.22),(-.42,-.22)]: tube([(x+.17*math.cos(a),y+.12*math.sin(a),.22+.95*.7*math.sqrt(max(.05,1-((x+.17*math.cos(a))/.95)**2-((y+.12*math.sin(a))/.8)**2))) for a in [i*pi/3 for i in range(6)]],.024,cer('#3f5a2a'),e,True,4)
    ball((-1.08,-.12,.42),1,sk,(.3,.25,.26),parent=e); tube([(-.7,-.05,.22),(-1.0,-.1,.36)],.17,sk,e); eye((-1.16,-.32,.5),.065,e); tube([(-1.35,-.2,.36),(-1.24,-.33,.33),(-1.1,-.36,.35)],.016,matte('#4a5a2a'),e)
    for x in(-.55,.55): ball((x,-.55,.08),1,sk,(.26,.2,.14),(0,0,.3),e); ball((x,.5,.08),1,sk,(.26,.2,.14),parent=e)
    ball((.95,0,.16),1,sk,(.2,.07,.07),(0,.3,0),e); return e
def owl(p=None,**k):
    e=empty(parent=p,**k); c=felt('#8a6a4c'); l=felt('#ead6b5')
    ball((0,0,.62),1,c,(.6,.52,.72),parent=e); ball((0,-.2,.5),1,l,(.42,.36,.5),parent=e); ball((0,-.05,1.28),1,c,(.56,.48,.42),parent=e)
    for s in(-1,1):
        lathe([(0,.05),(.2,.04),(.25,0),(0,-.02)],l,(s*.24,-.42,1.32),(pi/2,0,s*.12),smooth=4,parent=e); eye((s*.23,-.47,1.33),.13,e)
        lathe([(.14,0),(.1,.15),(0,.36)],c,(s*.38,-.02,1.56),(0,s*.45,0),smooth=4,parent=e); ball((s*.58,.02,.62),1,felt('#6d5038'),(.14,.36,.52),(0,s*-.15,0),e); 
        for i in(-1,0,1): ball((s*.22+i*.07,-.42,-.06),.06,matte('#e8a33c'),(1,1.7,.8),parent=e,seg=20)
    lathe([(.09,0),(.06,.1),(0,.2)],matte('#e8a33c'),(0,-.46,1.26),(pi/2+1.0,0,0),smooth=3,parent=e)
    for r in range(3):
        for i in range(-2+(r%2==0),3-(r==0)): 
            x=(i-.5*(r%2==0))*.15; z=.36+.17*r; ball((x,-.54+.35*x*x+abs(z-.5)*.12,z),.035,felt('#b98a5c'),(1,.5,1.3),parent=e,seg=14)
    return e
def bee(p=None,**k):
    e=empty(parent=p,**k); y=felt('#f0b52e'); b=felt('#2a1f18')
    ball((0,0,0),1,y,(.72,.52,.52),parent=e)
    for x in(-.12,.28): lathe([(math.sqrt(1-(q/.72)**2)*.545,q) for q in [x-.1+i*.05 for i in range(5)]],b,rot=(0,pi/2,0),smooth=3,parent=e)
    ball((-.7,0,.08),.36,b,parent=e); eye((-.86,-.25,.14),.1,e); lathe([(.06,0),(0,.22)],b,(.7,0,0),(0,pi/2,0),smooth=0,parent=e)
    for s in(-1,1): 
        tube([(-.85,s*.12,.38),(-.98,s*.2,.62),(-1.15,s*.25,.68)],.025,b,e); ball((-1.16,s*.25,.68),.05,b,parent=e,seg=16)
        ball((-.02,s*.32,.72),1,glass('#dff3ff',.12),(.24,.06,.42),(s*-.5,-.15,0),e); ball((.28,s*.3,.6),1,glass('#dff3ff',.12),(.18,.05,.3),(s*-.6,.35,0),e)
    return e
def butterfly(p=None,c='#e8743c',c2='#7c2f52',**k):
    e=empty(parent=p,**k); m=cer(c); d=cer(c2)
    for s in(-1,1):
        plate([(0,.05),(s*.35,.75),(s*.95,.95),(s*1.12,.55),(s*.75,.05)],.08,m,(0,0,0),(0,0,s*.25),1,.03,8,e); plate([(0,0),(s*.7,-.02),(s*.85,-.45),(s*.5,-.8),(s*.15,-.45)],.08,d,(0,0,0),(0,0,s*.25),1,.03,8,e)
        for x,z,r in((.72,.6,.13),(.5,.36,.08),(.52,-.4,.12)): ball((s*x,-.05-.0*x+s*0-(0),z),r,cer('#fbe3b0'),(1,.4,1),parent=e,seg=24).location.y=-.06+x*.25
        tube([(0,-.05,.45),(s*.12,-.08,.85),(s*.3,-.08,1.05)],.02,matte('#2b1a18'),e); ball((s*.31,-.08,1.06),.045,matte('#2b1a18'),parent=e,seg=16)
    ball((0,-.03,0),1,matte('#2b1a18'),(.1,.1,.52),parent=e); ball((0,-.05,.5),.14,matte('#2b1a18'),parent=e); return e
def frog(p=None,**k):
    e=empty(parent=p,**k); c=cer('#6aa84a','#d6d98a')
    b=fuse([ball((0,0,.42),1,sc=(.68,.55,.46)),ball((0,-.22,.78),1,sc=(.58,.42,.34)),ball((-.33,-.2,1.05),.2),ball((.33,-.2,1.05),.2)],c,.035,8); b.parent=e
    for s in(-1,1): eye((s*.33,-.32,1.1),.14,e); ball((s*.68,.05,.25),1,c,(.3,.42,.25),(0,0,s*.3),e); ball((s*.42,-.55,.05),1,c,(.2,.22,.08),parent=e); tube([(s*.36,-.42,.45),(s*.42,-.52,.1)],.1,c,e); ball((s*.42,-.6,.72),.07,cer('#ef9a86'),(1,.4,.8),parent=e,seg=16)
    tube([(-.36,-.55,.76),(-.18,-.635,.68),(0,-.65,.66),(.18,-.635,.68),(.36,-.55,.76)],.022,matte('#2f5222'),e); return e
def duck(p=None,**k):
    e=empty(parent=p,**k); c=cer('#f6d04d','#fff0c0'); o=cer('#ee7d2b')
    b=fuse([ball((.1,0,.4),1,sc=(.8,.55,.42)),ball((.75,0,.62),1,sc=(.25,.22,.2)),ball((-.45,0,.75),.28),ball((-.55,0,1.1),.4)],c,.035,8); b.parent=e
    ball((-.98,0,1.04),1,o,(.24,.2,.07),parent=e); ball((-.94,0,.98),1,o,(.18,.17,.05),parent=e); eye((-.72,-.32,1.2),.08,e); ball((.2,-.5,.48),1,cer('#e8b82f'),(.4,.12,.24),(0,-.25,0),e); return e
def mouse(p=None,**k):
    e=empty(parent=p,**k); c=felt('#9aa0a8'); pk=felt('#efa79b')
    b=fuse([ball((.1,0,.45),1,sc=(.68,.5,.46)),ball((-.55,0,.5),1,sc=(.4,.34,.32)),ball((-.88,0,.44),1,sc=(.18,.14,.13))],c,.035,8); b.parent=e; ball((-1.06,0,.46),.07,pk,parent=e,seg=20)
    for s in(-1,1): lathe([(0,.03),(.22,.05),(.28,0),(0,-.03)],c,(-.38,s*.3,.92),(pi/2*.95,0,s*.2+(.35)),smooth=4,parent=e); lathe([(0,.05),(.17,.06),(.19,.03)],pk,(-.40,s*.3-.03,.92),(pi/2*.95,0,s*.2+.35),smooth=3,parent=e); eye((-.78,s*.2,.6),.07,e,(-.6,-.8,.1)); ball((-.3,s*.32,.06),.12,pk,(1.4,.8,.5),parent=e,seg=20); ball((.4,s*.34,.06),.14,pk,(1.5,.8,.5),parent=e,seg=20)
    tube([(.7,0,.35),(1.05,.05,.25),(1.25,-.05,.5),(1.15,-.05,.85),(1.35,-.05,1.05)],.045,pk,e,taper=lambda t:1-.6*t); return e
def fox(p=None,**k):
    e=empty(parent=p,**k); c=felt('#d9682c'); w=felt('#f7e7cf'); d=felt('#4a2a20')
    b=fuse([ball((.05,0,.42),1,sc=(.4,.34,.45)),ball((0,-.05,.2),1,sc=(.46,.36,.24))],c,.03,6); b.parent=e; ball((0,-.24,.42),1,w,(.24,.16,.32),parent=e)
    b=fuse([ball((0,-.08,1.06),1,sc=(.44,.36,.35)),ball((0,-.4,.96),1,sc=(.17,.22,.13))],c,.03,6); b.parent=e
    for s in(-1,1): lathe([(.17,0),(.13,.2),(.02,.46)],c,(s*.27,-.02,1.28),(0,s*.25,0),(1,.55,1),smooth=4,parent=e); lathe([(.1,0),(.07,.16),(.01,.34)],d,(s*.27,-.09,1.3),(0,s*.25,0),(1,.4,1),smooth=4,parent=e); eye((s*.18,-.39,1.13),.07,e); ball((s*.25,-.3,.96),1,w,(.17,.14,.13),(0,0,0),e); ball((s*.2,-.4,.06),.12,d,(1,1.3,.6),parent=e,seg=20)
    ball((0,-.63,.99),.06,black(),parent=e,seg=20)
    tube([(.35,.1,.2),(.8,.05,.22),(1.0,.0,.6),(.85,0,.95)],.23,c,e,taper=lambda t:.5+1.0*math.sin(pi*min(t*1.05,1))*.7); ball((.84,0,1.02),1,w,(.16,.16,.22),(0,-.3,0),e); return e
# --- objects
def tree(p=None,**k):
    e=empty(parent=p,**k); cyl((0,0,0),(0,0,.8),.12,walnut(),.09,e); rnd=random.Random(4); m=leaf('#5d9a45','#33703a')
    b=fuse([ball((0,0,1.3),.55)]+[ball((rnd.uniform(-.5,.5),rnd.uniform(-.35,.35),1.3+rnd.uniform(-.4,.5)),rnd.uniform(.25,.36)) for _ in range(12)],m,.05,3); b.parent=e
    for i in range(9): a=rnd.uniform(0,2*pi); ball((.62*math.cos(a)*rnd.uniform(.3,1),-.55-.1*rnd.random(),1.3+.55*math.sin(a)*rnd.uniform(.3,1)),.075,cer('#e4572e'),parent=e,seg=18)
    return e
def pine(p=None,**k):
    e=empty(parent=p,**k); cyl((0,0,0),(0,0,.4),.1,walnut(),parent=e)
    for i in range(4): s=1-.2*i; lathe([(0,.0),(.4*s,-.02),(.62*s,-.08),(.42*s,.18),(.2*s,.45),(.02,.7)],leaf('#2f7a55','#1d5240'),(0,0,.42+.38*i),(0,0,i),(1,1,1),smooth=5,parent=e,wob=.06)
    return e
def cottage(p=None,**k):
    e=empty(parent=p,**k); w=clay('#f1e2c6'); r=cer('#c8553d','#e39a6a'); wd=walnut()
    box((0,0,.4),(1.5,1,.8),w,.04,parent=e); plate([(-.75,0),(.75,0),(0,.62)],1,w,(0,0,.79),(0,0,0),1,.02,parent=e)
    for s in(-1,1):
        box((s*.44,0,1.12),(1.12,1.24,.09),r,.03,(0,s*.69,0),e)
    box((.42,.15,1.45),(.2,.2,.5),matte('#a3583f'),.02,parent=e)
    plate([(-.16,0),(.16,0),(.16,.36),(.1,.48),(0,.53),(-.1,.48),(-.16,.36)],.06,wd,(-.3,-.52,.02),parent=e,bev=.015); ball((-.2,-.57,.24),.025,brass(),parent=e,seg=14)
    box((.32,-.5,.45),(.38,.05,.34),glow('#ffc868',2.2),.01,parent=e)
    for q in((.32,-.53,.45,.42,.04,.04),(.32,-.53,.45,.04,.04,.36),(.32,-.53,.26,.48,.07,.05),(.32,-.53,.63,.44,.05,.04)): box(q[:3],q[3:],wd,.008,parent=e)
    return e
def boat(p=None,c='#c8553d',**k):
    e=empty(parent=p,**k); plate([(-1,.42),(1.05,.5),(.75,-.02),(.5,-.1),(-.55,-.1),(-.8,.02)],.6,cer(c),(0,0,.1),(0,0,0),1,.09,parent=e); box((0,0,.52),(1.85,.66,.05),oak(),.02,parent=e)
    cyl((.05,0,.5),(.05,0,2.1),.04,walnut(),parent=e); cv=mat('sail','#f4e8d0',rough=.8,bump=.2,bscale=60)
    plate([(.12,.65),(.95,.68),(.3,1.35),(.12,2.0)],.04,cv,(0,-.03,0),(0,0,.12),1,.015,parent=e); plate([(-.02,.72),(-.75,.72),(-.02,1.85)],.04,cer('#e9b44c'),(0,-.03,0),(0,0,-.12),1,.015,parent=e); return e
def lighthouse(p=None,**k):
    e=empty(parent=p,**k); w=clay('#f3ead8'); r=cer('#c8432e')
    zs=[0,.45,.9,1.35,1.8]
    for i in range(4): a,b=zs[i],zs[i+1]; cyl((0,0,a),(0,0,b),.42-.1*a,w if i%2 else r,.42-.1*b,e,bev=.03)
    cyl((0,0,1.8),(0,0,1.87),.36,matte('#33383c'),parent=e); cyl((0,0,1.87),(0,0,2.18),.17,glow('#ffd97a',5),parent=e); 
    for i in range(8): a=2*pi*i/8; cyl((.31*math.cos(a),.31*math.sin(a),1.87),(.31*math.cos(a),.31*math.sin(a),2.02),.012,matte('#33383c'),parent=e,seg=8)
    lathe([(0,.36),(.05,.28),(.14,.12),(.27,0),(0,0)],r,(0,0,2.18),smooth=3,parent=e); ball((0,0,2.56),.05,brass(),parent=e,seg=16)
    plate([(-.09,0),(.09,0),(.09,.2),(0,.28),(-.09,.2)],.05,walnut(),(0,-.42,.0),bev=.01,parent=e); ball((0,.0,-.12),1,matte('#8b8678'),(.72,.6,.18),parent=e); return e
def airballoon(p=None,cs=('#e4572e','#f3d9a4','#2f7f86'),**k):
    e=empty(parent=p,**k); N=12; prof=cr([(0,1),(.45,.9),(.8,.45),(.78,0),(.45,-.5),(.18,-.82)],7)
    for g in range(N):
        v=[];f=[];q=8
        for r,z in prof:
            for j in range(q+1): a=2*pi*(g+j/q)/N; rr=max(r,.001)*(1+.05*math.sin(pi*j/q)); v.append((rr*math.cos(a),rr*math.sin(a),z))
        for i in range(len(prof)-1):
            for j in range(q): a=i*(q+1)+j; f.append((a,a+q+1,a+q+2,a+1))
        o=meshobj('g',v,f,cer(cs[g%3]),True,e); o.location=(0,0,1.7)
    for a in range(6): t=2*pi*a/6; cyl((.18*math.cos(t),.18*math.sin(t),.9),(.16*math.cos(t),.16*math.sin(t),.42),.012,walnut(),parent=e,seg=8)
    lathe([(0,0),(.17,0),(.21,.1),(.22,.3),(.24,.33),(.2,.35),(.18,.3)],mat('wick','#a8713a',rough=.7,bump=.8,bscale=55),(0,0,.12),smooth=3,parent=e); return e
def kite(p=None,**k):
    e=empty(parent=p,**k); a,b=cer('#2f7f86'),cer('#e9b44c'); T,R,B,L=(0,.9),(.62,.25),(0,-.8),(-.62,.25); O=(0,.25)
    for P,m in(((T,R,O),a),((R,B,O),b),((B,L,O),a),((L,T,O),b)): plate(P,.05,m,(0,0,.6),(0,.35,0),1,.012,parent=e)
    tube([(.27,0,-.12),(.0,0,-.45),(.45,0,-.7),(.1,0,-1.0),(.5,0,-1.25)],.018,matte('#6b4a30'),e)
    for x,z in((.22,-.57),(.27,-.85),(.32,-1.13)):
        for s in(-1,1): plate([(0,0),(s*.17,.1),(s*.17,-.1)],.04,cer('#e4572e'),(x,0,z),bev=.012,parent=e)
    return e
def cloud(p=None,**k):
    e=empty(parent=p,**k); b=fuse([ball((x,y,z),r) for x,y,z,r in((-.75,0,0,.34),(-.35,0,.2,.48),(.2,-.05,.3,.56),(.7,0,.05,.4),(.2,0,-.05,.4),(-.3,0,-.05,.36))],mat('cloudm','#f6f3ee',rough=.6,sss=.3),.04,6); b.parent=e; return e
def sunny(p=None,**k):
    e=empty(parent=p,**k); m=cer('#f2b134','#ffd97a'); ball((0,0,0),1,m,(.6,.3,.6),parent=e)
    for i in range(14): a=2*pi*i/14; lathe([(.1,0),(.07,.16),(0,.34 if i%2 else .24)],cer('#e8743c') if i%2 else m,(.66*math.cos(a),0,.66*math.sin(a)),(0,pi/2-a,0),smooth=4,parent=e)
    return e
def moon(p=None,**k):
    e=empty(parent=p,**k); P=[(.85*math.cos(a),.85*math.sin(a)) for a in np.linspace(.9,2*pi-.9,36)]+[(.33+.68*math.cos(a),.68*math.sin(a)) for a in np.linspace(2*pi-1.32,1.32,30)]
    plate(P,.34,cer('#f1e3b0','#d8b866'),bev=.13,parent=e); return e
def cake(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,0),(1.15,0),(1.3,.07),(1.28,.1),(1.1,.05),(0,.05)],cer('#8fc4ac'),smooth=0,parent=e)
    ic=cer('#f6dcd2'); ch=matte('#6b3d26')
    cyl((0,0,.05),(0,0,.6),.95,ch,parent=e); cyl((0,0,.6),(0,0,1.05),.6,ch,parent=e)
    for R,z in((.97,.52),(.62,.97)):
        lathe([(0,.12),(R-.08,.12),(R+.03,.06),(R+.03,-.06),(R-.04,-.06)],ic,(0,0,z),smooth=3,parent=e)
        n=int(R*22)
        for i in range(n): a=2*pi*i/n; ball((R*math.cos(a),R*math.sin(a),z-.08-.05*(i%3)),.075,ic,(1,1,1.5+.5*(i%3)),parent=e,seg=16)
    for i in range(12): a=2*pi*i/12; ball((.8*math.cos(a),.8*math.sin(a),.7),.085,cer('#c8324a'),(1,1,1),parent=e,seg=18)
    for i,(x,y,c) in enumerate(((-.3,-.2,'#2f7f86'),(.3,-.2,'#e9b44c'),(0,.2,'#e4572e'))): cyl((x,y,1.09),(x,y,1.5),.045,cer(c),parent=e,seg=20); lathe([(0,0),(.05,.05),(.04,.12),(0,.24)],glow('#ffb347',14),(x,y,1.53),smooth=4,parent=e,seg=20)
    return e
def gift(p=None,**k):
    e=empty(parent=p,**k); a=cer('#2f7f86'); r=mat('ribbon','#f3c969',rough=.3,coat=.5)
    box((0,0,.42),(1.2,1.2,.84),a,.04,parent=e); box((0,0,.94),(1.32,1.32,.24),a,.04,parent=e); 
    for q in((.24,1.24,.86,.43),(.24,1.36,.26,.95)): box((0,0,q[3]),q[:3],r,.02,parent=e); box((0,0,q[3]),(q[1],q[0],q[2]),r,.02,parent=e)
    for s in(-1,1): tube([(0,0,1.08),(s*.28,-.05,1.45),(s*.62,-.05,1.36),(s*.45,-.05,1.12),(0,0,1.08)],.075,r,e); tube([(0,-.05,1.1),(s*.25,-.35,1.12),(s*.4,-.6,1.1)],.05,r,e)
    ball((0,-.05,1.13),.12,r,parent=e); return e
def candle(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,0),(.55,0),(.62,.08),(.55,.1),(.3,.08),(.2,.12),(.2,.25)],brass(),smooth=3,parent=e); tube([(.52,0,.08),(.82,0,.12),(.82,0,.34),(.55,0,.3)],.045,brass(),e)
    lathe([(0,1.1),(.12,1.09),(.17,1.13),(.18,1.0),(.17,.5),(.17,.15)],mat('wax','#f4ead2',rough=.4,sss=.5),smooth=3,parent=e); cyl((0,0,1.08),(0,0,1.2),.015,black(),parent=e,seg=8); lathe([(0,0),(.1,.1),(.08,.24),(0,.5)],glow('#ffae42',16),(0,0,1.18),smooth=5,parent=e); return e
def balloons(p=None,**k):
    e=empty(parent=p,**k)
    for x,y,z,c in((-.5,0,1.5,'#e4572e'),(.5,.1,1.62,'#2f7f86'),(0,-.25,2.0,'#e9b44c')):
        lathe([(0,.62),(.3,.54),(.48,.2),(.4,-.2),(.14,-.52),(.04,-.6),(.09,-.68),(0,-.66)],cer(c),(x,y,z),parent=e); tube([(x,y,z-.66),(x*.7,y,z-1.0),(0,0,.3),(.06,0,0)],.012,matte('#8a6a4c'),e)
    return e
def daisy(p=None,c='#fbf4e4',**k):
    e=empty(parent=p,**k); lf=leaf(); tube([(0,.05,-1.2),(.06,.05,-.5),(0,.02,0)],.05,lf,e)
    for r,n,o in((.72,12,0),(.6,12,.26)):
        for i in range(n): a=2*pi*i/n+o; ball((r*.62*math.cos(a),-.02-.05*(o>0),r*.62*math.sin(a)),1,cer(c),(r*.42,.05,.13),(0,-a,0),e,seg=24)
    ball((0,-.1,0),1,mat('pollen','#eda827',rough=.8,bump=1,bscale=60),(.24,.14,.24),parent=e)
    for s in(-1,1): plate([(0,0),(s*.25,.22),(s*.6,.3),(s*.42,.05)],.05,lf,(0,.05,-.85+.12*s),bev=.02,smooth=6,parent=e)
    return e
def tulip(p=None,c='#c8324a',**k):
    e=empty(parent=p,**k); lf=leaf(); m=cer(c,'#f0a06a')
    for i in range(6): a=2*pi*i/6; r=.2 if i%2 else .24; ball((r*math.cos(a),r*math.sin(a),.25),1,m,(.24,.24,.52),(math.sin(a)*-.12,math.cos(a)*.12,0),e)
    tube([(0,0,-1.2),(.05,0,-.6),(0,0,-.15)],.055,lf,e)
    for s in(-1,1): plate([(0,-.35),(s*.2,.2),(s*.5,.85),(s*.3,.1)],.06,lf,(0,0,-.85),(0,0,s*.4),bev=.02,smooth=6,parent=e)
    return e
def leaflet(p=None,**k):
    e=empty(parent=p,**k); m=leaf('#c9762c','#8f3d1f'); plate([(0,-.75),(.42,-.35),(.52,.1),(.28,.6),(0,.95),(-.28,.6),(-.52,.1),(-.42,-.35)],.09,m,(0,0,.2),(0,.4,.1),1,.035,6,e)
    for s in((0,-1.15,0,1.0),): g=empty((0,-.06,.2),(0,.4,.1),1,e); tube([(0,0,-1.15),(.02,0,-.5),(0,0,.85)],.03,matte('#e6b27a'),g,taper=lambda t:1.2-t); [tube([(0,0,z),(q*.18,0,z+.17),(q*.36,0,z+.24)],.016,matte('#e6b27a'),g) for z in(-.45,-.12,.2) for q in(-1,1)]
    return e
def acorn(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,-.8),(.05,-.72),(.36,-.45),(.48,0),(.44,.25)],cer('#b77a3a','#8a4f22'),parent=e); lathe([(.4,.02),(.56,.06),(.56,.22),(.36,.46),(.08,.55),(0,.55)],mat('cap','#6b4a2e',rough=.8,bump=1.2,bscale=34),parent=e); tube([(0,0,.5),(.03,0,.7),(.12,0,.85)],.05,walnut(),e); return e
def pear(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,-.72),(.25,-.74),(.62,-.4),(.6,0),(.34,.36),(.24,.68),(.1,.8),(0,.76)],cer('#b9b83e','#e0a33a'),parent=e); tube([(0,0,.72),(.04,0,.95),(.14,0,1.1)],.04,walnut(),e); plate([(0,0),(.2,.18),(.55,.2),(.35,0)],.04,leaf(),(.06,0,.92),bev=.015,smooth=6,parent=e); return e
def plum(p=None,**k):
    e=empty(parent=p,**k)
    for x,y,z in((-.4,0,-.25),(.4,-.1,-.35),(.02,.2,-.4)): lathe([(0,-.4),(.3,-.32),(.42,0),(.3,.32),(.06,.36),(0,.3)],cer('#6b2f5c','#b04a62'),(x,y,z),(.15,x*.5,0),parent=e); tube([(x,y,z+.3),(x*.6,y,.5),(.08,.05,.95)],.03,walnut(),e)
    plate([(0,0),(.2,.25),(.7,.3),(.45,0)],.04,leaf(),(.08,0,.85),bev=.015,smooth=6,parent=e); return e
def heart(p=None,**k):
    e=empty(parent=p,**k); P=[(.055*16*math.sin(t)**3,.055*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))) for t in np.linspace(0,2*pi,97)[:-1]]; v=[];f=[];n=96;K=18
    for s_ in(-1,1):
        b=len(v); v.append((0,s_*.42,.1))
        for i in range(1,K+1): q=math.sin(pi/2*i/K); v+=[(x*q,s_*.42*math.cos(pi/2*i/K)**.8 if i<K else 0,z*q+.1) for x,z in P]
        for j in range(n): f.append((b,b+1+j,b+1+(j+1)%n)); f+=[(b+1+i*n+j,b+1+i*n+(j+1)%n,b+1+(i+1)*n+(j+1)%n,b+1+(i+1)*n+j) for i in range(K-1)]
    o=meshobj('heart',v,f,cer('#c8324a'),True,e); m=o.modifiers.new('w','WELD'); m.merge_threshold=.002; m=o.modifiers.new('s','SMOOTH'); m.iterations=6; return e
def key(p=None,**k):
    e=empty(parent=p,**k); b=brass(); g=empty((0,0,0),(0,.6,0),1,e)
    for x,z in((0,.95),(-.27,.62),(.27,.62)): tube([(x+.24*math.cos(a),0,z+.24*math.sin(a)) for a in np.linspace(0,2*pi,9)[:-1]],.07,b,g,True)
    cyl((0,0,.45),(0,0,-1.05),.075,b,parent=g); lathe([(.07,0),(.14,.04),(.07,.08)],b,(0,0,.32),smooth=3,parent=g); box((.2,0,-.92),(.3,.09,.12),b,.02,parent=g); box((.16,0,-.7),(.22,.09,.12),b,.02,parent=g); return e
def lantern(p=None,**k):
    e=empty(parent=p,**k); b=brass(); lathe([(0,0),(.5,0),(.52,.08),(.4,.14),(0,.14)],b,smooth=0,parent=e); lathe([(.36,.14),(.44,.45),(.36,.85)],glass('#fff4dd',.03),smooth=6,parent=e); lathe([(.4,.85),(.42,.9),(.2,1.08),(.12,1.12),(.12,1.18),(0,1.2)],b,smooth=2,parent=e)
    for i in range(4): a=2*pi*i/4+.4; cyl((.46*math.cos(a),.46*math.sin(a),.1),(.4*math.cos(a),.4*math.sin(a),.9),.022,b,parent=e,seg=10)
    lathe([(0,0),(.12,.12),(.1,.28),(0,.5)],glow('#ffb347',18),(0,0,.28),smooth=5,parent=e); tube([(-.34,0,.95),(-.36,0,1.4),(0,0,1.66),(.36,0,1.4),(.34,0,.95)],.028,b,e); return e
def teacup(p=None,**k):
    e=empty(parent=p,**k); c=cer('#e9e2cf','#7fb0a8'); lathe([(0,.02),(.4,.0),(.85,.12),(.88,.15),(.4,.07),(0,.06)],c,parent=e); lathe([(0,.1),(.28,.1),(.3,.16),(.5,.4),(.62,.8),(.6,.82),(.47,.42),(.26,.2),(0,.18)],c,parent=e); cyl((0,0,.6),(0,0,.68),.54,mat('tea','#7a3512',rough=.03,coat=1),parent=e,bev=.01); tube([(.56,0,.72),(.92,0,.74),(.9,0,.42),(.47,0,.36)],.055,c,e)
    for x in(-.18,.12): tube([(x,0,.8),(x+.12,0,1.05),(x-.06,0,1.3),(x+.08,0,1.6)],.04,mat('steam','#ffffff',rough=1,alpha=.35),e,taper=lambda t:math.sin(pi*(.1+.85*t)))
    return e
def umbrella(p=None,**k):
    e=empty(parent=p,**k); g=empty((0,0,0),(0,.25,0),1,e); N=8
    for q in range(N):
        v=[];f=[]
        for i in range(13):
            t=i/12*1.35
            for j in range(9): a=2*pi*(q+j/8)/N; r=math.sin(t)*1.0; v.append((r*math.cos(a),r*math.sin(a),math.cos(t)*.85-.10*math.sin(pi*j/8)*0+.05*t*math.sin(pi*j/8)))
        for i in range(12):
            for j in range(8): a=i*9+j; f.append((a,a+9,a+10,a+1))
        o=meshobj('u',v,f,cer('#c8432e' if q%2 else '#f3e3c4'),True,g); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.03
    cyl((0,0,.8),(0,0,-.95),.035,walnut(),parent=g); tube([(0,0,-.9),(0,0,-1.12),(.14,0,-1.24),(.27,0,-1.1)],.055,walnut(),g); ball((0,0,.92),.06,brass(),parent=g,seg=18); return e
def bell(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,1.0),(.2,.98),(.36,.8),(.42,.4),(.56,.08),(.72,-.02),(.7,-.07),(.5,0),(.36,.3)],brass(),parent=e); ball((0,0,-.1),.15,copper(),parent=e); tube([(-.13,0,.96),(-.14,0,1.22),(.14,0,1.22),(.13,0,.96)],.045,brass(),e); return e
def feather(p=None,**k):
    e=empty(parent=p,**k); g=empty((0,0,0),(0,.5,0),1,e); m=mat('fth','#3b7f94',rough=.55,kind='grad',color2='#e9d6a4',vscale=.3,var=.85,bump=.6,bscale=30); plate([(0,-.7),(.28,-.35),(.36,.2),(.2,.8),(0,1.15),(-.2,.75),(-.3,.2),(-.24,-.3)],.05,m,bev=.02,smooth=6,parent=g); tube([(0,-.04,-1.15),(.02,-.04,-.3),(0,-.04,1.0)],.035,mat('quillm','#f4ead6',rough=.4),g,taper=lambda t:1.2-t); return e
def rowan(p=None,**k): return tulip(p,'#e4572e',**k)
CREATURES=dict(tansy=tansy,bodge=bodge,quill=quill,whale=whale,koi=koi,octopus=octopus,crab=crab,turtle=turtle,owl=owl,bee=bee,butterfly=butterfly,frog=frog,duck=duck,mouse=mouse,fox=fox)
OBJECTS=dict(tree=tree,pine=pine,cottage=cottage,boat=boat,lighthouse=lighthouse,airballoon=airballoon,kite=kite,cloud=cloud,sunny=sunny,moon=moon,cake=cake,gift=gift,candle=candle,balloons=balloons,daisy=daisy,tulip=tulip,leaflet=leaflet,acorn=acorn,pear=pear,plum=plum,heart=heart,key=key,lantern=lantern,teacup=teacup,umbrella=umbrella,bell=bell,feather=feather)
def bounds():
    dg=bpy.context.evaluated_depsgraph_get(); dg.update(); P=[]
    for o in bpy.context.scene.objects:
        if o.type in('MESH','CURVE','FONT'):
            ev=o.evaluated_get(dg); P+=[ev.matrix_world@Vector(c) for c in ev.bound_box]
    return P
def fitcam(d=(0,-1,.24),lens=85,pad=1.1,aspect=1):
    P=bounds(); d=Vector(d).normalized(); r=(-d).to_track_quat('-Z','Y'); R=r@Vector((1,0,0)); U=r@Vector((0,1,0))
    xs=[p.dot(R) for p in P]; ys=[p.dot(U) for p in P]; zs=[p.dot(d) for p in P]; c=R*(min(xs)+max(xs))/2+U*(min(ys)+max(ys))/2+d*(min(zs)+max(zs))/2
    ext=max((max(xs)-min(xs))/aspect,max(ys)-min(ys))*pad; t=36/lens/2; dist=ext*max(aspect,1)/2/t+(max(zs)-min(zs))/2
    return cam(c+d*dist,c,lens),c,ext
def studio(c,e,k=1):
    area(c+Vector((-1.3,-1.7,2.0))*e,c,e*1.0,125*e*e*k,'#ffe9cc'); area(c+Vector((1.9,-.9,.6))*e,c,e*1.4,38*e*e*k,'#bcd8ff'); area(c+Vector((.3,1.9,1.5))*e,c,e*1.2,80*e*e*k,'#fff2dc'); world('#8a94a0',.5)
