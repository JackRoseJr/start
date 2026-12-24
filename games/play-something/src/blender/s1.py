from rl import *
P=math.pi
# ---------- shared orbs ----------
def fresh(v='front',**k): reset(v,**k)
for n,col in dict(yellow='#ffb81f',blue='#1f9bf0',green='#27c46a',red='#f0304e',orange='#ff7a12').items():
    fresh('front'); ball((0,0,0),.86,mat(col,.05,coat=1,sss=.4,trans=.35)); tor((0,0,0),.9,.09,mat('#d9dce2',.18,1),(P/2,0,0)); shot('orb_'+n,72,72,2.05)
# ---------- star invaders ----------
def crab(f):
    b=mat('#c21f2c',.25,.4,coat=1,bump=.05,bscale=40); d=mat('#1b1c24',.32,.85); e=mat('#fff',.2,emit='#ffcf5a',es=10); y=.22 if f else 0
    ball((0,0,.05),1,b,(1.2,.8,.62)); ball((0,-.05,-.2),.95,d,(1.08,.72,.38))
    for s in(-1,1):
        ball((s*.4,-.7,.1),.16,e); tor((s*.4,-.68,.1),.2,.05,d,(P/2,0,0)); ball((s*.62,-.3,.45),.27,b,(1,.7,.35))
        for k in range(3): tube([(s*.7,0,-.15+.12*k),(s*(1.3+.12*k),-.1,.0+.2*k+y*.6),(s*(1.55-.1*k-(y*.8)),-.15,-.72+.14*k+y)],.085,d,[1.3,1,.35])
    tube([(-.3,-.75,-.22),(0,-.82,-.32),(.3,-.75,-.22)],.04,mat('#ff8a4a',.3,emit='#ff5a1f',es=4))
def squid(f):
    g=mat('#ffb338',.05,coat=1,trans=.55,sss=.3); d=mat('#2a2417',.35,.85); e=mat('#fff',.2,emit='#fff0b0',es=9); y=.2 if f else 0
    ball((0,0,.3),.82,g,(1.05,.9,.85)); cyl((0,0,-.12),.95,.22,d,bev=.08); tor((0,0,-.05),.95,.07,mat('#d8a63a',.2,1)); ball((0,-.1,.32),.34,mat('#5a2a10',.4,sss=.4))
    for s in(-1,1): ball((s*.3,-.7,.22),.13,e)
    for k in range(5):
        x=(k-2)*.42; q=y*(1 if k%2 else -1); tube([(x,0,-.2),(x*1.15+q,-.05,-.5),(x*1.25-q,-.05,-.9)],.1,d,[1.2,.9,.3])
def beetle(f):
    b=mat('#0fae86',.18,.65,coat=1); d=mat('#10231f',.35,.8); e=mat('#fff',.2,emit='#7dffe0',es=9); y=.18 if f else 0
    ball((0,.05,.08),1,b,(1.1,.8,.7)); box((0,-.3,.5),(.05,1.2,1),d,.02); ball((0,-.35,-.18),.72,d,(1,.7,.6))
    for s in(-1,1):
        ball((s*.3,-.82,-.15),.13,e); tube([(s*.25,-.5,.5),(s*.45,-.6,.95),(s*(.75+y),-.6,1.05)],.05,d,[1,.8,.5]); ball((s*(.75+y),-.6,1.05),.09,e)
        for k in range(2): tube([(s*.6,0,-.2-.1*k),(s*(1.25),-.1,-.15-.3*k+y),(s*(1.3-.35*k+y),-.1,-.75)],.085,d,[1.3,1,.35])
for n,fn in (('inv0',crab),('inv1',squid),('inv2',beetle)):
    for f in(0,1): fresh('front'); fn(f); shot(n+'ab'[f],120,88,3.5)
def ufo():
    m=mat('#c9ced8',.16,1,bump=.03,bscale=60); d=mat('#22252e',.4,.8); ball((0,0,0),1,m,(1.7,1.7,.34)); ball((0,0,-.05),1,d,(1.25,1.25,.36)); ball((0,0,.24),.62,mat('#ff5fd0',.03,trans=.85,coat=1),(1,1,.75))
    for k in range(9): a=k/9*2*P; ball((1.42*math.cos(a),1.42*math.sin(a),-.02),.1,mat('#fff',.2,emit='#ff7ae0',es=9))
fresh('front'); ufo(); tilt(14,'front'); shot('ufo',150,72,3.7)
def fighter(c1,glow):
    w=mat('#dfe4ec',.25,.45,coat=.6,bump=.02,bscale=50); a=mat(c1,.25,.3,coat=1); d=mat('#1b1e27',.35,.85)
    ball((0,.1,0),.36,w,(1,3.3,.7)); ball((0,.55,.2),.2,mat('#0b2a44',.04,coat=1,metal=.3),(1,2.2,.8))
    for s in(-1,1):
        poly([(s*.2,.35),(s*1.25,-.62),(s*1.25,-.86),(s*.2,-.72)],.1,w,.04,axis='z'); poly([(s*.75,-.17),(s*1.2,-.6),(s*1.2,-.8),(s*.75,-.77)],.13,a,.03,(0,0,.01),axis='z')
        cyl((s*.36,-.72,0),.17,.7,d,(P/2,0,0)); ball((s*.36,-1.1,0),.13,mat('#fff',emit=glow,es=12)); cyl((s*1.25,-.35,.02),.045,.9,d,(P/2,0,0))
    poly([(-.05,-.5),(.05,-.5),(.05,-1.05),(-.05,-1.05)],.4,a,.02,(0,0,.25),axis='z')
fresh('top'); fighter('#1c9be0','#5fd0ff'); shot('ship',132,132,2.9)
fresh('top'); fighter('#1fbf6a','#ffb347'); shot('rship',128,128,2.9)
def boss():
    b=mat('#6a35a8',.2,.6,coat=1,bump=.05,bscale=30); d=mat('#1a1622',.35,.85); g=mat('#fff',emit='#ff5ab0',es=8); cr=mat('#c9ced8',.16,1)
    ball((0,.2,0),1,b,(2.3,1.3,.85)); ball((0,0,-.2),1,d,(2.0,1.2,.75)); ball((0,-.7,.35),.7,mat('#ff6ac1',.03,trans=.8,coat=1),(1.1,1,.75)); ball((0,-.75,.4),.36,mat('#3b0d28',.3,sss=.5)); 
    for s in(-1,1):
        ball((s*1.0,-1.05,.05),.26,g); tor((s*1.0,-1.02,.05),.32,.07,cr,(P/2,0,0)); ball((s*1.9,-.1,.35),.5,b,(1,.8,.5))
        for k in range(3): tube([(s*(1.3+.25*k),0,-.35),(s*(1.7+.3*k),-.3,-.8),(s*(1.35+.3*k),-.4,-1.35)],.12,d,[1.3,1,.3])
        cyl((s*.5,-.85,-.62),.15,.6,cr); ball((s*.5,-.9,-.94),.13,g)
    for k in range(7): ball(((k-3)*.42,-1.12+abs(k-3)*.05,-.28),.07,g)
fresh('front'); boss(); shot('boss',330,206,5.3)
fresh('front'); poly([(-3,-2),(-1,-2),(-1,-1),(1,-1),(1,-2),(3,-2),(3,1.2),(2.2,2),(-2.2,2),(-3,1.2)],1.6,mat('#8f9288',.85,tex=SURF+'concrete_c.webp',texscale=.35,bump=.35,bscale=6),.12)
for x in(-2.4,-.8,.8,2.4): cyl((x,-.82,1.1),.1,.12,mat('#50545c',.35,.9),(P/2,0,0))
shot('bunker',156,104,6.1)
# ---------- rocks (tumbling) ----------
for k,(sd,s) in enumerate(((3,(1.1,1,.9)),(8,(1,1.12,.85)),(14,(.95,1,1.12)))):
    fresh('front',key=1.15,env=.45); rk=mat(['#8d857b','#7c7f86','#8a7462'][k],.92,vary=.8,vcol=['#4c4640','#43464d','#4a3a2e'][k],vscale=3,bump=.7,bscale=8); o=rock((0,0,0),1,rk,sd,.34,5,s,8)
    for f in range(12):
        o.rotation_euler=(0,0,0); o.matrix_world=Matrix.Rotation(f/12*2*P,4,Vector((.45,.75,.35)).normalized()); shot(f'rock{k}_{f}',116,116,2.75,28)
print('S1 done')
