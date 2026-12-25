import bpy, math, random, os, sys, time
import numpy as np
from mathutils import Vector, Matrix, Euler
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'renders','')
os.makedirs(OUT,exist_ok=True)
D=bpy.data; pi=math.pi
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global S; S=bpy.context.scene
    S.render.engine='CYCLES'; S.cycles.device='CPU'
    S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=.03
    S.cycles.max_bounces=6; S.cycles.diffuse_bounces=3; S.cycles.glossy_bounces=4; S.cycles.transmission_bounces=6
    S.cycles.caustics_reflective=False; S.cycles.caustics_refractive=False
    S.cycles.sample_clamp_indirect=4
    S.render.threads_mode='AUTO'
    S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'
    S.render.use_persistent_data=True
    MATS.clear()
    return S
MATS={}
def link(o,parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent=parent
    return o
def hexc(h):
    if not isinstance(h,str): return tuple(h)+(1,) if len(h)==3 else h
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def mat(name,color='#888888',rough=.4,metal=0,coat=0,trans=0,emit=0,sss=0,sheen=0,bump=0,bscale=40,var=0,vscale=6,ior=1.5,kind=None,color2=None,alpha=1):
    key=(name,str(color),str(color2),rough,emit)
    if key in MATS: return MATS[key]
    m=D.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links
    b=next(n for n in N if n.type=='BSDF_PRINCIPLED'); I=b.inputs
    I['Base Color'].default_value=hexc(color); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.06; I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior
    I['Sheen Weight'].default_value=sheen; I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.3,.15,.1); I['Subsurface Scale'].default_value=.2
    I['Emission Color'].default_value=hexc(color); I['Emission Strength'].default_value=emit; I['Alpha'].default_value=alpha
    tc=N.new('ShaderNodeTexCoord')
    def noise(scale,detail=4,vec=None,dist=0):
        n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail; n.inputs['Distortion'].default_value=dist
        L.new(vec or tc.outputs['Object'],n.inputs['Vector']); return n.outputs[0]
    def ramp(f,stops):
        r=N.new('ShaderNodeValToRGB'); e=r.color_ramp.elements
        while len(e)<len(stops): e.new(.5)
        for x,(p,c) in zip(e,stops): x.position=p; x.color=hexc(c)
        L.new(f,r.inputs[0]); return r.outputs[0]
    h=None
    if kind=='wood':
        mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.2,9,9) if var!=2 else (9,9,1.2); L.new(tc.outputs['Object'],mp.inputs['Vector'])
        f=noise(1.6*vscale/6,8,mp.outputs[0],1.2); L.new(ramp(f,[(.3,color),(.52,color2),(.72,color)]),I['Base Color']); h=f; bump=bump or .15
    elif kind=='grad':   # generated Z gradient
        s=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],s.inputs[0]); L.new(ramp(s.outputs[2],[(vscale if vscale<1 else .45,color),(var or .8,color2)]),I['Base Color'])
    elif kind=='glaze':  # pooled two-tone glaze
        f=noise(vscale,6,None,.6); s=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],s.inputs[0])
        a=N.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; L.new(f,a.inputs[0]); a.inputs[1].default_value=.55; L.new(s.outputs[2],a.inputs[2])
        L.new(ramp(a.outputs[0],[(.35,color2),(.62,color),(1,color)]),I['Base Color']); h=noise(bscale); 
    elif color2:
        f=noise(vscale,6,None,.4); L.new(ramp(f,[(.38,color),(.62,color2)]),I['Base Color']); h=noise(bscale)
    if bump:
        if h is None: h=noise(bscale,6)
        bn=N.new('ShaderNodeBump'); bn.inputs['Strength'].default_value=bump; bn.inputs['Distance'].default_value=.05; L.new(h,bn.inputs['Height']); L.new(bn.outputs[0],I['Normal'])
    MATS[key]=m; return m
# ---- palette of materials
def cer(c,c2=None,**k): return mat('cer',c,rough=.22,coat=1,bump=.05,bscale=9,kind='glaze' if c2 else None,color2=c2,vscale=5,**k)
def clay(c,**k): return mat('clay',c,rough=.62,bump=.12,bscale=30,sss=.12,**k)
def felt(c): return mat('felt',c,rough=.95,sheen=.8,bump=.55,bscale=70)
def brass(): return mat('brass','#d9a441',rough=.24,metal=1,bump=.05,bscale=25)
def copper(): return mat('copper','#d47a4a',rough=.26,metal=1,bump=.05,bscale=20)
def steel(): return mat('steel','#c4c8cc',rough=.22,metal=1,bump=.03,bscale=30)
def walnut(): return mat('walnut','#4a2814',rough=.38,coat=.5,kind='wood',color2='#8a5228')
def oak(): return mat('oak','#a8713a',rough=.5,kind='wood',color2='#d6a566')
def glass(c='#ffffff',r=.02): return mat('glass',c,rough=r,trans=1,ior=1.45)
def black(): return mat('black','#050506',rough=.06,coat=1)
def glow(c,e=6): return mat('glow',c,emit=e)
def leaf(c='#4c8a3a',c2='#2f6a34'): return mat('leaf',c,rough=.42,color2=c2,vscale=3,sss=.1,bump=.15,bscale=14,coat=.2)
def matte(c,**k): return mat('matte',c,rough=.7,bump=.1,bscale=40,**k)
# ---- geometry
def meshobj(name,v,f,m=None,smooth=True,parent=None):
    me=D.meshes.new(name); me.from_pydata([tuple(map(float,x)) for x in v],[],f); me.update()
    if smooth: me.shade_smooth()
    o=D.objects.new(name,me); link(o,parent)
    if m: me.materials.append(m)
    return o
def xf(o,loc=(0,0,0),rot=(0,0,0),sc=1):
    o.location=loc; o.rotation_euler=rot; o.scale=(sc,)*3 if isinstance(sc,(int,float)) else sc; return o
_sph={}
def ball(loc=(0,0,0),r=1,m=None,sc=(1,1,1),rot=(0,0,0),parent=None,seg=48):
    n=seg; k=n//2; v=[(0,0,1)]; f=[]
    for i in range(1,k):
        t=pi*i/k
        for j in range(n): a=2*pi*j/n; v.append((math.sin(t)*math.cos(a),math.sin(t)*math.sin(a),math.cos(t)))
    v.append((0,0,-1)); e=len(v)-1
    for j in range(n):
        f.append((0,1+j,1+(j+1)%n)); f.append((e,1+(k-2)*n+(j+1)%n,1+(k-2)*n+j))
        for i in range(k-2): a=1+i*n+j; b=1+i*n+(j+1)%n; f.append((a,a+n,b+n,b))
    return xf(meshobj('ball',v,f,m,True,parent),loc,rot,tuple(r*s for s in sc))
def cr(pts,n=8,closed=False):
    P=[np.array(p,float) for p in pts]; out=[]; N=len(P); R=N if closed else N-1
    for i in range(R):
        g=(lambda k:P[k%N]) if closed else (lambda k:P[max(0,min(N-1,k))])
        p0,p1,p2,p3=g(i-1),g(i),g(i+1),g(i+2)
        for s in range(n):
            t=s/n; out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    if not closed: out.append(P[-1])
    return out
def lathe(prof,m=None,loc=(0,0,0),rot=(0,0,0),sc=1,seg=72,smooth=8,parent=None,wob=0):
    p=cr(prof,smooth) if smooth else prof; v=[]; f=[]; n=len(p)
    for i,(r,z) in enumerate(p):
        for j in range(seg):
            a=2*pi*j/seg; rr=max(r,1e-4)*(1+wob*math.sin(a*2+i*.1)); v.append((rr*math.cos(a),rr*math.sin(a),z))
    for i in range(n-1):
        for j in range(seg): a=i*seg+j; b=i*seg+(j+1)%seg; f.append((a,b,b+seg,a+seg))
    return xf(meshobj('lathe',v,f,m,True,parent),loc,rot,sc)
def tube(pts,r=.05,m=None,parent=None,closed=False,n=10,taper=None,loc=(0,0,0),rot=(0,0,0),sc=1,res=6):
    c=D.curves.new('tube','CURVE'); c.dimensions='3D'; c.bevel_depth=1; c.bevel_resolution=res; c.use_fill_caps=True
    P=cr(pts,n,closed); s=c.splines.new('POLY'); s.points.add(len(P)-1); s.use_cyclic_u=closed
    for i,q in enumerate(P):
        t=i/(len(P)-1); s.points[i].co=(*q,1); s.points[i].radius=r*(taper(t) if taper else 1)
    o=D.objects.new('tube',c); link(o,parent)
    if m: c.materials.append(m)
    return xf(o,loc,rot,sc)
def cyl(a,b,r,m=None,r2=None,parent=None,seg=40,bev=.12):
    a=Vector(a); b=Vector(b); d=b-a; h=d.length; r2=r if r2 is None else r2; e=min(r,max(r2,.001),h/2)*bev
    prof=[(0,0),(r-e,0),(r,e),(r2,h-e),(max(r2-e,0),h),(0,h)]
    o=lathe(prof,m,seg=seg,smooth=0,parent=parent); 
    o.data.set_sharp_from_angle(angle=.7) if hasattr(o.data,'set_sharp_from_angle') else None
    o.location=a; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return o
def box(loc,size,m=None,bev=.03,rot=(0,0,0),parent=None):
    x,y,z=[s/2 for s in size]; v=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    o=meshobj('box',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,False,parent)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; o.data.shade_smooth(); w=o.modifiers.new('w','WEIGHTED_NORMAL'); 
    return xf(o,loc,rot)
def plate(pts,depth,m=None,loc=(0,0,0),rot=(0,0,0),sc=1,bev=.03,smooth=0,parent=None,holes=()):
    """extruded 2-D outline in XZ facing -Y"""
    c=D.curves.new('pl','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=max(depth/2-bev,.001); c.bevel_depth=bev; c.bevel_resolution=4
    for P in (pts,*holes):
        q=cr(P,smooth,True) if smooth else P; s=c.splines.new('POLY'); s.points.add(len(q)-1); s.use_cyclic_u=True
        for i,k in enumerate(q): s.points[i].co=(k[0],k[1],0,1)
    e=D.objects.new('ple',None); link(e,parent); xf(e,loc,rot,sc)
    o=D.objects.new('pl',c); link(o,e); o.rotation_euler=(pi/2,0,0)
    if m: c.materials.append(m)
    return e
def fuse(parts,m,vox=.03,it=8,parent=None):
    """remesh several balls into one smooth body"""
    dg=bpy.context.evaluated_depsgraph_get(); dg.update(); v=[];f=[]
    for o in parts:
        ev=o.evaluated_get(dg); me=ev.to_mesh(); M=o.matrix_world; b=len(v); v+=[tuple(M@x.co) for x in me.vertices]; f+=[tuple(i+b for i in p.vertices) for p in me.polygons]
        ev.to_mesh_clear()
    for o in parts: D.objects.remove(o)
    o=meshobj('fuse',v,f,m,True,None); r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; r.use_smooth_shade=True
    s=o.modifiers.new('s','SMOOTH'); s.iterations=it; s.factor=.6
    if parent: o.parent=parent
    return o
def empty(loc=(0,0,0),rot=(0,0,0),sc=1,parent=None):
    e=D.objects.new('e',None); link(e,parent); return xf(e,loc,rot,sc)
def text(s,m,size=1,depth=.15,bev=.03,loc=(0,0,0),rot=(pi/2,0,0),font=None,parent=None,align='CENTER'):
    c=D.curves.new('t','FONT'); c.body=s; c.size=size; c.extrude=depth/2; c.bevel_depth=bev; c.bevel_resolution=4; c.align_x=align; c.align_y='CENTER'
    if font: c.font=D.fonts.load(font,check_existing=True)
    o=D.objects.new('t',c); link(o,parent); c.materials.append(m); return xf(o,loc,rot)
def kids(e): 
    r=[e]
    for c in e.children: r+=kids(c)
    return r
# ---- light, camera, render
def area(loc,to,size,power,color='#ffffff',spread=pi):
    l=D.lights.new('a','AREA'); l.size=size; l.energy=power; l.color=hexc(color)[:3]; l.spread=spread; o=D.objects.new('a',l); link(o); o.location=loc
    o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
def point(loc,power,color,r=.1):
    l=D.lights.new('p','POINT'); l.energy=power; l.color=hexc(color)[:3]; l.shadow_soft_size=r; o=D.objects.new('p',l); link(o); o.location=loc; o.visible_camera=False; o.visible_glossy=False; return o
def sun(rot,power,color='#ffffff',ang=.02):
    l=D.lights.new('s','SUN'); l.energy=power; l.color=hexc(color)[:3]; l.angle=ang; o=D.objects.new('s',l); link(o); o.rotation_euler=rot; return o
def world(c='#222222',e=1,top=None):
    w=D.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; N=w.node_tree.nodes; L=w.node_tree.links; b=next(n for n in N if n.type=='BACKGROUND')
    b.inputs[0].default_value=hexc(c); b.inputs[1].default_value=e
    if top:
        t=N.new('ShaderNodeTexCoord'); s=N.new('ShaderNodeSeparateXYZ'); r=N.new('ShaderNodeValToRGB'); L.new(t.outputs['Generated'],s.inputs[0]); L.new(s.outputs[2],r.inputs[0]); L.new(r.outputs[0],b.inputs[0])
        r.color_ramp.elements[0].color=hexc(c); r.color_ramp.elements[1].color=hexc(top); r.color_ramp.elements[0].position=.0; r.color_ramp.elements[1].position=.6
def cam(loc,to,lens=50,ortho=None,fstop=None,focus=None):
    c=D.cameras.new('c'); o=D.objects.new('c',c); link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); c.lens=lens
    if ortho: c.type='ORTHO'; c.ortho_scale=ortho
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=focus
    bpy.context.scene.camera=o; return o
def render(name,w,h,spp=64,alpha=False,q=92,dn=True):
    s=bpy.context.scene; r=s.render; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; s.cycles.samples=spp; s.cycles.use_denoising=dn
    try: s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception as e: print(e)
    r.film_transparent=alpha; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA' if alpha else 'RGB'; r.filepath=OUT+name+'.png'
    t=time.time(); bpy.ops.render.render(write_still=True); print('RENDER',name,round(time.time()-t,1),'s',flush=True)
