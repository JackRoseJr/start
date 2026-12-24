from rl import *
P=math.pi
def fresh(v='front',**k): reset(v,**k)
PP={1:[(0,0)],2:[(-1,1),(1,-1)],3:[(-1,1),(0,0),(1,-1)],4:[(-1,1),(1,1),(-1,-1),(1,-1)],5:[(-1,1),(1,1),(0,0),(-1,-1),(1,-1)],6:[(-1,1),(1,1),(-1,0),(1,0),(-1,-1),(1,-1)]}
SIDE={1:(2,3),2:(1,3),3:(1,2),4:(1,2),5:(1,3),6:(2,3)}
def die(v,col,pc,**k):
    m=mat(col,.12,coat=1,sss=.35,sssr=(1,.8,.6),**k); q=mat(pc,.25,coat=.5); r1=mat('#c01c1c',.25,coat=.5) if pc!='#fff' else q
    bpy.ops.mesh.primitive_cube_add(size=2); o=bpy.context.object; _fin(o,m,True,.34,8)
    def pips(n,M):
        for a,b in PP[n]:
            s=.3 if n==1 else .2; p=ball((0,0,0),s,r1 if n==1 else q); p.matrix_world=M@Matrix.Translation((a*.5,b*.5,1.0))@Matrix.Diagonal((1,1,.18,1))
    from rl import Matrix as Mx
    pips(v,Matrix.Identity(4)); pips(SIDE[v][0],Matrix.Rotation(P/2,4,'X')); pips(SIDE[v][1],Matrix.Rotation(P/2,4,'Y'))
import rl; _fin=rl._fin
for v in range(1,7):
    for n,c,pc in(('d','#f4ead2','#17120e'),('r','#c01c22','#fff')): fresh('top'); die(v,c,pc); tilt(17); shot(f'die_{n}{v}',132,132,2.62,56)
fresh('top'); die(1,'#f4ead2','#17120e'); clear(); m=mat('#f4ead2',.12,coat=1,sss=.35); bpy.ops.mesh.primitive_cube_add(size=2); _fin(bpy.context.object,m,True,.34,8); tilt(17); shot('die_b',132,132,2.62,56)
# ---- mole ----
def mole(m):
    c={'n':'#6a4a34','g':'#e0a828','b':'#2a2c34'}[m[0]]; F=mat(c,.7 if m[0]!='g' else .25,1 if m[0]=='g' else 0,sheen=.7,bump=.7,bscale=16,vary=.4,vscale=4); pk=mat('#e09a90',.4,sss=.5,coat=.3); K=mat('#0a0808',.06,coat=1)
    blob([(0,0,-.5,1.25,.82,.7,1.0),(0,-.1,.35,1.05,.7,.65,.62)],F,.06); ball((0,-.72,.22),.3,mat('#d8b89a' if m[0]!='g' else '#ffe08a',.6,sss=.3),(1.2,1,.75)); ball((0,-1.0,.36),.16,pk,(1.2,.8,.85))
    for s in(-1,1):
        if m[1]=='x': tube([(s*.2,-.72,.7),(s*.44,-.68,.52)],.035,K); tube([(s*.44,-.68,.7),(s*.2,-.74,.52)],.035,K)
        else: ball((s*.31,-.66,.6),.12,K); ball((s*.29,-.77,.65),.03,mat('#fff',emit='#fff',es=3))
        ball((s*.72,-.42,-.55),.26,pk,(.8,1,1)); [cyl((s*.72+(k-1)*.13,-.68,-.42),.045,.22,mat('#f0e6d2',.3),(.35,0,0),r2=.01,bev=0) for k in range(3)]
        for k in(-1,1): tube([(s*.2,-.92,.2+k*.05),(s*.7,-.95,.18+k*.13)],.012,K)
    poly([(-.09,0),(.09,0),(.09,-.2),(-.09,-.2)],.05,mat('#fbf8ee',.2,coat=1),.02,(0,-.98,.1))
for m in('no','nx','go','gx'): fresh('front'); mole(m); shot('mole_'+m,140,150,2.85,cy=-.1)
fresh('top'); R=[(1.0,'#d42a2a'),(.8,'#f4f2ea'),(.6,'#d42a2a'),(.4,'#f4f2ea'),(.2,'#d42a2a')]
for k,(r,c) in enumerate(R): cyl((0,0,.02*k),r,.12,mat(c,.45,coat=.4,bump=.12,bscale=6),bev=.015)
tor((0,0,.0),1.0,.05,mat('#b8bcc6',.2,1)); shot('target',140,140,2.14)
# ---- gems (jewel board) ----
def gem(shape,c,rim):
    import bmesh
    n,ph,sx,sy=shape; me=D.meshes.new('g'); bm=bmesh.new()
    def ring(r,z,o=0): return [bm.verts.new((math.cos(ph+(k+o)/n*2*P)*r*sx,math.sin(ph+(k+o)/n*2*P)*r*sy,z)) for k in range(n)]
    t=ring(.56,.46); m=ring(.82,.26,.5); g=ring(1.0,.04); b=ring(.98,-.04); c0=bm.verts.new((0,0,-.62)); bm.faces.new(t)
    for k in range(n):
        j=(k+1)%n; bm.faces.new((t[k],m[k],t[j])); bm.faces.new((t[k],g[k],m[k])) ; bm.faces.new((t[j],m[k],g[j])); bm.faces.new((m[k],g[k],g[j])); bm.faces.new((g[k],b[k],b[j],g[j])); bm.faces.new((b[k],c0,b[j]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); o=D.objects.new('g',me); bpy.context.scene.collection.objects.link(o)
    M=mat(c,.0,trans=.72,ior=1.75,coat=1,emit=c,es=.18); me.materials.append(M); x=o.modifiers.new('b','BEVEL'); x.width=.015; x.segments=2
G=[((8,P/8,1,1),'#ff1838'),((4,P/4,1.08,1.08),'#1e6cff'),((6,0,1,1),'#17c25a'),((10,0,1,1),'#ffb400'),((3,P/2,1.18,1.12),'#a030f0'),((8,P/8,.8,1.08),'#ff6a10'),((12,0,1,1),'#e8f4ff')]
for i,(s,c) in enumerate(G): fresh('top',env=1.5,key=1.6); gem(s,c,0); shot(f'gem{i}',120,120,2.2,96)
# ---- pegs, marbles, misc ----
MC=['#e02a3a','#1f7de0','#27a85a','#f2b81a','#8a4fd8','#f07a18','#1fb8c4','#e86aa8']
for i,c in enumerate(MC): fresh('top'); ball((0,0,0),1,mat(c,.04,coat=1,sss=.3,trans=.3)); shot(f'marb{i}',84,84,2.08)
fresh('top'); ball((0,0,0),1,mat('#b8762e',.2,coat=.9,vary=.5,vcol='#7a4418',vscale=1.6)); shot('peg',84,84,2.08)
fresh('top'); ball((0,0,0),.72,mat('#17181c',.25,.6,coat=1))
for k in range(12):
    z=1-2*(k+.5)/12; a=k*2.4; R=math.sqrt(1-z*z); d=Vector((R*math.cos(a),R*math.sin(a),z)); 
    if d.z>-.3: c=cyl((0,0,0),.09,.26,mat('#3a3d46',.3,.9)); c.matrix_world=Matrix.Translation(d*.8)@d.to_track_quat('Z','Y').to_matrix().to_4x4()
shot('mine',84,84,2.1)
fresh('front'); cyl((0,0,0),.05,2.6,mat('#d7dce6',.2,1)); poly([(0,1.2),(1.1,.75),(0,.3)],.05,mat('#e0261c',.6,sheen=.4),.01,(.03,0,0)); cyl((0,0,-1.2),.5,.14,mat('#6a4a2c',.5),bev=.05); shot('pin',84,84,2.8,cx=.25)
fresh('front'); 
def bulb(on):
    ball((0,0,.25),.72,mat('#fff6dc' if on else '#c9ced8',.02,trans=.0 if on else .85,coat=1,emit='#ffc24a' if on else None,es=2.6)); cyl((0,0,-.45),.42,.5,mat('#fff6dc' if on else '#c9ced8',.05,trans=.3,coat=1,emit='#ffb030' if on else None,es=1.2),r2=.62,bev=0); cyl((0,0,-.85),.36,.42,mat('#c98a2a',.2,1))
    for k in range(3): tor((0,0,-.74-k*.12),.36,.04,mat('#e0ae4a',.18,1))
    ball((0,0,-1.1),.18,mat('#222',.4))
bulb(1); shot('bulb1',92,92,2.5,cy=-.1); fresh('front'); bulb(0); shot('bulb0',92,92,2.5,cy=-.1)
def cratetop(g):
    w=mat('#c08a4a' if not g else '#7fae4a',.55,tex=SURF+'oak_c.webp',texscale=.5,bump=.25,bscale=5); f=mat('#8a5a2a' if not g else '#4a7a2a',.5,tex=SURF+'oak_c.webp',texscale=.6,bump=.2); n=mat('#d7dce6',.2,1); box((0,0,0),(1.86,1.86,1),w,.04)
    for s in(-1,1): box((0,s*.8,.5),(1.92,.3,.2),f,.04); box((s*.8,0,.5),(.3,1.92,.22),f,.04)
    o=box((0,0,.48),(2.1,.26,.12),f,.03,(0,0,P/4))
    for x in(-.8,.8):
        for y in(-.8,.8): ball((x,y,.62),.07,n)
for g in(0,1): fresh('top'); cratetop(g); shot(f'crate{g}',100,100,2.05)
def worker():
    o=mat('#e8681a',.55,bump=.2,bscale=14); y=mat('#f4c81a',.15,coat=1); sk=mat('#c98d66',.45,sss=.3); b=mat('#2f4f7a',.7); r=mat('#e8ecd8',.3,emit='#e8ffb0',es=.3)
    blob([(0,0,0,1,.85,.52,.5),(-.55,0,0,.6,.42,.42,.4),(.55,0,0,.6,.42,.42,.4)],o,.06); 
    for s in(-1,1): tube([(s*.72,.05,0),(s*.8,.42,.0),(s*.5,.78,0)],.18,o); ball((s*.45,.86,0),.18,sk); box((s*.34,0,.46),(.12,.95,.06),r,.02)
    ball((0,.0,.55),.5,y,(1,1.08,.8)); ball((0,.38,.5),.36,y,(1.1,.75,.3)); box((0,0,.94),(.12,.8,.06),y,.03)
fresh('top'); worker(); shot('worker',100,100,2.35)
fresh('top'); cyl((0,0,0),.75,.1,mat('#c98a2a',.2,1),bev=.03); cyl((0,0,.06),.55,.1,mat('#1c1f26',.4),bev=.02); ball((0,0,.08),.3,mat('#7dffb0',.1,emit='#3dff90',es=2.2),(1,1,.5)); shot('goal',84,84,2.05)
def horse():pass
for n,c,h in(('kball','#f4f2ea',0),): fresh('front'); ball((0,0,0),1,mat(c,.1,coat=1)); shot(n,88,88,2.06)
print('S5b done')
