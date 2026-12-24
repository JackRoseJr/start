from rl import *
P=math.pi
def fresh(v='front',**k): reset(v,**k)
for i,c in enumerate(['#d42a44','#e8780f','#eab612','#4fae5c','#2472d0','#7f4fc9']):
    fresh('front'); box((0,0,0),(5.55,1.5,2.5),mat(c,.3,coat=.6,bump=.5,bscale=3.2,vary=.35,vscale=1.6),.3,seg=5); shot(f'bk{i}',112,52,5.6)
exec(open('s4.py').read().split('# ---- pipe hopper ----')[0].split('def ruin():')[1].join(['def ruin():','']).split('def launcher():')[0].replace("'#5a5550'","'#8a8278'").replace("'#2a2624'","'#4a4440'").replace("env=.45,key=.4","env=.8,key=.8"))
src=open('s4.py').read(); a=src.index('def plant():'); b=src.index('def boss2():'); 
exec(src[a:b].replace("shot('plant',72,112,2.1,cy=-.15)","shot('plant',72,112,2.9,cy=-.15)").replace("84,108,2.75,cy=-.13","84,108,3.08,cy=-.07"))
# ---- ducks, side on, facing right ----
DT=[('#7a5a3a','#0f6a3c','#8a4a28','#cfc4b0'),('#3a3c46','#4a5060','#2a2c34','#8a909c'),('#b03424','#7a1812','#8a2418','#e8c0a8'),('#e0aa28','#f6e08a','#c8861c','#fff2c0')]
def duck(t,f):
    body,head,br,bel=DT[t]; mt=.0 if t!=3 else .35
    B=mat(body,.6,mt,sheen=.3,vary=.5,vcol=br,vscale=5,bump=.5,bscale=9); H=mat(head,.22,mt,coat=.7,bump=.15,bscale=22); C=mat(br,.55,mt,bump=.4,bscale=12); L=mat(bel,.6,mt,bump=.35,bscale=10); W=mat('#f2efe6',.6); bl=mat('#e89a1c',.3,coat=.5); or_=mat('#e0701a',.4)
    blob([(0,0,0,1.25,1.25,.62,.62),(.6,0,.05,.9,.55,.52,.55),(-.85,0,.1,.7,.7,.4,.34)],B,.06); ball((.55,-.02,-.12),.52,C,(1,.95,.95)); ball((-.1,-.04,-.22),.6,L,(1.5,.85,.62))
    tube([(.8,0,.2),(1.08,0,.48),(1.2,0,.72)],.24,H,[1.25,1,1]); tor((.92,0,.33),.27,.06,W,(.0,.75,0)); ball((1.28,0,.86),.36,H,(1.12,.92,.95))
    ball((1.7,0,.78),.2,bl,(1.5,.85,.42)); ball((1.62,0,.84),.17,bl,(1.1,.8,.7))
    if f=='x':
        for s in(-1,1): tube([(1.28,s*.33-.0,1.0),(1.44,s*.34,.86)],.025,mat('#0a0a08',.3)); tube([(1.44,s*.33,1.0),(1.28,s*.34,.86)],.025,mat('#0a0a08',.3))
    else: ball((1.38,-.27,.95),.075,mat('#0a0a08',.04,coat=1)); ball((1.385,-.325,.975),.02,mat('#fff',emit='#fff',es=3))
    for k,z in enumerate((.12,.26,.38)): poly([(-1.1,z-.12),(-1.95+k*.12,z-.02+k*.06),(-1.9+k*.12,z+.1+k*.07),(-1.1,z+.12)],.3-.08*k,[B,W,C][k],.03)
    for s in(-1,1): tube([(-.5,s*.18,-.5),(-.95,s*.2,-.62)],.05,or_); ball((-1.05,s*.2,-.64),.13,or_,(1.4,.9,.35))
    ang={'u':1.15,'m':.25,'d':-.75,'x':.55}[f]; sp=mat('#2a62b8' if t==0 else head,.25,.3,coat=.6)
    for s in(-1,1):
        M=Matrix.Translation((.25,s*.38,.28))@Matrix.Rotation(s*(ang),4,'X')
        sw={'u':-.35,'m':-.1,'d':.1,'x':-.5}[f]
        rows=[(.0,1.9,9,L,.0),(.0,1.35,8,sp,.05),(.02,1.0,7,B,.1)]
        for q,(x0,ln,n,mm,zz) in enumerate(rows):
            for k in range(n):
                u=k/(n-1); y=.12+u*(1.25-.12*q); le=(.95-.35*abs(u-.35)-.18*q)*(1 if q==0 else .8); a=-(.12+u*1.05)+sw
                o=ball((0,0,0),1,mm if not(q==0 and k>=n-4) else C); o.matrix_world=M@Matrix.Translation((.15+.2*u,s*y,zz))@Matrix.Rotation(-s*a*1.0,4,'Z')@Matrix.Translation((-le*.5,0,0))@Matrix.Diagonal((le*.62,.13,.035,1))
        o=ball((0,0,0),1,B); o.matrix_world=M@Matrix.Translation((.25,s*.6,.08))@Matrix.Rotation(-s*.15,4,'Z')@Matrix.Diagonal((.22,.78,.1,1))
for t in range(4):
    for f in 'umdx': fresh('front',env=1.05); duck(t,f); tilt(12,'front'); shot(f'duck{t}{f}',156,128,4.2,cx=-.05,cy=.12)
# ---- the dog: a shaggy golden spaniel ----
def furmat(c,v): return mat(c,.75,sheen=.5,vary=.5,vcol=v,vscale=3.5,bump=.9,bscale=11)
def head(M,mood):
    F=furmat('#c98a44','#8a5426'); E=furmat('#8f5526','#5f3516'); T=furmat('#ecd2a4','#d0a870'); K=mat('#0d0a09',.12,coat=1); W=mat('#f7f6f2',.08,coat=1)
    def add(o): o.matrix_world=M@o.matrix_world; return o
    bpy.context.view_layer.update()
    L=[ball((0,0,0),.72,F,(1,.95,.98)),ball((0,-.55,-.2),.42,T,(1.05,1.05,.8)),ball((0,-.3,.42),.36,T,(.5,1,.8)),ball((0,-.96,-.06),.15,K,(1.25,.8,.85)),ball((0,-.1,.62),.3,F,(1.2,1,.6))]
    for s in(-1,1):
        L+=[ball((s*.74,.0,-.22),.36,E,(.55,.8,1.55),(0,s*(.12 if mood!='laugh' else .45),0)),ball((s*.68,-.05,.2),.26,E,(.7,.9,.9)),ball((s*.2,-.72,-.26),.24,T,(1,.9,.8))]
        if mood=='laugh': L.append(tube([(s*.42,-.6,.12),(s*.27,-.68,.22),(s*.12,-.64,.12)],.035,K))
        else: L+=[ball((s*.27,-.58,.14),.15,W),ball((s*.25,-.68,.13),.085,mat('#3a1f0e',.05,coat=1)),ball((s*.23,-.745,.165),.025,mat('#fff',emit='#fff',es=3))]
        L.append(ball((s*.28,-.55,.34),.12,E,(1.2,.7,.4)))
    if mood in('laugh','happy'): L+=[ball((0,-.62,-.52),.26,mat('#5a1218',.5),(1.05,.8,.75 if mood=='laugh' else .45)),ball((0,-.76,-.62),.17,mat('#e0607a',.3,coat=.6,sss=.4),(1,.8,1.2))]
    bpy.context.view_layer.update()
    for o in L: o.matrix_world=M@o.matrix_world
def walkdog(f,sn):
    F=furmat('#c98a44','#8a5426'); T=furmat('#ecd2a4','#d0a870'); E=furmat('#8f5526','#5f3516')
    blob([(0,0,0,1.2,1.15,.55,.55),(.65,0,.05,.95,.5,.55,.6),(-.7,0,.03,.9,.5,.5,.55),(.3,0,-.25,.8,.7,.4,.35)],F,.06); ball((.95,-.1,-.12),.42,T,(.8,1,1.1))
    tube([(-1.15,0,.25),(-1.6,0,.6),(-1.85,0,1.05+.12*(f%2))],.2,F,[.9,1.3,.4])
    ph=[(.45,-.45),(.12,-.1),(-.45,.45),(-.1,.12)][f]
    for x,q,y in((.75,ph[0],-.28),(.75,ph[1],.28),(-.75,ph[1],-.3),(-.75,ph[0],.3)): tube([(x,y,-.25),(x+q*.5,y,-.72),(x+q,y,-1.12)],.17,F,[1.3,1,.8]); ball((x+q+.08,y,-1.18),.17,T,(1.35,1,.7))
    M=Matrix.Translation((1.55,-.12,.72 if not sn else -.3))@Matrix.Rotation(P/2-.5,4,'Z')@Matrix.Rotation(.0 if not sn else -.55,4,'X')@Matrix.Scale(.86,4); head(M,'happy' if not sn else 'calm')
for f in range(4): fresh('front'); walkdog(f,0); shot(f'dogw{f}',212,164,4.9,cx=.15,cy=.05)
for f in range(2): fresh('front'); walkdog(f*2+1,1); shot(f'dogs{f}',212,164,4.9,cx=.15,cy=.05)
def updog(mood,arms,rot=0):
    F=furmat('#c98a44','#8a5426'); T=furmat('#ecd2a4','#d0a870'); blob([(0,0,-.2,1.1,.62,.52,.8),(0,.02,-1.1,1.2,.75,.6,.7)],F,.06); ball((0,-.38,-.35),.45,T,(.95,.6,1.45))
    for s in(-1,1):
        if arms=='up': p=[(s*.5,0,.05),(s*.95,-.1,.6),(s*1.12,-.15,1.25)]
        elif arms=='mouth': p=[(s*.5,-.05,-.05),(s*.72,-.5,-.25),(s*.22,-.85,.42)]
        else: p=[(s*.5,0,0),(s*1.0,-.2,.2),(s*1.25,-.3,.75)]
        tube(p,.2,F,[1.2,1,.95]); ball(p[-1],.22,T)
    head(Matrix.Translation((0,-.05,1.0))@Matrix.Rotation(rot,4,'Y')@Matrix.Scale(1.05,4),mood)
for n,a in(('dogl0',('laugh','mouth',.1)),('dogl1',('laugh','mouth',-.1)),('dogh',('happy','up',0)),('dogd0',('happy','wide',.13)),('dogd1',('happy','up',-.13))): fresh('front'); updog(*a); shot(n,152,196,4.0,cy=.05)
fresh('front'); cyl((0,0,.1),.42,1.6,mat('#b8261c',.35,coat=.5),bev=.02); cyl((0,0,-.86),.45,.42,mat('#d8a83a',.18,1),bev=.03); cyl((0,0,.93),.36,.1,mat('#7a1812',.5)); shot('round',36,72,2.3)
# ---- lane dodge / stack ----
def barrier():
    w=mat('#f0f1f3',.4,coat=.3,bump=.08); r=mat('#d8241c',.35,coat=.4); box((0,0,.3),(4.6,.32,1.0),w,.08)
    for k in range(5): poly([(-2.1+k*.95,-.18),(-1.65+k*.95,-.18),(-1.2+k*.95,.78),(-1.65+k*.95,.78)],.36,r,.02)
    for s in(-1,1): box((s*1.6,0,-.55),(.2,.7,.9),mat('#5a5f69',.4,.7),.04); ball((s*1.9,-.1,1.0),.2,mat('#ff9a1c',.05,coat=1,emit='#ff8a10',es=3))
fresh('front'); barrier(); tilt(28,'front'); shot('barrier',168,88,4.9)
fresh('front'); cyl((0,0,0),.95,.24,mat('#f0b428',.12,1),(P/2,0,0),.06); tor((0,-.12,0),.76,.05,mat('#c98a1c',.2,1),(P/2,0,0)); text('$',(0,-.13,0),1.1,mat('#ffe08a',.12,1),.05); shot('bigcoin',72,72,2.05)
print('S5 done')
