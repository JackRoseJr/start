# LockDown 4K sprite kit: a small Blender toolbox. 1 Blender unit = 1 game unit (about 4 cm). x right, y away from the viewer, z up.
import bpy, bmesh, math, os, sys, random, json, time
from mathutils import Vector, Matrix, Euler
R='/home/claude/start/games/'; TX=R+'bedlam-99/tx/'; DM=R+'dead-mile/surf/'; SL=R+'seven-lanterns/assets/tex/'; WK=R+'wanderkith/surf/'; CH=R+'cardboard-hero/tex/'
T={}
for d,s in((DM,'_c.webp'),(SL,'_c.webp'),(TX,'_c.webp')):
    for f in os.listdir(d):
        if f.endswith(s): T[f[:-len(s)]+('' if d==DM else '')]=d+f
for f in os.listdir(TX):
    if f.endswith('_c.webp'): T['t_'+f[:-7]]=TX+f
for f in os.listdir(WK):
    if f.endswith('.jpg') and '_n' not in f and 'sky' not in f and 'env' not in f: T['w_'+f[:-4]]=WK+f
PITCH=math.radians(8); OUT='/home/claude/work/spr/'
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=22; c.use_adaptive_sampling=True; c.adaptive_threshold=.05; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.max_bounces=5; c.diffuse_bounces=3; c.glossy_bounces=3; c.transmission_bounces=5; c.transparent_max_bounces=12; c.sample_clamp_indirect=4
    s.render.film_transparent=True; s.view_settings.view_transform='Standard'; s.view_settings.look='None'; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.image_settings.compression=30
    s.render.threads_mode='FIXED'; s.render.threads=2; s.render.use_persistent_data=False
    MC.clear(); IC.clear(); return s
MC={}; IC={}
def img(n):
    if n not in IC: IC[n]=bpy.data.images.load(T.get(n,n))
    return IC[n]
def lin(c): return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) if x<=1 else x for x in c)
def mat(tex=None,col=(1,1,1),scale=50,rough=.7,metal=0,bump=.25,dirt=.5,wear=.0,wearcol=(.7,.66,.6),sat=1,val=1,grain='x',emit=None,es=1,alpha=1,trans=0,dirtcol=(.05,.04,.035),coat=0,noise=.12,blotch=None,norand=False,off2=(0,0,0),peel=None):
    key=json.dumps([tex,col,scale,rough,metal,bump,dirt,wear,wearcol,sat,val,grain,emit,es,alpha,trans,dirtcol,coat,noise,blotch,norand,off2,peel])
    if key in MC: return MC[key]
    if tex is None: col=lin(col)
    m=bpy.data.materials.new('m%d'%len(MC)); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; bs=N['Principled BSDF']; out=N['Material Output']
    def nd(t,**k):
        n=N.new(t)
        for a,b in k.items(): setattr(n,a,b)
        return n
    def mix(a,b,f,mode='MIX'):
        n=nd('ShaderNodeMix',data_type='RGBA',blend_type=mode); 
        for s,v in((n.inputs[0],f),(n.inputs[6],a),(n.inputs[7],b)):
            if hasattr(v,'links') or hasattr(v,'is_output'): L.new(v,s)
            else: s.default_value=v if not isinstance(v,tuple) else (*v,1)[:4]
        return n.outputs[2]
    def math_(op,a,b=0,c=None):
        n=nd('ShaderNodeMath',operation=op,use_clamp=False)
        for i,v in enumerate((a,b) if c is None else (a,b,c)):
            if hasattr(v,'is_output'): L.new(v,n.inputs[i])
            else: n.inputs[i].default_value=v
        return n.outputs[0]
    tc=nd('ShaderNodeTexCoord'); oi=nd('ShaderNodeObjectInfo'); 
    off=nd('ShaderNodeVectorMath',operation='MULTIPLY'); cb=nd('ShaderNodeCombineXYZ'); L.new(oi.outputs['Random'],cb.inputs[0]); L.new(oi.outputs['Random'],cb.inputs[1]); L.new(oi.outputs['Random'],cb.inputs[2]); L.new(cb.outputs[0],off.inputs[0]); off.inputs[1].default_value=(0,0,0) if norand else (317,211,173)
    ad=nd('ShaderNodeVectorMath',operation='ADD'); L.new(tc.outputs['Object'],ad.inputs[0]); L.new(off.outputs[0],ad.inputs[1])
    hgt=None
    if tex:
        mp=nd('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/scale,)*3; mp.inputs['Location'].default_value=off2
        if grain=='z': mp.inputs['Rotation'].default_value=(0,math.pi/2,0)
        if grain=='y': mp.inputs['Rotation'].default_value=(0,0,math.pi/2)
        L.new(ad.outputs[0],mp.inputs[0]); it=nd('ShaderNodeTexImage',projection='BOX',projection_blend=.12); it.image=img(tex); L.new(mp.outputs[0],it.inputs[0]); c=it.outputs[0]; hgt=c
        hs=nd('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=sat; hs.inputs['Value'].default_value=val; L.new(c,hs.inputs['Color']); c=hs.outputs[0]
        if col!=(1,1,1): c=mix(c,tuple(col),1.0,'MULTIPLY')
    else: c=mix(tuple(col),tuple(col),0.0)
    nz=nd('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.09; nz.inputs['Detail'].default_value=6; nz.inputs['Roughness'].default_value=.65; L.new(ad.outputs[0],nz.inputs['Vector'])
    if noise: 
        f=math_('MULTIPLY_ADD',nz.outputs[0],noise*2.2,1-noise*1.25); cc=nd('ShaderNodeCombineColor'); [L.new(f,cc.inputs[i]) for i in range(3)]; c=mix(c,cc.outputs[0],1.0,'MULTIPLY')
    if peel:
        pt,ps,th,ns,pc=peel; m2=nd('ShaderNodeMapping'); m2.inputs['Scale'].default_value=(1/ps,)*3; L.new(tc.outputs['Object'],m2.inputs[0]); i2=nd('ShaderNodeTexImage',projection='BOX',projection_blend=.12); i2.image=img(pt); L.new(m2.outputs[0],i2.inputs[0]); c2=mix(i2.outputs[0],tuple(pc),1.0,'MULTIPLY')
        n3=nd('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=ns; n3.inputs['Detail'].default_value=9; n3.inputs['Roughness'].default_value=.62; L.new(tc.outputs['Object'],n3.inputs['Vector']); r=nd('ShaderNodeMapRange'); r.inputs[1].default_value=th; r.inputs[2].default_value=th+.012; L.new(n3.outputs[0],r.inputs[0])
        r2=nd('ShaderNodeMapRange'); r2.inputs[1].default_value=th-.03; r2.inputs[2].default_value=th; L.new(n3.outputs[0],r2.inputs[0]); edge=mix(c,(.72,.69,.64),r2.outputs[0]); c=mix(edge,c2,r.outputs[0])
    if blotch: 
        n2=nd('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=blotch[1]; n2.inputs['Detail'].default_value=8; L.new(ad.outputs[0],n2.inputs['Vector']); r=nd('ShaderNodeMapRange'); r.inputs[1].default_value=blotch[2]; r.inputs[2].default_value=blotch[2]+.08; L.new(n2.outputs[0],r.inputs[0]); c=mix(c,tuple(blotch[0]),r.outputs[0])
    if wear:
        bv=nd('ShaderNodeBevel',samples=4); bv.inputs[0].default_value=.55; ge=nd('ShaderNodeNewGeometry'); dt=nd('ShaderNodeVectorMath',operation='DOT_PRODUCT'); L.new(bv.outputs[0],dt.inputs[0]); L.new(ge.outputs['Normal'],dt.inputs[1])
        e=math_('SUBTRACT',1,dt.outputs['Value']); nz3=nd('ShaderNodeTexNoise'); nz3.inputs['Scale'].default_value=.6; nz3.inputs['Detail'].default_value=5; L.new(ad.outputs[0],nz3.inputs['Vector'])
        e=math_('MULTIPLY',math_('MULTIPLY',e,14*wear),math_('SUBTRACT',math_('MULTIPLY',nz3.outputs[0],2.4),.55)); cl=nd('ShaderNodeClamp'); L.new(e,cl.inputs[0]); c=mix(c,tuple(wearcol),cl.outputs[0])
    if dirt:
        ao=nd('ShaderNodeAmbientOcclusion',samples=6); ao.inputs['Distance'].default_value=9; f=math_('SUBTRACT',1,ao.outputs['AO']); f=math_('MULTIPLY',f,math_('ADD',nz.outputs[0],.35)); f=math_('MULTIPLY',f,1.5*dirt); cl=nd('ShaderNodeClamp'); L.new(f,cl.inputs[0]); c=mix(c,tuple(dirtcol),cl.outputs[0])
    L.new(c,bs.inputs['Base Color']); bs.inputs['Metallic'].default_value=metal; bs.inputs['Roughness'].default_value=rough
    if coat: bs.inputs['Coat Weight'].default_value=coat; bs.inputs['Coat Roughness'].default_value=.25
    if bump:
        b=nd('ShaderNodeBump'); b.inputs['Strength'].default_value=min(1,bump); b.inputs['Distance'].default_value=.6; n2=nd('ShaderNodeRGBToBW'); 
        if hgt: L.new(hgt,n2.inputs[0]); L.new(n2.outputs[0],b.inputs['Height'])
        else: L.new(nz.outputs[0],b.inputs['Height'])
        L.new(b.outputs[0],bs.inputs['Normal'])
    if emit: bs.inputs['Emission Color'].default_value=(*emit,1); bs.inputs['Emission Strength'].default_value=es
    if trans: bs.inputs['Transmission Weight'].default_value=trans; bs.inputs['IOR'].default_value=1.12
    if alpha<1: bs.inputs['Alpha'].default_value=alpha
    MC[key]=m; return m
# ---------- shapes ----------
def link(me,m,loc=(0,0,0),rot=(0,0,0),smooth=False,name='o'):
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    if m: o.data.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth=True
    return o
def bev(o,w,seg=2,ang=35):
    if w: 
        b=o.modifiers.new('b','BEVEL'); b.width=w; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(ang); b.harden_normals=False
    return o
def box(cx,cy,cz,w,d,h,m,b=.35,rot=(0,0,0),jit=0):
    """centre x, centre y, BOTTOM z, size"""
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
    for v in bm.verts:
        v.co=(v.co.x*w+random.uniform(-jit,jit),v.co.y*d+random.uniform(-jit,jit),v.co.z*h+random.uniform(-jit,jit))
    bm.to_mesh(me); bm.free(); return bev(link(me,m,(cx,cy,cz+h/2),rot),min(b,.45*min(w,d,h)))
def cyl(cx,cy,cz,r,h,m,b=.25,rot=(0,0,0),seg=28,r2=None):
    me=bpy.data.meshes.new('c'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h); bm.to_mesh(me); bm.free()
    o=link(me,m,(cx,cy,cz+h/2),rot,True); 
    bev(o,min(b,.4*r,.4*h)); o.modifiers.new('es','EDGE_SPLIT').split_angle=math.radians(50); return o
def ball(cx,cy,cz,r,m,s=(1,1,1),rot=(0,0,0),seg=24):
    me=bpy.data.meshes.new('s'); bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r); 
    for v in bm.verts: v.co=Vector((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
    bm.to_mesh(me); bm.free(); return link(me,m,(cx,cy,cz),rot,True)
def lathe(cx,cy,cz,prof,m,seg=36,rot=(0,0,0),sharp=40):
    me=bpy.data.meshes.new('l'); vs=[];fs=[]
    for r,z in prof:
        for i in range(seg): a=i*2*math.pi/seg; vs.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(prof)-1):
        for i in range(seg): a=j*seg+i;b=j*seg+(i+1)%seg; fs.append((a,b,b+seg,a+seg))
    me.from_pydata(vs,[],fs); o=link(me,m,(cx,cy,cz),rot,True); o.modifiers.new('es','EDGE_SPLIT').split_angle=math.radians(sharp); return o
def tube(pts,r,m,closed=False,res=6,smooth=True):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=3; cu.resolution_u=res; cu.use_fill_caps=True
    if smooth: 
        sp=cu.splines.new('NURBS'); sp.points.add(len(pts)-1); 
        for p,q in zip(sp.points,pts): p.co=(*q,1)
        sp.use_endpoint_u=True; sp.order_u=min(4,len(pts)); sp.use_cyclic_u=closed
    else:
        sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1); sp.use_cyclic_u=closed
        for p,q in zip(sp.points,pts): p.co=(*q,1)
    o=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m); return o
def poly(pts,d,m,y=0,b=.3,loc=(0,0,0),rot=(0,0,0)):
    """outline in x,z extruded along y from y to y+d"""
    me=bpy.data.meshes.new('p'); n=len(pts); vs=[(p[0],y,p[1]) for p in pts]+[(p[0],y+d,p[1]) for p in pts]; fs=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,(i+1)%n+n,i+n)[::-1] for i in range(n)]
    me.from_pydata(vs,[],fs); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return bev(link(me,m,loc,rot),b)
def grid(fn,nx,nz,m,smooth=True,thick=0,sub=0):
    vs=[fn(i/(nx-1),j/(nz-1)) for j in range(nz) for i in range(nx)]; fs=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(nz-1) for i in range(nx-1)]
    me=bpy.data.meshes.new('g'); me.from_pydata(vs,[],fs); o=link(me,m,smooth=smooth)
    if thick: s=o.modifiers.new('s','SOLIDIFY'); s.thickness=thick
    if sub: s=o.modifiers.new('u','SUBSURF'); s.levels=s.render_levels=sub
    return o
def rock(cx,cy,cz,r,m,s=(1,1,.7),seed=0,rough=.35):
    rnd=random.Random(seed); me=bpy.data.meshes.new('r'); bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r)
    pl=[Vector((rnd.uniform(-1,1),rnd.uniform(-1,1),rnd.uniform(-1,1))).normalized()*r*rnd.uniform(.5,.9) for _ in range(9)]
    for v in bm.verts:
        for p in pl:
            d=v.co.dot(p.normalized())-p.length
            if d>0: v.co-=p.normalized()*d
        v.co=Vector((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
    bm.to_mesh(me); bm.free(); return bev(link(me,m,(cx,cy,cz),(rnd.uniform(-20,20),rnd.uniform(-20,20),rnd.uniform(0,360))),.25,1,25)
def glb(path,x=0,y=0,z=0,h=None,w=None,rot=0,tint=None,dark=1,sx=1,sat=1):
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=path); new=[o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update(); roots=[o for o in new if o.parent not in new]
    def bb():
        bpy.context.view_layer.update(); P=[o.matrix_world@Vector(c) for o in new if o.type=='MESH' for c in o.bound_box]; return Vector([min(p[i] for p in P) for i in range(3)]),Vector([max(p[i] for p in P) for i in range(3)])
    e=bpy.data.objects.new('e',None); bpy.context.scene.collection.objects.link(e)
    for r in roots: r.parent=e
    e.rotation_euler=(0,0,math.radians(rot)); a,b=bb(); k=(h/(b.z-a.z)) if h else (w/(b.x-a.x)); e.scale=(k*sx,k,k); a,b=bb(); e.location=(x-(a.x+b.x)/2,y-(a.y+b.y)/2,z-a.z); bpy.context.view_layer.update()
    if tint or dark!=1 or sat!=1:
        for o in new:
            if o.type!='MESH': continue
            for m in o.data.materials:
                if not m or m.get('tinted'): continue
                m['tinted']=1; bs=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'][0]; i=bs.inputs['Base Color']
                hs=m.node_tree.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=sat; hs.inputs['Value'].default_value=dark
                n=m.node_tree.nodes.new('ShaderNodeMix'); n.data_type='RGBA'; n.blend_type='MULTIPLY'; n.inputs[0].default_value=1; n.inputs[7].default_value=(*(tint or (1,1,1)),1)
                if i.links: m.node_tree.links.new(i.links[0].from_socket,hs.inputs['Color'])
                else: hs.inputs['Color'].default_value=i.default_value
                m.node_tree.links.new(hs.outputs[0],n.inputs[6]); m.node_tree.links.new(n.outputs[2],i)
    return new
# ---------- light, camera, render ----------
def lights(key=1.0,amb=.4,top=False,rim=.5):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.93,.96,1,1); bg.inputs[1].default_value=amb
    def area(loc,to,size,e,col=(1,1,1)):
        l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=e; l.color=col; o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
    if top: area((-120,120,260),(0,0,0),120,420000*key,(1,.97,.92)); area((160,-120,200),(0,0,0),160,130000*rim,(.9,.95,1))
    else: area((-90,-170,190),(0,0,20),110,310000*key,(1,.965,.91)); area((150,60,130),(0,0,30),90,150000*rim,(.86,.93,1))
def cam(x0,x1,z0,z1,ppu,pitch=None,top=False):
    """x0..x1, z0..z1 are screen units around the anchor (0,0,0)"""
    s=bpy.context.scene; cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; o=bpy.data.objects.new('c',cd); s.collection.objects.link(o); s.camera=o; W,Hh=x1-x0,z1-z0; s.render.resolution_x=round(W*ppu); s.render.resolution_y=round(Hh*ppu); s.render.resolution_percentage=100; cd.ortho_scale=max(W,Hh); cd.sensor_fit='AUTO'; cd.clip_end=4000
    if top: o.rotation_euler=(0,0,0); o.location=((x0+x1)/2,(z0+z1)/2,600); return o
    p=PITCH if pitch is None else pitch; o.rotation_euler=(math.pi/2-p,0,0); up=Vector((0,math.sin(p),math.cos(p))); fw=Vector((0,math.cos(p),-math.sin(p))); o.location=Vector(((x0+x1)/2,0,0))+up*((z0+z1)/2)-fw*900; return o
def catcher(w=400,d=200):
    me=bpy.data.meshes.new('f'); me.from_pydata([(-w,-d,0),(w,-d,0),(w,d,0),(-w,d,0)],[],[(0,1,2,3)]); o=link(me,None); o.is_shadow_catcher=True; return o
def render(name,samples=None):
    s=bpy.context.scene
    if samples: s.cycles.samples=samples
    s.render.filepath=OUT+name+'.png'; t=time.time()
    fd=os.dup(1); dn=os.open(os.devnull,os.O_WRONLY); os.dup2(dn,1)
    try: bpy.ops.render.render(write_still=True)
    finally: os.dup2(fd,1); os.close(fd); os.close(dn)
    print(f'{name} {s.render.resolution_x}x{s.render.resolution_y} {time.time()-t:.1f}s',flush=True)
SPR={}
def sprite(x0,x1,z0,z1,ppu=6,shadow=True,key=1.3,amb=.4,samples=None):
    def deco(fn):
        SPR[fn.__name__]=dict(fn=fn,bb=(x0,x1,z0,z1),ppu=ppu,shadow=shadow,key=key,amb=amb,samples=samples); return fn
    return deco
def make(names,force=False):
    for n in names:
        if not force and os.path.exists(OUT+n+'.png'): continue
        S=SPR[n]; reset(); random.seed(n)
        try: S['fn']()
        except Exception as e:
            import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True); continue
        lights(S['key'],S['amb'])
        if S['shadow']: catcher()
        cam(*S['bb'],S['ppu']); render(n,S['samples'])
