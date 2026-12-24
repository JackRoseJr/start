from props3 import *
def grimy(tex,c,s=60,**k): a=dict(rough=.9,bump=.5,dirt=.6,noise=.3,blotch=((.09,.08,.07),.012,.6)); a.update(k); return mat(tex,c,s,**a)
def facades(r):
    return r.choice([lambda:grimy('t_plaster',(.86,.78,.66)),lambda:grimy('t_plaster',(.70,.72,.72)),lambda:grimy('castle_brick_07',(.72,.60,.56),46),lambda:grimy('concrete2',(.92,.9,.86),70),lambda:grimy('t_plaster',(.78,.60,.52)),lambda:grimy('brickw',(.8,.76,.72),46),lambda:grimy('t_plaster',(.62,.68,.62))])()
def tower(x,w,h,seed,scale=1.,cut=0,z0=-40):
    r=random.Random(seed); d=30; fm=facades(r); lime=grimy('large_grey_tiles',(.9,.87,.82),40); gl=mat(None,(.06,.075,.09),rough=.12,dirt=.4,bump=0); dk=mat(None,(.02,.02,.022),dirt=0,rough=1); sash=paint((.62,.6,.54),wearcol=(.35,.28,.22)); 
    main=box(x+w/2,d/2,z0,w,d,h-z0,fm,.3)
    sw=r.uniform(8,11)*scale; sh=sw*r.uniform(1.35,1.7); fx=max(2,int((w-6)/(sw*r.uniform(1.7,2.1)))); fz=sh*r.uniform(1.75,2.05); n=int((h+20)/fz); holes=[]
    if cut:
        cx=x+w*(1 if cut==2 else r.uniform(.25,.75)); cr=r.uniform(.28,.45)*w; cz=h+cr*.1; holes.append((cx,cz,cr)); me=bpy.data.meshes.new('cut'); bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=4,radius=cr)
        for v in bm.verts: q=v.co*.11; f=1+.35*math.sin(q.x*7+seed)*math.sin(q.z*6)+.18*math.sin(q.x*21+q.z*17); v.co=Vector((v.co.x*f,v.co.y*3,v.co.z*f*1.15))
        bm.to_mesh(me); bm.free(); c=link(me,dk,(cx,d*.3,cz)); c.hide_render=True; main.modifiers.clear(); b=main.modifiers.new('x','BOOLEAN'); b.object=c; b.solver='EXACT'; main.data.materials.append(dk)
        for i in range(12): a=r.uniform(-2.6,-.5); px=cx+math.cos(a)*cr*.95; pz=cz+math.sin(a)*cr*1.02; tube([(px,2,pz),(px+r.uniform(-3,3),-1,pz+r.uniform(1,5)),(px+r.uniform(-6,6),-3,pz+r.uniform(0,7))],.28,rusty())
        for k in range(1,n): 
            z=h-k*fz*1.0
            if z>cz-cr*1.2: box(cx,d*.55,z,cr*1.5,d*.7,1.6,grimy('concrete2',(.6,.58,.55)),.2); box(cx,d*.9,z-fz,cr*1.9,1,fz,grimy('t_plaster',(.42,.4,.38)),0)
    inh=lambda a,b,m=1.:any(((a-c[0])/1.05)**2+((b-c[1])/1.2)**2<(c[2]*m)**2 for c in holes)
    style=r.randrange(3); lits=[]
    for j in range(n):
        z=h-fz*(j+.86)
        if z<z0: break
        for i in range(fx):
            cx=x+w*(i+.5)/fx; 
            if inh(cx,z+sh/2,1.12): continue
            k=r.random(); 
            if style: box(cx,-.2,z-1.2,sw+3,2.4,1.4,lime,.2); box(cx,-.1,z+sh,sw+3,2,1.5,lime,.2)
            if k<.10: box(cx,.6,z,sw,1,sh,dk,0); grid(lambda u,v,cx=cx,z=z:(cx+(u-.5)*(sw*1.3+3*v),-.06,z+sh+v*sh*.8),4,6,mat(None,(.03,.028,.026),alpha=.55,dirt=0,rough=1,bump=0)); continue
            if k<.26: [box(cx,-.4,z+sh*q,sw+2.4,.8,sh*.24,plank((1.2,.98,.8)),.12,(0,r.uniform(-9,9),0)) for q in(.05,.38,.7)]; box(cx,.6,z,sw,1,sh,dk,0); continue
            box(cx,.7,z,sw,.8,sh,gl,0); [box(cx+q*sw/2,.1,z,.9,1.2,sh,sash,.1) for q in(-1,0,1)]; [box(cx,.1,z+q*sh,sw,1.2,.9,sash,.1) for q in(0,.62,.97)]; lits.append((cx,z,sw,sh))
        if style==2 and j%2==0 and not inh(x+w/2,z,1.2): 
            if r.random()<.7: b=x+w*(r.randrange(fx)+.5)/fx; (box(b,-4,z-2.6,sw*1.9,8,1.6,lime,.2),[tube([(b-sw*.9+q*sw*.3,-7.6,z-1),(b-sw*.9+q*sw*.3,-7.6,z+6)],.22,iron()) for q in range(7)],tube([(b-sw*.95,-7.6,z+6),(b+sw*.95,-7.6,z+6)],.4,iron())) if not inh(b,z,1.3) else None
        if style==1: box(x+w/2,-.3,z-fz*.17,w+1.4,2,1.2,lime,.15) if not inh(x+w/2,z,1.25) else None
    top=not (cut and holes[0][2]>w*.3)
    if top or cut==2:
        x1=x if cut!=2 else x; ww=w if cut!=2 else max(4,holes[0][0]-holes[0][2]*1.15-x); 
        if ww>10:
            rf=r.randrange(3); box(x1+ww/2,d/2,h,ww+3,d+3,2.4,lime,.3)
            if rf==0: poly([(x1,h+2.4),(x1+ww,h+2.4),(x1+ww-6,h+16),(x1+6,h+16)],d-4,grimy('t_tile' if 0 else 'corrug',(.45,.42,.42),30,metal=.2),2,.2); [box(x1+ww*(q+.5)/3,-.6,h+4,6,5,8,lime,.3) for q in range(3) if ww>40]
            elif rf==1: poly([(x1-2,h+2.4),(x1+ww+2,h+2.4),(x1+ww/2,h+2.4+min(26,ww*.28))],d-4,mat('t_tile',(.55,.3,.24),16,.8,dirt=.7,noise=.3),2,.2)
            for q in range(r.randrange(1,4)): cx=x1+r.uniform(.12,.88)*ww; hh=r.uniform(9,20); box(cx,d*.5,h+2,r.uniform(5,9),7,hh+(8 if rf else 0),grimy('castle_brick_07',(.6,.5,.46),40),.3); [cyl(cx+s*1.7,d*.5,h+2+hh+(8 if rf else 0),1.1,3.4,mat('w_sandstone',(.7,.34,.22),20)) for s in(-1,1)]
            if r.random()<.5: a=x1+r.uniform(.2,.8)*ww; tube([(a,10,h),(a,10,h+30)],.4,steel()); [tube([(a-q,10,h+28-i*4),(a+q,10,h+28-i*4)],.22,steel()) for i,q in enumerate((6,5,4,3))]
            if r.random()<.3 and rf==2: cx=x1+ww*.6; cyl(cx,d*.5,h+10,7,12,grimy('t_oakw',(.8,.66,.54),30,grain='z')); lathe(cx,d*.5,h+22,[(7.6,0),(0,5)],iron()); [box(cx+a,d*.5+b,h+2,1,1,9,iron(),.1) for a in(-5,5) for b in(-4,4)]
    if cut: [rock(holes[0][0]+r.gauss(0,holes[0][2]*.7),-4,z0+r.uniform(0,6),r.uniform(1.5,5),fm,seed=i) for i in range(14)]
    return lits
def church(x):
    st=grimy('large_grey_tiles',(.8,.75,.68),40); box(x+24,20,-40,30,30,150,st,.6); [box(x+24+s*12,4,-40,5,5,166,st,.5) for s in(-1,1)]; lathe(x+24,20,110,[(20,0),(17,8),(3,74),(0,80)],mat('corrug',(.35,.42,.4),24,.6,.3),8); box(x+24,4,78,11,3,24,mat(None,(.02,.02,.025),dirt=0),5); box(x+86,22,-40,104,30,96,st,.6); poly([(x+34,56),(x+140,56),(x+140,60),(x+136,86),(x+40,86)],26,mat('t_tile',(.38,.3,.28),16,.8),8,.2); [box(x+50+i*19,6,2,9,2,34,mat(None,(.05,.06,.08),rough=.15),3) for i in range(5)]; [box(x+59.5+i*19,4,-40,4,6,88,st,.6) for i in range(5)]; tube([(x+24,20,188),(x+24,20,200)],.6,brass()); tube([(x+20.6,20,196),(x+27.4,20,196)],.6,brass())
def crane(x): i=iron((.12,.11,.1)); [tube([(x+s*4,10+q*4,-40),(x+s*4,10+q*4,150)],.8,i) for s in(-1,1) for q in(0,2)]; [tube([(x-4,10,-30+k*12),(x+4,10,-18+k*12)],.4,i) for k in range(15)]; tube([(x-40,14,150),(x+110,14,156)],1.2,i); tube([(x-40,14,158),(x+110,14,158)],.7,i); [tube([(x-40+k*10,14,150.4),(x-30+k*10,14,158)],.35,i) for k in range(15)]; tube([(x,14,178),(x+100,14,158)],.3,i); tube([(x,14,178),(x-38,14,158)],.3,i); tube([(x,14,150),(x,14,178)],1,i); tube([(x+80,14,150),(x+80,14,96)],.25,i); box(x-34,14,138,14,8,13,concrete(),.5)
def layer(which):
    r=random.Random(40 if which=='far' else 77); L=[]; W=2400; x=0; k=0
    while x<W-40:
        if which=='far': w=r.uniform(56,132); h=r.uniform(70,185); gap=r.uniform(-1,14)
        else: w=r.uniform(90,210); h=r.uniform(58,158); gap=r.uniform(2,54)
        w=min(w,W-x)
        if which=='far' and k==9: church(x); x+=150; k+=1; continue
        if which=='far' and k in(4,17): crane(x+6)
        c=(0,0,1,0,2,0,0,1,0,0,2)[k%11]; L+=tower(x,w,h,which=='far' and 100+k or 300+k,.85 if which=='far' else 1.15,c); x+=w+gap; k+=1
    return L
if __name__=='__main__':
    for which,ppu,top in(('far',2.0,290),('mid',3.0,230)):
        reset(); random.seed(3); L=layer(which); json.dump([[round(q,1) for q in a] for a in L],open(f'/home/claude/work/lit_{which}.json','w'))
        w=bpy.data.worlds.new('w'); s=bpy.context.scene; s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.87,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
        l=bpy.data.lights.new('s','SUN'); l.energy=3.0; l.angle=.25; l.color=(1,.95,.88); o=bpy.data.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(math.radians(52),0,math.radians(-38)); s.cycles.samples=16
        for h in(0,1): 
            for c in[c for c in bpy.data.objects if c.type=='CAMERA']: bpy.data.objects.remove(c)
            cam(h*1200,h*1200+1200,-40,top,ppu,0.0); render(f'city_{which}{h}')
