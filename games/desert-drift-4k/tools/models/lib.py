import bpy, bmesh, math, os, sys, random
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import addon_utils
V=Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    addon_utils.enable('cycles',default_set=True); addon_utils.enable('io_scene_gltf2',default_set=True)
COL={'paint':(.8,.12,.05),'paint2':(.9,.6,.13),'glass':(.02,.025,.03),'trim':(.02,.02,.022),'metal':(.55,.55,.56),'dark':(.05,.05,.055),'tyre':(.025,.024,.023),'rim':(.35,.35,.37),'head':(1,.95,.85),'tail':(.6,.02,.01),'cloth':(.12,.12,.13),'suit':(.5,.5,.52),'helmet':(.85,.85,.85),'visor':(.02,.02,.03),'cage':(.7,.68,.63),'hot':(.25,.2,.17),'amber':(.9,.4,.05),'disc':(.4,.4,.4),'caliper':(.7,.05,.03)}
RM={'paint':(.35,.0),'paint2':(.4,0),'glass':(.05,0),'trim':(.55,0),'metal':(.3,1),'dark':(.6,.2),'tyre':(.85,0),'rim':(.35,.9),'cloth':(.9,0),'suit':(.8,0),'helmet':(.2,0),'visor':(.05,.3),'cage':(.4,.1),'hot':(.45,.9),'disc':(.4,.9),'caliper':(.4,.0)}
def mat(n):
    m=bpy.data.materials.get(n)
    if m: return m
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*COL.get(n,(.5,.5,.5)),1); r=RM.get(n,(.5,0)); b.inputs['Roughness'].default_value=r[0]; b.inputs['Metallic'].default_value=r[1]
    if n in('paint','paint2','helmet'): b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.05
    if n in('head',): b.inputs['Emission Color'].default_value=(1,.95,.85,1); b.inputs['Emission Strength'].default_value=1.5
    if n in('tail',): b.inputs['Emission Color'].default_value=(1,.02,.01,1); b.inputs['Emission Strength'].default_value=.6
    return m
def link(o):
    bpy.context.scene.collection.objects.link(o); return o
def fin(bm,name,m,smooth=True,angle=None):
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=link(bpy.data.objects.new(name,me))
    if m and not me.materials: 
        for k in ([m] if isinstance(m,str) else m): me.materials.append(mat(k))
    if smooth:
        for p in me.polygons: p.use_smooth=True
    if angle is not None: sharp(o,angle)
    return o
def sharp(o,deg):
    me=o.data; bm=bmesh.new(); bm.from_mesh(me)
    for e in bm.edges:
        if len(e.link_faces)==2: e.smooth = e.calc_face_angle(0)<math.radians(deg)
    bm.to_mesh(me); bm.free()
def active(o):
    for x in bpy.context.selected_objects: x.select_set(False)
    bpy.context.view_layer.objects.active=o; o.select_set(True)
def apply(o):
    active(o)
    for m in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=m.name)
def subsurf(o,l=2,do=True):
    m=o.modifiers.new('s','SUBSURF'); m.levels=l; m.render_levels=l
    if do: apply(o)
    return o
def mirror(pts): return [V((p[0],-p[1],p[2])) for p in pts]
# --- tubes
def smoothpath(pts,n=6,closed=False):
    P=[V(p) for p in pts]; out=[]; N=len(P); segs=N if closed else N-1
    for i in range(segs):
        p1=P[i]; p2=P[(i+1)%N]; p0=P[(i-1)%N] if closed or i>0 else p1-(p2-p1); p3=P[(i+2)%N] if closed or i+2<N else p2+(p2-p1)
        for k in range(n):
            t=k/n; t2=t*t; t3=t2*t
            out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t2+(-p0+3*p1-3*p2+p3)*t3))
    if not closed: out.append(P[-1])
    return out
def bendpath(pts,r=.08,n=4):
    """straight tubes with rounded bends"""
    P=[V(p) for p in pts]; out=[P[0]]
    for i in range(1,len(P)-1):
        a,b,c=P[i-1],P[i],P[i+1]; d1=(a-b); d2=(c-b); q=min(r,d1.length*.45,d2.length*.45); s=b+d1.normalized()*q; e=b+d2.normalized()*q
        for k in range(n+1):
            t=k/n; out.append((1-t)**2*s+2*t*(1-t)*b+t*t*e)
    out.append(P[-1]); return out
def tube(pts,r,m,name='tube',seg=10,closed=False,cap=True,radii=None):
    P=[V(p) for p in pts]; bm=bmesh.new(); rings=[]; N=len(P); prev=None
    for i,p in enumerate(P):
        if closed: t=(P[(i+1)%N]-P[i-1]).normalized()
        else: t=(P[min(i+1,N-1)]-P[max(i-1,0)]).normalized()
        if prev is None:
            up=V((0,0,1)) if abs(t.z)<.9 else V((1,0,0)); u=t.cross(up).normalized()
        else: u=(prev-t*prev.dot(t)).normalized()
        prev=u; w=t.cross(u); rr=radii[i] if radii else r
        rings.append([bm.verts.new(p+(u*math.cos(a)+w*math.sin(a))*rr) for a in [2*math.pi*k/seg for k in range(seg)]])
    for i in range(N if closed else N-1):
        A=rings[i]; B=rings[(i+1)%N]
        for k in range(seg): bm.faces.new((A[k],B[k],B[(k+1)%seg],A[(k+1)%seg]))
    if cap and not closed: bm.faces.new(rings[0]); bm.faces.new(rings[-1][::-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return fin(bm,name,m,True,50)
def sym(f,pts,*a,**k):
    return [f(pts,*a,**k), f([(p[0],-p[1],p[2]) for p in pts],*a,**k)]
def box(c,s,m,bev=.01,rot=(0,0,0),name='box',seg=2):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=s,verts=bm.verts)
    if bev>0: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,min(s)*.45),segments=seg,profile=.5,affect='EDGES')
    M=Matrix.Translation(V(c))@Euler(rot).to_matrix().to_4x4(); bmesh.ops.transform(bm,matrix=M,verts=bm.verts); return fin(bm,name,m,True,40)
def cyl(a,b,r,m,seg=24,bev=0,r2=None,name='cyl'):
    a=V(a); b=V(b); d=b-a; bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=d.length)
    if bev>0: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and e.calc_face_angle(0)>.9],offset=bev,segments=2,affect='EDGES')
    M=Matrix.Translation((a+b)/2)@d.to_track_quat('Z','Y').to_matrix().to_4x4(); bmesh.ops.transform(bm,matrix=M,verts=bm.verts); return fin(bm,name,m,True,40)
def ball(c,s,m,sub=3,rot=(0,0,0),name='ball'):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=1); M=Matrix.Translation(V(c))@Euler(rot).to_matrix().to_4x4()@Matrix.Diagonal((*s,1)); bmesh.ops.transform(bm,matrix=M,verts=bm.verts); return fin(bm,name,m)
def revolve(prof,m,seg=48,name='rev',axis='y',c=(0,0,0),mats=None,closed=False):
    """prof: (radius, offset along axis)"""
    bm=bmesh.new(); R=[]
    for k in range(seg):
        a=2*math.pi*k/seg; ca,sa=math.cos(a),math.sin(a); R.append([bm.verts.new((r*ca+c[0],o+c[1],r*sa+c[2]) if axis=='y' else ((o+c[0],r*ca+c[1],r*sa+c[2]) if axis=='x' else (r*ca+c[0],r*sa+c[1],o+c[2]))) for r,o in prof])
    n=len(prof)
    for k in range(seg):
        A=R[k];B=R[(k+1)%seg]
        for i in range(n if closed else n-1):
            f=bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i]))
            if mats: f.material_index=mats[i]
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return fin(bm,name,m,True,35)
def loft(stations,m,name='loft',crease=None,capf=True,capb=True,mirror=True,half=True):
    """stations: [(x,[(y,z)...half profile bottom->top])]; mirrored across y"""
    bm=bmesh.new(); cl=bm.edges.layers.float.new('crease_edge'); R=[]
    for x,pr in stations:
        L=[]
        for y,z in pr: L.append(bm.verts.new((x if not isinstance(x,(list,tuple)) else x[len(L)],y,z)))
        if mirror:
            Mi=[]
            for i,(y,z) in enumerate(pr):
                Mi.append(L[i] if abs(y)<1e-6 else bm.verts.new((L[i].co.x,-y,z)))
            ring=L+[v for v in Mi[::-1] if v not in L]
        else: ring=L
        R.append(ring)
    n=len(R[0]); np=len(stations[0][1])
    for i in range(len(R)-1):
        for k in range(n if mirror else n-1):
            f=bm.faces.new((R[i][k],R[i][(k+1)%n],R[i+1][(k+1)%n],R[i+1][k]))
    if crease:
        for i in range(len(R)-1):
            for k in range(n):
                kk=k if k<np else n-k   # mirror index approx
                if kk in crease:
                    e=bm.edges.get((R[i][k],R[i+1][k]))
                    if e: e[cl]=crease[kk]
    def cap(r):
        # grid cap between two halves
        L=r[:np]; Rr=[r[0]]+r[np:][::-1] if abs(stations[0][1][0][0])<1e-6 else r[np:][::-1]
        if abs(stations[0][1][-1][0])<1e-6: Rr=Rr+[r[np-1]]
        for k in range(np-1):
            vs=[L[k],L[k+1],Rr[k+1],Rr[k]]; u=[]; [u.append(v) for v in vs if v not in u]
            if len(u)>=3:
                try: bm.faces.new(u)
                except ValueError: pass
    if capf: cap(R[0])
    if capb: cap(R[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return fin(bm,name,m)
def boolean(o,cut,op='DIFFERENCE',solver='EXACT'):
    m=o.modifiers.new('b','BOOLEAN'); m.operation=op; m.solver=solver; m.object=cut; m.material_mode='TRANSFER' if hasattr(m,'material_mode') else m.material_mode
    apply(o); bpy.data.objects.remove(cut); return o
def join(objs,name):
    objs=[o for o in objs if o]
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.join(); o=bpy.context.view_layer.objects.active; o.name=name; return o
def flat(l):
    out=[]
    for x in l: out+= flat(x) if isinstance(x,(list,tuple)) else [x]
    return out
def solid(o,t,off=-1):
    m=o.modifiers.new('so','SOLIDIFY'); m.thickness=t; m.offset=off; apply(o); return o
def bevelmod(o,w,seg=2,ang=40):
    m=o.modifiers.new('bv','BEVEL'); m.width=w; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(ang); apply(o); return o
def panel(pts,m,name='panel',sub=2,thick=.012,crease=0):
    """grid of points rows x cols -> smooth panel"""
    bm=bmesh.new(); G=[[bm.verts.new(p) for p in r] for r in pts]
    for i in range(len(G)-1):
        for k in range(len(G[0])-1): bm.faces.new((G[i][k],G[i+1][k],G[i+1][k+1],G[i][k+1]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=fin(bm,name,m)
    if sub: subsurf(o,sub)
    if thick: solid(o,thick); sharp(o,50)
    return o
def coil(a,b,r,wire,turns,m,seg=6):
    a=V(a);b=V(b);d=(b-a); t=d.normalized(); u=t.cross(V((1,0,0)) if abs(t.x)<.9 else V((0,1,0))).normalized(); w=t.cross(u); n=int(turns*12)
    return tube([a+d*(k/n)+(u*math.cos(2*math.pi*k/12)+w*math.sin(2*math.pi*k/12))*r for k in range(n+1)],wire,m,'coil',seg)
def shock(a,b,m='paint2',r=.045):
    a=V(a);b=V(b); d=b-a
    return [cyl(a,a+d*.62,r*.55,'metal',12),cyl(a+d*.5,b,r*.32,'metal',10),coil(a+d*.12,a+d*.93,r,r*.17,7,m),cyl(a+d*.08,a+d*.12,r*1.15,'dark',14),cyl(a+d*.93,a+d*.97,r*1.15,'dark',14)]
def strip(surf,pts,w,m,off=.0012,name='gap',proj=(0,1,0),n=5):
    """dark ribbon laid on a surface along a projected path (a shut line)"""
    dg=bpy.context.evaluated_depsgraph_get(); bvh=BVHTree.FromObject(surf,dg); P=[]
    path=smoothpath(pts,n)
    for p in path:
        d=V(proj) if not callable(proj) else V(proj(p)); h=bvh.ray_cast(p+d*3,-d); 
        if h[0] is not None: P.append((h[0],h[1]))
    bm=bmesh.new(); last=None
    for i,(p,nn) in enumerate(P):
        t=(P[min(i+1,len(P)-1)][0]-P[max(i-1,0)][0]); 
        if t.length<1e-6: continue
        s=t.normalized().cross(nn).normalized()*w*.5; a=bm.verts.new(p+nn*off+s); b=bm.verts.new(p+nn*off-s)
        if last and (last[2]-p).length<.25: bm.faces.new((last[0],last[1],b,a))
        last=(a,b,p)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    o=fin(bm,name,m)
    # make normals agree with the surface
    me=o.data
    if len(me.polygons):
        c=sum((bvh.find_nearest(p.center)[1].dot(p.normal) for p in me.polygons))
        if c<0: me.flip_normals()
    return o
def snap(surf,p,d):
    dg=bpy.context.evaluated_depsgraph_get(); bvh=BVHTree.FromObject(surf,dg); d=V(d).normalized(); h=bvh.ray_cast(V(p)+d*3,-d); return (h[0],h[1]) if h[0] is not None else (V(p),d)
# --- wheels. axis y, outer face +y
def wheel(R,W,rimR,kind,style,name='wheel'):
    o=[]; hw=W/2; seg=60
    side=.012
    prof=[(rimR,-hw*.80),(rimR+.012,-hw*.92),(rimR+(R-rimR)*.45,-hw*1.0),(R-.035,-hw*.97),(R-.012,-hw*.86),(R-.004 if kind!='paddle' else R-.03,-hw*.5),(R if kind!='paddle' else R-.028,0),(R-.004 if kind!='paddle' else R-.03,hw*.5),(R-.012,hw*.86),(R-.035,hw*.97),(rimR+(R-rimR)*.45,hw*1.0),(rimR+.012,hw*.92),(rimR,hw*.80)]
    o.append(revolve(prof,'tyre',seg,'tyre'))
    # raised rings on sidewall
    for s in (-1,1):
        o.append(revolve([(rimR+(R-rimR)*.62,s*(hw*1.0-.004)),(rimR+(R-rimR)*.62+.003,s*(hw*1.0+.003)),(rimR+(R-rimR)*.70,s*(hw*.995+.003)),(rimR+(R-rimR)*.70+.003,s*(hw*.99-.004))],'tyre',seg,'ring'))
    def block(a,y,lx,ly,h,skew=0,base=None,dr=0):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
        for v in bm.verts:
            t=.86 if v.co.z>0 else 1; v.co=V((v.co.x*lx*t+v.co.y*skew,v.co.y*ly*t,v.co.z*h))
        rr=(base or R)+h*.5-.006+dr; M=Euler((0,-a,0)).to_matrix().to_4x4()@Matrix.Translation((0,y,rr))
        bmesh.ops.transform(bm,matrix=M,verts=bm.verts); return bm
    allb=bmesh.new(); tmp=bpy.data.meshes.new('t')
    def add(bm): bm.to_mesh(tmp); bm.free(); allb.from_mesh(tmp)
    if kind=='at':   # chunky all terrain
        n=26
        for i in range(n):
            a=2*math.pi*i/n
            for s in (-1,1):
                add(block(a+(.5*2*math.pi/n if s>0 else 0),s*hw*.74,R*.155,hw*.42,.022,s*.12)); add(block(a+(.25 if s>0 else .75)*2*math.pi/n,s*hw*.24,R*.13,hw*.36,.022,-s*.28))
                add(block(a+(.5*2*math.pi/n if s>0 else 0),s*hw*.985,R*.13,.022,.07,0,R-.075))
    elif kind=='rally':
        n=34
        for i in range(n):
            a=2*math.pi*i/n
            for s in (-1,1):
                add(block(a+(.5*2*math.pi/n if s>0 else 0),s*hw*.72,R*.12,hw*.44,.013,s*.1)); add(block(a+(.25 if s>0 else .75)*2*math.pi/n,s*hw*.23,R*.12,hw*.34,.013,-s*.22))
    elif kind=='paddle':
        n=16
        for i in range(n):
            a=2*math.pi*i/n; bm=bmesh.new()
            for s in (-1,1):
                bmb=block(a,s*hw*.42,.02,hw*.86,.055,s*.22,R-.032); add(bmb)
            bm.free()
    elif kind=='rib':
        for y in (-.45,0,.45): o.append(revolve([(R-.012,y*hw*1.4-.016),(R+.012,y*hw*1.4-.011),(R+.012,y*hw*1.4+.011),(R-.012,y*hw*1.4+.016)],'tyre',seg,'rib'))
    if len(allb.verts): o.append(fin(allb,'tread','tyre',True,30))
    # rim barrel
    o.append(revolve([(rimR-.028,-hw*.82),(rimR+.008,-hw*.86),(rimR+.010,-hw*.78),(rimR-.012,-hw*.70),(rimR-.03,-hw*.3),(rimR-.03,hw*.35),(rimR-.010,hw*.70),(rimR+.010,hw*.78),(rimR+.008,hw*.88),(rimR-.02,hw*.88)],'rim',seg,'barrel'))
    face=hw*.52
    if style=='bead':   # beadlock ring + 8 windows
        o.append(revolve([(rimR-.035,hw*.84),(rimR-.034,hw*.93),(rimR+.016,hw*.93),(rimR+.018,hw*.84)],'paint2',seg,'bead'))
        bolts=[cyl((math.cos(a)*(rimR-.008),hw*.92,math.sin(a)*(rimR-.008)),(math.cos(a)*(rimR-.008),hw*.92+.010,math.sin(a)*(rimR-.008)),.006,'metal',6) for a in [2*math.pi*k/20 for k in range(20)]]; o+=bolts
        ns=8
    elif style=='five': ns=5
    else: ns=10
    hub=rimR*.3
    for i in range(ns):
        a=2*math.pi*i/ns
        splits=[-1,1] if style=='five' else [0]
        for sp in splits:
            bm=bmesh.new(); w0=(.05 if style=='bead' else .034 if style=='five' else .026); 
            pts=[(hub*.7,face-.01),(rimR*.55,face-.022 if style!='bead' else face-.045),(rimR-.02,face+ (.03 if style!='bead' else .02))]
            rings=[]
            for j,(r,y) in enumerate(pts):
                ww=w0*(1.15 if j==0 else .8 if j==1 else 1.1); aa=a+sp*(.10+.14*(j/2)) ; c=V((math.cos(aa)*r,y,math.sin(aa)*r)); t=V((-math.sin(aa),0,math.cos(aa)))
                rings.append([bm.verts.new(c+t*ww*.5+V((0,-.012,0))),bm.verts.new(c+t*ww*.32+V((0,.010,0))),bm.verts.new(c-t*ww*.32+V((0,.010,0))),bm.verts.new(c-t*ww*.5+V((0,-.012,0))),bm.verts.new(c-t*ww*.45+V((0,-.035,0))),bm.verts.new(c+t*ww*.45+V((0,-.035,0)))])
            for j in range(2):
                for k in range(6): bm.faces.new((rings[j][k],rings[j+1][k],rings[j+1][(k+1)%6],rings[j][(k+1)%6]))
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces); s=fin(bm,'spoke','rim'); subsurf(s,1); o.append(s)
    o.append(revolve([(0,face+.022),(hub*.42,face+.020),(hub*.5,face+.006),(hub*.95,face),(hub*1.02,face-.02),(hub*.9,face-.05)],'rim',32,'hub'))
    o.append(revolve([(0,face+.034),(hub*.32,face+.032),(hub*.36,face+.02)],'paint2' if style!='ten' else 'dark',24,'cap'))
    for k in range(5):
        a=2*math.pi*k/5+.3; o.append(cyl((math.cos(a)*hub*.7,face-.005,math.sin(a)*hub*.7),(math.cos(a)*hub*.7,face+.016,math.sin(a)*hub*.7),.010,'metal',6))
    # brake disc
    o.append(revolve([(rimR*.35,-.01),(rimR*.36,.006),(rimR*.80,.006),(rimR*.80,-.012),(rimR*.35,-.012)],'disc',40,'disc'))
    return join(o,name)
def caliper(c,R): 
    return box((c[0]-R*.62,c[1],c[2]+R*.05),(.07,.07,.17),'caliper',.018,name='cal')
def driver(c,wheelpos,lean=.35,scale=1,helmet='helmet'):
    """seated driver; c = hip point"""
    c=V(c); o=[]; s=scale; f=V((1,0,0)); 
    chest=c+V((-math.sin(lean)*.42,0,math.cos(lean)*.42))*s; neck=c+V((-math.sin(lean)*.56,0,math.cos(lean)*.58))*s; head=neck+V((.03,0,.13))*s
    tor=loft([( [c.x+dx for dx in [0]*5],[(0,0)]*5)],'suit') if False else None
    pts=[(c+V((-.02,0,-.03))*s,.16*s),(c+V((-.05,0,.14))*s,.165*s),(chest,.185*s),(chest+V((-.02,0,.1))*s,.17*s),(neck,.07*s)]
    t=tube([p for p,_ in pts],.1,'suit','torso',14,radii=[r for _,r in pts]); 
    for v in t.data.vertices: v.co.y=c.y+(v.co.y-c.y)*1.18
    subsurf(t,1); o.append(t)
    o.append(ball(head,(.135*s,.118*s,.135*s),helmet,3)); o.append(ball(head+V((-.03,0,-.05))*s,(.118*s,.11*s,.10*s),helmet,3))
    # chin bar and visor
    o.append(tube([head+V((math.cos(a)*.135,math.sin(a)*.112,-.07))*s for a in [math.radians(x) for x in range(-80,81,16)]],.028*s,helmet,'chin',8))
    vz=[]
    for zz in (-.035,.0,.035,.055): vz.append([head+V((math.cos(a)*(.139-.25*max(0,zz)),math.sin(a)*(.122-.2*max(0,zz)),zz))*s for a in [math.radians(x) for x in range(-66,67,12)]])
    o.append(panel(vz,'visor','visor',1,.004))
    w=V(wheelpos)
    for sd in (-1,1):
        sh=chest+V((.02,sd*.2,.09))*s; hand=w+V((-.02,sd*.15,.03)); el=(sh+hand)/2+V((-.03,sd*.10,-.12))*s
        o.append(tube(smoothpath([sh,el,hand],5),.05,'suit','arm',10,radii=[.062*s,.06*s,.057*s,.053*s,.05*s,.048*s,.047*s,.044*s,.042*s,.038*s,.036*s])); o.append(ball(hand,(.045*s,.04*s,.05*s),'dark',2))
        hip=c+V((.02,sd*.1,-.02))*s; kn=c+V((.42,sd*.13,.12))*s; ft=c+V((.80,sd*.10,-.13))*s
        o.append(tube([hip,(hip+kn)/2,kn,(kn+ft)/2,ft],.07,'suit','leg',10,radii=[.085*s,.08*s,.066*s,.055*s,.045*s])); o.append(box(ft+V((.03,0,-.02))*s,(.24*s,.09*s,.09*s),'dark',.03))
    return o
def steering(c,tilt=.5,r=.17):
    c=V(c); n=V((math.cos(tilt),0,-math.sin(tilt)))*-1; u=V((0,1,0)); w=n.cross(u); P=[c+(u*math.cos(a)+w*math.sin(a))*r for a in [2*math.pi*k/28 for k in range(28)]]
    o=[tube(P,.014,'dark','sw',8,closed=True),cyl(c-n*.0,c-n*.35,.018,'metal',10),cyl(c+n*.012,c-n*.02,.05,'dark',18)]
    for a in (0,math.pi,1.5*math.pi): o.append(tube([c,c+(u*math.cos(a)+w*math.sin(a))*r],.011,'metal','sp',8))
    return o
def seat(c,m='cloth',s=1.,lean=.3):
    c=V(c); back=[]; 
    P=[(.30,.0),(.12,-.05),(-.06,-.02),(-.14,.14),(-.22,.36),(-.30,.58),(-.33,.74)]
    rows=[]
    for i,(x,z) in enumerate(P):
        w=[.25,.26,.25,.27,.28,.24,.15][i]*s; sd=[.05,.08,.09,.11,.12,.08,.02][i]; nx=[0,0,.3,.9,.95,.95,.95][i]; nz=[1,1,.8,.35,.25,.25,.25][i]
        rows.append([c+V((x*s+sd*nx,-w,z*s+sd*nz)),c+V((x*s+sd*nx*.55,-w*.86,z*s+sd*nz*.55)),c+V((x*s,-w*.5,z*s)),c+V((x*s,0,z*s)),c+V((x*s,w*.5,z*s)),c+V((x*s+sd*nx*.55,w*.86,z*s+sd*nz*.55)),c+V((x*s+sd*nx,w,z*s+sd*nz))])
    return [panel(rows,m,'seat',2,.05)]
def lamp(c,r,d=(1,0,0),m='head',shell='dark',depth=.06):
    c=V(c); d=V(d).normalized()
    return [cyl(c-d*depth,c,r,shell,24,.006),cyl(c-d*.002,c+d*.006,r*.86,m,24),cyl(c-d*depth*1.0,c-d*depth*1.5,r*.8,shell,20,r2=r*.4)]
# --- ambient occlusion into vertex colours, whole car on a ground plane
def bake_ao(objs,ground=0.0,samples=96,dist=1.2,extra=()):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.device='CPU'
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,ground)); pl=bpy.context.object
    if not sc.world: sc.world=bpy.data.worlds.new('w')
    sc.world.light_settings.distance=dist
    for o in objs:
        me=o.data; 
        for a in list(me.color_attributes): me.color_attributes.remove(a)
        ca=me.color_attributes.new('Color','BYTE_COLOR','CORNER'); me.color_attributes.active_color=ca; me.color_attributes.render_color_index=0
        active(o); sc.render.bake.target='VERTEX_COLORS'; bpy.ops.object.bake(type='AO')
    bpy.data.objects.remove(pl)
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
def shots(prefix,views=None,res=(720,420),samples=28,ground=0,sel=None,lens=55,target=(0,0,.6)):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.render.resolution_x,sc.render.resolution_y=res
    sc.view_settings.view_transform='AgX'
    w=bpy.data.worlds.get('pv') or bpy.data.worlds.new('pv'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground'); 
    out=nt.nodes.get('World Output') or nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(bg.outputs[0],out.inputs[0])
    sky=nt.nodes.new('ShaderNodeTexSky'); 
    try: sky.sky_type='MULTIPLE_SCATTERING'
    except Exception: pass
    sky.sun_elevation=math.radians(38); sky.sun_rotation=math.radians(230); nt.links.new(sky.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.055
    bpy.ops.mesh.primitive_plane_add(size=80,location=(0,0,ground)); pl=bpy.context.object; g=bpy.data.materials.get('ground') or bpy.data.materials.new('ground'); g.use_nodes=True; g.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.5,.36,.22,1); g.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.95; pl.data.materials.append(g)
    cam=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',cam)); sc.camera=co; cam.lens=lens
    views=views or {'fq':(4.6,-4.2,1.9),'side':(0.0,-6.4,1.1),'rq':(-4.8,-3.9,2.3),'front':(6.2,0,1.2)}
    for k,p in views.items():
        co.location=p; d=V(target)-V(p); co.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); sc.render.filepath=f'{prefix}_{k}.png'; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(pl); bpy.data.objects.remove(co)
def export(path,objs,lod=.28,lodw=.3):
    out=list(objs)
    for o in objs:
        r=lod if o.name=='body' else lodw
        if not r: continue
        c=o.copy(); c.data=o.data.copy(); link(c); c.name=o.name+'_lod'; c.data.name=c.name; m=c.modifiers.new('d','DECIMATE'); m.ratio=r; m.use_collapse_triangulate=True; apply(c); out.append(c)
    objs=out
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path,use_selection=True,export_format='GLB',export_apply=True,export_materials='EXPORT',export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_yup=True,export_tangents=False,export_texcoords=False,export_animations=False)
# --- car body loft with named rows/stations
def shell(stations,mat_of,mats,crease_row={},crease_st={},insets=(),sub=2,name='shell',crease_edge=None):
    """stations [(x or [x per row], [(y,z)...bottom centre -> top centre])]. mat_of(i,k)->index into mats, i station gap, k row gap (0..rows-2)"""
    bm=bmesh.new(); cl=bm.edges.layers.float.new('crease_edge'); cv=bm.verts.layers.float.new('crease_vert'); np=len(stations[0][1]); R=[]
    for x,pr in stations:
        assert len(pr)==np,(x,len(pr),np)
        L=[bm.verts.new((x[j] if isinstance(x,(list,tuple)) else x,y,z)) for j,(y,z) in enumerate(pr)]
        Mi=[L[0]]+[bm.verts.new((v.co.x,-v.co.y,v.co.z)) for v in L[1:-1]]+[L[-1]]
        R.append((L,Mi))
    tag={}
    for i in range(len(R)-1):
        for s in (0,1):
            A=R[i][s];B=R[i+1][s]
            for k in range(np-1):
                f=bm.faces.new((A[k],B[k],B[k+1],A[k+1]) if s==0 else (A[k],A[k+1],B[k+1],B[k])); f.material_index=mat_of(i,k); tag[(i,k,s)]=f
    for r,sgn in ((R[0],1),(R[-1],-1)):
        for k in range(np-1):
            vs=[r[0][k],r[0][k+1],r[1][k+1],r[1][k]]; u=[]; [u.append(v) for v in vs if v not in u]
            f=bm.faces.new(u if sgn>0 else u[::-1]); f.material_index=mat_of(-1 if sgn>0 else len(R)-1,k)
    def setc(a,b,c):
        e=bm.edges.get((a,b))
        if e: e[cl]=max(e[cl],c)
    for k,c in crease_row.items():
        for i in range(len(R)-1):
            cc=c(i) if callable(c) else c
            for s in (0,1): setc(R[i][s][k],R[i+1][s][k],cc)
    for i,c in crease_st.items():
        for k in range(np-1):
            for s in (0,1): setc(R[i][s][k],R[i][s][k+1],c)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    for keys,t,d,mi in insets:   # window openings: rubber edge, glass set in
        for s in (0,1):
            fs=[tag[(i,k,s)] for i,k in keys if (i,k,s) in tag]
            if keys_center(keys,np) and s==1: continue
            if keys_center(keys,np): fs+= [tag[(i,k,1)] for i,k in keys]
            r=bmesh.ops.inset_region(bm,faces=fs,thickness=t,depth=-d,use_even_offset=True)
            for f in r['faces']: f.material_index=mi
            fset=set(fs); ring=set(r['faces'])
            for f in fs:
                for v in f.verts:
                    if sum(1 for q in v.link_faces if q in fset)==1:
                        v[cv]=.72
                        for e in v.link_edges:
                            u=e.other_vert(v)
                            if not any(q in fset for q in e.link_faces) and all(q in ring for q in e.link_faces): u[cv]=.62
            for f in fs:
                for e in f.edges:
                    if any(q not in fset for q in e.link_faces): e[cl]=.8
            for f in r['faces']:
                for e in f.edges:
                    if any((q not in fset and q not in r['faces']) for q in e.link_faces): e[cl]=.8
    o=fin(bm,name,mats); 
    if sub: subsurf(o,sub)
    return o
def keys_center(keys,np): return any(k==np-2 for _,k in keys)
def arch(body,x,z,r,m='dark',depth=.46,wid=2.0,square=0):
    """cut wheel wells"""
    for s in (-1,1):
        bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=56,radius1=r,radius2=r,depth=depth*2)
        M=Matrix.Translation((x,s*wid*.5,z))@Euler((math.pi/2,0,0)).to_matrix().to_4x4(); bmesh.ops.transform(bm,matrix=M,verts=bm.verts)
        if square:
            for v in bm.verts:
                if v.co.z<z: v.co.z-=square
        c=fin(bm,'cut',m,False); boolean(body,c)
def archlip(body,x,z,r,w,m='trim',out=.0,a0=-15,a1=195,th=.02,y0=None):
    """flare following the arch on the body side"""
    o=[]
    for s in (-1,1):
        P=[];N=30
        for i in range(N+1):
            a=math.radians(a0+(a1-a0)*i/N); p=V((x+math.cos(a)*r,0,z+math.sin(a)*r)); h=snap(body,p+V((math.cos(a)*.02,0,math.sin(a)*.02)),(0,s,0)); y=abs(h[0].y); P.append((a,y))
        ys=[y for _,y in P]; 
        for _ in range(3): ys=[ys[0]]+[(ys[i-1]+2*ys[i]+ys[i+1])/4 for i in range(1,N)]+[ys[-1]]
        rows=[]
        for (a,_),y in zip(P,ys):
            c,sn=math.cos(a),math.sin(a); f=lambda rr,yy: (x+c*rr,s*yy,z+sn*rr)
            rows.append([f(r-.012,y-.05),f(r-.008,y+out*.92),f(r+.012,y+out),f(r+w*.45,y+out*.72),f(r+w,y-.004)])
        q=panel(rows,m,'lip',1,th); o.append(q)
    return o
def recess(body,c,s,m='dark',bev=.02,rot=(0,0,0)):
    b=box(c,s,m,bev,rot); boolean(body,b)
