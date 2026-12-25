# DoingTime 4K: the skin, cloth and hair sheets the people are drawn with, repacked from CC0 MakeHuman textures.
import os,sys,json
from people4k import *
from PIL import Image
OUT='sheets';os.makedirs(OUT,exist_ok=True)
rd=lambda n:cv2.cvtColor(cv2.imread(AS+'textures/'+n),cv2.COLOR_BGR2RGB).astype(np.float32)/255
def wr(n,a,q=86): Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(f'{OUT}/{n}.webp',quality=q,method=6,use_sharp_yuv=True);print(n,os.path.getsize(f'{OUT}/{n}.webp')//1024,'KB')
SK=['young_caucasian_male','young_caucasian_male2','middleage_caucasian_male','old_caucasian_male','young_african_male','middleage_african_male','old_african_male','young_asian_male','middleage_asian_male','young_caucasian_female2','middleage_african_female','middleage_caucasian_female']
def skins():
    info=[]
    for i,s in enumerate(SK):
        a=rd(f'skin_{s}_bare.jpg');o=skin_sheet(a);f=o[430:640,690:800].reshape(-1,3)**2.2;info.append([round(float(x),4) for x in np.median(f,0)]);wr(f'skin{i:02d}',o,95)
    json.dump(info,open(OUT+'/skins.json','w'))
def eyes():
    o=np.zeros((1024,1024,3),np.float32)
    for i,n in enumerate(['darkbrown','brown','lightblue','grey']): o[(i//2)*512:(i//2)*512+512,(i%2)*512:(i%2)*512+512]=cv2.resize(rd(f'eyes_{n}.png')[...,:3],(512,512),interpolation=cv2.INTER_AREA)
    wr('skin12',o,90)
def cloth():
    rng=np.random.default_rng(4);y,x=np.mgrid[0:1024,0:1024].astype(np.float32)
    def bld(i,nm,jeans=None,st=1.,weave=.05,lumf=None,tw=1):
        n=cv2.resize(rd(nm),(1024,1024),interpolation=cv2.INTER_AREA)*2-1 if nm else np.dstack([np.zeros((1024,1024,2),np.float32),np.ones((1024,1024,1),np.float32)])
        bad=(n[...,2]<.2);n[bad]=[0,0,1];nx,ny=n[...,0]*st,n[...,1]*st;nx=cv2.GaussianBlur(nx,(0,0),.7);ny=cv2.GaussianBlur(ny,(0,0),.7)
        cv=cv2.Sobel(cv2.GaussianBlur(nx,(0,0),2.2),cv2.CV_32F,1,0)-cv2.Sobel(cv2.GaussianBlur(ny,(0,0),2.2),cv2.CV_32F,0,1);cv=np.clip(-cv*.9,-.30,.16)
        L=.80+cv+cv2.GaussianBlur(rng.normal(size=(1024,1024)).astype(np.float32),(0,0),24)*1.1+cv2.GaussianBlur(rng.normal(size=(1024,1024)).astype(np.float32),(0,0),1)*.05
        if tw: wv=np.sin((x+y)*np.pi/2.0)*np.sin((x-y)*np.pi/4.);L=L*(1+weave*wv)
        if jeans: j=cv2.resize(rd(jeans[0]),(1024,1024),interpolation=cv2.INTER_AREA)@np.array([.3,.6,.1],np.float32);m=jeans[1](x/1024,y/1024);k=j/max(1e-3,np.median(j[m]));L=np.where(m,np.clip(k*.62,0,1.1),L)
        if lumf is not None: L=lumf
        wr(f'cloth{i:02d}',np.dstack([L,nx*.5+.5,ny*.5+.5]),88)
    bld(0,'outfit_male_casualsuit06_normal.jpg',st=1.25)
    bld(1,'outfit_male_casualsuit03_normal.jpg',st=1.0)
    bld(2,'outfit_female_casualsuit01_normal.jpg',('outfit_female_casualsuit01.jpg',lambda x,y:(y>.42)&(x<.75)))
    bld(3,'outfit_male_casualsuit04_normal.jpg',('outfit_male_casualsuit02.jpg',lambda x,y:(y>.41)&(x<.77)))
    bld(4,'outfit_male_casualsuit01_normal.jpg',('outfit_male_casualsuit01.jpg',lambda x,y:(x>.36)&(x<.72)))
    def shoe(i,n,lo,hi,desat):
        a=cv2.resize(rd(n),(1024,1024),interpolation=cv2.INTER_AREA);L=a@np.array([.35,.5,.15],np.float32);k=np.percentile(L[L>.03],70);L=np.clip(L/k*hi,lo,1.);g=cv2.GaussianBlur(L,(0,0),1.2);nx=-cv2.Sobel(g,cv2.CV_32F,1,0)*1.4;ny=cv2.Sobel(g,cv2.CV_32F,0,1)*1.4;wr(f'cloth{i:02d}',np.dstack([L,np.clip(nx,-1,1)*.5+.5,np.clip(ny,-1,1)*.5+.5]),88)
    shoe(5,'outfit_shoes02.jpg',.3,.74,1);shoe(6,'outfit_shoes04.jpg',.25,.6,1)
def hair():
    for i,n in enumerate(HAIRS):
        f=[q for q in(f'hair_{n}.png',f'hair_{n}.jpg') if os.path.exists(AS+'textures/'+q)][0];im=np.asarray(Image.open(AS+'textures/'+f).convert('RGBA'),np.float32)/255;im=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_AREA);al=im[...,3];L=im[...,:3]@np.array([.35,.5,.15],np.float32);m=np.average(L,weights=al+1e-4);L=np.clip(L/max(m,.01)*.5,0,1)
        # spread the colour past the edge so that no dark rim shows
        w=al.copy();b=L*w
        for q in(2,6,18): b+=cv2.GaussianBlur(L*al,(0,0),q)*.03;w+=cv2.GaussianBlur(al,(0,0),q)*.03
        L=b/np.maximum(w,1e-4);wr(f'hair{i:02d}',np.dstack([L,al,al*0]),88)
    # painted strands: cards for the mohawk, ropes for locs and braids
    R=np.random.default_rng(7);S=1024;L=np.zeros((S,S),np.float32);A=np.zeros((S,S),np.float32)
    for k in range(2600):
        x=R.uniform(0,512);top=R.uniform(0,.35)**1.3*S;w=R.uniform(.8,2.2);am=R.uniform(2,16);ph=R.uniform(0,6);v=R.uniform(.25,.85);ys=np.arange(int(top),S,6);xs=x+np.sin(ys/S*3+ph)*am*(1-ys/S);p=np.stack([xs,ys],1).astype(np.int32)
        cv2.polylines(L,[p],False,float(v),max(1,int(w)),cv2.LINE_AA);cv2.polylines(A,[p],False,1.,max(1,int(w)),cv2.LINE_AA)
    y,x=np.mgrid[0:S,0:S].astype(np.float32);t=np.sin((y*.10+np.abs(((x-512)%64)-32)*.16)*1.0)*.5+.5;rope=.22+.45*t+.2*R.random((S,S)).astype(np.float32);L[:,512:]=rope[:,512:];A[:,512:]=1;wr('hair10',np.dstack([L,A,A*0]),88)
    c=dict(CAST['m0']);c['hair']=None;parts,Jn,eyes=build(c);p=[p for p in parts if p.kind=='skin'][0];b=p;E=np.mean(eyes,0);F=b.F;rg=region(b.uv[F[...,1]].mean(1));at=[];uv=[]
    P0=b.v[F[...,0]];u=np.stack([np.stack([skin_uv(b.uv[F[:,j,1]],rg)[:,0],skin_uv(b.uv[F[:,j,1]],rg)[:,1]],1) for j in range(3)],1)*S
    out=np.zeros((S,S,3),np.float32);mk=np.zeros((S,S),np.uint8);C_.raster(len(F),np.ascontiguousarray(u.reshape(-1,6),np.float32),np.ascontiguousarray(P0,np.float32),3,S,S,out,mk);m=mk>0;q=out[m].astype(np.float64);y=q[:,1];z=q[:,2];x=q[:,0];ey=E[1];n1=fbm(q,60,3,seed=2);n2=fbm(q,420,2,(1,.35,1),seed=3)
    jaw=ss(ey-.034,ey-.060,y+.45*np.maximum(0,.02-np.abs(x))-.10*np.abs(x)+.006*(n1-.5))*ss(ey-.180,ey-.128,y+.02*(n1-.5))*ss(Jn['head'][2]+.055,Jn['head'][2]+.02,z);lips=np.exp(-((x/.026)**2+((y-(ey-.079))/.0085)**2));beard=np.clip(jaw*(1-lips*1.15),0,1)*(.55+.9*n2)
    hl=ey+.052+.010*np.cos(x*40)-np.maximum(0,z-Jn['head'][2]+.02)*.55-ss(.045,.075,np.abs(x))*.018;side=ss(Jn['head'][2]+.03,Jn['head'][2]-.0,z)*ss(.05,.07,np.abs(x))
    scalp=ss(-.004,.012,y-hl+.010*(n1-.5))*(.55+.9*n2);scalp=np.maximum(scalp,ss(Jn['head'][2]-.005,Jn['head'][2]+.03,z)*ss(ey-.075,ey-.045,y+.01*(n1-.5))*(np.abs(x)<.085)*(.55+.9*n2)*(1-0*side))
    # tattoos on the forearms and the neck, drawn as simple marks
    im=Image.new('L',(S,S),0);d=ImageDraw.Draw(im);R2=random.Random(5)
    for X0,Y0 in((0,0),(0,240)):
        for k in range(26):
            cx,cy=X0+R2.uniform(150,380),Y0+R2.uniform(40,205);t=R2.randrange(5);r=R2.uniform(10,24)
            if t==0: d.polygon([(cx+r*math.cos(a*math.pi/5-1.57)*(1 if a%2==0 else .42),cy+r*math.sin(a*math.pi/5-1.57)*(1 if a%2==0 else .42)) for a in range(10)],outline=230)
            elif t==1: d.arc([cx-r,cy-r,cx+r,cy+r],0,360,fill=220,width=3);d.line([cx-r,cy,cx+r,cy],fill=220,width=2)
            elif t==2:
                for j in range(4): d.line([cx-r,cy-r+j*7,cx+r,cy-r*.4+j*7],fill=200,width=3)
            elif t==3: d.line([cx,cy-r*1.3,cx,cy+r*1.3],fill=230,width=5);d.line([cx-r*.8,cy-r*.5,cx+r*.8,cy-r*.5],fill=230,width=5)
            else: d.text((cx-r,cy-8),R2.choice(['MOM','1986','TIME','LUCK','304']),fill=230,font=ImageFont.truetype(FNT,int(r*.95)))
    T=cv2.GaussianBlur(np.asarray(im,np.float32)/255,(0,0),1.1);M=np.zeros((S,S,3),np.float32);M[m,0]=np.clip(beard,0,1);M[m,1]=np.clip(scalp,0,1);M[...,2]=T;k=np.ones((3,3),np.uint8)
    for _ in range(5): e=(cv2.dilate(mk,k)>0)&(mk==0);bl=cv2.blur(M,(3,3))*9/np.maximum(cv2.blur((mk>0).astype(np.float32),(3,3))[...,None]*9,1);M[e]=bl[e];mk[e]=1
    wr('hair11',M,90)
    for nm,i in(('eyebrow001',0),('eyebrow003',1),('eyebrow004',2),('eyebrow006',3)): pass
    o=np.zeros((S,S,3),np.float32)
    for i,nm in enumerate(['eyebrows_eyebrow001','eyebrows_eyebrow003','eyebrows_eyebrow004','eyelashes_eyelashes01']):
        im=np.asarray(Image.open(AS+f'textures/{nm}.png').convert('RGBA').resize((512,512),Image.LANCZOS),np.float32)/255;Y,X=(i//2)*512,(i%2)*512;o[Y:Y+512,X:X+512,0]=.5+(im[...,:3].mean(-1)-.2)*.5;o[Y:Y+512,X:X+512,1]=im[...,3]
    wr('hair12',o,92)
if __name__=='__main__':
    for f in(sys.argv[1:] or ['skins','eyes','cloth','hair']): globals()[f]()
