import numpy as np
from anim import *
from human import BONES,BI
A='src/bvh/'
def euler(x=0,y=0,z=0): return qmul(qmul(qvec([0,1,0],np.radians(y)),qvec([1,0,0],np.radians(x))),qvec([0,0,1],np.radians(z)))
def emit(g,name,G,hp,fps,H):
    L=local(G);n=len(hp);t=(np.arange(n)/fps).astype(np.float32);ti=g.acc(t);S=[];C=[]
    for i,(b,pa,_,_) in enumerate(BONES):
        q=L[b][:,[1,2,3,0]].copy()
        for k in range(1,n):
            if (q[k]*q[k-1]).sum()<0: q[k]*=-1
        q/=np.linalg.norm(q,axis=1,keepdims=True);S.append(dict(input=ti,output=g.acc(np.round(q*32767).astype(np.int16),None,True),interpolation='LINEAR'));C.append(dict(sampler=len(S)-1,target=dict(node=i,path='rotation')))
    S.append(dict(input=ti,output=g.acc(hp.astype(np.float32)),interpolation='LINEAR'));C.append(dict(sampler=len(S)-1,target=dict(node=0,path='translation')))
    g.j.setdefault('animations',[]).append(dict(name=name,samplers=S,channels=C));print('  clip',name,n,'frames',round(n/fps,2),'s')
def close(G,h): return {b:np.concatenate([q,q[:1]]) for b,q in G.items()},np.concatenate([h,h[:1]])
def cyc(g,H,name,f,a,b,lo,hi,face='travel',step=4,gr=True,flip=False):
    G,h,fps=retarget(A+f+'.bvh',H,a,b,step,face)
    if flip: Y=np.tile(qvec([0,1,0],np.pi),(len(h),1));G={k:qmul(Y,q) for k,q in G.items()};h=h*np.array([-1,1,-1])
    if name=='idle': G=calm(G,.3)
    G,h=loop(G,h,lo,hi);h=ground(G,H,h) if gr else h;
    if name=='swim': h[:,1]+=.98-h[:,1].mean()
    G,h=close(G,h);emit(g,name,G,h,fps,H)
def once(g,H,name,f,a,b,face='first',step=4,gr=True,keepx=False):
    G,h,fps=retarget(A+f+'.bvh',H,a,b,step,face);h=ground(G,H,h) if gr else h;h=h.copy();
    if not keepx: h[:,0]=0;h[:,2]=0
    emit(g,name,G,h,fps,H)
def still(g,H,name,poses,times,hy):
    n=int(times[-1]*30)+1;ks=[];G={b[0]:[] for b in BONES};hp=[]
    for f in range(n):
        t=f/30;k=max(0,min(len(times)-2,int(np.searchsorted(times,t,'right')-1)));u=np.clip((t-times[k])/(times[k+1]-times[k]),0,1);u=u*u*(3-2*u)
        for b in G: G[b].append(slerp(poses[k][b],poses[k+1][b],np.array([[u]]))[0])
        hp.append([0,hy[k]+(hy[k+1]-hy[k])*u,0])
    emit(g,name,{b:np.array(v) for b,v in G.items()},np.array(hp),30,H)
def calm(G,k,bones=('neck','head','spine','spine2','chest')):
    # keep the breathing but not the actor's habit of looking at the floor
    L=local(G);o={}
    for b,pa,_,_ in BONES:
        q=L[b]
        if b in bones: q=slerp(np.tile([1.,0,0,0],(len(q),1)),q,np.array([[k]]))
        o[b]=qmul(o[pa],q) if pa else q
    return o
def add(g,H,who):
    h0=H['hips'][1]
    if who=='hero':
        cyc(g,H,'idle','113_21',100,1300,90,170,'auto')
        cyc(g,H,'run','09_01',10,140,18,26)
        cyc(g,H,'walk','07_01',20,300,28,42)
        cyc(g,H,'swim','125_01',900,3200,40,80,'travel',gr=False,flip=True)
        cyc(g,H,'push','81_05',300,1200,30,60,'travel')
        once(g,H,'death','90_18',120,390,'first',keepx=False)
        P=lambda **k:pose(H,**k);lean=euler(x=14)
        jump=P(spine=euler(x=9),chest=euler(x=6),head=euler(x=-10),armL=(.42,.45,.8),foreL=(.1,.75,.7),armR=(-.42,.2,.85),foreR=(-.1,.7,.7),thighL=(.12,-.35,.95),shinL=(.05,-.98,-.35),thighR=(-.12,-.97,-.2),shinR=(-.05,-.8,-.62),footL=euler(x=18),footR=euler(x=35))
        fall=P(spine=euler(x=6),head=euler(x=12),armL=(.85,.25,.3),foreL=(.55,.75,.35),armR=(-.85,.15,.35),foreR=(-.6,.7,.35),thighL=(.16,-.86,.5),shinL=(.05,-.95,-.3),thighR=(-.16,-.96,.12),shinR=(-.05,-.85,-.5),footL=euler(x=20),footR=euler(x=25))
        fall2=P(spine=euler(x=8),head=euler(x=12),armL=(.9,.05,.35),foreL=(.6,.7,.4),armR=(-.88,.3,.25),foreR=(-.55,.8,.3),thighL=(.16,-.9,.42),shinL=(.05,-.93,-.35),thighR=(-.16,-.93,.25),shinR=(-.05,-.88,-.45),footL=euler(x=20),footR=euler(x=25))
        still(g,H,'jump',[jump,fall],[0,.55],[h0,h0]);still(g,H,'fall',[fall,fall2,fall],[0,.35,.7],[h0]*3)
        def hang(s=0,l=0): return P(spine=euler(x=-4,z=s*4),chest=euler(x=-4,z=s*3),head=euler(x=-24,y=s*6),clavL=euler(z=16),clavR=euler(z=-16),armL=(.16+s*.08,.95,.22),foreL=(.0,.97,.24),armR=(-.16+s*.08,.95,.22),foreR=(0,.97,.24),handL=euler(x=-32),handR=euler(x=-32),thighL=(.1,-.93,.3+l*.12),shinL=(.03,-.9,-.42),thighR=(-.1,-.97,.18-l*.1),shinR=(-.03,-.93,-.3),footL=euler(x=22),footR=euler(x=26))
        still(g,H,'hang',[hang(.0,.2),hang(.35,-.4),hang(0,.2)],[0,1.1,2.2],[h0-.02,h0-.045,h0-.02]);still(g,H,'shimmy',[hang(1,1),hang(-1,-1),hang(1,1)],[0,.35,.7],[h0-.03]*3)
        up=P(spine=euler(x=18),chest=euler(x=12),head=euler(x=-24),armL=(.42,-.05,.9),foreL=(-.1,-.8,.55),armR=(-.42,-.05,.9),foreR=(.1,-.8,.55),thighL=(.15,-.5,.85),shinL=(.03,-.93,-.35),thighR=(-.1,-.98,-.1),shinR=(-.02,-.9,-.42),footL=euler(x=10),footR=euler(x=30))
        press=P(spine=euler(x=34),chest=euler(x=16),head=euler(x=-30),armL=(.3,-.92,.25),foreL=(-.05,-.99,.1),armR=(-.3,-.92,.25),foreR=(.05,-.99,.1),thighL=(.2,.1,.97),shinL=(.03,-.98,-.18),thighR=(-.1,-.9,.35),shinR=(-.02,-.75,-.66),footL=euler(x=-8),footR=euler(x=30))
        stand=P(armL=(.3,-.95,.05),foreL=(.12,-.97,.2),armR=(-.3,-.95,.05),foreR=(-.12,-.97,.2),spine=euler(x=6))
        still(g,H,'climb',[hang(),up,press,stand],[0,.38,.72,1.0],[h0-.02,h0-.05,h0-.36,h0])
        reach=P(spine=euler(x=10,y=8),chest=euler(x=4,y=6),head=euler(x=6),armR=(-.2,-.35,.92),foreR=(.08,.05,.99),armL=(.3,-.95,.05),foreL=(.12,-.96,.25));still(g,H,'use',[stand,reach,reach,stand],[0,.16,.3,.45],[h0-.01]*4)
        aim=P(armR=(-.12,.02,.99),foreR=(.05,.04,.99),handR=euler(x=0),armL=(.35,-.9,.25),foreL=(.0,-.6,.8),chest=euler(y=-6));still(g,H,'aim',[aim,aim],[0,.5],[h0]*2)
        roll_=P(spine=euler(x=48),spine2=euler(x=28),chest=euler(x=22),head=euler(x=38),armL=(.4,-.5,.75),foreL=(-.2,-.75,.6),armR=(-.4,-.5,.75),foreR=(.2,-.75,.6),thighL=(.15,.35,.92),shinL=(0,-.9,-.42),thighR=(-.15,.35,.92),shinR=(0,-.9,-.42));still(g,H,'tuck',[roll_,roll_],[0,.5],[.48]*2)
    else:
        cyc(g,H,'idle','113_21',100,1300,90,170,'auto');cyc(g,H,'walk','132_42',30,1500,24,60);once(g,H,'attack','124_07',360,560,'first')
