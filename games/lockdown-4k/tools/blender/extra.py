# the block from the street, the broken bridge, and a candle close to the eye
from city import *
from props1 import *
def sun(e=3.,amb=.6,a=52,z=-38):
    w=bpy.data.worlds.new('w'); s=bpy.context.scene; s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.82,.88,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=amb; l=bpy.data.lights.new('s','SUN'); l.energy=e; l.angle=.2; l.color=(1,.95,.88); o=bpy.data.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(math.radians(a),0,math.radians(z))
def facade():
    reset(); random.seed(4); br=mat('castle_brick_07',(.82,.66,.60),46,.9,bump=.6,dirt=.6,noise=.35,blotch=((.60,.55,.48),.020,.66)); lime=mat('large_grey_tiles',(.92,.88,.80),46,.8,bump=.4,dirt=.7); ir=iron((.10,.10,.11)); sash=paint((.72,.70,.63),wear=1.2); W_,H_=300,470
    xs=[22+70*c for c in range(4)]; zs=[404-72*r for r in range(6)]
    # brick piers and bands with the windows left open
    e=[0]+[q for x in xs for q in(x,x+44)]+[W_]
    for i in range(0,len(e)-1,2): box((e[i]+e[i+1])/2,12,-10,e[i+1]-e[i],24,H_+10,br,.15)
    zz=[-10]+[q for z in zs[::-1] for q in(z,z+40)]+[H_]
    for x in xs:
        for i in range(0,len(zz)-1,2): box(x+22,12,zz[i],44,24,zz[i+1]-zz[i],br,.05)
    for r,z in enumerate(zs):
        for x in xs:
            box(x+22,-1,z-3.4,52,7,3.4,lime,.5); box(x+22,-.4,z+40,50,3,5.6,lime,.4); box(x+22,-1.0,z+40,8,4,7.2,lime,.4)
            [box(x+22+s*21,4,z,2.4,3,40,sash,.25) for s in(-1,1)]; [box(x+22,4,z+q,44,3,2.4,sash,.25) for q in(0,37.6)]; box(x+22,3.6,z+19,44,2.6,1.8,sash,.2); box(x+22,4,z,1.8,2.6,40,sash,.2)
            # iron window guards with a pot or two
            for i in range(11): tube([(x-1+i*4.6,-6.4,z-.6),(x-1+i*4.6,-6.4,z+11)],.28,ir,smooth=False)
            tube([(x-1,-6.4,z+11),(x+45,-6.4,z+11)],.5,ir,smooth=False); tube([(x-1,-6.4,z+.2),(x+45,-6.4,z+.2)],.4,ir,smooth=False); [tube([(x+s,-6.4,z+11),(x+s,1,z+11)],.4,ir,smooth=False) for s in(-1,45)]
            if random.random()<.45: q=x+random.uniform(8,34); cyl(q,-2.8,z+.1,2.6,5,mat('w_sandstone',(.72,.36,.24),10),.3,r2=3.1); [tube([(q,-2.8,z+5),(q+random.uniform(-4,4),-3+random.uniform(-2,2),z+random.uniform(8,13))],.32,mat(None,(.24,.26,.12))) for _ in range(6)]
        if r<5: box(150,-.8,z-15,302,3.2,3.4,lime,.4)
    box(150,-3,H_-14,306,8,5,lime,.6); [box(8+i*14.2,-5,H_-9,5,8,7,lime,.5) for i in range(21)]; box(150,-5,H_-2,312,18,6,lime,.8); box(150,4,H_+4,304,14,7,br,.3); box(150,3,H_+11,308,18,2.4,lime,.4)
    # shell damage at the shoulder
    [rock(250+random.gauss(0,16),-1.4,H_-20+random.gauss(0,10),random.uniform(2,6),mat('castle_brick_07',(.55,.42,.36),20,.95,bump=.8),seed=i) for i in range(12)]
    for i in range(60): a=random.uniform(0,6.3); q=random.random()**.6*17; ball(252+math.cos(a)*q*1.3,0,H_-34+math.sin(a)*q,random.uniform(.6,2.4),mat(None,(.10,.07,.06),rough=1,dirt=0),(1,.25,1))
    # rooftop: chimneys, tank, aerial
    box(57,14,H_+8,24,14,34,br,.4); box(57,14,H_+42,28,18,4,lime,.5); [lathe(57+s*6,14,H_+46,[(2.6,0),(2.9,1),(2.4,9),(3,9.6),(2.2,9.6)],mat('w_sandstone',(.75,.38,.25),10)) for s in(-1,1)]
    [box(187+a,14+b,H_+8,2,2,14,ir,.2) for a in(-13,13) for b in(-8,8)]; cyl(187,14,H_+22,17,24,mat('t_oakw',(.85,.7,.58),30,.9,grain='z',bump=.6),.4); [lathe(187,14,H_+22+z,[(17.2,0),(17.2,1)],ir) for z in(3,12,21)]; lathe(187,14,H_+46,[(19,0),(0,11)],mat('corrug',(.42,.40,.40),20,.6,.3))
    tube([(121,14,H_+8),(122,14,H_+58)],.7,steel()); [tube([(122-q,14,H_+54-i*6),(122+q,14,H_+54-i*6)],.4,steel()) for i,q in enumerate((12,10,8,6))]
    # drainpipe and street door
    for z in range(0,470,40): lathe(309,-3,z,[(3.2,0),(3.2,3)],ir); 
    tube([(309,-3,-10),(309,-3,452),(302,0,460)],2.4,mat('w_metal',(.30,.32,.32),20,.6,.5),smooth=False)
    box(330,16,-10,40,20,470-90,mat('t_plaster',(.62,.58,.52),60,.95,dirt=.7),.3); sun(3.2,.55); cam(-24,344,-6,540,3.4,0.); render('facade',18)
def bridge0():
    P=lambda x:(x,0); m=rusty((.62,.66,.70)); g=mat('w_metal',(.36,.40,.42),40,.6,.5,bump=.3,wear=.6,wearcol=(.5,.26,.14)); A,B=-40,520
    def rivets(x0,x1,z,y,n): [ball(x0+(x1-x0)*i/max(1,n-1),y,z,.55,g,seg=8) for i in range(n)]
    for y,dk in((44,1),(-1,0)):
        if not dk: continue
        [box(240,y,z,600,6,6,g,.3) for z in(2,80)]
        for k in range(-1,6): x=k*120-0; tube([(x,y,6),(x+60,y,82)],2.6,g,smooth=False); tube([(x+60,y,82),(x+120,y,6)],2.6,g,smooth=False); box(x+60,y,4,4,5,78,g,.2); box(x,y,4,5,5,78,g,.2); [poly([(x+q-7,z),(x+q+7,z),(x+q+4,z+(9 if z<20 else -9)),(x+q-4,z+(9 if z<20 else -9))],2,g,y-4,.1) for q,z in((0,7),(60,81))]; rivets(x-5,x+5,11,y-4.4,4)
    asph=mat('concrete2',(.52,.52,.54),60,.95,bump=.5,dirt=.4); box(240,16,-6,600,62,6,asph,.2); box(240,-14,-12,600,3,12,g,.3); [box(q*30-15,-15.8,-11,2,1,10,g,.1) for q in range(20)]; [box(q*44,8,.02,20,2.2,.1,paint((.72,.70,.62),wear=1),.02) for q in range(14)]
    [tube([(q*40,40,0),(q*40,40,26)],1,g,smooth=False) for q in range(14)]; [tube([(-40,40,z),(520,40,z)],.7,g,smooth=False) for z in(13,26)]
B_=bridge0
def candle():
    reset(); w=oak((.75,.6,.46)); box(0,10,-6,600,90,5,w,.6); [box(0,-32+i*17,-1.02,600,.5,.4,mat(None,(.05,.03,.02)),0) for i in range(6)]
    wax=mat(None,(.93,.87,.72),rough=.32,bump=.12,dirt=.1); lathe(0,0,-.6,[(0,0),(20,0),(23,3.6),(22,4),(18.6,1.6),(0,1.6)],brass(),64); tube([(20,0,2),(31,0,4),(30,0,10),(20,0,8)],1.2,brass()); lathe(0,0,1,[(0,0),(8,0),(7.6,40),(6.4,42),(3,40.4),(0,40)],wax,48); [ball(math.cos(a)*7.4,math.sin(a)*7.4,z,1.3,wax,(1,1,s)) for a,z,s in((-1.2,34,5),(-2.1,30,7),(-.5,36,3.4),(-1.7,24,2.4),(.3,28,6))]; tube([(0,0,40),(.4,0,44),(1.0,0,47)],.55,mat(None,(.03,.025,.02),rough=1))
    box(-86,14,-1,40,30,5,mat('t_wool',(.9,.35,.28),12,.7),.6,(0,0,14)); box(-86,14,4,38,28,4,paper((.9,.84,.7)),.3,(0,0,14)); box(-86,14,8,40,30,1.4,mat('t_wool',(.9,.35,.28),12,.7),.4,(0,0,14)); lathe(84,6,-1,[(0,.5),(9,0),(11,2),(12.6,17),(13.2,18),(12,18),(10.6,4),(0,3)],tinm_(),48); tube([(12.6+84,6,15),(20+84,6,14),(20+84,6,6),(11+84,6,4)],1,tinm_()); [cyl(60+i*7,-14-i*3,-1.6,1.0,.5,mat(None,(.5,.05,.04)),.1) for i in range(3)]
    wd=bpy.data.worlds.new('w'); s=bpy.context.scene; s.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.35,.45,.8,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.05
    l=bpy.data.lights.new('p','POINT'); l.energy=52000; l.shadow_soft_size=4; l.color=(1,.62,.28); o=bpy.data.objects.new('p',l); s.collection.objects.link(o); o.location=(0,-3,56); wall=box(0,120,-20,700,4,260,mat('t_plaster',(.62,.52,.44),70,.95,dirt=.4),0); s.render.film_transparent=False
    cam(-390,390,-60,170,3.4,.20); render('cut_candle',40)
def tinm_(): return mat(None,(.72,.73,.74),metal=.95,rough=.32,dirt=.4,bump=.03,noise=.08)
if __name__=='__main__':
    import bays
    bays.BAY['bridge0']=lambda:(reset() if 0 else None,bridge0())
    _t=bays.make_bay
    a=sys.argv[1:] or ['facade','candle','bridge0']
    for n in a:
        try:
            if n=='bridge0':
                reset(); random.seed(1); bridge0(); w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.9,.94,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.7
                for x in(-40,140,320,500): l=bpy.data.lights.new('a','AREA'); l.size=130; l.energy=260000; l.color=(1,.97,.92); o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o); o.location=(x-40,-190,175); o.rotation_euler=(Vector((x,30,30))-o.location).to_track_quat('-Z','Y').to_euler()
                cam(0,480,-12,88,4); render('bay_bridge0',20)
            else: globals()[n]()
        except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
