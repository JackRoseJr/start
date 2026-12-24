# the jail seen from the ceiling: furniture as top-down pictures, floors and wall tops as repeating squares
from props1 import *
SP={}
def top(x0,x1,y0,y1,ppu=6,shadow=True):
    def d(f): SP[f.__name__]=(f,(x0,x1,y0,y1),ppu,shadow); return f
    return d
grey=lambda c=(.52,.54,.56):paint(c,wear=1,rough=.45); st=lambda:steel((.66,.68,.70)); mt=lambda c:mat('t_wool',tuple(2*x for x in c),14,.95,bump=.4,dirt=.3)
def bed(c,sheet):
    f=grey((.44,.46,.48)); box(0,0,0,50,27,8,f,.6); [cyl(x,y,0,1.1,17,f,.3) for x in(-24,24) for y in(-12.5,12.5)]; [tube([(x,-12.5,16),(x,12.5,16)],.8,f) for x in(-24,24)]; box(0,0,8,47,24,4.6,mt((.30,.36,.42)),1.8); [box(-22+i*4.2,0,12.5,1.2,23.6,.16,mt((.20,.25,.31)),.05) for i in range(11)]
    p=box(16.8,0,12.6,10,17,4,mt((.90,.89,.85)),1.9,(0,0,3)); m=mt(c); grid(lambda u,v:(-24.5+u*33+.6*math.sin(v*9),(v-.5)*26.5,14.6+.5*math.sin(u*7+v*5)+.35*math.sin(u*17-v*11)+(1.0 if u>.9 else 0)-(3.6 if v in(0,1) else 0)),40,26,m,thick=.5); grid(lambda u,v:(5+u*5.4,(v-.5)*26.9,15.9+.4*math.sin(v*12)-(4 if v in(0,1) else 0)),8,26,mt(sheet),thick=.5)
@top(-29,29,-18,18)
def j_bunk0(): bed((.20,.30,.42),(.84,.84,.82))
@top(-29,29,-18,18)
def j_bunk1(): bed((.42,.30,.18),(.80,.76,.66))
@top(-29,29,-18,18)
def j_bunk2(): bed((.24,.34,.28),(.82,.82,.78))
@top(-13,13,-13,13)
def j_toilet(): s=st(); box(0,6,0,19,9,24,s,1.2); lathe(0,-2,0,[(0,0),(6,0),(8,10),(8.4,14),(6.4,14.2),(5.4,10),(0,8)],s,40); cyl(0,-2,9.6,5.2,.2,mat(None,(.18,.30,.34),rough=.04,bump=0,dirt=0),0); cyl(0,8,24,1.2,1,brass(),.2)
@top(-12,12,-11,11)
def j_sink(): s=st(); box(0,2,0,18,14,26,s,1.4); lathe(0,0,22,[(6.2,4.2),(5.4,1),(3,0),(0,-.4)],mat(None,(.50,.52,.54),metal=.9,rough=.25),36); tube([(0,7,26),(0,7,30),(0,2.6,30),(0,2.2,28.6)],.8,s); [cyl(x,6.6,26,1.1,1.4,s,.2) for x in(-4.6,4.6)]; cyl(0,0,21.8,.8,.2,mat(None,(.03,.03,.03)),0)
@top(-6,6,-18,18)
def j_shelf(): w=plank((1.2,.95,.72)); box(0,0,20,9,32,1.4,w,.2); [box(-.4,-12+i*3.0,21.4,6.5,2.2,random.uniform(6,9),mat(None,c,rough=.7),.15) for i,c in enumerate(((.55,.14,.12),(.16,.28,.50),(.80,.76,.62),(.20,.38,.22),(.30,.18,.34)))]; cyl(.4,8,21.4,2.4,5,mat(None,(.84,.84,.80),rough=.3),.2); box(0,13.4,21.4,6,3.4,2,mat(None,(.88,.80,.72)),.6)
@top(-72,72,-60,60,5)
def j_table():
    s=st(); box(0,0,28,81,51,2.4,s,2.4); box(0,0,30.3,76,46,.3,mat(None,(.62,.65,.67),metal=.8,rough=.36,bump=.05,noise=.2,dirt=.3),2); box(0,0,0,12,12,28,grey((.30,.32,.34)),1); [ (tube([(0,0,8),(x*.72,y*.72,8),(x,y,12)],2.2,grey((.30,.32,.34)),smooth=False),cyl(x,y,14,8.6,2,s,.8),lathe(x,y,16,[(0,.1),(6,.1),(7.6,.5)],mat(None,(.56,.58,.60),metal=.85,rough=.3))) for x,y in((-58,0),(58,0),(0,44),(0,-44))]
@top(-56,56,-32,32)
def j_desk():
    w=walnut((1.0,.72,.56)); box(0,0,0,98,48,27,grey((.26,.28,.32)),1); box(0,0,27,102,52,2.4,w,.8); box(-26,8,29.4,30,4,1,mat(None,(.05,.05,.06)),.3); box(-26,9,30,30,2.6,19,mat(None,(.05,.05,.06),rough=.3),.6,(8,0,0)); box(-26,6.9,31.4,27,.4,16,mat(None,(.3,.5,.7),emit=(.35,.62,1),es=1.6),0,(8,0,0)); box(-26,-8,29.4,26,9,1.2,mat(None,(.16,.16,.18)),.4); [box(-36+i*2.2,-11+j*2.2,30.5,1.7,1.7,.5,mat(None,(.36,.37,.4)),.15) for i in range(10) for j in range(4)]; [box(12+i*1.2,-2+i*.8,29.4+i*.5,14,18,.4,paper((.9,.88,.82)),0,(0,0,-6+i*4)) for i in range(4)]; box(36,6,29.4,9,16,4,mat(None,(.10,.10,.11),rough=.4),.8); [box(33.6+i*2.4,1+j*2.6,33.4,1.6,1.8,.4,mat(None,(.7,.7,.7)),.1) for i in range(3) for j in range(4)]; cyl(30,-14,29.4,3.2,7,mat(None,(.84,.82,.76),rough=.3),.4); cyl(30,-14,36,2.7,.3,mat(None,(.14,.07,.03),rough=.1),0); [tube([(38+i*2,-14,31),(40+i*2,-9,31)],.35,mat(None,c)) for i,c in enumerate(((.1,.2,.6),(.6,.1,.1)))]
@top(-40,40,-26,26)
def j_chow(): s=st(); box(0,0,0,70,40,30,s,1.4); [box(-22+i*22,2,29.4,19,26,1.2,mat(None,(.10,.11,.12),metal=.7,rough=.4),1.4) for i in range(3)]; [grid(lambda u,v,i=i:(-31+i*22+u*18,-10.4+v*25,30.4+.7*math.sin(u*13+i)*math.sin(v*17+i*2)),24,30,mat(None,c,rough=.45,bump=.5,noise=.5)) for i,c in enumerate(((.46,.24,.10),(.78,.66,.36),(.24,.36,.12)))]; [tube([(-22+i*22+4,-4,31),(-22+i*22+7,-20,33)],.8,s) for i in range(3)]; box(0,-18,30,68,3,1,s,.3)
@top(-9,9,-16,16)
def j_tray(): box(0,0,0,12,28,1.2,mat(None,(.72,.64,.50),rough=.5),.6); [box(x,y,1.0,w,h,.5,mat(None,(.60,.52,.40),rough=.6),.4) for x,y,w,h in((-2.8,8,5,10),(2.8,8,5,10),(0,-5,10.6,13))]; ball(-2.8,8,1.4,2.2,mat(None,(.46,.24,.10),bump=.4),(1,1.6,.6)); ball(2.8,8,1.4,2.2,mat(None,(.24,.40,.14),bump=.4),(1,1.6,.5)); ball(0,-5,1.4,4,mat(None,(.78,.66,.40),bump=.5),(1.1,1.3,.4))
@top(-68,68,-14,24)
def j_window(): g=grey((.28,.30,.33)); box(0,14,0,134,16,44,g,1); box(0,3,24,122,12,2.4,st(),.6); box(0,6.2,27,116,1,14,mat(None,(.95,.80,.55),emit=(1,.78,.46),es=1.1),0); [box(-54+i*9,5.4,26.4,1,1,16,iron(),.1) for i in range(13)]; [box(-46+i*13,1.6,26.4,8,5,4,mat(None,c,rough=.4),.5) for i,c in enumerate(((.72,.20,.12),(.86,.62,.14),(.20,.42,.24),(.18,.34,.62),(.80,.42,.12),(.66,.66,.62),(.50,.16,.36),(.84,.78,.60)))]
@top(-12,12,-14,14)
def j_phone(): k=mat(None,(.06,.065,.075),rough=.35); box(0,6,14,19,8,24,k,1); box(0,0,36,17,5,1,st(),.3); [box(-3.4+i*3.4,.6,37,2,1.2,.6,mat(None,(.75,.76,.78)),.2) for i in range(3)]; tube([(-7.4,1.6,34),(-7.6,-3,35),(-7,-5.6,34)],1.5,k); [ball(-7.4,y,34,2.3,k) for y in(2.2,-5.6)]; tube([(-7,-7,33),(-2,-10,24),(5,-8,18),(7,1,20)],.5,mat(None,(.55,.56,.58),metal=.8,rough=.4)); box(0,6,38,14,5,.4,mat(None,(.72,.60,.18)),.1)
@top(-20,20,-12,14)
def j_tap(): s=st(); box(0,4,0,32,12,30,s,1.4); tube([(0,4,30),(0,4,34),(0,-3,34),(0,-3.4,31)],1.2,s); cyl(6,4,30,2.2,3,mat(None,(.72,.10,.08),rough=.3),.4); cyl(-6,4,30,2.2,3,s,.4); box(0,-3,24,24,7,1,mat(None,(.30,.32,.34),metal=.8,rough=.4),.4); ball(0,-7,40,5,mat(None,(1,1,1),alpha=.05,dirt=0,bump=0))
@top(-14,14,-38,38)
def j_tv(): k=mat(None,(.035,.036,.042),rough=.25); box(3,0,30,8,68,40,k,1.4); box(-1.4,0,33,.8,62,34,mat(None,(.4,.6,.9),emit=(.45,.68,1),es=1.6),0); box(10,0,40,8,12,12,iron(),.6)
def stairs(up):
    s=mat('plate',(.62,.64,.66),14,.45,.7) if 'plate' in T else st(); [box(0,-30+7.5*k+3.7,(k if up else 7-k)*4.5,66,7.4,4.5,s,.3) for k in range(8)]; [box(0,-30+7.5*k+.6,(k if up else 7-k)*4.5+4.5,66,1.1,.3,paint((.78,.60,.12)),.05) for k in range(8)]; h=lambda k:(k if up else 7-k)*4.5
    for x in(-35,35): tube([(x,-32,h(0)+22),(x,32,h(7)+22)],1.3,st(),smooth=False); [tube([(x,-30+15*k,h(k*2)),(x,-30+15*k,h(k*2)+22)],.8,st(),smooth=False) for k in range(4)]
    if not up: box(0,40,-34,70,24,2,mat(None,(.02,.02,.02)),0)
@top(-41,41,-37,37)
def j_up(): stairs(True)
@top(-41,41,-37,37)
def j_down(): stairs(False)
@top(-12,12,-30,30)
def j_vent(): g=grey((.40,.42,.44)); box(0,0,0,19,54,3,g,.6); box(0,0,2.6,15,50,.6,mat(None,(.02,.02,.02)),0); [box(0,-22+i*4.9,3,15,2.2,.6,g,.2,(26,0,0)) for i in range(10)]; [cyl(x,y,3,1.1,.6,st(),.1,seg=8) for x in(-8,8) for y in(-25.4,25.4)]
@top(-56,56,-13,13)
def j_bench(): s=st(); [box(0,-4.6+i*4.6,16,102,3.9,1.8,s,.5) for i in range(3)]; [box(x,0,0,4,13,16,grey((.3,.32,.34)),.4) for x in(-38,0,38)]
@top(-20,20,-18,18)
def j_crate(): p=plank((1.9,1.45,1.05)); box(0,0,0,29,25,18,mat(None,(.2,.13,.08)),0); [box(0,-10+i*5,18,30,4.6,1,p,.2) for i in range(5)]; [box(x,0,19,3,25,1,p,.2) for x in(-11,11)]
@top(-18,18,-7,7)
def j_light(): box(0,0,0,31,7,2,grey((.7,.71,.72)),.6); [cyl(-14.5,y,.2,1.1,29,mat(None,(1,1,1),emit=(1,.97,.9),es=2.2),.1,(0,90,0)) if 0 else box(0,y,2,28,1.8,1,mat(None,(1,1,1),emit=(1,.97,.9),es=2.2),.4) for y in(-1.7,1.7)]
@top(-9,9,-10,10)
def j_lamp(): i=iron(); box(0,6,0,5,6,12,i,.6); lathe(0,0,6,[(0,0),(4,0),(4.6,8),(3.4,11),(0,12)],mat(None,(1,.8,.5),emit=(1,.62,.26),es=2.4,alpha=.9),8); [tube([(math.cos(a)*4.6,math.sin(a)*4.6,5),(math.cos(a)*4.6,math.sin(a)*4.6,15),(0,0,19)],.5,i) for a in[k*math.pi/3 for k in range(6)]]; cyl(0,0,17,2.2,2,i,.4)
@top(-9,9,-9,9)
def j_cam(): cyl(0,0,0,6.4,1.6,grey((.78,.79,.8)),.4); ball(0,0,2,4.6,mat(None,(.02,.02,.03),rough=.04,coat=1),(1,1,.7)); ball(1.6,-1.4,4.6,.7,mat(None,(1,.1,.05),emit=(1,.08,.04),es=5))
@top(-34,34,-54,54,5)
def j_ward():
    f=mat(None,(.86,.88,.88),rough=.3); [box(0,s*49,10,56,3,26,f,1) for s in(-1,1)]; box(0,0,12,56,98,4,grey((.7,.72,.74)),1); box(0,0,16,52,94,6,mt((.80,.84,.88)),2.4); box(0,34,21.4,40,18,5,mt((.95,.95,.93)),2.4); grid(lambda u,v:((u-.5)*56,-48+v*62,23+.6*math.sin(u*9+v*4)+.4*math.sin(v*17)-(4 if u in(0,1) else 0)),34,40,mt((.46,.62,.70)),thick=.6); grid(lambda u,v:((u-.5)*56.4,14+v*8,24.4+.4*math.sin(u*11)-(4 if u in(0,1) else 0)),34,8,mt((.93,.93,.91)),thick=.6)
@top(-60,60,-20,20,5)
def j_press(): k=mat(None,(.035,.035,.04),rough=.5); v=mat('leather' if 'leather' in T else 't_wool',(.35,.10,.08),20,.5); box(0,0,8,84,21,6,v,2); [box(x,0,0,5,24,8,iron(),.6) for x in(-30,30)]; tube([(-58,2,30),(58,2,30)],1.4,st()); [ (cyl(s*x,2,13,r,3.4,k,.4,(0,90,0)) if 0 else box(s*x,2,30-r,3.4,2*r,2*r,k,1.4)) for s in(-1,1) for x,r in((50,13),(46,11))]; [box(s*32,2,0,3,3,32,iron(),.3) for s in(-1,1)]
@top(-10,10,-10,10)
def j_ball(): m=mat(None,(.72,.28,.08),rough=.6,bump=.35); ball(0,0,7,7,m); k=mat(None,(.05,.03,.02),rough=.7); [lathe(0,0,7,[(7.03,-.22),(7.03,.22)],k,40,r) for r in((0,0,0),(90,0,0),(90,0,90))]
@top(-16,16,-16,16)
def j_stool(): cyl(0,0,0,12,3,grey((.3,.32,.34)),.5); cyl(0,0,3,3,16,st(),.3); cyl(0,0,18,11.5,3.6,mat('leather' if 'leather' in T else 't_wool',(.28,.32,.36),16,.5),1.6)
@top(-20,20,-14,14)
def j_mug(): lathe(0,0,0,[(0,0),(3,0),(3.4,5),(3.1,5),(2.7,.6),(0,.5)],mat(None,(.84,.84,.80),rough=.3),28); tube([(3.2,0,4.4),(5.4,0,3.6),(5.2,0,1.6),(3,0,1)],.5,mat(None,(.84,.84,.80),rough=.3))
def tile(name,tex,scale,col,rough=.8,**k):
    reset(); m=mat(tex,col,scale,rough,norand=True,noise=.1,dirt=0,**k); me=bpy.data.meshes.new('f'); me.from_pydata([(-300,-300,0),(300,-300,0),(300,300,0),(-300,300,0)],[],[(0,1,2,3)]); link(me,m); lights(1.0,.55,True); cam(0,160,0,160,5,top=True); render(name,10)
TILES=dict(jf_county=('tile' if 'tile' in T else 'large_grey_tiles',160,(.86,.84,.78)),jf_riverside=('boards',160,(.92,.72,.54)),jf_northgate=('large_grey_tiles',160,(1.15,1.2,1.28)),jf_armoury=('monastery_stone_floor',160,(.82,.80,.76)),jf_harbour=('concrete2',160,(.86,.88,.82)),jw_concrete=('concrete2',80,(.44,.46,.50)),jw_brick=('castle_brick_07',53.3333,(.62,.42,.36)),jw_panel=('metal' if 'metal' in T else 'w_metal',160,(.44,.52,.64)),jw_stone=('castle_wall_slates',160,(.62,.60,.55)),jw_steel=('corrug',40,(.40,.50,.46)),jf_court=('oak',80,(1.25,.90,.58)),jf_cell=('concrete2',80,(.72,.73,.74)),jf_ward=('tile' if 'tile' in T else 'large_grey_tiles',80,(1.25,1.28,1.3)),jf_carpet=('t_wool',40,(.62,.50,.40)))
if __name__=='__main__':
    a=sys.argv[1:]
    for n,(f,b,ppu,sh) in SP.items():
        if a and n not in a or not a and os.path.exists(OUT+n+'.png'): continue
        reset(); random.seed(n)
        try: 
            f(); lights(.9,.5,True); 
            for o in [o for o in bpy.data.objects if o.type=='LIGHT']: pass
            if sh: catcher(200,200)
            cam(b[0],b[1],b[2],b[3],ppu,top=True); render(n,22)
        except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
    for n,(tx,sc,c) in TILES.items():
        if a and n not in a or not a and os.path.exists(OUT+n+'.png'): continue
        try: tile(n,tx,sc,c,bump=.5)
        except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
