import sys,time
from outfits import *
def ao(m):
    vs=[];fs=[];o=0
    for L in m.layers:vs.append(L['v']);fs.append(L['f']+o);o+=len(L['v'])
    allm=trimesh.Trimesh(np.concatenate(vs),np.concatenate(fs),process=False);K=40;i=np.arange(K)+.5;ph=np.arccos(1-2*i/K*.5-0);th=np.pi*(1+5**.5)*i;D=np.stack([np.sin(ph)*np.cos(th),np.sin(ph)*np.sin(th),np.cos(ph)],-1)
    for L in m.layers:
        n=nrm(L['n']);a=np.where(np.abs(n[:,1:2])<.9,[[0,1.,0]],[[1.,0,0]]);t=nrm(np.cross(a,n));b=np.cross(n,t);d=(t[:,None]*D[None,:,:1]+b[:,None]*D[None,:,1:2]+n[:,None]*D[None,:,2:]).reshape(-1,3);org=np.repeat(L['v']+n*.0035,K,0)
        loc,ri,_=allm.ray.intersects_location(org,d,multiple_hits=False);h=np.zeros(len(org));h[ri]=np.clip(1-np.linalg.norm(loc-org[ri],axis=1)/.16,0,1);A=1-h.reshape(-1,K).mean(1)*1.25;L['ao']=np.clip(A,.05,1)
def b64(a):return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
def pack(m):
    j=m.j;out={'joints':{k:[round(float(x),4) for x in v] for k,v in j.items()},'anchors':m.anch,'layers':[],'roots':{}}
    for L in m.layers:
        v=L['v'];lo=v.min(0);sc=(v.max(0)-lo).max();q=np.round((v-lo)/sc*65535).astype('<u2');n=np.round(nrm(L['n'])*127).astype(np.int8);w=L['w'];idx=np.argsort(-w,1)[:,:4];ww=np.take_along_axis(w,idx,1);ww=ww/(ww.sum(1,keepdims=True)+1e-9);W8=np.round(ww*255).astype(int);W8[:,0]+=255-W8.sum(1)
        e=dict(mat=L['mat'],n=len(v),lo=[round(float(x),5) for x in lo],sc=round(float(sc),6),p=b64(q),nr=b64(n),ao=b64(np.round(L['ao']*255).astype(np.uint8)),si=b64(idx.astype(np.uint8)),sw=b64(W8.astype(np.uint8)),i=b64(L['f'].astype('<u2')));assert len(v)<65536
        if'uv'in L:e['uv']=b64(np.round(np.clip(L['uv'],0,1)*65535).astype('<u2'))
        out['layers'].append(e)
    for k,r in m.roots.items():
        r=np.asarray(r);out['roots'][k]={'w':r.shape[1],'d':b64(np.round(r*10000).astype('<i2')) if k!='x' else 0}
        assert np.abs(r).max()<3.27,k
    return out
if __name__=='__main__':
    import outfits,pickle
    who=sys.argv[1:] or['wren','tug','wright']
    for n in who:
        t=time.time();print(n);m=getattr(outfits,n)();ao(m);json.dump(pack(m),open(f'out/{n}.json','w'),separators=(',',':'));print('  size',os.path.getsize(f'out/{n}.json')//1024,'KB',round(time.time()-t,1),'s')
