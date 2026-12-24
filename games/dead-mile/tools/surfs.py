# packs photographed (CC0, Poly Haven and ambientCG) and painted surfaces for Dead Mile: colour, plus normal xy and roughness
import cv2,numpy as np,os,json,ctypes,sys
G=sys.argv[1] if len(sys.argv)>1 else '../../';OUT=sys.argv[2] if len(sys.argv)>2 else '../surf';os.makedirs(OUT,exist_ok=True)
B=G+'bedlam-99/tx/';F=G+'first-warm-rain/tex/'
# name: source, metres per repeat, base roughness, normal strength
L=[('asphalt','F asphalt',3.2,.92,1),('cracked','B asphalt',3.0,.9,1),('concrete','B concrete2',2.6,.88,1),('plaster','B plaster',2.4,.92,1.4),('brick','F brick',1.25,.9,1),('brickr','B brick3',1.7,.9,1),('brickw','B brickw',1.7,.9,1.2),('block','B brick2',1.8,.9,1),
('plank','F plank',1.1,.82,1),('boards','B walnut',1.7,.8,1),('oak','B oak',1.2,.62,2),('rust','B rust',1.6,.85,1.2),('metal','B metal',1.4,.5,1),('corr','F corr',1.3,.6,1),('grass','B grass',1.6,.95,1),('turf','F grass',2.0,.95,1),('gravel','F gravel',1.5,.92,1),('leaves','F litter',1.7,.88,1),('mud','F mud',2.4,.8,1),('rock','F rock',3.2,.9,1),
('snow','F snow',2.6,.75,1),('cobble','F cobble',1.6,.72,1),('paving','B paving',1.6,.85,1),('stone','B stone',2.4,.85,2),('siding','F siding',1.9,.7,1),('subway','B subway',.95,.2,1),('tile','B tile',1.4,.35,1),('vinyl','B vinyl',.92,.3,1),('wool','B wool',1.0,.98,1),('bark','F bark',1.0,.92,1),
('mosaic','B marble',1.3,.4,1),('canvas','B canvas',.7,.9,.8),('ceil','B ceil',1.2,.9,1),('herring','B herring',1.3,.4,2),('plate','B plate',.62,.45,1),('sand','sand',2.6,.96,1),('ice','ice',4.2,.12,1),('salt','salt',3.4,.9,1),('ash','F ash',2.4,.95,1),('hedge','hedge',1.5,.9,1)]
S,N=768,512;rng=np.random.default_rng(4)
def tn(sz,f,oct=5,ax=1,ay=1): # tiling noise
    o=np.zeros((sz,sz),np.float32);a=1;t=0
    for _ in range(oct):
        g=rng.random((max(1,int(f*ay)),max(1,int(f*ax)))).astype(np.float32);g=np.pad(g,2,mode='wrap');z=cv2.resize(g,None,fx=sz/(g.shape[1]-4),fy=sz/(g.shape[0]-4),interpolation=cv2.INTER_CUBIC);py=(z.shape[0]-sz)//2;px=(z.shape[1]-sz)//2;o+=a*z[py:py+sz,px:px+sz];t+=a;a*=.5;f*=2
        if f*max(ax,ay)>sz/2: break
    return o/t
def cells(sz,n):
    p=rng.random((n*n,2));yy,xx=np.mgrid[0:sz,0:sz]/sz*n;f1=np.full((sz,sz),9.);f2=f1.copy();gid=np.zeros((sz,sz),int)
    for j in range(-1,n+1):
        for i in range(-1,n+1):
            k=(j%n)*n+i%n;d=np.hypot(xx-i-p[k,0],yy-j-p[k,1]);m=d<f1;f2=np.where(m,f1,np.minimum(f2,d));gid=np.where(m,k,gid);f1=np.where(m,d,f1)
    return f2-f1,gid
def nm(h,k):
    h=np.pad(h,4,mode='wrap').astype(np.float32);dx=cv2.Sobel(h,cv2.CV_32F,1,0)[4:-4,4:-4]/8*k;dy=cv2.Sobel(h,cv2.CV_32F,0,1)[4:-4,4:-4]/8*k;l=np.sqrt(dx*dx+dy*dy+1);return np.dstack([-dx/l,dy/l])
def made(n):
    z=1024;v=np.linspace(0,2*np.pi,z,endpoint=False);X,Y=np.meshgrid(v,v)
    if n=='sand': w=tn(z,3);r=np.sin(Y*17+w*22+X*1);h=(r*.5+.5)**1.6*.55+tn(z,60,3)*.5;c=np.array([.52,.66,.80])*(.74+.24*tn(z,5)+.16*(r*.5+.5)+.22*(tn(z,180,2)-.5))[...,None];return c,nm(h,9),np.full((z,z),.96)
    if n=='ice': e,_=cells(z,5);e2,_=cells(z,13);ck=np.clip(1-e/.03,0,1)+.5*np.clip(1-e2/.03,0,1);t=tn(z,4);c=np.array([.80,.70,.58])*(.62+.45*t)[...,None]+ck[...,None]*.28;return c,nm(tn(z,8)*.5-ck*.2,5),.06+.35*np.clip(tn(z,6)*1.6-.55,0,1)+ck*.4
    if n=='salt': e,g=cells(z,7);ck=np.clip(1-e/.09,0,1);c=np.array([.86,.89,.92])*(.80+.16*tn(z,12)+.06*rng.random(49)[g])[...,None]*(1-.20*ck[...,None]);return c,nm(np.clip(1-abs(e-.06)/.07,0,1)*.8+tn(z,70,3)*.35,7),np.full((z,z),.9)
    if n=='hedge':
        c=np.zeros((z,z,3),np.float32);h=np.zeros((z,z),np.float32)
        for k in range(9000):
            x,y=rng.integers(0,z,2);a=rng.random()*180;l=rng.uniform(9,20);sh=.25+.75*k/9000;col=(np.array([.10,.30,.17])*(.6+.9*rng.random())*sh).tolist()
            for dx in(0,-z,z):
                for dy in(0,-z,z):
                    if -30<x+dx<z+30 and -30<y+dy<z+30: cv2.ellipse(c,(int(x+dx),int(y+dy)),(int(l),int(l*.45)),a,0,360,col,-1,cv2.LINE_AA);cv2.ellipse(h,(int(x+dx),int(y+dy)),(int(l),int(l*.45)),a,0,360,float(k/9000+rng.random()*.15),-1)
        return c,nm(h,5),np.full((z,z),.8)
J=[]
for i,(n,src,m,ro,ns) in enumerate(L):
    if ' ' in src:
        d,f=src.split();p=(B+f) if d=='B' else (F+f);e='.webp' if d=='B' else '.jpg'
        c=cv2.imread(p+'_c'+e).astype(np.float32)/255;q=cv2.imread(p+'_n'+e).astype(np.float32)/255;r=cv2.imread(p+'_r'+e,0) if d=='B' else None
        if c.shape[0]!=c.shape[1]: c=np.tile(c,(1,2,1)) if c.shape[0]>c.shape[1] else np.tile(c,(2,1,1))
        if q.shape[0]!=q.shape[1]: q=np.tile(q,(1,2,1)) if q.shape[0]>q.shape[1] else np.tile(q,(2,1,1))
        nx,ny=(q[...,2]*2-1)*ns,(q[...,1]*2-1)*ns
        if r is not None:
            r=r.astype(np.float32)/255
            if r.shape[0]!=r.shape[1]: r=np.tile(r,(1,2)) if r.shape[0]>r.shape[1] else np.tile(r,(2,1))
        else: g=cv2.cvtColor(c,cv2.COLOR_BGR2GRAY);r=np.clip(ro+(g-g.mean())*-.3,.05,1)
        nxy=np.dstack([nx,ny])
    else: c,nxy,r=made(n);c=c.astype(np.float32)
    c=cv2.resize(np.clip(c,0,1).astype(np.float32),(S,S),interpolation=cv2.INTER_AREA);nxy=cv2.resize(nxy.astype(np.float32),(N,N),interpolation=cv2.INTER_AREA);r=cv2.resize(r.astype(np.float32),(N,N),interpolation=cv2.INTER_AREA)
    # even out broad light and dark so repeats do not show from a distance
    p=np.pad(c,((S//2,)*2,(S//2,)*2,(0,0)),mode='wrap');lo=cv2.resize(cv2.GaussianBlur(cv2.resize(p,(384,384),interpolation=cv2.INTER_AREA),(0,0),36),(2*S,2*S))[S//2:-S//2,S//2:-S//2];mean=c.mean((0,1));c=np.clip(c*(1+.7*(mean/np.maximum(lo,.01)-1)),0,1)
    lin=np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4);J.append([n,m,[round(float(x),4) for x in lin.mean((0,1))[::-1]],round(float(r.mean()),3)])
    cv2.imwrite(f'{OUT}/{n}_c.webp',(c*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,76]);cv2.imwrite(f'{OUT}/{n}_n.webp',(np.clip(np.dstack([r,nxy[...,1]*.5+.5,nxy[...,0]*.5+.5]),0,1)*255+.5).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,74])
open('surfs.json','w').write(json.dumps(J,separators=(',',':')))
