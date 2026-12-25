import numpy as np,cv2,os,shutil
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
G='../../../'; T='../../tex/'
def save(a,n,q=86,**k): Image.fromarray(a).save(T+n+'.webp',quality=q,method=5,**k)

for k,q in [('oasis',84),('canyon',86),('mirage',84),('scorpion',84),('midnight',80)]:
    a=np.fromfile(f'c_{k}.raw',np.uint8); W=8192 if k!='midnight' else 4096; H=a.size//4//W; a=a.reshape(H,W,4); tw=6144 if k!='midnight' else 4096; th=tw*H//W
    al=a[:,:,3].astype(np.float32)/255; out=[]; A=cv2.resize(al,(tw,th),interpolation=cv2.INTER_AREA)
    for c in (0,1):
        v=a[:,:,c].astype(np.float32)/255; pm=cv2.resize(v*al,(tw,th),interpolation=cv2.INTER_AREA)/np.maximum(A,1/255); w=(A>.03).astype(np.float32); bl=cv2.GaussianBlur(pm*w,(0,0),8)/np.maximum(cv2.GaussianBlur(w,(0,0),8),1e-3); v=np.where(w>0,pm,bl); v=cv2.GaussianBlur(v,(0,0),.7); out.append(np.sqrt(np.clip(v,0,1)))
    rng=np.random.default_rng(1); g=np.dstack([out[0],(out[0]+out[1])/2,out[1]])*255+rng.uniform(-.5,.5,(th,tw,1)); save(np.dstack([np.clip(g,0,255).astype(np.uint8),(A*255+.5).astype(np.uint8)]),'cloud_'+k,q,alpha_quality=84); print(k,os.path.getsize(T+'cloud_%s.webp'%k))
