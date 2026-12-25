# What the bandits wear: a neckerchief that streams behind them, a strap and a loot pouch. Produced by Jack Orville Rose Jr.
from quad import *
def bodyfield(prims):
    pr=[p for p in prims if p.tag not in('ear','claw','nose')]
    def f(P,cache={}):
        d=np.full(len(P),9.,F)
        for p in pr:
            m=p.k*2+.12;ok=((P>p.lo-m)&(P<p.hi+m)).all(1)
            if not ok.any(): continue
            q=p.fn(P[ok]).astype(F);d[ok]=smin(d[ok],q,p.k*2) if p.op=='+' else smax(d[ok],-q,p.k*2)
        return d
    return f
def scarf(prims,H,S):
    I=ID;g=S['scarf'];B=bodyfield(prims);c=np.array(g['at'],F);ax=norm(g['ax']).astype(F);r=g.get('r',.42);w=g.get('w',.055);off=S['fur']*g.get('lift',.24);th=.011;col=hexc(g.get('col','#9c1c16'))
    def fn(P):
        q=P-c;a=q@ax;rad=q-np.outer(a,ax);rr=np.linalg.norm(rad,axis=1);dn=rad/np.maximum(rr,1e-4)[:,None];front=np.clip(-dn[:,1],-1,1);ang=np.arctan2(rad[:,2],rad@np.cross(ax,(0,0,1)).astype(F));fold=.009*np.sin(ang*7+a*34)+.004*np.sin(ang*13-a*30+1.3)
        b=B(P)-off-fold-.012*np.cos(a/w*2.2);wd=w*(1+.75*smooth(.2,1,front))
        return np.maximum(np.maximum(np.abs(b)-th,np.abs(a+.02*front)-wd),rr-r)
    kn=np.array(g['knot'],F);L=[custom(fn,c-r,c+r,.012,None),ell(kn,(.05,.042,.052),.02,None),ell(kn+V(-.03,.012,.03),(.045,.03,.03),.02,None)]
    e=g.get('len',.62)
    for s,dy,dz in((1,.06,.05),(-1,-.05,-.035)):
        p=[kn+V(-.02,0,dz*.4),kn+V(-e*.33,dy*.5,dz),kn+V(-e*.68,dy*1.1,dz*1.4),kn+V(-e*(1. if s>0 else .84),dy*1.3-.02,dz*1.6)]
        for i in range(3): L+=[cone(p[i],p[i+1],[.03,.062,.082][i],[.062,.082,.05][i],.02,None,sq=.17,sqax=(0,.28,1))]
    v,f=mesh(L,.0085,sym=False);A=adj(f,len(v));N=vnormals(v,f);ew=.5*noise(v,60)+.5*noise(v,130)
    W=np.zeros((len(v),len(BN)),F);t=smooth(0,-.1,(v[:,0]-kn[0]))*(np.abs(v[:,2])<.22)*smooth(-.17,-.08,v[:,1]-kn[1]);u=np.clip((kn[0]-v[:,0])/e,0,1);W[:,I['sc2']]=t*smooth(.3,.75,u);W[:,I['sc1']]=t*(1-smooth(.3,.75,u));bw=1-t;k=np.clip((v[:,0]-S['J']['chest'][0])/(S['J']['neck'][0]-S['J']['chest'][0]),0,1)*.6;W[:,I['neck']]=bw*k;W[:,I['chest']]=bw*(1-k);W=lap(W,A,6)
    ed=np.zeros(len(v));cc=np.tile(col,(len(v),1))*(1+.10*ew[:,None]);cc=np.clip(cc,0,1)
    return part('cloth',v,f,N,cc,W,rough=.86,kind=3,tris=g.get('tris',5200)),fn
def strap(prims,H,S):
    I=ID;g=S['strap'];B=bodyfield(prims);c=np.array(g['at'],F);n=norm(g['n']).astype(F);w=g.get('w',.032);off=S['fur']*.16
    def fn(P): return np.maximum(np.maximum(np.abs(B(P)-off)-.0105,np.abs((P-c)@n)-w),np.linalg.norm(P-c,axis=1)-g.get('r',.6))
    pc=np.array(g['pouch'],F);rot=frame(g.get('pf',(1,.05,.12)),g.get('pu',(.05,1,.16)));sz=np.array(g.get('sz',(.135,.10,.05)),F)
    pq=[box(pc,sz,.04,.02,None,rot=rot),box(pc+V(0,0,0)+np.array(rot[1],F)*sz[1]*.42+np.array(rot[2],F)*np.sign(g.get('side',1))*sz[2]*.35,(sz[0]*1.05,sz[1]*.62,sz[2]*.95),.03,.004,None,rot=rot)]
    Z=np.array(rot[2],F);Z=Z*np.sign(Z[2])
    L=[custom(fn,c-g.get('r',.6),c+g.get('r',.6),.008,None)]+pq
    buckle=pc+Z*(sz[2]*1.32)+np.array(rot[1],F)*(-sz[1]*.12);bk=[torus(buckle,Z,.026,.0075,.004,None),ell(buckle,(.012,.012,.012),.004,None)]
    out=[]
    for nm,LL,vx,colr,ro,kd,tr in(('leather',L,.0085,hexc(g.get('col','#5a3218')),.5,4,2600),('brass',bk,.0045,hexc('#c79a44'),.28,5,420)):
        v,f=mesh(LL,vx,sym=False);A=adj(f,len(v));N=vnormals(v,f);W=np.zeros((len(v),len(BN)),F);sp_,chh=S['J']['spine'],S['J']['chest'];k=np.clip((v[:,0]-sp_[0])/(chh[0]-sp_[0]),0,1);W[:,I['chest']]=k;W[:,I['spine']]=1-k
        d=np.minimum(pq[0].fn(v),pq[1].fn(v));inn=smooth(.03,.0,d);kp=np.clip((pc[0]-sp_[0])/(chh[0]-sp_[0]),0,1);wp=np.zeros(len(BN),F);wp[I['chest']]=kp;wp[I['spine']]=1-kp;W=W*(1-inn[:,None])+wp*inn[:,None]
        cc=np.tile(colr,(len(v),1))*(1+.16*fbm(v,14)[:,None]+.06*noise(v,70)[:,None])
        if nm=='leather': q=(v-pc)@rot.T;seam=np.minimum(np.abs(np.abs(q[:,0])-sz[0]*.84),np.abs(q[:,1]+sz[1]*.12));st=(seam<.006)&(np.sin((q[:,0]+q[:,1])*260)>0)&(d<.012);cc=mix(cc,hexc('#d8b37a'),st*.9)
        out.append(part(nm,v,f,N,cc,W,rough=ro,kind=kd,tris=tr))
    pf=lambda P:np.minimum(fn(P),pq[0].fn(P));return out,pf
def part(name,v,f,N,c,W,rough=.8,kind=0,tris=2000,fur=None,furmax=0,comb=None):
    u,f2=simplify(v,f,tris,np.concatenate([N*.5,c],1),[.15]*3+[.2]*3,err=.03);n=len(u);return dict(name=name,v=v[u],f=order(f2,n),n=N[u],c=np.clip(c[u],0,1),fur=np.zeros(n,F),furmax=0,rough=np.full(n,rough,F),kind=np.full(n,kind),comb=np.zeros((n,3),F),w=W[u])
def wear(prims,H,S):
    parts=[];fns=[]
    if 'scarf' in S: p,fn=scarf(prims,H,S);parts.append(p);fns.append(fn)
    if 'strap' in S: ps,fn=strap(prims,H,S);parts+=ps;fns.append(fn)
    return parts,fns
