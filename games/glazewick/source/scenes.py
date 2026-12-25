from gear import *
def tag(objs,vis): 
    for r in objs:
        for o in kids(r): o.visible_camera=vis
def pot(p,c,**k):
    e=empty(parent=p,**k); lathe([(0,0),(.38,0),(.42,.08),(.42,.55),(.45,.62),(.4,.64),(.37,.55),(.37,.45)],cer('#e9e2cf',c),parent=e,smooth=3); lathe([(0,.5),(.2,.51),(.37,.47)],mat('wetp',c,rough=.12,coat=1),parent=e,smooth=4,wob=.02); return e
def jar(p,c,h=1,**k):
    e=empty(parent=p,**k); lathe([(0,0),(.36,0),(.4,.08),(.4,.8*h),(.3,.95*h),(.3,1.05*h)],mat('jar',c,rough=.12,coat=1,sss=.0),parent=e,smooth=3); lathe([(0,1.05*h),(.33,1.05*h),(.33,1.18*h),(0,1.2*h)],oak(),smooth=0,parent=e); return e
COL=['#c8432e','#e9b44c','#2f7f86','#8f3d6b','#5d8a3c','#3b5f94','#d98a5b','#efe3cc','#6b3d26','#c8697a']
LET=['#e4572e','#e9b44c','#2f7f86','#efe3cc','#c8324a','#6f9a4a','#3f6fa8','#e08a3c','#8fc4ac']
def plaster(): return mat('plaster','#b9a88f',rough=.9,bump=.35,bscale=5,color2='#a8957a',vscale=2)
def title(night=True):
    reset(); root=empty(); rnd=random.Random(7)
    for i in range(6): box((0,-3.2+i*1.72,-.2),(34,1.7,.4),mat('plank%d'%i,['#6b3d20','#7a4826','#63381d'][i%3],rough=.42,coat=.35,kind='wood',color2=['#93602f','#a06c3a','#8a5730'][i%3]),.03)
    box((0,-4.12,-.6),(34,.14,1.0),walnut(),.03)
    w=plaster(); WX,WZ,WW,WH=-6.6,5.4,5.0,5.2; Y=7.2
    box((-15,Y,6),(2*(15+WX-WW/2),.5,16),w,0); box((WX+WW/2+10,Y,6),(20,.5,16),w,0); box((WX,Y,WZ-WH/2-4),(WW,.5,8),w,0); box((WX,Y,WZ+WH/2+4),(WW,.5,8),w,0)
    fr=mat('frame','#e6dcc6',rough=.5,bump=.1); 
    for x in(-WW/2,0,WW/2): box((WX+x,Y-.1,WZ),(.2,.4,WH+.2),fr,.03)
    for z in(-WH/2,.3,WH/2): box((WX,Y-.1,WZ+z),(WW+.2,.38,.2),fr,.03)
    box((WX,Y-.5,WZ-WH/2-.15),(WW+.8,1.1,.18),fr,.04)
    # outside
    N=glow('#0f2036' if night else '#a9d3ea',.55 if night else 2.2); box((WX-2,Y+14,WZ+2),(50,.1,40),N,0)
    if night:
        ball((WX+.2,Y+12,WZ+2.9),1.15,glow('#fff3d6',5),(1,.2,1)); 
        for i in range(90): ball((WX-9+rnd.random()*18,Y+13,WZ-3+rnd.random()*12),rnd.uniform(.02,.055),glow('#ffffff',5),seg=8)
    for i in range(8): pine(loc=(WX-7+i*2.0,Y+6+rnd.random()*3,-1.5+rnd.random()),sc=2.4+rnd.random())
    lighthouse(loc=(WX+2.6,Y+9,1.6),sc=2.2)
    # sill
    tulip(loc=(WX-1.6,Y-.55,WZ-WH/2+1.05),sc=.75); lathe([(0,0),(.25,0),(.36,.5),(.4,.55),(.34,.55)],cer('#c8553d'),(WX-1.6,Y-.55,WZ-WH/2-.06),smooth=2); jar(None,'#8fc4ac',.8,loc=(WX+1.6,Y-.5,WZ-WH/2-.06))
    # shelves
    for z in(3.2,5.9,8.6):
        box((5.6,Y-.9,z),(12.6,1.5,.16),oak(),.03)
        x=-.3
        while x<11.6:
            k=rnd.random(); s=rnd.uniform(.9,1.25); y=Y-1.0+rnd.uniform(-.2,.2)
            if k<.42: jar(None,rnd.choice(COL),rnd.uniform(.8,1.5),loc=(x,y,z+.08),sc=s); x+=.98*s
            elif k<.6: teacup(loc=(x+.2,y,z+.08),sc=.75,rot=(0,0,rnd.random())); x+=1.6
            elif k<.75: pot(None,rnd.choice(COL),loc=(x,y,z+.08),sc=1.15); x+=1.1
            elif k<.86: lathe([(0,0),(.4,0),(.62,.5),(.5,1.0),(.2,1.3),(.24,1.5),(.2,1.5)],cer(rnd.choice(COL),'#efe3cc'),(x+.15,y,z+.08)); x+=1.4
            else:
                for b in range(rnd.randint(2,4)): box((x,y,z+.08+.6),(.22,1.0,1.2+rnd.random()*.2),matte(rnd.choice(COL)),.03); x+=.25
                x+=.55
    kiln(loc=(9.0,3.6,.08),sc=1.55,rot=(0,0,-.35))
    # props on the bench
    for i,(x,y) in enumerate(((-9.4,-1.6),(-8.5,-2.3),(-9.9,-2.7),(-8.9,-.8))): pot(None,COL[i],loc=(x,y,0),sc=1.15)
    lathe([(0,0),(.55,0),(.62,.1),(.6,1.3),(.66,1.4),(.56,1.4),(.52,1.2)],cer('#2f7f86','#8fc4ac'),(-6.8,1.4,0),smooth=3)
    for i,f in enumerate((t_small,t_med,t_big,t_med,t_small)): g=empty((-6.8+(i-2)*.16,1.4+(i%2)*.2,2.0),(rnd.uniform(-.1,.1),pi+.0+(i-2)*.16,0)); f(p=g,rot=(0,-.62,0),sc=1.15)
    lantern(loc=(-4.0,2.2,0),sc=1.5); candle(loc=(6.3,-1.0,0),sc=.95,rot=(0,0,-.5))
    box((1.9,2.6,.16),(2.3,1.6,.32),matte('#8f3d6b'),.05,(0,0,.2)); box((1.95,2.6,.44),(2.0,1.4,.26),matte('#2f7f86'),.05,(0,0,-.1)); teacup(loc=(1.9,2.5,.58),sc=.95)
    for i in range(16): ball((rnd.uniform(-10,10),rnd.uniform(-3.4,-1.6),0),1,mat('wetp',rnd.choice(COL[:6]),rough=.12,coat=1),(rnd.uniform(.05,.2),rnd.uniform(.05,.16),.02),seg=20)
    acorn(loc=(7.9,-2.4,.42),rot=(1.4,.3,.5),sc=.5)
    cast=[tansy(loc=(-3.0,-.7,0),rot=(0,0,.35),sc=1.0),bodge(loc=(.9,-1.5,0),rot=(0,0,.45),sc=.95),quill(loc=(4.4,-.3,0),rot=(0,0,.5),sc=1.1)]
    letters=[]; adv=[1.55,.9,1.15,1.1,1.15,1.65,.8,1.15,1.25]; x=-sum(adv)/2+.2
    for ch,a,c in zip('Glazewick',adv,LET):
        z=7.0+(.12 if len(letters)%2 else -.08); e=empty((x+a/2,.6,z)); text(ch,cer(c),1.95 if ch!='G' else 2.1,.34,.06,font=FONT,parent=e)
        letters.append(e); x+=a
    dg=bpy.context.evaluated_depsgraph_get(); dg.update()
    for e in letters:
        t=e.children[0]; bb=[e.matrix_world.inverted()@t.evaluated_get(dg).matrix_world@Vector(c) for c in t.evaluated_get(dg).bound_box]; zt=max(b.z for b in bb); w0=max(b.x for b in bb)*.55
        cyl((0,0,zt-.12),(0,0,8),.018,matte('#d8c7a4'),parent=e,seg=8); ball((0,0,zt+.02),.07,brass(),parent=e,seg=16)
    if night:
        world('#1b2a44',.25); area((WX+1,Y+3,WZ+4),(-1,0,0),5,900,'#9db9ff'); point((-4.0,2.2,1.1),160,'#ffa95a',.25); area((-1,-6,12),(0,1,1),5,900,'#ffc78a'); point((9.0,1.2,1.4),420,'#ff7a30',.4); point((6.3,-1.0,1.7),45,'#ffa040',.08); area((12,-9,6),(3,0,2),6,220,'#ffb070'); area((3,-1,9.5),(3,6,6),6,260,'#ffbf85')
    else:
        world('#cfe3f0',.75); sun((.95,0,-2.45),4.2,'#fff0d2',.03); area((WX,Y-.8,WZ),(0,-1,0),4.6,800,'#dcefff'); area((2,-8,12),(0,1,2),8,1100,'#fff4e4'); point((9.0,1.2,1.4),200,'#ff7a30',.4)
    cam((0,-17.5,5.0),(0,2,3.35),36,fstop=.9,focus=17.2)
    return cast,letters
def shoot_title(night,w,h,spp):
    n='night' if night else 'day'; cast,letters=title(night); S=bpy.context.scene
    tag(cast+letters,False); render('title_'+n,w,h,spp)
    everything=[o for o in S.objects if o.type!='LIGHT']
    for grp,nm in((cast,'cast_'),(letters,'letters_')):
        for o in everything: o.visible_camera=False
        tag(grp,True); render(nm+n,w,h,spp+8,alpha=True)
    tag(letters,False); t2=tansy(loc=(-3.0,-.7,0),rot=(0,0,.35),hide=True); tag([cast[0]],False)
    for o in kids(cast[0]): o.hide_render=True
    render('hide_'+n,w,h,spp+4,alpha=True)
def nightsky(top='#0b1a33',bot='#31507a',e=1,stars=260,Y=40,seed=1):
    m=D.materials.new('sky'); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; N.clear(); o=N.new('ShaderNodeOutputMaterial'); em=N.new('ShaderNodeEmission'); r=N.new('ShaderNodeValToRGB'); t=N.new('ShaderNodeTexCoord'); s=N.new('ShaderNodeSeparateXYZ'); L.new(t.outputs['Generated'],s.inputs[0]); L.new(s.outputs[2],r.inputs[0]); 
    nz=N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=5; nz.inputs['Detail'].default_value=9; nz.inputs['Distortion'].default_value=.8; mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.6,1,2.6); mp.inputs['Rotation'].default_value=(0,.35,0); L.new(t.outputs['Generated'],mp.inputs['Vector']); L.new(mp.outputs[0],nz.inputs['Vector'])
    cr_=N.new('ShaderNodeValToRGB'); L.new(nz.outputs[0],cr_.inputs[0]); cr_.color_ramp.elements[0].position=.42; cr_.color_ramp.elements[0].color=(.75,.75,.75,1); cr_.color_ramp.elements[1].position=.72; cr_.color_ramp.elements[1].color=(2.6,2.3,2.3,1)
    mx=N.new('ShaderNodeVectorMath'); mx.operation='MULTIPLY'; L.new(r.outputs[0],mx.inputs[0]); L.new(cr_.outputs[0],mx.inputs[1]); L.new(mx.outputs[0],em.inputs[0]); L.new(em.outputs[0],o.inputs[0]); em.inputs[1].default_value=e
    r.color_ramp.elements[0].color=hexc(bot); r.color_ramp.elements[1].color=hexc(top); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.75; box((0,Y,10),(110,.1,60),m,0); g=random.Random(seed)
    for i in range(stars): ball((g.uniform(-40,40),Y-1,g.uniform(4,36)),g.uniform(.02,.075),glow('#ffffff',4),seg=6)
def fullmoon(x,y,z,r,c,e):
    m=mat('moonm',c,emit=e); N=m.node_tree.nodes; L=m.node_tree.links; b=next(n for n in N if n.type=='BSDF_PRINCIPLED'); t=N.new('ShaderNodeTexCoord'); n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.7; n.inputs['Detail'].default_value=10; L.new(t.outputs['Object'],n.inputs['Vector']); q=N.new('ShaderNodeValToRGB'); L.new(n.outputs[0],q.inputs[0]); q.color_ramp.elements[0].position=.4; q.color_ramp.elements[0].color=[v*.45 for v in hexc(c)[:3]]+[1]; q.color_ramp.elements[1].position=.6; q.color_ramp.elements[1].color=hexc(c); L.new(q.outputs[0],b.inputs['Emission Color']); b.inputs['Base Color'].default_value=(0,0,0,1); ball((x,y,z),r,m,seg=96)
def forest(n,xr,yr,zf,sr,seed=1,skip=None):
    g=random.Random(seed); b=pine(loc=(0,-200,0)); K=[o for o in kids(b) if o.type=='MESH']
    for i in range(n):
        x,y=g.uniform(*xr),g.uniform(*yr)
        if skip and skip(x,y): continue
        s=g.uniform(*sr); e=empty((x,y,zf(x,y)),(0,0,g.uniform(0,6)),(s,s,s*g.uniform(.9,1.3)))
        for o in K: c=D.objects.new('pn',o.data); link(c,e); c.location=o.location; c.rotation_euler=o.rotation_euler; c.scale=o.scale
def hz(x,y,L): 
    return max(cz+h*math.sqrt(max(0,1-((x-cx)/w)**2-((y-cy)/(w*.35))**2)) for cx,cy,cz,w,h in L)
def turf(a,b): return mat('turf',a,rough=1,bump=1.6,bscale=9,color2=b,vscale=2.2)
def hill(x,y,z,w,h,m): ball((x,y,z),1,m,(w,w*.35,h),seg=64)
def grass(n,xr,yr,m,seed=1,h=(.4,1.0)):
    g=random.Random(seed); base=plate([(-.035,0),(.035,0),(.02,.5),(0,1),(-.02,.5)],.012,m,bev=.004); b=base.children[0]
    me=[]
    for i in range(n):
        o=D.objects.new('gr',b.data); link(o); s=g.uniform(*h); o.location=(g.uniform(*xr),g.uniform(*yr),0); o.scale=(1.4*s,s,1); o.rotation_euler=(pi/2+g.uniform(-.25,.25),g.uniform(-.25,.25),g.uniform(-.6,.6))
    D.objects.remove(b); D.objects.remove(base)
def garden():
    reset(); nightsky(); g=random.Random(3); fullmoon(9,34,17,3.0,'#fff1cf',2.2)
    H=[(-14,26,-2,20,8),(16,24,-3,24,8.5),(0,15,-3.4,34,5)]; [hill(*q,turf(*c)) for q,c in zip(H,(('#2b5a3a','#1b3f28'),('#24523c','#173624'),('#3b7044','#26502f')))]; forest(150,(-26,28),(18,29),lambda x,y:hz(x,y,H)-.25,(.7,1.7),4,lambda x,y:-13<x<-5 and y<21)
    cottage(loc=(-9,16,1.4),sc=2.1,rot=(0,0,.3)); 
    for x,y,s in((-15,17,3.0),(-12.6,18,2.5),(13.5,17,3.2),(16.5,15,2.7),(10.6,18.5,2.3)): (pine if s!=2.7 else tree)(loc=(x,y,1.0),sc=s)
    box((0,3,-.5),(60,26,1),mat('soil','#22361f',rough=1,bump=1,bscale=6,color2='#1a2a18'),0); grass(5200,(-15,15),(-5,8),leaf('#3f7a3a','#265c33'),2,(.35,.9))
    F=[(daisy,'#fbf4e4'),(daisy,'#f2a7a0'),(tulip,'#c8324a'),(tulip,'#e9a23c'),(daisy,'#c9b8ee')]
    for i in range(26):
        s=g.choice((-1,1)); x=s*(3.0+abs(g.gauss(0,1))*3.4); f,c=g.choice(F); q=g.uniform(.8,1.5); f(c=c,loc=(x,g.uniform(-4,3),1.2*q),sc=q,rot=(0,g.uniform(-.2,.2),g.uniform(-.5,.5)))
    for x,y in((-9.5,-3.5),(9.8,-3.0),(-6,6),(7,7)): lantern(loc=(x,y,0),sc=1.3); point((x,y,.9),70,'#ffa95a',.2)
    world('#27406b',.35); area((14,10,22),(0,2,0),8,5200,'#b9ccff'); area((-12,-14,8),(0,4,2),6,700,'#ffc890'); cam((0,-19,5.2),(0,10,6.6),35)
def pond():
    reset(); nightsky('#0e2430','#5a8f92',.9,160,seed=5); g=random.Random(9); fullmoon(-9,34,15,2.6,'#ffe9bd',2.2)
    wat=mat('water','#0d2f35',rough=.06,bump=.18,bscale=1.6,coat=1); box((0,18,-.5),(90,60,1),wat,0); H=[(-20,30,-1,22,6),(20,32,-1,24,7)]; [hill(*q,turf(*c)) for q,c in zip(H,(('#2f6a5a','#1d4a42'),('#27594f','#183d38')))]; forest(190,(-34,38),(23,34),lambda x,y:hz(x,y,H)-.25,(.7,1.8),6,lambda x,y:7<x<16 and y<28 or hz(x,y,H)<.4)
    lighthouse(loc=(11.5,24,1.2),sc=3.2); point((11.5,22,8.2),500,'#ffd48a',.4); boat(loc=(-6.5,16,-.1),sc=1.7,rot=(0,0,-.3)); pad=leaf('#4f8f4a','#2f6d45')
    for i in range(64):
        x=g.uniform(-13,13); y=g.uniform(-7.5,13); r=g.uniform(.5,1.15); a=g.uniform(0,6); P=[(0,0)]+[(r*math.cos(t+a),r*math.sin(t+a)) for t in np.linspace(.22,2*pi-.22,30)]; q=plate(P,.06,pad,(x,y,.06),(-pi/2,0,0),bev=.02)
        if i%4==0 and abs(x)>4:
            for ring,(n,l,t) in enumerate(((9,.5,.5),(7,.4,1.0),(5,.28,1.35))):
                for j in range(n): b=2*pi*j/n+ring*.3; ball((x+.24*math.cos(b)*(1.3-.3*ring),y+.24*math.sin(b)*(1.3-.3*ring),.2+.1*ring),1,cer('#f4c1c6' if i%8 else '#fbf0dc'),(l*.75,.13,.05),(0,-t,b),seg=18)
    for s in(-1,1):
        for i in range(15): x=s*g.uniform(8.6,14.5); y=g.uniform(-6,4); h=g.uniform(2.6,5.0); d=g.uniform(-.6,.6); tube([(x,y,-.2),(x+d*.3,y,h*.6),(x+d,y,h)],.06,pad,taper=lambda t:1.1-.5*t); cyl((x+d,y,h-.1),(x+d*1.15,y,h+.75),.15,mat('reed','#5a331b',rough=.95,bump=1,bscale=50),bev=.8); tube([(x,y,-.2),(x+s*.5,y,h*.5),(x+s*1.3,y,h*.72)],.07,pad,taper=lambda t:1.2*(1-t)+.05)
    for x,y in((-10,-2.5),(10.4,-3.2)): lantern(loc=(x,y,.0),sc=1.25); point((x,y,.9),70,'#ffa95a',.2)
    world('#2a5560',.45); area((-14,10,22),(0,4,0),8,4800,'#c4e6ff'); area((10,-14,8),(0,4,1),6,650,'#ffc890'); cam((0,-19,5.2),(0,10,6.3),35)
def rooftops():
    reset(); nightsky('#1c1330','#c2583a',.8,150,seed=8); g=random.Random(21); br=['#7d4234','#8d4f3a','#6b382e']
    for r,(y,zb,n) in enumerate(((26,2.5,9),(17,.6,7))):
        for i in range(n):
            x=(i-(n-1)/2)*(7.2-r*.6)+g.uniform(-.8,.8); w=g.uniform(4.4,6.2); h=g.uniform(1.8,3.0); z=zb+g.uniform(-.8,.8); plate([(-w/2,0),(w/2,0),(0,h)],6,mat('tile%d'%(i%3),['#5a2f3a','#6e3a38','#4a2c3c'][i%3],rough=.6,bump=1.2,bscale=9,coat=.2),(x,y,z),bev=.05); box((x,y,z-3),(w*.92,5.4,6),matte('#4a3440'),0)
            for q in(-1,1):
                if g.random()<.75: box((x+q*w*.2,y-2.76,z-.9),(.7,.05,.9),glow('#ffb45e',3),.02)
            cx=x+g.choice((-1,1))*w*.24; box((cx,y-1,z+h*.75),(.9,.9,h*1.3),mat('brk%d'%(i%3),br[i%3],rough=.9,bump=.8,bscale=8),.05); box((cx,y-1,z+h*1.42),(1.15,1.15,.22),matte('#3b2c30'),.04); ball((cx,y-1,z+h*1.5),.3,glow('#ff6a20',6),(1,1,.35))
            if False: 
                for t in range(5): ball((cx+.35*t*t*.3,y-1,z+h*1.5+.8+t*.95),1,mat('smoke%d'%t,'#6b4f5a',rough=1,alpha=.32-.05*t),(.45+.22*t,.4+.2*t,.4+.17*t),seg=24)
    box((0,2,-.6),(60,14,1.2),mat('ledge','#5f3a34',rough=.85,bump=.9,bscale=5,color2='#4b2c2c'),.05)
    for i in range(46): box((-17.2+i*.78,-4.6,.12),(.74,1.0,.34),mat('cap%d'%(i%3),br[i%3],rough=.8,bump=.7,bscale=7),.05,(0,g.uniform(-.02,.02),0))
    for x,s in((-10.6,1.7),(10.8,1.6)): kiln(loc=(x,2.4,.1),sc=s,rot=(0,0,.4 if x<0 else -.4)); point((x*.93,-.6,1.4),500,'#ff7a30',.4)
    for x,y,c in((-6.6,-3.0,1),(6.4,-2.8,3),(-13,-2.6,2),(13.2,-2.4,0),(7.7,-3.2,4)): pot(None,COL[c],loc=(x,y,0),sc=1.4)
    fullmoon(0,34,16,2.4,'#ffd9a8',1.8); world('#8a5068',.9); area((0,8,26),(0,14,0),14,9000,'#ffb9a0'); area((-14,-10,14),(0,16,3),8,5200,'#ffc8a0'); area((-10,-14,9),(0,4,1),6,900,'#ffc890'); cam((0,-19,5.2),(0,10,6.3),35)
def bench():
    reset()
    for i in range(7): box((0,-6+i*2.0,-.2),(26,1.985,.4),mat('plank%d'%i,['#5a3219','#653a1e','#532e17','#5f3520'][i%4],rough=.4,coat=.3,kind='wood',color2=['#7d4c28','#875530','#744526','#80502c'][i%4]),.025)
    g=random.Random(4)
    for i in range(60): x,y=g.uniform(-9.5,9.5),g.uniform(-5.3,5.3); r=g.uniform(.02,.12); ball((x,y,0),1,mat('wetp',g.choice(COL),rough=.3,coat=.6),(r,r*g.uniform(.7,1.2),.012),seg=16)
    world('#8a94a0',.35); area((-9,7,9),(0,0,0),4,2100,'#ffe2ba'); area((9,-6,9),(0,0,0),5,420,'#a8c4ff')
    for o in bpy.context.scene.objects:
        if o.type=='LIGHT': o.visible_glossy=False
    cam((0,0,24),(0,0.001,0),42)
# ---- colouring pages
def paper(w=30,y=6): box((0,y,0),(w*2,.1,w*2),matte('#cfe6ee'),0)
def light_page(): world('#dfeaf2',.8); area((-9,-16,14),(0,0,0),8,2600,'#fff0d8'); area((12,-12,4),(0,0,0),8,700,'#d5e6ff')
def pg_harbour():
    reset(); box((0,9,4),(60,.1,30),matte('#a9d6e6'),0)
    ball((0,4,-1.55),1,matte('#7fa36a'),(9.5,.6,1.9)).location=(-7.2,5,-1.4); lighthouse(loc=(6.6,3.2,-.3),sc=2.1); ball((6.6,4.2,-1.2),1,matte('#9a937f'),(4.2,.6,1.5)); cottage(loc=(-6.9,3.6,.62),sc=1.15); pine(loc=(-9.0,3.8,.45),sc=1.1); tree(loc=(-4.6,3.8,.35),sc=.95)
    b=boat(loc=(-.4,0,-2.3),sc=2.5); tansy(loc=(-1.55,-.2,-.97),sc=.62,rot=(0,0,.3)); quill(loc=(1.35,-.3,-.97),sc=.66,rot=(0,0,.4)); bodge(loc=(-1.9,-1.15,-.02),sc=.01)
    for n,(y,z,c) in enumerate(((-1.5,-2.1,'#4f9db0'),(-2.2,-2.75,'#3f89a0'),(-2.9,-3.4,'#2f7590'))):
        P=[(-12,-3)]+[(-12+i*.25,.24*abs(math.sin((i*.25+n*.9)*1.25))+.1) for i in range(97)]+[(12,-3)]; plate(P,.3,cer(c),(0,y,z),bev=.02)
    cloud(loc=(-5.2,4,4.0),sc=1.25); cloud(loc=(3.2,5,4.9),sc=.95); sunny(loc=(-2.2,6,3.9),sc=1.05); kite(loc=(1.9,1,3.1),sc=.0001); koi(loc=(5.3,-2.6,-1.5),rot=(0,-.6,0),sc=1.1); duck(loc=(-5.6,-1.9,-2.0),sc=.95); butterfly(loc=(3.55,0,2.6),sc=.62,rot=(0,.3,0)); boat(loc=(9.2,2.2,-1.35),sc=.0001)
    g=empty((-7.4,-2.2,-1.75)); crab(loc=(7.9,2.0,.12),sc=.55); bodge(loc=(-3.3,-2.55,-2.45),sc=.62,rot=(0,0,.3)); lathe([(0,-.1),(.9,-.1),(1.15,.18),(1.0,.3),(0,.2)],cer('#e9b44c'),(-3.3,-2.55,-2.55),smooth=3)
    light_page(); cam((0,-30,2.2),(0,0,.9),ortho=18.4,lens=50)
def pg_cabinet():
    reset(); box((0,2,0),(40,.1,30),matte('#efe3cc'),0); L=[('whale',whale,.8),('koi',koi,1.0),('octopus',octopus,.8),('crab',crab,.85),('turtle',turtle,.9),('owl',owl,.82),('bee',bee,.95),('butterfly',butterfly,.85),('frog',frog,.98),('duck',duck,.95),('mouse',mouse,.95),('fox',fox,.98)]
    for i,(n,f,s) in enumerate(L):
        x=(i%4-1.5)*4.5; z=3.35-(i//4)*3.3; e=f(loc=(x,0,z),sc=s); bpy.context.view_layer.update(); P=[o.matrix_world@Vector(c) for o in kids(e) if o.type in('MESH','CURVE') for c in o.bound_box]; dz=z-.55-min(p.z for p in P); dx=x-(min(p.x for p in P)+max(p.x for p in P))/2; e.location=(x+dx,0,z+dz)
        box((x,.5,z-.72),(4.2,1.6,.16),oak(),.03); text(n.capitalize(),black(),.5,.04,.0,(x,-.4,z-1.15),font=FONT)
    light_page(); cam((0,-30,2.5),(0,0,0),ortho=18.6)
def pg_card():
    reset(); box((0,4,0),(40,.1,30),matte('#f3d9a4'),0); C=['#e4572e','#2f7f86','#c8324a','#6f9a4a','#3f6fa8','#e08a3c']
    x=0
    def row(s,z,size):
        dg=bpy.context.evaluated_depsgraph_get(); L=[]; X=0
        for i,ch in enumerate(s):
            if ch==' ': X+=size*.36; continue
            t=text(ch,cer(C[i%6]),size,.3,.05,(0,0,z),font=FONT); dg.update(); bb=t.evaluated_get(dg).bound_box; w=max(b[0] for b in bb)-min(b[0] for b in bb); L.append((t,X+w/2)); X+=w+size*.05
        for t,p in L: t.location.x=p-X/2
    row('Many happy',3.7,1.95); row('returns',1.95,1.75)
    cake(loc=(0,0,-4.4),sc=2.35); gift(loc=(-5.6,-.4,-4.4),sc=1.45,rot=(0,0,.35)); gift(loc=(-7.9,.5,-4.4),sc=.95,rot=(0,0,-.3)); quill(loc=(5.6,-.8,-4.4),sc=1.05,rot=(0,0,.4)); balloons(loc=(7.4,.6,-3.4),sc=1.75); balloons(loc=(-7.3,1.4,-1.9),sc=1.5); teacup(loc=(3.6,-1.4,-4.4),sc=.0001); daisy(loc=(-3.6,.2,-3.3),sc=.95); tulip(loc=(3.5,.9,-3.2),sc=.95)
    box((0,0,-5.0),(40,6,1.15),cer('#8fc4ac'),.05); light_page(); cam((0,-30,2.5),(0,0,-.05),ortho=18.4)
def coral(loc,c,sc=1,seed=1):
    g=random.Random(seed); e=empty(loc,sc=sc); parts=[]; m=cer(c)
    def br(p,a,l,r,d):
        q=(p[0]+math.sin(a)*l,p[1],p[2]+math.cos(a)*l); parts.append(tube([p,((p[0]+q[0])/2+g.uniform(-.06,.06),p[1],(p[2]+q[2])/2),q],r,None,e,taper=lambda t:1-.22*t)); 
        if d: br(q,a-g.uniform(.35,.7),l*.78,r*.78,d-1); br(q,a+g.uniform(.35,.7),l*.78,r*.78,d-1)
        else: parts.append(ball(q,r*1.15,None,parent=e,seg=20))
    br((0,0,0),0,.8,.2,3); bpy.context.view_layer.update(); fuse(parts,m,.05,3); return e
def pg_reef():
    reset(); box((0,9,0),(60,.1,30),matte('#6fb9c9'),0); sand=matte('#ead6a8')
    P=[(-12,-3)]+[(-12+i*.5,.35*math.sin(i*.42)+.25*math.sin(i*.17+1)) for i in range(49)]+[(12,-3)]; plate(P,2,sand,(0,0,-3.5),bev=.06); P=[(-12,-4)]+[(-12+i*.5,.9+.8*math.sin(i*.27+2)+.3*math.sin(i*.6)) for i in range(49)]+[(12,-4)]; plate(P,.5,matte('#4f98ab'),(0,5,-2.8),bev=.06)
    whale(loc=(-4.4,1.5,2.35),sc=2.1); koi(loc=(3.2,0,3.7),sc=1.05); koi(loc=(6.9,.2,2.6),sc=.8,c='#e9b44c'); koi(loc=(1.2,0,1.3),sc=.75,c='#8f3d6b',c2='#f3c0b0'); koi(loc=(-7.4,-.3,-.5),sc=.95,c='#2f7f86',c2='#d8efe6'); octopus(loc=(4.7,-1.2,-2.0),sc=1.65); turtle(loc=(-2.0,-.6,-1.1),sc=1.15,rot=(0,.25,0)); crab(loc=(-5.4,-1.6,-3.75),sc=1.1); 
    coral((-8.0,.6,-3.6),'#e4572e',1.35,3); coral((8.2,.6,-3.7),'#e08a3c',1.35,5); coral((1.0,.9,-3.6),'#c8697a',1.05,8)
    for x,h,s in((-6.5,3.2,1),(-3.2,2.4,2),(2.6,2.8,3),(6.9,3.4,4)): 
        for j in(-1,0,1): plate([(q*w+.16*math.sin(z*2.2+s+j),z) for q,rng in((-1,np.linspace(0,h*(1-.15*abs(j)),14)),(1,np.linspace(h*(1-.15*abs(j)),0,14))) for z in rng for w in(.16*(1-z/h)+.02,)],.1,leaf('#4c9a62','#2f7a5a'),(x+j*.42,1.6,-3.5),bev=.02)
    g=random.Random(2)
    for i in range(22): ball((g.uniform(-9,9),3,g.uniform(-1.5,4.8)),g.uniform(.09,.26),glass('#ffffff',.02) if 0 else cer('#dff2f4'),seg=24)
    key(loc=(.6,-1.6,-4.25),rot=(0,1.2,0),sc=.6); lathe([(0,.1),(.4,.05),(.62,-.2),(.45,-.35),(0,-.4)],cer('#efe3cc','#d98a5b'),(-1.2,-1.5,-4.2)); light_page(); cam((0,-30,1.5),(0,0,.1),ortho=18.4)
def pg_regatta():
    reset(); box((0,12,0),(60,.1,34),matte('#bfe0ec'),0); hill(-6,8,-5.4,9,3.4,leaf('#8fb86a','#7aa95c')); hill(6,7,-5.7,10,3.2,leaf('#6fa35c','#5f9350')); hill(0,4,-6.6,16,3.1,leaf('#5b9452','#4c8648'))
    airballoon(loc=(-5.6,0,-.9),sc=2.0); airballoon(loc=(1.0,-.5,-1.7),sc=2.45,cs=('#2f7f86','#e9b44c','#efe3cc')); airballoon(loc=(6.6,1,.6),sc=1.55,cs=('#8f3d6b','#f4c1c6','#e08a3c')); airballoon(loc=(-1.9,3,2.0),sc=.95,cs=('#3f6fa8','#efe3cc','#6f9a4a'))
    tansy(loc=(1.05,-.9,-.86),sc=.34,rot=(0,0,.4)); kite(loc=(-8.1,-.5,-1.2),sc=1.05,rot=(0,-.2,0)); kite(loc=(4.6,-.8,-1.3),sc=.9,rot=(0,.25,0)); cloud(loc=(-8.0,5,3.7),sc=1.1); cloud(loc=(4.0,6,4.1),sc=1.2); cloud(loc=(3.9,5,.8),sc=.8); sunny(loc=(8.0,6,4.1),sc=1.0)
    cottage(loc=(-3.6,1,-4.2),sc=1.05,rot=(0,0,.2)); tree(loc=(-6.6,.5,-4.7),sc=1.15); pine(loc=(5.2,1,-4.3),sc=1.05); pine(loc=(6.8,.4,-4.6),sc=1.3); fox(loc=(3.4,-1,-4.7),sc=.95); duck(loc=(-8.6,-1,-4.75),sc=.8); bee(loc=(-3.1,-1,-1.5),sc=.5); butterfly(loc=(8.0,-1,-1.6),sc=.6,rot=(0,-.3,0)); owl(loc=(.3,-1,-4.9),sc=.9)
    light_page(); cam((0,-30,1.0),(0,0,0),ortho=18.4)
PAGES=dict(harbour=pg_harbour,cabinet=pg_cabinet,card=pg_card,reef=pg_reef,regatta=pg_regatta)
def idpass(name,w=3840,h=2160):
    S=bpy.context.scene; ms=[]; n=0; share={}
    for l in [o for o in S.objects if o.type=='LIGHT']: D.objects.remove(l)
    S.world.node_tree.nodes['Background'].inputs[1].default_value=0 if 'Background' in S.world.node_tree.nodes else 0
    for o in S.objects:
        if o.type not in('MESH','CURVE','FONT') : continue
        if max(abs(x) for x in o.matrix_world.to_scale())<.005: continue
        k=None; nm=o.name.split('.')[0]
        if nm in('q','gr'): k=(o.parent.name if o.parent else 'x')
        if k and k in share: c=share[k]
        else:
            n+=1; v=(n*7919)%4095+1; c=((v&15)/15,((v>>4)&15)/15,((v>>8)&15)/15)
            if k: share[k]=c
        key=c
        m=D.materials.new('id'); m.use_nodes=True; N=m.node_tree.nodes; N.clear(); e=N.new('ShaderNodeEmission'); u=N.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(e.outputs[0],u.inputs[0]); e.inputs[0].default_value=(*c,1)
        if not o.material_slots: o.data.materials.append(m)
        for s in o.material_slots: s.link='OBJECT'; s.material=m
    S.view_settings.view_transform='Raw'; S.view_settings.look='None'; S.cycles.filter_width=.01; S.cycles.max_bounces=0; S.cycles.use_adaptive_sampling=False; S.render.dither_intensity=0
    render('id_'+name,w,h,1,dn=False)

def bead(i):
    C=['#e4572e','#e9b44c','#2f7f86','#c8324a','#6f9a4a','#3f6fa8','#efe3cc','#8f3d6b','#8fc4ac','#e08a3c','#5a3a2a','#8f7bff']; m=cer(C[i]); e=empty()
    if i==0: ball((0,0,0),.6,m)
    if i==1: box((0,0,0),(.95,.95,.95),m,.14,(.35,0,.6))
    if i==2: lathe([(0,.62),(.3,.4),(.62,0),(.3,-.4),(0,-.62)],m,smooth=0,seg=8)
    if i==3: h=heart(); [setattr(o.material_slots[0],'material',m) for o in kids(h) if o.type=='MESH']
    if i==4: plate([(.62*(1+.22*math.cos(5*t))*math.cos(t+pi/2),.62*(1+.22*math.cos(5*t))*math.sin(t+pi/2)) for t in np.linspace(0,2*pi,61)[:-1]],.5,m,bev=.14); ball((0,-.24,0),.17,cer('#efe3cc'))
    if i==5: lathe([(0,.5),(.36,.5),(.55,.2),(.55,-.2),(.36,-.5),(0,-.5)],m,smooth=4,rot=(.5,.3,0)); 
    if i==6: tube([(.44*math.cos(a),0,.44*math.sin(a)) for a in np.linspace(0,2*pi,17)[:-1]],.2,m,None,True)
    if i==7: lathe([(0,.8),(.12,.55),(.42,.1),(.5,-.2),(.32,-.52),(0,-.6)],m)
    if i==8: [ball((.24*math.cos(a),.24*math.sin(a),0),1,m,(.36,.36,.56)) for a in np.linspace(0,2*pi,8)[:-1]]
    if i==9: plate([(0,.68),(.66,-.48),(-.66,-.48)],.5,m,bev=.16)
    if i==10: ball((0,0,0),1,m,(.62,.5,.62)); [lathe([(.625,-.03),(.65,0),(.625,.03)],cer('#e9b44c'),(0,0,z),smooth=3,sc=(math.sqrt(1-(z/.62)**2),.82*math.sqrt(1-(z/.62)**2),1)) for z in(-.2,.2)]
    if i==11: plate([((.72 if j%2==0 else .34)*math.cos(j*pi/6),(.72 if j%2==0 else .34)*math.sin(j*pi/6)) for j in range(12)],.44,m,bev=.12)
def dollop():
    m=mat('dol','#808080',rough=.16,coat=.7); lathe([(0,.42),(.12,.4),(.3,.26),(.62,.2),(.86,.12),(.98,0),(.9,-.06),(0,-.06)],m,wob=.03); tube([(.55,-.2,.2),(.2,-.45,.27),(-.3,-.35,.3),(-.35,.1,.34),(.05,.2,.4),(.1,0,.46)],.12,m)
