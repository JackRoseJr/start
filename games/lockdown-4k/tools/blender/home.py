from bays import *
ZF=[380,285,190,95,0]; HX0,HX1=78,882; CUT=[78,350,610,882]; BX=(54,966); BZ=(-26,472)
WPS=['/home/claude/work/tx/wp0.png','/home/claude/work/tx/wp1.png','block','/home/claude/work/tx/wp3.png','/home/claude/work/tx/wp4.png']
TINT={(1,0):(.98,.66,.62),(1,1):(.72,.84,.68),(1,2):(.78,.72,.92),(2,0):(.55,.82,.80),(2,1):(1.0,.80,.50),(2,2):(.95,.62,.50),(3,0):(.82,.94,.80),(3,1):(1.0,.82,.56),(3,2):(.66,.78,.92)}
def wall(x0,x1,z0,z1,m,y=46): return plane(x0,x1,z0,z1,y,m)
def build(skin=0):
    wt=lambda f,k:mat(WPS[skin],tuple((q**1.5)*(.62 if skin!=4 else 1.15) for q in TINT[(f,k)]),60 if skin!=2 else 70,.92,norand=True,dirt=.6,bump=.05 if skin!=2 else .5,blotch=((.13,.095,.06),.017,.6),peel=('castle_brick_07' if skin!=2 else 'concrete2',48,.625,.021,(.8,.72,.66)))
    wd=walnut((.95,.68,.52)); cr=paint((.76,.72,.63),dirt=.6); jo=plank((1.0,.8,.62)); fl=mat('w_floor',(1.15,.98,.85),70,.45,dirt=.6,norand=True,bump=.25); pl=mat('t_plaster',(.8,.76,.7),60,.95,norand=True)
    for f in(1,2,3):
        z=ZF[f]
        for k in range(3):
            a,b=CUT[k],CUT[k+1]; wall(a,b,z,z+86,wt(f,k)); cx=(a+b)/2; w=b-a
            if f==3 and k<2: box(cx,45.3,z,w,1.6,34,mat('subway',(.86,.9,.86) if k==0 else (.9,.86,.74),36,.2,dirt=.7,norand=True,bump=.35,blotch=((.3,.22,.12),.05,.68)),.1); box(cx,44.6,z+34,w,3,2,paint((.25,.4,.36) if k==0 else (.45,.26,.14)),.5)
            elif f==2 or (f==3): 
                n=int(w//15); [box(a+(i+.5)*w/n,45,z,w/n-.5,2,27,walnut((.8,.56,.44)) if f==2 else paint((.34,.42,.46),wearcol=(.6,.52,.4)),.5) for i in range(n)]; box(cx,44,z+27,w,4,2,wd,.5)
            box(cx,44.6,z,w,2.6,5,wd,.4); box(cx,45,z+70,w,1.6,1.6,wd if f<3 else cr,.4); [box(cx,45-q*1.1,z+79+q*1.7,w,2+q*2.2,1.8,cr,.3) for q in range(3)]
    st=mat('castle_wall_slates',(.62,.58,.56),64,.95,norand=True,bump=1,dirt=.6,blotch=((.1,.1,.08),.03,.6)); wall(HX0,HX1,0,86,st); br=mat('castle_brick_07',(.8,.68,.62),48,.95,bump=.9,dirt=.6)
    for ax in(214,480,746):
        n=30
        for i in range(n): a=math.pi*(i+.5)/n; box(ax+math.cos(a)*97,42.4,38+math.sin(a)*38-4.6,7.4,8,9.6,br,.4,(0,90-math.degrees(math.atan2(math.sin(a)*36,math.cos(a)*96))+0,0))
        [box(ax+s*98,43,0,14,7,38,br,.6) for s in(-1,1)]
    for x in(350,610):
        for f in(1,2,3): z=ZF[f]; box(x,16,z+62,8,60,24,pl if f<3 else pl,.5); box(x,16,z+59.4,12,61,3,wd,.4); box(x,43,z,9,6,60,wd,.5); [box(x,-13.2,z+62,9,2,24,wd,.4)]
        box(x,16,54,14,60,32,br,.8); box(x,43,0,16,8,56,br,.8)
    # storeys
    for i,z in enumerate(ZF):
        if i in(1,2,3):
            box(480,16,z-1.6,804,60,1.6,fl,.1); [box(x,16,z-7.6,3.2,58,6,jo,.25) for x in range(90,880,24)]; box(480,-13.3,z-2.4,804,1.4,2.2,plank((1.5,1.2,.95)),.25); box(480,-12.6,z-9.8,804,1,7.6,plank((.95,.75,.6)),.2); box(480,16,z-10,804,57,1,pl,.1)
        elif i==4: box(480,16,-10,804,60,10,mat('monastery_stone_floor',(.75,.72,.7),70,.85,norand=True,bump=.6,dirt=.5),.5)
        else: box(480,16,z-10,804,60,8.4,concrete((.8,.78,.75),norand=True),.4); box(480,16,z-1.8,804,60,1.8,mat('gravel',(1.1,1.05,1.0),50,1,norand=True,bump=.7),.2)
    # brick shell cut through
    ob=mat('castle_brick_07',(.72,.6,.56),48,.95,bump=1,dirt=.6,norand=True); lime=mat('large_grey_tiles',(.95,.92,.88),40,.9)
    def shell(x,z0,z1): box(x,14,z0,12,64,z1-z0,ob,.7)
    for z0,z1 in((-12,ZF[2]+30),(ZF[2]+70,ZF[1]+30),(ZF[1]+70,396)): shell(72,z0,z1)
    shell(888,-12,ZF[3]-10); shell(888,ZF[3]+78,396); box(480,14,-22,828,64,10,ob,.6); [box(x,14,395,16,68,4,lime,.6) for x in(72,888)]; box(480,46,380,804,8,15,ob,.6); box(480,46,395,808,12,3.4,lime,.6); box(888,14,ZF[3]+76,16,68,5,lime,.6)
    for f in(1,2):
        z=ZF[f]; fr=paint((.8,.78,.7),wearcol=(.4,.3,.2)); g=mat(None,(.7,.8,.95),rough=.1,emit=(.7,.82,1),es=.5,dirt=.2,bump=0); box(72,14,z+30,3,40,40,g,0); [box(72,14,z+30+q,13,46,2.6,fr,.4) for q in(-1.4,18.4,38.8)]; box(75,14,z+26.6,22,50,2.6,lime,.5); [box(72,y,z+30,13,2.6,40,fr,.3) for y in(-9,37)]
        tube([(84,-10,z+76),(84,42,z+76)],.8,brass()); cu=mat('t_velvet' if 0 else 't_linen',(1.0,.55,.42) if f==1 else (.7,.72,.45),20,1,sat=.35,dirt=.4); grid(lambda u,v,z=z:(84+math.sin(u*30)*1.8+4*(1-v)*math.sin(v*2),10+u*32,z+22+53*v),40,20,cu,thick=.3)
        p=plank((1.5,1.2,.95)); box(66.6,14,z+40,2,56,6,p,.3,(9,0,0)); box(66.4,14,z+54,2,56,6,p,.3,(-7,0,0))
    # roof life
    box(313,20,380,26,26,44,ob,.6); box(313,20,424,32,32,5,lime,.6); [lathe(x,20,429,[(0,0),(4,0),(3.4,9),(3,10),(0,10)],mat('w_sandstone',(.75,.36,.24),20,.9)) for x in(306,320)]
    tk=mat('corrug',(.8,.72,.66),40,.6,.4,bump=.8,norand=True); cyl(832,24,404,20,32,tk); lathe(832,24,436,[(21,0),(21,2),(0,9)],paint((.3,.3,.3)),30); [box(832+x,24+y,380,2.6,2.6,24,iron(),.3) for x in(-15,15) for y in(-12,12)]; box(832,24,402,42,40,2.4,plank(),.3); tube([(812,14,404),(806,6,396),(804,2,380)],1.1,steel())
    s=steel((.35,.35,.36)); tube([(150,24,380),(150,24,444)],.9,s); [tube([(150-q,24,440-i*7),(150+q,24,440-i*7+(3 if i==2 else 0))],.45,s) for i,q in enumerate((13,11,9,6))]; [cyl(x,30,380,2.4,16,steel((.45,.46,.47))) for x in(392,404)]; lathe(404,30,396,[(4,0),(4.6,2),(0,5)],steel((.45,.46,.47))); box(706,30,380,30,20,14,paint((.4,.42,.42)),.6); [box(706,19.4,383+k*3,24,.6,1,mat(None,(.05,.05,.05)),.1) for k in range(3)]
    # right-hand outside: balconies, drainpipe, number, letterbox
    ir=iron((.09,.09,.09))
    for z,l in((285,40),(190,34)):
        box(894+l/2,14,z-4,l,44,4,lime,.6); [tube([(896+l*q/6,-7,z),(896+l*q/6,-7,z+18)],.5,ir) for q in range(7)]; tube([(896,-7,z+18),(896+l,-7,z+18)],.8,ir); tube([(896+l,-7,z+18),(896+l,34,z+18)],.8,ir); [tube([(896+l,-7+q*8,z),(896+l,-7+q*8,z+18)],.5,ir) for q in range(1,5)]; box(894+l/2,2,z,l-8,7,6.4,mat('w_sandstone',(.75,.36,.24),20,.9),.5); r=random.Random(int(z)); [leaf(900+r.uniform(0,l-14),2+r.uniform(-2,2),z+6,r.uniform(4,9),.7,r.uniform(0,360),r.uniform(40,85),LEAF((.22,.3,.12))) for _ in range(26)]
    dp=paint((.3,.34,.35)); tube([(899,-10,392),(899,-10,176)],2.1,dp); [lathe(899,-10,z,[(2,-1),(3,0),(2,1)],dp) for z in(200,250,300,350)]; box(899,-10,390,9,7,6,dp,.6)
    text('6',887.6,-19.2,154,13,brass(),(90,0,0),.5)
    # ---- things on the walls and floors ----
    glb(F+'art.frame-portrait.glb',436,44,ZF[1]+44,h=24); frame_(516,ZF[1]+46,17,21,paper((.62,.52,.42))); frame_(452,ZF[1]+40,11,14,paper((.7,.62,.5))); frame_(700,ZF[1]+44,24,18,mat('w_grass',(1.2,1.2,1.0),50,.9))
    box(253,45,ZF[2]+45,34,.8,31,paper((.95,.93,.86)),.1); box(253,44.4,ZF[2]+70,34,.6,6,paint((.55,.13,.1)),.1); tube([(247,44,ZF[2]+76),(253,44,ZF[2]+79),(259,44,ZF[2]+76)],.25,steel())
    w=walnut((1.1,.78,.6)); box(692,40,ZF[2]+58.6,66,9,1.5,w,.3); [box(x,42,ZF[2]+52,1.4,7,6.6,w,.2) for x in(666,718)]; books(662,716,36.6,ZF[2]+60.1,14,77,6.5)
    lathe(468,43,ZF[2]+66,[(0,-1.4),(10,-1.4),(10.6,0),(9.6,1.6),(8.8,1)],walnut((.8,.5,.4)),40,(90,0,0)); o=cyl(468,0,0,8.9,1,mat(None,(.88,.85,.76),rough=.3,dirt=.3),rot=(90,0,0)); o.location=(468,42.2,ZF[2]+66); [box(468+math.sin(a)*7,41.4,ZF[2]+66+math.cos(a)*7-.7,.5,.2,1.4,mat(None,(.1,.1,.1)),.02,(0,math.degrees(a),0)) for a in[i*math.pi/6 for i in range(12)]]; box(468,43.4,ZF[2]+38,9,4,18,walnut((.8,.5,.4)),.8); box(468,41.2,ZF[2]+40,6.4,.4,14,mat(None,(.05,.04,.04),rough=.1),.1)
    gb=mat('w_sandstone',(.55,.42,.3),24,.95); box(632,44,ZF[3]+52,42,2,28,gb,.2); [box(632,43,ZF[3]+q,44,3,2,w,.4) for q in(51,79)]; [box(632+s*21.4,43,ZF[3]+51,2,3,30,w,.4) for s in(-1,1)]; r=random.Random(3); [box(617+i*7.6,42.6,ZF[3]+57+(i%2)*6,6.4,.2,r.uniform(9,13),paper((.92,.88,.76)),.02,(0,r.uniform(-9,9),0)) for i in range(5)]
    # sink unit, trunk, armchair, rugs, pipes, switches
    kc=paint((.62,.7,.64),wearcol=(.4,.3,.2)); box(313,30,ZF[3],38,20,29,kc,.6); [box(313+s*9.2,19.4,ZF[3]+3,16.6,1,23,kc,.5) for s in(-1,1)]; [knob(313+s*2.6,18.4,ZF[3]+18) for s in(-1,1)]; box(313,29,ZF[3]+29,41,23,2.2,mat(None,(.88,.88,.85),rough=.15,dirt=.5),.8); tube([(313,40,ZF[3]+31),(313,40,ZF[3]+42),(313,34,ZF[3]+44),(313,31,ZF[3]+41)],.8,steel()); [cyl(300+q*3,28,ZF[3]+31.2,4-q*.3,.7,mat(None,(.9,.9,.86),rough=.15)) for q in range(2)]
    tr=mat('t_leather',(.75,.5,.36),24,.6,wear=.6); box(332,28,ZF[1],34,18,18,tr,1); [box(332+s*11,18.6,ZF[1],2.4,1,18.4,brass((.45,.32,.16)),.2) for s in(-1,1)]; blanket(318,342,18,36,ZF[1]+18.4,cloth((.35,.42,.34),18),.3,5,8)
    glb(F+'chair.arm-classic.glb',640,28,ZF[2],h=36,tint=(.5,.62,.52)); 
    for x0,x1,z,c in((436,530,ZF[1],(.36,.12,.1)),(376,496,ZF[2],(.12,.18,.27))):
        cx=(x0+x1)/2; w_=x1-x0; box(cx,14,z,w_,36,.8,cloth(c,30,dirt=0),.2); [box(cx,14,z+.7+q*.12,w_-10-q*8,36-6-q*5,.25,cloth(cc,30,dirt=0),.05) for q,cc in enumerate(((.55,.46,.32),c,(.42,.33,.22),c))]; [tube([(x,y,z+.4),(x+s_*3.4,y,z+.25)],.28,cloth((.5,.44,.33),8)) for x,s_ in((x0,-1),(x1,1)) for y in range(-3,31,2)]
    wh=mat(None,(.82,.8,.72),rough=.3); [ (box(x,45,z+46,5,1,8,wh,.3),box(x,44.2,z+49,1.6,1,2,wh,.2),box(x+30,45,z+12,7,1,5,wh,.3)) for x,z in((420,ZF[1]),(560,ZF[2]),(282,ZF[3]),(784,ZF[1]))]; tube([(420,45.4,ZF[1]+54),(420,45.4,ZF[1]+84)],.5,wh)
    rp=rusty((.8,.7,.65)); tube([(250,40,86),(250,40,62),(262,40,60),(330,40,60),(346,40,60)],2.2,rp,smooth=False); [lathe(x,40,60,[(2.2,-1.4),(3.4,-1.4),(3.4,1.4),(2.2,1.4)],rp,20,(0,90,0)) for x in(275,300,325)]; tube([(560,42,86),(560,42,0)],1.8,rp); tube([(100,42,70),(230,42,70),(240,42,86)],1.4,paint((.3,.35,.36)),smooth=False)
    pw=plank((1.3,1.05,.82)); [box(480,37,z,62,14,1.6,pw,.3) for z in(16,31,46)]; [box(x,37,0,2,14,48,pw,.3) for x in(450,510)]; [ (lathe(457+i*9.2,36,z,[(0,0),(3,0),(3.2,.6),(3.2,6.8),(2.4,8),(0,8)],mat(None,((.42,.13,.08),(.55,.45,.16),(.24,.32,.14),(.6,.5,.35),(.3,.12,.2))[(i+j)%5],rough=.2,dirt=.4)),cyl(457+i*9.2,36,z+8,2.6,1.3,paint((.5,.46,.36)))) for j,z in enumerate((17.6,32.6,47.6)) for i in range(6) if (i*3+j)%7!=4]
    [box(x,36,0,22,16,h,plank((1.5,1.2,.95)),.4) for x,h in((655,17),(676,12))]; box(655,36,17,18,14,12,plank((1.35,1.1,.85)),.4); r=random.Random(9); [rock(738+r.gauss(0,9),34+r.uniform(-8,8),r.uniform(0,9),r.uniform(1.6,3.6),mat(None,(.04,.04,.045),rough=.5,noise=.4),seed=i) for i in range(50)]
    cobweb(80,84,1); cobweb(880,84,-1); cobweb(80,ZF[1]+84,1); cobweb(880,ZF[1]+84,-1)
    ii=iron((.07,.07,.075),wear=.5); cyl(371,14,ZF[3]+29,3.1,60,ii,.1); [lathe(371,14,ZF[3]+z,[(3,-.8),(3.9,0),(3,.8)],ii) for z in(34,56,78)]
def light():
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.95,.97,1,1); bg.inputs[1].default_value=.62
    for x in(150,370,590,810):
        for zz in(120,330): l=bpy.data.lights.new('a','AREA'); l.size=150; l.size_y=80; l.shape='RECTANGLE'; l.energy=455000; l.color=(1,.97,.92); o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=(x-40,-330,zz+110); o.rotation_euler=(Vector((x,30,zz-20))-o.location).to_track_quat('-Z','Y').to_euler()
def flat():
    """every surface shows only its own colour"""
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        nt=m.node_tree; bs=[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED']; out=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL']
        if not bs or not out: continue
        e=nt.nodes.new('ShaderNodeEmission'); i=bs[0].inputs['Base Color']
        if i.links: nt.links.new(i.links[0].from_socket,e.inputs[0])
        else: e.inputs[0].default_value=i.default_value
        nt.links.new(e.outputs[0],out[0].inputs[0])
if __name__=='__main__':
    ppu=float(os.environ.get('PPU','4')); a=sys.argv[1:]
    if 'lit' in a: reset(); random.seed(1); build(0); light(); cam(*BX,*BZ,ppu); render('home_lit',int(os.environ.get('SPP','20')))
    for k in range(5):
        if 'flat%d'%k in a: reset(); random.seed(1); build(k); flat(); s=bpy.context.scene; s.cycles.max_bounces=0; s.cycles.use_denoising=False; cam(*BX,*BZ,ppu); render('home_flat%d'%k,12)
