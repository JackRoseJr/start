# flames, smoke and skies for LockDown 4K -> gfx/
import numpy as np, cv2, os, sys
from PIL import Image
G='/home/claude/start/games/lockdown-4k/gfx/'; SKY='/home/claude/start/games/wanderkith/surf/'
rng=np.random.default_rng(7)
def noise3(shape,cells,seed,pt=True):
    # periodic in time (axis 0) and x; smooth value noise
    r=np.random.default_rng(seed); T,H,W=shape; ct,ch,cw=cells; g=r.random((ct,ch+2,cw)).astype(np.float32)
    def ax(n,c): p=np.arange(n)/n*c; i=np.floor(p).astype(int); f=p-i; return i,(f*f*(3-2*f)).astype(np.float32)
    ti,tf=ax(T,ct); hi,hf=ax(H,ch); wi,wf=ax(W,cw)
    a=g[ti%ct]*(1-tf)[:,None,None]+g[(ti+1)%ct]*tf[:,None,None]
    a=a[:,hi]*(1-hf)[None,:,None]+a[:,hi+1]*hf[None,:,None]
    return a[:,:,wi%cw]*(1-wf)[None,None]+a[:,:,(wi+1)%cw]*wf[None,None]
def fire(F=32,h=192,w=128):
    H=h; big=h*2
    def scroll(cells,seed,rounds):   # the field rises 'rounds' whole periods in one loop
        r=np.random.default_rng(seed); ch,cw=cells; P=h*2; g=r.random((ch,cw)).astype(np.float32); yy=np.arange(P)/P*ch; xx=np.arange(w)/w*cw
        yi=np.floor(yy).astype(int); yf=yy-yi; yf=yf*yf*(3-2*yf); xi=np.floor(xx).astype(int); xf=xx-xi; xf=xf*xf*(3-2*xf)
        a=g[yi%ch]*(1-yf)[:,None]+g[(yi+1)%ch]*yf[:,None]; a=a[:,xi%cw]*(1-xf)+a[:,(xi+1)%cw]*xf
        return np.stack([np.roll(a,-int(k/F*P*rounds),0)[:h] for k in range(F)])
    n1=scroll((6,3),1,1); n2=scroll((12,6),2,1); n3=scroll((26,12),3,2); sw=noise3((F,h,w),(4,3,1),5)
    y=np.linspace(1,0,h)[None,:,None]   # 1 at the top
    x=(np.arange(w)/w*2-1)[None,None,:]
    warp=(sw-.5)*.9*y+(n1-.5)*.5*y; X=x+warp
    width=.62*(1-y)**.55*(.55+.45*np.clip(y*5+.4,0,1))+.02
    body=1-np.abs(X)/np.maximum(width,1e-3); n=.5*n1+.32*n2+.22*n3
    d=np.clip(body*1.25,-1,1)+ (n-.52)*2.1*(.25+y*1.15) - y*.55
    heat=np.clip(d*1.35,0,1)**1.15*np.clip((1-y)*9,0,1)**.5
    base=np.clip(((1-y)*-1+1)*14,0,1); heat*=base
    e=np.minimum(1,np.minimum(np.arange(w),np.arange(w)[::-1])/10)[None,None]; heat*=e
    R=np.clip(heat*2.6,0,1); Gc=np.clip(heat*1.75-.18,0,1)**1.25; B=np.clip(heat*1.6-.78,0,1)**1.6
    out=np.stack([R,Gc*.92,B*.8],-1)
    a=np.clip(out.max(-1),0,1); col=out/np.maximum(a,1e-3)[...,None]
    S=np.zeros((4*h,8*w,4),np.uint8)
    for k in range(F): S[(k//8)*h:(k//8+1)*h,(k%8)*w:(k%8+1)*w]=np.dstack([col[k]*255,a[k]*255]).round()
    Image.fromarray(S).save(G+'flame.webp',quality=86,method=5)
def smoke():
    S=np.zeros((512,1024,4),np.uint8); n=256
    for k in range(4):
        y,x=np.mgrid[0:n,0:n]/n*2-1; f=sum(noise3((1,n,n),(1,c,c),40+k*9+c)[0]*a for c,a in((3,.5),(6,.3),(13,.2),(27,.12),(52,.06))); f=f/1.18
        r=np.sqrt(x*x+y*y)+ (f-.5)*.9; a=np.clip(1-r*1.05,0,1)**1.3; a=np.clip(a*1.6,0,1)*np.clip((1-np.sqrt(x*x+y*y))*4,0,1)
        gy,gx=np.gradient(cv2.GaussianBlur(f.astype(np.float32),(0,0),3)); sh=np.clip(.5+(-gx*18-gy*26),0,1)
        for row,(lo,hi) in enumerate((((118,120,124),(214,212,208)),((20,22,32),(86,70,74)))):
            c=np.array(lo)[None,None]*(1-sh[...,None])+np.array(hi)[None,None]*sh[...,None]; S[row*n:(row+1)*n,k*n:(k+1)*n]=np.dstack([c,a*235]).round()
    Image.fromarray(S).save(G+'smoke.webp',quality=84,method=5)
def sky():
    W,H=3072,768
    def load(n): return cv2.resize(cv2.imread(SKY+n+'.jpg'),(W,H),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
    def save(im,n): im=im+rng.normal(0,1.1,im.shape[:2])[...,None]; Image.fromarray(cv2.cvtColor(np.clip(im,0,255).astype(np.uint8),cv2.COLOR_BGR2RGB)).save(G+n+'.webp',quality=86,method=5)
    d=load('sky_grey'); y=np.linspace(0,1,H)[:,None,None]; save(np.clip(d*(.98-.06*y)+np.array([8,6,6])*y,0,255),'sky_day'); save(load('sky_gold')*1.02,'sky_dusk')
    n=load('sky_grey'); g=n.mean(2,keepdims=True); sun=cv2.GaussianBlur(g,(0,0),60)[...,None]; det=np.clip(g/np.maximum(sun,1),.7,1.5)      # keep the clouds, lose the sun
    f=np.stack([cv2.resize(noise3((1,192,768),(1,6,14),77)[0]*.6+noise3((1,192,768),(1,14,34),78)[0]*.4,(W,H),interpolation=cv2.INTER_CUBIC)]*3,-1); cl=np.clip((f-.42)*2.4,0,1)
    top=np.array([44,26,14.]); low=np.array([92,62,44.]); base=top*(1-y)+low*y; out=base*(det**2.2)*(0.82+.5*cl)
    st=np.zeros((H,W),np.float32); m=2600; ys=(rng.random(m)**1.5*H*.8).astype(int); xs=rng.integers(0,W,m); st[ys,xs]=rng.random(m)**3*255; st=cv2.GaussianBlur(st,(0,0),.75)*2.6; out+= (st[...,None]*np.array([1.05,.98,.92]))*(1-cl)*.95
    # the moon, with its own seas
    mx,my,r=int(W*.31),190,30; yy,xx=np.mgrid[0:H,0:W]; dd=np.sqrt((xx-mx)**2+(yy-my)**2); mo=np.clip(r-dd+.5,0,1)*np.clip((xx-mx+.42*np.sqrt(np.maximum(r*r-(yy-my)**2,0)))/(r*.42)+.5,0.04,1); sea=noise3((1,64,64),(1,5,5),91)[0]; sm=np.ones((H,W),np.float32); sm[my-32:my+32,mx-32:mx+32]=.74+.36*sea; term=np.clip((xx-mx+.42*np.sqrt(np.maximum(r*r-(yy-my)**2,0)))/(r*.8)+.35,0.02,1)
    out=out*(1-mo[...,None])+np.array([214,226,236.])*(sm*term)[...,None]*mo[...,None]; out+=np.array([92,80,70.])*np.exp(-np.maximum(dd-r,0)/95)[...,None]*.55*(1-mo[...,None])
    gx=np.exp(-((xx-W*.6)/620.)**2)*np.exp(-((H-yy)/170.)**1.4); out+=np.array([26,64,142.])*gx[...,None]*.95   # the far bank is still burning
    save(out,'sky_night')
if __name__=='__main__': 
    a=sys.argv[1:] or ['fire','smoke','sky']; [globals()[k]() for k in a]; os.system('ls -la '+G+' | grep -E "sky|smoke|flame"')
