import sys
from human import *
import anim;from mocap import qvec,qmul,qrot
rng=np.random.default_rng(3)
V=BV.copy()
target('macrodetails/caucasian-male-young',.7,V);target('macrodetails/african-male-young',.3,V)
target('macrodetails/universal-male-young-averagemuscle-averageweight',.55,V);target('macrodetails/universal-male-young-maxmuscle-averageweight',.45,V)
import glob
for t,w in [('nose/nose-hump-incr',.35),('chin/chin-width-incr',.3),('cheek/l-cheek-bones-incr',.4),('cheek/r-cheek-bones-incr',.4),('head/head-rectangular',.35),('eyebrows/eyebrows-trans-down',.3)]:
    if os.path.exists(MH+'targets/'+t+'.target'): target(t,w,V)
    else: print('no target',t)
J=joints(V);V=curl_fingers(V,J)
H={b[0]:J[SK['bones'][b[2]]['head']]*.1 for b in BONES}
foot0=V[[i for g,f in BF if g=='body' for i,_ in f]][:,1].min()*.1
sc=1.76/((V[[i for g,f in BF if g=='body' for i,_ in f]][:,1].max()*.1)-foot0);print('height scale',sc)
suit=proxy('proxies/clothes/male_casualsuit05/male_casualsuit05.json');shoe=proxy('proxies/clothes/shoes01/shoes01.json');hair=proxy('proxies/hair/short02/short02.json');eye=proxy('proxies/eyes/HighPolyEyes/HighPolyEyes.json');brow=proxy('proxies/eyebrows/eyebrow006/eyebrow006.json');lash=proxy('proxies/eyelashes/Eyelashes01/Eyelashes01.json')
parts=[];body=[f for g,f in BF if g=='body']
# skin: only head, neck and hands are ever visible
keep=BW[:,[BI['head'],BI['neck'],BI['handL'],BI['handR']]].sum(1)+.45*BW[:,[BI['chest'],BI['foreL'],BI['foreR']]].sum(1)
parts.append(Part('skin',V,BW,BT,[f for f in body if min(keep[i] for i,_ in f)>.32],'skin'))
SP,SW=fit(suit,V);HP,HW=fit(shoe,V)
# split the suit by its texture islands: jacket, shirt, trousers
im=np.asarray(Image.open('tx/jacket.png').convert('RGB').resize((512,512))).astype(int)
def kind(f):
    u=np.mean([suit['uv'][b] for _,b in f],0);x,y=int(np.clip(u[0],0,.999)*512),int(np.clip(1-u[1],0,.999)*512)
    if y>285 and x<310: return 'trousers'
    p=im[max(0,y-3):y+4,max(0,x-3):x+4].reshape(-1,3).mean(0);return 'shirt' if p[0]>p[1]+16 else 'jacket'
K=[kind(f) for f in suit['faces']]
for k in('jacket','shirt','trousers'): parts.append(Part(k,SP,SW,suit['uv'],[f for f,q in zip(suit['faces'],K) if q==k],k));print(k,K.count(k))
parts.append(Part('shoe',HP,HW,shoe['uv'],shoe['faces'],'shoe'))
def sweep(name,rings,Wf,mat,ur=1,vr=1,closed=True,cap=False):
    # rings: array [n][m][3] of points; Wf(point)->weights
    n,m=rings.shape[:2];P=rings.reshape(-1,3);UV=np.array([[j/(m if closed else m-1)*ur,i/(n-1)*vr] for i in range(n) for j in range(m+(1 if closed else 0))]);F=[]
    mm=m+(1 if closed else 0)
    for i in range(n-1):
        for j in range(m if closed else m-1):
            a=i*m+j;b=i*m+(j+1)%m;F.append([(a,i*mm+j),(b,i*mm+j+1),(b+m,(i+1)*mm+j+1),(a+m,(i+1)*mm+j)])
    return Part(name,P,Wf(P),UV,F,mat)
def nearw(P,src=V,W=BW,ids=None,k=6):
    ids=np.arange(len(src)) if ids is None else ids;o=[]
    for p in P:
        d=((src[ids]-p)**2).sum(1);j=np.argsort(d)[:k];w=1/(d[j]+.01);o.append((W[ids[j]]*w[:,None]).sum(0)/w.sum())
    return np.array(o)
bid=np.array(sorted({i for f in body for i,_ in f}))
# tall boot shafts: rings around each calf, outside the trouser cloth
tv=np.array(sorted({i for f,q in zip(suit['faces'],K) if q=='trousers' for i,_ in f}))
for s in 'LR':
    a=H['footL' if s=='L' else 'footR']*10;b=H['shinL' if s=='L' else 'shinR']*10;R=[];n=9;m=28
    top=.86
    for i in range(n+3):
        t=min(1,i/(n-1));c=a+(b-a)*(t*top-.02);
        if i>=n: c=a+(b-a)*(top-.02-(i-n+1)*.035)
        sl=SP[tv];sl=sl[(np.abs(sl[:,1]-c[1])<.55)&(np.sign(sl[:,0])==np.sign(c[0]))];ring=[]
        for j in range(m):
            th=-j/m*2*np.pi;d=np.array([np.cos(th),0,np.sin(th)]);r=.52
            if len(sl): q=(sl-c)@d;o=np.linalg.norm((sl-c)-q[:,None]*d,axis=1);r=max(r,(q[o<.35]).max() if (o<.35).any() else r)
            r=min(r,.98)
            r+=.07+.035*np.sin(t*21)*(t<.35)+(.05 if t>.97 and i<n else 0)-(.10*(i-n+1) if i>=n else 0);ring.append(c+d*r)
        R.append(ring)
    R=np.array(R);R=(np.roll(R,1,1)+R*2+np.roll(R,-1,1))/4;R=R[:,::1]
    f=nearw;parts.append(sweep('boot'+s,R,lambda P:nearw(P,ids=bid),'boot',2,2))
# coat skirt: a flared panel from the waist to the knee, open at the front, hung off the hips and thighs
jv=np.array(sorted({i for f,q in zip(suit['faces'],K) if q=='jacket' for i,_ in f}))
hem=SP[jv][:,1].min();y0=hem+.55;kn=H['shinL'][1]*10+.1;R=[];n=13;m=41
for i in range(n):
    t=i/(n-1);y=y0+(kn-y0)*t;ring=[]
    for j in range(m):
        th=np.radians(24+(312)*j/(m-1));d=np.array([np.sin(th),0,np.cos(th)]) # 0 = front
        ref=np.vstack([SP[jv][np.abs(SP[jv][:,1]-max(y,hem+.2))<.5],SP[tv][np.abs(SP[tv][:,1]-y)<.6]]);c=np.array([0,y,.05]);q=(ref-c)@d;o=np.linalg.norm(((ref-c)-q[:,None]*d)*[1,0,1],axis=1);r=(q[o<.5]).max() if (o<.5).any() else 1.4
        r=max(r+.16,1.2)+t*.68+t*.13*np.sin(j*1.15+1)+.05*np.sin(j*2.7)*t;ring.append(c+d*r)
    R.append(ring)
R=np.array(R);R[1:]=(R[:-1]+R[1:]*2)/3;S0=(np.roll(R,1,1)+2*R+np.roll(R,-1,1))/4;S0[:,0]=R[:,0];S0[:,-1]=R[:,-1];R=S0
def skw(P):
    W=np.zeros((len(P),len(BONES)))
    for i,p in enumerate(P):
        t=np.clip((y0-p[1])/(y0-kn),0,1);sd=np.clip(p[0]/1.1,-1,1);l=.5+.5*np.sin(sd*np.pi/2);k=min(.9,t*1.5);W[i,BI['hips']]=1-k;W[i,BI['thighL']]=k*l;W[i,BI['thighR']]=k*(1-l)
    return W
parts.append(sweep('skirt',R,skw,'coat',4,1,closed=False))
# scarf: two loose loops around the neck
nk=(H['neck']*10+H['head']*10)/2;R=[];n=72;m=14
for i in range(n+1):
    a=i/n*2*np.pi*2;lp=i/n;c=np.array([H['neck'][0]*10,H['neck'][1]*10+.12+.42*lp+.07*np.sin(a*1.5+1),H['neck'][2]*10+.12]);r=.86+.07*np.sin(a*2.3)-.1*lp;d=np.array([np.sin(a),0,np.cos(a)]);ctr=c+d*r*np.array([1.02,1,.98])+np.array([0,-.22*np.cos(a),0]);ring=[]
    for j in range(m):
        b=j/m*2*np.pi;w=.21+.045*np.sin(b*3+a*2)+.02*np.sin(a*11+b*2);ring.append(ctr+d*np.cos(b)*w*.8+np.array([0,1,0])*np.sin(b)*w*1.25)
    R.append(ring)
def nw(P):
    W=np.zeros((len(P),len(BONES)));t=np.clip((P[:,1]-H['neck'][1]*10)/.9,0,1);W[:,BI['chest']]=1-t*.7;W[:,BI['neck']]=t*.7;return W
parts.append(sweep('scarf',np.array(R),nw,'scarf',.8,9))
R=[];
for i in range(11):
    t=i/10;c=np.array([-.55-.12*t,H['neck'][1]*10-.1-2.5*t,-1.02-.25*np.sin(t*2.2)+ .1*np.sin(t*7)]);R.append([c+np.array([x*(.34+.05*t),0,z*.05+.05*np.sin(x*3+t*4)]) for x,z in [(-1,0),(-.5,1),(0,1.4),(.5,1),(1,0),(.5,-1),(0,-1.2),(-.5,-1)]])
parts.append(sweep('scarftail',np.array(R),lambda P:nearw(P,ids=bid)*0+np.eye(len(BONES))[BI['chest']],'scarf',.5,2))
# leather straps over the shoulders and a chest buckle strap, laid on the jacket
JT=np.array(tri([[c[0] for c in f] for f,q in zip(suit['faces'],K) if q!='trousers']))
A,B_,C_=SP[JT[:,0]],SP[JT[:,1]],SP[JT[:,2]]
def cast(o,d):
    e1=B_-A;e2=C_-A;p=np.cross(d,e2);det=(e1*p).sum(1);det=np.where(np.abs(det)<1e-9,1e-9,det);s=o-A;u=(s*p).sum(1)/det;q=np.cross(s,e1);v=(d*q).sum(1)/det;t=(e2*q).sum(1)/det;h=(u>=-1e-3)&(v>=-1e-3)&(u+v<=1.001)&(t>0);return t[h].max() if h.any() else None
def strap(name,ctr,dirs,side,w,W=None,lift=.1):
    pts=[]
    for c,d in zip(ctr,dirs):
        t=cast(c,d);pts.append(None if t is None else c+d*(t+lift))
    pts=[p for p in pts if p is not None];P=np.array(pts);P=np.vstack([P[:1],(P[:-2]+2*P[1:-1]+P[2:])/4,P[-1:]]);R=[]
    for i,p in enumerate(P):
        tg=P[min(i+1,len(P)-1)]-P[max(i-1,0)];tg/=np.linalg.norm(tg);s=side-tg*(side@tg);s/=np.linalg.norm(s);n_=np.cross(tg,s);n_*=np.sign(n_@dirs[min(i,len(dirs)-1)]) or 1
        R.append([p-s*w,p-s*w+n_*.05,p+s*w+n_*.05,p+s*w])
    return sweep(name,np.array(R),lambda P:nearw(P,SP,SW,jv,4),'leather',.5,len(P)*.12)
ch=H['chest']*10;cy=ch[1]-.3
for s,x in(('L',.95),('R',-.95)):
    an=np.radians(np.linspace(-38,218,30));dirs=[np.array([0,np.sin(a),np.cos(a)]) for a in an];parts.append(strap('strap'+s,[np.array([x*(1-.12*np.cos(a)),cy,0]) for a in an],dirs,np.array([1.,0,0]),.17))
an=np.radians(np.linspace(-60,60,18));parts.append(strap('strapc',[np.array([0,ch[1]+.05,0])]*18,[np.array([np.sin(a),-.12,np.cos(a)]) for a in an],np.array([0,1.,0]),.12,lift=.1))
yb=y0+.05;an=np.radians(np.linspace(0,360,40));parts.append(strap('belt',[np.array([0,yb,0])]*40,[np.array([np.sin(a),0,np.cos(a)]) for a in an],np.array([0,1.,0]),.22,lift=.2))
EP,EW=fit(eye,V);parts.append(Part('eye',EP,EW,eye['uv'],eye['faces'],'eye'))
QP,QW=fit(hair,V);parts.append(Part('hair',QP,QW,hair['uv'],hair['faces'],'hair'))
QP,QW=fit(brow,V);parts.append(Part('brow',QP,QW,brow['uv'],brow['faces'],'brow'));QP,QW=fit(lash,V);parts.append(Part('lash',QP,QW,lash['uv'],lash['faces'],'lash'))
# ---------- textures
def load(p,s,m='RGB'): return Image.open(p).convert(m).resize((s,s),Image.LANCZOS)
RAW='src/raw/'
def tiled(n,k,s,r,m='RGB'): t=np.asarray(load(RAW+n+'_1K_'+k+'.jpg',s//r,m)).astype(float)/255;return np.tile(t,(r,r) if t.ndim==2 else (r,r,1))
S=2048
ao=np.asarray(load('tx/jacket_ao.png',S,'L')).astype(float)/255;ao=np.where(ao<.04,.55,ao)
jd=np.asarray(load('tx/jacket.png',S)).astype(float)/255;jl=jd.mean(2)
from PIL import ImageFilter
def hp(a,r): b=np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(float)/255;return a-b
cv=tiled('Fabric028','c',S,8).mean(2);cv=cv/cv.mean();tw=tiled('Fabric012','c',S,8).mean(2);tw=tw/tw.mean()
def noise(s,c,o=5,seed=0):
    r=np.random.default_rng(seed);a=np.zeros((s,s));k=1
    for i in range(o):
        n=c<<i;g=r.random((n,n)).astype(np.float32);a+=np.asarray(Image.fromarray(np.pad(g,((0,1),(0,1)),'wrap')).resize((s+s//n,s+s//n),Image.BICUBIC))[:s,:s]*k;k*=.55
    return (a-a.min())/(a.max()-a.min())
gr=noise(S,4,6,1);gr2=noise(S,10,5,2);seam=hp(jl,10)
wear=np.clip((gr-.5)*1.6,-.6,.7)
ochre=np.array([.225,.155,.082]);dirt=np.array([.13,.095,.06]);J_=ochre*((.78+.5*wear+5*seam)*cv**.8)[...,None];J_=J_+(dirt-J_)*np.clip((gr2-.52)*2.2,0,.65)[...,None];J_*=(.42+.58*ao**.8)[...,None]
wool=np.array([.075,.08,.095]);Tr=wool*((1+.5*wear+3*seam)*tw)[...,None];Tr=Tr+(np.array([.15,.12,.09])-Tr)*np.clip((gr2-.5)*1.5,0,.5)[...,None];Tr*=(.4+.6*ao**.8)[...,None]
linen=np.array([.42,.36,.27]);Sh=linen*((.85+.4*wear)*tw)[...,None]*(.35+.65*ao)[...,None]
yy,xx=np.mgrid[0:S,0:S]/S;hue=jd[...,0]-jd[...,1];isT=((yy>.555)&(xx<.61));isS=(hue>.06)&~isT
isS=np.asarray(Image.fromarray((isS*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3))).astype(float)/255
C=J_*(1-isS[...,None])+Sh*isS[...,None];C[isT]=Tr[isT]
srgb=lambda a:Image.fromarray((np.clip(a,0,1)**(1/2.2)*255).astype(np.uint8))
def nrm(base,det,k):
    a=base*2-1;b=det*2-1;n=np.dstack([a[...,0]+b[...,0]*k,a[...,1]+b[...,1]*k,np.maximum(a[...,2],.3)]);n/=np.linalg.norm(n,axis=2,keepdims=True);return Image.fromarray(((n*.5+.5)*255).astype(np.uint8))
jn=np.asarray(load('tx/jacket_n.png',S)).astype(float)/255;SN=nrm(jn,tiled('Fabric028','n',S,8),.55)
def orm(ao_,r,m,s=1024): a=np.dstack([np.broadcast_to(x,(S,S)) for x in(ao_,r,m)]);return Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).resize((s,s),Image.LANCZOS)
Sorm=orm(.3+.7*ao,np.clip(.74+.2*gr2-.1*(gr>.6),0,1),0*ao)
cn=tiled('Fabric028','n',1024,4);cc=tiled('Fabric028','c',1024,4).mean(2);cc/=cc.mean();g1=noise(1024,4,6,5);g2=noise(1024,8,5,7);w1=np.clip((g1-.5)*1.6,-.6,.7);yy1=np.mgrid[0:1024,0:1024][0]/1024
K_=ochre*((.72+.5*w1)*cc**.8)[...,None];K_=K_+(dirt-K_)*(np.clip((g2-.45)*1.2,0,.22)+np.clip((yy1-.62)*1.5+(g2-.5)*.8,0,.6))[...,None]
Lc=tiled('Leather001','c',1024,2);Lc=(Lc**2.2)*np.array([.62,.5,.42])*(.55+.7*g1)[...,None];Ln=tiled('Leather001','n',1024,2);Lr=tiled('Leather001','r',1024,2,'L')
sh=(np.asarray(load('tx/shoe.png',1024)).astype(float)/255)**2.2;sh=sh*np.array([.24,.25,.26])*(.55+.6*g1)[...,None]
wc=tiled('Fabric016','c',1024,4).mean(2);wc/=wc.mean();teal=np.array([.028,.085,.085]);sc_=teal*((.8+.6*w1)*wc)[...,None];
sk=(np.asarray(load('tx/skin.png',2048)).astype(float)/255)**2.2;pn=noise(2048,96,4,9);pb=noise(2048,8,5,4);sk=sk*np.array([.74,.62,.54])*(.82+.22*pn+.22*pb)[...,None];
face=np.clip((xx-.66)*8,0,1)*np.clip((.94-yy)*20,0,1);chin=np.exp(-(((xx-.955)/.045)**2+((yy-.755*.665-.0)/.11)**2)*0)
sk_n=np.asarray(Image.fromarray((pn*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))).astype(float)/255;gx=np.gradient(sk_n,axis=1)*5;gy=np.gradient(sk_n,axis=0)*5;nz=np.dstack([-gx,-gy,np.ones_like(gx)]);nz/=np.linalg.norm(nz,axis=2,keepdims=True);SKN=Image.fromarray(((nz*.5+.5)*255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS)
hi=Image.open('tx/hair.png').convert('RGBA');ha=np.asarray(hi).astype(float)/255;hc=(ha[...,:3]**2.2);hc=hc/hc[ha[...,3]>.5].mean(0)*np.array([.055,.034,.019]);hai=np.dstack([np.clip(hc,0,1)**(1/2.2),np.clip(ha[...,3]*1.25,0,1)]);HI=Image.fromarray((hai*255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS)
g=GLB();H1={k:(v-np.array([0,foot0,0])) for k,v in H.items()}
def shift(p): p.P=p.P-np.array([0,foot0*10,0]);return p
mats={}
def mat(name,**k): g.j['materials'].append(dict(name=name,**k));mats[name]=len(g.j['materials'])-1
def pbr(c,n=None,o=None,r=1.,m=0.,ns=1.,**k):
    d=dict(pbrMetallicRoughness=dict(baseColorTexture=dict(index=c),roughnessFactor=r,metallicFactor=m),**k)
    if n is not None: d['normalTexture']=dict(index=n,scale=ns)
    if o is not None: d['pbrMetallicRoughness']['metallicRoughnessTexture']=dict(index=o);d['occlusionTexture']=dict(index=o)
    return d
tS=g.tex(srgb(C),84);tN=g.tex(SN.resize((1536,1536),Image.LANCZOS),88,'JPEG');tO=g.tex(Sorm,84,'JPEG')
for k in('jacket','shirt','trousers'): mat(k,**pbr(tS,tN,tO,ns=1.1))
tC=g.tex(srgb(K_),84);tCn=g.tex(nrm(np.full((1024,1024,3),[.5,.5,1.]),cn,.8),86,'JPEG');mat('coat',**pbr(tC,tCn,r=.82,doubleSided=True))
tL=g.tex(srgb(Lc),84);tLn=g.tex(Image.fromarray((Ln*255).astype(np.uint8)),86,'JPEG');tLr=g.tex(Image.fromarray((np.dstack([np.ones_like(Lr),np.clip(Lr*.85+.1,0,1),0*Lr])*255).astype(np.uint8)),84,'JPEG')
mat('boot',**pbr(tL,tLn,tLr,ns=.9));mat('leather',**pbr(tL,tLn,tLr,doubleSided=True))
mat('shoe',**pbr(g.tex(srgb(sh),84),g.tex(load('tx/shoe_n.png',1024),86,'JPEG'),r=.62))
mat('scarf',**pbr(g.tex(srgb(sc_),84),g.tex(Image.fromarray((tiled('Fabric016','n',1024,4)*255).astype(np.uint8)),86,'JPEG'),r=.95,doubleSided=True))
mat('skin',**pbr(g.tex(srgb(sk),86),g.tex(SKN,86,'JPEG'),r=.58,ns=.5))
mat('eye',**pbr(g.tex(Image.open(PX+'proxies/eyes/HighPolyEyes/textures/brown_eye.png').convert('RGBA'),88),r=.12,alphaMode='BLEND'))
mat('hair',**pbr(g.tex(HI,86),r=.62,alphaMode='MASK',alphaCutoff=.42,doubleSided=True));mat('brow',**pbr(g.tex(Image.open(PX+'proxies/eyebrows/eyebrow006/textures/eyebrow006.png').convert('RGBA').resize((256,256))),r=.8,alphaMode='BLEND'));mat('lash',**pbr(g.tex(Image.open(PX+'proxies/eyelashes/Eyelashes01/textures/eyelashes01.png').convert('RGBA').resize((256,256))),r=.8,alphaMode='BLEND'))
add_skeleton(g,H1);nt=0
for p in parts: add_part(g,shift(p),mats[p.mat]);nt+=len(p.I)//3
print('triangles',nt)
import clips;clips.add(g,H1,'hero')
g.write('../../assets/hero.glb');print('MB',os.path.getsize('../../assets/hero.glb')/1e6)
json.dump({'chest':H1['chest'].tolist(),'scale':sc},open('hero_info.json','w'))
