import sys
from rl import *
OUTB='/home/claude/work/bg'; P=math.pi
def scene(sky,sun,cloud=.5,ccol='#ffffff',haze=.0,exp=0,stars=False,cl_scale=2.2,cshade=.55,sund=(1,1,1),sunsize=2):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=int(os.environ.get('SMP','48')); c.use_adaptive_sampling=True; c.adaptive_threshold=.04; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=5; c.transparent_max_bounces=24
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - High Contrast'; s.view_settings.exposure=exp+.45; s.render.image_settings.file_format='PNG'; s.render.film_transparent=False; s.render.image_settings.color_mode='RGBA'
    w=D.worlds.new('w'); s.world=w; w.use_nodes=True; nt=w.node_tree; N=nt.nodes; L=nt.links; bg=N['Background']
    tc=N.new('ShaderNodeTexCoord'); sep=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],sep.inputs[0])
    r=N.new('ShaderNodeValToRGB'); mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=-.05; mr.inputs[2].default_value=.75; L.new(sep.outputs['Z'],mr.inputs[0]); L.new(mr.outputs[0],r.inputs[0])
    e=r.color_ramp.elements; cols=[hexc(x) for x in sky]; e[0].position=0; e[0].color=cols[0]; e[1].position=1; e[1].color=cols[-1]
    for k in range(1,len(cols)-1): x=e.new(k/(len(cols)-1)); x.color=cols[k]
    out=r.outputs[0]
    # clouds: project direction on a plane so they shrink toward the horizon
    dv=N.new('ShaderNodeVectorMath'); dv.operation='DIVIDE'; cb=N.new('ShaderNodeCombineXYZ'); ad=N.new('ShaderNodeMath'); ad.operation='ADD'; ad.inputs[1].default_value=.16; L.new(sep.outputs['Z'],ad.inputs[0]); [L.new(ad.outputs[0],cb.inputs[i]) for i in range(3)]; L.new(tc.outputs['Generated'],dv.inputs[0]); L.new(cb.outputs[0],dv.inputs[1])
    if cloud:
        n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=cl_scale; n.inputs['Detail'].default_value=9; n.inputs['Roughness'].default_value=.58; L.new(dv.outputs[0],n.inputs['Vector'])
        cr=N.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.62-.25*cloud; cr.color_ramp.elements[1].position=.80-.2*cloud; L.new(n.outputs[0],cr.inputs[0])
        n2=N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=cl_scale*1.02; n2.inputs['Detail'].default_value=9; n2.inputs['Roughness'].default_value=.6
        of=N.new('ShaderNodeVectorMath'); of.operation='ADD'; of.inputs[1].default_value=(.05,.03,.12); L.new(dv.outputs[0],of.inputs[0]); L.new(of.outputs[0],n2.inputs['Vector'])
        sh=N.new('ShaderNodeValToRGB'); sh.color_ramp.elements[0].position=.42; sh.color_ramp.elements[1].position=.7; cc=hexc(ccol); sh.color_ramp.elements[0].color=cc; sh.color_ramp.elements[1].color=tuple(x*cshade for x in cc[:3])+(1,); L.new(n2.outputs[0],sh.inputs[0])
        fd=N.new('ShaderNodeMapRange'); fd.inputs[1].default_value=.0; fd.inputs[2].default_value=.14; L.new(sep.outputs['Z'],fd.inputs[0]); mu=N.new('ShaderNodeMath'); mu.operation='MULTIPLY'; L.new(cr.outputs[0],mu.inputs[0]); L.new(fd.outputs[0],mu.inputs[1])
        mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; L.new(mu.outputs[0],mx.inputs[0]); L.new(out,mx.inputs[6]); L.new(sh.outputs[0],mx.inputs[7]); out=mx.outputs[2]
    if stars:
        v=N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value=95; L.new(tc.outputs['Generated'],v.inputs['Vector']); sr=N.new('ShaderNodeValToRGB'); sr.color_ramp.elements[0].position=.0; sr.color_ramp.elements[0].color=(2.2,2.2,2.4,1); sr.color_ramp.elements[1].position=.06; sr.color_ramp.elements[1].color=(0,0,0,1); L.new(v.outputs['Distance'],sr.inputs[0]); a=N.new('ShaderNodeMix'); a.data_type='RGBA'; a.blend_type='ADD'; a.inputs[0].default_value=1; L.new(out,a.inputs[6]); L.new(sr.outputs[0],a.inputs[7]); out=a.outputs[2]
    L.new(out,bg.inputs[0]); bg.inputs[1].default_value=1
    if sun:
        l=D.lights.new('s','SUN'); l.energy=sun[0]; l.angle=math.radians(sunsize); l.color=hexc(sun[3])[:3]; o=D.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(math.radians(90-sun[1]),0,math.radians(sun[2]))
    return s
def cam(loc,rx,fov,w,h):
    s=bpy.context.scene; c=D.cameras.new('c'); c.angle=math.radians(fov); c.sensor_fit='HORIZONTAL'; c.clip_end=4000; o=D.objects.new('c',c); s.collection.objects.link(o); s.camera=o; o.location=loc; o.rotation_euler=(math.radians(90+rx),0,0); s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
def grid(sx,sy,nx,ny,fn,m,loc=(0,0,0)):
    import bmesh
    me=D.meshes.new('g'); vs=[]; fs=[]
    for j in range(ny+1):
        for i in range(nx+1): x=(i/nx-.5)*sx+loc[0]; y=(j/ny)*sy+loc[1]; vs.append((x,y,fn(x,y)+loc[2]))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; fs.append((a,a+1,a+nx+2,a+nx+1))
    me.from_pydata(vs,[],fs); o=D.objects.new('g',me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); [setattr(p,'use_smooth',True) for p in me.polygons]; return o
def gmat(tex,tint,scale,bump=.5,rough=.95): return mat(tint,rough,tex=SURF+tex+'_c.webp',texscale=scale,bump=bump,bscale=scale*9)
def fogmat(m,col,dist):
    # aerial perspective: fade to haze with distance
    nt=m.node_tree; N=nt.nodes; L=nt.links; out=[n for n in N if n.type=='OUTPUT_MATERIAL'][0]; src=out.inputs[0].links[0].from_socket; cd=N.new('ShaderNodeCameraData'); mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=dist[0]; mr.inputs[2].default_value=dist[1]; mr.inputs[4].default_value=dist[2]; L.new(cd.outputs['View Distance'],mr.inputs[0]); em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=hexc(col); mx=N.new('ShaderNodeMixShader'); L.new(mr.outputs[0],mx.inputs[0]); L.new(src,mx.inputs[1]); L.new(em.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],out.inputs[0]); return m
def cardmat(n,tint=(1,1,1),emit=0):
    m=D.materials.new('c'); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']; t=N.new('ShaderNodeTexImage'); t.image=D.images.load(f'/home/claude/work/cards/{n}.png'); mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L.new(t.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=tuple(tint)+(1,); L.new(mx.outputs[2],b.inputs['Base Color']); L.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.8; _s=b.inputs.get('Subsurface Weight'); 
    if emit: L.new(mx.outputs[2],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
    return m
_cm={}
def cards(m,items):
    # items: (x,y,z,w,h) upright cards; crossed pairs
    vs=[];fs=[];uv=[]
    for x,y,z,w,h,a in items:
        for q in(a,): 
            dx=math.cos(q)*w/2; dy=math.sin(q)*w/2; k=len(vs); vs+=[(x-dx,y-dy,z),(x+dx,y+dy,z),(x+dx,y+dy,z+h),(x-dx,y-dy,z+h)]; fs.append((k,k+1,k+2,k+3)); uv+=[(0,0),(1,0),(1,1),(0,1)]
    me=D.meshes.new('cards'); me.from_pydata(vs,[],fs); u=me.uv_layers.new(); [setattr(u.data[i],'uv',uv[i]) for i in range(len(uv))]; me.materials.append(m); o=D.objects.new('cards',me); bpy.context.scene.collection.objects.link(o); return o
def water(col,rough=.04,z=0,wave=.12,scale=1.2,sy=400):
    m=D.materials.new('w'); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']; b.inputs['Base Color'].default_value=hexc(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=.0; b.inputs['Specular IOR Level'].default_value=1; b.inputs['IOR'].default_value=1.6
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale*.35,scale,1); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1; n.inputs['Detail'].default_value=5; bp=N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=wave; bp.inputs['Distance'].default_value=1; L.new(tc.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],n.inputs['Vector']); L.new(n.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,sy/2-20,z)); o=bpy.context.object; o.scale=(sy*2,sy,1); bpy.ops.object.transform_apply(scale=True); o.data.materials.append(m); return o
def save(name):
    t=time.time(); bpy.context.scene.render.filepath=f'{OUTB}/{name}.png'; bpy.ops.render.render(write_still=True); print('BG',name,round(time.time()-t,1),flush=True)
def ridge(y,h,sc,m,seed,sx=420,base=-2,pw=1.0,depth=60):
    return grid(sx,depth,220,24,lambda x,yy:base+h*max(0,(.5+.9*noise.fractal(Vector((x*sc,seed,yy*sc*.3)),.9,2.1,6)))**pw*math.sin(min(1,(yy-y)/depth*1.02)*P/1.15),m,(0,y,0))
def treeline(kind,y0,y1,n,h0,h1,fn,tint,seed,xr=(-90,90),haze=None,emit=0,wr=.75):
    if kind in('ivy','bush'): return broadleaf(y0,y1,n,h0,h1,fn,tint,seed,xr,haze,emit)
    if kind=='hemlock2': wr=.5
    r=random.Random(seed); m=cardmat(kind,tint,emit); 
    if haze: fogmat(m,*haze)
    it=[]
    for k in range(n): y=r.uniform(y0,y1); x=r.uniform(*xr)*(y/60 if y>60 else 1); h=r.uniform(h0,h1); it.append((x,y,fn(x,y)-.05*h,h*wr*r.uniform(.85,1.15),h,r.uniform(-.35,.35)))
    it.sort(key=lambda q:-q[1]); return cards(m,it)
def broadleaf(y0,y1,n,h0,h1,fn,tint,seed,xr=(-90,90),haze=None,emit=0):
    # real little trees: a trunk and a crown of leafy sprays
    r=random.Random(seed*7+1); m=cardmat('bush',tint,emit); tm=mat('#4a3826',.95,bump=.6,bscale=3)
    if haze: fogmat(m,*haze); fogmat(tm,*haze)
    vs=[];fs=[];uv=[]
    for k in range(n):
        y=r.uniform(y0,y1); x=r.uniform(*xr)*(y/60 if y>60 else 1); h=r.uniform(h0,h1); z=fn(x,y); cw=h*r.uniform(.3,.42)
        if h>4: cyl((x,y,z+h*.22),h*.022,h*.5,tm,r2=h*.014,bev=0,v=8)
        for q in range(46 if h>4 else 26):
            u=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized()*r.uniform(.45,1); lob=1+.18*math.sin(u.x*5+k)+.15*math.cos(u.z*6+k); c=Vector((x+u.x*cw*lob,y+u.y*cw*lob,z+h*(.62 if h>4 else .42)+u.z*h*(.34 if h>4 else .4)*lob)); w=h*r.uniform(.2,.32); a=r.uniform(-.9,.9); t=r.uniform(-.5,.5)
            dx=Vector((math.cos(a),math.sin(a),0))*w/2; dz=Vector((-math.sin(a)*math.sin(t),math.cos(a)*math.sin(t),math.cos(t)))*w/2; b=len(vs); vs+=[c-dx-dz,c+dx-dz,c+dx+dz,c-dx+dz]; fs.append((b,b+1,b+2,b+3)); uv+=[(0,0),(1,0),(1,1),(0,1)]
    me=D.meshes.new('t'); me.from_pydata(vs,[],fs); u=me.uv_layers.new(); [setattr(u.data[i],'uv',uv[i]) for i in range(len(uv))]; me.materials.append(m); o=D.objects.new('t',me); bpy.context.scene.collection.objects.link(o)
flat=lambda x,y:0.0
def pond(name,sky,sun,**k):
    W,H=600,696
    s=scene(sky,sun,**{a:b for a,b in k.items() if a in('cloud','ccol','exp','stars','cl_scale','cshade','sunsize')}); cam((0,-6,2.6),7.5,50,W,H)
    hz=k.get('haze',('#cfe0ea',(60,420,.75))); g=k.get('ground',('grass','#cfe08a',.25)); gm=fogmat(gmat(*g),*hz); hm=fogmat(gmat(*k.get('hill',('grass','#9fb86a',.03))),*hz)
    if k.get('far',True): ridge(170,k.get('fh',34),.012,hm,k.get('seed',3),700,-3,1.1,120)
    ridge(95,k.get('nh',11),.02,hm,k.get('seed',3)+9,420,-2,1.0,60)
    bank=lambda x,y:.55+.5*noise.noise(Vector((x*.15,y*.1,5)))+max(0,(y-46)*.03)
    if k.get('water'):
        water(*k['water']); grid(160,60,80,20,lambda x,y:bank(x,y) -.9+min(1,(y-34)/6)*.9,gm,(0,34,0)); 
        grid(60,9,80,20,lambda x,y:.28+.22*noise.noise(Vector((x*.4,y*.5,2)))-max(0,(y-.2))*.18,gm,(0,-6,0))
    else: grid(260,140,160,90,lambda x,y:k.get('dune',.35)*noise.fractal(Vector((x*.06,y*.09,1)),.9,2,4)+max(0,(y-46)*.03),gm,(0,-8,0))
    for t in k.get('trees',[]): 
        kd,y0,y1,n,h0,h1,tint=t[:7]; treeline(kd,y0,y1,n,h0,h1,bank if k.get('water') else flat,tint,len(kd)+n,haze=hz,emit=t[7] if len(t)>7 else 0,wr=t[8] if len(t)>8 else .75)
    if k.get('extra'): k['extra']()
    save(name)
G1=[('hemlock2',70,110,150,9,17,(1.5,1.6,1.3)),('bush',44,60,60,3,6,(1.2,1.3,1.0)),('ivy',46,58,26,6,10,(1.5,1.7,1.0)),('cattail',33,37,60,1.6,2.8,(1.2,1.2,1.0))]
def cactus():
    m=mat('#4f7a3a',.7,bump=.5,bscale=6,vary=.4); r=random.Random(4)
    for x,y,h in((-9,20,4.6),(11,26,5.5),(4,48,5),(-20,44,5),(24,52,6)):
        cyl((x,y,h/2),.42,h,m,bev=.2,v=20); [tube([(x,y,h*q),(x+s*1.2,y,h*q+.1),(x+s*1.25,y,h*q+1.5)],.28,m) for s,q in((-1,.45),(1,.58))]
    for k in range(26): x=r.uniform(-30,30); y=r.uniform(6,60); rock((x,y,.1),r.uniform(.15,.7),mat('#b08a5a',.95,bump=.6),k,.3,3)
def lava():
    r=random.Random(3); m=mat('#1c1412',.9,bump=1,bscale=4)
    for k in range(40): x=r.uniform(-34,34); y=r.uniform(3,70); s=r.uniform(.4,2.2); rock((x,y,s*.3),s,m,k,.5,4,(1,1,1.8))
    v=grid(120,120,2,2,flat,mat('#ff5a12',.4,emit='#ff3a04',es=.9,vary=.5,vcol='#ff8a1a',vscale=.2),(0,6,-.05)); cyl((14,150,12),52,60,mat('#2a1a16',.95,bump=1,bscale=.3),r2=7,bev=0); ball((14,150,43),8,mat('#fff',emit='#ff4a0a',es=1.6),(1,1,.4)); tube([(14,130,40),(10,112,25),(16,98,10),(12,90,2)],1.6,mat('#fff',emit='#ff3a06',es=1.5),[.6,1,1.3,2])
def crystals(cols,es):
    def f():
        r=random.Random(6)
        for k in range(34):
            x=r.uniform(-26,26); y=r.uniform(6,60); h=r.uniform(.8,4.5)*(1+y/60); c=r.choice(cols); m=mat(c,.05,trans=.5,coat=1,emit=c,es=es); o=cyl((x,y,h*.45),h*.13,h,m,(r.uniform(-.3,.3),r.uniform(-.35,.35),0),r2=h*.12,bev=0,v=6); cyl((x,y,h*.98),h*.12,h*.3,m,r2=.0,bev=0,v=6)
    return f
def moon(x,y,z,r,c='#fff6dc',es=3):
    def f(): ball((x,y,z),r,mat(c,.8,emit=c,es=es,vary=.3,vcol='#b8b09a',vscale=.05))
    return f
def both(*fs):
    def f(): [q() for q in fs]
    return f
S={
 'duck0':lambda:pond('duck0',['#cfe6f5','#8fc4ee','#4a93d8'],(4.2,38,-40,'#fff2d8'),cloud=.62,water=('#1d4a5a',),trees=G1),
 'duck1':lambda:pond('duck1',['#ffb46a','#f58a5a','#8a5a8a'],(3.6,9,150,'#ffb070'),cloud=.75,ccol='#ffcf9a',cshade=.5,water=('#4a3a3a',),haze=('#f0a070',(50,380,.8)),hill=('grass','#8a7a4a',.03),trees=[(a[0],*a[1:6],(1.3,.95,.6)) for a in G1],exp=.1),
 'duck2':lambda:pond('duck2',['#1c2c50','#101c3c','#060a1c'],(1.1,34,-150,'#9fb8ff'),cloud=.35,ccol='#2a3a60',stars=True,water=('#0a1a30',.03),haze=('#16244a',(40,300,.85)),hill=('grass','#4a6a7a',.03),trees=[(a[0],*a[1:6],(.55,.75,.95)) for a in G1],extra=moon(26,300,120,15),exp=.9),
 'duck3':lambda:pond('duck3',['#ffd9e0','#f7b4cc','#9f9ad8'],(3.2,16,-60,'#ffd6d6'),cloud=.72,ccol='#fff0f4',cshade=.75,water=('#6a5a7a',),haze=('#f6c8d6',(40,330,.85)),hill=('grass','#a8a07a',.03),trees=[('hemlock2',70,110,120,9,17,(1.3,1.2,1.3)),('bloom',44,60,80,4,8,(1.7,1.1,1.5)),('ivy',46,58,40,6,11,(4.2,1.15,2.6)),('cattail',33,37,50,1.6,2.8,(1.2,1.1,1.0))]),
 'duck4':lambda:pond('duck4',['#e6eef4','#c2d4e4','#8fb0cc'],(2.6,22,-50,'#e8f0ff'),cloud=.85,cshade=.78,water=('#5a7a90',.12),ground=('snow','#ffffff',.2),haze=('#dce8f0',(35,300,.9)),hill=('snow','#f4f8ff',.03),trees=[('hemlock2',58,110,190,8,17,(3.4,3.9,4.2)),('thorn',42,56,50,3,5,(3,3.2,3.4)),('dry',33,37,60,1.2,2.2,(1.5,1.6,1.7))]),
 'duck5':lambda:pond('duck5',['#f8e0b0','#a8d0e8','#4a94cc'],(4.6,46,-40,'#fff0d0'),cloud=.3,ground=('sand','#ffe0b0',.16),dune=1.2,hill=('sand','#f0b87a',.02),haze=('#f2d8b0',(50,380,.75)),fh=46,trees=[('dry',8,60,70,1,2.2,(1.3,1.2,1)),('frond',40,70,8,4,7,(1.2,1.3,1))],extra=cactus),
 'duck6':lambda:pond('duck6',['#f6dcc0','#c8cfe0','#7a9cc8'],(3.8,20,-45,'#ffe0b8'),cloud=.6,water=('#3a4040',),ground=('leaves','#ffd8a8',.3),hill=('leaves','#e8a860',.05),haze=('#ecd0b0',(50,380,.75)),trees=[('hemlock2',80,110,60,10,16,(1.4,1.3,1)),('ivy',46,90,150,7,13,(6,1.9,.35)),('bush',42,60,70,3,7,(5,1.5,.4)),('ivy',46,70,60,7,12,(7,3.0,.4)),('cattail',33,37,50,1.6,2.8,(1.5,1.2,.9))]),
 'duck7':lambda:pond('duck7',['#7a2410','#3a120c','#120606'],(1.2,18,160,'#ff8a50'),cloud=.8,ccol='#5a2418',cshade=.3,ground=('cracked','#4a3a36',.2),dune=.5,hill=('rock','#4a3832',.04),haze=('#6a2410',(40,300,.7)),trees=[('thorn',14,60,30,2,5,(.6,.5,.5))],extra=lava,exp=.35),
 'duck8':lambda:pond('duck8',['#ffe6f4','#b8e4f6','#8ab8f0'],(3.6,34,-40,'#fff0f0'),cloud=.75,ccol='#ffe6f6',cshade=.85,water=('#5ac8c8',.03),ground=('grass','#ffb0e0',.25),hill=('snow','#ffc8ec',.03),haze=('#ffdcf0',(50,360,.75)),trees=[('bloom',44,80,110,4,9,(2.6,1.0,2.4)),('hemlock2',66,100,90,8,15,(3.2,2.0,4)),('sunflower',33,38,40,1.6,2.8,(1.4,1,1.2))]),
 'duck9':lambda:pond('duck9',['#3a2a6a','#1a1240','#06041a'],(1.4,40,-40,'#c0a8ff'),cloud=.45,ccol='#4a3a90',cshade=.4,stars=True,water=('#1a1448',.02),ground=('rock','#6a5a9a',.2),hill=('rock','#5a4a90',.03),haze=('#3a2a70',(40,320,.8)),extra=both(crystals(['#7fe0ff','#b78cff','#ff8ad8'],.12),moon(-34,300,110,26,'#c0a0ff',.5)),trees=[('fern',34,50,40,2,4,(.7,1.2,2.2),.4)],exp=.8),
}
# Pipe Hopper panoramas: wide and quiet, sky most of the frame
def pano(name,sky,sun,**k):
    s=scene(sky,sun,**{a:b for a,b in k.items() if a in('cloud','ccol','exp','stars','cl_scale','cshade','sunsize')}); cam((0,-6,5),6,74,1150,480); hz=k.get('haze',('#cfe0ea',(60,420,.75))); hm=fogmat(gmat(*k.get('hill',('grass','#9fb86a',.03))),*hz); gm=fogmat(gmat(*k.get('ground',('grass','#cfe08a',.25))),*hz)
    ridge(260,k.get('fh',70),.008,fogmat(gmat(*k.get('mount',('rock','#8a94a0',.02))),*hz),5,1100,-3,1.3,160); ridge(120,k.get('nh',20),.015,hm,14,600,-2,1,70); grid(500,120,120,40,lambda x,y:.8*noise.noise(Vector((x*.05,y*.05,3))),gm,(0,0,0))
    for t in k.get('trees',[]): treeline(t[0],t[1],t[2],t[3],t[4],t[5],flat,t[6],len(t[0])+t[3],xr=(-110,110),haze=hz)
    if k.get('extra'): k['extra']()
    save(name)
def cave():
    s=scene(['#0a0a10','#050508'],None,cloud=0,exp=.6); cam((0,-6,5),0,74,1150,480); m=mat('#5a5260',.85,tex=SURF+'rock_c.webp',texscale=.12,bump=1,bscale=1.5)
    grid(300,90,240,80,lambda x,y:2.2*noise.fractal(Vector((x*.07,y*.07,2)),.9,2.1,6)-3,m,(0,0,0)); grid(300,90,240,80,lambda x,y:20-7*abs(noise.fractal(Vector((x*.05,y*.06,9)),.9,2.1,6))-y*.09,m,(0,0,0)); r=random.Random(8)
    for k in range(60):
        x=r.uniform(-70,70); y=r.uniform(16,60); h=r.uniform(4,13); u=r.random()<.5; cyl((x,y,(17-h/2) if u else h/2-2.5),r.uniform(.7,1.8),h,m,(P if u else 0,0,0),r2=.08,bev=0,v=14)
    for k in range(16): x=r.uniform(-55,55); y=r.uniform(14,46); c=r.choice(['#3ad0ff','#a060ff','#ff8a3a']); h=r.uniform(1,3); [cyl((x+q*.7,y,h*.3-1.5),h*.16,h*(1-.3*abs(q)),mat(c,.05,emit=c,es=.7,coat=1),(0,q*.45,0),r2=.02,bev=0,v=6) for q in(-1,0,1)]; l=D.lights.new('p','POINT'); l.energy=1400*h; l.color=hexc(c)[:3]; l.shadow_soft_size=1; o=D.objects.new('p',l); s.collection.objects.link(o); o.location=(x,y-2,2)
    save('hop3')
PT=[('hemlock2',50,130,190,9,18,(1.5,1.6,1.3)),('bush',26,60,70,3,6,(1.2,1.3,1.0)),('ivy',30,60,40,6,10,(1.5,1.7,1.0))]
S.update(
 hop0=lambda:pano('hop0',['#d4e9f6','#8fc4ee','#3f8ad6'],(4.2,40,-40,'#fff2d8'),cloud=.62,trees=PT),
 hop1=lambda:pano('hop1',['#ffbe78','#f08a62','#7a5a94'],(3.4,10,140,'#ffb070'),cloud=.75,ccol='#ffd2a0',cshade=.5,haze=('#f0a878',(50,400,.8)),hill=('grass','#9a8a4a',.03),trees=[(a[0],*a[1:6],(1.4,1.0,.6)) for a in PT]),
 hop2=lambda:pano('hop2',['#26386a','#121e44','#070b20'],(1.1,34,-150,'#9fb8ff'),cloud=.4,ccol='#34467a',stars=True,haze=('#1a2a56',(40,340,.85)),hill=('grass','#4a6a7a',.03),trees=[(a[0],*a[1:6],(.55,.75,.95)) for a in PT],extra=moon(110,500,190,20),exp=1.0),
 hop3=cave)
for n in sys.argv[1:]: S[n]()
