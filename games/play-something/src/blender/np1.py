import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(7)
def fbm(h,w,beta=1.8,seed=0,ax=1.0,ay=1.0,lo=0):
    r=np.random.default_rng(seed); f=np.fft.rfft2(r.standard_normal((h,w))); ky=np.fft.fftfreq(h)[:,None]*h*ay; kx=np.fft.rfftfreq(w)[None]*w*ax; k=np.sqrt(kx*kx+ky*ky); k[0,0]=1; g=k**(-beta); g[k<lo]=0; g[0,0]=0
    n=np.fft.irfft2(f*g,s=(h,w)); n-=n.min(); return n/n.max()
def nrm(n,a=1,b=99): lo,hi=np.percentile(n,[a,b]); return np.clip((n-lo)/(hi-lo),0,1)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def save(a,p,q=86): Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(p,quality=q)
def hx(h): return np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])
# tileable river water: colour tile and glint tile
S=320; n=fbm(S,S,1.5,3,.45,1.25,3); n2=fbm(S,S,1.2,4,.4,1.4,6); gy=np.roll(n,-1,0)-np.roll(n,1,0); gx=np.roll(n,-1,1)-np.roll(n,1,1); l=nrm(gy*1.0+gx*.4); d=nrm(n)
col=hx('#0c3340')*(1-d[...,None])+hx('#1f6470')*d[...,None]; col=col*(.72+.5*l[...,None])+ (ss(.82,1,l)[...,None])*np.array([.42,.52,.52]); save(col,'tex/water.png')
g=1-np.abs(2*nrm(fbm(S,S,1.5,9,.6,1.1,3))-1); g=ss(.93,1,g)*nrm(fbm(S,S,1.4,11)); a=np.dstack([np.ones((S,S,3))*np.array([.85,.95,1]),g*.8]); Image.fromarray((np.clip(a,0,1)*255).astype('uint8'),'RGBA').save('tex/glint.png')
# velvet-soft felt nap, neutral grey so any colour can sit under it
f=fbm(S,S,.35,21); f2=fbm(S,S,1.4,22); r=np.random.default_rng(1); fib=np.zeros((S,S))
for k in range(5200):
    x,y,a,L=r.integers(S),r.integers(S),r.uniform(0,3.14),r.integers(3,9)
    for t in range(L): fib[int(y+np.sin(a)*t)%S,int(x+np.cos(a)*t)%S]+=r.choice([-1,1])
v=.5+.16*(nrm(f)-.5)+.12*(nrm(f2)-.5)+.045*fib; save(np.repeat(v[...,None],3,2),'tex/felt.png')
# leather
import math
pts=np.random.default_rng(5).uniform(0,S,(1500,2)); yy,xx=np.mgrid[0:S,0:S]; 
from scipy.spatial import cKDTree
P=np.concatenate([pts+np.array([i*S,j*S]) for i in(-1,0,1) for j in(-1,0,1)]); dd,_=cKDTree(P).query(np.stack([yy.ravel(),xx.ravel()],1),k=2); e=(dd[:,1]-dd[:,0]).reshape(S,S); h=ss(0,2.6,e); gx=np.roll(h,-1,1)-np.roll(h,1,1); gy=np.roll(h,-1,0)-np.roll(h,1,0); v=.5+.13*(h-.6)+.16*(-gx-gy)+.08*(nrm(fbm(S,S,1.5,8))-.5); save(np.repeat(v[...,None],3,2),'tex/leather.png')
# paper: fibres and a little cloudiness
v=.93+.035*(nrm(fbm(S,S,.5,31))-.5)+.05*(nrm(fbm(S,S,1.6,32))-.5); fib=np.zeros((S,S))
for k in range(700):
    x,y,a,L=r.integers(S),r.integers(S),r.uniform(0,3.14),r.integers(6,22); b=r.uniform(-.1,.1)
    for t in range(L): fib[int(y+np.sin(a+b*t)*t)%S,int(x+np.cos(a+b*t)*t)%S]=1
fi=np.asarray(Image.fromarray((fib*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6)))/255.; p=v[...,None]*np.array([1,.975,.915])-fi[...,None]*.05; save(p,'tex/paper.png')
# slate blackboard with wiped chalk
v=nrm(fbm(S,S,1.7,41,.5,1.3)); w=nrm(fbm(S,S,1.3,42,.25,1.2)); c=hx('#22302c')*(.86+.22*v[...,None])+.055*(w[...,None]**2)*np.array([.9,1,.95])+.02*(rng.random((S,S,1))-.5); save(c,'tex/slate.png')
# brushed steel and brass (neutral)
b=fbm(S,S,.55,51,.02,1.0); v=.62+.24*(nrm(b)-.5)+.05*(nrm(fbm(S,S,1.8,52))-.5); save(np.repeat(v[...,None],3,2),'tex/brushed.png')
# ---- space ----
def space(w,h,seed,c1,c2,c3):
    a=nrm(fbm(h,w,1.9,seed)); b=nrm(fbm(h,w,1.7,seed+1)); d=nrm(fbm(h,w,1.5,seed+2)); du=1-ss(.45,.7,d)*.85
    im=hx('#04050c')*np.ones((h,w,3)); n1=ss(.45,1,a)[...,None]; n2=ss(.5,1,b)[...,None]; im=im+n1*hx(c1)*.55*du[...,None]+n2*hx(c2)*.42*du[...,None]+(n1*n2)*hx(c3)*.8*du[...,None]
    r=np.random.default_rng(seed); st=np.zeros((h,w,3))
    for k in range(int(w*h/650)):
        x,y=r.integers(2,w-3),r.integers(2,h-3); m=r.random()**7; t=r.choice([0,1,2],p=[.6,.25,.15]); c=np.array([[1,1,1],[.75,.85,1],[1,.86,.7]][t]); st[y,x]+=c*(.18+m*1.6)
        if m>.35:
            for q in(-1,1): st[y+q,x]+=c*m*.55; st[y,x+q]+=c*m*.55
    big=np.zeros_like(st)
    for k in range(9): x,y=r.integers(10,w-10),r.integers(10,h-10); big[y,x]=r.uniform(30,80)*np.array([.8,.9,1])
    from scipy.ndimage import gaussian_filter as gf; gl=np.dstack([gf(big[...,i],2.2) for i in range(3)]); return im+st+gl
save(space(720,960,3,'#2a4a9a','#7a2a6a','#d08a6a'),'bg/space1.png'); save(space(640,880,19,'#1a5a6a','#3a2a7a','#9a6ad0'),'bg/space2.png')
# ---- fireball flipbook, 16 frames ----
N=16; F=112; r=np.random.default_rng(2); vol=np.fft.rfftn(r.standard_normal((48,F,F))); kz=np.fft.fftfreq(48)[:,None,None]*48*2; ky=np.fft.fftfreq(F)[None,:,None]*F; kx=np.fft.rfftfreq(F)[None,None]*F; k=np.sqrt(kx**2+ky**2+kz**2); k[0,0,0]=1; vv=np.fft.irfftn(vol*k**-1.75*(k>2),s=(48,F,F)); vv=(vv-vv.mean())/vv.std()
yy,xx=np.mgrid[0:F,0:F]; q=np.hypot(xx-F/2+.5,yy-F/2+.5)/(F/2); sh=np.zeros((F*4,F*4,4))
for i in range(N):
    t=i/(N-1); R=.22+.66*(1-(1-t)**2.6); nz=vv[i*2]*.17*(.6+t); dens=ss(0,.34,R-q+nz)*(1-ss(.55,1,t)*ss(-.3,.9,nz*4+t*.8)); heat=np.clip((1-t*1.08)*1.5-q*.75+nz*1.4,0,1.6); c=np.dstack([np.clip(heat*2.3+.1,0,1),np.clip(heat*1.35-.12,0,1),np.clip(heat*1.05-.55,0,1)]); smoke=.16+.1*nrm(nz)[...,None]*np.ones(3); w=ss(.02,.34,heat)[...,None]; c=c*w+smoke*(1-w); al=np.clip(dens*(1-ss(.72,1,t))*1.15,0,1)*(1-ss(.9,1.0,q)); y0,x0=(i//4)*F,(i%4)*F; sh[y0:y0+F,x0:x0+F,:3]=c; sh[y0:y0+F,x0:x0+F,3]=al
Image.fromarray((np.clip(sh,0,1)*255).astype('uint8'),'RGBA').save('spr/_boom.png')
# ---- underwater ----
w,h=600,880; y=np.linspace(0,1,h)[:,None]; x=np.linspace(0,1,w)[None]; im=(hx('#3fb6c0')*(1-y[...,None])**1.6+hx('#062a44')*(1-(1-y[...,None])**1.6))*np.ones((h,w,1))
ray=np.zeros((h,w)); r=np.random.default_rng(12); u=(x-.5+(y+.25)*.0)/(y+.35); base=np.interp(u,np.linspace(-1.6,1.6,400),nrm(np.convolve(r.random(420),np.ones(9)/9,'same')[:400])); ray=ss(.55,1,base)*(1-y)**1.3; im=im+ray[...,None]*np.array([.35,.55,.5])*.8; im+= (nrm(fbm(h,w,1.9,77))[...,None]-.5)*.07; Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2)).save('bg/sea.png')
print('ok')
