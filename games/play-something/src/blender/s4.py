from rl import *
P=math.pi
def fresh(v='front',**k): reset(v,**k)
# ---- sky guard ----
def city(seed):
    r=random.Random(seed); 
    for k in range(9):
        w=r.uniform(.42,.75); h=r.uniform(.9,2.7) if k<7 else r.uniform(.5,.9); x=-1.35+k%5*.68+r.uniform(-.1,.1); y=(k//5)*-.55+r.uniform(-.1,.1); h=h if k<5 else h*.6
        c=r.choice(['#4c5566','#5a5048','#3f4a5c','#6a6258']); box((x,y,h/2),(w,.5,h),mat(c,.6,.2),.015)
        for zz in range(int(h/.17)):
            for xx in range(int(w/.14)):
                if r.random()<.52: box((x-w/2+.09+xx*.135,y-.26,.1+zz*.17),(.07,.02,.09),mat('#fff',emit=r.choice(['#ffd98a','#ffe9c0','#ffc060','#bfe0ff']),es=r.uniform(1.5,4)),0)
        if r.random()<.4: cyl((x,y,h+.2),.015,.4,mat('#888',.4,.8),bev=0); ball((x,y,h+.4),.04,mat('#fff',emit='#ff3030',es=8))
for k in range(3): fresh('front',env=.42,key=.35); city(k+3); tilt(8,'front'); shot(f'city{k}',128,120,3.7,cy=1.35)
def ruin():
    r=random.Random(4); m=mat('#5a5550',.95,vary=.6,vcol='#2a2624',bump=.6,bscale=5)
    for k in range(16): box((r.uniform(-1.4,1.4),r.uniform(-.4,.4),r.uniform(0,.3)),(r.uniform(.2,.6),.4,r.uniform(.15,.5)),m,.03,(r.uniform(-1,1),r.uniform(-1,1),r.uniform(-1,1)))
    for k in range(3): box((-1+k,.1,.45),(.16,.2,r.uniform(.6,1.1)),m,.02,(0,r.uniform(-.3,.3),0))
    for k in range(5): ball((r.uniform(-1.2,1.2),-.3,r.uniform(.05,.3)),.07,mat('#fff',emit='#ff6a1a',es=6))
fresh('front',env=.45,key=.4); ruin(); shot('ruin',128,56,3.7,cy=.55)
def launcher():
    m=mat('#6a7a5a',.55,.4,vary=.3,bump=.1); d=mat('#23272b',.4,.8); cyl((0,0,.2),1.25,.55,m,r2=.95,bev=.06); cyl((0,0,.62),.7,.35,d,bev=.05); 
    for s in(-1,1): cyl((s*.28,-.05,1.15),.17,1.2,m,bev=.03); cyl((s*.28,-.05,1.78),.13,.1,mat('#101010',.5),bev=0)
    box((0,-.95,.3),(.8,.1,.28),mat('#101418',.2,emit='#ffb030',es=.0),.03)
    for k in range(9): a=-1.4+k*.35; box((math.sin(a)*1.36,-math.cos(a)*1.3,.1),(.42,.3,.24),mat('#9a8a60',.95,bump=.4),.09,(0,0,a))
fresh('front',env=.7); launcher(); shot('launcher',150,116,3.0,cy=.85)
def missile(c):
    b=mat('#dfe3ea',.25,.5,coat=1); r=mat(c,.3,.3,coat=1); cyl((0,0,0),.24,1.7,b,bev=.01); cyl((0,0,1.15),.24,.62,r,r2=.02,bev=0); cyl((0,0,.4),.25,.16,r,bev=.01)
    for a in range(4): t=a/4*2*P+.4; poly([(.2,-.35),(.62,-.85),(.62,-1.1),(.2,-.9)],.05,r,.01).rotation_euler=(0,0,t)
    cyl((0,0,-.95),.17,.22,mat('#333',.4,.9)); 
for n,c in(('mis','#d02a20'),('mis2','#f08a10'),('sam','#2a8ad0')): fresh('front'); missile(c); shot(n,48,108,3.0,cy=.1)
def plane():
    m=mat('#5a636e',.35,.5,coat=.6); r=mat('#a8241c',.35,.3); ball((0,0,0),.3,m,(4.4,1,1)); ball((-.75,0,.2),.2,mat('#0c1a26',.04,coat=1),(1.8,.8,.8)); ball((-.05,-.1,-.05),.28,m,(1.6,6,.18)); poly([(.9,.05),(1.3,.75),(1.5,.75),(1.35,.05)],.06,r,.01); ball((1.2,0,.12),.18,m,(1.2,3.4,.2)); 
    for s in(-1,1): cyl((-.1,s*.75-.2,-.12),.13,.7,mat('#2a2f36',.3,.8),(0,P/2,0))
fresh('front'); plane(); tilt(16,'front'); shot('plane',120,56,3.2)
# ---- pipe hopper ----
fresh('front'); m=mat('#a8502e',.9,tex=SURF+'brick_c.webp',texscale=.0,bump=.4,bscale=9) if 0 else mat('#a9512f',.85,vary=.5,vcol='#7c3520',vscale=2.2,bump=.55,bscale=7)
mo=mat('#a49a8c',.95,bump=.4,bscale=12); box((0,.3,0),(2,1,2),mo,.0)
for r_,row in enumerate(((-1,1),(-.5,.5,1.5,-1.5),(-1,1),(-.5,.5,1.5,-1.5))):
    for x in row: box((x*.98 if len(row)==2 else x*1.0-.0,-.25,.75-r_*.5),(.9 if len(row)==4 else .94,.3,.42),m,.05)
shot('t_brick',64,64,2)
def crate(on):
    w=mat('#b8813f' if on else '#7a6a55',.6,coat=.25 if on else 0,tex=SURF+'oak_c.webp',texscale=.5,bump=.25,bscale=5); f=mat('#8a5a26' if on else '#5f5242',.55,tex=SURF+'oak_c.webp',texscale=.6,bump=.25); br=mat('#e0ae3f' if on else '#8a7f6a',.2,1)
    box((0,.2,0),(1.9,1,1.9),w,.04)
    for s in(-1,1): box((0,-.32,s*.82),(1.96,.2,.32),f,.05); box((s*.82,-.32,0),(.32,.22,1.96),f,.05)
    for x in(-.82,.82):
        for z in(-.82,.82): ball((x,-.45,z),.1,br)
    if on: text('?',(0,-.36,-.02),1.25,mat('#ffe9a8',.3,emit='#ffb52a',es=1.6),.05,font='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else None)
fresh('front'); crate(1); shot('t_q',64,64,2); fresh('front'); crate(0); shot('t_used',64,64,2)
fresh('front'); box((0,0,0),(1.98,1,1.98),mat('#a9a79f',.85,vary=.5,vcol='#7d7b74',vscale=2.4,bump=.5,bscale=6),.16,seg=4); shot('t_stone',64,64,2)
def pipe(h,cap):
    m=mat('#3f8f80',.32,.75,vary=.55,vcol='#8a5a34',vscale=1.3,bump=.12,bscale=12)
    if cap: cyl((0,0,-.8),1.86,6,m,bev=.0); cyl((0,0,1.35),2.1,1.3,m,bev=.12); tor((0,0,1.98),1.95,.13,mat('#2c665b',.3,.8)); cyl((0,0,2.0),1.75,.05,mat('#06100e',.9),bev=0)
    else:
        cyl((0,0,0),1.86,8,m,bev=0)
        for k in range(8): a=-1.3+k*.37; ball((math.sin(a)*1.86,-math.cos(a)*1.86,.7),.09,mat('#c9b48a',.3,.9))
        tor((0,0,.7),1.86,.06,m)
fresh('front'); pipe(0,1); shot('pipecap',146,64,4.5625); fresh('front'); pipe(0,0); shot('pipebody',146,64,4.5625)
for f in range(4):
    fresh('front'); m=mat('#f0b428',.12,1,bump=.03); cyl((0,0,0),.9,.2,m,(P/2,0,0),.05); tor((0,-.1,0),.72,.05,m,(P/2,0,0)); poly([(.0,.45),(.13,.13),(.45,0),(.13,-.13),(0,-.45),(-.13,-.13),(-.45,0),(-.13,.13)],.08,m,.02,(0,-.12,0)); poly([(.0,.45),(.13,.13),(.45,0),(.13,-.13),(0,-.45),(-.13,-.13),(-.45,0),(-.13,.13)],.08,m,.02,(0,.12,0)); join_rot((0,0,f*P/4+.12)); shot(f'coin{f}',56,56,2)
def slug(f):
    b=mat('#6f9a3a',.25,coat=.8,sss=.35,vary=.5,vcol='#4a6a24',vscale=3); sh=mat('#9a5a2a',.3,coat=.7,vary=.6,vcol='#5a3014',vscale=3); y=.1 if f else 0
    ball((0,0,-.62),.5,b,(2.0-y,.95,.62)); ball((-.85,0,-.35),.36,b,(1,.9,1.2)); 
    for s in(-1,1): tube([(-.95,s*.16-.1,-.1),(-1.05-y,s*.24-.1,.35)],.055,b); ball((-1.05-y,s*.24-.1,.4),.13,mat('#f6f4ea',.1,coat=1)); ball((-1.13-y,s*.24-.18,.4),.06,mat('#0a0a08',.05,coat=1))
    R=.72
    for k in range(22): a=k*.55; r=R*(1-k/24); ball((.25+math.cos(a)*r*.42,-.05-k*.0,.0+math.sin(a)*r*.42+.05),r*.62,sh,(1,.95,1))
for f in(0,1): fresh('front'); slug(f); shot(f'slug{f}',84,76,2.7)
def urchin(f):
    b=mat('#4a2a6a',.35,coat=.6,sss=.2); s_=mat('#c9a2e0',.3,coat=.5); ball((0,0,-.25),.72,b,(1.1,1,.95)); n=70
    for k in range(n):
        z=1-2*(k+.5)/n; a=k*2.39996; R=math.sqrt(1-z*z); d=Vector((R*math.cos(a),R*math.sin(a),z))
        if d.z<-.45 or d.y>.5 or (d.y<-.75 and d.z<.45): continue
        L=.62+.08*math.sin(k+f*2); c=cyl((0,0,0),.07,L,s_,r2=.005,bev=0); c.matrix_world=Matrix.Translation(Vector((0,0,-.25))+d*(.7+L/2))@d.to_track_quat('Z','Y').to_matrix().to_4x4()
    for s in(-1,1): ball((s*.25,-.68,-.18),.17,mat('#f6f4ea',.1,coat=1)); ball((s*.23,-.82,-.2),.075,mat('#0a0a08',.05,coat=1)); tube([(s*.42,-.75,.08),(s*.12,-.8,-.02)],.04,b)
for f in(0,1): fresh('front'); urchin(f); shot(f'urchin{f}',84,84,2.8)
def bat(f):
    b=mat('#3a2f3a',.8,sheen=.6,bump=.4,bscale=22); w=mat('#4a3440',.55,sss=.4); a=(.75,.05,-.6)[f]; ball((0,0,0),.42,b,(.95,.9,1.1)); ball((0,-.2,.42),.3,b)
    for s in(-1,1):
        cyl((s*.18,-.15,.75),.12,.35,b,r2=.02,bev=0); ball((s*.11,-.46,.46),.06,mat('#ffb02a',.1,emit='#ff8a10',es=3)); cyl((s*.06,-.48,.27),.025,.1,mat('#fff',.3),(P,0,0),r2=.002,bev=0)
        tip=(s*1.65,.05,a*1.0); mid=(s*.85,.05,.35+a*.7)
        pts=[(s*.25,.3),(mid[0],mid[2]),(tip[0],tip[2]),(s*1.25,a*.55-.28),(s*.95,a*.45-.05),(s*.7,a*.3-.38),(s*.5,-.12),(s*.25,-.3)]
        poly(pts if s>0 else pts[::-1],.05,w,.015,(0,.08,0)); tube([(s*.25,.05,.25),mid,tip],.04,b); tube([mid,(s*1.25,.05,a*.55-.28)],.025,b); tube([mid,(s*.7,.05,a*.3-.38)],.025,b)
for f in range(3): fresh('front'); bat(f); shot(f'bat{f}',116,84,3.6)
def shellw(f,shell):
    sh=mat('#2f7a34',.25,coat=.9,vary=.6,vcol='#6a8a2a',vscale=2.5,bump=.15,bscale=6); sk=mat('#e0b85a',.45,sss=.3); y=.12 if f else -.12
    ball((0,0,-.15),.85,sh,(1.1,.95,.82)); tor((0,0,-.38),.88,.12,mat('#efe6c8',.35,coat=.4),s=(1.05,.95,1))
    for a in range(5): t=-1.2+a*.6; ball((math.sin(t)*.72,-math.cos(t)*.62,.1),.23,sh,(1,.4,1))
    if not shell:
        blob([(.85,-.05,.3,.62),(1.1,-.1,.5,.62),(.7,0,-.2,.6)],sk,.06); 
        for s in(-1,1): ball((1.15,-.12+s*.2-.12,.62),.11,mat('#f6f4ea',.1,coat=1)); ball((1.24,-.2+s*.2-.14,.62),.05,mat('#0a0a08',.05))
        for x,q in((-.5,y),(.5,-y)): ball((x+q,-.35,-.78),.24,sk,(1.3,.9,.7))
for f in(0,1): fresh('front'); shellw(f,0); shot(f'shellw{f}',88,84,2.9,cx=.15)
fresh('front'); shellw(0,1); shot('shell',80,66,2.3,cy=-.1)
def plant():
    g=mat('#3f8a34',.4,coat=.4,vary=.4); r=mat('#8a1f5a',.25,coat=.8,sss=.3,vary=.7,vcol='#c04a80',vscale=3); t=mat('#f4efdc',.3)
    tube([(0,0,-1.5),(.08,0,-.8),(0,0,-.1)],.14,g); [ball((s*.45,0,-1.0),.4,g,(1.2,.3,.3),(0,-s*.6,0)) for s in(-1,1)]
    for s in(-1,1):
        o=ball((s*.34,0,.5),.7,r,(.55,.75,1.05),(0,s*.38,0))
        for k in range(6): c=cyl((s*(.16+.09*k),-.45,.25+k*.17),.05,.26,t,(0,-s*1.1,0),r2=.004,bev=0)
    ball((0,.05,.35),.4,mat('#d86aa0',.3,sss=.5),(.6,.7,1))
fresh('front'); plant(); shot('plant',72,112,2.1,cy=-.15)
HC=dict(h0=('#e2a81c','#2f5f8a'),h1=('#2f9a4a','#2a3f6a'),h2=('#d0402a','#e9e4d8'),h3=('#d86aa8','#6a4a9a'),h4=('#b5702a','#5a3a1c'),h5=('#f0ede4','#c0301c'))
def hero(k,pose):
    coat,tr=HC[k]; c=mat(coat,.28,coat=.8,sss=.05,bump=.03,bscale=10); t=mat(tr,.8,bump=.2,bscale=30); sk=mat('#c98d66',.45,sss=.35); bt=mat('#4a2c16',.4,coat=.4); hr=mat('#3a2416',.7,bump=.6,bscale=16); d=mat('#120c08',.05,coat=1)
    # explorer in a hooded raincoat, side on, facing right
    la={'s':(.05,-.05),'a':(.55,-.5),'b':(-.35,.4),'j':(.7,-.25)}[pose]
    for s,a in((1,la[0]),(-1,la[1])):
        hip=(.0,s*.2,-.62); kn=(math.sin(a)*.42,s*.22,-.62-math.cos(a)*.38); ft=(kn[0]+math.sin(a-.45*abs(a))*.36,s*.22,kn[2]-math.cos(a)*.36); 
        if pose=='j': ft=(ft[0],ft[1],ft[2]+.18)
        tube([hip,kn,ft],.17,t,[1.1,1,.9]); ball((ft[0]+.12,ft[1],ft[2]-.02),.2,bt,(1.45,.95,.75))
    cyl((0,0,-.35),.62,1.0,c,r2=.36,bev=.08); ball((0,0,.12),.4,c)
    for s,a in((1,-la[0]),(-1,-la[1])):
        a=a*1.1 if pose!='j' else (2.2 if s<0 else -.9); e=(math.sin(a)*.42,s*.42,.08-math.cos(a)*.36); h=(e[0]+math.sin(a+.6)*.32,s*.42,e[2]-math.cos(a+.6)*.3); tube([(0,s*.34,.12),e,h],.14,c,[1.1,1,.95]); ball(h,.13,sk)
    ball((.05,0,.82),.56,c,(1,1,1.02)); ball((-.38,0,.98),.26,c,(1.3,.7,1)); ball((.2,0,.8),.47,sk,(1,.94,1.02)); ball((.28,0,1.12),.33,hr,(.9,1.05,.55)); ball((.68,0,.76),.1,sk)
    for s in(-1,1): ball((.55,s*.19,.9),.075,mat('#f7f7f5',.1,coat=1)); ball((.61,s*.2,.9),.045,d)
    tube([(.55,-.17,.58),(.62,0,.55),(.55,.17,.58)],.025,mat('#6a2a1c',.5)); box((-.5,0,-.1),(.36,.55,.6),mat('#7a5230',.6,coat=.2),.1); 
    if k=='h4': tube([(-.4,0,-.5),(-.9,0,-.6),(-1.2,0,-.2)],.13,mat('#a8642a',.9,bump=.6,bscale=20),[.7,1.5,.5])
for k in HC:
    for p in 'sabj': fresh('front'); hero(k,p); shot(f'{k}{p}',84,108,2.75,cy=-.13)
def boss2():
    b=mat('#b0406a',.3,coat=.7,sss=.3,vary=.4,vscale=3,bump=.15,bscale=10); w=mat('#f6f4ea',.1,coat=1); ball((0,0,-.1),1,b,(1,.9,1.1)); ball((0,-.35,-.35),.72,mat('#f0c0b0',.4,sss=.4),(1,.9,1))
    for s in(-1,1): ball((s*.34,-.72,.4),.24,w); ball((s*.3,-.92,.38),.1,mat('#0a0a08',.05)); tube([(s*.5,0,.8),(s*.75,0,1.2),(s*.6,0,1.5)],.14,mat('#efe3c0',.35,coat=.4),[1.2,.8,.15]); ball((s*1.0,-.2,-.2),.3,b,(.7,.7,1.4)); ball((s*.45,-.3,-1.15),.3,b,(1.2,1.2,.6))
    cyl((0,-1.0,.05),.2,.5,mat('#e8a030',.3,coat=.6),(P/2,0,0),r2=.08)
fresh('front'); boss2(); shot('boss2',112,124,2.8,cy=.05)
def boss3():
    s_=mat('#7a5230',.5,coat=.3,sss=.1,vary=.4,bump=.3,bscale=8); sh=mat('#8a1f18',.22,coat=1,vary=.5,vcol='#c04a20',vscale=2.5); w=mat('#f6f4ea',.1,coat=1); ball((0,0,-.35),.92,s_,(1.05,.9,.85)); ball((0,.15,.25),1,sh,(1.12,1,.75))
    for k in range(7): a=-1.35+k*.45; c=cyl((0,0,0),.16,.55,mat('#efe3c0',.3,coat=.4),r2=.01,bev=0); c.matrix_world=Matrix.Translation((math.sin(a)*1.05,-.1,.25+math.cos(a)*.78))@Matrix.Rotation(a,4,'Y')
    for s in(-1,1): ball((s*.33,-.8,-.18),.22,w); ball((s*.29,-.98,-.2),.1,mat('#0a0a08',.05)); tube([(s*.6,-.85,.14),(s*.15,-.98,-.0)],.06,s_); ball((s*.5,-.3,-1.1),.32,s_,(1.2,1.2,.55)); cyl((s*.25,-.8,-.62),.07,.25,mat('#fff',.3),r2=.01,bev=0)
fresh('front'); boss3(); shot('boss3',124,124,2.8,cy=.05)
fresh('front'); ball((0,0,0),1,mat('#f4efe0',.35,coat=.3,sss=.2),(.82,.82,1)); shot('egg',48,56,2.1)
def flag():
    cyl((0,0,0),.07,9.6,mat('#c9ced8',.2,1)); ball((0,0,4.9),.2,mat('#e6b03a',.12,1)); import bmesh
    me=D.meshes.new('f'); bm=bmesh.new(); n=16; vs=[[bm.verts.new((.05+i/n*1.9,.22*math.sin(i/n*7)*i/n,4.5-j*1.25*(1-.15*i/n)-.12*i/n)) for i in range(n+1)] for j in(0,1)]
    for i in range(n): bm.faces.new((vs[0][i],vs[0][i+1],vs[1][i+1],vs[1][i]))
    bm.to_mesh(me); bm.free(); o=D.objects.new('f',me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat('#c8281e',.75,sheen=.5)); [setattr(p,'use_smooth',True) for p in me.polygons]
fresh('front'); flag(); shot('flag',116,560,10.6,cx=.85)
print('S4 done')
