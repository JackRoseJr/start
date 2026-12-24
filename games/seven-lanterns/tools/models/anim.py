import numpy as np
from mocap import *
from human import BONES,BI
SRC=dict(hips='Hips',spine='LowerBack',spine2='Spine',chest='Spine1',neck='Neck1',head='Head')
for s,n in(('L','Left'),('R','Right')): SRC.update({'clav'+s:n+'Shoulder','arm'+s:n+'Arm','fore'+s:n+'ForeArm','hand'+s:n+'Hand','thigh'+s:n+'UpLeg','shin'+s:n+'Leg','foot'+s:n+'Foot','toe'+s:n+'ToeBase'})
CH=dict(armL='foreL',foreL='handL',thighL='shinL',shinL='footL',armR='foreR',foreR='handR',thighR='shinR',shinR='footR')
def retarget(path,H,a,b,step=4,face='auto'):
    """returns rotations relative to my rest pose (global), hips positions, sampled at 120/step fps"""
    m=BVH(path);T=0;fr=np.arange(a,min(b,m.N),step);out={}
    # facing: average hip direction in the clip, turned to +z
    hx=m.P[m.ix['LeftUpLeg']][fr]-m.P[m.ix['RightUpLeg']][fr];fwd=np.cross(hx,[0,1,0.]) ;fwd=fwd.mean(0)
    if face=='travel': d=m.P[0][fr[-1]]-m.P[0][fr[0]];fwd=np.array([d[0],0,d[2]])
    if face=='first': fwd=np.cross(hx[0],[0,1,0.])
    ang=np.arctan2(fwd[0],fwd[2]);Y=qvec([0,1,0],-ang)
    for i,(nm,pa,_,_) in enumerate(BONES):
        j=m.ix[SRC[nm]];D=qmul(m.G[j][fr],np.tile(qinv(m.G[j][T]),(len(fr),1)));A=np.array([1.,0,0,0])
        if nm in CH:
            c=CH[nm];mine=H[c]-H[nm];src=m.P[m.ix[SRC[c]]][T]-m.P[j][T];A=qfrom(mine,src)
        elif nm[:4]=='hand': A=A_last[nm[-1]]
        if nm[:4]=='fore':
            globals().setdefault('A_last',{})[nm[-1]]=A
        out[nm]=qmul(np.tile(Y,(len(fr),1)),qmul(D,np.tile(A,(len(fr),1))))
    leg=lambda P,x,y,z:np.linalg.norm(P[x]-P[y])+np.linalg.norm(P[y]-P[z])
    sl=np.linalg.norm(m.P[m.ix['LeftUpLeg']][0]-m.P[m.ix['LeftLeg']][0])+np.linalg.norm(m.P[m.ix['LeftLeg']][0]-m.P[m.ix['LeftFoot']][0])
    ml=np.linalg.norm(H['thighL']-H['shinL'])+np.linalg.norm(H['shinL']-H['footL']);k=ml/sl
    hp=qrot(np.tile(Y,(len(fr),1)),m.P[0][fr]-m.P[0][fr[0]]*np.array([1,0,1]))*k
    return out,hp,120/step
def local(G):
    L={}
    for nm,pa,_,_ in BONES: L[nm]=qmul(qinv(G[pa]),G[nm]) if pa else G[nm]
    return L
def fk(G,H,hips):
    P={}
    for nm,pa,_,_ in BONES: P[nm]=hips if not pa else P[pa]+qrot(G[pa],np.tile(H[nm]-H[pa],(len(hips),1)))
    return P
def loop(G,hp,lo,hi,start=None):
    """find the best repeating window with length lo..hi frames and blend its seam"""
    n=len(hp);V=np.concatenate([G[b] for b in('thighL','thighR','shinL','shinR','armL','armR','spine2')],1);best=(1e9,0,0)
    for i in range(0 if start is None else start,n-lo-3 if start is None else start+1):
        for L in range(lo,min(hi,n-i-3)):
            d=0
            for k in(0,2): 
                a=V[i+k];b=V[i+L+k];d+=np.abs(a-b*np.sign((a*b).sum())).sum()
            if d<best[0]: best=(d,i,L)
    _,i,L=best;f=max(2,min(5,L//4));o={}
    for b in G:
        q=G[b][i:i+L].copy()
        for k in range(f):
            t=(f-k)/(2*f+0.)*1.0
            # pull both ends toward each other
            q[k]=slerp(q[k],G[b][i+L+k],np.array([.5*(1-k/f)]))
            j=L-1-k
            if i-1-k>=0: q[j]=slerp(q[j],G[b][i-1-k],np.array([.5*(1-k/f)]))
        o[b]=q
    h=hp[i:i+L].copy();dr=(hp[i+L]-hp[i])/L;h=h-np.arange(L)[:,None]*dr*np.array([1,1,1]);h[:,0]-=h[:,0].mean();h[:,2]-=h[:,2].mean();print('   loop err %.2f start %d len %d  speed %.2f m/f'%(best[0],i,L,np.hypot(dr[0],dr[2])));return o,h
def ground(G,H,hp,mode='min'):
    P=fk(G,H,hp);lo=np.min([P[b][:,1]-H[b][1]*0 for b in('toeL','toeR','footL','footR')],0);f=np.minimum(P['toeL'][:,1]-H['toeL'][1],np.minimum(P['toeR'][:,1]-H['toeR'][1],np.minimum(P['footL'][:,1]-H['footL'][1],P['footR'][:,1]-H['footR'][1])))
    h=hp.copy();h[:,1]-=np.percentile(f,8);return h
def pose(H,**d):
    """hand-made pose from limb directions, one frame"""
    G={}
    yaw=np.array([1.,0,0,0])
    for nm,pa,_,_ in BONES:
        base=G[pa] if pa else yaw
        if nm in d:
            v=d[nm]
            if len(v)==4: G[nm]=qmul(base[None],np.array(v,float)[None])[0]
            else:
                c=CH.get(nm);r=H[c]-H[nm];cur=qrot(base[None],r[None])[0];G[nm]=qmul(qfrom(cur[None],np.array([v],float)),base[None])[0]
        else: G[nm]=base
    return {k:v[None] for k,v in G.items()}
