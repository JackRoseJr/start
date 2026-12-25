# DoingTime 4K: gathers the photographed surfaces the maps are built from, evens them out so that they can be
# tinted, and packs colour + (normal x, normal y, roughness). Sources are CC0, from Poly Haven and ambientCG.
import sys,os,numpy as np,cv2; from PIL import Image
sys.path.insert(0,'/home/claude/work/ppl'); from pack4k import pack
G='/home/claude/start/games/';BT=G+'bedlam-99/tx/';CT=G+'cinderglaze/assets/tex/';NT=G+'night-and-day-4k/assets/tex/';PT=G+'plush-valley-4k/tex/';CF=G+'cafe-corner/assets/tex/';WK=G+'wanderkith/surf/';SH=G+'shared/surf/';DM=G+'dead-mile/surf/'
rng=np.random.default_rng(2)
def rd(f,S,m='RGB'): return np.asarray(Image.open(f).convert(m).resize((S,S),Image.LANCZOS),np.float32)/255
# name: colour, normal, roughness (file or number), how much of the photo's own contrast to keep, how much of its hue, normal strength
BIG=[('block',BT+'brick2_c.webp',BT+'brick2_n.webp',BT+'brick2_r.webp',.30,0,.8,(-.32,)),
('brick',CT+'brick_a.jpg',CT+'brick_n.jpg',.82,.9,.85,1),
('stone',NT+'wall_c.webp',NT+'wall_n.webp',.80,.95,.7,1),
('paint',CT+'paint_a.jpg',CT+'paint_n.jpg',.42,.55,0,.5),
('concrete',BT+'concrete2_c.webp',BT+'concrete2_n.webp',BT+'concrete2_r.webp',1.25,.35,1),
('vct',BT+'concrete2_c.webp',None,.32,.5,0,1),
('flag',NT+'tiles_c.webp',NT+'tiles_n.webp',.68,1,.7,1),
('boards',WK+'floor.jpg',WK+'floor_n.jpg',.55,.9,.9,1),
('gym',CF+'oak_c.webp',CF+'oak_n.webp',.26,.75,1,.5),
('steel',CF+'steel_c.webp',CF+'steel_n.webp',CF+'steel_r.webp',1,0,.8),
('plaster',CF+'plaster_c.webp',CF+'plaster_n.webp',.9,1.5,0,1),
('asphalt',BT+'asphalt_c.webp',BT+'asphalt_n.webp',.92,.8,.4,1),
('grass',NT+'grass_c.webp',NT+'grass_n.webp',.9,1,1,1),
('dirt',PT+'g_dirt_c.webp',PT+'g_dirt_n.webp',.95,1,1,1)]
SMALL=[('corr',BT+'corrug_c.webp',BT+'corrug_n.webp',.5,.55,.45,1),('rust',BT+'rust_c.webp',BT+'rust_n.webp',.75,1,1,1),('linen',CT+'canvas_a.jpg',CT+'canvas_n.jpg',.92,.9,0,1),('wool',BT+'wool_c.webp',BT+'wool_n.webp',.96,1.2,0,1),('ceil',BT+'ceil_c.webp',BT+'ceil_n.webp',.95,1,.7,1),('subway',BT+'subway_c.webp',BT+'subway_n.webp',.22,.8,.3,1),('plate',BT+'plate_c.webp',BT+'plate_n.webp',.45,.8,0,1),('leather',BT+'leather_c.webp',BT+'leather_n.webp',.5,1,0,1),('wood',SH+'oak_c.webp',SH+'oak_n.webp',.55,1,1,1),('rubber',None,None,.9,1,0,1),('galv',CT+'bare_a.jpg',CT+'bare_n.jpg',.5,.9,.5,1),('deck',PT+'deck_c.webp',PT+'deck_n.webp',.8,1,.8,1)]
def go(L,S,pre,out):
    for i,q in enumerate(L):
        n,c,nm,r,keep,hue,st=q[:7]
        a=rd(c,S) if c else np.clip(.5+.5*cv2.GaussianBlur(rng.normal(size=(S,S)).astype(np.float32),(0,0),1.3)[...,None]*1.6,0,1).repeat(3,2)*.8+.1
        lin=a**2.2;L_=lin@np.array([.2126,.7152,.0722],np.float32)
        lo=cv2.GaussianBlur(np.tile(L_,(3,3)),(0,0),S*.16)[S:2*S,S:2*S];L_=L_/lo*L_.mean()  # level out slow drift so that tiling does not show
        k=np.clip(1+keep*(L_/L_.mean()-1),.08,2.);col=lin/np.maximum(lin@np.array([.2126,.7152,.0722],np.float32),1e-4)[...,None];mh=np.median(col.reshape(-1,3),0);col=mix=(col*hue+(1-hue)*1.)
        o=np.clip(k[...,None]*.42*col,0,1)
        if nm: N=rd(nm,S)[...,:2]*2-1
        else: g=cv2.GaussianBlur(L_/L_.mean(),(0,0),1.);N=np.dstack([-cv2.Sobel(g,cv2.CV_32F,1,0),cv2.Sobel(g,cv2.CV_32F,0,1)])*(.9 if n=='rubber' else .12)
        N=np.clip(N*st,-1,1);R=rd(r,S,'L') if isinstance(r,str) else np.clip(r+(.18*(1-k)*.8) if n not in('steel',) else r,.05,1)
        if n=='steel': R=np.clip(R*.0+.30+.10*(L_/L_.mean()-1)*3,.16,.6)
        if n=='concrete': R=np.clip(.62+(R-R.mean())*.9,.3,1)
        if n=='block': R=np.clip(.52+(R-R.mean())*.8+.10*(1-k),.3,.95)
        if n=='vct': # twelve inch tiles, eight across, with wax worn in lanes and a little speckle
            y,x=np.mgrid[0:S,0:S];t=S//4;tid=rng.random((4,4));e=np.minimum(np.minimum(x%t,t-1-x%t),np.minimum(y%t,t-1-y%t));sp=(cv2.GaussianBlur(rng.normal(size=(S,S)).astype(np.float32),(0,0),1.1)*3);ch=np.where(sp>1.55,.80,1)*np.where(sp<-1.6,1.16,1);k2=k*(.93+.14*tid[y//t,x//t])*ch;j=np.clip(1-e/1.4,0,1);k2=k2*(1-.45*j);o=np.clip(k2[...,None]*.42,0,1).repeat(3,2);h=cv2.GaussianBlur((1-j).astype(np.float32),(0,0),.8);tl=np.stack([(rng.random((4,4))-.5)[y//t,x//t],(rng.random((4,4))-.5)[y//t,x//t]],-1)*.014;N=np.dstack([-cv2.Sobel(h,cv2.CV_32F,1,0),cv2.Sobel(h,cv2.CV_32F,0,1)])*.22+tl;R=np.clip(.20+.10*(1-k)+.4*j+cv2.GaussianBlur(rng.normal(size=(S,S)).astype(np.float32),(0,0),14)*1.2,.10,.8)
        if n=='gym': R=np.clip(R,.18,.6)
        Image.fromarray((np.clip(o,0,1)**(1/2.2)*255+.5).astype(np.uint8)).save(f'{out}/{pre}{i:02d}c.webp',quality=88 if S>600 else 86,method=6)
        Image.fromarray((np.clip(np.dstack([N*.5+.5,R]),0,1)*255+.5).astype(np.uint8)).save(f'{out}/{pre}{i:02d}n.webp',quality=86,method=6,use_sharp_yuv=True)
        print(n,os.path.getsize(f'{out}/{pre}{i:02d}c.webp')//1024,os.path.getsize(f'{out}/{pre}{i:02d}n.webp')//1024,'R',R.mean() if hasattr(R,'mean') else R,end=' | ')
os.makedirs('o',exist_ok=True);go(BIG,1024,'a','o');go(SMALL,512,'b','o');print()
import glob;pack(G+'doing-time-4k/gfx/surf.pack',sorted(glob.glob('o/*.webp')))
