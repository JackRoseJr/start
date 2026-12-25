# DoingTime 4K: shapes and dresses the inmates, officers and visitors from the CC0 MakeHuman base mesh and
# wardrobe, and packs them for the game. Needs the helper scripts in ../../lockdown-4k/tools/people.
import os,sys,json,struct,subprocess
from folk import *
U=43/1.76                                                   # game units in a metre
SW='male_casualsuit02';TEE='male_casualsuit06';SH='male_casualsuit03';J1='male_casualsuit01';FC='female_casualsuit01'
SHEET={TEE:0,SH:1,FC:2,SW:3,J1:4};HAIRS=['short01','short02','short03','short04','afro01','braid01','long01','culturalibre_hair_02','rehmanpolanski_hair_bun_brown','bob01']
IN=dict(m=1,top=(TEE,'#fff'),bot=(TEE,'#fff'),puff=.0055,bpuff=.006,shoe='shoes02',curl=((8,8,8),(16,20,14)))
CO=dict(m=1,top=(SH,'#fff'),bot=(SH,'#fff'),puff=.004,shoe='shoes04',curl=((8,8,8),(16,20,14)),x=[('vest','#222'),('peak','#111',dict(bill='#000'))],belt=1)
V_=dict(curl=((8,8,8),(14,18,12)))
CAST={
 'm0':{**IN,**dict(mus=.55,wei=.46,race=(0,.05,.95),seed=231,h=1.77,skin='young_caucasian_male',brow='eyebrow001')},
 'm1':{**IN,**dict(mus=.95,wei=.60,race=(0,0,1),old=.1,seed=236,h=1.80,skin='young_caucasian_male2',brow='eyebrow003')},
 'm2':{**IN,**dict(mus=.45,wei=.86,race=(.05,.1,.85),old=.3,seed=43,h=1.76,skin='middleage_caucasian_male',brow='eyebrow003')},
 'm3':{**IN,**dict(mus=.40,wei=.24,race=(.1,.1,.8),seed=97,h=1.77,skin='young_caucasian_male',brow='eyebrow001')},
 'm4':{**IN,**dict(mus=.35,wei=.42,race=(0,0,1),old=.92,seed=234,h=1.74,skin='old_caucasian_male',brow='eyebrow003')},
 'm5':{**IN,**dict(mus=.72,wei=.42,race=(1,0,0),seed=99,h=1.79,skin='young_african_male',brow='eyebrow001')},
 'm6':{**IN,**dict(mus=.75,wei=.76,race=(.95,0,.05),old=.35,seed=94,h=1.79,skin='middleage_african_male',brow='eyebrow001')},
 'm7':{**IN,**dict(mus=.55,wei=.52,race=(.2,.45,.35),seed=110,h=1.75,skin='young_asian_male',brow='eyebrow001')},
 'c0':{**CO,**dict(mus=.75,wei=.64,race=(0,0,1),old=.35,seed=241,h=1.80,skin='middleage_caucasian_male',brow='eyebrow003')},
 'c1':{**CO,**dict(mus=.75,wei=.55,race=(1,0,0),old=.2,seed=11,h=1.80,skin='middleage_african_male',brow='eyebrow001')},
 'v0':{**V_,**dict(m=1,mus=.45,wei=.55,race=(.1,.1,.8),old=.45,seed=221,h=1.76,skin='middleage_caucasian_male',brow='eyebrow003',top=(SW,'#fff'),bot=(SW,'#fff'),puff=.006,shoe='shoes04')},
 'v1':{**V_,**dict(m=0,mus=.42,wei=.45,race=(.05,.15,.8),old=.15,seed=105,h=1.68,skin='young_caucasian_female2',brow='eyebrow004',top=(FC,'#fff'),bot=(FC,'#fff'),puff=.005,shoe='shoes02')},
 'v2':{**V_,**dict(m=0,mus=.5,wei=.6,race=(.85,0,.15),old=.35,seed=103,h=1.68,skin='middleage_african_female',brow='eyebrow004',top=(FC,'#fff'),bot=(FC,'#fff'),puff=.005,shoe='shoes02')},
 'v3':{**V_,**dict(m=1,mus=.4,wei=.42,child=1,race=(.2,.1,.7),seed=12,h=1.20,skin='young_caucasian_male2',brow='eyebrow006',top=(TEE,'#fff'),bot=(TEE,'#fff'),puff=.006,shoe='shoes02')}}
# where each piece of the skin sheet goes on the new sheet, so that the face gets most of it: source box (2048, y down) -> place, scale
REG=dict(head=((1290,360,2048,1770),(464,2),.725),armR=((0,205,430,430),(0,0),1.06),armL=((1110,205,1545,430),(0,240),1.06),hand=((720,1590,1570,2048),(0,482),.54),neck=((500,30,1130,360),(0,732),.72))
def skin_uv(uv,where):
    p=uv*[2048,2048];p=np.c_[p[:,0],2048-p[:,1]];o=np.zeros_like(p)
    for k,((x0,y0,x1,y1),(X,Y),s) in REG.items():
        m=where==k;q=np.c_[np.clip(p[m,0],x0,x1),np.clip(p[m,1],y0,y1)];o[m]=(q-[x0,y0])*s+[X,Y]
    return o/1024
def skin_sheet(img):
    o=np.zeros((1024,1024,img.shape[2]),np.float32);o[:]=img[300:320,300:320].mean((0,1))
    for k,((x0,y0,x1,y1),(X,Y),s) in REG.items():
        c=img[y0:y1,x0:x1];w,h=int(round((x1-x0)*s)),int(round((y1-y0)*s));c=cv2.resize(c,(w,h),interpolation=cv2.INTER_AREA);h=min(h,1024-Y);w=min(w,1024-X);o[Y:Y+h,X:X+w]=c[:h,:w].reshape(h,w,-1)
    return o
def region(uvc): # by the middle of each triangle on the old sheet (y down, pixels)
    x,y=uvc[:,0]*2048,2048-uvc[:,1]*2048;r=np.full(len(x),'neck',object);r[(x>1290)&(y>360)&(y<1770)]='head';r[(x<430)&(y>205)&(y<520)]='armR';r[(x>1110)&(x<1545)&(y>205)&(y<520)]='armL';r[(x>720)&(x<1570)&(y>1590)]='hand';return r
TY=dict(skin=0,eye=1,brow=2,lash=3,shoe=6,metal=8,hair=9)
def game(q): q=np.asarray(q);return np.stack([-q[...,2],q[...,1],q[...,0]],-1)*U
def belt(parts,Jn,c):
    b=[p for p in parts if p.kind=='cloth' and p.fz[0]==2][0];y0=Jn['hips'][1]+.045;v=b.v[np.abs(b.v[:,1]-y0)<.03];cz=(v[:,2].min()+v[:,2].max())/2;rx=np.abs(v[:,0]).max()+.012;rz=(v[:,2].max()-v[:,2].min())/2+.012;P=[]
    def add(p,k): p.kind=k;p.fz=np.full(len(p.F),9);P.append(p)
    add(orient(lathe('belt',[(.96,y0-.024),(1.03,y0-.024),(1.045,y0),(1.03,y0+.024),(.96,y0+.024)],[0,0,cz],sx=rx,sz=rz,cols=44,bone='hips')),'black')
    for a,w,h,d in((.55,.032,.045,.020),(.95,.026,.055,.022),(2.2,.030,.048,.022),(2.7,.034,.040,.018),(3.6,.038,.085,.030),(-.45,.030,.05,.022),(4.5,.05,.03,.012)):
        x=np.array([math.cos(a)*(rx+d*.6),y0-.012-(h-.045)*.6,cz+math.sin(a)*(rz+d*.6)]);R=rot(np.array([0,1.,0]),-a);add(orient(shell('pouch',x,[d,h,w],(.28,.28),10,14,bone='hips',R=R)),'black')
    add(orient(shell('buckle',[0,y0,cz-rz*1.05],[.028,.022,.006],(.2,.2),8,10,bone='hips')),'metal')
    ch=Jn['chest'];sh=Jn['uaL'];top=[p for p in parts if p.name=='vest'][0].v;n=lambda x,y:top[np.argmin((top[:,0]-x)**2+(top[:,1]-y)**2+np.where(top[:,2]>ch[2],9,0))]
    q=n(.10,sh[1]-.10);add(orient(shell('badge',q+[0,0,-.004],[.024,.030,.005],(1,.8),12,14,bone='chest')),'gold');q=n(-.10,sh[1]-.12);add(orient(shell('radio',q+[0,0,-.014],[.024,.045,.016],(.25,.3),10,12,bone='chest')),'black');add(orient(shell('mic',np.array([-.13,sh[1]+.015,ch[2]-.06]),[.018,.026,.018],(.4,.4),10,12,bone='chest')),'black')
    q=n(.0,sh[1]-.24)
    parts+=P
def join(h):
    o=0;V_=[];F_=[];u_=[];w_=[];ou=0
    for p in h: F_.append(p.F+np.array([o,ou]));V_.append(p.v);u_.append(p.uv);w_.append(p.w);o+=len(p.v);ou+=len(p.uv)
    q=Part(h[0].name,np.vstack(V_),np.vstack(F_),np.vstack(u_),np.vstack(w_));q.kind=getattr(h[0],'kind','hair');q.fz=np.zeros(len(q.F),int);return q
def own(s,parts,Jn,eyes,c): # hair the MakeHuman wardrobe lacks: locs, cornrows and a mohawk, grown from the scalp
    hd=[p for p in parts if p.kind=='skin'][0];k_=c['h']/1.76;E=np.mean(eyes,0);tm=trimesh.Trimesh(hd.v,hd.F[...,0],process=False);ry=RayMeshIntersector(tm);C=np.array([0,E[1]+.022*k_,Jn['head'][2]+.018*k_]);rng=np.random.default_rng(5);P=[]
    def surf(d):
        d=np.asarray(d,float);d/=np.linalg.norm(d);l,_,_=ry.intersects_location([C+d*.4],[-d],multiple_hits=False);return l[0] if len(l) else C+d*.1
    if s=='locs':
        for i in range(64):
            a=i*2.39996;h=1-(i+.5)/64*1.02;r=math.sqrt(max(0,1-h*h));d=np.array([r*math.cos(a),h,r*math.sin(a)])
            if d[2]<-.55 and d[1]<.52: continue
            th0=math.acos(max(-1,min(1,h)));L_=rng.uniform(.10,.19)*k_;pts=[];az=a+0.
            for t in np.linspace(0,1,8):
                th=th0+(math.pi/2*1.10-th0)*min(1,t*1.7);dd=np.array([math.sin(th)*math.cos(az),math.cos(th),math.sin(th)*math.sin(az)]);q=surf(dd)+dd*(.004+.010*min(1,t*3))*k_;fall=max(0,t-.45)/.55
                if fall>0: q=q+np.array([dd[0]*.006,-L_*fall,dd[2]*.006])*k_
                pts.append(q+rng.normal(size=3)*.0022)
            P.append(cylu('loc',pts,np.linspace(.0085,.0055,8)*k_,5,'head'))
    if s=='cornrow':
        for x in np.linspace(-.86,.86,9):
            pts=[];
            for t in np.linspace(-.92,2.25,22): d=np.array([math.sin(x)*1.,math.cos(x)*math.cos(t),math.cos(x)*math.sin(t)]);d[0]*=1.02;q=surf(d);pts.append(q+d/np.linalg.norm(d)*.0035*k_)
            e=pts[-1]
            for j in range(1,6): pts.append(e+np.array([0,-.016*j,.006*math.sin(j)])*k_)
            r=np.r_[np.linspace(.003,.0078,4),np.full(18,.0078),np.linspace(.0072,.004,5)]*k_*(1+.16*np.sin(np.arange(27)*2.6));P.append(cylu('row',pts,r,6,'head',flat=1.15))
    if s=='mohawk':
        V_=[];F_=[];U_=[]
        for i in range(150):
            t=rng.uniform(-1.0,1.95);x=rng.normal()*.10;d=np.array([math.sin(x),math.cos(t),math.sin(t)]);p0=surf(d);d/=np.linalg.norm(d);H_=(.062+.026*math.cos((t-.2)*1.2))*k_*rng.uniform(.8,1.1);w_=.014*k_;a=rng.uniform(0,math.pi);tn=np.cross(d,[1,0,0]);tn/=np.linalg.norm(tn);b=tn*math.cos(a*.5-.8)+np.array([1,0,0])*math.sin(a*.5-.8)*.6;lean=np.array([rng.normal()*.25,.25,rng.normal()*.18]);o=len(V_)
            for j,h_ in enumerate((0,.5,1)): q=p0+d*(H_*h_-.004)+lean*H_*h_*h_*.4;V_+= [q-b*w_*(1-.35*h_),q+b*w_*(1-.35*h_)];u0=rng.uniform(0,.42) if j==0 else u0;U_+=[(u0,h_*.97),(u0+.07,h_*.97)]
            for j in(0,1): m=o+j*2;F_+=[[(m,m),(m+1,m+1),(m+3,m+3)],[(m,m),(m+3,m+3),(m+2,m+2)]]
        q=Part('mohawk',np.array(V_),np.array(F_),np.array(U_),one(len(V_),'head'));q.kind='hair';q.fz=np.zeros(len(F_),int);return q
    q=join(P);q.uv=np.c_[.52+.46*((q.uv[:,0]*.25)%1),q.uv[:,1]*.9] ;q.kind='hair';q.name=s;return q
def relax(p,c,r,it,k=.55): # ease the cloth over the point of the shoulder
    d=np.min([np.linalg.norm((p.v-q)*[1,.9,1],axis=1) for q in c],0);w=np.clip(1-d/r,0,1)**.7;f=p.F[...,0];key=np.round(p.v,5);_,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel();n=inv.max()+1;E=np.vstack([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]);a,b=inv[E[:,0]],inv[E[:,1]];A=csr_matrix((np.ones(2*len(a)),(np.r_[a,b],np.r_[b,a])),shape=(n,n));dg=np.maximum(np.asarray(A.sum(1)).ravel(),1);V0=np.zeros((n,3));V0[inv]=p.v;W0=np.zeros(n);W0[inv]=w
    for _ in range(it): V0=V0+(A@V0/dg[:,None]-V0)*(k*W0)[:,None]
    p.v=V0[inv]
def veil(parts): # drop the skin that clothes cover, so that none of it shows through when an arm moves
    b=[p for p in parts if p.kind=='skin'][0];cl=[p for p in parts if p.kind=='cloth'];o=0;V_=[];F_=[]
    for p in cl: V_.append(p.v);F_.append(p.F[...,0]+o);o+=len(p.v)
    m=RayMeshIntersector(trimesh.Trimesh(np.vstack(V_),np.vstack(F_),process=False));n=normals(b.v,b.F);hid=np.zeros(len(b.v),bool);l,ri,_=m.intersects_location(b.v-n*.012,n,multiple_hits=False);d=np.linalg.norm(l-b.v[ri],axis=1);hid[ri[d<.045]]=1
    f=b.F[...,0]
    for _ in range(2): e=np.zeros(len(b.v),bool);e[f[~hid[f].all(1)].ravel()]=1;hid&=~e
    k=~hid[f].all(1);b.F=b.F[k];b.fz=b.fz[k];clean(b)
def make(id,styles):
    c=dict(CAST[id]);c.setdefault('eyes','brown');c['hair']=None;parts,Jn,eyes=build(c);
    if c.get('belt'): belt(parts,Jn,c)
    G0=dict(c);hp=[]
    if styles:
        for s in styles:
            if s in('beanie','cap','glasses'):
                d=dict(G0);d['hair']=None;d['x']=[(s,'#444',dict(bill='#333') if s=='cap' else {})];d['belt']=0;pr,_,_=build(d);h=[p for p in pr if p.kind in('hat',) or (s=='glasses' and p.kind=='metal')];hp.append((s,join(h)) if h else None);continue
            if s in('locs','cornrow','mohawk'): hp.append((s,own(s,parts,Jn,eyes,c)));continue
            d=dict(G0);d['hair']=s;d['hairc']='#444';pr,_,_=build(d);h=[p for p in pr if p.kind=='hair'];hp.append((s,h[0]) if h else None)
    for p in parts:
        if p.kind=='cloth' or p.kind=='skin': relax(p,[Jn['uaL']+[-.012,.018,0],Jn['uaR']+[.012,.018,0]],.125,9 if p.kind=='cloth' else 3)
    veil(parts)
    for p in parts: p.n=normals(p.v,p.F)
    aovert(parts)
    E=np.mean([e for e in eyes],0);k_=c['h']/1.76
    VV=[];XX=[];pcs=[];seen={}
    for i,p in enumerate(parts):
        lay=0;ty=TY.get(p.kind)
        if p.kind=='cloth': ty,lay=(4 if p.fz[0]==1 else 5),SHEET[p.name.replace('outfit_','')] if p.name.startswith('outfit_') else 0
        if p.kind=='cloth' and p.name=='vest': ty,lay=7,SHEET[SH]
        if p.kind in('hat',): ty,lay=(10 if p.name=='bill' else 7),9
        if p.kind=='black': ty=10
        if p.kind=='gold' or p.kind=='metal': ty=8
        if p.kind=='shoe': lay=5 if 'shoes02' in p.name else 6
        uv=p.uv.copy()
        if p.kind=='skin':
            fr=region(p.uv[p.F[...,1]].mean(1))
        I=[];mo=getattr(p,'mor',None)
        for fi,f in enumerate(p.F):
            rg=fr[fi] if p.kind=='skin' else ''
            for a,b in f:
                q=seen.get((i,int(a),int(b),rg))
                if q is None:
                    q=seen[(i,int(a),int(b),rg)]=len(VV);w=p.w[a];o=np.argsort(-w)[:4];ww=w[o]/w[o].sum()
                    t=skin_uv(uv[b][None],np.array([rg],object))[0] if rg else np.array([uv[b][0],1-uv[b][1]])
                    if p.kind in('black','gold','metal','hat'): t=np.array([.5,.5])
                    bd=0.
                    if p.kind=='skin':
                        x,y,z=p.v[a];ey=E[1];jw=ss(ey-.040*k_,ey-.062*k_,y-.10*abs(x)+.45*max(0,.02*k_-abs(x)))*ss(ey-.175*k_,ey-.130*k_,y)*ss(Jn['head'][2]+.055*k_,Jn['head'][2]+.02*k_,z)*(p.w[a][GI['head']]+p.w[a][GI['jaw']]);lp=math.exp(-((x/(.026*k_))**2+((y-(ey-.079*k_))/(.010*k_))**2));bd=float(jw*(1-min(1,lp*1.2)))
                    VV.append((*game(p.v[a]),*(game(p.n[a])/U),*t,*o,*ww));XX.append((*(game(mo[a][0]) if mo is not None else (0,0,0)),bd,p.ao[a],ty+32*lay))
                I.append(q)
        pcs.append((p,np.array(I,np.uint32),ty))
    A=np.array(VV);X=np.array(XX);y0=A[:,1].min();A[:,1]-=y0;tot=sum(len(I) for p,I,t in pcs)
    W_=dict(skin=1.6,eye=.8,brow=.9,lash=.6,cloth=.62,shoe=.35,hat=.5,black=.35,metal=.35,gold=.35)
    wn=[len(I)*W_.get(p.kind,.5) for p,I,t in pcs];L=[]
    for T in(11000,3400,1000):
        tg=[int(min(len(I),x/sum(wn)*T*3)) for (p,I,t),x in zip(pcs,wn)]
        if T==3400: tg=[0 if p.kind in('lash',) else g for (p,I,t),g in zip(pcs,tg)]
        if T==1000: tg=[0 if p.kind in('lash','brow','eye','gold') else g for (p,I,t),g in zip(pcs,tg)]
        L.append(tg)
    tmp='/tmp/k_'+id;open(tmp+'.bin','wb').write(A[:,:3].astype(np.float32).tobytes()+A[:,3:8].astype(np.float32).tobytes()+b''.join(I.tobytes() for p,I,t in pcs))
    json.dump({'bin':tmp+'.bin','out':tmp+'.json2','n':len(A),'parts':[{'count':len(I),'targets':[l[i] for l in L],'err':.9,'uw':1.2,'sloppy':True} for i,(p,I,t) in enumerate(pcs)]},open(tmp+'.json','w'));subprocess.run(['node','lod.mjs',tmp+'.json'],check=True);O=json.load(open(tmp+'.json2'))
    LD=[np.array(sum([O[i][k] if L[k][i]>0 else [] for i in range(len(pcs))],[]),int) for k in range(3)]
    hh=[]
    def packv(A,X,LD):
        u=np.unique(np.concatenate(LD));# order: used by the smallest mesh first
        o=np.concatenate([np.unique(LD[2]),np.setdiff1d(np.unique(LD[1]),LD[2]),np.setdiff1d(np.unique(LD[0]),np.r_[LD[1],LD[2]])]).astype(int);mp=np.zeros(len(A),int);mp[o]=np.arange(len(o));A=A[o];X=X[o]
        wq=np.round(A[:,12:16]*255).astype(int);wq[:,0]+=255-wq.sum(1)
        n=np.round(np.clip(A[:,3:6]/np.maximum(np.linalg.norm(A[:,3:6],axis=1,keepdims=True),1e-6),-1,1)*127).astype(np.int8)
        v=np.zeros(len(A),np.dtype([('p','<i2',4),('n','i1',4),('u','<u2',2),('b','u1',4),('w','u1',4),('m','i1',4)]))
        v['p'][:,:3]=np.round(A[:,:3]*600);v['p'][:,3]=X[:,5];v['n'][:,:3]=n;v['n'][:,3]=np.round(np.clip(X[:,4],0,1)*127);v['u']=np.round(np.clip(A[:,6:8],0,1)*65535);v['b']=A[:,8:12];v['w']=wq;v['m'][:,:3]=np.round(np.clip(X[:,:3]/1.0,-1,1)*127);v['m'][:,3]=np.round(X[:,3]*127)
        return v.tobytes(),[mp[l].astype('<u2').tobytes() for l in LD],len(A),[len(l) for l in LD]
    out={'id':id,'body':packv(A,X,LD),'J':{k:(game(Jn[k])-[0,y0,0]).round(3).tolist() for k in Jn},'eye':(game(E)-[0,y0,0]).round(3).tolist(),'h':round(float(A[:,1].max()),3),'hair':{}}
    # bones that folk's list does not have
    v,_s=shape(c);rig=repose(v,c);dy=rig.h('neck01')[1]-Jn['neck'][1];fl=lambda q:(game(np.array([-q[0],q[1]-dy,-q[2]]))-[0,y0,0]).round(3).tolist()
    for S,F in(('L','.L'),('R','.R')):
        out['J']['cl'+S]=fl(rig.h('clavicle'+F));out['J']['to'+S]=fl(np.mean([rig.h(f'toe{i}-1'+F) for i in(2,3,4)],0));out['J']['f1'+S]=fl(np.mean([rig.h(f'finger{i}-1'+F) for i in(3,4)],0));out['J']['tm'+S]=fl(rig.h('finger1-1'+F));out['J']['f2'+S]=fl(np.mean([rig.h(f'finger{i}-2'+F) for i in(3,4)],0))
    out['J']['jaw']=fl(rig.h('jaw'));out['J']['hips']=[out['J']['thL'][0],out['J']['thL'][1]+1.0,0]
    out['J']={k:out['J'][k] for k in GN}
    for q in hp:
        if not q: continue
        s,h=q;I=h.F.reshape(-1,2);key={};vv=[];xx=[];ix=[]
        # shade hair by how deep it sits
        h.n=normals(h.v,h.F);ctr=E+[0,.02,.085*k_];dep=np.linalg.norm((h.v-ctr)*[1,.9,1],axis=1);dd=np.clip((dep-np.percentile(dep,4))/max(1e-6,np.percentile(dep,96)-np.percentile(dep,4)),0,1)
        for a,b in I:
            r=key.get((int(a),int(b)))
            if r is None:
                r=key[(int(a),int(b))]=len(vv);w=h.w[a];o=np.argsort(-w)[:4];ww=w[o]/w[o].sum();vv.append((*game(h.v[a]),*(game(h.n[a])/U),h.uv[b][0],1-h.uv[b][1],*o,*ww));xx.append((0,0,0,0,1. if s in('beanie','cap','glasses') else .35+.65*dd[a],(7+32*7 if s=='beanie' else 7+32*7 if s=='cap' else 10 if s=='glasses' else 9+32*(10 if s in('locs','cornrow','mohawk') else HAIRS.index(s)))))
            ix.append(r)
        HA=np.array(vv);HA[:,1]-=y0;HX=np.array(xx);ix=np.array(ix,np.uint32);t2='/tmp/h_'+id+s
        open(t2+'.bin','wb').write(HA[:,:3].astype(np.float32).tobytes()+HA[:,3:8].astype(np.float32).tobytes()+ix.tobytes());json.dump({'bin':t2+'.bin','out':t2+'.json2','n':len(HA),'parts':[{'count':len(ix),'targets':[min(len(ix),2600*3),900*3,320*3],'err':.9,'uw':.8,'sloppy':False}]},open(t2+'.json','w'));subprocess.run(['node','lod.mjs',t2+'.json'],check=True);OO=json.load(open(t2+'.json2'))[0];out['hair'][s]=packv(HA,HX,[np.array(x,int) for x in OO])
    return out
def save(outs,path):
    B=[];o=0;D=[]
    def put(b):
        nonlocal o
        b=b+b'\0'*((4-len(b)%4)%4);B.append(b);r=o;o+=len(b);return r
    pk=lambda q:{'v':put(q[0]),'n':q[2],'i':[[put(x),c] for x,c in zip(q[1],q[3])]}
    for d in outs: D.append({'id':d['id'],'J':d['J'],'eye':d['eye'],'h':d['h'],**pk(d['body']),'hair':{k:pk(q) for k,q in d['hair'].items()}})
    h=json.dumps(D).encode();h+=b' '*((4-len(h)%4)%4);import gzip;raw=struct.pack('<I',len(h))+h+b''.join(B);open(path,'wb').write(gzip.compress(raw,9));print('people',len(raw)//1024,'KB raw',os.path.getsize(path)//1024,'KB')
if __name__=='__main__':
    import pickle;ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else list(CAST);NEED=json.load(open('need.json')) if os.path.exists('need.json') else {}
    for i in ids:
        r=make(i,NEED.get(i,['short02']));pickle.dump(r,open(f'out_{i}.pkl','wb'));print(i,'verts',r['body'][2],'tris',[x//3 for x in r['body'][3]],{k:(q[2],[x//3 for x in q[3]]) for k,q in r['hair'].items()},'h',r['h'],flush=True)
