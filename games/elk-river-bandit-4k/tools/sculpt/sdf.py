# Sculpting kit: smooth-blended shapes -> skinned, coloured, combed mesh. Produced by Jack Orville Rose Jr.
import numpy as np, struct, json, gzip, os
from skimage.measure import marching_cubes
import meshoptimizer as mo
import scipy.sparse as sp, ctypes
import meshoptimizer.simplifier as _ms
_z=ctypes.c_size_t;_u=ctypes.POINTER(ctypes.c_uint);_f=ctypes.POINTER(ctypes.c_float)
_ms.lib.meshopt_simplifyWithAttributes.argtypes=[_u,_u,_z,_f,_z,_z,_f,_z,_f,_z,ctypes.POINTER(ctypes.c_ubyte),_z,ctypes.c_float,ctypes.c_uint,_f];_ms.lib.meshopt_simplifyWithAttributes.restype=_z
F=np.float32
V=lambda *a:np.array(a,F)
def norm(v): v=np.asarray(v,float); return v/max(1e-9,np.linalg.norm(v))
def smooth(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def frame(fwd,up=(0,1,0)):
    f=norm(fwd); s=norm(np.cross(f,up)); u=np.cross(s,f); return np.stack([f,u,s])   # rows: forward, up, side(right)
class Prim:
    def __init__(s,fn,lo,hi,k,bones,tag='',op='+',gear=False): s.fn=fn;s.lo=np.array(lo,float);s.hi=np.array(hi,float);s.k=k;s.bones=bones;s.tag=tag;s.op=op;s.gear=gear
def _t(P,a,b): ba=b-a; return np.clip(((P-a)@ba)/max(1e-9,ba@ba),0,1)
def cone(a,b,ra,rb,k=.08,bones=None,sq=1.,sqax=None,tag='',op='+'):
    """round cone a->b; sq squashes along sqax (default: sideways z)"""
    a=np.array(a,F);b=np.array(b,F); ax=np.array(sqax if sqax is not None else (0,0,1),F); ax=ax/np.linalg.norm(ax)
    def fn(P):
        Q=P
        A,B=a,b
        if sq!=1.:
            c=a; d=(P-c)@ax; Q=P+np.outer(d*(1/sq-1),ax).astype(F); db=(b-c)@ax; B=b+(db*(1/sq-1))*ax
        ba=B-A; l2=float(ba@ba); rr=ra-rb; a2=l2-rr*rr; il2=1/max(l2,1e-9); pa=Q-A; y=pa@ba; z=y-l2; w=pa*l2-np.outer(y,ba); x2=(w*w).sum(1); y2=y*y*l2; z2=z*z*l2; kk=np.sign(rr)*rr*rr*x2
        d=(np.sqrt(np.maximum(x2*a2*il2,0))+y*rr)*il2-ra
        m1=np.sign(z)*a2*z2>kk; m2=(~m1)&(np.sign(y)*a2*y2<kk)
        d=np.where(m1,np.sqrt(x2+z2)*il2-rb,np.where(m2,np.sqrt(x2+y2)*il2-ra,d))
        return d*min(1.,sq) if sq<1 else d
    R=max(ra,rb)*max(1,sq); pr=Prim(fn,np.minimum(a,b)-R,np.maximum(a,b)+R,k,bones,tag,op); pr.a=a;pr.b=b; return pr
def ell(c,r,k=.08,bones=None,rot=None,tag='',op='+'):
    c=np.array(c,F);r=np.array(r,F);M=np.eye(3,dtype=F) if rot is None else np.array(rot,F)
    def fn(P):
        q=(P-c)@M.T; k0=np.sqrt(((q/r)**2).sum(1)); k1=np.sqrt(((q/(r*r))**2).sum(1)); return k0*(k0-1)/np.maximum(k1,1e-6)
    R=float(r.max()); pr=Prim(fn,c-R,c+R,k,bones,tag,op); pr.a=c;pr.b=c; return pr
def ear(base,up,face,L,W,th,tipr=.3,bend=.35,curl=0.,k=.03,bones=None,tag='ear',op='+',rnd=.012):
    """thin concave plate: base point, direction it grows, direction it faces"""
    b=np.array(base,F);u=np.array(norm(up),F);n=np.array(norm(np.array(face,float)-np.dot(face,u)*u),F);v=np.cross(u,n).astype(F);rt=W*tipr;H=max(1e-3,L-rt)
    def fn(P):
        q=P-b;a=q@u;c=q@v;e=q@n; e=e-bend*c*c/W-curl*np.maximum(a,0)**2/L
        h=np.clip(a/H,0,1); wid=W*(1-h)**.75*(1+.55*np.sin(np.pi*np.minimum(h*1.15,1))*.5)+rt*h**.8; d2=np.hypot(a-h*H,c)-wid
        w0=d2;w1=np.abs(e)-th*(1-.55*h); return np.minimum(np.maximum(w0,w1),0)+np.hypot(np.maximum(w0,0),np.maximum(w1,0))-rnd
    R=L+W; pr=Prim(fn,b-R,b+R,k,bones,tag,op); pr.a=b;pr.b=b+u*L; return pr
def box(c,h,r=.02,k=.02,bones=None,rot=None,tag='',op='+'):
    c=np.array(c,F);h=np.array(h,F)-r;M=np.eye(3,dtype=F) if rot is None else np.array(rot,F)
    def fn(P): q=np.abs((P-c)@M.T)-h; return np.sqrt((np.maximum(q,0)**2).sum(1))+np.minimum(q.max(1),0)-r
    R=float(np.linalg.norm(h)+r); pr=Prim(fn,c-R,c+R,k,bones,tag,op); pr.a=c;pr.b=c; return pr
def torus(c,ax,R,r,k=.03,bones=None,tag='',op='+'):
    c=np.array(c,F);ax=np.array(norm(ax),F)
    def fn(P): q=P-c; y=q@ax; x=np.sqrt(np.maximum((q*q).sum(1)-y*y,0)); return np.hypot(x-R,y)-r
    pr=Prim(fn,c-R-r,c+R+r,k,bones,tag,op); pr.a=c;pr.b=c; return pr
def custom(fn,lo,hi,k,bones,tag='',op='+'): pr=Prim(fn,lo,hi,k,bones,tag,op); pr.a=np.array(lo,F);pr.b=np.array(hi,F); return pr
def smin(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k; return np.minimum(a,b)-h*h*h*k*(1/6.)
def smax(a,b,k): return -smin(-a,-b,k)
def field(prims,P):
    d=np.full(len(P),9.,F)
    for p in prims:
        q=p.fn(P).astype(F); d=smin(d,q,p.k*2) if p.op=='+' else smax(d,-q,p.k*2)
    return d
def mesh(prims,vox,pad=.06,sym=True,extra=None,iso=0.):
    lo=np.min([p.lo for p in prims if p.op=='+'],0)-pad; hi=np.max([p.hi for p in prims if p.op=='+'],0)+pad
    if sym: lo[2]=-vox*2.5; 
    n=np.ceil((hi-lo)/vox).astype(int)+1; D=np.full(n,9.,F); ax=[lo[i]+np.arange(n[i])*vox for i in range(3)]
    for p in prims:
        m=p.k*2+vox*3; a=np.maximum(np.floor((p.lo-m-lo)/vox).astype(int),0); b=np.minimum(np.ceil((p.hi+m-lo)/vox).astype(int)+1,n)
        if (b<=a).any(): continue
        g=np.stack(np.meshgrid(ax[0][a[0]:b[0]],ax[1][a[1]:b[1]],ax[2][a[2]:b[2]],indexing='ij'),-1).reshape(-1,3).astype(F); q=p.fn(g).reshape(b-a).astype(F); s=np.s_[a[0]:b[0],a[1]:b[1],a[2]:b[2]]
        D[s]=smin(D[s],q,p.k*2) if p.op=='+' else smax(D[s],-q,p.k*2)
    if extra is not None:
        g=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3).astype(F); D=extra(g,D.reshape(-1)).reshape(n).astype(F)
    if sym:   # mirror the +z half
        k0=int(round(-lo[2]/vox)); Z=D[:,:,k0:] if abs(lo[2]+k0*vox)<1e-6 else None
        if Z is None:  # planes sit half a step either side of the middle
            j=int(np.floor(-lo[2]/vox))+1; Z=D[:,:,j:]; z0=lo[2]+j*vox; D=np.concatenate([Z[:,:,::-1],Z],2); lo[2]=-(z0+(Z.shape[2]-1)*vox)
        else: D=np.concatenate([Z[:,:,:0:-1],Z],2); lo[2]=-(Z.shape[2]-1)*vox
    v,f,_,_=marching_cubes(D,iso,spacing=(vox,)*3); v=(v+lo).astype(F);f=f.astype(np.uint32)
    a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]
    if float((a*np.cross(b-a,c-a)).sum())<0: f=f[:,::-1].copy()   # faces look outward
    return v,f
def grad(prims,P,e=.004,extra=None):
    f=lambda Q:(field(prims,Q) if extra is None else extra(Q,field(prims,Q)))
    G=np.stack([f(P+V(*(e*(i==j) for j in range(3))))-f(P-V(*(e*(i==j) for j in range(3)))) for i in range(3)],1); return G/np.maximum(np.linalg.norm(G,axis=1,keepdims=True),1e-9)
def vnormals(v,f):
    a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]];n=np.cross(b-a,c-a);N=np.zeros_like(v)
    for i in range(3): np.add.at(N,f[:,i],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def weights(prims,P,nb,sharp=.05,signed=False):
    """nearest shapes decide which bones carry a point"""
    S=[];B=[]
    for p in prims:
        if p.op!='+' or p.bones is None: continue
        S.append(p.fn(P)); bn=p.bones
        if isinstance(bn,int): w=np.zeros((len(P),nb),F); w[:,bn]=1
        else:
            t=_t(P,p.a,p.b); w=np.zeros((len(P),nb),F)
            if len(bn)==2: w[:,bn[0]]+=1-t; w[:,bn[1]]+=t
            else:
                n=len(bn)-1; x=t*n; i=np.minimum(x.astype(int),n-1); fr=x-i; ar=np.array(bn); np.add.at(w,(np.arange(len(P)),ar[i]),1-fr); np.add.at(w,(np.arange(len(P)),ar[i+1]),fr)
        B.append(w)
    S=np.stack(S,1); S=S-S.min(1,keepdims=True); E=np.exp(-(S/sharp)**1.2); W=sum(E[:,i:i+1]*B[i] for i in range(len(B))); return W/W.sum(1,keepdims=True)
def adj(f,n):
    i=np.concatenate([f[:,0],f[:,1],f[:,2],f[:,1],f[:,2],f[:,0]]);j=np.concatenate([f[:,1],f[:,2],f[:,0],f[:,0],f[:,1],f[:,2]]);A=sp.coo_matrix((np.ones(len(i),F),(i,j)),shape=(n,n)).tocsr();A.data[:]=1;d=np.array(A.sum(1)).ravel();return sp.diags(1/np.maximum(d,1))@A
def lap(x,A,it,l=.5):
    for _ in range(it): x=x+l*(A@x-x)
    return x
def simplify(v,f,target,attr=None,aw=None,err=.02):
    idx=np.zeros(f.size,np.uint32); fl=f.ravel().astype(np.uint32)
    if attr is None: n=mo.simplify(idx,fl,v.astype(F),target_index_count=target*3,target_error=err)
    else: n=mo.simplify_with_attributes(idx,fl,v.astype(F),np.ascontiguousarray(attr.astype(F)),np.array(aw,F),target_index_count=target*3,target_error=err)
    n=n[0] if isinstance(n,tuple) else n; f2=idx[:int(n)].reshape(-1,3); u=np.unique(f2); m=np.zeros(len(v),np.int64); m[u]=np.arange(len(u)); return u,m[f2].astype(np.uint32)
def order(f,nv):
    o=np.zeros(f.size,np.uint32); mo.optimize_vertex_cache(o,f.ravel().astype(np.uint32),index_count=f.size,vertex_count=nv); return o.reshape(-1,3)
# ---- noise in space, for coats
_r=np.random.default_rng(5); _T=_r.random((64,64,64)).astype(F)
def noise(P,fq,off=0.):
    q=P*fq+off+100.; i=np.floor(q).astype(int); t=(q-i).astype(F); t=t*t*(3-2*t); i&=63; j=(i+1)&63; g=lambda a,b,c:_T[a,b,c]
    x0=g(i[:,0],i[:,1],i[:,2])*(1-t[:,0])+g(j[:,0],i[:,1],i[:,2])*t[:,0]; x1=g(i[:,0],j[:,1],i[:,2])*(1-t[:,0])+g(j[:,0],j[:,1],i[:,2])*t[:,0]; x2=g(i[:,0],i[:,1],j[:,2])*(1-t[:,0])+g(j[:,0],i[:,1],j[:,2])*t[:,0]; x3=g(i[:,0],j[:,1],j[:,2])*(1-t[:,0])+g(j[:,0],j[:,1],j[:,2])*t[:,0]
    y0=x0*(1-t[:,1])+x1*t[:,1]; y1=x2*(1-t[:,1])+x3*t[:,1]; return (y0*(1-t[:,2])+y1*t[:,2])*2-1
def fbm(P,fq,o=3,off=0.): return sum(noise(P,fq*2**i,off+i*7.3)*.5**i for i in range(o))/sum(.5**i for i in range(o))
def hexc(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],F)
def pack(path,parts,meta):
    """one file: json head + interleaved vertices. 28 bytes: pos 3xi16, fur u8, gloss u8, normal 3xi8 kind u8, colour 3xu8 pad, comb 3xi8 pad, bones 4xu8, weights 4xu8"""
    blob=b'';head=dict(meta);head['parts']=[]
    for p in parts:
        v=p['v'];lo=v.min(0);hi=v.max(0);sc=float((hi-lo).max())/65000 or 1;n=len(v);q=np.round((v-(lo+hi)/2)/sc).astype('<i2');A=np.zeros(n,dtype=[('p','<i2',3),('fu','u1'),('gl','u1'),('n','i1',3),('kd','u1'),('c','u1',3),('x1','u1'),('cb','i1',3),('x2','u1'),('bi','u1',4),('bw','u1',4)])
        A['p']=q;A['fu']=np.clip(p['fur']/p['furmax']*255,0,255) if p['furmax']>0 else 0;A['gl']=np.clip(p['rough']*255,0,255);A['n']=np.round(np.clip(p['n'],-1,1)*127);A['kd']=np.clip(p['kind'],0,255);A['c']=np.clip(np.round(p['c']*255),0,255);A['cb']=np.round(np.clip(p['comb'],-1,1)*127)
        W=p['w'];ix=np.argsort(-W,1)[:,:4];ww=np.take_along_axis(W,ix,1);ww/=ww.sum(1,keepdims=True);wb=np.round(ww*255).astype(int);wb[:,0]+=255-wb.sum(1);A['bi']=ix;A['bw']=wb
        big=n>65535;f=p['f'].astype('<u4' if big else '<u2').ravel();vb=A.tobytes();fb=f.tobytes();fb+=b'\0'*(-len(fb)%4)
        head['parts'].append(dict(name=p['name'],nv=n,ni=int(f.size),off=len(blob),ioff=len(blob)+len(vb),i32=big,c=[float(x) for x in (lo+hi)/2],s=sc,fur=float(p['furmax']),**p.get('opt',{})));blob+=vb+fb
    h=json.dumps(head,separators=(',',':')).encode();h+=b' '*(-(len(h)+4)%4);raw=struct.pack('<I',len(h))+h+blob;open(path,'wb').write(gzip.compress(raw,9,mtime=0));return len(raw)
