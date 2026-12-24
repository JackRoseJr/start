# Crystal cavern behind the jewel board.  usage: cave.py land|port out.png scale samples
import bpy,sys,math,random
from mathutils import Vector,noise
a=sys.argv; kind,out,scale,spp=a[1],a[2],float(a[3]),int(a[4])
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=bpy.context.collection
random.seed(11 if kind=='land' else 23)
def mat(n):
    m=bpy.data.materials.new(n); m.use_nodes=True; return m,m.node_tree.nodes,m.node_tree.links,m.node_tree.nodes['Principled BSDF']
rock,N,L,B=mat('rock')
co=N.new('ShaderNodeTexCoord'); n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=2.2; n1.inputs['Detail'].default_value=12; n1.inputs['Roughness'].default_value=.62
v=N.new('ShaderNodeTexVoronoi'); v.feature='DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value=1.6
r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(.010,.011,.014,1); r.color_ramp.elements[1].color=(.085,.085,.095,1); r.color_ramp.elements[0].position=.35
L.new(co.outputs['Object'],n1.inputs['Vector']); L.new(co.outputs['Object'],v.inputs['Vector']); L.new(n1.outputs['Fac'],r.inputs['Fac']); L.new(r.outputs['Color'],B.inputs['Base Color'])
rr=N.new('ShaderNodeMapRange'); rr.inputs['From Min'].default_value=.35; rr.inputs['From Max'].default_value=.7; rr.inputs['To Min'].default_value=.12; rr.inputs['To Max'].default_value=.62
L.new(n1.outputs['Fac'],rr.inputs['Value']); L.new(rr.outputs['Result'],B.inputs['Roughness'])
b=N.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.9; b.inputs['Distance'].default_value=.12; mx=N.new('ShaderNodeMath'); mx.operation='ADD'; mn=N.new('ShaderNodeMath'); mn.operation='MINIMUM'; mn.inputs[1].default_value=.12
L.new(v.outputs['Distance'],mn.inputs[0]); L.new(n1.outputs['Fac'],mx.inputs[0]); L.new(mn.outputs[0],mx.inputs[1]); L.new(mx.outputs[0],b.inputs['Height']); L.new(b.outputs['Normal'],B.inputs['Normal'])
def crystal_mat(i,emit):
    m,N,L,B=mat('cr%d'%i); B.inputs['Base Color'].default_value=(.86,.9,.97,1); B.inputs['Roughness'].default_value=.03; B.inputs['IOR'].default_value=1.5; B.inputs['Transmission Weight'].default_value=.93
    g=N.new('ShaderNodeTexCoord'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Generated'],s.inputs[0]); mr=N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=emit*1.6; mr.inputs['To Max'].default_value=emit*.12; L.new(s.outputs['Z'],mr.inputs['Value'])
    B.inputs['Emission Color'].default_value=(.75,.86,1,1); L.new(mr.outputs['Result'],B.inputs['Emission Strength'])
    n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=9; bb=N.new('ShaderNodeBump'); bb.inputs['Strength'].default_value=.12; L.new(n.outputs['Fac'],bb.inputs['Height']); L.new(bb.outputs['Normal'],B.inputs['Normal']); return m
CM=[crystal_mat(i,e) for i,e in enumerate((.0,.035,.12))]
def crystal(p,d,ln,w):
    n=6; vs=[]; fs=[]; k=[random.uniform(.8,1.15) for _ in range(n)]; off=random.random()*6
    for z,s in ((0,.82),(ln*random.uniform(.72,.84),1)):
        for i in range(n):
            t=off+i*math.tau/n; vs.append((math.cos(t)*w*s*k[i],math.sin(t)*w*s*k[i],z))
    vs.append((random.uniform(-.25,.25)*w,random.uniform(-.25,.25)*w,ln)); vs.append((0,0,-.1*ln))
    for i in range(n):
        j=(i+1)%n; fs.append((i,j,n+j,n+i)); fs.append((n+i,n+j,2*n)); fs.append((j,i,2*n+1))
    me=bpy.data.meshes.new('c'); me.from_pydata(vs,[],fs); me.materials.append(random.choice(CM)); o=bpy.data.objects.new('c',me); C.objects.link(o); o.location=p
    o.rotation_euler=Vector(d).normalized().to_track_quat('Z','Y').to_euler(); bv=o.modifiers.new('b','BEVEL'); bv.width=w*.035; bv.segments=2
def cluster(p,up,n,size):
    up=Vector(up).normalized()
    for i in range(n):
        s=random.random()**1.6; d=up+Vector((random.gauss(0,.42),random.gauss(0,.42),random.gauss(0,.42)))
        crystal(Vector(p)+Vector((random.gauss(0,.34),random.gauss(0,.34),random.gauss(0,.2)))*size,d,size*(1.9-1.35*s)*random.uniform(.8,1.15),size*(.19-.10*s))
def wall(f,nu,nv):
    vs=[];fs=[]
    for i in range(nu+1):
        for j in range(nv+1):
            p=Vector(f(i/nu,j/nv)); q=noise.multi_fractal(p*.42,1,2.1,6); vs.append(p+Vector((noise.noise(p*.5)*.9,q*.35-.2+noise.noise(p*.33+Vector((9,2,4)))*1.1,noise.noise(p*.5+Vector((5,5,5)))*.9)))
    for i in range(nu):
        for j in range(nv): a=i*(nv+1)+j; fs.append((a,a+nv+1,a+nv+2,a+1))
    me=bpy.data.meshes.new('w'); me.from_pydata(vs,[],fs); me.materials.append(rock); o=bpy.data.objects.new('w',me); C.objects.link(o)
    for p in me.polygons: p.use_smooth=True
W,H=(1.6,1) if kind=='land' else (.62,1.15); K=4.2
def tube(u,v):
    t=u*math.tau; dep=v*15; r=1.16+.30*math.sin(v*7); return (math.cos(t)*K*W*r*(1+.12*v),dep-2.2,math.sin(t)*K*H*r*(1+.05*v))
wall(tube,240,190)
wall(lambda u,v:((u-.5)*30,12.5,(v-.5)*24),110,90)
spots=[]
nC=22 if kind=='land' else 24
for i in range(nC):
    t=random.choice([random.uniform(.55,.97),random.uniform(.55,.97),random.uniform(.03,.2),random.uniform(.36,.5)]) if i>5 else [.60,.88,.70,.97,.52,.80][i]
    v_=random.uniform(.12,.62); p=tube(t,v_); q=Vector((-p[0]*.8,-.9,-p[2])).normalized(); cluster((p[0]*.93,p[1],p[2]*.93),q,random.randint(7,15),random.uniform(.55,1.25))
# lamp glow deep in the cave and two soft keys
def area(loc,rot,sz,e,c):
    l=bpy.data.lights.new('a','AREA'); l.size=sz; l.energy=e; l.color=c; o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=rot; C.objects.link(o)
def pt(loc,e,c,r=.3):
    l=bpy.data.lights.new('p','POINT'); l.energy=e; l.color=c; l.shadow_soft_size=r; o=bpy.data.objects.new('p',l); o.location=loc; C.objects.link(o)
pt((0,9.6,.4),1100,(1,.93,.82),1.0); pt((-K*W*.72,3.2,-K*H*.42),260,(.8,.9,1)); pt((K*W*.74,4.2,-K*H*.30),230,(1,.9,.78)); pt((K*W*.4,1.2,K*H*.75),170,(.8,.9,1)); pt((-K*W*.55,6,K*H*.5),220,(1,.92,.84))
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.03,.035,.045,1)
# haze
vm=bpy.data.materials.new('v'); vm.use_nodes=True; n=vm.node_tree.nodes; n.clear(); o=n.new('ShaderNodeOutputMaterial'); vs=n.new('ShaderNodeVolumeScatter'); vs.inputs['Density'].default_value=.007; vs.inputs['Anisotropy'].default_value=.35; vm.node_tree.links.new(vs.outputs[0],o.inputs['Volume'])
bpy.ops.mesh.primitive_cube_add(size=1,location=(0,4,0)); cb=bpy.context.object; cb.scale=(40,26,40); cb.data.materials.append(vm)
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); C.objects.link(co); S.camera=co; co.location=(0,-9.5,0); co.rotation_euler=(math.pi/2,0,0)
S.render.resolution_x,S.render.resolution_y=(2560,1600) if kind=='land' else (1180,2180); S.render.resolution_percentage=int(scale*100)
cam.sensor_fit='VERTICAL'; cam.angle_y=2*math.atan((K*H*1.02)/9.5); cam.dof.use_dof=True; cam.dof.focus_distance=12.5; cam.dof.aperture_fstop=.32
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'; S.cycles.max_bounces=7; S.cycles.transmission_bounces=6; S.cycles.volume_bounces=0; S.cycles.caustics_refractive=False; S.cycles.caustics_reflective=False; S.cycles.sample_clamp_indirect=4
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.render.image_settings.file_format='PNG'; S.render.filepath=out
bpy.ops.render.render(write_still=True)
