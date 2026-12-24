# small rendering studio on top of bpy
import bpy,math,random,os,sys,time
from mathutils import Vector,Matrix,noise
OUT=os.environ.get('SPR','/home/claude/work/spr')
SURF='/home/claude/start/games/dead-mile/surf/'
D=bpy.data
def reset(view='front',env=1.0,key=1.0,warm=0.0,envcol=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=40; c.use_adaptive_sampling=True; c.adaptive_threshold=.03
    c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=8; c.transmission_bounces=8; c.transparent_max_bounces=8; c.caustics_reflective=False; c.caustics_refractive=False
    s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    s.render.use_persistent_data=False
    s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.look='None'
    s.view_settings.exposure=0
    w=D.worlds.new('w'); s.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']
    # studio dome: bright ceiling, darker floor, with a horizon band for metals
    tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); ramp=nt.nodes.new('ShaderNodeValToRGB'); mp=nt.nodes.new('ShaderNodeMapRange')
    mp.inputs[1].default_value=-1; mp.inputs[2].default_value=1
    nt.links.new(tc.outputs['Generated'],sep.inputs[0]); up={'front':'Z','top':'Z'}[view]; nt.links.new(sep.outputs[up],mp.inputs[0]); nt.links.new(mp.outputs[0],ramp.inputs[0]); nt.links.new(ramp.outputs[0],bg.inputs[0])
    e=ramp.color_ramp.elements; top=envcol or (1,1,1)
    e[0].position=0; e[0].color=(.17,.17,.2,1); e[1].position=1; e[1].color=(top[0],top[1],top[2],1)
    a=e.new(.48); a.color=(.2,.2,.23,1); a=e.new(.56); a.color=(.42,.45,.52,1); a=e.new(.8); a.color=(.62,.66,.74,1)
    bg.inputs[1].default_value=.75*env
    cam=D.cameras.new('c'); cam.type='ORTHO'; co=D.objects.new('c',cam); s.collection.objects.link(co); s.camera=co
    if view=='front': co.location=(0,-20,0); co.rotation_euler=(math.pi/2,0,0)
    else: co.location=(0,0,20); co.rotation_euler=(0,0,0)
    def area(loc,size,en,col=(1,1,1)):
        l=D.lights.new('a','AREA'); l.energy=en; l.size=size; l.color=col; o=D.objects.new('a',l); s.collection.objects.link(o); o.location=loc
        o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
    if view=='front':
        area((-4,-6,7),4,900*key,(1,.96,.9)); area((6,-3,3),3,260*key,(.75,.86,1)); area((0,5,5),4,420*key,(.85,.92,1))
    else:
        area((-5,5,8),4,1000*key,(1,.96,.9)); area((6,-4,6),4,240*key,(.8,.88,1))
    return s
def tilt(deg,view='top',ortho=True,dist=20):
    co=bpy.context.scene.camera; a=math.radians(deg)
    if view=='top': co.location=(0,-dist*math.sin(a),dist*math.cos(a)); co.rotation_euler=(a,0,0)
    else: co.location=(0,-dist*math.cos(a),dist*math.sin(a)); co.rotation_euler=(math.pi/2-a,0,0)
def _set(b,n,v):
    if n in b.inputs: b.inputs[n].default_value=v
def hexc(h):
    if not isinstance(h,str): return tuple(h)+((1,) if len(h)==3 else ())
    h=h.lstrip('#'); h=''.join(x*2 for x in h) if len(h)==3 else h; c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(col='#888888',rough=.45,metal=0,coat=0,sss=0,trans=0,ior=1.45,emit=None,es=1,bump=0,bscale=20,bdetail=6,vary=0,vcol=None,vscale=6,spec=.5,tex=None,texscale=1,alpha=1,sheen=0,sssr=(1,.4,.2)):
    m=D.materials.new('m'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; N=nt.nodes; L=nt.links
    c=hexc(col); _set(b,'Base Color',c); _set(b,'Roughness',rough); _set(b,'Metallic',metal); _set(b,'Coat Weight',coat); _set(b,'Coat Roughness',.06)
    _set(b,'Subsurface Weight',sss); _set(b,'Subsurface Radius',sssr); _set(b,'Subsurface Scale',.15); _set(b,'Transmission Weight',trans); _set(b,'IOR',ior); _set(b,'Specular IOR Level',spec); _set(b,'Alpha',alpha); _set(b,'Sheen Weight',sheen)
    if emit: _set(b,'Emission Color',hexc(emit)); _set(b,'Emission Strength',es)
    tc=N.new('ShaderNodeTexCoord')
    if tex:
        t=N.new('ShaderNodeTexImage'); t.image=D.images.load(tex); t.projection='BOX'; t.projection_blend=.3
        mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(texscale,)*3; L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],t.inputs[0])
        mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs['Factor'].default_value=1
        L.new(t.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=c; L.new(mx.outputs[2],b.inputs['Base Color'])
    if vary:
        n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=vscale; n.inputs['Detail'].default_value=8; L.new(tc.outputs['Object'],n.inputs['Vector'])
        r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.65; r.color_ramp.elements[0].color=c; r.color_ramp.elements[1].color=hexc(vcol) if vcol else tuple(min(1,x*(1+vary)) for x in c[:3])+(1,)
        L.new(n.outputs[0],r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color'])
    if bump:
        n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=bdetail; L.new(tc.outputs['Object'],n.inputs['Vector'])
        bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.1; L.new(n.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    return m
def _fin(o,m,smooth=True,bev=0,seg=3,sub=0):
    if m: o.data.materials.append(m)
    if bev:
        x=o.modifiers.new('b','BEVEL'); x.width=bev; x.segments=seg; x.limit_method='ANGLE'
    if sub:
        x=o.modifiers.new('s','SUBSURF'); x.levels=sub; x.render_levels=sub
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
    return o
def ball(p=(0,0,0),r=1,m=None,s=(1,1,1),rot=(0,0,0),seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=p,rotation=rot); o=bpy.context.object; o.scale=s; return _fin(o,m)
def box(p=(0,0,0),s=(1,1,1),m=None,bev=.05,rot=(0,0,0),seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return _fin(o,m,True,bev,seg)
def cyl(p=(0,0,0),r=1,h=1,m=None,rot=(0,0,0),bev=.03,r2=None,v=48):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=h,location=p,rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r2,depth=h,location=p,rotation=rot)
    return _fin(bpy.context.object,m,True,bev)
def tor(p=(0,0,0),R=1,r=.2,m=None,rot=(0,0,0),s=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=p,rotation=rot,major_segments=64,minor_segments=20); o=bpy.context.object; o.scale=s; return _fin(o,m)
def tube(pts,r,m=None,radii=None,cyc=False):
    cu=D.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=8; cu.use_fill_caps=True; sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1); sp.use_cyclic_u=cyc
    for i,q in enumerate(pts):
        b=sp.bezier_points[i]; b.co=q; b.handle_left_type=b.handle_right_type='AUTO'; b.radius=radii[i] if radii else 1
    o=D.objects.new('t',cu); bpy.context.scene.collection.objects.link(o)
    if m: cu.materials.append(m)
    return o
def poly(pts,h,m=None,bev=.04,loc=(0,0,0),axis='y',seg=3):
    # flat outline (x,z) or (x,y) with thickness
    import bmesh
    me=D.meshes.new('p'); bm=bmesh.new()
    vs=[bm.verts.new((a,-h/2,b) if axis=='y' else (a,b,-h/2)) for a,b in pts]; f=bm.faces.new(vs)
    r=bmesh.ops.extrude_face_region(bm,geom=[f]); ex=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]
    bmesh.ops.translate(bm,verts=ex,vec=(0,h,0) if axis=='y' else (0,0,h)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    o=D.objects.new('p',me); bpy.context.scene.collection.objects.link(o); o.location=loc; return _fin(o,m,True,bev,seg)
def blob(parts,m=None,res=.06,th=.6):
    # metaballs: (x,y,z,r[,sx,sy,sz]) melted together
    mb=D.metaballs.new('mb'); mb.resolution=res; mb.render_resolution=res; mb.threshold=th; o=D.objects.new('mb',mb); bpy.context.scene.collection.objects.link(o)
    for q in parts:
        e=mb.elements.new(); e.co=q[:3]; e.radius=q[3]
        if len(q)>4: e.type='ELLIPSOID'; e.size_x,e.size_y,e.size_z=q[4:7]
    if m: mb.materials.append(m)
    return o
def rock(p=(0,0,0),r=1,m=None,seed=0,amp=.35,sub=5,s=(1,1,1),craters=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1,location=(0,0,0)); o=bpy.context.object; rnd=random.Random(seed); off=Vector((seed*3.7,seed*1.3,seed*7.1))
    cr=[(Vector((rnd.gauss(0,1),rnd.gauss(0,1),rnd.gauss(0,1))).normalized(),rnd.uniform(.18,.42)) for _ in range(craters)]
    for v in o.data.vertices:
        n=v.co.normalized(); d=1+amp*(noise.fractal(n*1.3+off,.9,2.1,5)*.9)+amp*.25*noise.noise(n*5+off)
        for c,w in cr:
            a=(n-c).length
            if a<w: d-=.13*(1-(a/w)**2)
            elif a<w*1.35: d+=.035*(1-(a-w)/(w*.35))
        v.co=Vector((n.x*s[0],n.y*s[1],n.z*s[2]))*d*r
    o.location=p; return _fin(o,m)
def join_rot(rot,objs=None,pivot=(0,0,0)):
    e=D.objects.new('e',None); bpy.context.scene.collection.objects.link(e)
    for o in list(bpy.context.scene.collection.objects):
        if o.type in('MESH','CURVE','META') and o.parent is None and (objs is None or o in objs): o.parent=e
    e.rotation_euler=rot; return e
def clear():
    for o in list(D.objects):
        if o.type in('MESH','CURVE','META','EMPTY'): D.objects.remove(o,do_unlink=True)
def text(s,p,size,m,h=.03,rot=(math.pi/2,0,0),font=None):
    cu=D.curves.new('tx','FONT'); cu.body=s; cu.size=size; cu.extrude=h; cu.align_x='CENTER'; cu.align_y='CENTER'
    if font: cu.font=D.fonts.load(font)
    o=D.objects.new('tx',cu); bpy.context.scene.collection.objects.link(o); o.location=p; o.rotation_euler=rot
    if m: cu.materials.append(m)
    return o
def shot(name,w,h,span,samples=None,cx=0,cy=0,view=None):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.camera.data.ortho_scale=span; s.camera.data.shift_x=cx/span; s.camera.data.shift_y=cy/span
    if samples: s.cycles.samples=samples
    s.render.filepath=f'{OUT}/{name}.png'; t=time.time(); bpy.ops.render.render(write_still=True); print('SHOT',name,round(time.time()-t,2),flush=True)
