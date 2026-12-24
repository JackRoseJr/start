# Dead Mile: shapes, dresses, poses and paints every runner and zombie from the CC0 MakeHuman base mesh and wardrobe.
import sys,json,math,random,subprocess,ctypes,os,numpy as np,cv2,rectpack,trimesh
from mhlib import *
from trimesh.ray.ray_pyembree import RayMeshIntersector
HERE=os.path.dirname(os.path.abspath(__file__));C_=ctypes.CDLL(HERE+'/bake.so')
fp=np.ctypeslib.ndpointer(np.float32,flags='C');up=np.ctypeslib.ndpointer(np.uint8,flags='C')
C_.raster.argtypes=[ctypes.c_int,fp,fp,ctypes.c_int,ctypes.c_int,ctypes.c_int,fp,up];C_.fbm.argtypes=[ctypes.c_int,fp]+[ctypes.c_float,ctypes.c_int]+[ctypes.c_float]*4+[fp]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def fbm(p,f,oct=4,s=(1,1,1),seed=0):
    p=np.ascontiguousarray(p,np.float32).reshape(-1,3);o=np.zeros(len(p),np.float32);C_.fbm(len(p),p,f,oct,*s,seed,o);return o
hx=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)])/255.
mix=lambda a,b,t:a+(b-a)*(t[...,None] if np.ndim(t)==np.ndim(a)-1 and np.ndim(t)>0 else t)
# ---------------- body shape ----------------
def tri(v): return {'min':max(0,1-2*v),'average':1-abs(2*v-1),'max':max(0,2*v-1)}
def shape(c):
    g='male' if c['m'] else 'female';v=V.copy();old=c.get('old',0);A=tri(c['mus']);K=tri(c['wei'])
    for age,aw in(('young',1-old),('old',old)):
        if not aw: continue
        for r,w in zip(('african','asian','caucasian'),c['race']):
            if w: v+=aw*w*tgt(f'macrodetails/{r}-{g}-{age}')
        for m,a in A.items():
            for k,b in K.items():
                if a*b: v+=aw*a*b*tgt(f'macrodetails/universal-{g}-{age}-{m}muscle-{k}weight');
                n=f'macrodetails/proportions/{g}-{age}-{m}muscle-{k}weight-idealproportions'
                if a*b and has(n): v+=aw*.5*a*b*tgt(n)
    R=random.Random(c['seed'])
    for f in['nose/nose-scale-horiz','nose/nose-scale-vert','nose/nose-hump','nose/nose-point-width','chin/chin-width','chin/chin-height','chin/chin-prominent','mouth/mouth-scale-horiz','mouth/mouth-lowerlip-volume','forehead/forehead-scale-vert','head/head-scale-depth']:
        x=R.uniform(-.5,.5);v+=abs(x)*tgt(f+('-incr' if x>0 else '-decr'))
    for f in['cheek/{}-cheek-bones','ears/{}-ear-scale','eyes/{}-eye-height2']:
        x=R.uniform(-.35,.35)
        for s in 'lr': v+=abs(x)*tgt(f.format(s)+('-incr' if x>0 else '-decr'))
    v+=.4*tgt('head/head-'+c.get('hs',R.choice(['oval','round','rectangular','square','triangular'])))
    for n,w in c.get('t',{}).items():
        for nn in([n.replace('*',s) for s in 'lr'] if '*' in n else [n]): v+=w*tgt(nn)
    eth=['african','asian','caucasian'][int(np.argmax(c['race']))]
    for n,w in c.get('ex',{}).items(): v+=w*tgt(f'expression/units/{eth}/{n}')
    b=v[:NB];s=c['h']/(b[:,1].max()-b[:,1].min());return v*s,s
# ---------------- skeleton: every MakeHuman bone, then grouped to the game's 17 ----------------
BL=list(sk['bones']);IDX={b:i for i,b in enumerate(BL)};PAR={b:sk['bones'][b]['parent'] for b in BL}
KIDS={b:[] for b in BL}
for b in BL:
    q=b
    while q: KIDS[q].append(b);q=PAR[q]
from scipy.sparse import csr_matrix,diags
_r=[];_c=[];_d=[]
for b,l in W.items():
    for i,w in l: _r.append(int(i));_c.append(IDX[b]);_d.append(w)
WS=csr_matrix((_d,(_r,_c)),shape=(len(V),len(BL)));WS=diags(1/np.maximum(np.asarray(WS.sum(1)).ravel(),1e-9))@WS
GN=['hips','spine','chest','neck','head','uaR','faR','haR','uaL','faL','haL','thR','shR','ftR','thL','shL','ftL'];GI={n:i for i,n in enumerate(GN)}
def grp(b):
    s=b[-1] if b[-2:] in('.L','.R') else '';n=b.split('.')[0]
    if n in('root','spine05') or n.startswith('pelvis'): return 'hips'
    if n in('spine04','spine03'): return 'spine'
    if n in('spine02','spine01') or n.startswith(('breast','clavicle','shoulder')): return 'chest'
    if n.startswith('neck'): return 'neck'
    if n.startswith('upperarm'): return 'ua'+s
    if n.startswith('lowerarm'): return 'fa'+s
    if n.startswith(('wrist','metacarpal','finger')): return 'ha'+s
    if n.startswith('upperleg'): return 'th'+s
    if n.startswith('lowerleg'): return 'sh'+s
    if n.startswith(('foot','toe')): return 'ft'+s
    return 'head'
GM=np.zeros((len(BL),17));
for b in BL: GM[IDX[b],GI[grp(b)]]=1
def rot(ax,a):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def between(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);x=np.cross(a,b);n=np.linalg.norm(x);return np.eye(3) if n<1e-7 else rot(x,np.arctan2(n,a@b))
AD=np.array([.643,-.766,0]);AD/=np.linalg.norm(AD)
class Rig:
    def __init__(s,v):
        s.v=v;s.hd={b:H(v,b) for b in BL};s.tl={b:T(v,b) for b in BL};s.M=np.repeat(np.eye(4)[None],len(BL),0)
    def at(s,b,p): return (s.M[IDX[b]]@np.r_[p,1])[:3]
    def h(s,b): return s.at(b,s.hd[b])
    def t(s,b): return s.at(b,s.tl[b])
    def rot(s,b,R):
        p=s.h(b);X=np.eye(4);X[:3,:3]=R;X[:3,3]=p-R@p
        for d in KIDS[b]: s.M[IDX[d]]=X@s.M[IDX[d]]
    def skin(s,p,w): # p rest positions, w sparse/dense weights over all bones
        q=np.einsum('bij,vj->vbi',s.M[:,:3],np.c_[p,np.ones(len(p))]) if len(p)<1 else None
        out=np.zeros((len(p),3));P=np.c_[p,np.ones(len(p))]
        w=csr_matrix(w).tocsc()
        for b in range(len(BL)):
            a,e=w.indptr[b],w.indptr[b+1]
            if a==e: continue
            i=w.indices[a:e];out[i]+=w.data[a:e,None]*(P[i]@s.M[b,:3].T)
        return out
def repose(v,c):
    r=Rig(v)
    for S,sg in(('L',1),('R',-1)):
        d=AD*[sg,1,1];n=lambda b:b+'.'+S
        r.rot(n('upperarm01'),between(r.h(n('lowerarm01'))-r.h(n('upperarm01')),d));r.rot(n('lowerarm01'),between(r.h(n('wrist'))-r.h(n('lowerarm01')),d));r.rot(n('wrist'),between(r.h(n('finger3-1'))-r.h(n('wrist')),d))
        k1,k4,w=r.h(n('finger2-1')),r.h(n('finger5-1')),r.h(n('wrist'));pn=np.cross(k1-w,k4-w);pn/=np.linalg.norm(pn)
        if pn[0]*sg>0: pn=-pn # palm faces the body
        cr=c.get('curl',((8,8,8),(30,42,28)));
        for f in range(1,6):
            an=cr[0] if f==1 else cr[1];an=[an[0]+(f-2)*c.get('fan',3)*(f>1),an[1],an[2]]
            for j in range(3):
                b=n(f'finger{f}-{j+1}');dr=r.t(b)-r.h(b);r.rot(b,rot(np.cross(dr,pn),np.radians(an[j])))
        th=np.array([sg*.03,-1,.0]);f0=r.M[IDX[n('foot')]][:3,:3].copy()
        r.rot(n('upperleg01'),between(r.h(n('lowerleg01'))-r.h(n('upperleg01')),th));r.rot(n('lowerleg01'),between(r.h(n('foot'))-r.h(n('lowerleg01')),np.array([sg*.012,-1,-.01])))
        R=r.M[IDX[n('foot')]][:3,:3];r.rot(n('foot'),rot(np.array([0,1,0]),-sg*.12)@R.T)
    return r
# ---------------- mesh parts ----------------
def tris(F): # polygon list -> triangles of (vertex,uv) pairs
    o=[]
    for a,b in F:
        for i in range(1,len(a)-1): o.append(((a[0],b[0]),(a[i],b[i]),(a[i+1],b[i+1])))
    return np.array(o)
class Part:
    def __init__(s,name,v,F,uv,w,img=None,nimg=None,zone=0,dens=1.,**k):
        s.name,s.v,s.F,s.uv,s.w,s.img,s.nimg,s.zone,s.dens=name,np.asarray(v,float),F,np.asarray(uv,float),w,img,nimg,zone,dens;s.near=k.get('near',1.);s.far=k.get('far',.25);s.k=k
def clean(p): # drop unused vertices
    u=np.unique(p.F[...,0]);m=-np.ones(len(p.v),int);m[u]=np.arange(len(u));p.v=p.v[u];p.w=p.w[u];p.F=p.F.copy();p.F[...,0]=m[p.F[...,0]];return p
tex=lambda n:cv2.imread(AS+'textures/'+n,cv2.IMREAD_UNCHANGED)
def rgb(n):
    t=tex(n)
    if t.shape[2]==4: return np.dstack([t[...,2::-1],t[...,3]]).astype(np.float32)/255
    return np.dstack([t[...,::-1],np.full(t.shape[:2],255,np.uint8)]).astype(np.float32)/255
def proxy(n,v,rig,w0,**k):
    P=pack(n);p=fit(P,v);wt=csr_matrix((np.repeat(1,0),([],[])),shape=(len(p),len(v)))
    wm=csr_matrix((P.w.ravel(),(np.repeat(np.arange(len(p)),3),P.refs.ravel())),shape=(len(p),len(v)))
    W_=wm.maximum(0)@w0;s=np.maximum(np.asarray(W_.sum(1)).ravel(),1e-9);W_=diags(1/s)@W_
    q=rig.skin(p,W_);m=P.meta.get('material',{});return P,Part(n,q,tris(P.F),P.uv,np.asarray((W_@GM)),rgb(k.pop('img',None) or m['diffuse']),rgb(m['normal'])[...,:3] if 'normal' in m and k.pop('nm',1) else None,**k)
def normals(v,F):
    n=np.zeros_like(v);a,b,c=(v[F[:,i,0]] for i in range(3));x=np.cross(b-a,c-a)
    for i in range(3): np.add.at(n,F[:,i,0],x)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def grid(P,rows,cols,wrap): # param surface -> verts,faces,uv
    v=P.reshape(-1,3);F=[];uv=[(j/cols,i/(rows-1)) for i in range(rows) for j in range(cols+1)]
    n=cols if wrap else cols+1
    for i in range(rows-1):
        for j in range(cols):
            a,b,c,d=i*n+j,i*n+(j+1)%n if wrap else i*n+j+1,(i+1)*n+((j+1)%n if wrap else j+1),(i+1)*n+j
            u=lambda y,x:y*(cols+1)+x
            F+=[[(a,u(i,j)),(b,u(i,j+1)),(c,u(i+1,j+1))],[(a,u(i,j)),(c,u(i+1,j+1)),(d,u(i+1,j))]]
    return v,np.array(F),np.array(uv)
def one(n,b):
    w=np.zeros((n,17));w[:,GI[b]]=1;return w
def shell(name,c,s,e=(.35,.35),rows=26,cols=44,bone='chest',R=None,f=None,**k):
    ph=np.linspace(-np.pi/2,np.pi/2,rows);th=np.linspace(0,2*np.pi,cols,endpoint=False);cs=lambda a,e:np.sign(np.cos(a))*np.abs(np.cos(a))**e;sn=lambda a,e:np.sign(np.sin(a))*np.abs(np.sin(a))**e
    p=np.stack(np.broadcast_arrays(cs(ph,e[0])[:,None]*cs(th,e[1]),sn(ph,e[0])[:,None],-cs(ph,e[0])[:,None]*sn(th,e[1])),-1).astype(float)
    if f is not None: p=f(p)
    p=p*np.array(s)
    if R is not None: p=p@np.array(R).T
    v,F,uv=grid(p+np.array(c),rows,cols,True);return Part(name,v,F,uv,one(len(v),bone),**k)
def orient(p): # outward-facing triangles for closed shells
    c=p.v.mean(0);a,b,d=(p.v[p.F[:,i,0]] for i in range(3));n=np.cross(b-a,d-a)
    if ((a-c)*n).sum()<0: p.F=p.F[:,::-1]
    return p
def lathe(name,prof,c,sx=1,sz=1,cols=40,bone='head',R=None,f=None,**k): # prof: [(radius,y)...]
    pr=np.array(prof,float);th=np.linspace(0,2*np.pi,cols,endpoint=False)
    p=np.stack(np.broadcast_arrays(pr[:,0:1]*np.cos(th)*sx,pr[:,1:2],pr[:,0:1]*np.sin(th)*sz),-1).astype(float)
    if f is not None: p=f(p,th)
    if R is not None: p=p@np.array(R).T
    v,F,uv=grid(p+np.array(c),len(pr),cols,True);return Part(name,v,F,uv,one(len(v),bone),**k)
def ribbon(name,path,nrm,wid,th,bone='chest',side=None,**k): # flat strap swept along a path
    path=np.array(path,float);nrm=np.array(nrm,float);t=np.gradient(path,axis=0);t/=np.linalg.norm(t,axis=1,keepdims=True);b=np.cross(t,nrm);b/=np.linalg.norm(b,axis=1,keepdims=True);n=np.cross(b,t)
    pr=[(-1,0),(-.92,1),(-.5,1.15),(0,1.2),(.5,1.15),(.92,1),(1,0),(0,-.15)];w=np.broadcast_to(wid,len(path))
    P=np.stack([path+b*(x*w/2)[:,None]+n*y*th for x,y in pr],1);v,F,uv=grid(P,len(path),len(pr),True);p=Part(name,v,F,uv,one(len(v),bone) if isinstance(bone,str) else bone,**k)
    a,bb,d=(p.v[p.F[:,i,0]] for i in range(3));nn=np.cross(bb-a,d-a);cc=np.repeat(path,len(pr),0)[p.F[:,0,0]]
    if ((a-cc)*nn).sum()<0: p.F=p.F[:,::-1]
    return p
