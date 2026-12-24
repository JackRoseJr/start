import numpy as np,cv2
rng=np.random.default_rng(5); O='/home/claude/work/surf/'; import os; os.makedirs(O,exist_ok=True)
def wrapblur(a,s):
    p=int(s*4)+2; b=cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_WRAP); return cv2.GaussianBlur(b,(0,0),s)[p:-p,p:-p]
def normal(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; n=np.dstack([-dx,-dy,np.ones_like(h)]); return n/np.linalg.norm(n,axis=2,keepdims=True)
# billiard cloth: fine felted wool. Height in A, colour variation in B, packed as RGB = nx, ny, shade
N=1024; S=N*2; h=np.zeros((S,S),np.float32)
for L,cnt,th,am in ((22,64000,1,.55),(34,30000,1,.7),(50,5000,1,.5)):
    lay=np.zeros((S,S),np.uint8)
    a=rng.normal(.35,.95,cnt); cur=rng.normal(0,.9,cnt); x=rng.random(cnt)*S; y=rng.random(cnt)*S; ln=L*(.5+rng.random(cnt))*1.6; val=rng.integers(60,255,cnt)
    for i in range(cnt):
        t=np.linspace(0,1,6); ang=a[i]+cur[i]*(t-.5); px=x[i]+np.cumsum(np.cos(ang))*ln[i]/6; py=y[i]+np.cumsum(np.sin(ang))*ln[i]/6
        P=np.stack([px,py],1)
        for ox in ((0,) if px.max()<S and px.min()>=0 else (0,-S,S)):
            for oy in ((0,) if py.max()<S and py.min()>=0 else (0,-S,S)):
                cv2.polylines(lay,[np.int32(np.round((P+[ox,oy])*8))],False,int(val[i]),th,cv2.LINE_AA,3)
    h=np.maximum(h*.93,lay.astype(np.float32)/255*am)+h*.12
h=cv2.resize(h,(N,N),interpolation=cv2.INTER_AREA); h=(h-h.mean())/h.std()
g=cv2.resize(rng.random((N,N)).astype(np.float32),(N,N)); g=wrapblur(g,.8); g=(g-g.mean())/g.std()
low=wrapblur(rng.random((N,N)).astype(np.float32),26); low=(low-low.mean())/low.std()
H=h*.75+g*.25; n=normal(wrapblur(H,.6),.42); sh=np.clip(.5+H*.095+low*.03,0,1)
cv2.imwrite(O+'felt.png',(np.dstack([sh,n[...,1]*.5+.5,n[...,0]*.5+.5])*255).round().astype(np.uint8))
print('felt',H.std(),n[...,0].std())

# polished walnut, grain running along x
W,Hh=1024,512
def tn(sx,sy,seed):
    r=np.random.default_rng(seed); q=r.random((max(2,int(Hh/sy)),max(2,int(W/sx)))).astype(np.float32); q=np.pad(q,((2,2),(2,2)),mode='wrap')
    b=cv2.resize(q,None,fx=W/(q.shape[1]-4),fy=Hh/(q.shape[0]-4),interpolation=cv2.INTER_CUBIC); ox=int(round(2*W/(q.shape[1]-4))); oy=int(round(2*Hh/(q.shape[0]-4))); return b[oy:oy+Hh,ox:ox+W]
yy=np.mgrid[0:Hh,0:W][0].astype(np.float32)/Hh
warp=tn(340,120,1)*1.1+tn(150,50,2)*.35
rings=.5+.5*np.sin(2*np.pi*(yy*7+warp*2.2)); rings=rings**1.6
fine=tn(120,2.2,3)*.6+tn(50,1.4,4)*.4; pores=np.clip((tn(26,1.3,5)-.80)*6,0,1)
fig=tn(60,150,6)
v=np.clip(.30+.36*rings+.42*(fine-.5)+.16*(fig-.5)-.34*pores,0,1)
ramp=np.array([[.050,.020,.010],[.165,.066,.030],[.330,.150,.070],[.520,.275,.135]]); xs=[0,.33,.66,1]
rgb=np.dstack([np.interp(v,xs,ramp[:,k]) for k in range(3)])**(1/1.15)
cv2.imwrite(O+'wood.png',(rgb[...,::-1]*255).clip(0,255).astype(np.uint8))
