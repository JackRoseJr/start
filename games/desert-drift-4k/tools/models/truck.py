from lib import *
reset()
mats=['paint','glass','trim','dark','paint2']
# rows: 0 bottom c,1 bottom,2 sill,3 mid,4 shoulder,5 top of fender,6 belt,7 win bottom,8 win top,9 roof edge,10 roof,11 centre
def hood(x,w,zb,zm,zs,zh,b=.0,inn=.86): return (x,[(0,zb),(w*.8,zb),(w*.97,zb+.05),(w,zm),(w*.985,zs),(w*inn,zs+.045),(w*.76,zh-.005),(w*.70,zh),(w*.52,zh+.008),(w*.42,zh+b*.55),(w*.30,zh+b),(0,zh+b*1.05)])
def cab(x,w,zb,zm,zs,gb,gw,zr,wt,wb=1.225,xs=None): return (xs or x,[(0,zb),(w*.8,zb),(w*.97,zb+.05),(w,zm),(w*.985,zs),(w*.93,zs+.04),(gb,zs+.055),(gb-.012,wb),(gw+.035,wt),(gw-.03,zr-.045),(gw*.62,zr),(0,zr+.02)])
S=[hood(2.30,.84,.66,.80,.98,1.04,.02,.90),hood(2.26,.96,.62,.80,1.04,1.10,.035,.90),hood(2.05,1.10,.60,.82,1.09,1.14,.06),hood(1.60,1.18,.60,.84,1.13,1.165,.075),hood(1.15,1.17,.60,.84,1.14,1.18,.08),
   hood(.86,1.10,.58,.83,1.14,1.19,.075,.88),
   (.76,[(0,.56),(.84,.56),(1.02,.61),(1.055,.83),(1.04,1.14),(.98,1.18),(.93,1.195),(.915,1.215),(.86,1.235),(.80,1.245),(.50,1.262),(0,1.268)]),
   cab(.20,1.03,.55,.82,1.14,.93,.70,1.86,1.77),cab(.12,1.03,.55,.82,1.14,.93,.70,1.885,1.785),cab(-.42,1.03,.55,.82,1.14,.93,.70,1.895,1.785),cab(-.50,1.035,.55,.82,1.14,.93,.695,1.89,1.78),
   (-.60,[(0,.56),(.83,.56),(1.01,.61),(1.045,.82),(1.03,1.14),(.97,1.18),(.92,1.195),(.90,1.225),(.72,1.765),(.655,1.83),(.42,1.868),(0,1.88)]),
   (-.74,[(0,.57),(.83,.57),(1.01,.62),(1.045,.82),(1.03,1.13),(.96,1.165),(.90,1.18),(.87,1.19),(.70,1.21),(.62,1.215),(.40,1.22),(0,1.22)]),
   (-.78,[(0,.60),(.80,.60),(.98,.65),(1.01,.82),(1.0,1.10),(.93,1.13),(.87,1.14),(.84,1.145),(.68,1.15),(.60,1.155),(.40,1.16),(0,1.16)])]
def mo(i,k):
    if i in(6,) and k in (9,10): return 1   # windscreen
    if i in(6,7,8) and k==7: return 1
    if i==11 and k in (9,10): return 1
    if k<=1: return 3
    return 0
ins=[([(6,9),(6,10)],.022,.008,2),([(7,7),(8,7)],.02,.008,2),([(6,7)],.012,.004,2),([(11,9),(11,10)],.03,.008,2)]
b=shell(S,mo,mats,crease_row={2:.35,4:lambda i:.55 if i<7 else .35,6:lambda i:.5,8:lambda i:.1},crease_st={},insets=ins,sub=2,name='shell')
FX,RX,WR=1.50,-1.46,.48
# grille opening, lower intake, hood vents
recess(b,(2.30,0,.965),(.16,1.12,.15),'dark',.03); recess(b,(2.32,0,.74),(.20,.98,.13),'dark',.03)
arch(b,FX,.50,.585,depth=.52,wid=2.0,square=.25)
B=[b]; gap=lambda pts,proj,w=.010,n=5: B.append(strip(b,pts,w,'trim',.0016,'gap',proj,n))
for s in (-1,1):
    B+= [strip(b,[(.80,s,.63),(.80,s,.9),(.78,s,1.12),(.72,s,1.20)],.011,'trim',.0016,'gap',(0,s,0)),strip(b,[(-.42,s,.63),(-.44,s,.9),(-.45,s,1.12),(-.46,s,1.2)],.011,'trim',.0016,'gap',(0,s,0)),strip(b,[(.80,s,.63),(.2,s,.625),(-.42,s,.63)],.011,'trim',.0016,'gap',(0,s,0))]
    B.append(box((-.32,s*1.036,1.06),(.15,.022,.035),'trim',.01))
    B.append(strip(b,[(.80,s*.83,2),(1.5,s*.87,2),(2.0,s*.82,2),(2.22,s*.74,2)],.010,'trim',.0016,'gap',(0,0,1)))
    # hood louvres
    for k in range(4): B.append(box((1.48-.10*k,s*.33,1.243+.0008*k),(.055,.30,.02),'dark',.006,(0,.35,0)))
    # side stripe
    B.append(strip(b,[(.74,s,.90),(.2,s,.90),(-.40,s,.90)],.11,'paint2',.003,'stripe',(0,s,0),8)); B.append(strip(b,[(.74,s,.79),(.2,s,.79),(-.40,s,.79)],.03,'paint2',.003,'stripe',(0,s,0),8))
B.append(strip(b,[(.80,-.85,2),(.80,0,2),(.80,.85,2)],.010,'trim',.0016,'gap',(0,0,1)))
B.append(strip(b,[(2.2,0,2),(1.6,0,2),(.84,0,2)],.30,'paint2',.003,'stripe',(0,0,1),10))
B+=archlip(b,FX,.50,.585,.07,'paint',.03,2,178,.018)
# grille mesh bars, light pods, headlights
for z in (.92,.965,1.01): B.append(tube([(2.255,-.54,z),(2.268,0,z),(2.255,.54,z)],.008,'dark','bar',6))
for y in (-.40,-.24,-.08,.08,.24,.40): B+=lamp((2.275-.02*abs(y),y,.965),.058,(1,0,0),'head','dark',.05)
for s in (-1,1): B+= [box((2.245,s*.70,.965),(.09,.20,.10),'dark',.025,(0,0,-s*.22)),box((2.292,s*.695,.965),(.012,.165,.065),'head',.006,(0,0,-s*.22)),box((2.21,s*.86,.93),(.05,.08,.05),'amber',.012,(0,0,-s*.7))]
# bumper, skid plate
fr=lambda p,r=.032: tube(bendpath(p,.12,5),r,'cage')
B+=[fr([(2.20,-.62,.60),(2.46,-.52,.72),(2.46,.52,.72),(2.20,.62,.60)]),fr([(2.22,-.40,.56),(2.44,-.34,.54),(2.44,.34,.54),(2.22,.40,.56)])]
for y in (-.30,.30): B.append(tube([(2.445,y,.54),(2.46,y,.72)],.024,'cage'))
B.append(panel([[(2.45,y,.70) for y in (-.40,0,.40)],[(2.42,y,.52) for y in (-.42,0,.42)],[(2.05,y,.42) for y in (-.45,0,.45)],[(1.2,y,.44) for y in (-.45,0,.45)]],'metal','skid',1,.01))
for s in (-1,1): B+=[tube([(2.452,s*.18,.63),(2.452,s*.18,.60)],.02,'paint2')]; B+=lamp((2.50,s*.20,.64),.085,(1,0,0),'head','dark',.07)
# interior: floor black box, dash, seats, driver
B+=[box((.42,0,1.16),(.30,1.5,.12),'dark',.04)]; B+=seat((-.18,.36,.70),'cloth',1.0); B+=seat((-.18,-.36,.70),'cloth',1.0); B+=steering((.26,.36,1.16),.5,.16); B+=driver((-.18,.36,.80),(.26,.36,1.16),.25,.95)
# mirrors
for s in (-1,1): B+=[tube([(.52,s*.94,1.22),(.52,s*1.10,1.30)],.014,'dark'),box((.52,s*1.17,1.36),(.07,.13,.20),'dark',.03),box((.483,s*1.17,1.36),(.004,.105,.17),'metal',0)]
# roof light bar + scoop
B+=[box((.10,0,1.965),(.075,1.10,.075),'dark',.015),box((.141,0,1.965),(.008,1.06,.052),'head',.002)]; 
for y in (-.45,.45): B.append(box((.08,y,1.915),(.05,.03,.05),'dark',.005))
B.append(box((-.22,0,1.93),(.40,.34,.07),'paint',.03)); B.append(box((-.015,0,1.935),(.03,.28,.045),'dark',.008))
# chassis under cab
B+= [box((.2,0,.52),(3.2,.70,.10),'dark',.02)]
# bed sides
def bedrow(x,w0,zb,zt,top): return x
for s in (-1,1):
    xs=[-.80,-.95,-1.2,-1.46,-1.75,-2.05,-2.26,-2.34]
    wd=[1.035,1.07,1.15,1.19,1.18,1.13,1.08,1.05]; P=[]
    for (zf,out,inn) in [(0,0,0),(.12,1,0),(.5,1,0),(.86,1,0),(1,.96,0),(1.02,.86,0)]:
        r=[]
        for x,w in zip(xs,wd):
            zb=.62+max(0,(-x-1.9))*.35; zt=1.16+.04*math.sin((x+.8)/-1.54*math.pi)+max(0,(-x-1.9))*.10; r.append((x,s*(w*(.97 if zf==0 else out) + (.0)),zb+(zt-zb)*min(zf,1)+(.02 if zf>1 else 0)))
        P.append(r)
    p=panel(P,'paint','bed',2,.022); 
    cut=cyl((RX,s*.6,.52),(RX,s*1.6,.52),.60,'dark',56); 
    m=p.modifiers.new('b','BOOLEAN'); m.operation='DIFFERENCE'; m.solver='EXACT'; m.object=cut; apply(p); bpy.data.objects.remove(cut)
    cut=box((RX,s*1.1,.35),(1.26,1.,.42),'dark',0); boolean(p,cut)
    B.append(p); B.append(strip(p,[(-.84,s*1.5,.90),(-1.4,s*1.5,.90),(-2.25,s*1.5,.90)],.11,'paint2',.003,'stripe',(0,s,0),8)); 
    lip=[]
    B.append(box((-2.335,s*1.0,1.02),(.03,.10,.20),'dark',.012)); B.append(box((-2.352,s*1.0,1.02),(.012,.075,.17),'tail',.004))
    B.append(panel([[(-1.98,s*.82,.62),(-1.98,s*1.16,.62)],[(-2.03,s*.82,.42),(-2.03,s*1.16,.42)],[(-2.10,s*.82,.27),(-2.10,s*1.16,.27)]],'dark','flap',0,.008))
beds=[o for o in B if o.name.startswith('bed')]
# bed structure
tb=lambda p,r=.03,b=.08: tube(bendpath(p,b,4),r,'cage')
for s in (-1,1):
    B+=[tb([(-.80,s*.60,1.62),(-1.5,s*.62,1.36),(-2.24,s*.66,1.16)]),tb([(-.80,s*.60,.60),(-.80,s*.60,1.64)]),tb([(-.80,s*.62,.60),(-1.5,s*.52,.66),(-2.22,s*.60,.74)]),tb([(-2.22,s*.60,.74),(-2.24,s*.66,1.16)]),tb([(-.80,s*.60,1.1),(-1.46,s*.62,1.37)],.022),tb([(-1.46,s*.62,1.37),(-2.2,s*.6,.78)],.022),tb([(-1.46,s*.62,1.37),(-1.20,s*.56,.62)],.022)]
    sa=V((RX,s*.86,.50)); B+=[tube([(-.62,s*.52,.56),sa],.045,'cage'),tube([(-.62,s*.30,.56),(RX+.06,s*.34,.52)],.03,'cage')]; B+=shock(V((-1.02,s*.58,1.40)),V((RX+.16,s*.66,.54)),'paint2',.07); B+=shock(V((-1.62,s*.60,1.32)),V((RX+.02,s*.62,.56)),'metal',.055)
    # front suspension
    h=V((FX,s*.94,.48)); B+=[tube([(1.80,s*.30,.52),h+V((0,-s*.05,-.12))],.032,'cage'),tube([(1.12,s*.34,.52),h+V((0,-s*.05,-.12))],.032,'cage'),tube([(1.70,s*.46,.80),h+V((0,-s*.06,.15))],.026,'cage'),tube([(1.24,s*.46,.80),h+V((0,-s*.06,.15))],.026,'cage'),box(h,(.12,.08,.32),'metal',.03)]; B+=shock(V((1.44,s*.55,1.08)),h+V((-.04,-s*.18,-.06)),'paint2',.065)
for x,z,w in [(-.80,1.62,.60),(-.80,1.12,.60),(-1.5,1.36,.62),(-2.24,1.16,.66),(-2.22,.74,.60)]: B.append(tube([(x,-w,z),(x,w,z)],.028,'cage'))
B+=[cyl((RX,-.92,.48),(RX,.92,.48),.055,'dark',18),ball((RX,0,.48),(.17,.17,.19),'dark',3),cyl((RX+.12,0,.5),(.0,0,.60),.04,'metal',14)]
B.append(box((-1.5,0,.64),(1.4,1.1,.012),'dark',.002)); B.append(box((-1.02,0,.86),(.34,.92,.42),'metal',.05))
# rear bumper + exhaust
B+=[tb([(-2.20,-.62,.72),(-2.40,-.60,.62),(-2.40,.60,.62),(-2.20,.62,.72)],.032),tb([(-2.22,-.64,1.0),(-2.38,-.40,.98),(-2.38,.40,.98),(-2.22,.64,1.0)],.026)]
for s in (-1,1): B+=[tube(smoothpath([(-.7,s*.36,.52),(-1.6,s*.42,.62),(-2.1,s*.40,.66),(-2.36,s*.42,.70)],6),.045,'metal','ex',14),cyl((-2.34,s*.418,.698),(-2.366,s*.42,.702),.038,'dark',14)]
wh=wheel(.48,.34,.22,'at','bead','wheel_f')
# spares lying in the bed
for k,(x,z,r) in enumerate([(-1.58,1.05,.18),(-1.98,.98,.42)]):
    sp=wh.copy(); sp.data=wh.data.copy(); link(sp); sp.matrix_world=Matrix.Translation((x,0,z))@Euler((math.pi/2,0,0)).to_matrix().to_4x4()@Matrix.Identity(4); sp.matrix_world=Matrix.Translation((x,0,z))@Euler((0,r,0)).to_matrix().to_4x4()@Euler((math.pi/2,0,0)).to_matrix().to_4x4(); sp.scale=(.92,.92,.92)
    active(sp); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    m=sp.modifiers.new('d','DECIMATE'); m.ratio=.4; apply(sp); B.append(sp)
# whip
B.append(tube([(-.82,-.66,1.6),(-.86,-.67,2.75)],.007,'dark'))
wr=wh.copy(); wr.data=wh.data.copy(); link(wr); wr.name='wheel_r'
B=join(flat(B),'body'); print('tris',tris(B),tris(wh))
FY=1.02; prev=[]
for (x,w) in [(FX,wh),(RX,wr)]:
    for s in (-1,1):
        o=w.copy(); link(o); o.location=(x,s*FY,.48); o.rotation_euler=(0,.2,0 if s>0 else math.pi); prev.append(o)
wh.hide_render=wr.hide_render=True
if len(sys.argv)<2: shots('/tmp/trk',{'fq':(5.0,-4.6,2.2),'side':(0.0,-7.2,1.3),'rq':(-5.3,-4.3,2.7),'front':(7.0,0,1.5)},target=(0,0,.85))
else:
    for o in prev: bpy.data.objects.remove(o)
    wh.hide_render=wr.hide_render=False; wh.location=(0,20,.48); wr.location=(0,30,.48); bake_ao([B,wh,wr]); wh.location=wr.location=(0,0,0); export(sys.argv[2],[B,wh,wr])
