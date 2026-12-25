# Birds: plumage bodies, real feathered wings. Produced by Jack Orville Rose Jr.
from beasts2 import *
import quad as QQ
BB=['pelvis','chest','neck','neck2','head','jaw','tail','lw1','lw2','lw3','rw1','rw2','rw3','ll1','ll2','ll3','rl1','rl2','rl3','sc1','sc2']
BP=[-1,0,1,2,3,4,0,1,7,8,1,10,11,0,13,14,0,16,17,1,19]
BI={n:i for i,n in enumerate(BB)}
def feather(o,d,up,L,W,cf,bend=.12,n=6,asym=.35):
    """one flight feather as a bent blade: returns verts, faces, normals, colours, uv"""
    d=norm(d);s=norm(np.cross(d,up));u=np.cross(s,d);v=[];c=[];uv=[]
    for i in range(n+1):
        t=i/n;w=W*(np.sin(np.pi*min(1,t*.62+.20))**.8)*(1-max(0,(t-.80)/.20)**2.2);p=np.array(o)+d*L*t-u*bend*L*t*t
        for k in(-1,0,1): v.append(p+s*w*k*(1-asym*(k>0))+u*(.0-.10*w*abs(k)));c.append(cf(t,k));uv.append((k,t*2-1))
    f=[]
    for i in range(n):
        for k in(0,1): a=i*3+k;f+=[(a,a+1,a+3),(a+1,a+4,a+3)]
    return np.array(v),np.array(f),np.tile(u,(len(v),1)),np.array(c),np.array(uv)
def wing(S,side):
    """spread wing: arm, ten primaries, secondaries, two rows of coverts"""
    w=S['wing'];sh=np.array(S['J']['wing'],float);sp=w['span'];ch=w['chord'];col=w['col'];sd=side;I=BI;b=['lw1','lw2','lw3'] if sd>0 else ['rw1','rw2','rw3'];b=[I[x] for x in b];Z=lambda x,y,z:sh*np.array([1,1,sd])+np.array([x,y,z*sd])
    el=Z(-.10*sp*.6,.02,sp*.30);wr=Z(.10*sp*.6,.03,sp*.56);tp=Z(.02*sp,.02,sp*.72);V_=[];F_=[];N_=[];C_=[];U_=[];W_=[];nv=0
    def add(q,bw):
        nonlocal nv;v,f,n,c,uv=q
        if sd<0: f=f[:,::-1]
        V_.append(v);F_.append(f+nv);N_.append(n if sd>0 else n);C_.append(c);U_.append(uv);x=np.zeros((len(v),len(BB)));[x.__setitem__((slice(None),i),k) for i,k in bw];W_.append(x);nv+=len(v)
    up=(0,1,0);np_=w.get('np',9);ns=w.get('ns',9);pt=w.get('point',.5)
    for i in range(np_):   # primaries fan out from the hand
        t=i/(np_-1);a=(-.18+1.50*t**.9)*np.pi/2*w.get('fan',1.);d=(-np.sin(a),0,np.cos(a)*sd);L=sp*(.62-.30*t**.8)*(1-pt*.35*(1-t)*0+0);L=max(L*(1-.28*(1-t)**3*w.get('rnd',0)),ch*.75);add(feather(lerp(tp,wr,t*.9),d,up,L,w.get('fw',.052)*sp*1.05,lambda q,k,t=t:col('p',t,q,k),w.get('bend',.10)),[(b[2],1.)])
    for i in range(ns):
        t=(i+.5)/ns;p=lerp(wr,el,t*1.0) if t<=.72 else lerp(el,sh*np.array([1,1,sd]),(t-.72)/.5);d=(-1,-.02,.30*(1-t)*sd);add(feather(p,d,up,ch*(1.0-.12*t),w.get('fw',.052)*sp*1.6,lambda q,k,t=t:col('s',t,q,k),.10),[(b[1],1-t*.8),(b[0],t*.8)])
    for row,(ln,off,nn) in enumerate(((.56,.016,13),(.34,.030,14))):
        for i in range(nn):
            t=i/(nn-1);p=lerp(tp,wr,t/.3) if t<.3 else lerp(wr,el,(t-.3)/.4) if t<.7 else lerp(el,sh*np.array([1,1,sd]),(t-.7)/.32);a=max(0,(.32-t)/.32);d=(-1+.55*a,0,(.25+.75*a)*sd);p=np.array(p)+np.array([.03*sp*.4*(row+1),off,0]);add(feather(p,d,up,ch*ln*(1-.15*a),w.get('fw',.052)*sp*1.35,lambda q,k,t=t,row=row:col('c%d'%row,t,q,k),.16,4),[(b[2],max(0,min(1,(.36-t)/.12))),(b[1],1-max(0,min(1,(.36-t)/.12))-max(0,min(1,(t-.66)/.2))),(b[0],max(0,min(1,(t-.66)/.2)))])
    for p,q,ra,rb,bb in((sh*np.array([1,1,sd]),el,.050,.036,b[0]),(el,wr,.036,.028,b[1]),(wr,tp,.028,.012,b[2])):   # the arm under them
        p=np.array(p);q=np.array(q);D=norm(q-p);s=norm(np.cross(D,(1,0,0)));u=np.cross(D,s);vv=[];nn=[]
        for r_,o in((ra,p),(rb,q)):
            for k in range(8): a=k/8*2*np.pi;n=s*np.cos(a)+u*np.sin(a);vv.append(o+n*r_*sp*.62);nn.append(n)
        ff=[(k,(k+1)%8,k+8) for k in range(8)]+[((k+1)%8,(k+1)%8+8,k+8) for k in range(8)];add((np.array(vv),np.array(ff) if sd>0 else np.array(ff)[:,::-1],np.array(nn),np.tile(col('a',0,.2,0),(16,1)),np.zeros((16,2))),[(bb,1.)])
    return [np.concatenate(x) for x in(V_,F_,N_,C_,U_,W_)]
def wings(S):
    A=[wing(S,s) for s in(1,-1)];n=len(A[0][0]);v=np.concatenate([A[0][0],A[1][0]]).astype(F);f=np.concatenate([A[0][1],A[1][1]+n]);N=np.concatenate([A[0][2],A[1][2]]).astype(F);c=np.clip(np.concatenate([A[0][3],A[1][3]]),0,1).astype(F);uv=np.concatenate([A[0][4],A[1][4]]);w=np.concatenate([A[0][5],A[1][5]]).astype(F);m=len(v);cb=np.zeros((m,3),F);cb[:,:2]=uv
    return dict(name='wings',v=v,f=order(f.astype(np.uint32),m),n=N,c=c,fur=np.zeros(m,F),furmax=0,rough=np.full(m,.62,F),kind=np.full(m,6),comb=cb,w=w)
def tailfan(S):
    t=S.get('fan')
    if not t: return None
    V_=[];F_=[];N_=[];C_=[];U_=[];nv=0;n=t.get('n',9)
    for i in range(n):
        u=(i/(n-1)-.5)*2;a=u*t['spread'];ab=abs(u);d=np.array([-np.cos(a),t.get('rise',0)-.0,np.sin(a)]);q=feather(np.array(t['at'])+np.array([0,.012*(1-ab),u*t.get('w0',.05)]),d,(0,1,0),t['L']*(1-t.get('rnd',.15)*ab**2+t.get('fork',0)*ab),t.get('W',.055),lambda s,k,ab=ab:t['col'](ab,s,k),t.get('bend',.05));V_.append(q[0]);F_.append(q[1]+nv);N_.append(q[2]);C_.append(q[3]);U_.append(q[4]);nv+=len(q[0])
    v=np.concatenate(V_).astype(F);m=len(v);cb=np.zeros((m,3),F);cb[:,:2]=np.concatenate(U_);w=np.zeros((m,len(BB)),F);w[:,BI['tail']]=1
    return dict(name='tail',v=v,f=order(np.concatenate(F_).astype(np.uint32),m),n=np.concatenate(N_).astype(F),c=np.clip(np.concatenate(C_),0,1).astype(F),fur=np.zeros(m,F),furmax=0,rough=np.full(m,.62,F),kind=np.full(m,6),comb=cb,w=w)
def bird(S):
    I=BI;J=S['J'];R=S['R'];w=S.get('sq',.92);L=[cone(J['pelvis'],J['chest'],R['rump'],R['breast'],.16,(I['pelvis'],I['chest']),sq=w,tag='body'),ell(J.get('mid',lerp(J['pelvis'],J['chest'],.5)),(R['mid']*1.5,R['mid'],R['mid']*w),.16,I['pelvis'],tag='body'),cone(J['chest'],J['neck'],R['breast']*.9,R['nk0'],.12,(I['chest'],I['neck']),tag='body'),cone(J['neck'],J['neck2'],R['nk0'],R['nk'],.10,(I['neck'],I['neck2']),tag='neck'),cone(J['neck2'],J['head'],R['nk'],R['nk'],.08,(I['neck2'],I['head']),tag='neck'),cone(J['pelvis'],J['tail'],R['rump']*.8,R['tail'],.12,(I['pelvis'],I['tail']),sq=S.get('tsq',.8),sqax=(0,1,0),tag='body')]
    H=HeadF(J['head'],S.get('pitch',0),R['head']);r=R['head'];sx,sy,sz=S['H']['skull'];L+=[ell(H(0,0,0),(r*sx,r*sy,r*sz),.05,I['head'],rot=H.M,tag='skull')]
    for q in S['H']['beak']: L+=q(H,r,I)
    for q in S['H'].get('more',[]): L+=q(H,r,I)
    if 'leg' in S:
        g=S['leg'];rr=R['leg']
        for s,b in((1,'l'),(-1,'r')):
            z=s*g['z'];h,k,f=[(p[0],p[1],z) for p in(g['hip'],g['ank'],g['toe'])];L+=[cone(h,(lerp(h,k,.55)),rr[0],rr[1]*1.5,.08,I[b+'l1'],tag='body'),cone(lerp(h,k,.5),k,rr[1]*1.2,rr[1],.02,I[b+'l1'],tag='shank'),cone(k,(f[0]-g['ft']*.45,.045,z),rr[1],rr[2],.02,I[b+'l2'],tag='shank')]
            for a in(-.48,0,.48): e=(f[0]-g['ft']*.45+np.cos(a)*g['ft'],.022,z+np.sin(a)*g['ft']);L+=[cone((f[0]-g['ft']*.45,.04,z),e,rr[2]*1.05,rr[2]*.62,.012,I[b+'l3'],tag='shank'),cone(e,(e[0]+np.cos(a)*rr[2]*2.2,.008,e[2]+np.sin(a)*rr[2]*2.2),rr[2]*.5,rr[2]*.12,.006,I[b+'l3'],tag='claw')]
            L+=[cone((f[0]-g['ft']*.45,.04,z),(f[0]-g['ft']*.85,.02,z),rr[2]*.9,rr[2]*.4,.01,I[b+'l3'],tag='shank')]
            if g.get('web'): c0=np.array((f[0]-g['ft']*.45,.03,z));L+=[custom(lambda P,c0=c0:np.maximum.reduce([np.abs(P[:,1]-.024)-.008,np.hypot(P[:,0]-c0[0],P[:,2]-c0[2])-g['ft']*.90,np.abs(np.arctan2(P[:,2]-c0[2],P[:,0]-c0[0]))*.16-.075]),c0-V(.02,.03,g['ft']),c0+V(g['ft'],.03,g['ft']),.01,I[b+'l3'],tag='shank')]
    for q in S.get('more',[]): L+=q(S,I,H)
    return L,H
def bctx(prims,H,S,P,N):
    c=Ctx();c.P=P;c.N=N;c.q=H.inv(P).astype(F);c.tag=tags(prims,P);c.S=S;c.H=H;z=c.tag;big=lambda k:z.get(k,np.full(len(P),9.,F));c.head=smooth(.05,-.05,big('skull')-np.minimum(big('neck'),big('body')));c.beak=smooth(.006,-.004,big('beak')-np.minimum(big('skull'),.02));c.beak=np.where(big('beak')<.005,1.,0.);c.shank=np.where((big('shank')<.006)&(big('body')>.004),1.,0.);c.claw=big('claw')<.004;c.x=P[:,0];c.y=P[:,1];return c
def plum(c,col,body=1.,head=.35,back=(-1,-.25,0),beakc='#2a2622',shankc='#c9762a',brough=.35):
    P,N=c.P,c.N;fur=np.full(len(P),body,F);fur=fur+(head-fur)*c.head;ex,ey,ez,er=c.S['H']['eye'];q=c.q;d=np.sqrt((q[:,0]-ex)**2+(q[:,1]-ey)**2+(np.abs(q[:,2])-ez)**2);fur*=1-.95*smooth(er*2.,er*1.1,d);bk=smooth(.03,.0,c.tag['beak']);fur*=1-bk;fur*=1-c.shank;ru=np.full(len(P),.6,F);kd=np.zeros(len(P));bc=beakc(c) if callable(beakc) else np.tile(hexc(beakc),(len(P),1));m=c.beak>.5;col[m]=bc[m];ru[m]=brough;kd[m]=1;m=c.shank>.5;col[m]=hexc(shankc)*(1-.25*(np.sin(c.P[m,1:2]*170)>.3));ru[m]=.5;kd[m]=1;fur[m]=0;col[c.claw]=hexc('#1c1714');ru[c.claw]=.35;kd[c.claw]=1
    col=mix(col,hexc(c.S.get('lid','#17110f')),smooth(er*1.45,er*1.15,d));D=np.tile(np.array(back,F),(len(P),1));hd=np.stack([-np.ones(len(P)),q[:,1]*.3-.1,q[:,2]*.5],1)@c.H.M;D=D+(hd-D)*c.head[:,None];D=D-N*(D*N).sum(1,keepdims=True);cm=D/np.maximum(np.linalg.norm(D,axis=1,keepdims=True),.35);return np.clip(col,0,1).astype(F),(fur*c.S['fur']).astype(F),ru,kd,cm.astype(F)
def buildbird(name,S,out):
    QQ.BN[:]=QQ.BN;prims,H=bird(S);S['_eye']=eyespot(S,H,prims);er=S['H']['eye'][3];S['H']=dict(S['H'],eye=(*[float(x) for x in S['_eye'][0]],er));nb=len(BB);v,f=mesh(prims,S.get('vox',.011));A=adj(f,len(v));N=vnormals(v,f);W=weights(prims,v,nb,.05);W=lap(W,A,10);v=lap(v,A,1,.3);c,fur,ru,kd,cm=S['coat'](bctx(prims,H,S,v,N));gp=[]
    if 'scarf' in S:
        for k in list(ID): pass
        g0=dict(ID);ID.clear();ID.update({k:BI.get(k,0) for k in g0});nb0=len(QQ.BN);sv=QQ.BN[:];QQ.BN[:]=BB;import gear;gear.BN=BB;S2={**S,'J':{**S['J'],'spine':S['J']['pelvis']}};gp,fns=wear(prims,H,S2);ID.clear();ID.update(g0);QQ.BN[:]=sv;gear.BN=sv
        for fn in fns: fur=fur*(1-.82*smooth(.06,.016,np.abs(fn(v))))
    att=np.concatenate([N*.5,c,(fur/max(1e-4,S['fur']))[:,None]*.3],1);u,f2=simplify(v,f,S.get('tris',6000),att,[.12]*3+[.25]*3+[.1],err=.05);f2=order(f2,len(u));parts=[dict(name='skin',v=v[u],f=f2,n=N[u],c=c[u],fur=fur[u],furmax=S['fur'],rough=ru[u],kind=kd[u],comb=cm[u],w=W[u],opt=S.get('fo',dict(fq=64,lay=1.15)))]+gp
    if 'fold' in S:
        fp,fc=S['fold'](S,BI);v,f=mesh(fp,.011);A=adj(f,len(v));N=vnormals(v,f);W=weights(fp,v,nb,.05);cc=fc(v,N);u,f2=simplify(v,f,2600,np.concatenate([N*.5,cc],1),[.12]*3+[.3]*3,err=.05);n=len(u);cb=np.tile(np.array([-1,-.12,0],F),(n,1));parts.append(dict(name='fold',v=v[u],f=order(f2,n),n=N[u],c=np.clip(cc[u],0,1),fur=np.full(n,S['fur']*.5,F),furmax=S['fur'],rough=np.full(n,.55,F),kind=np.zeros(n),comb=cb,w=W[u],opt=dict(fq=52,lay=1.4)))
    if 'wing' in S: parts.append(wings(S))
    t=tailfan(S)
    if t: parts.append(t)
    J=S['J'];g=S.get('leg');sp=S.get('wing',{}).get('span',.5);sh=np.array(J.get('wing',J['chest']),float);at=[J['pelvis'],J['chest'],J['neck'],J['neck2'],J['head'],H(.3,-.2,0),J['tail']]
    for s in(1,-1): at+=[sh*[1,1,s],sh*[1,1,s]+[-.06*sp,.02,sp*.30*s],sh*[1,1,s]+[.06*sp,.03,sp*.56*s]]
    for s in(1,-1): at+=[(g['hip'][0],g['hip'][1],s*g['z']),(g['ank'][0],g['ank'][1],s*g['z']),(g['toe'][0]-g['ft']*.45,.045,s*g['z'])] if g else [(J['pelvis'][0],J['pelvis'][1]-.2,s*.1)]*3
    sc=S.get('scarfat',J['neck']);at+=[sc,(sc[0]-.3,sc[1],sc[2])]
    meta=dict(name=name,rig='bird',bones=[dict(n=BB[i],p=BP[i],at=[round(float(x),4) for x in at[i]]) for i in range(nb)],eyes=eyes(S,H),lift=float(-parts[0]['v'][:,1].min()) if g else 0,**S.get('meta',{}));pack(f'{out}/{name}.bin',parts,meta);print(name,len(parts[0]['v']),'v',os.path.getsize(f'{out}/{name}.bin')//1024,'KB',flush=True)
BS={}
# beaks, in head space
def bk_cone(L=1.3,h=.42,w=.36,hook=0,jaw=.8,at=(.75,-.08)): return lambda H,r,I:[cone(H(at[0],at[1]+.08,0),H(at[0]+L*.55,at[1]+.06,0),r*h,r*h*.62,.03,I['head'],sq=w/h,tag='beak'),cone(H(at[0]+L*.5,at[1]+.05,0),H(at[0]+L,at[1]-.02-hook,0),r*h*.62,r*.05,.03,I['head'],sq=w/h,tag='beak'),cone(H(at[0],at[1]-h*.62,0),H(at[0]+L*jaw,at[1]-h*.40-hook*.3,0),r*h*.52,r*.05,.012,I['jaw'],sq=.8*w/h,tag='beak')]
def bk_duck(H,r,I): return [cone(H(.72,.05,0),H(1.5,-.20,0),r*.42,r*.34,.05,I['head'],sq=.42,sqax=H.d(.25,1,0),tag='beak'),ell(H(1.72,-.24,0),(r*.42,r*.13,r*.40),.05,I['head'],rot=H.M,tag='beak'),cone(H(.70,-.30,0),H(1.70,-.44,0),r*.30,r*.28,.012,I['jaw'],sq=.35,sqax=H.d(.1,1,0),tag='beak')]
# ---- duck (hero)
def coat_duck(c):
    nz=fbm(c.P,7);n2=noise(c.P,26);col=np.tile(hexc('#e2b23a'),(len(c.P),1));col=mix(col,hexc('#c98f22'),smooth(.2,.9,c.N[:,1]+nz*.4)*.55*(1-c.head));col=mix(col,hexc('#f3dc8e'),smooth(0,-.8,c.N[:,1])*.7);col=mix(col,hexc('#eec043'),c.head*.7);col*=1+.10*n2[:,None];return plum(c,col,1.,.55,beakc=lambda c:mix(np.tile(hexc('#dd7a1c'),(len(c.P),1)),hexc('#b8560f'),smooth(1.5,2.0,c.q[:,0])),shankc='#d8731c')
def dkw(kind,t,q,k):
    base=hexc('#e0ae38');e=hexc('#f4e3a6')
    if kind=='s' and .10<t<.62: base=hexc('#2f6f9a')*(.8+.4*q) if q<.80 else hexc('#f6efdc')
    if kind=='p': base=hexc('#d9a02c')
    if kind=='a': return base
    return base*(1-.16*(k==0))*(1-.25*(1-q)*.6)+(e-base)*max(0,q-.82)*2.2
def fold(col,L=.60,h=.20,x=-.02,y=.60,z=.235,tilt=.10,th=.055,tip=.30):
    def g(S,I):
        P=[]
        for s in(1,-1): P+=[ell((x,y,s*z),(L*.5,h,th),.04,I['chest'],rot=frame((1,tilt,-.10*s),(0,1,0.12*s))),cone((x-L*.25,y-.02-tilt*L*.2,s*(z-.005)),(x-L*.5-tip,y-.02-tilt*(L*.5+tip)*.8,s*(z-.12)),h*.55,.035,.05,(I['chest'],I['pelvis']),sq=.32)]
        return P,col
    return g
def dfold(v,N): u=smooth(.25,-.55,v[:,0]);row=np.sin((v[:,0]*1.0-v[:,1]*.55)*42+3*noise(v,3));c=np.tile(hexc('#d69c2a'),(len(v),1));c=c*(1-.16*(row>.55))[:,None];b=smooth(.03,.0,np.abs(v[:,0]+.18-(v[:,1]-.6)*.3)-.05)*smooth(.62,.56,v[:,1]);c=mix(c,hexc('#2a6a96'),b*.95);return mix(c,hexc('#f0dc9a'),smooth(.7,1.,u)*.5)
BS['duck']=dict(J=dict(pelvis=(-.30,.50,0),chest=(.20,.52,0),neck=(.38,.72,0),neck2=(.42,.92,0),head=(.50,1.10,0),tail=(-.66,.62,0),wing=(.12,.66,.24)),R=dict(rump=.24,mid=.275,breast=.255,nk0=.15,nk=.105,head=.165,tail=.075,leg=(.10,.042,.034)),sq=.96,fur=.042,tris=11000,vox=.010,H=dict(skull=(1.08,.98,.90),eye=(.30,.24,.80,.16),look=(.35,.1,.95),sink=.55,beak=[bk_duck]),leg=dict(hip=(-.10,.36),ank=(-.16,.20),toe=(-.02,.03),z=.13,ft=.21,web=1),wing=dict(span=.98,chord=.40,col=dkw,np=9,ns=9,fw=.055,rnd=.6),fan=dict(at=(-.62,.60,0),L=.26,spread=.55,rise=.32,W=.05,n=9,col=lambda a,s,k:hexc('#e8c158')*(1-.2*(k==0))),fold=fold(dfold),scarf=dict(at=(.385,.76,0),ax=(.25,.97,0),r=.30,w=.042,knot=(.235,.80,.03),len=.52,col='#9c1c16'),scarfat=(.215,.80,.03),strap=dict(at=(.02,.52,0),n=(.62,.30,.42),pouch=(-.02,.42,.30),sz=(.105,.085,.042),r=.52),iris='#2a1508',lid='#a8761c',open=.85,coat=coat_duck,meta=dict(gait=dict(kind='waddle')))
# ---- crow (hero and enemy)
def coat_crow(c): nz=fbm(c.P,8);col=np.tile(hexc('#16161c'),(len(c.P),1));col=mix(col,hexc('#262a3d'),smooth(0,.8,c.N[:,1]+nz*.5)*.75);col*=1+.2*noise(c.P,26)[:,None];return plum(c,col,1.,.5,beakc='#1b1a1c',shankc='#1d1b1d',brough=.3)
crw=lambda kind,t,q,k:hexc('#191a22')*(1+.5*q-.25*(k==0))+np.array([.0,.01,.035],F)*(kind!='a')
def cfold(v,N): row=np.sin((v[:,0]-v[:,1]*.5)*44+3*noise(v,3));return np.tile(hexc('#1b1c26'),(len(v),1))*(1-.3*(row>.6))[:,None]+np.array([.01,.012,.04],F)*smooth(0,1,N[:,1])[:,None]
CR=dict(J=dict(pelvis=(-.28,.56,0),chest=(.18,.68,0),neck=(.32,.84,0),neck2=(.38,.95,0),head=(.46,1.04,0),tail=(-.60,.46,0),wing=(.12,.80,.18)),R=dict(rump=.17,mid=.205,breast=.205,nk0=.155,nk=.135,head=.165,tail=.06,leg=(.10,.035,.026)),sq=.92,fur=.05,vox=.010,H=dict(skull=(1.08,.92,.88),eye=(.42,.16,.74,.125),look=(.45,.08,.9),beak=[bk_cone(1.55,.36,.27,.10)]),leg=dict(hip=(-.06,.46),ank=(-.14,.24),toe=(-.01,.03),z=.10,ft=.17),wing=dict(span=1.15,chord=.40,col=crw,np=9,ns=9,fw=.055,rnd=.3),fan=dict(at=(-.55,.47,0),L=.46,spread=.30,rise=-.20,W=.055,n=9,col=lambda a,s,k:hexc('#181922')*(1+.4*s)),fold=fold(cfold,.52,.165,-.02,.70,.175,.32,.05,.28),iris='#1c0f0a',lid='#101014',open=.9,coat=coat_crow)
BS['crow']={**CR,'tris':11000,'scarf':dict(at=(.335,.86,0),ax=(.45,.89,0),r=.30,w=.040,knot=(.175,.94,.03),len=.52,col='#a01c17'),'scarfat':(.155,.94,.03),'strap':dict(at=(.02,.66,0),n=(.62,.30,.42),pouch=(.0,.55,.235),sz=(.10,.08,.04),r=.48),'meta':dict(gait=dict(kind='run'))}
FLY=lambda b,**k:{q:v for q,v in {**b,**k}.items() if q not in('fold','leg')}
BS['crowfly']=FLY(CR,R=dict(CR['R'],rump=.125,mid=.16,breast=.165,nk0=.13,nk=.115,head=.15),fur=.04,tris=4200,vox=.012,J={**CR['J'],'pelvis':(-.30,.66,0),'chest':(.18,.70,0),'neck':(.36,.76,0),'neck2':(.46,.80,0),'head':(.56,.83,0),'tail':(-.62,.63,0)},fan=dict(CR['fan'],at=(-.56,.64,0),rise=0,spread=.42))
# ---- gull, pelican, hawk, owl, parrot
flat=lambda y=.70,nk=.10,hd=.08:dict(pelvis=(-.32,y-.02,0),chest=(.18,y,0),neck=(.36,y+.05,0),neck2=(.46,y+.09,0),head=(.56,y+.10,0),tail=(-.62,y-.03,0),wing=(.12,y+.10,.16))
RF=dict(rump=.115,mid=.150,breast=.150,nk0=.115,nk=.10,head=.135,tail=.04)
def simple(top,bot,head,beak,cut=.05,extra=None,**k):
    def f(c):
        nz=fbm(c.P,8);col=np.tile(hexc(top),(len(c.P),1));col=mix(col,hexc(bot),smooth(cut+.1,cut-.25,c.N[:,1]+nz*.2));col=mix(col,hexc(head),c.head)
        if extra: col=extra(c,col,nz)
        col*=1+.10*noise(c.P,26)[:,None];return plum(c,col,1.,.5,beakc=beak,**k)
    return f
def gw(kind,t,q,k):
    if kind=='p': b=hexc('#c3c8cc') if t>.35 or q<.45 else hexc('#1b1b1f');b=hexc('#f4f4f2') if t<.3 and q>.92 else b
    else: b=hexc('#b3bac1') if q<.85 else hexc('#f4f4f2')
    return b*(1-.12*(k==0))
BS['gull']=dict(J=flat(),R=RF,fur=.036,tris=4200,vox=.012,H=dict(skull=(1.05,.95,.88),eye=(.42,.18,.74,.13),look=(.45,.05,.9),beak=[bk_cone(1.25,.27,.22,.14)]),wing=dict(span=1.42,chord=.30,col=gw,np=9,ns=10,fw=.040),fan=dict(at=(-.56,.67,0),L=.34,spread=.42,W=.05,col=lambda a,s,k:hexc('#f3f3f0')),iris='#d8c06a',lid='#8a4a2a',open=.9,coat=simple('#aab2ba','#f5f5f2','#f7f7f4','#dfa526'))
def pouch(H,r,I): return [cone(H(.7,.10,0),H(3.4,-.55,0),r*.34,r*.12,.03,I['head'],sq=.75,tag='beak'),cone(H(.55,-.30,0),H(3.2,-.66,0),r*.30,r*.09,.02,I['jaw'],tag='beak'),ell(H(1.55,-.66,0),(r*1.25,r*.55,r*.32),.06,I['jaw'],rot=frame(H.d(1,-.2,0)),tag='beak')]
pw=lambda kind,t,q,k:(hexc('#1d1c1e') if (kind=='p') or (kind=='s' and q>.55) else hexc('#f3f1ea'))*(1-.10*(k==0))
BS['pelican']=dict(J=dict(flat(.70),neck=(.34,.80,0),neck2=(.36,.94,0),head=(.48,1.02,0)),R=dict(RF,rump=.18,mid=.20,breast=.185,nk0=.12,nk=.080,head=.130),fur=.04,tris=4600,vox=.012,pitch=-.08,H=dict(skull=(1.1,.9,.85),eye=(.40,.22,.74,.12),look=(.4,.1,.9),beak=[pouch]),wing=dict(span=1.45,chord=.42,col=pw,np=9,ns=11,fw=.042),fan=dict(at=(-.56,.67,0),L=.24,spread=.5,W=.05,col=lambda a,s,k:hexc('#efede6')),iris='#d8cfa0',lid='#d8963a',open=.9,coat=simple('#f3f1ea','#efece2','#f6f0dc',lambda c:mix(np.tile(hexc('#e8a23c'),(len(c.P),1)),hexc('#d9762e'),smooth(1.,3.2,c.q[:,0]))))
def bar(a,b,f): return lambda kind,t,q,k:(hexc(a) if np.sin(q*f+t*3)>-.1 else hexc(b))*(1-.14*(k==0))*(1.05 if kind!='p' else .9)
BS['hawk']=dict(J=flat(),R=dict(RF,head=.150,breast=.165),fur=.042,tris=4400,vox=.012,H=dict(skull=(1.0,.95,.92),eye=(.48,.16,.66,.17),look=(.62,.0,.78),beak=[bk_cone(.72,.32,.26,.34,.55)],more=[lambda H,r,I:[ell(H(.45,.36,s*.60),(r*.42,r*.13,r*.24),.03,I['head'],rot=H.M,tag='skull') for s in(1,-1)]]),wing=dict(span=1.32,chord=.46,col=bar('#8a5a36','#4a2f1c',17),np=9,ns=9,fw=.056,rnd=.7,fan=.95),fan=dict(at=(-.54,.67,0),L=.46,spread=.62,W=.075,n=9,col=lambda a,s,k:hexc('#b5562c') if s<.82 or s>.92 else hexc('#2a1810')),iris='#c98a22',lid='#2a1a10',open=.72,coat=simple('#6b4629','#e2cfae','#7d5432',lambda c:mix(np.tile(hexc('#d9a93a'),(len(c.P),1)),hexc('#22201f'),smooth(.95,1.15,c.q[:,0])),extra=lambda c,col,nz:mix(col,hexc('#5b3a22'),(np.sin(c.P[:,0]*60+nz*8)>.5)*smooth(-.1,-.5,c.N[:,1])*(1-c.head)*.6)))
def owlface(c,col,nz):
    q=c.q;z=np.abs(q[:,2]);d=np.hypot(q[:,1]-.05,(z-.42)*1.0);f=smooth(.62,.50,d)*smooth(.0,.35,q[:,0]);col=mix(col,hexc('#d9c4a2'),f);col=mix(col,hexc('#3a2617'),smooth(.07,.02,np.abs(d-.60))*smooth(-.1,.3,q[:,0])*.8);bars=np.sin(c.P[:,1]*55+nz*10)>.3;return mix(col,hexc('#4a3220'),bars*(1-c.head)*.5)
BS['owl']=dict(J=dict(pelvis=(-.20,.55,0),chest=(.10,.72,0),neck=(.20,.90,0),neck2=(.23,.98,0),head=(.26,1.06,0),tail=(-.46,.42,0),wing=(.04,.86,.20)),R=dict(rump=.17,mid=.24,breast=.24,nk0=.22,nk=.21,head=.235,tail=.06),fur=.065,tris=4800,vox=.012,H=dict(skull=(.88,.92,1.10),eye=(.62,.08,.40,.24),look=(.90,.03,.42),sink=.5,beak=[bk_cone(.34,.17,.14,.22,.5,(.78,-.12))],more=[lambda H,r,I:[ear(H(-.02,.62,s*.62),H.d(-.1,1,s*.55),H.d(.9,0,.4),r*.55,r*.20,r*.05,.2,.3,k=.05,bones=I['head'],tag='skull') for s in(1,-1)]]),wing=dict(span=1.12,chord=.48,col=bar('#a37d55','#5b3f27',19),np=9,ns=9,fw=.060,rnd=.8,fan=.95),fan=dict(at=(-.40,.45,0),L=.28,spread=.5,rise=-.35,W=.07,n=8,col=lambda a,s,k:hexc('#8a6642') if np.sin(s*22)>-.2 else hexc('#4a3320')),iris='#e39a1c',lid='#2b1c10',open=.95,eyeo=dict(ir=.97,pr=.50),coat=simple('#7d5a3a','#c9ab80','#8a6644','#2c2723',extra=owlface))
def pfeath(kind,t,q,k): b={'p':'#1f5fc0','s':'#2a78d8','c0':'#e0b52a','c1':'#c8211c','a':'#c8211c'}[kind];return hexc(b)*(1-.15*(k==0))*(1-.2*q*(kind=='p'))
BS['parrot']=dict(J=flat(),R=dict(RF,head=.150),fur=.036,tris=4400,vox=.012,H=dict(skull=(1.0,1.02,.90),eye=(.46,.14,.70,.12),look=(.5,.05,.88),beak=[bk_cone(.62,.52,.36,.62,.42,(.62,.02))]),wing=dict(span=1.15,chord=.36,col=pfeath,np=9,ns=9,fw=.048),fan=dict(at=(-.54,.67,0),L=.92,spread=.13,W=.045,n=7,rnd=.5,col=lambda a,s,k:hexc('#c8211c')*(1-s*.3)+hexc('#1f5fc0')*s*.35),iris='#e8dca0',lid='#efe6da',open=.9,coat=simple('#c8211c','#b51a18','#cf2620',lambda c:mix(np.tile(hexc('#e8ddc8'),(len(c.P),1)),hexc('#1c1a1a'),smooth(-.05,-.3,c.q[:,1])),extra=lambda c,col,nz:mix(col,hexc('#efe8dc'),smooth(.42,.3,np.hypot(c.q[:,0]-.5,c.q[:,1]-.02))*smooth(.4,.6,np.abs(c.q[:,2])))))
# ---- penguin
def coat_pen(c):
    P=c.P;nz=fbm(P,8);fr=c.N[:,0]+.25*nz-np.abs(c.N[:,2])*.35;col=np.tile(hexc('#1b1e27'),(len(P),1));col=mix(col,hexc('#2f3442'),smooth(-.2,-.9,c.N[:,0])*.6);bel=smooth(.02,.20,fr)*smooth(1.06,.94,P[:,1])*(np.abs(P[:,2])<.30);col=mix(col,hexc('#f3efe6'),bel*(1-c.tag['flip']*0>-1)*(c.tag['flip']>.004));col=mix(col,hexc('#e9a52c'),smooth(.16,.08,np.hypot(P[:,1]-1.03,(np.abs(P[:,2])-.13)*1.4))*smooth(-.1,.2,c.N[:,0]+.35)*.9);col*=1+.10*noise(P,30)[:,None];return plum(c,col,.55,.4,(-.2,-1,0),beakc=lambda c:mix(np.tile(hexc('#1b1a1c'),(len(P),1)),hexc('#d9762e'),smooth(-.16,-.28,c.q[:,1])),shankc='#2a2628')
def flip(S,I,H): return [cone((.02,.92,s*.235),(-.06,.52,s*.40),.085,.035,.03,I['lw1' if s>0 else 'rw1'],sq=.30,sqax=(0,.35,s*1.),tag='flip') for s in(1,-1)]
BS['penguin']=dict(J=dict(pelvis=(-.03,.42,0),chest=(.03,.78,0),neck=(.02,.98,0),neck2=(.03,1.06,0),head=(.06,1.16,0),tail=(-.24,.16,0),wing=(.02,.92,.235)),R=dict(rump=.255,mid=.275,breast=.225,nk0=.165,nk=.14,head=.155,tail=.045,leg=(.10,.055,.045)),mid=(0,.55,0),sq=1.0,fur=.022,tris=5600,vox=.012,H=dict(skull=(1.05,.98,.92),eye=(.42,.16,.74,.11),look=(.5,.05,.85),beak=[bk_cone(1.35,.24,.20,.16)]),leg=dict(hip=(.0,.24),ank=(-.03,.12),toe=(.10,.03),z=.12,ft=.17,web=1),more=[flip],iris='#5a3018',lid='#14161c',open=.9,coat=coat_pen,meta=dict(gait=dict(kind='waddle')))
if __name__=='__main__':
    from multiprocessing import Pool
    def go(k):
        try: buildbird(k,BS[k],'./work/out/c')
        except Exception as e:
            import traceback;traceback.print_exc();print('FAIL',k,e)
    with Pool(2) as p: p.map(go,sys.argv[1:] or list(BS),chunksize=1)
