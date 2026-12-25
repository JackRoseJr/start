import cv2,numpy as np
r=np.random.default_rng(7);S=1024;T='./games/elk-river-bandit-4k/gfx/data/t/'
base=cv2.imread(T+'mud_c.webp');base=cv2.resize(base,(S,S)).astype(np.uint8);C=(base*.8).astype(np.uint8);H=np.full((S,S),20,np.uint8)
pal=[(60,110,150),(80,130,170),(70,95,125),(225,228,230),(205,212,215),(180,190,198),(60,60,190),(190,110,50),(70,150,80),(40,190,215),(35,35,38),(25,28,30),(50,52,55),(140,120,110),(120,140,160),(200,195,185),(150,70,120),(60,140,200)]
def poly(img,p,c,wrap=1):
    for dx in(-S,0,S):
        for dy in(-S,0,S):
            q=p+np.array([dx,dy])
            if q[:,0].max()<0 or q[:,1].max()<0 or q[:,0].min()>S or q[:,1].min()>S: continue
            cv2.fillPoly(img,[np.round(q*16).astype(np.int32)],c,cv2.LINE_AA,4)
N=2100
for i in range(N):
    k=r.random();big=1-i/N;s=(10+r.random()**2*(36+60*big));cx,cy=r.random(2)*S;a=r.random()*6.28;n=int(r.integers(5,9));asp=.45+.55*r.random();c=np.array(pal[r.integers(len(pal))],float)*(.55+.5*r.random())
    t=np.sort(r.random(n))*6.283 if k<.55 else np.array([.6,2.54,3.74,5.68]);R=s*(.7+.4*r.random(len(t)))if k<.55 else np.full(len(t),s)
    P=np.c_[np.cos(t)*R,np.sin(t)*R*asp];ca,sa=np.cos(a),np.sin(a);P=P@np.array([[ca,sa],[-sa,ca]])+[cx,cy]
    x0,y0=int(cx-s*1.3)-8,int(cy-s*1.3)-8;w=int(s*2.6)+22
    idx=np.ix_(np.arange(y0,y0+w)%S,np.arange(x0,x0+w)%S)
    m=np.zeros((w,w),np.uint8);cv2.fillPoly(m,[np.round((P+[5,7]-[x0,y0])*16).astype(np.int32)],255,cv2.LINE_AA,4);m=cv2.GaussianBlur(m,(0,0),3+s*.05);C[idx]=(C[idx]*(1-m[...,None]/255.*.62)).astype(np.uint8)
    h=int(40+190*i/N*(.75+.25*r.random()))
    # crumpled facets round a middle point
    mid=P.mean(0)+r.normal(0,s*.18,2)
    for j in range(len(P)):
        f=.62+.62*r.random();tri=np.array([mid,P[j],P[(j+1)%len(P)]]);tri=mid+(tri-mid)*1.03;poly(C,tri,tuple(float(x) for x in np.clip(c*f,0,255)));poly(H,tri,int(np.clip(h+r.normal(0,16),0,255)))
        if s>26 and r.random()<.5:
            q=np.array([mid,(P[j]+P[(j+1)%len(P)])/2,P[j]]);poly(C,q,tuple(float(x) for x in np.clip(c*f*(.8+.45*r.random()),0,255)))
    if k>.8 and s>22:# print on a wrapper
        for _ in range(3): q=mid+r.normal(0,s*.25,2);cv2.line(C,tuple(int(x) for x in q),tuple(int(x) for x in q+np.array([ca,sa])*s*.4),tuple(float(x) for x in 255-c*.8),max(1,int(s*.07)),cv2.LINE_AA)
g=cv2.GaussianBlur(C,(0,0),1.1);noise=cv2.resize(r.integers(0,60,(256,256),dtype=np.uint8),(S,S),interpolation=cv2.INTER_CUBIC);C=np.clip(g*.9*(0.72+noise[...,None]/110.),0,255).astype(np.uint8)
grime=cv2.resize(r.random((8,8)).astype(np.float32),(S,S),interpolation=cv2.INTER_CUBIC);C=(C*(.78+.3*np.clip(grime,0,1))[...,None]).clip(0,255).astype(np.uint8)
# dull the colours: everything here has been rained on
gr=cv2.cvtColor(C,cv2.COLOR_BGR2GRAY)[...,None];C=(1.30*(C*.24+gr*.76*np.array([.80,.93,1.03]))).clip(0,255).astype(np.uint8)
hh=cv2.GaussianBlur(H,(0,0),1.4).astype(np.float32)/255;w=np.pad(hh,2,mode='wrap');gx=cv2.Sobel(w,cv2.CV_32F,1,0)[2:-2,2:-2]*1.6;gy=cv2.Sobel(w,cv2.CV_32F,0,1)[2:-2,2:-2]*1.6
n=np.dstack([hh,np.clip(.5+gy*.5,0,1),np.clip(.5-gx*.5,0,1)])
cv2.imwrite(T+'trash_c.webp',C,[cv2.IMWRITE_WEBP_QUALITY,84]);cv2.imwrite(T+'trash_n.webp',(n*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88]);cv2.imwrite('/tmp/w/trash.jpg',np.hstack([C,cv2.cvtColor((hh*255).astype(np.uint8),cv2.COLOR_GRAY2BGR)])[:700])
