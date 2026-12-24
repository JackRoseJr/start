from build import *
H=.0055
def armcut(m,P,cut,r=.14):# positive beyond the cut on the forearm
    out=np.full(P.shape[:3],-1.)
    for s in'LR':
        a,b=m.j['fore'+s],m.j['hand'+s];t,L=limb(P,a,b);ds=np.linalg.norm(P-a-(np.clip(t,-.05,.6))[...,None]*nrm(b-a),axis=-1);out=np.maximum(out,np.where(ds<r,t-cut*L,-1))
    return out
def armfold(m,P,seed,amp=.005):
    o=np.zeros(P.shape[:3])
    for s in'LR':
        S,E,Wr=m.j['arm'+s],m.j['fore'+s],m.j['hand'+s]
        for a,b,c0,wd in((S,E,1.,.10),(E,Wr,0.,.09),(E,Wr,.85,.07),(S,E,.15,.09)):
            t,L=limb(P,a,b);near=np.linalg.norm(P-(a+(b-a)*np.clip(t/L,0,1)[...,None]),axis=-1)<.13
            o+=near*amp*np.exp(-((t-c0*L)/wd)**2)*folds(P,nrm(b-a)+np.array([.15,.1,.35 if s=='L' else -.35])*.6,17,seed,1.5,8)*1.1
    return np.clip(o,-amp*1.6,amp*1.9)
def coatlike(m,P,h,B,o,seed):
    j=m.j;C=m.closed(B,h,o.get('close',.035));y,z,x=P[...,1],P[...,2],P[...,0]
    th=o['th']+0*y;th=th+o.get('loose',0)*np.exp(-((y-(j['spine'][1]-.02))/.12)**2)
    w=armfold(m,P,seed,o.get('af',.005));tor=1-sm(j['armL'][0]-.02,j['armL'][0]+.05,np.abs(x))
    w=w+tor*o.get('tf',.0035)*(folds(P,(.35,1,.2),8,seed+3,1.8,6)*np.exp(-((y-j['spine'][1])/.13)**2)+.6*folds(P,(.8,.7,0),6,seed+5,1.6,5)*np.exp(-((y-j['chest'][1]-.1)/.14)**2))
    return C-th-w
def collar(m,P,r,hgt,th,open_=.0,tilt=.22,up=.0):
    n=m.j['neck'];q=P-n-np.array([0,up,.004]);y=q[...,1]+tilt*q[...,2]*-1
    R=np.hypot(q[...,0],q[...,2]*.96+.004);d=np.abs(R-(r+.18*np.clip(y,0,.1)))-th/2;d=np.maximum(d,np.abs(y-hgt/2)-hgt/2)
    if open_:d=np.maximum(d,open_-np.abs(q[...,0])-(q[...,2]<0)*1.)
    return d
def boots(m,P,h,B,top,seed,puff=.004,toe=.0):
    C=m.closed(B,h,.022);y=P[...,1];d=C-.006-puff*sm(.12,.3,y)
    for s in'LR':
        f=m.j['foot'+s];k=1 if s=='L' else -1
        # rounded toe cap and heel counter
        d=smin(d,prim(P,'ell',c=(f[0]+.018*k,.062,f[2]+.125),r=(.056+toe,.044+toe*.6,.095+toe)),.03);d=smin(d,prim(P,'ell',c=(f[0],.07,f[2]-.03),r=(.046,.05,.052)),.03)
    a=np.exp(-((y-.15)/.045)**2);d=d-.0055*a*folds(P,(.1,1,.25),19,seed,1.2,9)-.0028*folds(P,(.2,1,.1),9,seed+1,1.4,6)*sm(.15,.25,y)
    d=np.where(np.abs(y-top+.012)<.014,d-.0035,d)
    return smax(d,y-top,.004),d
def sole(m,P,d,h,t=.028):# extrude the boot outline
    y0=int(round((t+.012-P[0,0,0,1])/h));sl=d[:,y0:y0+3,:].min(1);sl=ndi.gaussian_filter(sl,1)[:,None,:]
    y=P[...,1];return smax(smax(sl-.0045,y-t-.004,.003),.0015-y,.003)
def gloves(m,P,h,B,top,seed,th=.0035,cuff=.006):
    C=m.closed(B,h,.007);C=np.minimum(C,B-.001);cut=armcut(m,P,top);d=C-th-.0012*folds(P,(.5,.5,.6),30,seed,1.4,20);out=np.full(P.shape[:3],1.)
    for s in'LR':
        a,b=m.j['fore'+s],m.j['hand'+s];t,L=limb(P,a,b);q=t-top*L;d=d-cuff*np.exp(-((q-.012)/.016)**2);out=np.minimum(out,np.where(np.linalg.norm(P-b-m.hand[s.lower()]['mid']*.045,axis=-1)<.165,-q,1.))
    return smax(d,out,.003)
def region(m,xs,ys,zs,h=H):P,lo,h=m.grid((-xs,ys[0],zs[0]),(xs,ys[1],zs[1]),h);return P,lo,h,m.body_sdf(P)
def legw(m,mixf):
    def f(v,w):
        w=w.copy();k=mixf(v);side=sm(-.05,.05,v[:,0]);t=np.zeros_like(w);t[:,BI['hips']]=.24;t[:,BI['legL']]=.76*side;t[:,BI['legR']]=.76*(1-side);return w*(1-k)[:,None]+t*k[:,None]
    return f
def surf(m,li,x,y,back=False):
    L=m.layers[li];tm=L.setdefault('tm',trimesh.Trimesh(L['v'],L['f'],process=False));o=np.array([[x,y,-1. if back else 1.]]);d=np.array([[0,0,1. if back else -1.]]);loc,_,fi=tm.ray.intersects_location(o,d,multiple_hits=False)
    if not len(loc):return None
    n=tm.face_normals[fi[0]];return loc[0],n
def anchor(m,name,li,x,y,back=False):
    r=surf(m,li,x,y,back)
    if r is not None:m.anch.setdefault(name,[]).append([round(float(q),4) for q in np.concatenate(r)])
    else:print('  no anchor',name,x,y)
def handanch(m):
    for sd,S in(('l','L'),('r','R')):
        h=m.hand[sd];m.anch['hand'+S]=[[round(float(q),4) for q in np.concatenate([h['wr'],h['mid'],h['row'],h['pn'],h['kn'].mean(0)])]]
def head_common(m):
    e={s:m.J(s+'-eye') for s in'lr'};ev={}
    for s in'lr':
        ids=sorted({v for f in F[f'helper-{s}-eye'] for v,_ in f});P=m.V[ids];c=(P.max(0)+P.min(0))/2;ev[s]=[*np.round(c,4).tolist(),round(float((P.max(0)-P.min(0))[0]/2),4),round(float(P[:,2].max()),4)]
    m.anch['eye']=[ev['l'],ev['r']];ey=np.array(ev['l'][:3])
    lq=[ALL[int(k)] for k in json.load(gzip.open(R+'uv_layers/lips_solid.json.gz'))];lp=np.array([m.V[[v for v,_ in F['body'][q]]].mean(0) for g,q in lq if g=='body']);lp=lp[lp[:,2]>lp[:,2].max()-.014];m.mouth=np.array([0,(lp[:,1].max()+lp[:,1].min())/2,lp[:,2].max()]);m.mw=np.abs(lp[:,0]).max();m.anch['mouth']=[np.round(m.mouth,4).tolist()]
    tm=m.tm;roots={}
    # scalp
    hw=m.w[:,BI['head']];y0=ey[1];tr=m.tri;c=m.V[tr].mean(1);n=tm.face_normals;ar=tm.area_faces;ishead=hw[tr].min(1)>.5
    ear=np.abs(c[:,0])>.058;zc=ey[2]
    ax=np.abs(c[:,0]);line=y0+.062-1.1*np.clip(ax-.035,0,.03)*1.0  # hairline height at the front
    front=c[:,2]>zc-.055;scalp=ishead&(n[:,1]>-.75)&np.where(front,c[:,1]>line,np.where(c[:,2]>zc-.095,c[:,1]>y0+.02,c[:,1]>y0-.055+.35*np.clip(zc-.13-c[:,2],-1,0)))
    earbox=(ax>.066)&(c[:,1]<y0+.032)&(c[:,2]>zc-.125)&(c[:,2]<zc-.06);scalp&=~earbox
    m.scalp=scalp
    def samp(mask,k,seed,lift=0):
        idx=np.where(mask)[0];p=ar[idx]/ar[idx].sum();r=np.random.default_rng(seed);f=r.choice(idx,k,p=p);u=r.random((k,2));s_=u.sum(1)>1;u[s_]=1-u[s_];T=m.V[tr[f]];q=T[:,0]+(T[:,1]-T[:,0])*u[:,:1]+(T[:,2]-T[:,0])*u[:,1:];nn=nrm((tm.vertex_normals[tr[f]]).mean(1));return np.concatenate([q+nn*lift,nn],1)
    m.samp=samp;m.fc=c;m.fn=n;m.ishead=ishead;m.eye0=ey
    # brows: lay strands along an arch above each eye
    B=[];r=np.random.default_rng(3)
    for k in(1,-1):
        for i in range(150):
            t=r.random();x=ey[0]*(.42+1.28*t);y=ey[1]+.0165+.0075*np.sin(np.clip(t*1.25,0,1)*np.pi*.62)-.006*max(0,t-.62)/.38+(r.random()-.5)*.0085*(1-.62*t)
            loc,_,fi=tm.ray.intersects_location([[k*x,y,1.]],[[0,0,-1.]],multiple_hits=False)
            if len(loc):
                nn=tm.face_normals[fi[0]];d=nrm(np.array([k*1.,.55-1.0*t,0]));d=nrm(d-nn*np.dot(d,nn));B.append(np.concatenate([loc[0]+nn*.0004,nn,d]))
    m.brow=np.array(B)
    La=[]
    for s in'lr':
        for g in(1,2):
            fs=F[f'helper-{s}-eyelashes-{g}']
            for f in fs:
                p=m.V[[v for v,_ in f]];d=m.bodytree.query(p)[0];o=np.argsort(d);a,b=p[o[0]],p[o[1]];
                far=p[o[2:]].mean(0)
                for u in(.25,.75):
                    q=a+(b-a)*u;La.append(np.concatenate([q,far-q,[g-1]]))
    m.lash=np.array(La)
def finish_skin(m,keep_fn):
    import skin;c=m.V[m.quads].mean(1);skin.headskin(m,keep_fn(c,m.w[m.quads].mean(1)))
def do(m,mat,P,lo,h,d,n,**k):m.emit(mat,P,lo,h,d,n,**k);return len(m.layers)-1

def wren():
    m=Man('wren');j=m.j;head_common(m);handanch(m);waist=j['hips'][1]+.10
    P,lo,h,B=region(m,.62,(j['hips'][1]-.30,j['neck'][1]+.07),(-.27,.30));y,x,z=P[...,1],P[...,0],P[...,2]
    T=coatlike(m,P,h,B,dict(th=.009,loose=.004,close=.05),1);up=np.maximum(T,waist-.02-y);up=np.maximum(up,armcut(m,P,.62));up=np.maximum(up,(y-j['neck'][1]-.004)+.35*(z-j['neck'][2])*1.)
    # turned-back cuffs
    for s in'LR':
        a,b=j['fore'+s],j['hand'+s];t,L=limb(P,a,b);near=np.linalg.norm(P-a-t[...,None]*nrm(b-a),axis=-1)<.1;q=t-.62*L;c=np.where(near,np.maximum(T-.0055,np.maximum(q-.002,-q-.052)),1.);up=smin(up,c,.004)
    # flared skirt, hollow, split at the front, soft flutes
    yk=waist-y;t=np.clip(yk/.27,0,1.2);ph=np.arctan2(x,z-j['hips'][2]);rx=.128+.085*t**.85+.02*t*np.exp(-((y-j['hips'][1])/.08)**2);rz=.108+.092*t**.85;R=np.hypot(x/rx,(z-j['hips'][2]+.004)/rz);fl=1+.055*t*np.sin(ph*9+2*noise3(P*5,3))+.03*t*np.sin(ph*5+1)
    q=(R/fl-1)*np.minimum(rx,rz);shell=np.abs(q)-.0055;hem=y-(waist-.265+.02*np.cos(ph));sk=smax(shell,-hem,.004);sk=np.maximum(sk,y-waist-.012);sk=np.maximum(sk,(.006+.10*np.clip(yk-.02,0,1))-np.abs(x-.008)-(z<j['hips'][2])*1.);sk=np.where(np.abs(-hem+.0)<.02,sk-.0015,sk)
    G=smin(up,sk,.012);G=smin(G,collar(m,P,.066,.05,.009,.012,up=-.022),.012)
    # double-breasted overlap edge
    fr=(z>0)&(y>waist)&(y<j['neck'][1]-.03);G=np.where(fr&(x>-.052-.02*(y-waist))&(x<.2),G-.0035*sm(-.056,-.050,x+.02*(y-waist)),G)
    c=do(m,'coat',P,lo,h,G,26000,wfun=legw(m,lambda v:sm(waist-.02,waist-.16,v[:,1])*(np.abs(v[:,0])<.36)))
    C=m.closed(B,h,.05);b=np.maximum(np.abs(C-.0165)-.0055,np.abs(y-waist-.006+.02*z)-.021);b=np.maximum(b,np.abs(x)-.3);do(m,'belt',P,lo,h,b-.0008,4200)
    st=np.maximum(np.abs(T-.003)-.0075,np.abs(x*.80+(y-(waist+.20))*-.62)-.016);st=np.maximum(st,waist-y);st=np.maximum(st,np.abs(x)-j['armL'][0]);do(m,'belt',P,lo,h,st,4200)
    # scarf: two wrapped coils and a knot
    n=j['neck'];nz=noise3(P*np.array([14,30,14],np.float32),7)
    def coil(cy,R0,r,tx,tz,sd):
        q=P-n-np.array([0,cy,.006]);yy=q[...,1]+tx*q[...,0]+tz*q[...,2];a=np.arctan2(q[...,0],q[...,2]);RR=np.hypot(q[...,0],q[...,2]*.93)-R0;return np.hypot(RR,yy*.82)-r*(1+.16*np.sin(a*3+sd))-.0045*folds(np.stack([a*.05,yy,RR],-1),(.2,1,.7),34,sd,1.1,30)
    S=smin(coil(-.012,.064,.022,.12,.20,1),coil(.018,.060,.019,-.16,.12,4),.008);S=smin(S,prim(P,'ell',c=n+np.array([.035,-.035,.082]),r=(.026,.022,.018)),.01);S=smin(S,prim(P,'cap',a=n+np.array([.037,-.04,.085]),b=n+np.array([.058,-.17,.118]),r1=.017,r2=.026)-.004*folds(P,(1,.1,0),32,9,1.,12),.012);S=np.maximum(S,.004-np.where(y>n[1]+.02,B,9)*1.)if 0 else S;do(m,'scarf',P,lo,h,S,9000)
    P,lo,h,B=region(m,.27,(.28,waist+.03),(-.22,.24));y=P[...,1];C=m.closed(B,h,.016);kn=sum(np.exp(-((y-j['shinL'][1]+o)/.05)**2) for o in(0,));d=C-.0065-.0045*kn*folds(P,(.15,1,.5),18,12,1.6,8)-.003*folds(P,(.5,1,.1),7,14,1.8,5)-.004*np.exp(-((y-.40)/.05)**2)*folds(P,(0,1,.2),20,15,1.4,7);d=np.maximum(d,np.maximum(.33-y,y-waist-.02));do(m,'trouser',P,lo,h,d,9000)
    P,lo,h,B=region(m,.30,(-.006,.46),(-.20,.40),.005);b,raw=boots(m,P,h,B,.425,21);do(m,'boot',P,lo,h,b,9000);do(m,'sole',P,lo,h,sole(m,P,raw,h),2600)
    # straps round the boot
    y=P[...,1];st=np.maximum(np.abs(raw+.0025)-.0028,np.minimum(np.abs(y-.155-.25*(P[...,2]-.0))-.010,np.abs(y-.375)-.012));do(m,'belt',P,lo,h,st,4200)
    P,lo,h,B=region(m,.62,(j['handL'][1]-.22,j['handL'][1]+.16),(-.04,.46),.0045);do(m,'glove',P,lo,h,gloves(m,P,h,B,.72,31),9000)
    for k in(1,-1):
        for i,yy in enumerate((.035,.10,.165,.225)):anchor(m,'button',c,(.036+.007*i)*k-.012,waist+yy)
    anchor(m,'buckle',c+1,0,waist+.006);anchor(m,'pouch',c+1,-.115,waist+.004)
    finish_skin(m,lambda c,w:(w[:,BI['head']]+w[:,BI['neck']]>.35)&(c[:,1]>j['neck'][1]-.035))
    sc=m.samp(m.scalp,3800,5,.0005);m.roots={'scalp':sc,'brow':m.brow,'lash':m.lash};return m

def tugmask(m):
    c_=m.fc;e=m.eye0;mo=m.mouth;ax=np.abs(c_[:,0]);jaw=m.ishead&(c_[:,1]<e[1]-.028-.0*ax)&(c_[:,1]>e[1]-.155)&(c_[:,2]>e[2]-.095)&(m.fn[:,1]<.55)
    lip=(np.abs(c_[:,1]-mo[1])<.0145)&(ax<.030);cheek=(c_[:,1]>mo[1]+.010+.62*np.clip(ax-.032,0,1))&(ax<.066);nose=(c_[:,1]>mo[1]+.032)&(ax<.05);jaw&=~(lip|(cheek&~((np.abs(c_[:,1]-mo[1]-.021)<.010)&(ax<.040)))|nose);neck=(c_[:,1]<mo[1]-.050)&(c_[:,2]<e[2]-.035);jaw&=~neck
    side=m.ishead&(ax>.060)&(c_[:,1]<e[1]+.05)&(c_[:,1]>e[1]-.05)&(c_[:,2]>e[2]-.082)&(c_[:,2]<e[2]-.052);m.beardmask=jaw|side
    must=m.ishead&(c_[:,1]>mo[1]+.012)&(c_[:,1]<mo[1]+.031)&(ax<.036)&(c_[:,2]>e[2]-.02)&(m.fn[:,2]>.2)
    return must
def tug():
    m=Man('tug',.034);j=m.j;head_common(m);handanch(m);waist=j['hips'][1]+.085
    P,lo,h,B=region(m,.62,(j['hips'][1]-.10,j['neck'][1]+.06),(-.30,.34));y,x,z=P[...,1],P[...,0],P[...,2]
    T=coatlike(m,P,h,B,dict(th=.011,loose=.009,close=.05,af=.0065,tf=.0055),41);G=np.maximum(T,j['hips'][1]-.06-y);G=np.maximum(G,armcut(m,P,.10));G=np.maximum(G,(y-j['neck'][1]+.004)+.5*(z-j['neck'][2]))
    for s in'LR':
        a,b=j['fore'+s],j['hand'+s];t,L=limb(P,a,b);near=np.linalg.norm(P-a-t[...,None]*nrm(b-a),axis=-1)<.12;q=t-.10*L;roll=np.where(near,np.maximum(T-.009-.004*folds(P,nrm(b-a),22,44,1.3,10),np.maximum(q-.004,-q-.05)),1.);G=smin(G,roll,.006)
    G=smin(G,collar(m,P,.083,.036,.008,.016,tilt=.3,up=-.03),.012);c=do(m,'coat',P,lo,h,G,22000)
    # leather apron: bib, waist and skirt
    y0=j['hips'][1]-.36;P2,lo2,h2,B2=region(m,.30,(y0-.02,j['chest'][1]+.26),(-.24,.36));yy,xx,zz=P2[...,1],P2[...,0],P2[...,2];C=m.closed(B2,h2,.09);sh=np.abs(C-.030-.003*folds(P2,(.25,1,.1),6,51,1.7,4))-.0032
    hw=np.where(yy>waist,.125+.07*np.exp(-((yy-waist)/.05)**2),.215);top=j['chest'][1]+.17;bib=np.maximum(np.abs(xx)-hw,yy-top);bib=np.maximum(bib,-zz-.02+np.where(yy>waist,.06,.0));bib=np.maximum(bib,np.maximum(waist-.03-yy,0)*0+(j['hips'][1]-.02-yy))
    up=smax(sh,bib,.004);t=np.clip((j['hips'][1]+.02-yy)/.36,0,1);ph=np.arctan2(xx,zz);rx=.205+.045*t;rz=.185+.05*t;R=np.hypot(xx/rx,(zz-j['hips'][2])/rz);R=R/(1+.03*t*np.sin(ph*7+2*noise3(P2*4,9)));sk=np.abs((R-1)*np.minimum(rx,rz))-.0032;sk=np.maximum(sk,np.maximum(yy-j['hips'][1]-.0,y0+.02*np.cos(ph*2)-yy));sk=np.maximum(sk,np.abs(ph)-1.12);A=smin(up,sk,.02);do(m,'scarf',P2,lo2,h2,A,12000,wfun=legw(m,lambda v:sm(j['hips'][1]+.05,j['hips'][1]-.12,v[:,1])))
    # braces, belt
    C1=m.closed(B,h,.05);st=np.maximum(np.abs(T-.003)-.0080,np.abs(np.abs(x)-(.105-.05*np.where(z<0,np.clip((j['neck'][1]-.05-y)/.35,0,1),0)))-.014);st=np.maximum(st,np.where(z>0,j['chest'][1]+.12-y,waist-y));do(m,'belt',P,lo,h,st,5200)
    C2=m.closed(B,h,.09);b=np.maximum(np.maximum(np.abs(C2-.041)-.0055,np.abs(y-waist)-.024),np.abs(x)-.32);do(m,'belt',P,lo,h,b,7000)
    P,lo,h,B=region(m,.30,(.24,waist+.02),(-.24,.26));y=P[...,1];C=m.closed(B,h,.016);d=C-.012-.006*np.exp(-((y-j['shinL'][1])/.06)**2)*folds(P,(.15,1,.5),16,52,1.6,7)-.0045*folds(P,(.5,1,.1),6,54,1.8,5)-.008*np.exp(-((y-.33)/.05)**2)*(1+folds(P,(0,1,.2),18,55,1.4,7));d=np.maximum(d,np.maximum(.285-y,y-waist-.0));do(m,'trouser',P,lo,h,d,9000)
    P,lo,h,B=region(m,.34,(-.006,.38),(-.22,.46),.0055);b,raw=boots(m,P,h,B,.335,61,.006,.007);do(m,'boot',P,lo,h,b,9000);do(m,'sole',P,lo,h,sole(m,P,raw,h,.034),2600)
    P,lo,h,B=region(m,.72,(j['handL'][1]-.24,j['handL'][1]+.17),(-.04,.50),.005);do(m,'glove',P,lo,h,gloves(m,P,h,B,.66,71,.005,.008),9000)
    # flat cap
    e=m.eye0;hc=np.array([0,e[1]+.045,e[2]-.085]);P,lo,h=m.grid((-.16,e[1]+.0,e[2]-.24),(.16,e[1]+.17,e[2]+.12),.0045);B=m.body_sdf(P);x,y,z=P[...,0],P[...,1],P[...,2]
    band=np.maximum(np.abs(m.closed(B,h,.03)-.008)-.004,np.abs(y-(e[1]+.058)-.10*(z-hc[2]))-.013);cr=prim(P,'ell',c=(0,e[1]+.092,e[2]-.078),r=(.118,.044,.138))-.0045*folds(P,(1,.1,.6),9,81,1.5,7);cr=np.maximum(cr,e[1]+.062-y+.08*(z-hc[2]));cr=smin(cr,band,.014)
    px,pz=x,z-(e[2]-.03);pk=np.maximum(np.abs(y-(e[1]+.060)+.42*np.clip(z-e[2]-.005,0,1)+2.2*x*x)-.0042,np.hypot(px/.094,pz/.112)-1.0)*1.;pk=np.maximum(pk,-(z-(e[2]-.03)));pk=np.where(pk>0,pk*.5,pk);K=smin(cr,pk,.012);do(m,'cap',P,lo,h,K,8000,wfun=lambda v,w:np.eye(17)[np.full(len(v),BI['head'])])
    m.anch['capbutton']=[[0,round(float(e[1]+.137),4),round(float(e[2]-.078),4),0,1,0]]
    anchor(m,'buckle',c+3,0,waist);
    for k in(1,-1):anchor(m,'stud',c+1,.105*k,j['chest'][1]+.145)
    for i in range(3):anchor(m,'button',c,0,j['chest'][1]+.20-i*.0-.0)if i==0 else 0
    anchor(m,'pocket',c+1,.10,waist-.10)
    finish_skin(m,lambda c,w:((w[:,BI['head']]+w[:,BI['neck']]>.25)&(c[:,1]>j['neck'][1]-.06))|(((w[:,BI['foreL']]>.35)&(c[:,0]>j['foreL'][0]-.06))|((w[:,BI['foreR']]>.35)&(c[:,0]<-j['foreL'][0]+.06))))
    must=tugmask(m);c_=m.fc;e=m.eye0
    m.roots={'beard':m.samp(m.beardmask,3000,6),'must':m.samp(must,520,7),'scalp':m.samp(m.scalp&(c_[:,1]<e[1]+.075),1500,8),'brow':m.brow,'lash':m.lash};return m

def wright():
    m=Man('wright',.026);j=m.j;head_common(m);handanch(m);waist=j['hips'][1]+.10
    P,lo,h,B=region(m,.66,(j['shinL'][1]-.02,j['neck'][1]+.08),(-.30,.32),.0062);y,x,z=P[...,1],P[...,0],P[...,2]
    T=coatlike(m,P,h,B,dict(th=.011,loose=.004,close=.05,af=.006,tf=.004),91);up=np.maximum(T,waist-.03-y);up=np.maximum(up,armcut(m,P,.80));up=np.maximum(up,(y-j['neck'][1]-.0)+.35*(z-j['neck'][2]))
    for s in'LR':
        a,b=j['fore'+s],j['hand'+s];t,L=limb(P,a,b);near=np.linalg.norm(P-a-t[...,None]*nrm(b-a),axis=-1)<.1;q=t-.80*L;up=smin(up,np.where(near,np.maximum(T-.007,np.maximum(q-.002,-q-.075)),1.),.004)
    hemY=j['shinL'][1]+.06;yk=waist-y;t=np.clip(yk/(waist-hemY),0,1.1);ph=np.arctan2(x,z-j['hips'][2]);rx=.135+.10*t**.8;rz=.115+.12*t**.8;R=np.hypot(x/rx,(z-j['hips'][2]+.01)/rz);fl=1+.05*t*np.sin(ph*8+2*noise3(P*4,3))+.03*t*np.sin(ph*13+1);sk=np.abs((R/fl-1)*np.minimum(rx,rz))-.006;sk=np.maximum(sk,np.maximum(y-waist-.01,hemY+.03*np.cos(ph)-y));sk=np.maximum(sk,(.004+.30*np.clip(yk-.0,0,.4))-np.abs(x)-(z<j['hips'][2])*1.);G=smin(up,sk,.012)
    G=smin(G,collar(m,P,.066,.072,.009,.030,tilt=.15,up=-.024),.012)
    # lapels
    lp=np.abs(x)-(.018+.55*np.clip(y-waist-.12,0,.25)*.42);G=np.where((z>0)&(lp>0)&(lp<.052)&(y>waist+.10)&(y<j['neck'][1]-.02),G-.005,G);G=np.where((z>0)&(lp<0)&(y>waist+.12),G+.006,G)
    c=do(m,'coat',P,lo,h,G,26000,wfun=legw(m,lambda v:sm(waist-.02,waist-.22,v[:,1])*(np.abs(v[:,0])<.36)))
    P,lo,h,B=region(m,.26,(waist-.10,j['neck'][1]+.05),(-.05,.26));y,x,z=P[...,1],P[...,0],P[...,2];C=m.closed(B,h,.04);v=np.maximum(C-.0085,np.maximum(np.abs(x)-.09,-z+.0));v=np.maximum(v,np.maximum(y-j['neck'][1]+.03,waist-.09+1.0*np.abs(x)*.8-y));vi=do(m,'trouser2',P,lo,h,v,2600);S=smin(prim(P,'ell',c=j['neck']+np.array([0,-.018,.066]),r=(.030,.026,.017)),collar(m,P,.058,.05,.010,0,tilt=.1,up=-.004),.01)-.0025*folds(P,(.2,1,0),40,7,1.2,20);do(m,'cravat',P,lo,h,S,2600)
    P,lo,h,B=region(m,.28,(.05,waist+.03),(-.22,.24));y=P[...,1];C=m.closed(B,h,.014);d=C-.009-.0045*np.exp(-((y-j['shinL'][1])/.06)**2)*folds(P,(.15,1,.5),17,92,1.6,7)-.005*np.exp(-((y-.13)/.05)**2)*(1+folds(P,(0,1,.2),18,95,1.4,7))-.0025*folds(P,(.5,1,.1),6,94,1.8,5);d=np.maximum(d,np.maximum(.095-y,y-waist-.02));do(m,'trouser',P,lo,h,d,9000)
    P,lo,h,B=region(m,.32,(-.006,.20),(-.22,.46),.005);b,raw=boots(m,P,h,B,.135,96,.0,-.004);do(m,'boot',P,lo,h,b,5000);do(m,'sole',P,lo,h,sole(m,P,raw,h,.026),2400)
    P,lo,h,B=region(m,.74,(j['handL'][1]-.24,j['handL'][1]+.17),(-.04,.52),.0048);do(m,'glove',P,lo,h,gloves(m,P,h,B,.83,97,.003,.004),8000)
    for i in range(4):anchor(m,'button',vi,0,waist+.02+i*.055)
    for k in(1,-1):anchor(m,'stud',c,.075*k,waist+.03)
    anchor(m,'cog',c,-.105,j['chest'][1]+.12)
    finish_skin(m,lambda c,w:(w[:,BI['head']]+w[:,BI['neck']]>.35)&(c[:,1]>j['neck'][1]-.03))
    c_=m.fc;e=m.eye0;mo=m.mouth;ax=np.abs(c_[:,0]);bald=m.scalp&~((c_[:,1]>e[1]+.055)&(c_[:,2]>e[2]-.085)&(ax<.045));must=m.ishead&(c_[:,1]>mo[1]+.012)&(c_[:,1]<mo[1]+.030)&(ax<.031)&(c_[:,2]>e[2]-.02)&(m.fn[:,2]>.2)
    chin=m.ishead&(c_[:,1]<mo[1]-.020)&(c_[:,1]>mo[1]-.056)&(ax<.020)&(c_[:,2]>e[2]-.01)
    m.roots={'scalp':m.samp(bald,3000,9),'must':m.samp(must,420,10),'beard':m.samp(chin,380,11),'brow':m.brow,'lash':m.lash};return m
