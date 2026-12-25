# hanging willow withies for the leaf sheet, root at the bottom like every other cell
from PIL import Image
import numpy as np,cv2
P='./games/elk-river-bandit-4k/gfx/data/t/leaves.webp'
im=Image.open(P).convert('RGBA');C=im.size[0]//4;S=C*2;r=np.random.default_rng(4);col=np.zeros((S,S,3),np.uint8)+np.array([52,92,70],np.uint8);al=np.zeros((S,S),np.uint8)
def leaf(x,y,a,l,w,c):
    t=np.linspace(0,1,9);hw=w*np.sin(np.pi*t**.8)**.9;cx=x+np.cos(a)*l*t+np.sin(a)*np.sin(t*3)*l*.05;cy=y+np.sin(a)*l*t;nx,ny=-np.sin(a),np.cos(a)
    q=np.round(np.r_[np.c_[cx+nx*hw,cy+ny*hw],np.c_[cx-nx*hw,cy-ny*hw][::-1]]*16).astype(np.int32);cv2.fillPoly(col,[q],c,cv2.LINE_AA,4);cv2.fillPoly(al,[q],255,cv2.LINE_AA,4);cv2.polylines(col,[np.round(np.c_[cx,cy]*16).astype(np.int32)],False,tuple(min(255,int(v*1.3)) for v in c),1,cv2.LINE_AA,4)
N=11
for k in range(N):
    x0=S*(.06+.88*(k+.5)/N)+r.normal(0,S*.012);L=S*(.70+.29*r.random());sw=r.normal(0,S*.035);ph=r.random()*6;d=.62+.45*r.random();f=lambda t:(x0+sw*t*t+np.sin(t*5+ph)*S*.010,L*t);n=int(46*L/S)
    tw=np.round(np.array([f(t) for t in np.linspace(0,1,60)])*16).astype(np.int32);cv2.polylines(col,[tw],False,(38,70,84),max(2,S//400),cv2.LINE_AA,4);cv2.polylines(al,[tw],False,255,max(2,S//400),cv2.LINE_AA,4)
    for i in range(n):
        t=(i+.5)/n;x,y=f(t);s=1 if i%2 else -1;v=d*(.8+.45*r.random());leaf(x,y,np.pi/2-s*(.30+.30*r.random()),S*(.070+.045*r.random())*(1-.3*t),S*.0060,tuple(min(255,int(q*v)) for q in((48,112,96) if r.random()<.8 else (64,140,132))))
new=Image.fromarray(np.dstack([col[...,::-1],al]),'RGBA').transpose(Image.FLIP_TOP_BOTTOM).resize((C,C),Image.LANCZOS);im.paste(new,(0,C));im.save(P,quality=88,method=5)
