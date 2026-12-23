# Shapes every Updraft player from the CC0 MakeHuman base mesh and packs them for the game.
import json,numpy as np,random,base64,sys,os
from functools import lru_cache
import trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
# pass the folder makehuman/data from github.com/makehumancommunity/makehuman
D=(sys.argv[1] if len(sys.argv)>1 else 'makehuman/makehuman/data')+'/';T=D+'targets/'
V=[];G={};cur=None
for l in open(D+'3dobjs/base.obj'):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='g': cur=p[1]
    elif p[0]=='f': G.setdefault(cur,[]).append([int(x.split('/')[0])-1 for x in p[1:]])
V=np.array(V);BODY=np.array(G['body']);NB=13380
@lru_cache(None)
def tgt(n):
    d=np.zeros_like(V)
    for l in open(T+n+'.target'):
        if l[0]!='#' and l.strip():
            a=l.split();d[int(a[0])]=[float(x) for x in a[1:4]]
    return d
def tri(v,lo,mid,hi): return {lo:max(0,1-2*v),mid:1-abs(2*v-1),hi:max(0,2*v-1)}
sk=json.load(open(D+'rigs/default.mhskel'));W=json.load(open(D+'rigs/default_weights.mhw'))['weights']
def J(v,n): return v[sk['joints'][n]].mean(0)
def H(v,b): return J(v,b+'____head')
# ---------- the sixteen players: sex, muscle, weight, ancestry mix, face ----------
P={'Juno':(0,.72,.42,(.8,.1,.1),1),'Tobe':(1,.95,.62,(1,0,0),2),'Marisol':(0,.7,.38,(.25,.25,.5),3),'Dex':(1,.88,.52,(0,.1,.9),4),
 'Ines':(0,.8,.42,(.5,.1,.4),5),'Wick':(1,.84,.46,(.9,0,.1),6),'Hana':(0,.68,.4,(0,.85,.15),7),'Otis':(1,.92,.6,(.95,.05,0),8),
 'Greta':(0,.95,.55,(0,0,1),9),'Rufus':(1,1,.72,(1,0,0),10),'Linnea':(0,.66,.36,(.45,.1,.45),11),'Teo':(1,.8,.45,(.2,.2,.6),12),
 'Zadie':(0,.78,.38,(.95,0,.05),13),'Anders':(1,.88,.5,(0,0,1),14),'Imogen':(0,.84,.42,(.7,.1,.2),15),'Cass':(1,.96,.55,(.95,0,.05),16)}
FACE=['nose/nose-scale-horiz','nose/nose-scale-vert','nose/nose-hump','nose/nose-point-width','chin/chin-width','chin/chin-height','chin/chin-prominent','mouth/mouth-scale-horiz','mouth/mouth-lowerlip-volume','mouth/mouth-upperlip-volume','forehead/forehead-scale-vert','head/head-fat','head/head-scale-depth']
PAIR=['cheek/{}-cheek-bones','cheek/{}-cheek-volume','eyes/{}-eye-height2','ears/{}-ear-scale']
def shape(sex,mus,wei,race,seed):
    g=['female','male'][sex];v=V.copy()
    for r,w in zip(('african','asian','caucasian'),race):
        if w: v+=w*tgt(f'macrodetails/{r}-{g}-young')
    M=tri(mus,'minmuscle','averagemuscle','maxmuscle');K=tri(wei,'minweight','averageweight','maxweight')
    for m,a in M.items():
        for k,b in K.items():
            if a*b>0:
                v+=a*b*tgt(f'macrodetails/universal-{g}-young-{m}-{k}');v+=.45*a*b*tgt(f'macrodetails/height/{g}-young-{m}-{k}-maxheight');v+=.6*a*b*tgt(f'macrodetails/proportions/{g}-young-{m}-{k}-idealproportions')
    R=random.Random(seed*977)
    for f in FACE:
        x=R.uniform(-.55,.55);v+=abs(x)*tgt(f+('-incr' if x>0 else '-decr'))
    for f in PAIR:
        x=R.uniform(-.5,.5)
        for s in 'lr': v+=abs(x)*tgt(f.format(s)+('-incr' if x>0 else '-decr'))
    hs=R.choice(['oval','round','rectangular','square','triangular','diamond']);v+=.35*tgt('head/head-'+hs);v+=.35*tgt('mouth/mouth-angles-up')
    v+=.25*tgt('neck/neck-scale-vert-incr')
    b=v[:NB];h=b[:,1].max()-b[:,1].min();s=1.97/h;v=(v-[0,b[:,1].min(),0])*s
    v[:,2]-=(J(v,'upperleg01.L____head')[2]);return firm(v)
def firm(v): # an even chest, as under a compression top, so jerseys hang cleanly
    global LB,CM
    if LB is None:
        from scipy.sparse import csr_matrix,diags
        F=BODY;a=np.concatenate([F[:,i] for i in range(4)]*2);c=np.concatenate([F[:,(i+1)%4] for i in range(4)]+[F[:,i-1] for i in range(4)]);A=csr_matrix((np.ones(len(a)),(a,c)),shape=(NB,NB));A.data[:]=1;LB=diags(1/np.asarray(A.sum(1)).ravel())@A
        m=np.zeros(NB)
        for b in('breast.L','breast.R'):
            w=np.array(W[b]);i=w[:,0].astype(int);k=i<NB;m[i[k]]=np.maximum(m[i[k]],(w[k,1]>.02))
        for _ in range(5): m=np.maximum(m,LB@m)
        CM=np.clip(m*1.6,0,1)[:,None]
    p=v[:NB];
    for _ in range(24): p=p+(LB@p-p)*.6*CM
    v[:NB]=p;return v
LB=CM=None
# ---------- bones ----------
NM=['hips','spine','chest','neck','head','uaL','faL','haL','uaR','faR','haR','thL','shL','ftL','thR','shR','ftR','clL','clR'];BI={n:i for i,n in enumerate(NM)}
def grp(b):
    s=b[-1] if b[-2:] in('.L','.R') else '';n=b.split('.')[0]
    if n in('root','pelvis','spine05'): return 'hips'
    if n in('spine04','spine03'): return 'spine'
    if n in('spine02','spine01','breast'): return 'chest'
    if n.startswith('neck'): return 'neck'
    if n in('clavicle','shoulder01'): return 'cl'+s
    if n.startswith('upperarm'): return 'ua'+s
    if n.startswith('lowerarm'): return 'fa'+s
    if n.startswith(('wrist','metacarpal','finger')): return 'ha'+s
    if n.startswith('upperleg'): return 'th'+s
    if n.startswith('lowerleg'): return 'sh'+s
    if n.startswith(('foot','toe')): return 'ft'+s
    return 'head'
WM=np.zeros((len(V),19))
for b,l in W.items():
    a=np.array(l);WM[a[:,0].astype(int),BI[grp(b)]]+=a[:,1]
WM/=np.maximum(WM.sum(1,keepdims=True),1e-9)
def joints(v):
    f=lambda b:H(v,b);hipy=f('upperleg01.L')
    o={'hips':[0,hipy[1]+.05,0],'spine':f('spine04'),'chest':f('spine02'),'neck':f('neck01'),'head':f('head'),'ua':f('upperarm01.L'),'fa':f('lowerarm01.L'),'ha':f('wrist.L'),'th':hipy,'sh':f('lowerleg01.L'),'ft':f('foot.L'),'cl':f('clavicle.L')}
    o={k:np.array(x,float) for k,x in o.items()}
    for k in('hips','spine','chest','neck','head'): o[k][0]=0
    return o
def rot(ax,a):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def curl(v): # close the flat rest hand into a relaxed, ball-ready cup
    v=v.copy()
    for s in 'LR':
        pos={b:H(v,b) for b in W if b.endswith('.'+s) and b.startswith('finger')};tail=lambda b:J(v,b+'____tail')
        wr=H(v,'wrist.'+s);k1=pos['finger2-1.'+s];k4=pos['finger5-1.'+s];n=np.cross(k1-wr,k4-wr);n/=np.linalg.norm(n) # palm normal
        if n[1]>0: n=-n
        new=np.zeros((NB,3));acc=np.zeros(NB)
        for f in range(1,6):
            R=np.eye(3);t=np.zeros(3)
            for j,(a) in enumerate((5,9,7) if f==1 else (13+f*1.2,17+f,11)):
                b=f'finger{f}-{j+1}.{s}';d=tail(b)-pos[b];ax=np.cross(d,n);Rl=rot(ax,np.radians(a));c=pos[b]
                # child rotation composes after the parent's
                t=R@(c-Rl@c)+t;R=R@Rl
                w=np.array(W[b]);i=w[:,0].astype(int);m=i<NB;i=i[m];x=w[m,1];new[i]+=x[:,None]*(v[i]@R.T+t);acc[i]+=x
        v[:NB]=new+(1-acc)[:,None]*v[:NB]
    return v
# ---------- shared topology chosen on an average athlete ----------
ref=(shape(1,.85,.5,(.4,.2,.4),1)+shape(0,.8,.42,(.4,.2,.4),1))/2;RJ=joints(ref)
b=ref[:NB];arm=WM[:NB][:,[5,6,7,8,9,10]].sum(1);leg=WM[:NB][:,[11,12,13,14,15,16]].sum(1);hd=WM[:NB,4]
ua,cl,nk,th,sh,ft=(RJ[k] for k in('ua','cl','neck','th','sh','ft'));ax=np.abs(b[:,0]);y=b[:,1];z=b[:,2]
print({k:v.round(3).tolist() for k,v in RJ.items()})
handv=WM[:NB,[7,10]].sum(1)>.5
jers=(y>th[1]-.045)&(y<nk[1]+.075)&(ax<ua[0]+.075)&(WM[:NB,[6,7,9,10]].sum(1)<.05)&(hd<.4)
shor=(y<th[1]+.17)&(y>sh[1]+.045)&(arm<.05)&~handv
allin=lambda m:m[BODY].all(1)
Fj=BODY[allin(jers)];Fs=BODY[allin(shor)]
scoop=nk[1]-.13
core=((y<ua[1]-.245)&(y>sh[1]+.17)&(arm<.02))|((y>=ua[1]-.245)&(y<scoop-.03)&(ax<ua[0]-.09)&(arm<.02))
chest=np.min([np.linalg.norm(V[:NB]-J(V,b+'____tail'),axis=1) for b in('breast.L','breast.R')],0)<1.15
hidden=(y>sh[1]+.17)&(y<scoop-.02)&(arm<.02)&((y<ua[1]-.215)|(ax<ua[0]-.07))
core|=chest|hidden
toe=(y<ft[1]+.01)&(leg>.5)
Fk=BODY[~core[BODY].any(1)&~allin(toe)] # skin under the uniform is never shipped
def compact(F):
    u=np.unique(F);m=-np.ones(NB,int);m[u]=np.arange(len(u));return u,m[F]
Uk,Fk=compact(Fk);Uj,Fj=compact(Fj);Us,Fs=compact(Fs)
def subdiv(F,n): # quad midpoint split; returns matrix-like rule
    E={};rows=[[(i,1.)] for i in range(n)];Q=[]
    def edge(a,b):
        k=(min(a,b),max(a,b))
        if k not in E: E[k]=len(rows);rows.append([(a,.5),(b,.5)])
        return E[k]
    for q in F:
        c=len(rows);rows.append([(i,1/len(q)) for i in q]);e=[edge(q[i],q[(i+1)%len(q)]) for i in range(len(q))]
        for i in range(len(q)): Q.append([q[i],e[i],c,e[i-1]])
    from scipy.sparse import csr_matrix
    r=[i for i,x in enumerate(rows) for _ in x];c=[j for x in rows for j,_ in x];d=[w for x in rows for _,w in x]
    return csr_matrix((d,(r,c)),shape=(len(rows),n)),np.array(Q)
Sj,Fj2=subdiv(Fj,len(Uj));Ss,Fs2=subdiv(Fs,len(Us))
def lap(F,n):
    from scipy.sparse import csr_matrix,diags
    r=np.concatenate([F[:,i] for i in range(4)]*2);c=np.concatenate([F[:,(i+1)%4] for i in range(4)]+[F[:,i-1] for i in range(4)]);A=csr_matrix((np.ones(len(r)),(r,c)),shape=(n,n));A.data[:]=1
    return diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1))@A
Lj=lap(Fj2,Sj.shape[0]);Ls=lap(Fs2,Ss.shape[0])
tri3=lambda F:np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]])
def normals(p,F):
    t=tri3(F);n=np.zeros_like(p);c=np.cross(p[t[:,1]]-p[t[:,0]],p[t[:,2]]-p[t[:,0]])
    for i in range(3): np.add.at(n,t[:,i],c)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
from scipy.interpolate import RBFInterpolator
def panel(p,near,ring): # lay a thin plate across the chest from the surface around it, one side at a time
    q=p.copy()
    for sd in(1,-1):
        i=np.where(near&(p[:,0]*sd>0))[0];o=np.where(ring&(p[:,0]*sd>-.03)&(p[:,2]>.02))[0]
        q[i,2]=RBFInterpolator(p[o,:2],p[o,2],kernel='thin_plate_spline',smoothing=2e-6)(p[i,:2])
    return q
DN=np.min([np.linalg.norm(V[:NB]-J(V,b+'____tail'),axis=1) for b in('breast.L','breast.R')],0);DJ=Sj@DN[Uj]
def drape(v,Jn):
    bn=normals(v[:NB],BODY)
    # jersey: relaxed over the body, then eased outward toward the hem
    p0=Sj@v[Uj];n0=Sj@bn[Uj];n0/=np.linalg.norm(n0,axis=1,keepdims=True);off=.0125-.006*ss(Jn['ua'][1]-.12,Jn['ua'][1]-.02,p0[:,1])
    lo=ss(Jn['ua'][1]-.02,Jn['ua'][1]-.14,p0[:,1])[:,None]
    body0=p0.copy();nb=n0.copy();sm=p0.copy()
    for _ in range(8): sm=sm+(Lj@sm-sm)*.6*lo
    for _ in range(26): p0=p0+(Lj@p0-p0)*.6*lo # fabric spans hollows instead of clinging
    n0=normals(p0,Fj2);p=p0+n0*off[:,None]
    for _ in range(26):
        q=Lj@p;p=p*.35+q*.65;d=((p-p0)*n0).sum(1);p+=n0*np.maximum(off-.001-d,0)[:,None]
    p+=nb*np.maximum(.0075-((p-body0)*nb).sum(1),0)[:,None] # never let the body through
    p=panel(p,DJ<.72,(DJ>=.72)&(DJ<1.25));y=p[:,1];ease=ss(Jn['ua'][1]-.14,Jn['th'][1]+.02,y);r=np.stack([p[:,0],0*y,p[:,2]],1);r/=np.maximum(np.linalg.norm(r,axis=1,keepdims=True),1e-6)
    a=np.arctan2(p[:,2],p[:,0]);w=np.sin(a*7+y*9+1)*.6+np.sin(a*12+y*23)*.4;p=p+r*(ease*.026+w*ease*.006)[:,None]
    jer=p
    # shorts: snug at the waist, loose straight legs
    p0=Ss@v[Us];n0=Ss@bn[Us];n0/=np.linalg.norm(n0,axis=1,keepdims=True)
    top=ss(Jn['th'][1]-.16,Jn['th'][1]-.05,p0[:,1])[:,None]
    for _ in range(30): p0=p0+(Ls@p0-p0)*.6*top
    p=p0+normals(p0,Fs2)*.012;s=np.where(p[:,0]<0,-1,1);hip,kn=Jn['th'],Jn['sh']
    t=np.clip((hip[1]-p[:,1])/(hip[1]-kn[1]),-.4,1);cx=hip[0]+(kn[0]-hip[0])*t;cz=hip[2]+(kn[2]-hip[2])*t+.004
    dx=np.abs(p[:,0])-cx;dz=p[:,2]-cz;R=np.maximum(np.hypot(dx,dz),1e-5);loose=ss(.06,.4,t);want=.098+.030*np.clip(t,0,1);k=np.maximum(R,R+(np.maximum(want,R+.012)-R)*loose)/R
    a=np.arctan2(dz,dx);w=np.sin(a*6+p[:,1]*9+s)*.6+np.sin(a*10+p[:,1]*21)*.4;k*=1+w*.055*loose
    p=np.stack([s*np.maximum(cx+dx*k,.0015),p[:,1],cz+dz*k],1)
    for _ in range(7): p=p*.5+(Ls@p)*.5
    return jer,p
# ---------- masks ----------
mag=lambda *n:sum(np.linalg.norm(tgt(x)[:NB],axis=1) for x in n)
lip=mag('mouth/mouth-lowerlip-volume-incr','mouth/mouth-upperlip-volume-incr');lip=ss(.12,.42,lip/lip.max())
ear=mag('ears/l-ear-scale-incr','ears/r-ear-scale-incr');ear=ear>ear.max()*.12
ex=(ref[14598:14670].min(0)+ref[14598:14670].max(0))/2;hc=RJ['head'];hx=np.abs(b[:,0]);hw=hx[(hd>.5)&~ear].max()
u=z-hc[2] ; front=ss(.0,.09,u);line=ex[1]+(-.055)+.118*front-.02*ss(.03,.0,np.abs(u-.02)) # nape low, forehead high
scalp=ss(-.006,.006,y-line)*(hd>.35)*~ear;scalp*=1-ss(.02,.05,u)*ss(ex[1]+.05,ex[1]+.03,y)
reg=np.zeros(NB) # 0..3 down the arm, 10..12 down the leg
def param(p,js):
    best=np.full(len(p),9.);out=np.zeros(len(p))
    for i in range(len(js)-1):
        d=js[i+1]-js[i];t=((p-js[i])@d)/(d@d);tc=np.clip(t,0,1);e=np.linalg.norm(p-js[i]-tc[:,None]*d,axis=1);m=e<best;best[m]=e[m];out[m]=i+(np.maximum(t,0) if i==len(js)-2 else tc)[m]
    return out
q=b*[1,1,1];q[:,0]=ax;am=arm>.02;reg[am]=param(q[am],[ua,RJ['fa'],RJ['ha'],RJ['ha']+(RJ['ha']-RJ['fa'])*.75]);lm=(leg>.3)&~am;reg[lm]=10+param(q[lm],[th,sh,ft])
def top4(W):
    i=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,i,1);w/=w.sum(1,keepdims=True);w=np.round(w*255).astype(int);w[:,0]+=255-w.sum(1);return i.astype(np.uint8),w.astype(np.uint8)
Wk=WM[Uk];Wj=Sj@WM[Uj];Ws=Ss@WM[Us]
for _ in range(6): Wj=Wj*.5+(Lj@Wj)*.5;Ws=Ws*.5+(Ls@Ws)*.5
Wall=np.concatenate([Wk,Wj,Ws]);nk_,nj,ns=len(Uk),len(Wj),len(Ws);print('verts',nk_,nj,ns,'tris',2*len(Fk),2*len(Fj2),2*len(Fs2))
idx=np.concatenate([tri3(Fk).ravel(),tri3(Fj2).ravel(),tri3(Fs2).ravel()]).astype(np.uint16);cnt=[2*3*len(Fk),2*3*len(Fj2),2*3*len(Fs2)]
def full(a):
    v=curl(shape(*a));Jn=joints(v);j,s=drape(v,Jn);return v,Jn,np.concatenate([v[Uk],j,s])
def ao(p,Jn):
    a=p[nk_:nk_+nj];b_=p[nk_+nj:];ux,uy,ny=Jn['ua'][0],Jn['ua'][1],Jn['neck'][1];X=np.abs(a[:,0]) # leave out cloth the shader trims away
    cutj=(np.hypot(a[:,0]/.083,(a[:,1]-ny-.035)/np.where(a[:,2]>0,.15,.075))<1)|(np.hypot((X-ux-.034)/.066,(a[:,1]-uy+.035)/.145)<1)|((X>ux+.034)&(a[:,1]>uy-.12))|((a[:,1]>ny+.035)&(X<.083))
    kj=tri3(Fj2);kj=kj[~cutj[kj].any(1)];ks=tri3(Fs2);ks=ks[~(b_[:,1]<Jn['sh'][1]+.085)[ks].any(1)]
    F=np.concatenate([tri3(Fk),kj+nk_,ks+nk_+nj]);n=np.concatenate([normals(p[:nk_],Fk),normals(p[nk_:nk_+nj],Fj2),normals(p[nk_+nj:],Fs2)])
    m=RayMeshIntersector(trimesh.Trimesh(p,F,process=False));rng=np.random.default_rng(1);h=np.zeros(len(p));N=96
    for _ in range(N):
        d=rng.normal(size=p.shape);d/=np.linalg.norm(d,axis=1,keepdims=True);d=d+n;d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-6)
        loc,ri,_t=m.intersects_location(p+n*.0025,d,multiple_hits=False);dist=np.linalg.norm(loc-p[ri],axis=1);h[ri]+=np.clip(1-dist/.30,0,1)
    o=1-h/N;j=o[nk_:nk_+nj];t=o[nk_+nj:] # broad soft shade on cloth, no hard creases
    for _ in range(24): j=j*.4+(Lj@j)*.6;t=t*.4+(Ls@t)*.6
    return np.concatenate([.12+.88*o[:nk_],.5+.5*j,.5+.5*t])
def palm(v): # axis the left wrist and fingers flex around
    wr=H(v,'wrist.L');k1=H(v,'finger2-1.L');k4=H(v,'finger5-1.L');n=np.cross(k1-wr,k4-wr);n/=np.linalg.norm(n);n=-n if n[1]>0 else n;d=(k1+k4)/2-wr;a=np.cross(d,n);return a/np.linalg.norm(a)
def between(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);x=np.cross(a,b);n=np.linalg.norm(x);return np.eye(3) if n<1e-6 else rot(x,np.arctan2(n,a@b))
def fan(v,up,sex): # posed, dressed and simplified spectator
    import fast_simplification as fs
    v=curl(v);j=joints(v);p=v[:NB].copy();n=normals(p,BODY);y=p[:,1];ax=np.abs(p[:,0]);rg=reg
    shirt=(y>j['th'][1]-.03)&(hd<.3)&(((arm<.5))|((rg<.62)&(arm>=.5)))&(y<j['neck'][1]+.03);pants=(leg>.3)|((y<=j['th'][1]-.03)&(arm<.3));shoe=(y<j['ft'][1]+.03);hair=scalp>.5
    cls=np.where(shoe,1,np.where(pants&~handv,1,np.where(shirt,0,np.where(hair,3,2))))
    d=np.where(shirt,.022,0)+np.where(pants&~shoe,.016,0)+np.where(shoe,.012,0)+scalp*(.016 if sex else .024);p+=n*d[:,None]
    M=[np.eye(4) for _ in NM];X=lambda R,c:np.block([[R,(c-R@c)[:,None]],[np.zeros((1,3)),np.ones((1,1))]])
    for s,S in((1,'L'),(-1,'R')):
        f=lambda k:j[k]*[s,1,1];a,e,w=f('ua'),f('fa'),f('ha')
        t1,t2=((np.array([s*.55,.75,.2]),np.array([s*-.1,1,.15])) if up else (np.array([s*.3,-1,.12]),np.array([s*-.75,.05,.75])))
        R1=between(e-a,t1);A=X(R1,a);R2=between(R1@(w-e),t2);e2=R1@(e-a)+a;Bm=X(R2,e2)@A
        M[BI['ua'+S]]=A;M[BI['fa'+S]]=M[BI['ha'+S]]=Bm
        L=X(between(f('ft')-f('th'),np.array([s*.03,-1,0])),f('th'));
        for k in('th','sh','ft'): M[BI[k+S]]=L
    Wb=WM[:NB]/WM[:NB].sum(1,keepdims=True);MM=np.einsum('vb,bij->vij',Wb,np.array(M));p=np.einsum('vij,vj->vi',MM,np.c_[p,np.ones(NB)])[:,:3]
    if up: p[:,0]*=1
    F=tri3(BODY);q,f=fs.simplify(p.astype(np.float32),F.astype(np.int32),target_count=1500,agg=4)
    from scipy.spatial import cKDTree
    k=cls[cKDTree(p).query(q)[1]];return q,f,k
b64=lambda a:base64.b64encode(a.tobytes()).decode()
if __name__=='__main__':
    out=[];AO={}
    first={}
    for n,a in P.items():
        v,Jn,p=full(a)
        if a[0] not in AO: AO[a[0]]=ao(p,Jn);first[a[0]]=(v,p)
        e=v[14598:14670];c=(e.min(0)+e.max(0))/2;r=(e.max(0)-e.min(0)).max()/2;h=Jn['head'];bb=v[:NB]
        S=bb[(scalp>.5)];top=bb[hd>.5][:,1].max();back=S[:,2].min();fr=S[:,2].max();wid=np.abs(S[:,0]).max();m=J(v,'jaw____tail') if 'jaw____tail' in sk['joints'] else h
        lp=bb[lip>.5];R=lambda x:[round(float(i),4) for i in np.atleast_1d(x)]
        q=np.round(p/1.2*32767).astype(np.int16);assert np.abs(p).max()<2.4
        q=np.round((p-[0,1,0])/1.1*32767).astype(np.int16)
        out.append({'id':n,'J':{k:R(x) for k,x in Jn.items()},'eye':R(c-h)+R(r),'skull':R([wid,top-h[1],back-h[2],fr-h[2]]),'lip':R([lp[:,1].mean()-h[1],lp[:,2].max()-h[2],np.abs(lp[:,0]).max()]),'palm':R(palm(v)),'p':q})
    si,sw=top4(Wall);mk=np.zeros((len(Wall),4),np.uint8);mk[:nk_,0]=np.round(lip[Uk]*255);mk[:nk_,1]=np.round(scalp[Uk]*255);mk[:,2]=np.round(AO[0]*255);mk[:,3]=np.round(AO[1]*255)
    rg=np.zeros(len(Wall),np.float32);rg[:nk_]=reg[Uk]
    import zlib
    mean=np.mean([o['p'].astype(int) for o in out],0).round().astype(np.int16)
    def pack(a): # split bytes of deltas so they squeeze well
        d=np.diff(a.astype(np.int32),axis=0,prepend=0).astype(np.int16).T.ravel();by=d.view(np.uint8).reshape(-1,2).T.ravel();return base64.b64encode(zlib.compress(by.tobytes(),9)).decode()
    z=lambda a:base64.b64encode(zlib.compress(a.tobytes(),9)).decode()
    rec=[{'id':'shared','n':[nk_,nj,ns],'tris':cnt,'mean':pack(mean),'idx':z(np.diff(idx.astype(int),prepend=0).astype(np.int16)),'si':z(si.T),'sw':z(sw.T),'mask':z(mk.T),'reg':z(np.round(rg*2500).astype(np.uint16))}]
    for o in out: o['p']=pack((o['p'].astype(int)-mean).astype(np.int16));rec.append(o)
    fr={'id':'fans','m':[]}
    for sex,up in((1,0),(0,0),(1,1),(0,1)):
        q,f,k=fan(first[sex][0] if 0 else shape(sex,.55,.55,(.3,.3,.4),40+sex),up,sex);fr['m'].append({'p':z(np.round((q-[0,1,0])/1.5*32767).astype(np.int16)),'i':z(f.astype(np.uint16)),'c':z(k.astype(np.uint8))});print('fan',len(q),len(f))
    rec.append(fr)
    open('bodies.json','w').write('[\n'+',\n'.join(json.dumps(r,separators=(',',':')) for r in rec)+'\n]\n');print('bytes',os.path.getsize('bodies.json'))
    np.savez('ref.npz',v0=first[0][0],p0=first[0][1],v1=first[1][0],p1=first[1][1])
