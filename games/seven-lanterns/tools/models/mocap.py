import numpy as np
def qmul(a,b):
    w1,x1,y1,z1=np.moveaxis(a,-1,0);w2,x2,y2,z2=np.moveaxis(b,-1,0)
    return np.stack([w1*w2-x1*x2-y1*y2-z1*z2,w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2],-1)
def qinv(a): return a*np.array([1,-1,-1,-1.])
def qrot(q,v): 
    u=q[...,1:];w=q[...,:1];t=2*np.cross(u,v);return v+w*t+np.cross(u,t)
def qax(ax,deg):
    a=np.radians(deg)/2;o=np.zeros(np.shape(deg)+(4,));o[...,0]=np.cos(a);o[...,1+ax]=np.sin(a);return o
def qvec(axis,ang):
    axis=np.asarray(axis,float);axis=axis/(np.linalg.norm(axis)+1e-12);return np.r_[np.cos(ang/2),axis*np.sin(ang/2)]
def qfrom(a,b):
    a=a/np.linalg.norm(a,axis=-1,keepdims=True);b=b/np.linalg.norm(b,axis=-1,keepdims=True)
    q=np.concatenate([1+(a*b).sum(-1,keepdims=True),np.cross(a,b)],-1);return q/np.linalg.norm(q,axis=-1,keepdims=True)
def slerp(a,b,t):
    d=(a*b).sum(-1,keepdims=True);b=np.where(d<0,-b,b);q=a*(1-t)+b*t;return q/np.linalg.norm(q,axis=-1,keepdims=True)
class BVH:
    def __init__(s,path):
        T=open(path).read();h,m=T.split('MOTION');s.names=[];s.par=[];s.off=[];s.ch=[];st=[];cur=-1;end=False
        for l in h.split('\n'):
            t=l.split()
            if not t: continue
            if t[0] in('ROOT','JOINT'): s.names.append(t[1]);s.par.append(st[-1] if st else -1);s.off.append(None);s.ch.append([]);pend=len(s.names)-1;end=False
            elif t[0]=='End': end=True;pend=None
            elif t[0]=='{': st.append(pend if pend is not None else -2)
            elif t[0]=='}': st.pop();end=False
            elif t[0]=='OFFSET' and not end: s.off[pend]=np.array([float(x) for x in t[1:4]])
            elif t[0]=='CHANNELS': s.ch[pend]=t[2:]
        L=m.strip().split('\n');D=np.array([[float(x) for x in l.split()] for l in L[2:] if l.strip()]);s.dt=float(L[1].split()[-1]);s.N=len(D)
        k=0;s.G=[];s.P=[]
        for j,n in enumerate(s.names):
            q=np.tile([1.,0,0,0],(s.N,1));pos=np.tile(s.off[j],(s.N,1))
            for c in s.ch[j]:
                v=D[:,k];k+=1
                if 'position' in c: pos[:,'XYZ'.index(c[0])]=v if s.par[j]<0 else v+s.off[j]['XYZ'.index(c[0])]
                else: q=qmul(q,qax('XYZ'.index(c[0]),v))
            p=s.par[j]
            if p<0: s.G.append(q);s.P.append(pos)
            else: s.G.append(qmul(s.G[p],q));s.P.append(s.P[p]+qrot(s.G[p],pos))
        s.G=np.array(s.G);s.P=np.array(s.P);s.ix={n:i for i,n in enumerate(s.names)}
if __name__=='__main__':
    b=BVH('src/bvh/127_03.bvh');print(b.names);print(np.round(b.P[:,0],1).tolist());print(b.dt,b.N,np.round(b.P[0,::40],1))
