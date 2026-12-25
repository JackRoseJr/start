from lib import *
reset()
body=[]; T=bendpath
FR=.024; SR=.017
def tb(p,r=FR,m='cage',b=.07): return tube(T(p,b),r,m,'tube',10)
def S(p,r=FR,m='cage',b=.07): return [tb(p,r,m,b),tb([(q[0],-q[1],q[2]) for q in p],r,m,b)]
W=.56
# space frame
body+=S([(1.62,.17,.44),(.95,.40,.33),(-.55,.50,.33),(-1.25,.34,.42),(-1.82,.30,.50)])
body+=S([(1.66,.16,.60),(.95,.44,.74),(-.50,W,.84),(-1.15,.40,.84),(-1.86,.32,.74)])
body+=S([(.98,.44,.74),(.42,.50,1.40),(-.48,.53,1.50),(-1.20,.40,1.16),(-1.86,.32,.76)],.027)
body+=S([(-.50,W,.84),(-.48,.53,1.50)]); body+=S([(-.55,.50,.33),(-.50,W,.84)]); body+=S([(.95,.40,.33),(.95,.44,.74)])
body+=S([(.92,.42,.36),(-.45,W,.82)],SR); body+=S([(-.52,.50,.36),(-1.15,.40,.84)],SR); body+=S([(-.48,.53,1.48),(-1.15,.40,.86)],SR)
body+=S([(-1.25,.34,.42),(-1.15,.40,.84)],SR); body+=S([(-1.82,.30,.50),(-1.86,.32,.75)],FR); body+=S([(-1.25,.34,.44),(-1.84,.32,.74)],SR)
for x,y,z,r in [(1.62,.17,.44,FR),(1.66,.16,.60,FR),(.95,.40,.33,FR),(.95,.44,.74,FR),(.42,.50,1.40,.027),(-.48,.53,1.50,.027),(-.50,W,.84,FR),(-.55,.50,.33,FR),(-1.2,.40,1.16,FR),(-1.15,.40,.84,FR),(-1.82,.30,.50,FR),(-1.86,.32,.75,FR)]:
    body.append(tube([(x,-y,z),(x,y,z)],r,'cage'))
body+=[tube([(.40,-.49,1.39),(-.46,.51,1.49)],SR,'cage'),tube([(.40,.49,1.39),(-.46,-.51,1.49)],SR,'cage'),tube([(-.49,-.53,1.47),(-.50,.54,.86)],SR,'cage')]
# nerf bars and bumpers
body+=S([(.80,.40,.36),(.72,.86,.40),(-.42,.92,.42),(-.52,.50,.36)],.022,'cage',.12)
body.append(tb([(1.62,-.17,.44),(1.93,-.30,.46),(1.93,.30,.46),(1.62,.17,.44)],.022,'cage',.12)); body.append(tb([(1.66,-.16,.60),(1.90,-.24,.62),(1.90,.24,.62),(1.66,.16,.60)],.02,'cage',.12)); body+=S([(1.92,.2,.46),(1.89,.2,.62)],SR)
body.append(tb([(-1.82,-.30,.50),(-2.02,-.34,.50),(-2.02,.34,.50),(-1.82,.30,.50)],.022,'cage',.12))
# nose shell
st=[]
for x,w,zb,zt,cr in [(1.72,.10,.47,.57,.02),(1.66,.17,.43,.63,.03),(1.45,.25,.39,.70,.05),(1.15,.36,.355,.79,.07),(.80,.47,.345,.87,.09),(.50,.54,.345,.90,.10),(.44,.55,.345,.905,.10)]:
    st.append((x,[(0,zb),(w*.7,zb),(w,zb+.05),(w*1.03,(zb+zt)/2),(w*.95,zt-.07),(w*.6,zt-.005),(0,zt+cr*.3)]))
nose=loft(st,'paint','nose',crease={4:.35},capb=False); subsurf(nose,2); solid(nose,.012); body.append(nose)
strp=[]
for y in (-.055,.055):
    strp.append(strip(nose,[(1.68,y,.7),(1.4,y,.8),(1.0,y,.9),(.46,y,1.0)],.07,'paint2',.004,'stripe',(0,0,1),8))
body+=strp
# hood vents + cowl windscreen (small aero screen)
body.append(panel([[(.52,y,.885+.02*(1-abs(y)/.5)) for y in (-.46,-.25,0,.25,.46)],[(.40,y*1.0,1.05) for y in (-.45,-.25,0,.25,.45)],[(.32,y,1.13) for y in (-.40,-.24,0,.24,.40)]],'glass','screen',2,.006))
# side panels
for s in (-1,1):
    P=[[(.92,s*.455,.36),(.4,s*.535,.35),(-.1,s*.56,.35),(-.52,s*.545,.36)],[(.94,s*.50,.50),(.4,s*.60,.50),(-.1,s*.625,.50),(-.56,s*.60,.52)],[(.95,s*.485,.66),(.4,s*.585,.68),(-.1,s*.61,.72),(-.60,s*.59,.78)],[(.95,s*.45,.74),(.4,s*.55,.78),(-.1,s*.575,.82),(-.62,s*.565,.86)]]
    pn=panel(P,'paint','side',2,.012); body.append(pn)
    body.append(strip(pn,[(.90,s*.9,.455),(.3,s*.9,.455),(-.52,s*.9,.47)],.045,'paint2',.004,'stripe',(0,s,0),8))
# floor, dash, seats, driver
body.append(box((.2,0,.35),(1.6,.90,.02),'dark',.004)); body.append(box((.50,0,.88),(.10,.94,.16),'dark',.03)); 
for y in (.36,.24,.12): body.append(cyl((.44,y,.90),(.448,y,.90),.035,'metal',18))
body+=seat((-.22,.25,.42),'cloth',.92); body+=seat((-.22,-.25,.42),'cloth',.92)
body+=steering((.27,.25,.86),.5,.155); body+=driver((-.24,.25,.52),(.27,.25,.86),.30,.92)
# harness
for y in (.18,.32): body.append(tube(smoothpath([(-.30,y,.60),(-.27,y,.80),(-.36,y,.99),(-.46,y,1.0)],5),.013,'paint2','belt',6))
# engine (air cooled V4 look): case, finned barrels, fan shroud, intake, headers, stinger
E0=[box((-1.34,0,.60),(.52,.30,.34),'metal',.05),box((-1.0,0,.52),(.34,.22,.24),'metal',.05),cyl((-1.55,0,.66),(-1.62,0,.66),.15,'dark',28,.01),cyl((-1.62,0,.66),(-1.64,0,.66),.09,'metal',28,.004)]
for s in (-1,1):
    for x in (-1.24,-1.44):
        for k in range(7): E0.append(cyl((x,s*(.16+k*.022),.60),(x,s*(.169+k*.022),.60),.092,'metal',20))
        E0.append(cyl((x,s*.15,.60),(x,s*.31,.60),.07,'dark',16))
    E0.append(box((-1.34,s*.335,.60),(.36,.05,.15),'paint2',.02))
    E0.append(tube(smoothpath([(-1.24,s*.30,.52),(-1.26,s*.36,.42),(-1.45,s*.30,.40),(-1.70,s*.12,.48),(-1.78,s*.05,.58)],6),.022,'hot','hdr',10)); E0.append(tube(smoothpath([(-1.44,s*.30,.52),(-1.48,s*.37,.44),(-1.62,s*.26,.44),(-1.76,s*.08,.54),(-1.80,s*.03,.62)],6),.022,'hot','hdr',10))
E0+= [tube([(-1.79,0,.56),(-1.84,0,.78),(-1.96,0,1.14)],.05,'metal','sting',18,radii=[.045,.055,.075]),cyl((-1.955,0,1.13),(-1.962,0,1.15),.066,'dark',18)]
E0+= [box((-1.30,0,.86),(.30,.22,.10),'metal',.03),cyl((-1.30,0,.90),(-1.30,0,1.05),.11,'dark',26,.02),cyl((-1.30,0,1.05),(-1.30,0,1.075),.115,'metal',26,.008)]
# radiator with twin fans
E0+= [box((-.92,0,1.14),(.05,.62,.34),'dark',.01,(0,.5,0))]
for y in (-.155,.155): E0.append(cyl((-.955,y,1.155),(-.975,y,1.166),.13,'metal',26,.004)); E0.append(cyl((-.97,y,1.163),(-.985,y,1.172),.115,'dark',26))
body+=E0
body.append(cyl((-.72,-.34,.95),(-.72,.34,.95),.12,'metal',26,.02))   # fuel cell
# suspension
FX,FY,RX,RY=1.24,.90,-1.24,.86
for s in (-1,1):
    hub=V((FX,s*(FY-.05),.36)); body+=[tube([(1.45,s*.20,.42),hub+V((0,0,-.09))],.017,'cage'),tube([(1.02,s*.38,.36),hub+V((0,0,-.09))],.017,'cage'),tube([(1.45,s*.19,.60),hub+V((0,0,.10))],.016,'cage'),tube([(1.06,s*.40,.70),hub+V((0,0,.10))],.016,'cage'),box(hub+V((0,s*.0,0)),(.07,.06,.26),'metal',.02)]
    body+=shock(V((1.16,s*.42,.86)),hub+V((-.03,-s*.14,-.04)),'paint2',.042); body.append(tube([(1.32,s*.20,.52),hub+V((.1,0,.02))],.012,'metal'))
    rh=V((RX,s*(RY-.05),.43)); body+=[tube([(-.60,s*.46,.42),rh+V((.05,0,-.06))],.028,'cage'),tube([(-.95,s*.36,.40),rh+V((.05,0,-.06))],.020,'cage'),tube([(-1.75,s*.30,.52),rh+V((-.06,0,.04))],.016,'cage'),box(rh,(.09,.07,.22),'metal',.02),tube([(-1.24,s*.18,.52),rh],.022,'metal')]
    body+=shock(V((-.96,s*.45,1.14)),rh+V((.02,-s*.08,.05)),'paint2',.05)
# lights: roof bar, headlamps, tail
body.append(tube([(.47,-.42,1.44),(.47,.42,1.44)],.016,'cage'))
for y in (-.33,-.11,.11,.33): body+=lamp((.545,y,1.505),.085)
for s in (-1,1): body+=lamp((1.60,s*.27,.70),.075); body+=lamp((-1.93,s*.26,.80),.05,(-1,0,0),'tail')
body.append(tube([(1.45,-.27,.68),(1.45,.27,.68)],.012,'cage'))
# mirrors, whip and flag, spare can, jack
for s in (-1,1): body+=[tube([(.62,s*.47,1.17),(.60,s*.64,1.18)],.009,'dark'),box((.59,s*.68,1.18),(.05,.15,.09),'dark',.02),box((.563,s*.68,1.18),(.004,.13,.07),'metal',0)]
body.append(tube([(-1.80,.30,.78),(-1.84,.31,2.35)],.006,'dark')); body.append(panel([[(-1.84-.09*k,.31+.012*math.sin(k*1.6),2.33-.05*k*.15-.0*k) for k in range(5)],[(-1.84-.09*k,.31+.012*math.sin(k*1.6),2.12+.02*k) for k in range(5)]],'paint2','flag',1,.003))
wf=wheel(.36,.20,.20,'rib','bead','wheel_f'); wr=wheel(.43,.36,.20,'paddle','bead','wheel_r')
B=join(flat(body),'body'); print('tris',tris(B),tris(wf),tris(wr))
prev=[]
for (x,y,w) in [(FX,FY,wf),(RX,RY,wr)]:
    for s in (-1,1):
        o=w.copy(); link(o); o.location=(x,s*y,.36 if w is wf else .43); o.rotation_euler=(0,0,0 if s>0 else math.pi); prev.append(o)
wf.hide_render=wr.hide_render=True
mode=sys.argv[1] if len(sys.argv)>1 else 'shot'
if mode=='shot': shots('/tmp/bug')
else:
    for o in prev: bpy.data.objects.remove(o)
    wf.hide_render=wr.hide_render=False; wf.location=(0,20,.36); wr.location=(0,30,.43); bake_ao([B,wf,wr]); wf.location=wr.location=(0,0,0); export(sys.argv[2],[B,wf,wr])
