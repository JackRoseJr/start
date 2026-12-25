from lib import *
def eye(loc,r,p,look=(0,-1,.1)):
    ball(loc,r,black(),parent=p); d=Vector(look).normalized(); ball(Vector(loc)+d*r*.75+Vector((-.28*r,0,.38*r)),r*.24,glow('#ffffff',1.2),parent=p,seg=16)
def tansy(p=None,hide=False,**k):
    """teapot snail. faces -Y / slightly -X"""
    e=empty(parent=p,**k); cream=clay('#efd9b8')
    if not hide:
        parts=[ball((x,0,.17),1,sc=(.34,.36,.19)) for x in(-.75,-.4,0,.4,.8)]+[ball((1.25,0,.11),1,sc=(.45,.2,.11))]
        parts+=[ball((-1.0-.1*i,0,.3+.22*i),.30-.01*i) for i in range(4)]+[ball((-1.38,0,1.12),.42)]
        b=fuse(parts,cream,.035,14); b.parent=e
        for s in(-1,1):
            tube([(-1.42,s*.2,1.42),(-1.5,s*.27,1.75),(-1.56,s*.3,2.0)],.065,cream,e); eye((-1.58,s*.31,2.1),.15,e,(-.75,-.65,.1))
            ball((-1.68,s*.27,1.06),.1,clay('#e98d7c'),sc=(.35,1,.8),parent=e)
        tube([(-1.74,-.17,1.1),(-1.80,0,1.03),(-1.74,.17,1.1)],.022,matte('#7a3b2c'),e)
        tube([(-1.60,-.36,1.02),(-1.66,-.31,.98),(-1.73,-.2,1.03)],.022,matte('#7a3b2c'),e)
    z=0 if not hide else -.18
    c=cer('#8fc4ac','#d8e6cf')
    g=empty((.22,0,1.12+z),(0,.12,0),1,e)
    lathe([(0,-.86),(.5,-.8),(.88,-.42),(.98,.05),(.82,.5),(.5,.76),(.44,.8),(.4,.76)],c,parent=g)
    lathe([(.47,.79),(.44,.86),(.3,.95),(.12,1.0),(0,1.0)],c,parent=g); lathe([(.05,.98),(.06,1.05),(.14,1.12),(.13,1.22),(0,1.26)],brass(),parent=g)
    tube([(.75,0,-.1),(1.15,0,.05),(1.3,0,.42),(1.55,0,.72)],.2,c,g,taper=lambda t:1-.55*t)
    tube([(-.72,0,.55),(-.95,0,.98),(-.5,0,1.28),(-.12,0,1.1)] if hide else [(-.45,0,.72),(-.62,0,1.15),(-.1,0,1.62),(.45,0,1.2),(.42,0,.72)],.075,brass(),g)
    for s in(-1,1):
        P=[]; 
        for i in range(40):
            t=i/39; a=t*2.4*2*pi; r=.62*(1-t)+.03; x=r*math.cos(a); zz=r*math.sin(a); R=.97; y=math.sqrt(max(R*R-x*x-zz*zz*1.15,.02)); P.append((x,s*y,zz-.02))
        tube(P,.045,cer('#2f6d6a'),g,n=3)
    return e
def bodge(p=None,**k):
    """walnut and brass wind-up beetle, faces -X-ish"""
    e=empty(parent=p,**k); w=walnut(); br=brass()
    for s in(-1,1):
        v=[];f=[];n=28
        for i in range(n+1):
            for j in range(n+1):
                a=pi*i/n; b=pi/2*j/n; v.append((-math.cos(a)*1.0,s*math.sin(a)*math.cos(b)*.82+s*.018,math.sin(a)*math.sin(b)*.86))
        for i in range(n):
            for j in range(n): q=i*(n+1)+j; f.append((q,q+1,q+n+2,q+n+1))
        o=meshobj('sh',v,f,w,True,e); o.location=(.2,0,.36); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.05
        for i in range(3):
            x=-.35+i*.42; ball((x+.2,s*.45*math.sqrt(1-x*x*.8),.36+.70*math.sqrt(max(0,1-x*x*.9))),.05,br,parent=e,seg=20)
        for i in range(3):
            x=-.5+.6*i; tube([(x,s*.6,.42),(x-.05,s*1.0,.5),(x-.1+.1*i,s*1.15,.2),(x-.16+.14*i,s*1.28,.03)],.05,br,e,taper=lambda t:1-.4*t)
    lathe([(0,.0),(.8,.0),(.86,.05),(.86,.12),(.78,.14)],br,(.2,0,.26),(0,0,0),(1.2,1,1),parent=e)
    ball((-1.0,0,.52),.44,mat('ebon','#24150e',rough=.35,coat=.6,kind='wood',color2='#4a2a1a'),(.9,1,.92),parent=e)
    for s in(-1,1):
        lathe([(.12,0),(.2,0),(.21,.08),(.17,.12),(.15,.06)],br,(-1.28,s*.19,.62),(0,-pi/2+.1,s*-.25),parent=e); ball((-1.31,s*.195,.63),.155,mat('gog','#ffd98a',rough=.05,coat=1,emit=.5),parent=e); ball((-1.44,s*.2,.64),.07,black(),parent=e,seg=20)
        tube([(-1.1,s*.16,.9),(-1.3,s*.26,1.25),(-1.55,s*.4,1.36)],.03,br,e); ball((-1.57,s*.41,1.37),.07,copper(),parent=e,seg=24)
    tube([(-1.38,-.16,.38),(-1.43,0,.33),(-1.38,.16,.38)],.022,br,e)
    cyl((.35,0,1.15),(.35,0,1.5),.05,br,parent=e)
    for s in(-1,1): lathe([(.1,-.035),(.21,-.035),(.21,.035),(.1,.035),(.1,-.035)],br,(.35+s*.2,0,1.62),(pi/2,0,0),(1,1.15,1),smooth=0,parent=e,seg=40)
    return e
def quill(p=None,seed=3,**k):
    """felt hedgehog whose spines are paint bristles, faces -X"""
    rnd=random.Random(seed); e=empty(parent=p,**k); f=felt('#e8c9a0')
    b=fuse([ball((.1,0,.82),1,sc=(.95,.78,.8)),ball((-.7,0,.78),1,sc=(.5,.46,.44)),ball((-1.08,0,.72),1,sc=(.3,.22,.2)),ball((-1.28,0,.74),.13)],f,.04,10); b.parent=e
    ball((-1.42,0,.78),.115,black(),parent=e)
    for s in(-1,1):
        eye((-.98,s*.33,.98),.095,e,(-.7,-.7,.1)); ball((-.62,s*.42,1.17),.17,felt('#d9a57c'),(.4,.9,1),parent=e)
        ball((-.95,s*.4,.7),.1,felt('#ee9480'),(.8,.35,.7),parent=e,seg=24)
        ball((-.45,s*.35,.1),.2,felt('#d9a57c'),(1.25,.8,.55),parent=e); ball((.55,s*.38,.1),.22,felt('#d9a57c'),(1.25,.8,.55),parent=e)
    tube([(-1.32,-.1,.6),(-1.22,-.2,.63),(-1.1,-.24,.7)],.018,matte('#5a2c20'),e)
    m=mat('spine','#f2e2c4',rough=.45,kind='grad',color2='#e4572e',vscale=.42,var=.66)
    m2=mat('spine2','#f2e2c4',rough=.45,kind='grad',color2='#2a7f86',vscale=.42,var=.66)
    m3=mat('spine3','#f2e2c4',rough=.45,kind='grad',color2='#f0b429',vscale=.42,var=.66)
    prof=[(0,0),(.03,.02),(.034,.3),(.05,.36),(.045,.46),(.0,.66)]; base=[]
    for mm in(m,m2,m3): o=lathe(prof,mm,seg=10,smooth=3,parent=e); base.append(o)
    n=620
    for i in range(n):
        z=1-2*(i+.5)/n; a=i*2.399963; d=Vector((math.sqrt(1-z*z)*math.cos(a),math.sqrt(1-z*z)*math.sin(a),z))
        if d.z<-.12 or d.x<-.52-.25*d.z+.18*abs(d.y): continue
        o=D.objects.new('q',base[rnd.choice((0,0,0,1,2))].data); link(o,e); o.location=(.1+d.x*.86,d.y*.70,.82+d.z*.72); q=(d+Vector((.75,rnd.uniform(-.12,.12),.05+rnd.uniform(-.12,.12)))).normalized()
        o.rotation_euler=q.to_track_quat('Z','Y').to_euler(); s=rnd.uniform(.75,1.02); o.scale=(1,1,s)
    for o in base: D.objects.remove(o)
    return e
