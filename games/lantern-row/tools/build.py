import numpy as np,json,base64,sys,cv2
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
import trimesh,fast_simplification
from skimage import measure
from mh import *
rng=np.random.default_rng(4)
nrm=lambda a:a/(np.linalg.norm(a,axis=-1,keepdims=True)+1e-12)
def noise3(p,seed=0):
    p=np.asarray(p,np.float32)+seed*17.31;i=np.floor(p).astype(np.int64);f=p-i;f=f*f*(3-2*f)
    def h(o):
        q=i+np.array(o);n=(q[...,0]*374761393+q[...,1]*668265263+q[...,2]*2147483647+seed*144269)&0xffffffff
        n=((n^(n>>13))*1274126177)&0xffffffff;return ((n^(n>>16))&0xffff).astype(np.float32)/65535
    x,y,z=f[...,0],f[...,1],f[...,2]
    L=lambda a,b,t:a+(b-a)*t
    return L(L(L(h((0,0,0)),h((1,0,0)),x),L(h((0,1,0)),h((1,1,0)),x),y),L(L(h((0,0,1)),h((1,0,1)),x),L(h((0,1,1)),h((1,1,1)),x),y),z)
def fbm(p,o=4,s=0):
    a=.5;r=0;
    for k in range(o):r=r+a*noise3(np.asarray(p)*2**k,s+k);a*=.5
    return r/(1-.5**o)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def smin(a,b,k):h=np.clip(k-np.abs(a-b),0,None)/k;return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k):return -smin(-a,-b,k)
def rotm(ax,t):ax=nrm(np.asarray(ax,float));K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
MAP={'pelvis':'hips','Root':'hips','spine_01':'spine','spine_02':'chest','spine_03':'chest','clavicle':'chest','neck_01':'neck','head':'head','upperarm':'arm','lowerarm':'fore','hand':'hand','thigh':'leg','calf':'shin','foot':'foot','ball':'foot'}
BN=['hips','spine','chest','neck','head','armL','foreL','handL','armR','foreR','handR','legL','shinL','footL','legR','shinR','footR'];BI={b:i for i,b in enumerate(BN)}
def bmap(n):
    s={'_l':'L','_r':'R'}.get(n[-2:],'');b=n[:-2] if s else n
    if any(b.startswith(q) for q in('index','middle','ring','pinky','thumb')):return 'hand'+s
    m=MAP[b];return m+s if m in('arm','fore','hand','leg','shin','foot') else m
class Man:
    def __init__(s,name,sole=.028):
        s.name=name;c=CH[name];V=shape(c)*.1;ids=np.array(sorted({v for f in F['body'] for v,_ in f}));V[:,1]-=V[ids,1].min()-sole
        n=len(V);WG=np.zeros((n,len(W)));names=list(W)
        for j,b in enumerate(names):
            for v,w in W[b]:WG[v,j]=w
        WG/=WG.sum(1,keepdims=True)+1e-9
        s.V=V;s.fist(names,WG);V=s.V
        w=np.zeros((n,17))
        for j,b in enumerate(names):w[:,BI[bmap(b)]]+=WG[:,j]
        s.w=w;J=lambda q:joint(V,q);s.J=J
        s.j={'spine':J('spine-3') if 1 else 0,'chest':J('spine-2'),'neck':J('neck'),'head':J('head')}
        ul=J('l-upper-leg');hy=ul[1]+.02;s.j['hips']=np.array([0,hy,ul[2]])
        for a,b in(('L','l'),('R','r')):
            s.j['arm'+a]=J(b+'-shoulder');s.j['fore'+a]=J(b+'-elbow');s.j['hand'+a]=J(b+'-hand');s.j['leg'+a]=J(b+'-upper-leg');s.j['shin'+a]=J(b+'-knee');s.j['foot'+a]=J(b+'-ankle')
        s.ids=ids;s.quads=np.array([[v for v,_ in f] if len(f)==4 else [f[0][0],f[1][0],f[2][0],f[2][0]] for f in F['body']]);s.quv=np.array([[t for _,t in f] if len(f)==4 else [f[0][1],f[1][1],f[2][1],f[2][1]] for f in F['body']])
        s.tri=np.concatenate([s.quads[:,[0,1,2]],s.quads[:,[0,2,3]]]);s.tri=s.tri[(s.tri[:,0]!=s.tri[:,1])&(s.tri[:,1]!=s.tri[:,2])&(s.tri[:,0]!=s.tri[:,2])]
        s.tm=trimesh.Trimesh(V,s.tri,process=False);s.vn=s.tm.vertex_normals
        s.bodytree=cKDTree(V[ids]);P,fi=trimesh.sample.sample_surface(s.tm,700000,seed=1);s.sp=P;s.sn=s.tm.face_normals[fi];s.st=cKDTree(P)
        s.layers=[];s.anch={}
    def fist(s,names,WG):
        V=s.V
        for sd in'lr':
            wr=joint(V,f'{sd}-hand');kn=[joint(V,f'{sd}-finger-{i}-1') for i in range(2,6)];mid=nrm(kn[1]-wr);row=nrm(kn[3]-kn[0]);pn=nrm(np.cross(mid,row))
            # palm normal points to the side the fingers curl towards
            tip=joint(V,f'{sd}-finger-3-4');b=kn[1];
            thumb=joint(V,f'{sd}-finger-1-3');
            if np.dot(tip-b,pn)<0:pn=-pn
            axis=nrm(np.cross(mid,pn))
            D=np.zeros_like(V);T={}
            for fi,nm in((2,'index'),(3,'middle'),(4,'ring'),(5,'pinky')):
                js=[joint(V,f'{sd}-finger-{fi}-{k}') for k in range(1,5)];M=np.eye(4)
                for k,ang in enumerate((78,98,62)):
                    R_=rotm(axis,np.radians(ang));L=np.eye(4);L[:3,:3]=R_;L[:3,3]=js[k]-R_@js[k];M=M@L;T[f'{nm}_0{k+1}_{sd}']=M.copy()
            js=[joint(V,f'{sd}-finger-1-{k}') for k in range(1,5)];M=np.eye(4);td=nrm(js[3]-js[0])
            tx=nrm(np.cross(td,nrm(pn*1.0+row*.75+mid*.15)))
            for k,ang in enumerate((30,38,52)):
                R_=rotm(tx,np.radians(ang));L=np.eye(4);L[:3,:3]=R_;L[:3,3]=js[k]-R_@js[k];M=M@L;T[f'thumb_0{k+1}_{sd}']=M.copy()
            acc=np.zeros_like(V);tot=np.zeros(len(V))
            for b,M in T.items():
                w=WG[:,names.index(b)];q=V@M[:3,:3].T+M[:3,3];acc+=q*w[:,None];tot+=w
            V=V*(1-tot)[:,None]+acc
            s.__dict__.setdefault('hand',{})[sd]=dict(mid=mid,row=row,pn=pn,wr=wr,kn=np.array(kn))
        s.V=V
    # ---- volumes
    def grid(s,lo,hi,h):
        lo=np.array(lo,float);n=np.ceil((np.array(hi)-lo)/h).astype(int)+1;ax=[lo[i]+np.arange(n[i])*h for i in range(3)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32);return P,lo,h
    def body_sdf(s,P,band=.12):
        q=P.reshape(-1,3)
        if not hasattr(s,'ct'):s.ci=np.random.default_rng(2).choice(len(s.sp),30000,replace=False);s.ct=cKDTree(s.sp[s.ci])
        lo,hi=s.sp.min(0)-band,s.sp.max(0)+band;d=np.full(len(q),np.inf);i=np.zeros(len(q),int)
        dc,ic=s.ct.query(q,k=1,distance_upper_bound=band,eps=.15,workers=-1);ok=np.isfinite(dc);d[ok]=dc[ok];i[ok]=s.ci[ic[ok]]
        sg=np.ones(len(q));nr=np.where(dc<.030)[0];df,jf=s.st.query(q[nr],k=8,distance_upper_bound=.04,workers=-1);k=np.isfinite(df[:,0]);d[nr[k]]=df[k,0]
        jj=np.where(jf>=len(s.sp),0,jf);v=q[nr][:,None]-s.sp[jj];w_=np.where(np.isfinite(df),1/(df+.0008)**2,0);dt=(np.einsum('ijk,ijk->ij',v,s.sn[jj])/(np.where(np.isfinite(df),df,1)+1e-6)*w_).sum(1);sg[nr]=np.where(k&(dt<0)&(df[:,0]<.013),-1,1)
        out=np.where(np.isfinite(d),d,band)*sg;out=np.minimum(out,band)
        out=out.reshape(P.shape[:3]);neg=ndi.binary_opening(out<0,iterations=1)|((out<0)&(out>-.004));ins=ndi.binary_fill_holes(neg);out=np.where(ins,-np.abs(out),np.abs(out));return out
    def closed(s,B,h,r):# bridge hollows narrower than r
        D=ndi.distance_transform_edt(B<r)*h-ndi.distance_transform_edt(B>=r)*h;return ndi.gaussian_filter(np.minimum(B,r-D+h*.0),1.0)
    def wt(s,p,k=6):
        d,i=s.bodytree.query(p,k=k);w=1/(d+.004)**2;w/=w.sum(1,keepdims=True);return (s.w[s.ids[i]]*w[...,None]).sum(1)
    def emit(s,mat,P0,lo,h,d,target,wfun=None,wear=None):
        d=np.pad(d,1,constant_values=.05);v,f,_,_=measure.marching_cubes(d.astype(np.float32),0,spacing=(h,)*3);v=v+lo-h;f=f[:,::-1]
        m=trimesh.Trimesh(v,f,process=True);cs=m.split(only_watertight=False);
        if len(cs)>1:
            big=max(len(c.faces) for c in cs);m=trimesh.util.concatenate([c for c in cs if len(c.faces)>big*.04])
        v,f=np.asarray(m.vertices),np.asarray(m.faces)
        if len(f)>target:v,f=fast_simplification.simplify(v.astype(np.float32),f.astype(np.int32),target_count=target,agg=4)
        g=[ndi.gaussian_filter(d,.7,order=o) for o in((1,0,0),(0,1,0),(0,0,1))];c=((v-lo+h)/h).T;n=nrm(np.stack([ndi.map_coordinates(x,c,order=1,mode='nearest') for x in g],-1))
        fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);
        if (np.einsum('ij,ij->i',fn,n[f[:,0]]).mean())<0:f=f[:,::-1]
        w=s.wt(v);
        if wfun is not None:w=wfun(v,w)
        s.layers.append(dict(mat=mat,v=v,n=n,f=f,w=w));print(f'  {mat}: {len(v)} v {len(f)} f')
    def skinlayer(s,keep,mat='skin',uvs=True):
        q=s.quads[keep];t=s.quv[keep];key={};v=[];uv=[];src=[];F_=[]
        for a,b in zip(q,t):
            r=[]
            for x,y in zip(a,b):
                k=(x,y)
                if k not in key:key[k]=len(v);v.append(s.V[x]);uv.append(VT[y]);src.append(x)
                r.append(key[k])
            F_.append([r[0],r[1],r[2]]);
            if r[3]!=r[2]:F_.append([r[0],r[2],r[3]])
        src=np.array(src);s.layers.append(dict(mat=mat,v=np.array(v),n=s.vn[src],f=np.array(F_),w=s.w[src],uv=np.array(uv)));print(f'  {mat}: {len(v)} v {len(F_)} f')
def prim(P,t,**k):
    q=P-np.array(k.get('c',(0,0,0)),np.float32)
    if 'R' in k and k['R'] is not None:q=q@np.asarray(k['R'],np.float32)
    if t=='ell':r=np.array(k['r']);a=np.linalg.norm(q/r,axis=-1);b=np.linalg.norm(q/r**2,axis=-1)+1e-9;return a*(a-1)/b
    if t=='box':b=np.array(k['s']);rr=k.get('q',.005);w=np.abs(q)-b+rr;return np.linalg.norm(np.maximum(w,0),axis=-1)+np.minimum(w.max(-1),0)-rr
    if t=='cap':a,b=np.array(k['a']),np.array(k['b']);ba=b-a;h=np.clip(((P-a)@ba)/(ba@ba),0,1);return np.linalg.norm(P-a-h[...,None]*ba,axis=-1)-(k['r1']+(k['r2']-k['r1'])*h)
    if t=='tor':x=np.hypot(q[...,0]/k.get('sx',1),q[...,2]/k.get('sz',1))-k['R0'];return np.hypot(x,q[...,1]/k.get('sy',1))-k['r']
def limb(P,a,b):# param along limb, radial angle
    ba=b-a;L=np.linalg.norm(ba);u=ba/L;t=(P-a)@u;return t,L
def folds(P,u,freq,seed,warp=1.6,sc=9):
    n=noise3(P*sc,seed)*warp*2;s_=np.sin((P@np.asarray(u,np.float32))*freq*2*np.pi+n*np.pi);return (1-np.abs(s_))**1.6-.35
