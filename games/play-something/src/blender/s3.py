from rl import *
P=math.pi
def fresh(v='front',**k): reset(v,**k)
# ---- fixes ----
def snhead():
    m=mat('#3f9a34',.28,coat=.8,vary=.8,vcol='#1f5a1c',vscale=5,bump=.35,bscale=16)
    ball((0,0,0),.85,m,(1.05,.8,.5)); ball((.6,0,-.03),.62,m,(1,.82,.5)); ball((-.5,0,-.02),.62,m,(1,.9,.6))
    for s in(-1,1): ball((.42,s*.42,.3),.19,mat('#f2c417',.08,coat=1)); ball((.48,s*.46,.42),.09,mat('#050505',.04,coat=1),(1.4,.6,1)); ball((1.12,s*.14,.16),.05,mat('#12260e',.6))
    tube([(1.15,0,-.05),(1.5,.03,-.05),(1.75,.14,-.05)],.035,mat('#d81830',.35)); tube([(1.5,.03,-.05),(1.75,-.1,-.05)],.03,mat('#d81830',.35))
fresh('top'); snhead(); shot('snhead',116,84,3.4,cx=.3)
def croc():
    sk=mat('#5a7638',.5,coat=.35,vary=.8,vcol='#33451e',vscale=5,bump=.6,bscale=9)
    ball((0,.45,0),.8,sk,(1.05,.85,.5)); ball((0,-.35,-.02),.62,sk,(.8,1.35,.42)); ball((0,-.95,.02),.42,sk,(1.05,.7,.55))
    for s in(-1,1):
        ball((s*.38,.42,.42),.22,mat('#e6b800',.12,coat=1)); ball((s*.38,.34,.58),.1,mat('#0a0a08',.05)); ball((s*.16,-1.05,.24),.07,mat('#1a2010',.5))
        for k in range(5): cyl((s*(.5-.02*k),-.1-k*.2,.06),.05,.2,mat('#f4efdc',.3),r2=.005,bev=0)
fresh('top'); croc(); shot('croc',84,96,2.6)
def gator(L):
    sk=mat('#5a7638',.5,coat=.35,vary=.8,vcol='#33451e',vscale=4,bump=.6,bscale=8); n=L*2.4; x0=-n/2; ye=mat('#e6b800',.15,coat=1)
    ball((x0+n*.44,0,0),.78,sk,(n*.3,1,.55)); ball((x0+n*.68,0,.03),.6,sk,(1.25,1,.62)); ball((x0+n*.86,0,0),.42,sk,(n*.3,1,.55))
    tube([(x0+n*.32,0,0),(x0+n*.16,.18,0),(x0+.12,-.15,0)],.5,sk,[1.2,.7,.12])
    for k in range(int(n*1.7)):
        x=x0+.7+k*.42
        if x<x0+n*.62:
            h=.38 if x>x0+n*.3 else .2
            for s in(-1,1): ball((x,s*.18,h),.13,sk,(1,.7,1.1))
    for s in(-1,1):
        ball((x0+n*.68,s*.32,.4),.18,ye); ball((x0+n*.69,s*.34,.5),.09,mat('#0a0a08',.05)); ball((x0+n*.965,s*.13,.2),.06,mat('#1a2010',.5))
        for x in(x0+n*.32,x0+n*.58): tube([(x,s*.6,0),(x-.15,s*1.0,-.1),(x+.12,s*1.12,-.15)],.17,sk,[1.2,.9,.6])
        for k in range(6): cyl((x0+n*.76+k*.18*L/2.2,s*.42,.05),.05,.17,mat('#f4efdc',.3),r2=.005,bev=0)
for L in(2,3): fresh('top'); gator(L); shot(f'gator{L}',L*84,84,L*2.4)
for i,c in enumerate(['#c42338','#df7412','#e0aa10','#3f9e4e','#1f66c4','#7446bf']):
    fresh('front'); box((0,0,0),(5.55,1.5,2.5),mat(c,.3,coat=.55,tex=SURF+'plaster_c.webp',texscale=.3,bump=.45,bscale=3),.3,seg=5); shot(f'bk{i}',112,52,5.6)
# ---- chomper maze ----
def chomp(a):
    b=mat('#d98a1c',.2,.75,coat=1,bump=.05,bscale=40); cu=mat('#8a4a1f',.3,.9); d=mat('#15110d',.5,.3); te=mat('#f2ead6',.25,coat=.5); g=mat('#d7dce6',.15,1)
    # two hinged shells of a brass wind-up beetle, side on, facing right
    for s,ang in((1,a),(-1,-a)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=1); o=bpy.context.object
        import bmesh
        bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,0),plane_no=(0,0,-s),clear_outer=True); 
        ed=[e for e in bm.edges if e.is_boundary]; bmesh.ops.edgeloop_fill(bm,edges=ed); bm.to_mesh(o.data); bm.free()
        o.data.materials.append(b)
        for p in o.data.polygons: p.use_smooth=len(p.vertices)<6
        x=o.modifiers.new('b','BEVEL'); x.width=.05; x.segments=3; x.limit_method='ANGLE'; o.rotation_euler=(0,-ang,0)
        M=Matrix.Rotation(-ang,4,'Y')
        for k in range(4):
            t=cyl((0,0,0),.1,.24,te,r2=.02,bev=0); t.matrix_world=M@Matrix.Translation((.9-k*.24,-.35-.13*k,-s*.09))@Matrix.Rotation(P if s>0 else 0,4,'X')
        r=tor((0,0,0),1.005,.045,cu,(0,0,0)); r.matrix_world=M@Matrix.Translation((0,0,s*.06))@Matrix.Scale(.985,4)
        for k in range(5):
            q=ball((0,0,0),.055,g); an=.5+k*.5; q.matrix_world=M@Matrix.Translation((math.cos(an)*.42,-.86,s*math.sin(an)*.42+s*.12))
    M=Matrix.Rotation(-a,4,'Y')
    for r,m,y in((.24,cu,-.78),(.18,mat('#e9f7ff',.05,coat=1),-.86),(.1,mat('#0b1420',.03,coat=1),-.98)):
        q=ball((0,0,0),r,m,(1,.6,1)); q.matrix_world=M@Matrix.Translation((.12,y,.52))@q.matrix_world
    cyl((-.02,-.98,0),.13,.12,g,(P/2,0,0)); cyl((-1.1,0,0),.06,.35,g,(0,P/2,0)); tor((-1.35,0,.0),.17,.055,g,(P/2,0,0))
for i,a in enumerate((.03,.32,.62)): fresh('front'); chomp(a); shot(f'chomp{i}',96,96,2.75,cx=-.05)
def wisp(c,c2,es=2.6):
    m=mat(c,.35,emit=c,es=es*.35,sss=.6,coat=.2); 
    blob([(0,0,0,1.25),(0,.1,-.55,1.0),(.05,0,.7,.75),(.18,0,1.1,.5),(.36,0,1.42,.32),(-.5,0,-.75,.55),(.5,0,-.75,.55),(0,-.1,-.95,.55),(-.62,0,-1.15,.3),(.66,0,-1.2,.3),(.05,0,-1.35,.3)],m,.07)
    ball((0,-.35,-.05),.62,mat(c2,.4,emit=c2,es=es),(1,.8,1.15))
for n,c,c2 in(('r','#e0321f','#ffb14a'),('p','#e0559f','#ffd0e6'),('c','#1fa8d8','#c8f6ff'),('o','#e08a1c','#fff0a8'),('s','#2a3fd0','#6f86ff'),('w','#d9e0f0','#ffffff')): fresh('front',env=.7); wisp(c,c2,1.6); shot('wisp_'+n,92,112,3.0,cy=0)
fresh('front'); ball((0,0,0),1,mat('#f4e6c4',.16,coat=1,sss=.3)); shot('pearl',36,36,2.05)
fresh('front'); ball((0,0,0),.8,mat('#ffcf5a',.1,coat=1,emit='#ff9a1f',es=1.2)); shot('sun',56,56,2.05)
# ---- fruit and food ----
def leafm(): return mat('#3f8f2c',.4,coat=.4,vary=.5,vcol='#256018')
def stem(p,q,r=.05): tube([p,((p[0]+q[0])/2+.05,0,(p[2]+q[2])/2),q],r,mat('#5a3d1c',.7))
def leaf(p,rot,s=.4):
    o=ball(p,s,leafm(),(1,.12,.45),rot)
def cherry():
    m=mat('#b30d22',.06,coat=1,sss=.2)
    for x in(-.42,.45): ball((x,0,-.35),.48,m); tube([(x,0,.05),(x*.6,0,.5),(.1,0,.95)],.035,mat('#6a8a2c',.5))
    leaf((.38,0,.88),(0,.4,0))
def straw():
    m=mat('#d8182c',.2,coat=.9,sss=.3); blob([(0,0,.2,1.15),(0,0,-.35,.85),(0,0,-.75,.5)],m,.06); r=random.Random(2)
    for k in range(34):
        z=r.uniform(-.75,.45); a=r.uniform(-1.4,1.4); R=.72*(1-max(0,(-z+.1))*.75); ball((math.sin(a)*R,-math.cos(a)*R,z),.035,mat('#f5d27a',.4),(.7,.7,1.4))
    for k in range(6): a=k/6*2*P; ball((math.cos(a)*.3,math.sin(a)*.3,.72),.3,leafm(),(1,.4,.2),(0,.3,a))
def orange(): ball((0,0,0),.88,mat('#f08a10',.35,coat=.4,sss=.25,bump=.25,bscale=30)); ball((0,-.05,.86),.12,leafm(),(1,1,.4)); leaf((.35,0,.95),(0,.3,0),.38)
def apple(c='#c4141f',v='#e0901c',**k):
    m=mat(c,.12,coat=1,sss=.15,vary=.6,vcol=v,vscale=1.6,**k); blob([(-.28,0,0,1.0),(.28,0,0,1.0),(0,.2,.05,1.0),(0,-.2,.05,1.0),(0,0,-.4,.75)],m,.06); stem((0,0,.55),(.12,0,1.0),.05); leaf((.38,0,.88),(0,.35,0),.36)
def grapes():
    m=mat('#5b2a8c',.12,coat=.8,sss=.4,vary=.4)
    for z,n in((.35,4),(-.0,3),(-.35,3),(-.68,2),(-.95,1)):
        for k in range(n): ball(((k-(n-1)/2)*.42,(-.15 if k%2 else .05),z),.27,m)
    stem((0,0,.6),(.05,0,1.05)); leaf((.35,0,.75),(0,.2,0),.4)
def bell(): m=mat('#e6b03a',.12,1); ball((0,0,.25),.55,m,(1,1,1.1)); cyl((0,0,-.2),.86,.75,m,r2=.5,bev=.03); tor((0,0,-.56),.84,.08,m); ball((0,-.05,-.72),.17,mat('#8a5a1c',.25,1)); tor((0,0,.95),.13,.05,m,(P/2,0,0))
def goldapple(): apple('#f2b21a','#ffd65a',metal=.8)
def skull():
    m=mat('#e9e2cc',.45,coat=.2,bump=.15,bscale=8); d=mat('#0d0a08',.8); ball((0,0,.2),.8,m,(1,.95,.9)); box((0,-.1,-.5),(.8,.8,.5),m,.16)
    for s in(-1,1): ball((s*.32,-.68,.12),.23,d,(1,.5,1.05))
    poly([(-.1,0),(.1,0),(0,.2)],.1,d,.0,(0,-.75,-.25)); 
    for k in range(5): box((-.28+k*.14,-.52,-.62),(.11,.06,.22),m,.03)
def tstool():
    s_=mat('#efe6d2',.6,sss=.3); c=mat('#7a1fa0',.18,coat=.9,sss=.2); cyl((0,0,-.45),.3,.9,s_,r2=.22,bev=.05); ball((0,0,.1),.9,c,(1,1,.62)); r=random.Random(5)
    for k in range(9): a=r.uniform(-1.3,1.3); z=r.uniform(.05,.5); R=.86*math.sqrt(max(0,1-(z/.6)**2)); ball((math.sin(a)*R,-math.cos(a)*R,.1+z*.95),.11,mat('#e6ff8a',.4,emit='#b6ff3a',es=.6),(1,.5,1))
def mush():
    s_=mat('#efe3c8',.6,sss=.3); c=mat('#8a4f22',.25,coat=.5,sss=.2,vary=.5,vcol='#b8763a',vscale=2,bump=.08); blob([(0,0,-.5,.85),(0,0,-.75,.95)],s_,.06); ball((0,0,.2),.98,c,(1,1,.68)); ball((0,0,-.02),.9,s_,(1,1,.2))
def leafp():
    pts=[]
    for k in range(48): a=k/48*2*P; r=.62+.28*math.cos(5*(a-P/2))+.05*math.cos(15*a); pts.append((r*math.cos(a),r*math.sin(a)))
    poly(pts,.1,mat('#d0701a',.4,coat=.4,vary=.7,vcol='#e8b02a',vscale=2),.02); tube([(0,-.08,.4),(0,-.08,-.5),(.1,0,-1.0)],.045,mat('#8a4a14',.5))
def flower():
    m=mat('#ff8a1c',.35,sss=.4,vary=.5,vcol='#ffd23a',vscale=2)
    for k in range(8): a=k/8*2*P; ball((math.cos(a)*.55,0,math.sin(a)*.55+.25),.36,m,(1.25,.3,.62),(0,-a,0))
    ball((0,-.12,.25),.32,mat('#6a3414',.7,bump=.8,bscale=20)); tube([(0,.1,-.1),(.05,.1,-.6),(0,.1,-1.0)],.07,leafm()); leaf((.3,.05,-.7),(0,-.5,0),.34)
for n,f in dict(cherry=cherry,straw=straw,orange=orange,apple=apple,grapes=grapes,bell=bell,gapple=goldapple,skull=skull,tstool=tstool,mush=mush,leafp=leafp,flower=flower).items(): fresh('front'); f(); shot(n,92,92,2.3)
def turnip(): blob([(0,0,-.1,1.1),(0,0,-.5,.7),(0,0,-.85,.35)],mat('#e9dfe8',.35,coat=.4,sss=.3,vary=.9,vcol='#a03a80',vscale=1.4),.06); [tube([(0,0,.5),(x*.4,0,.85),(x,0,1.05)],.09,leafm(),[1,1.3,.3]) for x in(-.55,-.2,.2,.55)]
def carrot(): cyl((0,0,-.25),.02,1.7,mat('#ee7a16',.4,coat=.3,bump=.3,bscale=5),r2=.42,bev=.05); [tube([(0,0,.55),(x*.4,0,.85),(x,0,1.1)],.07,leafm(),[1,1.2,.3]) for x in(-.5,-.2,.15,.45)]
def pumpkin():
    m=mat('#e8761a',.35,coat=.4,sss=.2)
    for k in range(9): a=k/9*2*P; ball((math.cos(a)*.42,math.sin(a)*.42,-.1),.55,m,(1,1,1.1))
    stem((0,0,.45),(.12,0,.9),.1)
def beet(): blob([(0,0,-.1,1.1),(0,0,-.55,.6),(0,0,-.9,.3)],mat('#7a1240',.35,coat=.4,vary=.4),.06); [tube([(0,0,.5),(x*.4,0,.85),(x,0,1.05)],.08,mat('#9a2a50',.4),[1,1,.6]) for x in(-.4,0,.4)]
for n,f in dict(veg0=turnip,veg1=carrot,veg2=pumpkin,veg3=beet).items(): fresh('front'); f(); shot(n,72,72,2.4)
# ---- bubble pop ----
for i,c in enumerate(['#ff3a5e','#ffc21a','#2a92ff','#4fd07a','#a06af0','#ff8a1a']):
    fresh('front',env=1.25,key=1.2); ball((0,0,0),1,mat(c,.0,trans=.9,ior=1.18,coat=1)); ball((0,.2,0),.62,mat(c,.25,emit=c,es=.35,sss=.5)); shot(f'bub{i}',100,100,2.04)
fresh('front'); rock((0,0,0),.93,mat('#80858e',.85,vary=.5,vcol='#565b64',vscale=3,bump=.7,bscale=7),4,.12,5); shot('bub_s',100,100,2.04)
fresh('front'); ball((0,0,-.1),.82,mat('#17181c',.22,.5,coat=1)); cyl((.42,0,.62),.2,.24,mat('#8a6a2a',.3,.9),(0,.6,0)); tube([(.5,0,.72),(.62,0,.9),(.82,0,.86)],.045,mat('#c9b48a',.8)); ball((.84,0,.87),.1,mat('#fff',emit='#ffb02a',es=9)); shot('bub_b',100,100,2.04)
def cannon():
    b=mat('#c98a2a',.16,1,bump=.03,bscale=30); d=mat('#5a3a1c',.4,.8)
    cyl((0,0,.75),.42,2.2,b,r2=.36,bev=.03)
    for z in(-.2,.45,1.1,1.78): tor((0,0,z),.44-.02*z,.07,d if z<1.7 else b)
    ball((0,0,-.35),.55,b)
fresh('front'); cannon(); shot('cannon',72,150,3.3,cy=.6)
fresh('front'); cyl((0,0,-.1),1.5,.7,mat('#5b3a20',.35,coat=.6,vary=.4,vcol='#3c2412',vscale=1.5),(P/2,0,0),.12); cyl((0,-.4,-.1),1.2,.1,mat('#c98a2a',.2,1),(P/2,0,0),.03)
for k in range(8): a=k/8*2*P; ball((1.35*math.cos(a),-.38,-.1+1.35*math.sin(a)),.08,mat('#d9a84a',.2,1))
shot('mount',150,150,3.2)
# ---- capsule drop ----
CP=['#e01e42','#f2ba16','#1f7de0']
for i,c in enumerate(CP):
    for side,rot in(('l',0),('d',P/2),('r',P),('u',-P/2)):
        fresh('front'); m=mat(c,.1,coat=1,sss=.25); cyl((.25,0,0),.86,1.5,m,(0,P/2,0),0); ball((-.13,0,0),.86,m); cyl((.93,0,0),.88,.14,mat('#f6f7fa',.2,coat=1),(0,P/2,0),.02); join_rot((0,rot,0)); shot(f'pill{i}{side}',72,72,2)
    fresh('front'); ball((0,0,0),.86,mat(c,.1,coat=1,sss=.25)); shot(f'pill{i}o',72,72,2)
def virus(c,f):
    r=random.Random(3); m=mat(c,.4,sss=.5,coat=.4,vary=.4,vscale=4,bump=.35,bscale=8); k_=mat(c,.3,coat=.8,vary=.6,vcol='#ffffff',vscale=3); ball((0,0,0),.66,m,(1+.04*f,1,1-.04*f)); n=34; sw=f*.12
    for k in range(n):
        z=1-2*(k+.5)/n; a=k*2.39996+sw; R=math.sqrt(1-z*z); d=Vector((R*math.cos(a),R*math.sin(a),z))
        if d.y>.35: continue
        L=.9+.05*math.sin(k*2+f*2); tube([d*.6,d*L],.045,m); ball(d*L,.105,k_)
    for s in(-1,1): ball((s*.24,-.6,.12),.17,mat('#f4f0e4',.1,coat=1)); ball((s*.22,-.75,.1),.075,mat('#120808',.05,coat=1)); 
    tube([(-.22,-.62,-.2),(0,-.68,-.13 if f==1 else -.3),(.22,-.62,-.2)],.03,mat('#200a0a',.5))
for i,c in enumerate(CP):
    for f in range(3): fresh('front'); virus(c,f); shot(f'virus{i}{f}',80,80,2.1)
def doc(bl):
    sk=mat('#c98d66',.45,sss=.35,sssr=(1,.35,.2)); h=mat('#3a2a1e',.6,bump=.8,bscale=14); w=mat('#f3f5f8',.7,bump=.1,bscale=6); g=mat('#1a1c22',.2,.7); blu=mat('#3c74b8',.7)
    ball((0,0,.45),.78,sk,(.9,.9,1.08)); ball((0,.12,.75),.8,h,(.95,.95,.86)); ball((0,-.7,.3),.12,sk,(.85,1,1.1)); 
    for s in(-1,1):
        ball((s*.7,.02,.4),.16,sk,(.5,.8,1)); 
        if not bl: ball((s*.27,-.62,.5),.115,mat('#f7f7f5',.1,coat=1)); ball((s*.26,-.72,.49),.055,mat('#2a1a10',.05,coat=1))
        else: tube([(s*.38,-.66,.48),(s*.27,-.71,.46),(s*.16,-.68,.48)],.02,h)
        tor((s*.27,-.72,.5),.19,.025,g,(P/2,0,0)); tube([(s*.42,-.68,.72),(s*.27,-.72,.77),(s*.12,-.7,.72)],.035,h); tube([(s*.45,-.68,.52),(s*.68,-.2,.5)],.02,g)
    tube([(-.08,-.76,.52),(0,-.78,.54),(.08,-.76,.52)],.02,g); tube([(-.24,-.63,.02),(0,-.7,-.06),(.24,-.63,.02)],.035,mat('#7a2a22',.5)); tor((0,-.18,.98),.73,.035,g,(.5,0,0),(1,.95,1)); cyl((0,-.93,1.12),.2,.05,mat('#dfe4ec',.08,1),(P/2-.35,0,0))
    ball((0,.1,-1.15),1.15,w,(1.12,.7,.78)); poly([(-.28,0),(.28,0),(0,-.75)],.2,blu,.02,(0,-.68,-.42)); 
    for s in(-1,1): poly([(s*.05,-.75),(s*.45,.12),(s*.62,-.2),(s*.3,-.6)],.12,w,.02,(0,-.78,-.4))
    tube([(-.4,-.6,-.3),(-.38,-.88,-.75),(0,-.95,-1.05),(.38,-.88,-.75),(.4,-.6,-.3)],.045,g); cyl((0,-.98,-1.12),.13,.06,mat('#c9ced8',.15,1),(P/2,0,0))
for b in(0,1): fresh('front',env=1.1); doc(b); shot(f'doc{b}',186,204,3.0,cy=-.05)
print('S3 done')
