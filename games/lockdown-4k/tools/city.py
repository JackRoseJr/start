# day and night versions of the skyline, with some windows still lit -> gfx/city_*.webp
import numpy as np,cv2,json,os
from PIL import Image
S='/home/claude/work/spr/'; G='/home/claude/start/games/lockdown-4k/gfx/'; rng=np.random.default_rng(3)
for wh,ppu,top,hz_d,hz_n,fd,fn in(('far',2.0,290,(222,216,206),(104,82,66),.46,.40),('mid',3.0,230,(208,204,196),(66,50,40),.16,.16)):
    L=json.load(open(f'/home/claude/work/lit_{wh}.json'))
    for h in(0,1):
        a=cv2.imread(f'{S}city_{wh}{h}.png',cv2.IMREAD_UNCHANGED).astype(np.float32); c,al=a[...,:3],a[...,3:]; H,W=c.shape[:2]; y=np.linspace(0,1,H)[:,None,None]
        bl=cv2.GaussianBlur(c,(0,0),1.2); c=np.clip(c+(c-bl)*.5,0,255)
        for q in L:    # dark glass behind the sashes
            x,z,w,hh=q; x-=h*1200
            if not(2<x<1198): continue
            x0,x1=int((x-w/2+.9)*ppu),int((x+w/2-.9)*ppu); y0,y1=int((top-z-hh+.9)*ppu),int((top-z-.9)*ppu)
            if y1<=y0 or y0<0 or y1>=H: continue
            r=c[y0:y1,x0:x1]; dk=np.linspace(1.15,.55,y1-y0)[:,None,None]*np.array([44,34,26.]); mid=(x1-x0)//2; m=np.ones((y1-y0,x1-x0,1),np.float32); m[:,max(0,mid-1):mid+1]=0; k=int((y1-y0)*.38); m[k:k+2]=0; m*=np.clip((r.mean(2,keepdims=True)-26)/30,0,1); c[y0:y1,x0:x1]=r*(1-m)+dk*m
        f=fd*(.55+.75*y); d=c*.92*(1-f)+np.array(hz_d)*f; Image.fromarray(cv2.cvtColor(np.dstack([np.clip(d,0,255),al]).astype(np.uint8),cv2.COLOR_BGRA2RGBA)).save(f'{G}city_{wh}_d{h}.webp',quality=84,method=5)
        n=c*np.array([.46,.33,.26])*.95; f=fn*(.35+.8*y); n=n*(1-f)+np.array(hz_n)*f; glow=np.zeros((H,W),np.float32); win=np.zeros((H,W),np.float32)
        for q in L:
            x,z,w,hh=q; x-=h*1200
            if not(6<x<1194) or rng.random()>.075: continue
            x0,x1=int((x-w/2+.8)*ppu),int((x+w/2-.8)*ppu); y0,y1=int((top-z-hh+.8)*ppu),int((top-z-.8)*ppu); k=rng.uniform(.55,1); 
            if y1<=y0 or y0<0 or y1>=H: continue
            v=np.linspace(1,.72,y1-y0)[:,None]*k; m=np.ones((y1-y0,x1-x0),np.float32); mid=(x1-x0)//2; m[:,mid:mid+2]=.25; m[int((y1-y0)*.62):int((y1-y0)*.62)+2]=.25
            if rng.random()<.4: m[:int((y1-y0)*rng.uniform(.2,.6))]*=.45
            win[y0:y1,x0:x1]=np.maximum(win[y0:y1,x0:x1],v*m)
        glow=cv2.GaussianBlur(win,(0,0),9)*1.4+cv2.GaussianBlur(win,(0,0),28)*1.6; col=np.array([96,176,255.]); n=n*(1-win[...,None])+col*win[...,None]*1.02+glow[...,None]*np.array([26,66,120.])
        Image.fromarray(cv2.cvtColor(np.dstack([np.clip(n,0,255),al]).astype(np.uint8),cv2.COLOR_BGRA2RGBA)).save(f'{G}city_{wh}_n{h}.webp',quality=84,method=5)
os.system('ls -la '+G+' | grep city')
