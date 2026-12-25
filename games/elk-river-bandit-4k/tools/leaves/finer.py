# many small leaves in place of a few big ones: each broadleaf cell becomes a spray of smaller sprigs on a twig
from PIL import Image,ImageEnhance
import numpy as np,cv2
P='./games/elk-river-bandit-4k/gfx/data/t/leaves.webp';src=Image.open('/tmp/w/leaves_before.webp').convert('RGBA');C=src.size[0]//4;out=src.copy();r=np.random.default_rng(11)
CELL=['pine','oak','ash','aspen','willow','cherry','palm','fern','ivy','olive','hemlock','twig','bamboo','maple','reed','needle']
def spray(name,n,sc,spread):
    i=CELL.index(name);x,y=i%4*C,i//4*C;s=src.crop((x,y,x+C,y+C));bb=s.getchannel('A').getbbox();s=s.crop(bb);S=C*2;can=Image.new('RGBA',(S,S),(0,0,0,0))
    # twig: a stem from the bottom middle with side shoots
    tw=np.zeros((S,S,4),np.uint8);pts=[]
    def shoot(x0,y0,a,l,w):
        p=[(x0,y0)];
        for k in range(8): a2=a+.12*np.sin(k*1.3+x0);p.append((p[-1][0]+np.cos(a2)*l/8,p[-1][1]+np.sin(a2)*l/8))
        cv2.polylines(tw,[np.round(np.array(p)*16).astype(np.int32)],False,(74,62,46,255),w,cv2.LINE_AA,4);return p
    main=shoot(S*.5,S*.99,-np.pi/2,S*.70,9)
    for k in range(1,8):
        q=main[k];sd=1 if k%2 else -1;l=S*(.31-.018*k)*spread;b=shoot(q[0],q[1],-np.pi/2+sd*(1.05-.05*k),l,5);pts+= [(b[j],-np.pi/2+sd*(1.05-.05*k)+r.normal(0,.35)) for j in (2,5,8)]
    pts+=[(main[-1],-np.pi/2),(main[-2],-1.2),(main[-2],-2.0)];can.alpha_composite(Image.fromarray(tw,'RGBA'))
    r.shuffle(pts)
    for (px,py),a in (pts*3)[:n]:
        k=sc*(.75+.5*r.random());w=int(s.size[0]*k*2);h=int(s.size[1]*k*2);t=s.resize((max(8,w),max(8,h)),Image.LANCZOS);t=ImageEnhance.Brightness(t).enhance(.62+.62*r.random())
        # rotate about the stem end, which is the bottom middle
        R=int(np.hypot(w,h))+4;b=Image.new('RGBA',(2*R,2*R),(0,0,0,0));b.paste(t,(R-w//2,R-h));b=b.rotate(-np.degrees(a+np.pi/2)+r.normal(0,16),resample=Image.BICUBIC);dx,dy=int(px-R+r.normal(0,S*.02)),int(py-R+r.normal(0,S*.02));L=Image.new('RGBA',(S,S),(0,0,0,0));L.paste(b,(dx,dy),b);can.alpha_composite(L)
    c=can.resize((C,C),Image.LANCZOS);a=np.array(c);m=a[...,3]>40;mean=a[m][:,:3].mean(0);a[~m,:3]=mean;c=Image.fromarray(a,'RGBA');out.paste(c,(x,y));return (m.mean())
for n,k,s,sp in(('oak',30,.24,1.0),('ash',30,.27,1.0),('aspen',30,.25,1.0),('maple',32,.21,1.0)): print(n,round(spray(n,k,s,sp),2))
out.save(P,quality=88,method=5);b=Image.new('RGB',src.size,(96,110,96));b.paste(out,(0,0),out);b.resize((1100,1100),Image.LANCZOS).save('/tmp/w/leaves2.jpg',quality=90)
# maple and shrub leaves are drawn one at a time, so light gets between them
out=Image.open(P).convert('RGBA')
def leafpoly(kind):
    if kind=='maple': a=[(0,0),(.10,.22),(.42,.12),(.36,.30),(.62,.46),(.40,.52),(.46,.72),(.22,.62),(0,1.0)];return np.array(a+[(-x,y) for x,y in a[::-1]],float)
    t=np.linspace(0,1,12);w=.26*np.sin(np.pi*t**.85);return np.array([(x,y) for x,y in zip(w,t)]+[(-x,y) for x,y in zip(w[::-1],t[::-1])])
def cell(name,kind,n,size,base,var):
    i=CELL.index(name);x0,y0=i%4*C,i//4*C;S=C*2;col=np.zeros((S,S,3),np.uint8);col[:]=np.array(base[::-1]);al=np.zeros((S,S),np.uint8);sh=[]
    def seg(px,py,a,l,w,d):
        p=[(px,py)]
        for k in range(7): a+=r.normal(0,.05);p.append((p[-1][0]+np.cos(a)*l/7,p[-1][1]+np.sin(a)*l/7))
        q=np.round(np.array(p)*16).astype(np.int32);cv2.polylines(col,[q],False,(46,62,74),w,cv2.LINE_AA,4);cv2.polylines(al,[q],False,255,w,cv2.LINE_AA,4)
        for k in range(1,8): sh.append((p[k][0],p[k][1],a,d))
        if d<2:
            for k in range(1,7): seg(p[k][0],p[k][1],a+(1 if k%2 else -1)*(.75+.3*r.random()),l*(.68-.045*k),max(2,w-3),d+1)
    seg(S*.5,S*.99,-np.pi/2,S*.72,8,0);sh=[s for s in sh if s[3]>0 or s[1]<S*.75];L=leafpoly(kind)
    order=r.permutation(np.arange(n));
    for j in range(n):
        px,py,a,d=sh[r.integers(len(sh))];an=a+r.normal(0,.9);s=S*size*(.7+.6*r.random());fl=.55+.45*r.random();P2=L*np.array([s*fl,s]);c0,s0=np.cos(an-np.pi/2),np.sin(an-np.pi/2);Q=np.c_[P2[:,0]*c0-P2[:,1]*s0,P2[:,0]*s0+P2[:,1]*c0]+[px,py]
        if Q.min()<3 or Q.max()>S-3: continue
        v=1+var*(r.random()*2-1);dep=.62+.38*j/n;c=[min(255,int(b*v*dep)) for b in base[::-1]];q=np.round(Q*16).astype(np.int32)
        cv2.fillPoly(col,[q],c,cv2.LINE_AA,4);cv2.fillPoly(al,[q],255,cv2.LINE_AA,4);m=len(L)//2;tip=Q[m if kind!='maple' else 8];cv2.line(col,tuple(int(z) for z in Q[0]),tuple(int(z) for z in tip),[min(255,int(z*1.22)) for z in c],1,cv2.LINE_AA)
    out.paste(Image.fromarray(np.dstack([col[...,::-1],al]),'RGBA').resize((C,C),Image.LANCZOS),(x0,y0));print(name,round((al>127).mean(),2))
cell('maple','maple',560,.060,(205,205,205),.30);cell('ivy','ovate',900,.050,(62,88,40),.38)
out.save(P,quality=88,method=5);b=Image.new('RGB',src.size,(96,110,96));b.paste(out,(0,0),out);b.crop((0,1024,1024,2048)).save('/tmp/w/leaves3.jpg',quality=90)
