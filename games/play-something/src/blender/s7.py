import sys; sys.argv=['x']
exec(open('s6.py').read().rsplit('for n in sys.argv',1)[0])
which=os.environ['W7']
if which=='a':
    # planet limb for the invasion
    reset('front',env=.12,key=0); s=bpy.context.scene; l=D.lights.new('s','SUN'); l.energy=5; l.color=(1,.94,.86); o=D.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(math.radians(50),0,math.radians(-55))
    m=mat('#0c3a6a',.35,vary=1,vcol='#5a6a3a',vscale=.9,bump=.1,bscale=3); b=ball((0,0,0),10,m,seg=128); b.rotation_euler=(1.1,.4,.2)
    nt=(cm:=mat('#ffffff',.9)).node_tree; N=nt.nodes; L=nt.links; n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=.55; n.inputs['Detail'].default_value=12; n.inputs['Roughness'].default_value=.66; tc=N.new('ShaderNodeTexCoord'); L.new(tc.outputs['Object'],n.inputs['Vector']); r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.5; r.color_ramp.elements[1].position=.72; L.new(n.outputs[0],r.inputs[0]); L.new(r.outputs[0],N['Principled BSDF'].inputs['Alpha']); ball((0,0,0),10.05,cm,seg=128)
    am=D.materials.new('atm'); am.use_nodes=True; nt=am.node_tree; N=nt.nodes; L=nt.links; e=N.new('ShaderNodeEmission'); e.inputs[0].default_value=(.25,.6,1,1); e.inputs[1].default_value=1.6; t=N.new('ShaderNodeBsdfTransparent'); lw=N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.12; p=N.new('ShaderNodeMath'); p.operation='POWER'; p.inputs[1].default_value=2.2; mx=N.new('ShaderNodeMixShader'); L.new(lw.outputs['Facing'],p.inputs[0]); L.new(p.outputs[0],mx.inputs[0]); L.new(t.outputs[0],mx.inputs[1]); L.new(e.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],N['Material Output'].inputs[0]); ball((0,0,0),10.16,am,seg=128)
    shot('_planet',760,184,15.2,72,cy=8.5)
    reset('front'); m=mat('#d8261c',.1,coat=1,sss=.2); blob([(-.3,0,-.1,1.0),(.3,0,-.1,1.0),(0,.25,-.1,1.0),(0,-.25,-.1,1.0)],m,.06); [ball((math.cos(a)*.22,math.sin(a)*.22,.52),.2,mat('#3f8f2c',.4),(1.3,.45,.2),(0,.25,a)) for a in [k*1.257 for k in range(5)]]; shot('tomato',72,72,2.3)
    reset('top'); o=mat('#e8681a',.55,bump=.2,bscale=14); y=mat('#f4c81a',.15,coat=1); sk=mat('#c98d66',.45,sss=.3); ry=mat('#f2f6d0',.3,emit='#e8ffb0',es=.3)
    ball((0,0,0),.8,o,(1.12,.62,.6))
    for s in(-1,1): tube([(s*.72,.05,.0),(s*.86,.42,.05),(s*.5,.8,.05)],.19,o); ball((s*.45,.9,.05),.18,sk); box((s*.5,0,.44),(.13,.92,.06),ry,.02)
    ball((0,.0,.6),.5,y,(1,1.08,.8)); ball((0,.4,.52),.36,y,(1.1,.75,.3)); box((0,0,1.0),(.12,.8,.06),y,.03); shot('worker',100,100,2.45)
    # laboratory shelf, out of focus
    s=scene(['#a8bccb','#8aa2b4'],None,cloud=0,exp=-.2); cam((0,-7,1.6),0,42,640,744); w=mat('#5a6f80',.7); box((0,4.5,1.5),(20,.2,14),w,0); sh=mat('#c9d2d8',.3,.4); r=random.Random(4)
    for z in(-1.4,.55,2.5,4.4): box((0,3.6,z),(20,1.5,.12),sh,.02)
    for z in(-1.4,.55,2.5):
        x=-4.2
        while x<4.2:
            h=r.uniform(.6,1.35); w_=r.uniform(.2,.38); c=r.choice(['#2a90d0','#d0465a','#38b07a','#e0a030','#8a5ad0','#d8e4ea']); g=mat('#e4f2fa',.02,trans=.95,ior=1.2); cyl((x,3.4,z+.06+h/2),w_,h,g,bev=.05); cyl((x,3.4,z+.08+h*.3),w_*.9,h*.55,mat(c,.1,trans=.4,emit=c,es=.25),bev=.03); cyl((x,3.4,z+h+.16),w_*.45,.2,mat('#e8eef2',.4)); x+=w_*2+r.uniform(.1,.35)
    [ (lambda l,o:(setattr(l,'energy',420),setattr(l,'size',3),s.collection.objects.link(o),setattr(o,'location',(x,-2,6)),setattr(o,'rotation_euler',(.5,0,0))))(l:=D.lights.new('a','AREA'),D.objects.new('a',l)) for x in(-3,3)]
    cd=s.camera.data; cd.dof.use_dof=True; cd.dof.focus_distance=2.2; cd.dof.aperture_fstop=.34; save('lab')
else:
    s=scene(['#e0703a','#8a3a5a','#2a1f4a','#0c0c24','#05060f'],(1.2,8,170,'#ff9a5a'),cloud=.6,ccol='#6a3a52',cshade=.4,stars=True,exp=.55); cam((0,-6,2.2),17,52,640,880); hz=('#8a3f4a',(50,380,.8)); hm=fogmat(gmat('rock','#3a3440',.03),*hz)
    ridge(170,46,.012,hm,4,700,-3,1.2,120); ridge(90,12,.02,fogmat(gmat('rock','#241f2a',.03),*hz),12,420,-2,1,60); grid(260,140,60,40,lambda x,y:.3*noise.noise(Vector((x*.1,y*.1,1))),fogmat(gmat('mud','#5a4a44',.2),*hz),(0,-8,0)); treeline('hemlock2',50,85,70,5,9,flat,(.35,.35,.4),3,haze=hz); ball((46,300,205),13,mat('#fff',emit='#ffe9c8',es=3.2,vary=.3,vcol='#b8a890',vscale=.05)); save('guard')
print('S7 done')
