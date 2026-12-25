import numpy as np,cv2,os,shutil
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
G='../../../'; T='../../tex/'
def save(a,n,q=86,**k): Image.fromarray(a).save(T+n+'.webp',quality=q,method=5,**k)
# clouds at 6144 wide
for k in ['oasis','canyon','mirage','scorpion','midnight']:
    a=np.fromfile(f'c_{k}.raw',np.uint8); W=8192 if k!='midnight' else 4096; H=a.size//4//W; a=a.reshape(H,W,4).copy(); tw=6144 if k!='midnight' else 4096
    al=a[:,:,3:4].astype(np.uint16); pm=(a[:,:,:3].astype(np.uint16)*al//255).astype(np.uint8); pm=cv2.resize(pm,(tw,tw*H//W),interpolation=cv2.INTER_AREA); al=cv2.resize(a[:,:,3],(tw,tw*H//W),interpolation=cv2.INTER_AREA)
    rgb=np.minimum(255,pm.astype(np.uint16)*255//np.maximum(al[:,:,None],1)).astype(np.uint8); bl=cv2.GaussianBlur(rgb,(0,0),6); m=(al>6)[:,:,None]; rgb=np.where(m,rgb,bl); rgb[:,:,2]=(rgb[:,:,0]//2+rgb[:,:,1]//2)
    save(np.dstack([rgb,al]),'cloud_'+k,72,alpha_quality=80)
# ripples
h=np.fromfile('r.f32',np.float32).reshape(512,512); h=(h-h.mean())/h.std(); big=cv2.resize(np.tile(h,(3,3)),(3072,3072),interpolation=cv2.INTER_CUBIC)
yy,xx=np.mgrid[0:1024,0:1024].astype(np.float32); tp=2*np.pi/1024
wx=14*np.sin(yy*tp*2+1.3*np.sin(xx*tp))+7*np.sin(yy*tp*5+xx*tp*2)+4*np.sin(yy*tp*9-xx*tp*3); wy=9*np.sin(xx*tp*2+yy*tp)
h=cv2.remap(big,xx+wx+1024,yy+wy+1024,cv2.INTER_CUBIC); amp=1+.35*np.sin(xx*tp*2+2*np.sin(yy*tp))*np.sin(yy*tp*3+1); h=h*amp
rs=np.random.default_rng(2); g=rs.normal(size=(1024,1024)).astype(np.float32); g=cv2.GaussianBlur(np.tile(g,(3,3)),(0,0),1.1)[1024:2048,1024:2048]; g/=g.std()
def nrm(h,s): gx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; n=np.stack([-gx,-gy,np.ones_like(h)],-1); return n/np.linalg.norm(n,axis=-1,keepdims=True)
n=nrm(h+g*.035,1.15); hh=np.clip((h+2.6)/5.2,0,1); save((np.dstack([n[:,:,0]*.5+.5,n[:,:,1]*.5+.5,hh])*255).astype(np.uint8),'ripple',92)
# photo surfaces: colour + normal (packed: nx, ny, roughness/height)
def pair(name,c,n,size,qc=84,qn=88,hgt=None):
    a=cv2.cvtColor(cv2.imread(G+c)[:,:,:3],cv2.COLOR_BGR2RGB); b=cv2.cvtColor(cv2.imread(G+n)[:,:,:3],cv2.COLOR_BGR2RGB)
    if a.shape[0]!=size: a=cv2.resize(a,(size,size),interpolation=cv2.INTER_AREA if a.shape[0]>size else cv2.INTER_CUBIC)
    if b.shape[0]!=size: b=cv2.resize(b,(size,size),interpolation=cv2.INTER_AREA if b.shape[0]>size else cv2.INTER_CUBIC)
    l=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY).astype(np.float32); l=l-cv2.GaussianBlur(l,(0,0),size/8); b=b.copy(); b[:,:,2]=np.clip(128+l*1.6,0,255)
    save(a,name+'_c',qc); save(b,name+'_n',qn); print(name,a.reshape(-1,3).mean(0))
pair('sand','cinderglaze/assets/tex/sand_a.jpg','cinderglaze/assets/tex/sand_n.jpg',2048,80,82)
pair('gravel','cinderglaze/assets/tex/gravel_a.jpg','cinderglaze/assets/tex/gravel_n.jpg',2048,80,82)
pair('asphalt','freeplay/tex/asphalt_c.webp','freeplay/tex/asphalt_n.webp',2048,78,80)
pair('playa','pew-pew-4k/assets/surf/salt_c.webp','pew-pew-4k/assets/surf/salt_n.webp',1024)
pair('strata','wildroot/r3d/a/g/strata_c.webp','wildroot/r3d/a/g/strata_n.webp',1024)
pair('rock','seven-lanterns/assets/tex/sandstone_cracks_c.webp','seven-lanterns/assets/tex/sandstone_cracks_n.jpg',1024)
pair('mud','wanderkith/surf/sandstone.jpg','wanderkith/surf/sandstone_n.jpg',1024)
pair('bark','wildroot/r3d/a/l/b_palm_c.webp','wildroot/r3d/a/l/b_palm_n.webp',512)
for s,d in [('night-and-day-4k/assets/tex/leaf_palm_c.webp','palm'),('night-and-day-4k/assets/tex/leaf_reed_c.webp','grass'),('plush-valley-4k/tex/water_n.webp','water_n')]: shutil.copy(G+s,T+d+'.webp')
p=np.array(Image.open(G+'pew-pew-4k/assets/surf/plants.webp').convert('RGBA')); q=p.shape[0]//4; save(p[q:2*q,3*q:4*q],'reeds',88)
for k in ('sage','dry'):
    a=np.array(Image.open(k+'.png')); al=a[:,:,3:]; m=(al>40); bl=cv2.GaussianBlur(np.where(m,a[:,:,:3],0).astype(np.float32),(0,0),9)/np.maximum(cv2.GaussianBlur(m.astype(np.float32),(0,0),9)[:,:,None],1e-3); rgb=np.where(m,a[:,:,:3],np.clip(bl,0,255)).astype(np.uint8); save(np.dstack([rgb,al]),k,86,alpha_quality=92)
d=np.fromfile('dust.raw',np.uint8).reshape(1024,1024,4); save(d,'dust',90,alpha_quality=95)
os.system('ls -la '+T)
