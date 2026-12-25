from things import *
def brushy(p=None,w=.16,col='#e4572e',handle='#c8432e',flat=1,**k):
    e=empty(parent=p,**k); g=empty((0,0,0),(0,.62,0),1,e); hm=cer(handle)
    lathe([(0,1.6),(.05,1.58),(.09,1.2),(.13,.6),(.1,.2),(.09,.05)],hm,parent=g,sc=(1+w*1.5,1+w*.5,1)); lathe([(.1,.12),(w,-.05),(w,-.42),(w*.98,-.44)],steel(),parent=g,smooth=3,sc=(1.15,.8,1))
    for z in(-.1,-.34): lathe([(w*1.01,-.02),(w*1.07,0),(w*1.01,.02)],steel(),(0,0,z),smooth=3,parent=g,sc=(1.15,.8,1))
    rnd=random.Random(2); mm=mat('br','#3a2418',rough=.5); n=170
    base=[lathe([(.016,0),(.016,.5),(.002,.78)],mm,seg=6,smooth=3,parent=g),lathe([(.017,.44),(.02,.62),(.003,.8)],mat('wetp',col,rough=.12,coat=1),seg=6,smooth=3,parent=g)]
    for i in range(n):
        a=rnd.uniform(0,2*pi); r=math.sqrt(rnd.random()); x,y=r*math.cos(a)*w*1.05,r*math.sin(a)*w*.72
        for b in base: o=D.objects.new('b',b.data); link(o,g); o.location=(x,y,-.42); o.rotation_euler=(pi+y*.8,x*(-.5 if flat else 1.2),0); o.scale=(1,1,1.02-.22*r*r)
    ball((0,0,-1.03),1,mat('wetp',col,rough=.12,coat=1),(w*.9,w*.55,.2),parent=g)
    for b in base: D.objects.remove(b)
    return e
def t_small(p=None,**k): return brushy(p,.08,'#e4572e','#2f7f86',0,**k)
def t_med(p=None,**k): return brushy(p,.16,'#e4572e','#c8432e',1,**k)
def t_big(p=None,**k): return brushy(p,.27,'#e4572e','#e9b44c',1,**k)
def t_spray(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,-.9),(.5,-.9),(.56,-.8),(.56,-.1),(.4,.12),(.2,.2),(.2,.3)],glass('#bfe6e0',.04),parent=e); lathe([(0,-.8),(.48,-.8),(.49,-.45),(0,-.45)],mat('ink','#e4572e',rough=.1,coat=1),smooth=0,parent=e); lathe([(.0,.26),(.25,.26),(.25,.4),(.13,.46),(.1,.62),(0,.64)],brass(),smooth=0,parent=e)
    cyl((-.05,0,.55),(-.62,0,.6),.05,brass(),.03,e); tube([(.1,0,.52),(.5,0,.6),(.78,0,.35)],.05,cer('#c8432e'),e); ball((.86,0,.12),1,cer('#c8432e'),(.24,.24,.3),parent=e)
    r=random.Random(1)
    for i in range(26): d=r.uniform(.1,.6); ball((-.66-d,r.uniform(-.2,.2)*d*2,.62+r.uniform(-.45,.45)*d),r.uniform(.012,.035),mat('ink','#e4572e',rough=.1,coat=1),parent=e,seg=10)
    return e
def t_pen(p=None,**k):
    e=empty(parent=p,**k); g=empty((0,0,0),(0,.62,0),1,e); lathe([(0,1.4),(.1,1.38),(.15,1.1),(.17,.3),(.15,-.1),(.11,-.45)],cer('#1f4a48'),parent=g); lathe([(.175,.2),(.185,.25),(.175,.3)],brass(),smooth=3,parent=g); plate([(-.1,0),(.1,0),(.1,-.18),(0,-.62),(-.1,-.18)],.04,brass(),(0,-.02,-.42),bev=.012,parent=g); ball((0,-.06,-.62),.03,black(),parent=g,seg=12); return e
def t_knife(p=None,**k):
    e=empty(parent=p,**k); g=empty((0,0,0),(0,.7,0),1,e); lathe([(0,1.3),(.12,1.26),(.15,.9),(.12,.4),(.08,.3)],oak(),parent=g); tube([(0,0,.32),(0,-.12,.18),(0,-.12,.0)],.04,steel(),g); plate([(-.06,0),(.06,0),(.2,-.35),(.16,-.8),(0,-1.05),(-.16,-.8),(-.2,-.35)],.035,steel(),(0,-.12,.05),bev=.012,smooth=6,parent=g); ball((0,-.17,-.72),1,mat('wetp','#2f7f86',rough=.12,coat=1),(.15,.06,.28),parent=g); return e
def t_fill(p=None,**k):
    e=empty(parent=p,**k); g=empty((.15,0,.25),(0,-.75,0),1,e); c=cer('#e9e2cf','#8fc4ac'); lathe([(0,-.6),(.38,-.6),(.5,-.2),(.42,.25),(.45,.5),(.42,.5),(.38,.25),(.44,-.2),(.3,-.5),(0,-.5)],c,parent=g); tube([(.42,0,.3),(.85,0,.3),(.8,0,-.2),(.46,0,-.25)],.06,c,g); pm=mat('wetp','#e4572e',rough=.12,coat=1); cyl((0,0,.3),(0,0,.42),.4,pm,parent=g,bev=.02)
    tube([(-.2,0,.7),(-.5,0,.55),(-.62,0,.1),(-.62,0,-.75)],.12,pm,e); lathe([(0,.1),(.4,.08),(.6,.0),(.5,-.05),(0,-.05)],pm,(-.6,0,-.8),(0,0,0),(1.1,.8,1),wob=.12,parent=e); return e
def t_shapes(p=None,**k):
    e=empty(parent=p,**k); box((-.35,0,-.25),(.8,.8,.8),cer('#2f7f86'),.05,(0,0,.5),e); ball((.52,-.15,-.23),.42,cer('#e4572e'),parent=e); lathe([(0,0),(.42,0),(.42,.04),(0,.85)],cer('#e9b44c'),(-.05,0,.17),smooth=0,seg=48,parent=e); return e
def t_stamp(p=None,**k):
    e=empty(parent=p,**k); lathe([(0,1.0),(.2,.96),(.27,.75),(.16,.45),(.14,.2),(.4,.05),(.45,-.02),(.45,-.1),(0,-.1)],walnut(),parent=e); lathe([(.46,-.1),(.46,-.24)],brass(),smooth=0,parent=e); lathe([(0,-.22),(.44,-.22),(.44,-.36),(0,-.36)],matte('#c8432e'),smooth=0,parent=e); 
    h=heart(loc=(0,-.25,-.42),rot=(-pi/2,0,0),sc=.55,p=e); h.scale=(.55,.12,.55); return e
def t_text(p=None,**k):
    e=empty(parent=p,**k); box((0,0,0),(1.2,.8,1.2),oak(),.05,(0,0,.35),e); g=empty((0,0,0),(0,0,.35),1,e); text('g',cer('#e4572e'),1.25,.2,.03,(0,-.45,.04),font=FONT,parent=g); return e
def t_cut(p=None,**k):
    e=empty(parent=p,**k)
    for s in(-1,1):
        g=empty((0,s*.03,0),(0,s*.32,0),1,e); plate([(-.07,-.1),(.08,-.1),(.1,.3),(.0,1.15),(-.06,.4)],.05,steel(),bev=.012,parent=g); tube([(0,0,-.05),(s*-.05,0,-.35)],.06,cer('#c8432e'),g); tube([(s*-.12+.24*math.cos(a),0,-.62+.3*math.sin(a)) for a in np.linspace(0,2*pi,9)[:-1]],.07,cer('#c8432e'),g,True)
    ball((0,-.08,0),.07,brass(),(1,.5,1),parent=e,seg=20); return e
def t_erase(p=None,**k):
    e=empty(parent=p,**k); o=box((0,0,0),(1.5,.8,.62),mat('sponge','#efb94e',rough=1,bump=2.5,bscale=11,sss=.2),.14,(0,.15,.3),e); box((0,0,-.36),(1.5,.8,.16),matte('#2f7f86'),.05,(0,.15,.3),e).location=(-.05,0,-.36)
    for x,y,z,r in((-.85,-.35,-.35,.15),(-.62,-.52,-.42,.2),(-1.0,-.2,-.12,.1),(.55,-.5,-.38,.12)): ball((x,y,z),r,glass('#e8f6ff',.02),parent=e,seg=24)
    return e
def t_wipe(p=None,**k):
    e=empty(parent=p,**k); g=empty((0,0,.1),(0,.4,0),1,e); cyl((0,0,-.35),(0,0,.95),.1,cer('#c8432e'),.13,g); box((0,0,-.45),(1.5,.16,.2),brass(),.04,parent=g); box((0,0,-.62),(1.56,.06,.24),matte('#22282a'),.015,parent=g); return e
def t_undo(p=None,**k):
    e=empty(parent=p,**k); m=cer('#e9e2cf'); P=[(.7*math.cos(a),0,.62*math.sin(a)) for a in np.linspace(-1.9,2.7,12)]; tube(P,.13,m,e); plate([(-.12,.42),(.02,-.42),(-.72,-.1)],.22,m,(-.62,0,.18),(0,-.35,0),bev=.05,parent=e); return e
def t_reel(p=None,**k):
    e=empty(parent=p,**k); hs=[[(q*.52*math.cos(a)+.2*math.cos(t),.52*math.sin(a)+.2*math.sin(t)) for t in np.linspace(2*pi,0,25)[:-1] for q in(1,)] for a in np.linspace(0,2*pi,6)[:-1]]
    for y in(-.2,.2): plate(circ(.95,60),.06,steel(),(0,y,0),bev=.012,parent=e,holes=hs+[circ(.1,20)[::-1]])
    lathe([(.75,-.16),(.75,.16)],mat('film','#3a1d14',rough=.15,coat=1),rot=(pi/2,0,0),smooth=0,parent=e); tube([(.0,0,-.76),(.7,0,-.8),(1.25,0,-.98),(1.6,0,-.9)],.05,mat('film','#3a1d14',rough=.15,coat=1),e).scale=(1,2.6,1); return e
def t_music(p=None,**k):
    e=empty(parent=p,**k); box((0,0,-.32),(1.7,1.0,.42),walnut(),.05,(0,0,.3),e); g=empty((0,0,0),(0,0,.3),1,e); cyl((-.62,.1,.12),(.5,.1,.12),.24,brass(),parent=g); r=random.Random(5)
    for i in range(70): a=r.uniform(-.6,3.6); ball((-.58+r.random()*1.04,.1+.245*math.cos(a),.12+.245*math.sin(a)),.022,brass(),parent=g,seg=8)
    for i in range(14): box((-.58+i*.08,-.28,.0),(.055,.42-.012*i,.025),steel(),.004,parent=g)
    cyl((.5,.1,.12),(.95,.1,.12),.035,brass(),parent=g); tube([(.93,.1,.12),(.95,.1,.42),(1.1,.1,.44)],.04,brass(),g); ball((1.18,.1,.44),.09,cer('#c8432e'),parent=g); return e
def t_tile(p=None,**k):
    e=empty(parent=p,**k); C={'.':'#e9e2cf','r':'#e4572e','g':'#2f7f86','y':'#e9b44c'}; M=['.gg..gg.','grrggrrg','grrrrrrg','grryyrrg','.grrrrg.','..grrg..','...gg...','........']
    box((0,.08,0),(1.9,.12,1.9),walnut(),.03,parent=e)
    for j,row in enumerate(M):
        for i,c in enumerate(row): box(((i-3.5)*.215,-.02,(3.5-j)*.215),(.2,.12,.2),cer(C[c]),.02,parent=e)
    return e
def t_book(p=None,**k):
    e=empty(parent=p,**k); g=empty((0,0,0),(.55,0,0),1,e); pm=mat('paper','#f6eedd',rough=.8)
    for s in(-1,1):
        box((s*.62,0,-.06),(1.26,.06,1.6),cer('#c8432e'),.02,(0,0,s*-.12),g); pl=plate([(0,-.74),(s*1.15,-.74),(s*1.15,.74),(0,.74)],.12,pm,(s*.02,-.06,-.06),(0,0,s*-.12),bev=.02,parent=g)
        q=empty((s*.6,-.2 if s<0 else -.2,-.04),(0,0,s*-.12),1,g); L=black()
        if s<0: tube([(-.3,0,-.3),(-.36,0,.1),(-.1,0,.38),(.2,0,.3),(.33,0,-.02),(.16,0,-.32)],.022,L,q,True); tube([(-.02,0,.02),(.1,0,.12),(.14,0,-.06),(-.04,0,-.14),(-.14,0,.06),(.0,0,.24)],.018,L,q)
        else: ball((0,.03,.05),1,mat('wetp','#e4572e',rough=.12,coat=1),(.36,.04,.36),parent=q); ball((.05,.0,-.02),1,mat('wetp','#e9b44c',rough=.12,coat=1),(.16,.05,.16),parent=q)
    return e
def kiln(p=None,open=0,hot=1,**k):
    e=empty(parent=p,**k); b1=mat('brick','#a5573c',rough=.85,bump=.6,bscale=18,color2='#c4754f',vscale=4); mt=matte('#3b3f42'); r=random.Random(8)
    for q in range(10):
        z=.12+q*.21; R=1.0 if z<1.45 else math.sqrt(max(.02,1-((z-1.45)/.85)**2)); n=max(6,int(20*R))
        for i in range(n):
            a=2*pi*(i+.5*(q%2))/n; 
            if abs(((a+pi/2+pi)%(2*pi))-pi)<.5/R and z<1.25: continue
            box((R*math.cos(a),R*math.sin(a),z),(.2,2*pi*R/n-.02,.185),mat('brick%d'%r.randint(0,2),['#a5573c','#b8684a','#93492f'][r.randint(0,2)],rough=.85,bump=.6,bscale=18),.02,(0,-.5 if z>1.6 else 0,a),e)
    ball((0,0,1.3),1,matte('#4a2a20'),(.92,.92,.85),parent=e); cyl((0,0,2.1),(0,0,2.9),.17,mt,parent=e); lathe([(.17,0),(.3,.02),(.02,.2)],mt,(0,0,2.92),smooth=0,parent=e)
    ball((0,-.86,.66),1,glow('#ff7a1e',9 if hot else .15) if hot else matte('#1d1210'),(.42,.12,.5),parent=e)
    P=[(-.5,0),(.5,0),(.5,.72),(.35,1.0),(0,1.12),(-.35,1.0),(-.5,.72)]
    g=empty((-.5,-1.06,.1),(0,0,-1.9 if open else 0),1,e); plate([(x+.5,z) for x,z in P],.09,mt,bev=.02,parent=g,holes=[[(q*.09+.5,.55+w*.16) for q,w in((-1,-1),(-1,1),(1,1),(1,-1))]]); box((.5,.01,.55),(.17,.02,.3),glow('#ff9a3a',7) if hot else matte('#201512'),0,parent=g)
    for z in(.25,.85): box((.42,-.06,z),(.8,.04,.07),brass(),.012,parent=g); 
    ball((.88,-.1,.55),.06,brass(),parent=g,seg=20)
    lathe([(0,0),(1.25,0),(1.25,.1),(0,.1)],mat('stone','#8b8274',rough=.9,bump=.6,bscale=12),(0,0,-.08),smooth=0,parent=e); return e
def t_kiln(p=None,**k): return kiln(p,**k)
def t_gear(p=None,**k):
    e=empty(parent=p,**k); P=[]
    for i in range(10):
        for d,r in((-.17,.72),(-.11,.98),(.11,.98),(.17,.72)): a=2*pi*i/10+d; P.append((r*math.cos(a),r*math.sin(a)))
    plate(P,.3,brass(),bev=.04,parent=e,holes=[circ(.3,40)[::-1]]); ball((0,-.05,0),.22,cer('#c8432e'),parent=e); return e
# ---- arcade
def glowbug(p=None,c='#ffb52e',shape=0,flap=0,**k):
    """ceramic bug carrying a lit glass lamp"""
    e=empty(parent=p,**k); b=cer('#e9e2cf'); br=brass(); g=glow(c,1.15)
    ball((0,0,.62),.36,b,parent=e); eyes(e,.15,-.3,.68,.085); tube([(-.08,-.345,.54),(0,-.36,.5),(.08,-.345,.54)],.016,matte('#7a3b2c'),e)
    lathe([(0,.32),(.24,.32),(.27,.22),(.2,.16),(0,.16)],br,smooth=0,parent=e)
    if shape==0: ball((0,0,-.18),.38,g,parent=e)
    if shape==1: o=box((0,0,-.16),(.56,.56,.56),g,.05,(0,0,.6),e)
    if shape==2: lathe([(0,.2),(.40,-.12),(0,-.68)],g,smooth=0,seg=6,rot=(0,0,.3),parent=e)
    if shape==3: tube([(.3*math.cos(a),0,-.22+.3*math.sin(a)) for a in np.linspace(0,2*pi,13)[:-1]],.12,g,e,True)
    for s in(-1,1):
        tube([(s*.12,0,.93),(s*.2,-.02,1.15),(s*.36,-.03,1.22)],.022,br,e); ball((s*.38,-.03,1.22),.05,g,parent=e,seg=14)
        ball((s*.62,.12,.72+(.18 if flap else -.05)),1,glass('#dff3ff',.12),(.46,.05,.2),(0,s*(-.55 if flap else .25),0),e); ball((s*.5,.12,.45+(.1 if flap else -.05)),1,glass('#dff3ff',.12),(.32,.05,.15),(0,s*(-.2 if flap else .6),0),e)
    return e
def sootwing(e,s,m,up,sc=1):
    W=[(0,.15),(.5,.75),(1.15,.95),(1.3,.6),(1.12,.42),(1.2,.12),(.95,.05),(.9,-.28),(.62,-.2),(.45,-.5),(.12,-.25)]
    plate([(s*x*sc,z*sc) for x,z in W],.07,m,(s*.1,.08,0),(0,s*(-.35 if up else .45),s*.25),1,.025,parent=e)
def soot(p=None,up=1,**k):
    e=empty(parent=p,**k); m=mat('sootm','#2b2a2e',rough=1,sheen=.6,bump=1,bscale=36); d=mat('sootw','#3d3a40',rough=.95,bump=.9,bscale=22,color2='#1e1d21',vscale=3)
    ball((0,0,-.12),1,m,(.24,.22,.5),parent=e); ball((0,-.05,.42),.28,m,parent=e)
    for s in(-1,1): sootwing(e,s,d,up); ball((s*.12,-.28,.46),.075,glow('#ff5a1f',7),parent=e,seg=18); tube([(s*.08,-.05,.64),(s*.2,-.1,.9),(s*.42,-.1,1.0)],.022,m,e); [ball((s*(.18+.1*i),-.1,.88+.05*i-.02*i*i),.035,m,parent=e,seg=10) for i in range(3)]
    for z in(-.3,-.12,.06): lathe([(.235,-.02),(.25,0),(.235,.02)],glow('#c8401a',1.2),(0,0,z),smooth=3,sc=(1,1,1),parent=e)
    return e
def snuffer(p=None,up=1,**k):
    """boss 1: great moth wearing a brass candle snuffer"""
    e=soot(p,up,**k); lathe([(.46,.52),(.44,.56),(.2,1.0),(.05,1.32),(0,1.34)],brass(),parent=e); lathe([(.46,.5),(.5,.53),(.46,.56)],copper(),smooth=3,parent=e); tube([(.0,0,1.3),(.1,0,1.6),(.4,0,1.72),(.55,0,1.5),(.38,0,1.4)],.045,brass(),e)
    for s in(-1,1): sootwing(e,s,mat('sootw2','#5a4b55',rough=.95,bump=.9,bscale=22,color2='#2c2630',vscale=3),not up,.8); ball((s*.95,-.02,.62 if up else .05),1,glow('#ff8a3a',3),(.15,.03,.15),parent=e,seg=20)
    return e
def damp(p=None,up=1,**k):
    """boss 2: wet-clay toad that spits drips"""
    e=empty(parent=p,**k); c=mat('wetclay','#7d8a86',rough=.12,coat=1,bump=.5,bscale=7,color2='#59655f',vscale=2.5)
    b=fuse([ball((0,0,.5),1,sc=(1.05,.8,.62)),ball((0,-.35,.85),1,sc=(.88,.6,.45)),ball((-.5,-.3,1.25),.28),ball((.5,-.3,1.25),.28),ball((-1.0,-.1,.25),1,sc=(.4,.5,.34)),ball((1.0,-.1,.25),1,sc=(.4,.5,.34))],c,.05,6); b.parent=e
    for s in(-1,1): ball((s*.5,-.46,1.3),.2,mat('toade','#e9b44c',rough=.05,coat=1,emit=1.2),parent=e); ball((s*.5,-.64,1.3),1,black(),(.13,.05,.045),parent=e,seg=20); ball((s*.62,-.8,.1),1,c,(.3,.28,.12),parent=e)
    if up: ball((0,-.86,.78),1,matte('#4a1f26'),(.5,.14,.22),parent=e)
    else: tube([(-.72,-.72,.92),(-.35,-.93,.8),(0,-.98,.76),(.35,-.93,.8),(.72,-.72,.92)],.03,matte('#2e3835'),e)
    r=random.Random(6)
    for i in range(16): a=r.uniform(-1.4,1.4); z=r.uniform(.5,1.15); ball((math.sin(a)*.86,-.35-math.cos(a)*.5+.05,z),r.uniform(.04,.09),c,parent=e,seg=14)
    for i in range(7): x=-.9+i*.3; lathe([(0,.22),(.05,.05),(.07,-.04),(0,-.12)],glass('#cfe6e2'),(x,-.75+.3*x*x,.35-.1*(i%2)),smooth=5,seg=16,parent=e)
    return e
def clinker(p=None,up=1,**k):
    """boss 3: coal beetle with an ember heart"""
    e=empty(parent=p,**k); r=random.Random(12); m=mat('coal','#1a191b',rough=.42,bump=1,bscale=5,coat=.3); hot=glow('#ff5a14',9)
    ball((0,.05,.75),1,hot,(.86,.6,.66),parent=e)
    for i in range(130):
        z=1-2*(i+.5)/130; a=i*2.399963; d=Vector((math.sqrt(1-z*z)*math.cos(a),math.sqrt(1-z*z)*math.sin(a),z))
        if d.y<-.9 and d.z<.2: continue
        s=r.uniform(.2,.27); g=1.0+(.10 if up else 0); o=box((d.x*.92*g,.05+d.y*.64*g,.75+d.z*.7*g),(s*1.15,s,s*.8),m,.03,parent=e); o.rotation_euler=(d.to_track_quat('Z','Y').to_matrix()@Matrix.Rotation(r.uniform(0,3),3,'Z')).to_euler()
    ball((0,-.72,.55),1,m,(.44,.32,.34),parent=e)
    for s in(-1,1):
        ball((s*.19,-1.0,.62),.1,hot,parent=e,seg=20); tube([(s*.22,-.95,.38),(s*.45,-1.25,.25),(s*.16,-1.45,.2)],.1,m,e,taper=lambda t:1-.7*t)
        for i in range(3): tube([(s*.75,-.25+.3*i,.5),(s*1.25,-.4+.35*i,.75 if up else .6),(s*1.5,-.45+.4*i,.02)],.09,m,e,taper=lambda t:1-.55*t); ball((s*1.25,-.4+.35*i,.75 if up else .6),.1,hot,parent=e,seg=14)
    return e
def teapotlife(p=None,**k): return tansy(p,**k)
GEAR=dict(t_small=t_small,t_med=t_med,t_big=t_big,t_spray=t_spray,t_pen=t_pen,t_knife=t_knife,t_fill=t_fill,t_shapes=t_shapes,t_stamp=t_stamp,t_text=t_text,t_cut=t_cut,t_erase=t_erase,t_wipe=t_wipe,t_undo=t_undo,t_reel=t_reel,t_music=t_music,t_tile=t_tile,t_book=t_book,t_kiln=t_kiln,t_gear=t_gear,
 bug0=lambda **k:glowbug(c='#ffb52e',shape=0,**k),bug1=lambda **k:glowbug(c='#2ec8b4',shape=1,flap=1,**k),bug2=lambda **k:glowbug(c='#ff5f7a',shape=2,**k),bug3=lambda **k:glowbug(c='#8f7bff',shape=3,flap=1,**k),
 soot0=lambda **k:soot(up=0,**k),soot1=lambda **k:soot(up=1,**k),snuff0=lambda **k:snuffer(up=0,**k),snuff1=lambda **k:snuffer(up=1,**k),damp0=lambda **k:damp(up=0,**k),damp1=lambda **k:damp(up=1,**k),clink0=lambda **k:clinker(up=0,**k),clink1=lambda **k:clinker(up=1,**k))
