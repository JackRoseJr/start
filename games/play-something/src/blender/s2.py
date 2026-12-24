from rl import *
P=math.pi
def fresh(v='top',**k): reset(v,**k)
# ---------- hop across, seen from above ----------
def frog(leap):
    fr=mat('#58a82e',.28,sss=.2,coat=.6,vary=1,vcol='#2c5a16',vscale=4,bump=.15,bscale=25); bl=mat('#0a0a08',.06,coat=1); go=mat('#d8a526',.2,coat=1)
    e=.35 if leap else 0
    blob([(0,0,0,1.15,.75,1.05,.5),(0,.78,.08,.9,.62,.5,.4),(-.5,-.55,0,.7,.4,.6,.35),(.5,-.55,0,.7,.4,.6,.35),(-.38,.88,.35,.4),(.38,.88,.35,.4)],fr,.05)
    for s in(-1,1):
        ball((s*.42,.95,.5),.2,go); ball((s*.46,1.0,.6),.13,bl)
        if leap:
            tube([(s*.45,.45,0),(s*.75,1.0,0),(s*.7,1.5,-.05)],.14,fr,[1.3,1,.6]); tube([(s*.45,-.7,0),(s*.85,-1.1,.05),(s*.6,-1.7,0),(s*.75,-2.05,-.05)],.19,fr,[1.5,1.2,.8,.5])
            for k in(-1,0,1): tube([(s*.7,1.48,-.05),(s*.7+k*.16,1.75,-.07)],.055,fr); tube([(s*.75,-2.02,-.05),(s*.78+k*.2,-2.34,-.07)],.065,fr)
        else:
            tube([(s*.45,.4,0),(s*.95,.5,-.05),(s*1.0,.98,-.1)],.14,fr,[1.4,1,.6]); tube([(s*.55,-.5,0),(s*1.2,-.1,.05),(s*.98,-.85,-.05),(s*1.35,-1.1,-.1)],.2,fr,[1.5,1.2,.8,.5])
            for k in(-1,0,1): tube([(s*1.0,.95,-.1),(s*1.0+k*.16,1.22,-.12)],.055,fr); tube([(s*1.33,-1.07,-.1),(s*1.42+k*.2,-1.38,-.12)],.065,fr)
fresh(); frog(0); shot('frog0',132,132,3.3); fresh(); frog(1); shot('frog1',132,204,3.3 if 0 else 4.9)
CC=dict(e4572e='#d23a1c',f2c14e='#f0b01c',c4cc9f0='#1c93cf',b5179e='#97128a',c90be6d='#5d9a35',f8f9fa='#eef0f3')
def tyres(xs,y,r=.3,w=.22):
    t=mat('#131418',.8)
    for x in xs:
        for s in(-1,1): cyl((x,s*y,-.25),r,w,t,(P/2,0,0))
def car(col):
    b=mat(col,.18,.35,coat=1); g=mat('#0c141c',.05,coat=1,metal=.2); ch=mat('#c9ced8',.2,1); tyres((-1.05,1.05),.78)
    box((0,0,0),(3.3,1.62,.5),b,.24,seg=6); box((-.15,0,.42),(1.75,1.36,.5),g,.22,seg=6); box((-.2,0,.62),(1.1,1.22,.2),b,.12,seg=5)
    for s in(-1,1):
        ball((1.55,s*.56,.12),.14,mat('#fff',.1,emit='#fff3c8',es=3),(.7,1.3,.6)); box((-1.6,s*.56,.12),(.1,.34,.12),mat('#c01010',.2,emit='#ff1a1a',es=2),.03); box((.72,s*.9,.28),(.16,.2,.12),b,.05)
    box((1.68,0,-.05),(.12,1.4,.2),ch,.05); box((-1.68,0,-.05),(.12,1.4,.2),ch,.05)
def truck(col):
    b=mat(col,.2,.3,coat=1); g=mat('#0c141c',.05,coat=1,metal=.2); w=mat('#e9ebee',.45,.1,bump=.05,bscale=4); d=mat('#30343c',.5,.5); tyres((-2.3,-1.6,2.1),.8)
    box((-.75,0,.35),(4.5,1.72,1.1),w,.07); 
    for k in range(9): box((-2.75+k*.5,0,.93),(.05,1.7,.05),d,.01)
    box((2.35,0,.2),(1.35,1.6,.85),b,.22,seg=5); box((2.75,0,.45),(.35,1.36,.45),g,.1)
    for s in(-1,1): ball((3.0,s*.58,.05),.13,mat('#fff',.1,emit='#fff3c8',es=3),(.6,1.3,.6)); box((-3.0,s*.62,.1),(.08,.28,.14),mat('#c01010',.2,emit='#ff1a1a',es=2),.03)
for k,c in CC.items():
    k=k.lstrip('c') if len(k)==7 else k
    fresh(); car(c); shot('car_'+k,150,88,3.75); fresh(); truck(c); shot('truck_'+k,264,88,6.5)
def bike():
    d=mat('#16171c',.5,.4); r=mat('#ff8a14',.2,.3,coat=1); t=mat('#101115',.85); sk=mat('#22252e',.6)
    for x in(-1,1): cyl((x,0,-.3),.42,.2,t,(P/2,0,0))
    ball((.15,0,.1),.4,r,(1.7,.7,.7)); ball((-.75,0,.2),.25,r,(1.6,.7,.5)); box((-.35,0,.25),(.8,.34,.16),d,.07); tube([(.75,-.5,.3),(.85,0,.32),(.75,.5,.3)],.05,mat('#c9ced8',.2,1))
    blob([(-.3,0,.65,.55,.5,.42,.4),(.05,0,.75,.5,.4,.5,.35)],sk,.05); ball((.3,0,1.05),.3,mat('#f4f5f7',.12,coat=1)); ball((.44,0,1.06),.22,mat('#0a0c12',.05,coat=1))
    for s in(-1,1): tube([(.0,s*.42,.75),(.45,s*.55,.55),(.75,s*.48,.35)],.12,sk,[1.1,.9,.7]); tube([(-.4,s*.25,.45),(.05,s*.38,.2),(-.15,s*.35,-.2)],.13,sk)
fresh(); bike(); shot('bike',112,64,3.0)
def log(L,name,w):
    bk=mat('#6b4a2c',.9,tex=SURF+'bark_c.webp',texscale=.5,bump=.9,bscale=5); bk=mat('#7a5230',.92,vary=.8,vcol='#3d2a18',vscale=5,bump=1,bscale=7); en=mat('#d9b27c',.7,vary=.4,vcol='#a87b45',vscale=9)
    o=cyl((0,0,0),.86,L*2.4-.35,bk,(0,P/2,0),.05,v=64)
    import bmesh
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>1],cuts=24)
    for v in bm.verts:
        q=Vector((v.co.x*1.2,v.co.y*1.2,v.co.z*.5)); k=1+.13*noise.fractal(q+Vector((L,0,0)),1,2,4)+.05*math.sin(math.atan2(v.co.y,v.co.x)*9+v.co.z); v.co.x*=k; v.co.y*=k
    bm.to_mesh(o.data); bm.free()
    for s in(-1,1): cyl((s*(L*1.2-.16),0,0),.74,.1,en,(0,P/2,0),.02)
    for k in range(L): cyl((-L*1.2+1+k*2.2+.3,.55-(k%2)*1.1,.55),.13,.5,bk,(.6-(k%2)*1.2,0,0))
    mo=mat('#5d7a2a',1,vary=.6,vcol='#33481a',vscale=8,bump=.8,bscale=14)
    for k in range(L): ball((-L*1.2+1.5+k*2.1,.15,.7),.42,mo,(1.5,.7,.35))
    tilt(18); shot(name,w,84,L*2.4)
for L in(2,3,4): fresh(); log(L,f'log{L}',L*84+0)
def turtle(f):
    sh=mat('#4a5b22',.35,coat=.6,vary=.9,vcol='#7a6a2c',vscale=3,bump=.3,bscale=6); sk=mat('#7d8f3c',.45,sss=.2,vary=.7,vcol='#3f5220',vscale=7); y=.22 if f else -.12
    ball((0,0,.15),.95,sh,(1.08,.92,.55)); tor((0,0,.02),.95,.08,mat('#b7a552',.4),s=(1.08,.92,1))
    for a in range(6): t=a/6*2*P; ball((.5*math.cos(t),.44*math.sin(t),.5),.27,sh,(1,1,.4))
    ball((0,0,.62),.3,sh,(1,1,.4)); ball((1.32,0,.05),.3,sk,(1.25,.85,.8))
    for s in(-1,1): ball((1.5,s*.17,.2),.07,mat('#0a0a08',.05,coat=1)); ball((.72,s*(.95),-.05),.34,sk,(.65,1.5,.3),(0,0,s*(-.6+y*2))); ball((-.75,s*.8,-.05),.26,sk,(.6,1.3,.3),(0,0,s*(.7-y*2)))
    tube([(-1,0,0),(-1.35,.05,0)],.1,sk,[1,.3])
for f in(0,1): fresh(); turtle(f); shot(f'turtle{f}',100,88,3.3)
def gator(L):
    sk=mat('#4e6630',.5,coat=.35,vary=.8,vcol='#2b3a1a',vscale=5,bump=.7,bscale=9); n=L*2.4; ye=mat('#e6b800',.15,coat=1)
    x0=-n/2; blob([(x0+n*.45,0,0,1.0,n*.23,.75,.42),(x0+n*.62,0,.05,.9,.8,.62,.4),(x0+n*.78,0,.05,.75,.75,.45,.32),(x0+n*.92,0,.0,.6,.55,.34,.24)],sk,.07)
    tube([(x0+n*.3,0,0),(x0+n*.15,.15,0),(x0+.12,-.1,0)],.42,sk,[1.1,.7,.15])
    for k in range(int(n*2.2)): x=x0+.5+k*.42; ball((x,.17,.42 if x<x0+n*.62 else .3),.13,sk,(1,.7,1)); ball((x,-.17,.42 if x<x0+n*.62 else .3),.13,sk,(1,.7,1))
    for s in(-1,1): ball((x0+n*.68,s*.3,.42),.17,ye); ball((x0+n*.69,s*.32,.5),.09,mat('#0a0a08',.05)); 
    for s in(-1,1):
        for x in(x0+n*.35,x0+n*.6): tube([(x,s*.5,0),(x-.15,s*.95,-.1),(x+.1,s*1.05,-.15)],.16,sk,[1.2,.9,.6])
    for s in(-1,1):
        for k in range(6): cyl((x0+n*.76+k*.19*L/2.4,s*.38,.05),.05,.16,mat('#f4efdc',.3),r2=.005,bev=0)
for L in(2,3): fresh(); gator(L); shot(f'gator{L}',L*84,84,L*2.4)
def snake2(f):
    m=mat('#b5321c',.3,coat=.6,vary=1,vcol='#2a1410',vscale=4,bump=.3,bscale=20); pts=[]
    for k in range(9): pts.append((-2+k*.45,.34*math.sin(k*1.3+f*P),0))
    tube(pts,.2,m,[.2,.6,.9,1,1,1,1,.95,.8]); ball((pts[-1][0]+.2,pts[-1][1],.03),.27,m,(1.4,1,.7))
    for s in(-1,1): ball((pts[-1][0]+.33,pts[-1][1]+s*.15,.17),.06,mat('#ffd02a',.1,emit='#ffb000',es=1))
    tube([(pts[-1][0]+.5,pts[-1][1],0),(pts[-1][0]+.82,pts[-1][1]+.05,0)],.03,mat('#e01830',.3))
for f in(0,1): fresh(); snake2(f); shot(f'asp{f}',144,52,5)
fresh(); lp=mat('#4e8f2f',.4,coat=.4,vary=.6,vcol='#2c6420',vscale=3,bump=.15,bscale=12)
pts=[(math.cos(a)*1.0,math.sin(a)*1.0) for a in [(.25+k/40*(2*P-.5)) for k in range(41)]]+[(.08,0)]
poly(pts,.09,lp,.03,axis='z')
for k in range(11): a=.45+k*.55; tube([(0,0,.05),(math.cos(a)*.9,math.sin(a)*.9,.05)],.018,mat('#7fb552',.5))
shot('lily',112,112,2.1)
def fly(f):
    d=mat('#1a1d22',.25,.5,coat=1); ball((0,0,0),.3,d,(1,1.5,1)); ball((0,.5,0),.24,mat('#8a1f14',.15,coat=1),(1.3,.8,1)); w=mat('#dfeeff',.1,trans=.7,alpha=.55)
    for s in(-1,1): ball((s*.55,-.15,.15),.4,w,(1.25,.6,.05),(0,0,s*(.5+f*.7)))
for f in(0,1): fresh(); fly(f); shot(f'fly{f}',56,48,2.4)
def croc():
    sk=mat('#4e6630',.5,coat=.35,vary=.8,vcol='#2b3a1a',vscale=5,bump=.7,bscale=9)
    blob([(0,.45,0,.9,.85,.6,.4),(0,-.35,0,.7,.5,.85,.3)],sk,.06)
    for s in(-1,1):
        ball((s*.38,.42,.42),.22,mat('#e6b800',.12,coat=1)); ball((s*.38,.36,.58),.1,mat('#0a0a08',.05)); ball((s*.18,-1.05,.22),.08,mat('#1a2010',.5))
        for k in range(5): cyl((s*.43,-.1-k*.2,.02),.05,.18,mat('#f4efdc',.3),r2=.005,bev=0)
fresh(); croc(); shot('croc',84,96,2.6)
# ---------- snake feast ----------
def shead():
    m=mat('#3f9a34',.28,coat=.8,vary=.8,vcol='#1f5a1c',vscale=5,bump=.35,bscale=16); blob([(0,0,0,.95,.85,.68,.42),(.62,0,-.03,.7,.6,.5,.34)],m,.05)
    for s in(-1,1): ball((.45,s*.42,.28),.2,mat('#f2c417',.08,coat=1)); ball((.52,s*.47,.4),.09,mat('#050505',.04,coat=1),(1.4,.6,1)); ball((1.12,s*.16,.12),.05,mat('#12260e',.6))
    tube([(1.15,0,-.05),(1.5,.03,-.05),(1.75,.14,-.05)],.035,mat('#d81830',.35)); tube([(1.5,.03,-.05),(1.75,-.1,-.05)],.03,mat('#d81830',.35))
fresh(); shead(); shot('snhead',116,84,3.4,cx=.3)
def scorp():
    m=mat('#3a2417',.25,.2,coat=1,bump=.2,bscale=12)
    for k in range(5): ball((-.1-k*.3,0,.05),.36-.035*k,m,(.7,1,.55))
    ball((.35,0,.05),.4,m,(1,.9,.55)); tube([(-1.4,0,.1),(-1.75,0,.6),(-1.4,0,1.1),(-.9,0,1.2)],.13,m,[1,1,.9,.7]); ball((-.75,0,1.15),.16,mat('#d88a1c',.2,coat=1),(1.6,.8,.8))
    for s in(-1,1):
        tube([(.5,s*.3,.05),(1.0,s*.75,.1),(1.35,s*.5,.1)],.1,m); ball((1.55,s*.42,.1),.2,m,(1.5,.8,.6),(0,0,-s*.4))
        for k in range(4): tube([(.1-k*.28,s*.25,0),(.2-k*.35,s*.8,.15),(.05-k*.42,s*1.15,-.2)],.055,m,[1,.8,.4])
fresh(); scorp(); shot('scorp',100,84,3.8)
fresh(); box((0,0,0),(1.9,1.9,1.2),mat('#8b8a84',.9,vary=.5,vcol='#66645f',vscale=3,bump=.8,bscale=6),.2,seg=4); shot('stone',76,76,2)
# ---------- blocks ----------
for k,c in dict(I='#1fb4e6',O='#f5b91d',T='#8b4fe0',S='#12b886',Z='#e0304f',J='#2f62e0',L='#f57c12',G='#6b7280').items():
    fresh('front'); m=mat(c,.14,coat=1,sss=.25,trans=.15,bump=.02,bscale=6) if k!='G' else mat('#7b7f86',.8,vary=.4,vcol='#565a61',vscale=3,bump=.7,bscale=6)
    box((0,.35,0),(1.94,1,1.94),m,.16,seg=5); box((0,-.18,0),(1.3,.3,1.3),m,.14,seg=5); shot('blk_'+k,72,72,2)
# ---------- brick smash ----------
for i,c in enumerate(['#d42a44','#e8780f','#eab612','#4fae5c','#2472d0','#7f4fc9']):
    fresh('front'); box((0,0,0),(5.55,1.5,2.5),mat(c,.16,coat=1,sss=.1,bump=.12,bscale=1.6,vary=.22,vscale=2),.26,seg=5); shot(f'bk{i}',112,52,5.6)
fresh('front'); st=mat('#9aa3b2',.28,1,bump=.08,bscale=30); box((0,0,0),(5.55,1.5,2.5),st,.2,seg=4)
for x in(-2.35,2.35):
    for z in(-.8,.8): ball((x,-.75,z),.17,mat('#d7dce6',.2,1))
shot('bk_un',112,52,5.6)
fresh('front'); cb=mat('#23262e',.28,.7,coat=1); box((0,0,0),(9.6,1.3,1.25),cb,.55,seg=8)
for s in(-1,1): cyl((s*4.2,0,0),.68,1.0,mat('#d7dce6',.14,1),(0,P/2,0),.12); 
box((0,-.6,.12),(6.4,.2,.16),mat('#fff',emit='#5ef3c0',es=5),.05); shot('paddle',300,42,10)
fresh('front'); ball((0,0,0),1,mat('#e9edf4',.05,1)); shot('steelball',56,56,2.06)
# ---------- paddle duel ----------
for n,c in(('batg','#0d7a4d'),('batr','#b3202a'),('batb','#c98a1a')):
    fresh('front'); box((0,0,.18),(9.6,1.2,.7),mat(c,.6,bump=.25,bscale=30),.16,seg=4); box((0,0,-.3),(9.7,1.15,.55),mat('#c98f52',.45,coat=.4,vary=.4,vcol='#9c6530',vscale=2.5),.16,seg=4); shot(n,300,42,10)
fresh('front'); ball((0,0,0),1,mat('#fbfaf5',.38,sss=.3)); shot('pball',56,56,2.06)
print('S2 done')
