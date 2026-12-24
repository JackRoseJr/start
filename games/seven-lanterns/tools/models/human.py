import json,numpy as np,struct,io,os
from PIL import Image
MH='src/mh/makehuman/data/';PX='src/npm/mhd/package/public/data/'
# ---------- base mesh
def load_obj():
    V=[];VT=[];F=[];grp='';
    for l in open(MH+'3dobjs/base.obj'):
        t=l.split()
        if not t: continue
        if t[0]=='v': V.append([float(x) for x in t[1:4]])
        elif t[0]=='vt': VT.append([float(x) for x in t[1:3]])
        elif t[0]=='g': grp=t[1]
        elif t[0]=='f': F.append((grp,[tuple(int(k)-1 for k in x.split('/')[:2]) for x in t[1:]]))
    return np.array(V),np.array(VT),F
BV,BT,BF=load_obj()
def target(name,w,V):
    for l in open(MH+'targets/'+name+'.target'):
        if l[0]=='#': continue
        t=l.split()
        if len(t)==4: V[int(t[0])]+=w*np.array([float(x) for x in t[1:]])
SK=json.load(open(MH+'rigs/default.mhskel'));WT=json.load(open(MH+'rigs/default_weights.mhw'))['weights']
# game skeleton: name, parent, source bone head, tail point
BONES=[('hips',None,'root',None),('spine','hips','spine04',None),('spine2','spine','spine02',None),('chest','spine2','spine01',None),('neck','chest','neck01',None),('head','neck','head',None)]
for s in 'LR': BONES+=[('clav'+s,'chest','clavicle.'+s,None),('arm'+s,'clav'+s,'upperarm01.'+s,None),('fore'+s,'arm'+s,'lowerarm01.'+s,None),('hand'+s,'fore'+s,'wrist.'+s,None),('thigh'+s,'hips','upperleg01.'+s,None),('shin'+s,'thigh'+s,'lowerleg01.'+s,None),('foot'+s,'shin'+s,'foot.'+s,None),('toe'+s,'foot'+s,'toe1-1.'+s,None)]
BI={b[0]:i for i,b in enumerate(BONES)}
def mapbone(b):
    # nearest game bone up the MakeHuman hierarchy
    src={x[2]:x[0] for x in BONES};src.update({'spine05':'hips','spine03':'spine','shoulder01.L':'clavL','shoulder01.R':'clavR','pelvis.L':'hips','pelvis.R':'hips'})
    for s in 'LR':
        for k in range(1,6): src[f'toe{k}-1.{s}']='toe'+s
    while b:
        if b in src: return src[b]
        b=SK['bones'][b]['parent']
    return 'hips'
def joints(V): return {k:V[v].mean(0) for k,v in SK['joints'].items()}
def base_weights():
    W=np.zeros((len(BV),len(BONES)))
    for b,l in WT.items():
        j=BI[mapbone(b)]
        for v,w in l: W[int(v),j]+=w
    s=W.sum(1);W[s<1e-6,0]=1;return W/W.sum(1,keepdims=True)
BW=base_weights()
def curl_fingers(V,J,deg=22):
    # relaxed hands: bend each finger joint before the finger bones are merged into the hand
    from mocap import qvec,qrot
    V=V.copy()
    for s in 'LR':
        sg=1 if s=='L' else -1
        for f in range(1,6):
            for k in (1,2,3):
                b=f'finger{f}-{k}.{s}'
                if b not in SK['bones']: continue
                # collect weights of this joint and its children
                w=np.zeros(len(V));
                for kk in range(k,4):
                    for v,x in WT.get(f'finger{f}-{kk}.{s}',[]): w[int(v)]+=x
                h=J[SK['bones'][b]['head']];t=J[SK['bones'][b]['tail']];
                idx=J[SK['bones'][f'finger2-1.{s}']['head']];pk=J[SK['bones'][f'finger5-1.{s}']['head']]
                axis=(idx-pk)*sg; axis=axis if f>1 else np.cross(t-h,axis)*.0+axis
                a=np.radians((deg+f*2.5) if f>1 else deg*.55)*(1 if s=='L' else -1)*(-1 if s=='R' else 1)
                q=qvec(axis*sg,a);R=h+qrot(np.tile(q,(len(V),1)),V-h);V=V+(R-V)*w[:,None]
                for n in list(J):
                    pass
                # move child joints
                for kk in range(k,4):
                    bb=f'finger{f}-{kk}.{s}'
                    for e in('head','tail'):
                        if kk==k and e=='head': continue
                        nme=SK['bones'][bb][e];J[nme]=h+qrot(q,J[nme]-h)
    return V
# ---------- proxies (clothes, hair, eyes)
def proxy(path):
    d=json.load(open(PX+path));F=d['faces'];i=0;faces=[]
    while i<len(F):
        t=F[i];i+=1;q=t&1;n=4 if q else 3;v=F[i:i+n];i+=n
        if t&2: i+=1
        if t&4: i+=1
        uv=v
        if t&8: uv=F[i:i+n];i+=n
        if t&16:i+=1
        if t&32:i+=n
        if t&64:i+=1
        if t&128:i+=n
        faces.append([(a,b) for a,b in zip(v,uv)])
    return dict(ref=np.array(d['ref_vIdxs']),w=np.array(d['weights']),off=np.array(d['offsets']),uv=np.array(d['uvs'][0]).reshape(-1,2) if d['uvs'] else None,faces=faces,dele=np.array(d['metadata'].get('deleteVerts',[])))
def fit(p,V,V0=BV):
    r=p['ref'];w=p['w'];P=(V[r]*w[:,:,None]).sum(1)
    # offsets scale with local body size, estimated from the reference triangle
    def sz(X): return (np.linalg.norm(X[r[:,0]]-X[r[:,1]],axis=1)+np.linalg.norm(X[r[:,1]]-X[r[:,2]],axis=1)+np.linalg.norm(X[r[:,0]]-X[r[:,2]],axis=1))
    k=np.clip(sz(V)/np.maximum(sz(V0),1e-6),.7,1.5)[:,None];same=(r[:,0]==r[:,1]);k[same]=1
    P=P+p['off']*k;W=(BW[r]*np.clip(w,0,1)[:,:,None]).sum(1);W/=np.maximum(W.sum(1,keepdims=True),1e-9);return P,W
# ---------- mesh parts
def tri(faces): 
    o=[]
    for f in faces:
        for k in range(1,len(f)-1): o.append((f[0],f[k],f[k+1]))
    return o
def vnormals(P,T):
    n=np.zeros_like(P);a=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for k in range(3): np.add.at(n,T[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
class Part:
    def __init__(s,name,P,W,UV,faces,mat,flipv=False):
        # faces: lists of (vertex,uv) corners
        T=tri(faces);T0=np.array([[c[0] for c in t] for t in T]);N=vnormals(P,T0);m={};idx=[]
        for t in T:
            for c in t: idx.append(m.setdefault(c,len(m)))
        ks=list(m);vi=np.array([k[0] for k in ks]);ui=np.array([k[1] for k in ks])
        s.name=name;s.P=P[vi];s.N=N[vi];s.W=W[vi];s.UV=UV[ui].copy();s.UV[:,1]=1-s.UV[:,1];s.I=np.array(idx,np.uint32);s.mat=mat
def top4(W):
    j=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,j,1);w/=np.maximum(w.sum(1,keepdims=True),1e-9);return j.astype(np.uint8),w.astype(np.float32)
# ---------- GLB writer
class GLB:
    def __init__(s): s.b=bytearray();s.j=dict(asset=dict(version='2.0'),bufferViews=[],accessors=[],meshes=[],nodes=[],materials=[],textures=[],images=[],samplers=[dict(magFilter=9729,minFilter=9987,wrapS=10497,wrapT=10497)],scenes=[dict(nodes=[])],scene=0)
    def view(s,data,target=None):
        while len(s.b)%4: s.b+=b'\0'
        v=dict(buffer=0,byteOffset=len(s.b),byteLength=len(data));s.b+=data
        if target: v['target']=target
        s.j['bufferViews'].append(v);return len(s.j['bufferViews'])-1
    def acc(s,a,target=None,norm=False):
        a=np.ascontiguousarray(a);ct={'float32':5126,'uint32':5125,'uint16':5123,'uint8':5121,'int16':5122,'int8':5120}[str(a.dtype)];ty={1:'SCALAR',2:'VEC2',3:'VEC3',4:'VEC4',16:'MAT4'}[1 if a.ndim==1 else a.shape[1]]
        d=dict(bufferView=s.view(a.tobytes(),target),componentType=ct,count=len(a),type=ty)
        if norm: d['normalized']=True
        if ct==5126 or True: f=a.reshape(len(a),-1);d['min']=[float(x) for x in f.min(0)];d['max']=[float(x) for x in f.max(0)]
        s.j['accessors'].append(d);return len(s.j['accessors'])-1
    def tex(s,img,q=88,fmt='WEBP',**k):
        o=io.BytesIO();img.save(o,fmt,quality=q,method=6,**k) if fmt=='WEBP' else img.save(o,fmt,quality=q,subsampling=0)
        s.j['images'].append(dict(bufferView=s.view(o.getvalue()),mimeType='image/webp' if fmt=='WEBP' else 'image/jpeg'));i=len(s.j['images'])-1
        if fmt=='WEBP': s.j.setdefault('extensionsUsed',['EXT_texture_webp']);s.j['textures'].append(dict(sampler=0,extensions=dict(EXT_texture_webp=dict(source=i))))
        else: s.j['textures'].append(dict(sampler=0,source=i))
        return len(s.j['textures'])-1
    def write(s,path):
        s.j['buffers']=[dict(byteLength=len(s.b))]
        for k in ('textures','images','materials'): 
            if not s.j[k]: del s.j[k]
        J=json.dumps(s.j,separators=(',',':')).encode();J+=b' '*((4-len(J)%4)%4);B=bytes(s.b)+b'\0'*((4-len(s.b)%4)%4)
        open(path,'wb').write(struct.pack('<III',0x46546C67,2,12+8+len(J)+8+len(B))+struct.pack('<II',len(J),0x4E4F534A)+J+struct.pack('<II',len(B),0x004E4942)+B)
def add_skeleton(g,H):
    # H: bone name -> head position in metres
    n0=len(g.j['nodes']);
    for nm,pa,_,_ in BONES:
        t=H[nm]-(H[pa] if pa else 0);g.j['nodes'].append(dict(name=nm,translation=[float(x) for x in t]))
    for i,(nm,pa,_,_) in enumerate(BONES):
        if pa: g.j['nodes'][n0+BI[pa]].setdefault('children',[]).append(n0+i)
    ib=np.zeros((len(BONES),16),np.float32)
    for i,b in enumerate(BONES): m=np.eye(4);m[3,:3]=-H[b[0]];ib[i]=m.reshape(-1)
    g.j['skins']=[dict(joints=[n0+i for i in range(len(BONES))],inverseBindMatrices=g.acc(ib),skeleton=n0)];g.j['scenes'][0]['nodes'].append(n0);return n0
def add_part(g,p,mat,scale=.1):
    j,w=top4(p.W);a=dict(POSITION=g.acc((p.P*scale).astype(np.float32),34962),NORMAL=g.acc(np.round(np.c_[p.N,np.zeros(len(p.N))]*127).astype(np.int8)[:, :4].copy(),34962,True) if False else g.acc(p.N.astype(np.float32),34962),TEXCOORD_0=g.acc(p.UV.astype(np.float32),34962),JOINTS_0=g.acc(j,34962),WEIGHTS_0=g.acc(np.round(w*255).astype(np.uint8),34962,True))
    if getattr(p,'C',None) is not None: a['COLOR_0']=g.acc(np.round(np.clip(p.C,0,1)*255).astype(np.uint8),34962,True)
    idx=p.I.astype(np.uint16) if len(p.P)<65535 else p.I
    g.j['meshes'].append(dict(name=p.name,primitives=[dict(attributes=a,indices=g.acc(idx,34963),material=mat)]));g.j['nodes'].append(dict(name=p.name,mesh=len(g.j['meshes'])-1,skin=0));g.j['scenes'][0]['nodes'].append(len(g.j['nodes'])-1)
