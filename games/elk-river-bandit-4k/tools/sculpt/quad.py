# Four-legged animals: one careful anatomy, many species. Produced by Jack Orville Rose Jr.
from sdf import *
BN=['pelvis','spine','chest','neck','head','jaw','tail1','tail2','tail3','tail4','lf1','lf2','lf3','rf1','rf2','rf3','lh1','lh2','lh3','rh1','rh2','rh3','earl','earr','sc1','sc2']
PA=[-1,0,1,2,3,4,0,6,7,8,2,10,11,2,13,14,0,16,17,0,19,20,4,4,3,24]
ID={n:i for i,n in enumerate(BN)}
def mir(p): return (p[0],p[1],-p[2])
def lerp(a,b,t): return tuple(np.array(a,float)*(1-t)+np.array(b,float)*t)
class HeadF:   # head-space helper
    def __init__(s,c,pitch,r): s.c=np.array(c,float);cp,sp_=np.cos(pitch),np.sin(pitch);s.M=np.array([[cp,sp_,0],[-sp_,cp,0],[0,0,1.]]);s.r=r
    def __call__(s,x,y,z): return tuple(s.c+s.r*(np.array([x,y,z])@s.M))
    def d(s,x,y,z): return np.array([x,y,z],float)@s.M
    def inv(s,P): return ((P-s.c)@s.M.T)/s.r
def head(h,H):
    """h: skull (forward,up,side), muz: (length, base up, base side, tip up, tip side, drop), ears, cheeks"""
    I=ID;r=H.r;L=[];sx,sy,sz=h['skull'];ml,mbu,mbs,mtu,mts,dr=h['muz'];M=H.M
    L+=[ell(H(0,0,0),(r*sx,r*sy,r*sz),.06*r/.25,I['head'],rot=M,tag='skull')]
    L+=[ell(H(-.25,.1,0),(r*sx*.85,r*sy*.92,r*sz*.92),.1*r/.25,I['head'],rot=M)]
    b0=H(sx*.45,-.18-dr*.3,0);b1=H(sx*.55+ml,-.2-dr,0)
    L+=[cone(b0,b1,r*mbs,r*mts,.13*r/.25,I['head'],sq=mbu/mbs,sqax=H.d(0,1,0),tag='muz')]          # upper muzzle
    if h.get('jaw',1): L+=[cone(H(sx*.2,-.42-dr*.4,0),H(sx*.5+ml*.86,-.34-dr-mtu*.75,0),r*mbs*.72,r*mts*.62,.06*r/.25,I['jaw'],sq=.75,sqax=H.d(0,1,0),tag='jaw')]
    for s in(1,-1):
        L+=[ell(H(.12+h.get('chx',0),-.28,s*sz*.62),(r*.52*h.get('chk',1),r*.5*h.get('chk',1),r*.42*h.get('chk',1)),.12*r/.25,I['head'],rot=M,tag='cheek')]
        ex,ey,ez,er=h['eye'];L+=[ell(H(ex-.06,ey+er*1.25,s*(ez-.03)),(r*er*1.5,r*er*.7,r*er*1.05),.05*r/.25,I['head'],rot=M,tag='brow')]
        L+=[ell(H(sx*.5+ml*.78,-.3-dr-mtu*.1,s*mts*.55),(r*mts*.62,r*mts*.55,r*mts*.55),.05*r/.25,I['head'],rot=M,tag='pad')]   # whisker pads
    nz=h.get('nose',.13)
    if nz: L+=[ell(H(sx*.55+ml+mtu*.55,-.17-dr+mtu*.42,0),(r*nz*.8,r*nz*.72,r*nz*1.12),.016*r/.25,I['head'],rot=M,tag='nose')]
    if nz:
        for s in(1,-1): L+=[ell(H(sx*.55+ml+mtu*.55+nz*.55,-.17-dr+mtu*.38,s*nz*.52),(r*nz*.34,r*nz*.2,r*nz*.22),.008*r/.25,I['head'],rot=M,op='-',tag='nos')]
    L+=[ell(H(sx*.45+ml*.8,-.36-dr-mtu*.62,0),(r*ml*.62,r*.022,r*mts*1.5),.012*r/.25,I['head'],rot=M,op='-',tag='mouth')] if h.get('mouth',1) else []
    e=h.get('ear')
    if e:
        for s in(1,-1):
            bone=I['earl' if s>0 else 'earr'];px,py,pz=e['at'];u=e['up'];f=e['face'];L+=[ear(H(px,py,s*pz),H.d(u[0],u[1],s*u[2]),H.d(f[0],f[1],s*f[2]),r*e['L'],r*e['W'],r*e.get('th',.05),e.get('tip',.3),e.get('bend',.35),e.get('curl',0),k=.035*r/.25,bones=bone,tag='ear')]
    for q in h.get('more',[]): L+=q(H,r,I)
    return L
def quad(S):
    I=ID;g=S.get;J=dict(S['J']);z1=S['zf'];z2=S['zh'];R=S['R'];w=g('sq',.86);L=[]
    pv,sn,ch,nk,hd=J['pelvis'],J['spine'],J['chest'],J['neck'],J['head'];kb=g('kb',.16)
    L+=[cone(pv,sn,R['hip'],R['mid'],kb,(I['pelvis'],I['spine']),sq=w,tag='body'),cone(sn,ch,R['mid'],R['chest'],kb,(I['spine'],I['chest']),sq=w,tag='body')]
    if g('belly'): bx,by,br=S['belly'];L+=[ell((bx,by,0),(br*1.5,br,br*.95),.14,I['spine'],tag='belly')]
    L+=[ell((pv[0]-R['hip']*.45,pv[1]-.02,0),(R['hip']*.75,R['hip']*.82,R['hip']*.8),.14,I['pelvis'],tag='body')]
    L+=[cone(ch,nk,R['chest']*.88,R['neck'],.14,(I['chest'],I['neck']),sq=w,tag='neck'),cone(nk,hd,R['neck'],R['neck']*g('nt',.9),.12,(I['neck'],I['head']),sq=.95,tag='neck')]
    # legs
    fl=J['f'];hl=J['h'];rf=R['f'];rh=R['h'];pw=g('paw',(.075,.05,.062));tn=g('toes',4)
    for s,b in((1,'l'),(-1,'r')):
        zz=lambda p,z:(p[0],p[1],s*z*(p[2] if len(p)>2 else 1))
        a,e,wq,t=[zz(p,z1) for p in fl]
        L+=[ell(lerp(a,e,.12),(rf[0]*1.35,rf[0]*1.7,rf[0]*.8),.1,I[b+'f1'],tag='body')]
        L+=[cone(a,e,rf[0],rf[1],.07,I[b+'f1'],tag='leg'),cone(e,wq,rf[1],rf[2],.03,I[b+'f2'],tag='leg')]
        L+=foot(wq,t,s,pw,tn,I[b+'f3'],rf[2],S)
        a,e,wq,t=[zz(p,z2) for p in hl]
        L+=[ell(lerp(a,e,.3),(rh[0]*1.25,rh[0]*1.75,rh[0]*.78),.1,I[b+'h1'],tag='body')]
        L+=[cone(a,e,rh[0],rh[1],.09,I[b+'h1'],tag='leg'),cone(e,wq,rh[1],rh[2],.04,I[b+'h2'],tag='leg'),ell(wq,(rh[2]*1.05,rh[2]*1.1,rh[2]),.03,I[b+'h2'],tag='leg')]
        L+=foot(wq,t,s,pw if not g('hpaw') else S['hpaw'],tn,I[b+'h3'],rh[2],S,1)
    tl=J['tail'];tr=R['tail'];n=len(tl)-1;tb=[I['pelvis'],I['tail1'],I['tail2'],I['tail3'],I['tail4']]
    for i in range(n): L+=[cone(tl[i],tl[i+1],tr[i],tr[i+1],g('tk',.05) if i else .09,(tb[min(i+1,4)],tb[min(i+2,4)]),tag='tail',sq=g('tsq',1.),sqax=g('tax',(0,0,1)))]
    H=HeadF(hd,g('pitch',-.1),R['head']);L+=head(S['H'],H)
    for q in g('more',[]): L+=q(S,I,H)
    return L,H
def foot(wr,t,s,pw,tn,b,r,S,hind=0):
    L=[];pl,ph,pq=pw;w=np.array(wr,float);t=np.array(t,float);d=t-w;d[1]=0
    if S.get('hoof'):
        hh=S['hoof'];mid=(w[0]+(t[0]-w[0])*.35,hh*1.15,t[2]);L+=[cone(wr,mid,r,r*.86,.03,b,tag='leg'),cone(mid,(t[0],hh*.4,t[2]),r*1.02,r*1.25,.015,b,tag='claw'),box((t[0],-.05*hh,t[2]),(r*2.4,hh*.12,r*2.4),.005,.01,b,op='-')]
        L+=[box((t[0]+r*.9,hh*.35,t[2]),(r*1.0,hh*.6,r*.10),.004,.008,b,op='-',tag='cleft')] if S.get('cleft',1) else [];return L
    L+=[cone(wr,(t[0]-pl*.55,ph*1.0,t[2]),r,min(r*.98,ph*1.3),.05,b,tag='leg'),ell((t[0]-pl*.25,ph*.92,t[2]),(pl*1.15,ph*1.0,pq*1.02),.035,b,tag='paw')]
    for i in range(tn):
        u=(i-(tn-1)/2)/max(1,(tn-1)/2) if tn>1 else 0;zz=t[2]+u*pq*.78;fx=t[0]+pl*(.62-.22*u*u);tl=S.get('toe',.5)*pl
        L+=[cone((t[0]+pl*.1,ph*1.0,t[2]+u*pq*.62),(fx,ph*.55,zz),ph*.62,ph*.5,.012,b,tag='paw')]
        cl=S.get('claw',.35)*pl
        if cl>0: L+=[cone((fx+ph*.3,ph*.62,zz),(fx+ph*.42+cl,ph*.22,zz+u*cl*.1),ph*.17,ph*.05,.006,b,tag='claw')]
    return L
def tailT(P,tl):
    """how far along the tail, and how close to it"""
    best=np.full(len(P),9.,F);T=np.zeros(len(P),F);n=len(tl)-1;D=np.zeros((len(P),3),F)
    for i in range(n):
        a=np.array(tl[i],F);b=np.array(tl[i+1],F);t=_tt(P,a,b);d=np.linalg.norm(P-(a+np.outer(t,b-a)),axis=1);m=d<best;best[m]=d[m];T[m]=(i+t[m])/n;D[m]=norm(b-a)
    return T,best,D
def _tt(P,a,b): ba=b-a;return np.clip(((P-a)@ba)/max(1e-9,float(ba@ba)),0,1)
class Ctx: pass
def tags(prims,P,soft=.012):
    out={}
    for p in prims:
        if not p.tag or p.op!='+': continue
        d=p.fn(P);out[p.tag]=np.minimum(out.get(p.tag,9.),d)
    return out
mix=lambda a,b,t:a+(np.asarray(b,F)-a)*np.clip(t,0,1)[:,None]
def build(name,S,out,tris=9000,vox=.0105):
    """sculpt, thin out, skin, colour, comb, save"""
    prims,H=quad(S);S['_eye']=eyespot(S,H,prims);ex,ey,ez,er=S['H']['eye'];S['H']['eye0']=S['H']['eye'];S['H']=dict(S['H'],eye=(*[float(x) for x in S['_eye'][0]],er));nb=len(BN);v,f=mesh(prims,S.get('vox',vox));A=adj(f,len(v));N=vnormals(v,f)
    W=weights(prims,v,nb,S.get('wsharp',.05));W=lap(W,A,14);v=lap(v,A,1,.3)
    c,fur,ru,kd,cm=S['coat'](ctx(prims,H,S,v,N));tr=S.get('tris',tris);gp=[]
    if S.get('wear'):
        gp,fns=S['wear'](prims,H,S)
        for fn in fns: fur=fur*(1-.82*smooth(.06,.016,np.abs(fn(v))))
    att=np.concatenate([N*.5,c*1.0,(fur/max(1e-4,S['fur']))[:,None]*.3],1);u,f2=simplify(v,f,tr,att,[.12]*3+[.25]*3+[.1],err=.05)
    vv,NN,cc,ff,rr,kk,ww=v[u],N[u],c[u],fur[u],ru[u],kd[u],W[u];cmb=cm[u];f2=order(f2,len(vv))
    parts=[dict(name='skin',v=vv,f=f2,n=NN,c=cc,fur=ff,furmax=S['fur'],rough=rr,kind=kk,comb=cmb,w=ww,opt=S.get('fo',{}))]
    parts+=gp
    J=joints(S,H);meta=dict(name=name,rig='quad',bones=[dict(n=BN[i],p=PA[i],at=[round(float(x),4) for x in J[i]]) for i in range(nb)],eyes=eyes(S,H),toe=[[float(x) for x in (*S['J']['f'][3][:2],S['zf'])],[float(x) for x in (*S['J']['h'][3][:2],S['zh'])]],sh=S.get('sh',1.),lift=float(-v[:,1].min()),**S.get('meta',{}))
    if S.get('whisk'): meta['whisk']=whisk(S,H)
    pack(f'{out}/{name}.bin',parts,meta);print(name,len(v),'->',len(vv),'v',len(f2),'t',os.path.getsize(f'{out}/{name}.bin')//1024,'KB',flush=True)
def ctx(prims,H,S,P,N):
    c=Ctx();c.P=P;c.N=N;c.q=H.inv(P).astype(F);c.T,c.td,c.tdir=tailT(P,S['J']['tail']);c.tag=tags(prims,P);c.S=S;c.H=H;hd=S['J']['head'];c.y=P[:,1];c.x=P[:,0];z=c.tag
    big=lambda k:z.get(k,np.full(len(P),9.,F));near=np.minimum.reduce([big('skull'),big('muz'),big('cheek'),big('jaw'),big('ear'),big('pad')]);bod=np.minimum.reduce([big('body'),big('neck')]);c.head=smooth(.03,-.03,near-bod);c.tail=smooth(.02,-.02,big('tail')-np.minimum(bod,big('leg')));c.leg=smooth(.02,-.03,np.minimum(big('leg'),big('paw'))-bod)*(1-c.head);c.paw=smooth(.012,-.012,big('paw')-big('leg'))
    c.claw=big('claw')<.006;c.nose=big('nose')<.006;c.earm=smooth(.02,-.012,big('ear')-np.minimum(big('skull'),big('cheek')))
    e=S['H'].get('ear');c.ein=np.zeros(len(P),F)
    if e:
        s=np.sign(P[:,2]);face=np.stack([np.full(len(P),e['face'][0]),np.full(len(P),e['face'][1]),e['face'][2]*s],1)@H.M;c.ein=smooth(.25,.7,(N*face).sum(1)/np.linalg.norm(face,axis=1))*c.earm
    # mouth and gums are dark
    return c
def comb(c,back=(-1,-.18,0)):
    P,N=c.P,c.N;D=np.tile(np.array(back,F),(len(P),1));sd=np.sign(P[:,2]);ld=np.tile(np.array([-.25,-1,0],F),(len(P),1));D=mix(D,ld,c.leg)
    q=c.q;hd=np.stack([-np.ones(len(P)),q[:,1]*.25-.12,q[:,2]*.55],1)@c.H.M;D=D+(hd-D)*c.head[:,None];D=D+(c.tdir-D)*c.tail[:,None];e=c.S['H'].get('ear')
    if e: up=np.stack([np.full(len(P),e['up'][0]),np.full(len(P),e['up'][1]),e['up'][2]*sd],1)@c.H.M;D=D+(up-D)*c.earm[:,None]
    D=D-N*(D*N).sum(1,keepdims=True);return (D/np.maximum(np.linalg.norm(D,axis=1,keepdims=True),.35)).astype(F)
def furmap(c,body=1.,head=.32,muz=.1,leg=.42,paw=.12,tail=1.,ear=.16,belly=1.,cheek=.6):
    f=np.full(len(c.P),body,F);f=f*(1+(belly-1)*smooth(.2,-.6,c.N[:,1]));q=c.q;h=head+(cheek-head)*smooth(.25,-.35,q[:,0])*smooth(.3,.8,np.abs(q[:,2]));mz=smooth(.5,1.05,q[:,0]);h=h+(muz-h)*mz;f=f+(h-f)*c.head;t=smooth(0,.12,c.T)*smooth(1.03,.84,c.T)
    f=f+(leg*smooth(.0,.35,c.y)+paw*(1-smooth(.0,.35,c.y))-f)*c.leg;f=f+(paw-f)*c.paw*c.leg;f=f+(tail*(.55+.45*t)-f)*c.tail;f=f+(ear-f)*c.earm;f[c.claw|c.nose]=0
    ex,ey,ez,er=c.S['H']['eye'];d=np.sqrt((q[:,0]-ex)**2+(q[:,1]-ey)**2+(np.abs(q[:,2])-ez)**2);f*=1-.93*smooth(er*2.3,er*1.15,d)*c.head;return f
def finish(c,col,fur,rough=.62):
    n=len(c.P);ru=np.full(n,rough,F);kd=np.zeros(n);ex,ey,ez,er=c.S['H']['eye'];q=c.q;d=np.sqrt((q[:,0]-ex)**2+(q[:,1]-ey)**2+(np.abs(q[:,2])-ez)**2);lid=smooth(er*1.5,er*1.18,d)*c.head;col=mix(col,hexc(c.S.get('lid','#17110f')),lid);col[c.nose]=hexc(c.S.get('nosec','#14100f'));ru[c.nose]=.28;fur[c.nose]=0;cl=c.claw;col[cl]=hexc(c.S.get('clawc','#2a231e'));ru[cl]=.35;kd[cl]=1;kd[c.nose]=2
    m=c.tag.get('mouth');ml=c.S['H']['muz'];return np.clip(col,0,1).astype(F),(fur*c.S['fur']).astype(F),ru,kd,comb(c)
def joints(S,H):
    J=S['J'];g=lambda p,z:(p[0],p[1],z*(p[2] if len(p)>2 else 1));z1,z2=S['zf'],S['zh'];n=len(J['tail'])-1;tp=[J['tail'][min(i,n)] if n>=4 else lerp(J['tail'][int(i*n/4)],J['tail'][min(int(i*n/4)+1,n)],(i*n/4)%1) for i in range(4)]
    sx=S['H']['skull'][0];o=[J['pelvis'],J['spine'],J['chest'],J['neck'],J['head'],H(sx*.1,-.3,0),*tp]
    for s in(1,-1): o+=[g(p,s*z1) for p in J['f'][:3]]
    a=[g(p,z2) for p in J['h'][:3]];b=[g(p,-z2) for p in J['h'][:3]];o+=a+b
    e=S['H'].get('ear');at=e['at'] if e else (0,.5,.5);o+=[H(*at),H(at[0],at[1],-at[2])];sc=S.get('scarfat',(J['neck'][0]-.1,J['neck'][1]+.16,.04));o+=[sc,(sc[0]-.3,sc[1],sc[2])];return np.array(o,float)
def eyespot(S,H,prims):
    """walk out from inside the head until the skin, and set the eye there"""
    ex,ey,ez,er=S['H']['eye'];d=norm(S['H'].get('look',(.62,.10,.72)));lo=np.array([ex,ey,ez])-d*.9;ts=np.linspace(0,2.2,300);Q=np.stack([np.array(H(*(lo+d*t))) for t in ts]).astype(F);sd=field([p for p in prims if p.tag not in('ear',)],Q);ins=np.where(sd<0)[0];t=ts[ins[-1]] if len(ins) else .9;return lo+d*(t-er*S['H'].get('sink',.66)),d
def eyes(S,H):
    er=S['H']['eye'][3];(ex,ey,ez),d=S['_eye'];o=[]
    for s in(1,-1): o.append(dict(at=[float(x) for x in H(ex,ey,s*ez)],r=float(H.r*er*S['H'].get('es',1.)),dir=[float(x) for x in H.d(*(d*np.array([1,1,s])))]))
    return dict(list=o,iris=S.get('iris','#3a2314'),pupil=S.get('pupil','round'),bone=4,lid=S.get('lid','#17110f'),open=S.get('open',.62),**S.get('eyeo',{}))
def whisk(S,H):
    n,ln=S['whisk'];sx=S['H']['skull'][0];ml,_,_,mtu,mts,dr=S['H']['muz'];r=np.random.default_rng(3);o=[]
    for s in(1,-1):
        for i in range(n): t=r.random();u=r.random()-.5;o.append([[float(x) for x in H(sx*.5+ml*(.62+.25*t),-.24-dr-.1*u,s*mts*.98)],[float(x*ln*H.r*(.6+.6*r.random())) for x in H.d(.25-.7*t,.12+.5*u,s*1.)]])
    return o

def P4(leg=.56,ln=1.,arch=.10,cy=None,hy=None,neck=(.20,.09),head=(.24,.11),tail=None,toe=.11,elb=-.06,hk=1.):
    cy=cy or leg+.14;hy=hy or leg+.16;cx=.38*ln;px=-.60*ln;nk=(cx+neck[0],cy+neck[1],0);f=leg/.56
    return dict(pelvis=(px,hy,0),spine=(-.12*ln,(cy+hy)/2+arch,0),chest=(cx,cy,0),neck=nk,head=(nk[0]+head[0],nk[1]+head[1],0),f=[(cx+.03,cy-.14*f),(cx+elb,cy*.50),(cx+.02,cy*.17),(cx+.02+toe,.035)],h=[(px+.04,hy-.14*f),(px+.20*hk*f,hy*.50,1.1),(px-.07*f,hy*.24,1.04),(px+.09*f,.035,1.04)],tail=tail or [(px-.26,hy-.06,0),(px-.5,hy-.14,0),(px-.75,hy-.2,0),(px-1.,hy-.2,0),(px-1.2,hy-.1,0)])
def R4(hip=.28,mid=.28,chest=.26,neck=.17,head=.25,f=(.10,.068,.05),h=(.16,.09,.053),tail=(.09,.09,.08,.07,.04)): return dict(hip=hip,mid=mid,chest=chest,neck=neck,head=head,f=f,h=h,tail=tail)
def base(c,col,dark=None,belly=None,g=.16,fq=7,back=(.35,.95),bel=(-.1,-.75)):
    nz=fbm(c.P,fq);n2=noise(c.P,26);o=np.tile(hexc(col),(len(c.P),1))
    if dark: o=mix(o,hexc(dark),smooth(*back,c.N[:,1]+nz*.35)*.85)
    if belly: o=mix(o,hexc(belly),smooth(*bel,c.N[:,1]+nz*.3)*.9)
    o*=1+g*n2[:,None];return o,nz,n2
def fuse(col,face,m): return col+(face-col)*m[:,None]
