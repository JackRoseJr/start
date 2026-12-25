# paints and packs: python3 bake.py <outdir> [ids]
from cast import *
def text_img(t,w,h,size,font=FNT):
    im=Image.new('L',(w,h),0);d=ImageDraw.Draw(im);f=ImageFont.truetype(font,size);b=d.textbbox((0,0),t,font=f);d.text(((w-b[2]-b[0])/2,(h-b[3]-b[1])/2),t,fill=255,font=f);return np.asarray(im,np.float32)/255
def islands(p,W,Hh):
    F=p.F[...,1];n=len(p.uv);par=np.arange(n)
    from scipy.sparse.csgraph import connected_components
    a=F[:,[0,1]].ravel();b=F[:,[1,2]].ravel();a=np.r_[F[:,0],F[:,1]];b=np.r_[F[:,1],F[:,2]];_,l=connected_components(csr_matrix((np.ones(len(a)),(a,b)),shape=(n,n)),directed=False)
    px=p.uv*[W,Hh];px[:,1]=Hh-px[:,1];R={}
    for f,k in zip(F,l[F[:,0]]):
        q=px[f];r=R.get(k);m,M=q.min(0),q.max(0);R[k]=(np.minimum(r[0],m),np.maximum(r[1],M),r[2]+[k]) if r else (m,M,[k])
    R=[[r[0],r[1],{k}] for k,r in R.items()];ch=True
    while ch: # merge overlapping boxes so each patch of picture is copied once
        ch=False;R.sort(key=lambda r:r[0][0]);o=[]
        for r in R:
            for q in o:
                iv=np.minimum(r[1],q[1])-np.maximum(r[0],q[0]);
                if (iv>0).all() and iv.prod()>.55*min((r[1]-r[0]).prod(),(q[1]-q[0]).prod()): q[0]=np.minimum(q[0],r[0]);q[1]=np.maximum(q[1],r[1]);q[2]|=r[2];ch=True;break
            else: o.append(r)
        R=o
    return px,l,R
def layout(parts,S):
    B=[]
    for i,p in enumerate(parts):
        h,w=(p.img.shape[:2] if p.img is not None else (1024,1024));p.S=(w,h);p.px,p.lab,p.R=islands(p,w,h)
        # metres per source pixel, so every surface gets a sensible share of the sheet
        f=p.F;a=np.linalg.norm(np.cross(p.v[f[:,1,0]]-p.v[f[:,0,0]],p.v[f[:,2,0]]-p.v[f[:,0,0]]),axis=1).sum();q=p.px[f[...,1]];ua=np.abs(np.cross(np.c_[q[:,1]-q[:,0],np.zeros(len(q))],np.c_[q[:,2]-q[:,0],np.zeros(len(q))])[:,2]).sum();p.mpp=math.sqrt(a/max(ua,1e-9))
        for j,r in enumerate(p.R): B.append((i,j,r))
    BOOST={'skin':1.0,'eye':3.2,'brow':1.6,'lash':1.4,'hair':.62,'cloth':.60,'sleeve':.45,'shoe':.7,'teeth':1.0,'pack':1.0,'lid':1.,'mesh':.7,'strap':.55,'tank':.8,'helmet':1.,'cap':.9,'badge':2,'plate':.5,'metal':.5,'bottle':.7}
    lo,hi=50,4000;best=None
    for _ in range(18):
        k=math.sqrt(lo*hi);pk=rectpack.newPacker(rotation=False,sort_algo=rectpack.SORT_LSIDE)
        szs={}
        for i,j,r in B:
            p=parts[i];s=k*p.mpp*BOOST.get(p.kind,1)
            if p.kind=='skin': # faces first, hands next, hidden limbs last
                cx=(r[0][0]+r[1][0])/2/p.S[0];s*=2.1 if cx>.6 else 1.0
            w,h=[max(4,math.ceil(z*s)+6) for z in r[1]-r[0]];szs[i,j]=(s,w,h);pk.add_rect(w,h,(i,j))
        pk.add_bin(S,S);pk.pack();L=pk.rect_list()
        if len(L)==len(B): best={r[5]:(r[1],r[2],*szs[r[5]]) for r in L};lo=k
        else: hi=k
        if hi/lo<1.015: break
    return best
def aovert(parts):
    v=np.vstack([p.v for p in parts]);o=np.cumsum([0]+[len(p.v) for p in parts]);F=np.vstack([p.F[...,0]+o[i] for i,p in enumerate(parts) if p.kind not in('lash','brow')]);n=np.vstack([p.n for p in parts])
    m=RayMeshIntersector(trimesh.Trimesh(v,F,process=False));rng=np.random.default_rng(1);h=np.zeros(len(v));N=72
    for _ in range(N):
        d=rng.normal(size=v.shape);d/=np.linalg.norm(d,axis=1,keepdims=True);d=d+n;d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-6)
        l,ri,_t=m.intersects_location(v+n*.004,d,multiple_hits=False);dd=np.linalg.norm(l-v[ri],axis=1);h[ri]+=np.clip(1-dd/.35,0,1)
    a=1-h/N
    for i,p in enumerate(parts): p.ao=a[o[i]:o[i+1]]
def paint(c,parts,Jn,eyes,col,nrm,rough,Hm,P,N,zid,kid,ins):
    # every array is flat over the covered texels only
    zed=c.get('zed');rs=c['seed'];Y=P[:,1];lum=col@np.array([.3,.6,.1]);KN={k:i for i,k in enumerate(KINDS)};K=lambda *a:np.isin(kid,[KN[x] for x in a if x in KN])
    skin=K('skin');cloth=K('cloth','sleeve');top=(zid==1)&cloth;bot=(zid==2)&cloth;shoe=(zid==3);hair=K('hair','brow','lash')
    f1=fbm(P,9,5,seed=rs);f2=fbm(P,34,4,seed=rs+1);f3=fbm(P,150,3,seed=rs+2)
    side=N[:,2]>0
    # ---- skin ----
    i=skin
    if i.any():
        base=col[i];m=np.median(base[(P[i][:,1]>1.45)],0) if (P[i][:,1]>1.45).any() else base.mean(0)
        if c.get('tone'): t=hx(c['tone'])**2.2;g=base**2.2*(t/np.maximum(m**2.2,1e-4))**.72;base=np.clip(g,0,1)**(1/2.2)
        hp=(lum[i]-cv2.GaussianBlur(LUMA,(0,0),4)[YX[i,0],YX[i,1]]);Hm[i]+=hp*.0032+f3[i]*.00025;rough[i]=.50+.12*f2[i]-.10*ss(.5,.8,f1[i])
        hv=[p for p in parts if p.kind=='hair']
        if hv: # shade the scalp under the hair so the hairline is soft
            from scipy.spatial import cKDTree
            dd=cKDTree(hv[0].v).query(P[i])[0];k=ss(.013,.002,dd+.004*(f3[i]-.5)+.003*(f2[i]-.5))*(P[i][:,1]>eyes[0][1]+.012);base=mix(base,hx(c.get('hairc'))*(.7+.5*f3[i][:,None]),k*.88)
        if zed:
            g=base@np.array([.3,.6,.1]);pal=hx(['#a3a58c','#98a08a','#a69e90','#8f9a86','#a5968a','#7f8272','#a7a184','#858072'][int(c['key'][1])]);L=np.clip(g/max(g.mean(),.02),.35,1.5);dk=.62 if c['race'][0]>.5 else 1.
            b2=pal*L[:,None]*dk;base=mix(base*.8,b2,.78)
            liv=ss(.52,.72,fbm(P[i],6,4,seed=rs+5));base=mix(base,base*np.array([.62,.45,.55]),liv*.75);yel=ss(.55,.75,fbm(P[i],11,4,seed=rs+6));base=mix(base,base*np.array([.92,.92,.62]),yel*.5)
            vn=np.abs(fbm(P[i],17,4,seed=rs+7)-.5);vv=(1-ss(.0,.018,vn))*ss(.42,.6,fbm(P[i],7,3,seed=rs+8));base=mix(base,base*np.array([.55,.5,.62]),vv*.7);Hm[i]+=vv*.0007
            ed=np.min([np.linalg.norm((P[i]-e)*[1,1.25,.8],axis=1) for e in eyes],0);base=mix(base,np.array([.10,.045,.05]),(1-ss(.012,.034,ed+.006*(f2[i]-.5)))*.82);rough[i]-=.12*(1-ss(.01,.03,ed))
            R=np.random.default_rng(rs) # open wounds
            W0=P[i][(Y[i]>1.35)|(np.abs(P[i][:,0])>.25)];
            for q in range(13):
                w0=W0[R.integers(len(W0))];rd=R.uniform(.010,.030) if w0[1]>1.45 else R.uniform(.018,.05);st=np.array([1,R.uniform(.35,1),1]);d=np.linalg.norm((P[i]-w0)*st,axis=1)/rd+(f2[i]-.5)*1.1+(f3[i]-.5)*.5
                rim=(1-ss(.85,1.35,d));core=1-ss(.5,.85,d);base=mix(base,np.array([.30,.10,.09]),rim*.75);base=mix(base,np.array([.12,.012,.012])*(.6+f3[i][:,None]),core);Hm[i]+=-.0045*core+.0016*(rim-core);rough[i]=mix(rough[i],.22,core)
        else:
            mouthy=0;fl=ss(.45,.75,f1[i]);base=mix(base,base*np.array([1.06,.95,.92]),fl*.35)
            dirt=ss(.56,.74,fbm(P[i],7,5,seed=rs+3));base=mix(base,base*np.array([.62,.54,.47]),dirt*.45)
        col[i]=base
    # ---- eyes, teeth, hair ----
    i=K('eye')
    if i.any():
        if zed: g=col[i].mean(1,keepdims=True);b=mix(col[i],np.array([.80,.80,.70]),np.full(i.sum(),.62));b=mix(b,np.array([.45,.10,.08]),ss(.5,.72,f2[i])*.5);col[i]=b
        rough[i]=.10
    i=K('teeth')
    if i.any(): col[i]=mix(col[i]*np.array([.86,.74,.50]),np.array([.16,.05,.03]),ss(.42,.66,f2[i])*.8);rough[i]=.3
    i=hair
    if i.any():
        t=hx(c.get('hairc','#241a14'))*np.where(K('brow'),2.2,1.)[i][:,None];L=lum[i];m=max(np.average(L,weights=ALPHA[YX[i,0],YX[i,1]]+1e-3),.03);col[i]=np.clip(t*np.clip(L/m,.25,2.4)[:,None],0,1);rough[i]=.48
        if zed: col[i]=mix(col[i],np.array([.16,.13,.10]),ss(.5,.7,f1[i])*.45);rough[i]=.7
    # ---- clothes ----
    o=c['outfit'];wv=.5+.5*np.sin(P[:,0]*2300)*np.sin(Y*2300)
    def fabric(i,cl,ru=.92,gr=1):
        col[i]=np.clip(hx(cl) if isinstance(cl,str) else cl,0,1)*(.90+.16*f2[i]+.08*(f3[i]-.5))[:,None];rough[i]=ru
    if o in PLAIN and top.any(): fabric(top,c.get('top','#d8d6d0'))
    elif zed and top.any() and c['tint'][0]>=.5: col[top]=np.clip(col[top]*1.25,0,1)
    if c.get('bot') and c['bot']!='jeans' and bot.any():
        L=lum[bot];m=np.median(L);fabric(bot,c['bot']);k=np.clip((L/m-1),-.5,.6);col[bot]=np.clip(col[bot]*(1+.55*k)[:,None],0,1)
    if c.get('bot')=='jeans' and bot.any(): L=lum[bot,None];col[bot]=np.clip(mix(col[bot],L*np.array([1.02,1.0,.98]),np.full(bot.sum(),.45))*1.25,0,1)
    if c.get('sleeve'): j=K('sleeve');fabric(j,c['sleeve'],.86);Hm[j]+=.0012*fbm(P[j],24,3,(1,1,1),seed=3)+.0006*np.sin(P[j]@np.array([.643*190,-.766*190,0]))*ss(.4,.7,f1[j])
    Hm[cloth]+=(f2[cloth]*.0016+f3[cloth]*.0004)
    # drape: folds fan out of the armpits, bunch at the waist and hang down the front
    if top.any():
        q=P[top];hh=np.zeros(len(q));w1=fbm(q,8,3,seed=rs+30);w2=fbm(q,20,3,seed=rs+31)
        for sg in(1,-1):
            A=np.array([sg*(Jn['uaR'][0]-.035),Jn['uaR'][1]-.115]);dx=(q[:,0]-A[0])*sg;dy=q[:,1]-A[1];d=np.hypot(dx,dy);a=np.arctan2(dy,-dx);hh+=np.sin(a*9+w1*13+(q[:,2]>0)*2)*np.exp(-d/.15)*ss(.0,.05,d)*.0048
        wy=Jn['hips'][1]+.10;hh+=np.sin(q[:,1]*78+w1*17+np.arctan2(q[:,0],q[:,2])*1.5)*np.exp(-((q[:,1]-wy)/.085)**2)*.0036
        rg=1-np.abs(2*fbm(q,9,3,(1.5,.42,1.5),seed=rs+33)-1);hh+=(rg**3)*.0085*ss(Jn['neck'][1]+.0,Jn['neck'][1]-.16,q[:,1])
        sl=(np.abs(q[:,0])-Jn['uaR'][0])*.643-(q[:,1]-Jn['uaR'][1])*.766;hh+=np.sin(sl*120+w1*15)*ss(.06,.14,sl)*(np.abs(q[:,0])>Jn['uaR'][0])*.0024
        k=1. if o in PLAIN or c.get('coat') else .6;Hm[top]+=hh*k;lo=ss(.001,-.004,hh)*.34+ss(.004,.009,hh)*-.10;col[top]=np.clip(col[top]*(1-lo*k)[:,None],0,1)
        if o in PLAIN: # hems
            hem=q[:,1].min();e=np.abs(q[:,1]-hem-.022)<.0016;j=np.where(top)[0][e];col[j]*=.72;Hm[j]-=.001
    # printed stripes and panels, placed by position on the body
    def band(y0,h,m): return m&(np.abs(Y-y0)<h/2)
    TR=hx(c.get('trim','#fff')) if c.get('trim') else None;SIL=np.array([.80,.82,.83])
    def reflect(m,y0,h=.05,coord=None):
        q=Y if coord is None else coord;j=m&(np.abs(q-y0)<h/2);col[j]=TR*(.92+.1*f3[j,None]);jj=m&(np.abs(q-y0)<h*.24);col[jj]=SIL*(.92+.1*f3[jj,None]);rough[j]=.55;rough[jj]=.32;Hm[j]+=.0012
    ax=np.abs(P[:,0]);armd=(ax-Jn['uaR'][0])*.643-(Y-Jn['uaR'][1])*.766;isarm=cloth&(ax>Jn['uaR'][0]+.035)&(armd>.09)
    if c.get('coat'):
        for y in(Jn['chest'][1]+.02,Jn['hips'][1]+.055): reflect(top&~isarm,y,.062)
        L=Jn['haR'];ln=np.linalg.norm(L-Jn['uaR']);reflect(top&isarm,ln*.93,.055,armd);reflect(top&isarm,ln*.55,.055,armd);reflect(bot,.24,.062)
        col[cloth]=mix(col[cloth],col[cloth]*np.array([.55,.5,.46]),ss(.5,.72,f1[cloth])*.55)
        t=text_img('DEX',256,96,84);project_text(top&side,P,col,t,[0,Jn['neck'][1]-.085],.20,.07,TR)
        z=top&~side&(np.abs(P[:,0])<.012);col[z]=np.array([.09,.09,.1]);
    if c.get('vest') and not zed:
        v=top&~isarm&(ax<Jn['uaR'][0]+.012);col[v]=hx('#c6e021')*(.9+.12*f2[v,None]);rough[v]=.75;ed=top&~isarm&(np.abs(ax-Jn['uaR'][0]-.012)<.006);col[ed]=.12
        reflect(v,Jn['chest'][1]-.01,.052);z=v&(np.abs(ax-.088)<.020)&(Y>Jn['chest'][1]);col[z]=SIL*.95;rough[z]=.32;z=v&~side&(ax<.004);col[z]=.1
        t=text_img('MEDIC',360,96,88);project_text(v&~side,P,col,t[:, ::-1],[.0,Jn['chest'][1]+.10],.0,.0,None)
    if c.get('vest') and zed:
        v=(top|bot)&~isarm&(Y>Jn['hips'][1]+.12)&(ax<.20);z=v&(np.abs(Y-Jn['chest'][1]-.02)<.024);col[z]=TR*.85;rough[z]=.5
    if c.get('number'):
        t=text_img(c['number'],420,110,96);project_text(top&side,P,col,t,[0,Jn['neck'][1]-.17],.27,.071,np.array([.08,.06,.05]))
        t=text_img('COUNTY JAIL',560,80,68);project_text(top&side,P,col,t,[0,Jn['neck'][1]-.095],.25,.036,np.array([.08,.06,.05]))
    # ---- shoes ----
    if shoe.any() and c.get('shoec'):
        L=lum[shoe];m=max(np.median(L),.03);col[shoe]=np.clip(hx(c['shoec'])*np.clip(L/m,.3,1.5)[:,None],0,1);rough[shoe]=.62;so=shoe&(Y<.020);col[so]=(np.array([.78,.77,.72]) if hx(c['shoec']).mean()>.5 else np.array([.05,.05,.05]));
    elif shoe.any(): rough[shoe]=.6
    # ---- gear ----
    pc=hx(c['packc']) if c.get('packc') else None;tr=np.array([.055,.058,.065])
    i=K('pack','lid')
    if i.any():
        col[i]=pc*(.80+.28*f2[i]+.10*(f3[i]-.5))[:,None];rough[i]=.74;rip=np.maximum(np.sin(P[i][:,0]*700),np.sin(P[i][:,1]*700))>.95;Hm[i]+=.0005*rip+.0040*fbm(P[i],22,4,(1,.6,1),seed=5);col[i]=np.where(rip[:,None],col[i]*1.10,col[i])
        # piping and zips follow the edges of each panel
        for p in parts:
            if p.kind in('pack','lid'):
                j=PID==parts.index(p);q=(P[j]-p.v.mean(0))/((p.v.max(0)-p.v.min(0))/2);e=np.sort(np.abs(q),1)[:,1];zp=np.abs(e-.90)<.028;idx=np.where(j)[0]
                col[idx[zp]]=tr;rough[idx[zp]]=.5;Hm[idx[zp]]+=.0022
                st=(np.abs(e-.845)<.007)&(np.sin(P[j].sum(1)*900)>-.2);col[idx[st]]=pc*.55
        base=min(p.v[:,1].min() for p in parts if p.kind=='pack');j=i&(Y<base+.05);col[j]=tr*1.4;rough[j]=.85
        if c.get('gear')=='pack':
            lid=[p for p in parts if p.kind=='lid'][0];y0=lid.v[:,1].mean()-.035;j=K('lid')&side&(np.abs(Y-y0)<.009);col[j]=SIL;rough[j]=.3
            pk=[p for p in parts if p.name=='pocket'][0];y0=pk.v[:,1].mean();j=(PID==parts.index(pk))&(P[:,2]>pk.v[:,2].max()-.03);project_text(j,P,col,text_img('SAME-DAY',420,90,78),[0,y0+.022],.135,.029,SIL);project_text(j,P,col,text_img('COURIER',420,90,78),[0,y0-.012],.135,.029,SIL)
        else:
            pk=[p for p in parts if p.name=='pocket'][0];j=(PID==parts.index(pk))&(P[:,2]>pk.v[:,2].max()-.035);y0=pk.v[:,1].mean();project_text(j,P,col,text_img('PARAMEDIC',520,90,78),[0,y0],.19,.034,SIL)
            y1=[p for p in parts if p.name=='pack'][0].v[:,1].mean();j=K('pack')&(np.abs(Y-y1-.022)<.016);col[j]=TR;jj=K('pack')&(np.abs(Y-y1-.022)<.008);col[jj]=SIL;rough[jj]=.3
        d=ss(.52,.72,f1[i]);col[i]=mix(col[i],col[i]*np.array([.5,.45,.4]),d*.55)
    i=K('strap');
    if i.any(): col[i]=tr*(1+.5*f3[i,None]);rough[i]=.82;Hm[i]+=.0006*(np.sin(P[i].sum(1)*1800)>0)
    i=K('mesh');col[i]=tr*(1+1.2*(np.sin(P[i][:,1]*1500)*np.sin(P[i][:,2]*1500)>.2))[:,None];rough[i]=.9
    i=K('bottle')
    if i.any(): yb=P[i][:,1];col[i]=np.where((yb>yb.max()-.055)[:,None],np.array([.07,.07,.08]),np.array([.30,.52,.60]));rough[i]=.28
    i=K('tank')
    if i.any():
        t=[p for p in parts if p.kind=='tank'][0];ym=t.v[:,1].mean();col[i]=pc*(.92+.12*f2[i,None]);rough[i]=.34;j=i&(Y<t.v[:,1].min()+.055);col[j]=np.array([.62,.60,.52]);rough[j]=.35;j=i&(np.abs(Y-ym-.03)<.055);col[j]=TR;project_text(i&side,P,col,text_img('AIR 30 MIN',420,90,68),[0,ym+.03],.12,.026,np.array([.05,.05,.05]));ch=i&(f3>.72)&(f1>.5);col[ch]*=.4
    i=K('plate','metal');col[i]=np.array([.09,.09,.10]);rough[i]=.55
    i=K('helmet')
    if i.any(): col[i]=pc*(.90+.16*f2[i,None]);rough[i]=.36;ch=i&(f3+.35*f1>.90);col[ch]=np.array([.10,.08,.07]);sc=ss(.5,.7,f1[i]);col[i]=mix(col[i],col[i]*.45,sc*.6);rough[i]=mix(rough[i],.7,sc)
    i=K('badge')
    if i.any(): b=[p for p in parts if p.kind=='badge'][0];m=b.v.mean(0);col[i]=np.array([.08,.08,.08]);project_text(i,P,col,text_img('13',160,160,130)[:,::-1],[m[0],m[1]],.055,.05,np.array([.9,.85,.3]));rough[i]=.4
    i=K('cap')
    if i.any(): col[i]=pc*(.85+.2*f2[i,None]);rough[i]=.86;seam=i&(np.abs(np.sin(np.arctan2(P[:,0],P[:,2]-Jn['head'][2])*3))<.05);col[seam]*=.7;Hm[i]+=f3[i]*.0006
    # ---- dirt and blood over everything ----
    if zed:
        a=cloth|shoe|K('strap');d=ss(.46,.70,f1*.75+.25*f2+.20*(1-ss(.0,.5,Y)));col[a]=mix(col[a],np.array([.20,.155,.11]),(d*.52)[a])
        R=np.random.default_rng(rs+9);dst=fbm(P,16,4,(1,.16,1),seed=rs+4)
        mo=np.array([0,np.mean([e[1] for e in eyes])-.085,np.mean([e[2] for e in eyes])-.02]);dm=np.linalg.norm((P-mo)*[1,.8,1],axis=1)
        bl=ss(.066,.030,dm+.045*(f2-.5)+.03*(f3-.5))
        chin=ss(.11,.03,np.abs(P[:,0])+.07*(dst-.5))*ss(mo[1]+.02,mo[1]-.05,Y)*ss(mo[1]-.55,mo[1]-.12,Y)*(P[:,2]<-.0);bl=np.maximum(bl,chin*ss(.34,.52,dst+.12*f2))
        for q in range(9):
            tpt=P[R.integers(len(P))];r=R.uniform(.05,.17);d=np.linalg.norm((P-tpt)*[1,.62,1],axis=1)/r;bl=np.maximum(bl,ss(1.05,.55,d+(f1-.5)*1.4+(f2-.5)*.8)*R.uniform(.6,1)*np.where(Y>1.44,.0,1))
        hand=ss(.38,.50,np.abs(P[:,0]))*ss(.40,.56,f2*.6+f1*.4);bl=np.maximum(bl,hand*.95)
        sp=(f3>.78)&(fbm(P,5,3,seed=rs+20)>.56);bl=np.maximum(bl,sp*.8);bl[hair&~K('hair')]=0;bl[K('eye')]*=.25
        fresh=ss(.45,.65,fbm(P,5,2,seed=rs+12))[:,None];bc=(np.array([.115,.022,.014])*(1-fresh)+np.array([.26,.012,.012])*fresh)*(.65+.7*f2[:,None]);col[:]=mix(col,bc,np.clip(bl*.95,0,1));rough[:]=mix(rough,mix(.62,.24,fresh[:,0]),bl);Hm[:]+=bl*.0006
        # rips in the cloth with raw skin behind
        for q in range(8):
            j=np.where(cloth)[0]
            if not len(j): break
            t0=P[j[R.integers(len(j))]];an=R.uniform(0,np.pi);u=np.array([np.cos(an),np.sin(an),0]);dd=P-t0;al=dd@u;ac=np.linalg.norm(dd-al[:,None]*u,axis=1);ln=R.uniform(.03,.085);e=np.hypot(al/ln,ac/(ln*R.uniform(.10,.24)))+(f2-.5)*.9;m=cloth&(e<1);r=cloth&(e<1.35)&~m;col[r]=mix(col[r],np.array([.55,.52,.46]),np.full(r.sum(),.35));col[m]=mix(np.array([.20,.045,.035]),np.array([.36,.27,.21]),ss(.4,.6,f2[m])[:,None]);Hm[m]-=.004;Hm[r]+=.0016
    else:
        d=ss(.55,.75,f1)*(.25+.75*ss(.55,.05,Y));a=cloth|shoe;col[a]=mix(col[a],np.array([.16,.125,.09]),(d*.55)[a])
        if c['key']!='ines': sp=(f3>.80)&(f1>.60)&cloth;col[sp]=np.array([.18,.02,.018])
def project_text(m,P,col,t,ctr,w,h,cl):
    if os.environ.get('DBG'): print('text',m.sum(),ctr,w,h,cl)
    if cl is None: return
    u=(P[:,0]-ctr[0])/w+.5;v=.5-(P[:,1]-ctr[1])/h;j=np.where(m&(u>0)&(u<1)&(v>0)&(v<1))[0]
    if not len(j): return
    x=np.clip(u[j]*t.shape[1]-.5,0,t.shape[1]-1.01);y=np.clip(v[j]*t.shape[0]-.5,0,t.shape[0]-1.01);x0,y0=x.astype(int),y.astype(int);fx,fy=x-x0,y-y0;a=(t[y0,x0]*(1-fx)+t[y0,x0+1]*fx)*(1-fy)+(t[y0+1,x0]*(1-fx)+t[y0+1,x0+1]*fx)*fy
    col[j]=mix(col[j],np.asarray(cl,float),a)
KINDS=[]
def bake(id,out,S=None):
    global KINDS,LUMA,ALPHA,YX,PID
    c,parts,Jn,eyes=build(id);c['key']=id;S=S or c.get('tex',2048)
    for p in parts: p.n=normals(p.v,p.F)
    aovert(parts);L=layout(parts,S);KINDS=sorted({p.kind for p in parts})
    C=np.zeros((S,S,4),np.float32);NM=np.zeros((S,S,2),np.float32);G=np.zeros((S,S,9),np.float32);M=np.zeros((S,S),np.uint8);mpt=np.zeros((S,S),np.float32)
    PV=[];
    for i,p in enumerate(parts):
        p.auv=np.zeros((len(p.uv),2));lab2={}
        for j,r in enumerate(p.R):
            x,y,s,w,h=L[i,j];o=r[0]
            for k in r[2]: lab2[k]=(x+3-o[0]*s,y+3-o[1]*s,s)
            A=np.array([[s,0,x+3-o[0]*s-x],[0,s,y+3-o[1]*s-y]],np.float32)
            def cp(im):
                if s<.75: # shrink cleanly
                    x0,y0=np.maximum(np.floor(o).astype(int)-8,0);x1,y1=np.minimum(np.ceil(r[1]).astype(int)+8,[im.shape[1],im.shape[0]]);cr=im[y0:y1,x0:x1];cr=cv2.GaussianBlur(cr,(0,0),.42/s);B=A.copy();B[0,2]+=x0*s;B[1,2]+=y0*s;return cv2.warpAffine(cr,B,(w,h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
                return cv2.warpAffine(im,A,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
            if p.img is not None:
                im=p.img
                if p.kind in('hair','brow','lash') and not hasattr(p,'pm'): # spread colour under the clear parts
                    al=im[...,3:];b=im[...,:3]*al;k=al.copy();
                    for q in(3,9,27): b=b+cv2.GaussianBlur(im[...,:3]*al,(0,0),q)*.02;k=k+cv2.GaussianBlur(al,(0,0),q)[...,None]*.02
                    p.img=im=np.dstack([b/np.maximum(k,1e-4),al[...,0]]).astype(np.float32);p.pm=1
                C[y:y+h,x:x+w]=np.clip(cp(im),0,1)
            else: C[y:y+h,x:x+w]=(.5,.5,.5,1)
            if p.nimg is not None: ni=p.nimg if p.nimg.shape[:2]==p.img.shape[:2] else cv2.resize(p.nimg,p.img.shape[1::-1]);NM[y:y+h,x:x+w]=cp(ni)[...,:2]*2-1
            mpt[y:y+h,x:x+w]=p.mpp/s
        t=np.array([lab2.get(k,(0,0,1)) for k in p.lab]);p.auv=p.px*t[:,2:3]+t[:,:2]
        f=p.F;at=np.concatenate([p.v[f[...,0]],p.n[f[...,0]],np.repeat(p.fz[:,None,None],3,1),np.full((len(f),3,1),KINDS.index(p.kind)),np.full((len(f),3,1),i)],-1).astype(np.float32)
        C_.raster(len(f),np.ascontiguousarray(p.auv[f[...,1]].reshape(-1,6),np.float32),np.ascontiguousarray(at),9,S,S,G,M)
    m=M>0;YX=np.argwhere(m);col=C[m][:,:3].astype(np.float64);g=G[m];LUMA=(C[...,:3]@np.array([.3,.6,.1],np.float32));ALPHA=C[...,3];PID=np.round(g[:,8]).astype(int)
    ro=np.full(len(col),.8);Hm=np.zeros(len(col));P=g[:,:3].astype(np.float64);N=g[:,3:6]
    paint(c,parts,Jn,eyes,col,None,ro,Hm,P,N,np.round(g[:,6]).astype(int),np.round(g[:,7]).astype(int),None)
    C[m,:3]=np.clip(col,0,1);R=np.full((S,S),.8,np.float32);R[m]=ro;HH=np.zeros((S,S),np.float32);HH[m]=Hm
    # bleed the paint past the seams
    inv=(~m).astype(np.uint8);k=np.ones((3,3),np.uint8);mm=m.copy()
    for _ in range(6):
        n=cv2.dilate(mm.astype(np.uint8),k)>0;e=n&~mm;w=cv2.blur(mm.astype(np.float32),(3,3))
        for A in(C,R,HH):
            q=cv2.blur(A*(mm[...,None] if A.ndim==3 else mm).astype(np.float32),(3,3))
            if A is C: A[e,:3]=q[e][:,:3]/np.maximum(w[e][:,None],1e-6)
            else: A[e]=q[e]/np.maximum(w[e],1e-6)
        mm=n
    dx=cv2.Sobel(HH,cv2.CV_32F,1,0,ksize=3)/8;dy=cv2.Sobel(HH,cv2.CV_32F,0,1,ksize=3)/8;sc=1/np.maximum(mpt,1e-6);nx=NM[...,0]-np.clip(dx*sc,-1.2,1.2);ny=NM[...,1]+np.clip(dy*sc,-1.2,1.2);nx[~mm]=0;ny[~mm]=0;l=np.sqrt(nx*nx+ny*ny+1);
    NR=np.dstack([nx/l*.5+.5,ny/l*.5+.5,R]);ns=c.get('n',S//2 if S>1024 else S)
    if ns!=S: NR=cv2.resize(NR,(ns,ns),interpolation=cv2.INTER_AREA)
    a8=(np.clip(C[...,3],0,1)*255+.5).astype(np.uint8);a8[~mm]=255 if False else a8[~mm]
    im=np.dstack([(np.clip(C[...,:3],0,1)*255+.5).astype(np.uint8),a8]);Image.fromarray(im).save(f'{out}/{id}_c.webp',quality=84 if S>1600 else 80,method=6,exact=True)
    Image.fromarray((np.clip(NR,0,1)*255+.5).astype(np.uint8)).save(f'{out}/{id}_n.jpg',quality=86,subsampling=0)
    # ---- one welded vertex list ----
    seen={};VV=[];idx=[];pcs=[]
    tint=c.get('tint',(0,0))
    for i,p in enumerate(parts):
        I=[]
        for f,z in zip(p.F,p.fz):
            for a,b in f:
                k=(i,int(a),int(b),int(z));q=seen.get(k)
                if q is None: q=seen[k]=len(VV);w=p.w[a];o=np.argsort(-w)[:4];ww=w[o]/w[o].sum();VV.append((*p.v[a],*p.n[a],p.auv[b][0]/S,p.auv[b][1]/S,*o,*ww,int(z),p.ao[a],tint[0] if z==1 else tint[1] if z==2 else 0))
                I.append(q)
        pcs.append((p,np.array(I,np.uint32)))
    A=np.array(VV);nv=len(A);tn=int(c.get('near',0)*1.45);tf=int(c.get('far',3000)*1.6)
    tot=sum(len(I) for p,I in pcs)//3;wn=[len(I)*p.near for p,I in pcs];wf=[len(I)*p.far for p,I in pcs]
    if tn: # share a fixed triangle budget out over the parts
        s1=[min(len(I),x/sum(wn)*tn*3) for (p,I),x in zip(pcs,wn)]
    else: s1=[len(I)*min(1,p.near) for p,I in pcs]
    s2=[min(len(I)*.9,x/sum(wf)*tf*3) for (p,I),x in zip(pcs,wf)]
    b=A[:,:3].astype(np.float32).tobytes()+np.concatenate([A[:,3:6],A[:,6:8]*1.0],1).astype(np.float32).tobytes()+b''.join(I.tobytes() for p,I in pcs);tmp=f'/tmp/{id}';open(tmp+'.bin','wb').write(b)
    json.dump({'bin':tmp+'.bin','out':tmp+'.out.json','n':nv,'parts':[{'count':len(I),'targets':[int(s1[i]),int(s2[i])],'err':.5} for i,(p,I) in enumerate(pcs)]},open(tmp+'.json','w'));subprocess.run(['node',HERE+'/lod.mjs',tmp+'.json'],check=True)
    O=json.load(open(tmp+'.out.json'));l0=np.array(sum([o[0] for o in O],[]),int);l1=np.array(sum([o[1] for o in O],[]),int)
    u=np.unique(np.r_[l1,l0]);first=np.r_[np.unique(l1),np.setdiff1d(u,l1)];mp=np.zeros(nv,int);mp[first]=np.arange(len(first));A=A[first];l0,l1=mp[l0],mp[l1];n1=l1.max()+1
    pos=np.round((A[:,:3]-[0,1,0])/1.3*32767).astype('<i2');assert np.abs((A[:,:3]-[0,1,0])/1.3).max()<1
    nr=np.round(np.clip(A[:,3:6],-1,1)*127).astype(np.int8);uv=np.round(np.clip(A[:,6:8],0,1)*65535).astype('<u2');sk_=A[:,8:12].astype(np.uint8);sw=np.round(A[:,12:16]*255).astype(int);sw[:,0]+=255-sw.sum(1);zo=np.stack([A[:,16],np.clip(A[:,17],0,1)*255,A[:,18]*255,0*A[:,0]],1).round().astype(np.uint8)
    assert len(A)<65536
    hd=json.dumps({'v':len(A),'v1':int(n1),'i0':len(l0),'i1':len(l1),'J':[Jn[k].round(4).tolist() for k in GN]}).encode();hd+=b' '*((4-len(hd)%4)%4)
    pad=lambda x:x+b'\0'*((4-len(x)%4)%4)
    open(f'{out}/{id}.bin','wb').write(struct.pack('<I',len(hd))+hd+np.c_[pos,np.zeros(len(pos),'<i2')].astype('<i2').tobytes()+pad(np.c_[nr,np.zeros(len(nr),np.int8)].tobytes())+pad(uv.tobytes())+sk_.tobytes()+sw.astype(np.uint8).tobytes()+zo.tobytes()+pad(l0.astype('<u2').tobytes())+pad(l1.astype('<u2').tobytes()))
    print(id,'verts',len(A),n1,'tris',len(l0)//3,len(l1)//3,'KB',[os.path.getsize(f'{out}/{id}{e}')//1024 for e in('.bin','_c.webp','_n.jpg')],flush=True)
if __name__=='__main__':
    out=sys.argv[1];os.makedirs(out,exist_ok=True)
    for k in(sys.argv[2].split(',') if len(sys.argv)>2 else CAST): bake(k,out)
