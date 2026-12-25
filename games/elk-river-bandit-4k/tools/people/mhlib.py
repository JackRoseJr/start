# Loads MakeHuman's CC0 base mesh, body shapes, skeleton and wardrobe
import json,gzip,struct,sys,os,numpy as np
from functools import lru_cache
MH=os.environ.get('MH','makehuman/makehuman/data')+'/'
AS=os.environ.get('MHA','ara3d-data/assets')+'/'
V=[];VT=[];G={};cur=None
for l in open(MH+'3dobjs/base.obj'):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt': VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g': cur=p[1]
    elif p[0]=='f': G.setdefault(cur,[]).append([[int(y)-1 for y in x.split('/')[:2]] for x in p[1:]])
V=np.array(V);VT=np.array(VT);B=np.array(G['body']);BODY=B[...,0];BUV=B[...,1];NB=13380
@lru_cache(None)
def tgt(n):
    d=np.zeros_like(V)
    for l in open(MH+'targets/'+n+'.target'):
        if l[0]!='#' and l.strip():
            a=l.split();d[int(a[0])]=[float(x) for x in a[1:4]]
    return d
def has(n): return os.path.exists(MH+'targets/'+n+'.target')
sk=json.load(open(MH+'rigs/default.mhskel'));W=json.load(open(MH+'rigs/default_weights.mhw'))['weights']
J=lambda v,n:v[sk['joints'][n]].mean(0)
H=lambda v,b:J(v,b+'____head')
T=lambda v,b:J(v,b+'____tail')
class Pack: pass
@lru_cache(None)
def pack(n):
    b=gzip.decompress(open(AS+'proxies/'+n+'.pack','rb').read());hl=struct.unpack('<I',b[4:8])[0];h=json.loads(b[8:8+hl]);o=8+hl;P=Pack();P.meta=h['meta'];P.names=[]
    DT={'Uint32Array':'<u4','Float32Array':'<f4','Uint8Array':'u1','Uint16Array':'<u2','Int16Array':'<i2','Int32Array':'<i4'}
    for a in h['arrays']: setattr(P,a['name'],np.frombuffer(b,DT[a['type']],a['length'],o+a['offset']));P.names.append((a['name'],a['length']))
    P.refs=P.refs.reshape(-1,3).astype(int);P.w=P.weights.reshape(-1,3);P.off=P.offsets.reshape(-1,3);P.uv=P.uvs.reshape(-1,2)
    F=[];i=0
    for s in map(int,P.faceSizes): F.append((P.faceVerts[i:i+s],P.faceUVs[i:i+s]));i+=int(s)
    P.F=F;return P
def fit(P,v):
    sc=P.meta.get('scale') or [None]*3;s=np.array([(abs(v[q[0]][k]-v[q[1]][k])/q[2] if q else np.ptp(v[:NB,1])/16.7) for k,q in enumerate(sc)])
    return (v[P.refs]*P.w[...,None]).sum(1)+P.off*s
