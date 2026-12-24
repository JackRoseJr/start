# LockDown 4K: shapes, dresses and paints every person in the game from the CC0 MakeHuman base mesh and wardrobe
import os; os.environ.setdefault('MH','/home/claude/work/dl/mh/makehuman/data'); os.environ.setdefault('MHA','/home/claude/work/dl/ara/package/assets')
import bakery; import bakery as B
from bakery import *
def rgbh(c): return hx(c) if isinstance(c,str) else np.array(c,float)
# ---------------- body shape, children included ----------------
def shape(c):
    g='male' if c['m'] else 'female';v=V.copy();A=tri(c.get('mus',.5));K=tri(c.get('wei',.5));ch=c.get('child',0);old=c.get('old',0);ages=(('child',ch),('young',(1-ch)*(1-old)),('old',(1-ch)*old))
    for age,aw in ages:
        if not aw: continue
        for r,w in zip(('african','asian','caucasian'),c['race']):
            if w: v+=aw*w*tgt(f'macrodetails/{r}-{g}-{age}')
        for m,a in A.items():
            for k,b in K.items():
                if a*b:
                    v+=aw*a*b*tgt(f'macrodetails/universal-{g}-{age}-{m}muscle-{k}weight');n=f'macrodetails/proportions/{g}-{age}-{m}muscle-{k}weight-idealproportions'
                    if has(n): v+=aw*.5*a*b*tgt(n)
    R=random.Random(c['seed'])
    for f in['nose/nose-scale-horiz','nose/nose-scale-vert','nose/nose-hump','nose/nose-point-width','chin/chin-width','chin/chin-height','chin/chin-prominent','mouth/mouth-scale-horiz','mouth/mouth-lowerlip-volume','forehead/forehead-scale-vert','head/head-scale-depth']:
        x=R.uniform(-.6,.6)*(1-.7*ch);v+=abs(x)*tgt(f+('-incr' if x>0 else '-decr'))
    for f in['cheek/{}-cheek-bones','ears/{}-ear-scale','eyes/{}-eye-height2']:
        x=R.uniform(-.4,.4)*(1-.7*ch)
        for s in 'lr': v+=abs(x)*tgt(f.format(s)+('-incr' if x>0 else '-decr'))
    v+=.4*(1-ch)*tgt('head/head-'+c.get('hs',R.choice(['oval','round','rectangular','square','triangular'])))
    for n,w in c.get('t',{}).items():
        for nn in([n.replace('*',s) for s in 'lr'] if '*' in n else [n]): v+=w*tgt(nn)
    b=v[:NB];s=c['h']/(b[:,1].max()-b[:,1].min());return v*s,s
def clean(p):
    u=np.unique(p.F[...,0]);m=-np.ones(len(p.v),int);m[u]=np.arange(len(u))
    for a in('v','w','mor'): 
        if getattr(p,a,None) is not None: setattr(p,a,getattr(p,a)[u])
    p.F=p.F.copy();p.F[...,0]=m[p.F[...,0]];return p
def under(q,m): # faces hidden by a layer worn on top
    f=q.F[...,0];inn=m[f].all(1);edge=np.zeros(len(q.v),bool);edge[f[~inn].ravel()]=1
    for _ in range(2): t=edge[f].any(1);edge[f[t].ravel()]=1
    k=~(inn&~edge[f].any(1));q.F=q.F[k];q.fz=q.fz[k]
MORPH=[(('eye-left-closure',1),('eye-right-closure',1)),(('mouth-open',1),),(('mouth-corner-puller',1),('mouth-upward-retraction',.25)),(('eyebrows-left-inner-up',1),('eyebrows-right-inner-up',1),('mouth-depression',.9)),(('eyebrows-left-down',1),('eyebrows-right-down',1),('mouth-retraction',.6),('nose-compression',.5))]
def reg2(n):
    if n in('mindfront_kimono','toigo_halter_dress_midi'): return lambda x,y:np.ones_like(x)
    if n=='toigo_male_double-breasted_suit': return lambda x,y:np.ones_like(x)
    return reg(n)
def cylu(name,path,rad,cols=12,bone='chest',flat=1.,w=None,**k):
    path=np.array(path,float);t=np.gradient(path,axis=0);t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-9);up=np.array([.13,.98,.1]);b=np.cross(t,up);b/=np.maximum(np.linalg.norm(b,axis=1,keepdims=True),1e-9);n=np.cross(b,t);th=np.linspace(0,2*np.pi,cols,endpoint=False);r=np.broadcast_to(rad,len(path))
    P=np.stack([path+b*(np.cos(a)*r*flat)[:,None]+n*(np.sin(a)*r)[:,None] for a in th],1);v,F,uv=grid(P,len(path),cols,True);p=Part(name,v,F,uv,one(len(v),bone) if w is None else np.broadcast_to(w,(len(v),17)).copy(),**k)
    a_,bb,d=(p.v[p.F[:,i,0]] for i in range(3));nn=np.cross(bb-a_,d-a_);cc=np.repeat(path,cols,0)[p.F[:,0,0]]
    if ((a_-cc)*nn).sum()<0: p.F=p.F[:,::-1]
    return p
def build(c):
    v,s=shape(c);rig=repose(v,c);pv=rig.skin(v,WS);G0=np.asarray(WS@GM);parts=[];gone=np.zeros(len(v)+20000,bool);Hh=c['h'];lo0=pv[:NB,1].min()
    D=[sum(w*tgt('expression/units/caucasian/'+n) for n,w in m)*s for m in MORPH]
    def tag(p,kind,zone,col,mode='flat',**k): p.kind=kind;p.fz=np.full(len(p.F),zone);p.col=col;p.mode=mode;p.opt=k;return p
    def wear(o,keep,kind,zone,col,mode='lum',puff=0,ycut=None,near=.5,ytop=None,**k):
        P,p=proxy('outfit_'+o,v,rig,WS,near=near);cu=p.uv[p.F[...,1]].mean(1);z=np.broadcast_to(reg2(o)(cu[:,0],1-cu[:,1]),len(p.F));y=(p.v[p.F[...,0]][...,1]-lo0)/Hh;ym=y.mean(1)
        if o!='mindfront_kimono' and o!='toigo_halter_dress_midi':
            z=np.where((z==2)&(ym>.66),1,z);z=np.where((z==3)&(ym>.12),np.where(ym>.54,1,2),z)
        m=np.ones(len(p.F),bool) if keep is None else np.isin(z,keep)
        if ycut: m&=(y.max(1)>ycut)
        if ytop: m&=(y.min(1)<ytop)
        n=normals(p.v,p.F);p.v=p.v+n*puff
        if ycut: b=p.v[:,1]<lo0+(ycut+.012)*Hh;p.v[b,1]=lo0+(ycut+.004)*Hh
        full=np.zeros(len(v)+20000,bool);full[P.deleteVerts]=1;vy=(pv[:,1]-lo0)/Hh
        ok=np.ones(len(pv),bool)
        if keep==(1,): ok=vy>.5
        if keep==(2,): ok=vy<.62
        if ycut: ok&=vy>ycut+.03
        if ytop: ok&=vy<ytop-.03
        gone[:len(pv)]|=full[:len(pv)]&ok
        p.F=p.F[m];clean(p);tag(p,kind,zone,col,mode,**k);parts.append(p);return p
    if c.get('bot'): wear(c['bot'][0],(2,),'cloth',2,c['bot'][1],puff=c.get('bpuff',.003),near=.35)
    if c.get('skirt'): wear('toigo_halter_dress_midi',None,'cloth',2,c['skirt'],'flat',puff=.012,ytop=.60,near=.4)
    if c.get('top'): t=c['top'];wear(t[0],(1,),'cloth',1,t[1],t[2] if len(t)>2 else 'flat',puff=c.get('puff',.004),**c.get('topk',{}))
    if c.get('coat'): t=c['coat'];wear('mindfront_kimono',None,'coat',1,t[0],'lum',puff=.012,ycut=t[1],near=.6,**(t[2] if len(t)>2 else {}))
    if c.get('worksuit'): wear('male_worksuit01',None,'cloth',1,c['worksuit'],'lum',puff=.004)
    if c.get('coat'):
        q=[p for p in parts if p.kind=='cloth' and p.fz[0]==1][0];ny=rig.h('neck01')[1];y=q.v[q.F[...,0]];k=(y[...,1].min(1)>ny-.34*Hh/1.75)&(np.abs(y[...,0]).max(1)<.150*Hh/1.75)&((y[...,2].mean(1)>rig.h('neck01')[2]-.03)|(y[...,1].min(1)>ny-.10*Hh/1.75));q.F=q.F[k];q.fz=q.fz[k];n=normals(q.v,q.F);q.v=q.v-n*.005;clean(q)
    if c.get('coat') or c.get('skirt'):
        q=[p for p in parts if p.kind=='cloth' and p.fz[0]==2][0];y=(q.v[q.F[...,0]][...,1]-lo0)/Hh;k=y.max(1)<((c['coat'][1]+.03) if c.get('coat') else .40);q.F=q.F[k];q.fz=q.fz[k];clean(q)
    P,p=proxy('shoes_'+c.get('shoe','shoes04'),v,rig,WS,near=.22);full=np.zeros(len(v)+20000,bool);full[P.deleteVerts]=1;gone[:len(pv)]|=full[:len(pv)];tag(p,'shoe',3,c.get('shoec','#2a2320'),'lum');k=(p.v[p.F[...,0]][...,1]-lo0<c.get('shoeh',.16)).all(1);p.F=p.F[k];p.fz=p.fz[k];parts.append(clean(p))
    F=tris([(f,u) for f,u in zip(BODY,BUV) if not gone[f].all()]);b=Part('skin',pv,F,VT,G0,rgb('skin_'+c['skin']+'.jpg'),None,near=1.9,dens=1.);b.mor=np.stack(D,1);tag(b,'skin',0,None,'tex');parts.append(clean(b))
    def px(n,kind,zone,col,mode,near,mor=True,**k):
        P,p=proxy(n,v,rig,WS,near=near,**k)
        if mor: p.mor=np.stack([(d[P.refs]*P.w[...,None]).sum(1) for d in D],1)
        tag(p,kind,zone,col,mode);parts.append(p);return p
    e=px('eyes_low-poly','eye',0,None,'tex',1,False,img='eyes_'+c.get('eyes','brown')+'.png');eyec=[e.v[e.v[:,0]>0].mean(0),e.v[e.v[:,0]<0].mean(0)]
    px('eyebrows_'+c.get('brow','eyebrow001'),'brow',4,c.get('browc',c.get('hairc','#2a1d15')),'tex',1);px('eyelashes_eyelashes01','lash',4,'#15100d','tex',1)
    if c.get('hair'): px('hair_'+c['hair'],'hair',4,c['hairc'],'tex',1.0,False)
    lo=min(p.v[:,1].min() for p in parts);fl=lambda q:np.asarray(q)*[-1,1,-1]-np.array([0,lo,0])
    for p in parts:
        p.v=fl(p.v)
        if getattr(p,'mor',None) is not None: p.mor=p.mor*[-1,1,-1]
    J_={k:fl(rig.h(b)) for k,b in dict(spine='spine04',chest='spine02',neck='neck01',head='head',uaL='upperarm01.L',faL='lowerarm01.L',haL='wrist.L',thL='upperleg01.L',shL='lowerleg01.L',ftL='foot.L').items()}
    J_['hips']=np.array([0,J_['thL'][1]+.03,J_['thL'][2]])
    for k in('hips','spine','chest','neck','head'): J_[k][0]=0
    for k in list(J_):
        if k.endswith('L'): a=J_[k].copy();a[0]=-abs(a[0]);J_[k]=a;J_[k[:-1]+'R']=a*[-1,1,1]
    for p in parts:
        if p.kind=='coat' and not c.get('wide'):
            for S_ in 'LR':
                a,b=J_['ua'+S_],J_['ha'+S_];d=(b-a)/np.linalg.norm(b-a);t=(p.v-a)@d;ax_=a+t[:,None]*d;r=p.v-ax_;rl=np.linalg.norm(r,axis=1);w=p.w[:,[GI['ua'+S_],GI['fa'+S_],GI['ha'+S_]]].sum(1);tl=np.clip(t/np.linalg.norm(b-a),0,1);lim=(.088-.030*tl)*Hh/1.75;k=np.where(rl>lim*.8,(lim*.8+(rl-lim*.8)*.22)/np.maximum(rl,1e-6),1);m=ss(.35,.8,w)*ss(.02,.12,t);p.v=p.v*(1-m[:,None])+(ax_+r*k[:,None])*m[:,None]
    eyec=[fl(q) for q in eyec];extras(c,parts,J_,eyec,tag);return parts,J_,eyec
def extras(c,parts,Jn,eyes,tag):
    k_=c['h']/1.75;tops=[p for p in parts if p.kind=='coat'] or [p for p in parts if p.kind=='cloth' and p.fz[0]==1];body=tops[0]
    aw=body.w[:,[GI[k] for k in('uaL','uaR','faL','faR','haL','haR')]].sum(1);tm=trimesh.Trimesh(body.v,body.F[...,0][(aw[body.F[...,0]]<.35).all(1)],process=False);ry=RayMeshIntersector(tm)
    def hit(o,d,off=.004):
        for j in range(4):
            l,_,_=ry.intersects_location(np.array([o],float)+[[.0007*j+.0003,.0005*j+.0002,.0004*j]],np.array([d],float),multiple_hits=False)
            if len(l): return l[0]-np.array(d)*off
        return None
    add=lambda p,kind,zone,col,mode='flat',**k:(parts.append(tag(p,kind,zone,col,mode,**k)),p)[1]
    hd=[p for p in parts if p.kind=='skin'][0];hv=hd.v[(hd.w[:,GI['head']]>.8)];ey=np.mean([e[1] for e in eyes]);cp=hv[hv[:,1]>ey+.045];cx=np.array([0,0,(cp[:,2].min()+cp[:,2].max())/2]);rx=np.abs(cp[:,0]).max();rz=(cp[:,2].max()-cp[:,2].min())/2;tp=hv[:,1].max();fz=hv[:,2].min();N_=Jn['neck']
    nk=hd.v[(np.abs(hd.v[:,1]-(N_[1]+.045*k_))<.02)&(np.abs(hd.v[:,0])<.12)];nr=max(.045*k_,(np.abs(nk[:,0]).max() if len(nk) else .055));nz=nk[:,2].mean() if len(nk) else N_[2]
    K=dict(near=1.);tuck=None
    for x in c.get('x',[]):
        t,col=x[0],x[1];o=x[2] if len(x)>2 else {}
        if t in('beanie','cap','peak','helmet','fur','flat','fedora'):
            y0=ey+(.040 if t in('beanie','fur') else .050)*k_;gr=dict(beanie=.013,cap=.013,peak=.018,helmet=.028,fur=.024,flat=.02,fedora=.014)[t]*k_;a=rx+gr;b_=rz+gr;H_=tp-y0+dict(beanie=.022,cap=.014,peak=.03,helmet=.03,fur=.03,flat=.018,fedora=.07)[t]*k_;tuck=(a,b_,y0,cx)
            ang=np.linspace(0,np.pi/2,16)
            if t=='beanie':
                dome=[(math.sin(q),y0+H_*math.cos(q)) for q in ang]+[(1.0,y0-.004),(1.05,y0-.004),(1.075,y0+.012),(1.075,y0+.026),(1.05,y0+.036),(1.0,y0+.034)][:0]+[(1.06,y0+.0),(1.075,y0-.012),(1.06,y0-.030),(1.0,y0-.034),(.96,y0-.02)]
                add(orient(lathe('beanie',dome,cx,sx=a,sz=b_,cols=44,**K)),'hat',5,col,knit=1)
                if o.get('pom'): add(orient(shell('pom',cx+[0,y0+H_+.012,0],[.028*k_]*3,(1,1),10,14,bone='head',**K)),'hat',5,o['pom'],knit=1)
            elif t in('cap','peak','flat'):
                if t=='peak': dome=[(0,y0+H_*1.0),(.6,y0+H_*1.02),(1.16,y0+H_*.92),(1.2,y0+H_*.82),(1.06,y0+H_*.42),(1.02,y0+.03),(1.03,y0),(.97,y0-.004)]
                elif t=='flat': dome=[(0,y0+H_*.98),(.55,y0+H_*.98),(.98,y0+H_*.82),(1.12,y0+H_*.5),(1.08,y0+H_*.24),(1.0,y0),(.95,y0-.004)]
                else: dome=[(math.sin(q),y0+H_*math.cos(q)) for q in ang]+[(1.0,y0-.012),(.96,y0-.012)]
                f=None
                if t=='peak': f=lambda p,th:p+np.stack([0*p[...,0],np.where(p[...,1]>y0+H_*.5,-.10*p[...,2]*k_*.35,0),0*p[...,0]],-1)
                add(orient(lathe('cap',dome,cx,sx=a,sz=b_,cols=44,f=f,**K)),'hat',5,col)
                u=np.linspace(-1,1,21);tt=np.linspace(0,1,8);U,Tt=np.meshgrid(u,tt);an=-np.pi/2+U*1.0;L_=dict(cap=.07,peak=.045,flat=.04)[t]*k_;pt=np.stack([np.cos(an)*a*(1-.05*Tt),y0+.002-.018*U**2*(.4+Tt)-(.012 if t!='peak' else .026)*Tt,np.sin(an)*b_-Tt*L_*np.sqrt(np.maximum(0,1-(U*.93)**2))],-1);th2=np.concatenate([pt,(pt-[0,.004,0])[::-1]],0);vv,ff,uu=grid(th2+cx*[1,0,1],16,20,False);add(orient(Part('bill',vv,ff,uu,one(len(vv),'head'),**K)),'hat',5,o.get('bill',col))
                if t=='peak': add(orient(shell('badge',cx+[0,y0+H_*.55,-b_*1.13],[.014*k_,.016*k_,.004],(.6,.6),8,12,bone='head',**K)),'metal',9,'#b9a253')
            elif t=='helmet':
                dome=[(math.sin(q),y0+H_*math.cos(q)) for q in ang]+[(1.03,y0-.01),(1.10,y0-.028),(1.15,y0-.034),(1.14,y0-.04),(1.02,y0-.03),(.95,y0-.01)];add(orient(lathe('helmet',dome,cx,sx=a,sz=b_,cols=44,**K)),'hat',5,col,hard=1);add(cylu('chin',[cx+[math.cos(q)*rx*1.03,ey+.03*k_-math.sin(q)*.155*k_,-.02*k_] for q in np.linspace(0,np.pi,16)],.006*k_,6,'head',**K),'strap',9,'#1b1714')
            elif t=='fur':
                dome=[(math.sin(q),y0+H_*math.cos(q)) for q in ang]+[(1.10,y0+.036),(1.18,y0+.02),(1.18,y0-.018),(1.08,y0-.03),(.96,y0-.02)];nz_=lambda p,th:p*(1+.05*(fbm(p*40,1,3,seed=5).reshape(p.shape[:-1])-.5)[...,None]);add(orient(lathe('fur',dome,cx,sx=a,sz=b_,cols=48,f=nz_,**K)),'hat',5,col,fur=1)
                for sg in(1,-1): add(orient(shell('flap',cx+[sg*(rx+.012),y0-.055*k_,.01],[.016*k_,.06*k_,.045*k_],(.6,.6),14,18,bone='head',**K)),'hat',5,col,fur=1)
            elif t=='fedora':
                dome=[(0,y0+H_*.86),(.45,y0+H_*.92),(.82,y0+H_*.96),(.93,y0+H_*.8),(1.0,y0+.02),(1.02,y0),(1.35,y0-.006),(1.62,y0+.004),(1.62,y0-.002),(1.3,y0-.014),(.98,y0-.008)];add(orient(lathe('fedora',dome,cx,sx=a,sz=b_,cols=44,**K)),'hat',5,col);add(orient(lathe('band',[(1.0,y0+.006),(1.045,y0+.006),(1.03,y0+.034),(1.0,y0+.034)],cx,sx=a,sz=b_,cols=44,**K)),'hat',5,'#15120f')
                if o.get('feather'): add(cylu('feather',[cx+[rx*1.02,y0+.01+q*.16*k_,.02+q*.07*k_] for q in np.linspace(0,1,8)],np.array([.004,.010,.014,.015,.013,.010,.006,.002])*k_,6,'head',flat=.25,**K),'hat',5,'#d9d6cf')
        elif t=='hood':
            a=rx+.030*k_;b_=rz+.036*k_;y1=tp+.026*k_;yb=N_[1]+.03*k_;yd=ey+.02*k_;U,Tt=np.meshgrid(np.linspace(-1,1,34),np.linspace(0,1,26));dm=np.minimum(Tt/.5,1)
            r=np.sin(dm*np.pi/2);yy=np.where(Tt<.5,yd+(y1-yd)*np.cos(dm*np.pi/2),yd+(yb-yd)*(Tt-.5)/.5);op=np.where(Tt<.5,1.0-.30*dm**1.6,.70+.10*((Tt-.5)/.5)**2);an=np.pi/2+U*np.pi*op;fr=np.clip(-np.sin(an),0,1)
            pt=np.stack([np.cos(an)*a*r*(1-.10*((Tt-.5).clip(0)/.5)),yy+.012*k_*fr*dm*(Tt<.5),np.sin(an)*b_*r-.030*k_*fr*dm],-1)+cx*[1,0,1];vv,ff,uu=grid(pt,26,33,False);p=Part('hood',vv,ff,uu,one(len(vv),'head'),**K);n=normals(p.v,p.F);c0=cx+[0,ey,0]
            if ((p.v-c0)*n).sum()<0: p.F=p.F[:,::-1]
            n=normals(p.v,p.F);e=np.abs(np.linspace(-1,1,34));e=np.tile(e,26);p.v=p.v+n*(ss(.90,1,e)*.012*k_)[:,None]
            w=ss(N_[1]+.10*k_,N_[1]+.02*k_,p.v[:,1]);p.w[:]=0;p.w[:,GI['head']]=1-w;p.w[:,GI['chest']]=w;add(p,'hat',5,col,**o)
            add(cylu('cowl',[[math.sin(q)*(nr+.055*k_),N_[1]+.028*k_+.018*k_*math.cos(q),nz+.012-math.cos(q)*(nr+.05*k_)] for q in np.linspace(0,2*np.pi,30)],.030*k_,10,'chest',**K),'cloth',5,col,**o)
        elif t=='scarf':
            W_=np.zeros(17);W_[GI['chest']]=.45;W_[GI['neck']]=.55
            for j,(dy,rr,tb) in enumerate(((.020,.030,.027),(.052,.018,.024))): add(cylu('scarf%d'%j,[[math.sin(q)*(nr+rr*k_),N_[1]+dy*k_+.012*k_*math.cos(q+j),nz-math.cos(q)*(nr+(rr+.008)*k_)] for q in np.linspace(0,2*np.pi,34)],(tb+.003*np.sin(np.linspace(0,25,34)))*k_,12,flat=.8,w=W_,**K),'cloth',5,col,knit=1,**o)
            for sx,ln in((.035,.30),(-.005,.22)):
                pts=[];nr_=[]
                for q in np.linspace(0,1,14):
                    yy=N_[1]+.045*k_-q*ln*k_;h=hit([sx*k_+.02*q,min(yy,N_[1]-.02*k_),-.6],[0,0,1]);h=None if h is None else np.array([h[0],yy,min(h[2],nz-nr-.045*k_) if yy>N_[1]-.03*k_ else h[2]]);pts.append(h+[0,0,-.018-.004*math.sin(q*5)] if h is not None else (pts[-1]-[0,ln*k_/13,0] if pts else np.array([sx,yy,nz-nr-.05])));nr_.append([0,0,-1])
                p=ribbon('tail',pts,nr_,.062*k_*np.ones(14),.007,**K);p.w[:]=0;p.w[:,GI['chest']]=.7;p.w[:,GI['spine']]=.3;add(p,'cloth',5,col,knit=1,**o)
        elif t in('shawl','vest','apron','cardi'):
            q=body;n=normals(q.v,q.F);yy=q.v[:,1];ar=np.abs(q.v[:,0]);chy=Jn['chest'][1]
            if t=='shawl': m=(yy>Jn['spine'][1]+(.06+.05*np.sin(q.v[:,0]*14))*k_)&(aw_(q)<.9);off=.022+.010*np.sin(yy*60+q.v[:,0]*24)*ss(N_[1],chy-.1,yy)
            elif t=='vest': m=(yy>Jn['hips'][1]+.06*k_)&(aw_(q)<.42);off=.014
            elif t=='cardi': m=(yy>Jn['hips'][1]-.0)&~((q.v[:,2]<Jn['chest'][2]-.03)&(ar<.045*k_*ss(chy-.25,chy+.2,yy)+.006));off=.013
            else: m=(q.v[:,2]<Jn['chest'][2]-.01)&(ar<.15*k_)&(yy<chy+.09*k_)&(aw_(q)<.2);off=.009
            f=q.F[m[q.F[...,0]].all(1)];p=Part(t,q.v+n*np.broadcast_to(off,len(q.v))[:,None],f,q.uv,q.w.copy(),None,None,near=.6);clean(p);add(p,'cloth',5,col,**o);under(q,m)
        elif t=='glasses':
            for e in eyes:
                e=np.array(e)*[1.02,1,1];add(cylu('rim',[[e[0]+math.cos(q)*.0215*k_,e[1]-.002+math.sin(q)*.0175*k_,fz+.013*k_+abs(e[0])*.18] for q in np.linspace(0,2*np.pi,20)],.0016*k_,5,'head',near=1.),'metal',9,col)
                add(cylu('arm',[[np.sign(e[0])*(abs(e[0])+.0215*k_+q*.014),e[1]+.002,fz+.02*k_+q*.10*k_] for q in np.linspace(0,1,5)],.0016*k_,5,'head',near=1.),'metal',9,col)
            add(cylu('bridge',[[q*.012*k_,ey+.004,fz+.010*k_] for q in(-1,0,1)],.0016*k_,5,'head',near=1.),'metal',9,col)
        elif t=='goggles':
            for e in eyes: add(orient(lathe('gog',[(0,-.006),(.018*k_,-.006),(.024*k_,0),(.024*k_,.014),(.017*k_,.016),(0,.013)],[e[0]*1.05,e[1]+o.get('up',0)*k_,fz+.006*k_+o.get('up',0)*.25],cols=20,bone='head',R=rot(np.array([1.,0,0]),-np.pi/2),**K)),'metal',9,col)
            add(orient(lathe('gband',[(1.0,ey-.012+o.get('up',0)*k_),(1.03,ey-.010+o.get('up',0)*k_),(1.03,ey+.012+o.get('up',0)*k_),(1.0,ey+.014+o.get('up',0)*k_)],cx,sx=rx+.012,sz=rz+.012,cols=36,**K)),'strap',9,'#1a1614')
        elif t=='gasmask':
            m0=np.array([0,ey-.050*k_,fz+.030*k_]);add(orient(shell('mask',m0,[.062*k_,.078*k_,.055*k_],(.75,.8),22,28,bone='head',**K)),'metal',9,'#1d1f1c')
            for e in eyes: add(orient(lathe('lens',[(0,-.004),(.021*k_,-.003),(.026*k_,.0),(.026*k_,.01),(.02*k_,.014),(0,.012)],[e[0]*1.06,e[1],fz-.012*k_],cols=18,bone='head',R=rot(np.array([1.,0,0]),-np.pi/2),**K)),'glass',9,'#5c6b62')
            add(orient(lathe('filter',[(0,0),(.030*k_,0),(.032*k_,.01),(.032*k_,.045),(.026*k_,.05),(0,.05)],[0,ey-.085*k_,fz-.055*k_],cols=20,bone='head',R=rot(np.array([1.,0,0]),-1.1),**K)),'metal',9,'#4a5147')
        elif t=='bandana': 
            q=hd;n=normals(q.v,q.F);m=(q.v[:,1]<ey-.028*k_)&(q.v[:,1]>N_[1]+.045*k_)&(q.w[:,GI['head']]>.4);f=q.F[m[q.F[...,0]].all(1)];p=Part('band',q.v+n*(.007+.003*np.sin(q.v[:,1]*160))[:,None]*k_,f,q.uv,q.w.copy(),None,None,near=.6);clean(p);add(p,'cloth',5,col,**o)
        elif t=='phones':
            for sg in(1,-1): add(orient(shell('can',cx+[sg*(rx+.016*k_),ey-.004*k_,.012],[.018*k_,.036*k_,.032*k_],(.6,.8),14,18,bone='head',**K)),'metal',9,col)
            add(cylu('hband',[cx+[math.cos(q)*(rx+.026*k_),ey+math.sin(q)*(tp-ey+.026*k_),0] for q in np.linspace(0,np.pi,22)],.006*k_,6,'head',flat=2.2,**K),'metal',9,col)
        elif t in('satchel','rifle','sack','tool'):
            sg=o.get('side',1);bz=max([hit([q,Jn['chest'][1]-.1,.6],[0,0,-1])[2] for q in(-.05,0,.05)])
            if t in('satchel','rifle'):
                pts=[];nr2=[];a0=np.array([-sg*.09*k_,Jn['uaR'][1]+.03*k_,0]);a1=np.array([sg*.17*k_,Jn['hips'][1]+.04*k_,0]);ax=(a1-a0)/np.linalg.norm(a1-a0);mid=(a0+a1)/2;L_=np.linalg.norm(a1-a0)
                for q in np.linspace(0,2*np.pi,44): d=ax*math.cos(q)+np.array([0,0,1.])*math.sin(q);h=hit(np.array([mid[0],mid[1],Jn['chest'][2]])+d*.8,-d);  (pts.append(h+d*.021),nr2.append(d)) if h is not None else None
                pts=np.array(pts)
                if len(pts)>8:
                    for _ in range(3): pts[1:-1]=pts[1:-1]*.5+(pts[:-2]+pts[2:])*.25
                    p=ribbon('xstrap',pts,nr2,.030*k_*np.ones(len(pts)),.004,**K);p.w[:]=0;yy=ss(Jn['spine'][1],Jn['chest'][1]+.05,p.v[:,1]);p.w[:,GI['chest']]=yy;p.w[:,GI['spine']]=1-yy;add(p,'strap',9,o.get('strap','#2a1d14'))
            if t=='satchel':
                hx_=hit([sg*.7,Jn['hips'][1]+.02*k_,Jn['hips'][2]+.02],[-sg,0,0]);q0=(hx_ if hx_ is not None else np.array([sg*.2,Jn['hips'][1],0]))+[sg*.035,-.03*k_,.0];p=shell('bag',q0,[.045*k_,.085*k_,.115*k_],(.35,.35),18,26,bone='hips',**K);add(orient(p),'bag',9,col);p=shell('flap',q0+[sg*.008,.035*k_,0],[.046*k_,.055*k_,.120*k_],(.35,.35),14,24,bone='hips',**K);add(orient(p),'bag',9,tuple(rgbh(col)*.82))
                if o.get('cross'): 
                    for hw,hh in((.009,.028),(.028,.009)): add(orient(shell('cr',q0+[sg*.052*k_,.02*k_,0],[.006,hh*k_,hw*k_],(.2,.2),8,12,bone='hips',**K)),'bag',9,'#d8d3c6')
            if t=='rifle':
                bk=lambda q,r:np.array([(.16-.34*q)*k_*sg*-1,Jn['hips'][1]+(-.04+.72*q)*k_,bz+.030+r]);add(cylu('barrel',[bk(q,0) for q in np.linspace(.45,1.16,8)],.010*k_,8,'chest',**K),'metal',9,'#1a1b1d');add(cylu('stock',[bk(q,0) for q in np.linspace(0,.72,10)],np.array([.034,.036,.030,.022,.019,.021,.022,.020,.018,.014])*k_,8,'chest',flat=.55,**K),'bag',9,'#3a2416');add(cylu('mag',[bk(.44,0)+[0,-.02,.012+q*.05] for q in(0,.5,1)],.014*k_,6,'chest',**K),'metal',9,'#17181a')
            if t=='sack': p=shell('sack',[o.get('dx',.02),Jn['chest'][1]-.06*k_,bz+.105*k_],[.15*k_,.21*k_,.12*k_],(.75,.75),26,36,f=lambda p:p*(1+.14*(fbm(p*1.6,2.6,3,seed=4).reshape(p.shape[:-1])-.5)[...,None]),bone='chest',**K);add(orient(p),'bag',9,col)
        elif t=='pack':
            bz=max([hit([q,Jn['chest'][1]-.1,.6],[0,0,-1])[2] for q in(-.05,0,.05)]);W2,H2,D2=.145*k_,.20*k_,.075*k_;cy=Jn['uaR'][1]-.17*k_;cz=bz+D2-.002;wr=lambda p,a=.03:p*(1+a*(fbm(p*1.3,2.4,3,seed=7).reshape(p.shape[:-1])-.5)[...,None])
            for nm,q0,sz,e in(('pack',[0,cy,cz],[W2,H2,D2],(.45,.5)),('pocket',[0,cy-H2*.42,cz+D2*.86],[W2*.72,H2*.44,D2*.5],(.4,.5)),('lid',[0,cy+H2*.72,cz+D2*.1],[W2*.98,H2*.34,D2*1.1],(.55,.55))): p=orient(shell(nm,q0,sz,e,22,34,f=wr,bone='chest',**K));p.pk=1;add(p,'bag',9,col if nm!='lid' else tuple(rgbh(col)*.8))
            r=orient(shell('roll',[0,cy+H2*1.12,cz],[W2*1.12,.042*k_,.045*k_],(.4,1),14,24,bone='chest',**K));r.pk=1;add(r,'bag',9,'#6d5d47')
            for sg in(1,-1):
                pts=[];nr2=[]
                for a in np.linspace(.5,-2.2,20):
                    d=np.array([0,np.cos(a),np.sin(a)]);x0=sg*.075*k_*(1+.3*ss(-1.2,-2.2,np.array(a)));h=hit(np.array([x0,Jn['uaR'][1]-.10,N_[2]])+d*.6,-d,0)
                    if h is not None: pts.append(h+d*.006);nr2.append(d)
                if len(pts)>6:
                    pts=np.array(pts)
                    for _ in range(3): pts[1:-1]=pts[1:-1]*.5+(pts[:-2]+pts[2:])*.25
                    r=ribbon('strap',pts,nr2,.036*k_*np.ones(len(pts)),.008,bone='chest',**K);r.pk=1;add(r,'strap',9,'#2b2520')
    if tuck:
        a,b_,y0,cx_=tuck
        for p in parts:
            if p.kind=='hair':
                hide=(p.v[:,1]>y0-.004)|((((p.v-cx_)[:,0]/(a*1.02))**2+((p.v-cx_)[:,2]/(b_*1.02))**2<1)&(p.v[:,1]>y0-.03));k=~hide[p.F[...,0]].any(1);p.F=p.F[k];p.fz=p.fz[k];clean(p)
    if any(x[0]=='hood' for x in c.get('x',[])):
        for p in parts:
            if p.kind=='hair': k=(p.v[p.F[...,0]][...,1]<ey+.07*k_).any(1)&(p.v[p.F[...,0]][...,2]<cx[2]+.01).all(1);p.F=p.F[k];p.fz=p.fz[k];clean(p)
    for p in parts[:]:
        if len(p.F)==0: parts.remove(p)
def aw_(q): return q.w[:,[GI[k] for k in('uaL','uaR','faL','faR','haL','haR')]].sum(1)
# ---------------- paint ----------------
def paint2(c,parts,Jn,eyes,col,Hm,P,N,PID,LUMA,ALPHA,YX):
    rs=c['seed'];Y=P[:,1];k_=c['h']/1.75;lum=col@np.array([.3,.6,.1]);f1=fbm(P,9,5,seed=rs);f2=fbm(P,34,4,seed=rs+1);f3=fbm(P,150,3,seed=rs+2);ey=np.mean([e[1] for e in eyes]);out=col.copy();hair=[p for p in parts if p.kind=='hair']
    for i,p in enumerate(parts):
        m=PID==i
        if not m.any(): continue
        b=col[m];L=lum[m];q=P[m];cl=rgbh(p.col) if p.col is not None else None;o=p.opt
        if p.kind=='skin':
            fc=q[:,1]>ey-.12*k_;fr=(q[:,1]>ey-.10*k_)&(q[:,1]<ey+.055*k_)&(q[:,2]<Jn['head'][2]-.03*k_)&(np.abs(q[:,0])<.05*k_);md=np.median(b[fr],0) if fr.sum()>50 else np.median(b,0);t=rgbh(c['tone'])**2.2;Lb=b@np.array([.3,.6,.1]);md_=max(md@np.array([.3,.6,.1]),.02);g=np.clip(Lb/md_,.25,1.9)[:,None]**1.25*rgbh(c['tone']);g2=np.clip(b*(rgbh(c['tone'])/np.maximum(md,.02)),0,1);b=np.clip(.55*g+.45*g2,0,1)
            if hair:
                from scipy.spatial import cKDTree
                dd=cKDTree(hair[0].v).query(q)[0];k=ss(.013,.002,dd+.004*(f3[m]-.5)+.003*(f2[m]-.5))*(q[:,1]>ey+.012*k_);b=mix(b,rgbh(c['hairc'])*(.7+.5*f3[m][:,None]),k*.88)
            if c.get('stub') : # cropped hair painted straight on the scalp
                k=ss(ey+.052*k_,ey+.078*k_,q[:,1]+.018*k_*(f2[m]-.5)+np.maximum(0,q[:,2]-Jn['head'][2]-.02)*.9);b=mix(b,rgbh(c['stub'])*(.6+.8*f3[m][:,None]),k*.62)
            if c.get('beard'):
                bc,bs=c['beard'];fz_=q[:,2].min();jaw=ss(ey-.040*k_,ey-.062*k_,q[:,1]+.45*np.maximum(0,.02*k_-np.abs(q[:,0]))-.10*np.abs(q[:,0]))*ss(ey-.185*k_,ey-.140*k_,q[:,1])*ss(Jn['head'][2]+.055*k_,Jn['head'][2]+.02*k_,q[:,2]);lips=np.exp(-((q[:,0]/(.026*k_))**2+((q[:,1]-(ey-.079*k_))/(.0085*k_))**2));b=mix(b,rgbh(bc)*(.55+.9*f3[m][:,None]),np.clip(jaw*(1-lips*1.1)*bs*(.72+.6*(f3[m]-.3)),0,1))
            if c.get('old',0)>.5 or c.get('worn'): b=b*(1-.10*ss(.5,.7,f2[m]))[:,None]
            blush=np.exp(-(((np.abs(q[:,0])-.040*k_)/.018)**2+((q[:,1]-ey+.038*k_)/.016)**2))*(q[:,2]<Jn['head'][2]);b=mix(b,b*np.array([1.05,.90,.88]),blush*.55);nose=np.exp(-((q[:,0]/.016)**2+((q[:,1]-ey+.042*k_)/.014)**2))*(q[:,2]<Jn['head'][2]-.06*k_);b=mix(b,b*np.array([1.04,.88,.86]),nose*.6)
            b=mix(b,b*np.array([.66,.58,.5]),ss(.58,.76,f1[m])*.3*(1-.6*fc))
        elif p.kind=='eye': pass
        elif p.kind in('hair','brow','lash'):
            t=cl*(1.7 if p.kind=='brow' else 1.);mm=max(np.average(L,weights=ALPHA[YX[m,0],YX[m,1]]+1e-3),.03);b=np.clip(t*np.clip(L/mm,.35,2.2)[:,None],0,1)
        else:
            sh=.86+.20*f2[m]+.12*(f3[m]-.5)
            if p.mode=='lum': md=max(np.median(L),.02);b=cl*np.clip(.35+.65*L/md,.3,1.7)[:,None]*sh[:,None]
            elif p.mode=='tex': b=b*sh[:,None]
            else: b=cl*sh[:,None]
            y=q[:,1];x=q[:,0]
            if o.get('knit'): b=b*(.86+.20*(.5+.5*np.sin(np.arctan2(x,q[:,2]-Jn['neck'][2])*46)) *(1 if p.kind!='cloth' else .8))[:,None]*(.93+.1*np.sin(y*1500))[:,None]
            if o.get('rib'): b=b*(.84+.22*(.5+.5*np.sin(x*520)))[:,None]
            if o.get('stripe'): c2=rgbh(o['stripe']);b=mix(b,c2*sh[:,None],(np.sin(y*110/k_)>.35)*.9)
            if o.get('plaid'): c2=rgbh(o['plaid']);b=mix(b,c2*sh[:,None],np.clip(.5*(np.sin(x*150)>.55)+.5*(np.sin(y*150)>.55),0,1)*.75)
            if o.get('fur'): b=b*(.6+.9*fbm(q,90,3,(1,.35,1),seed=4))[:,None]
            if o.get('hard'): b=mix(b,np.array([.42,.42,.40]),ss(.72,.8,f3[m]*.6+f1[m]*.4)*.7)
            if p.kind in('cloth','coat') and p.fz[0]==1:
                hh=np.zeros(len(q));w1=fbm(q,8,3,seed=rs+30)
                for sg in(1,-1): A=np.array([sg*(Jn['uaR'][0]-.035),Jn['uaR'][1]-.115*k_]);dx=(x-A[0])*sg;dy=y-A[1];d=np.hypot(dx,dy);hh+=np.sin(np.arctan2(dy,-dx)*9+w1*13+(q[:,2]>0)*2)*np.exp(-d/.15)*ss(.0,.05,d)*.9
                wy=Jn['hips'][1]+.10;hh+=np.sin(y*78+w1*17+np.arctan2(x,q[:,2])*1.5)*np.exp(-((y-wy)/.085)**2)*.8;hh+=((1-np.abs(2*fbm(q,9,3,(1.5,.42,1.5),seed=rs+33)-1))**3)*1.2-.35;b=b*(1+.17*hh)[:,None]
                ax=np.abs(x);armd=(ax-Jn['uaR'][0])*.643-(y-Jn['uaR'][1])*.766;ia=(ax>Jn['uaR'][0]+.03)&(armd>.03)
                if c.get('band'): z=ia&(x*c.get('bandside',1)>0)&(np.abs(armd-.15*k_)<.032*k_);b[z]=rgbh(c['band'])*sh[z,None]
                if c.get('reflect'): z=~ia&(np.abs(y-Jn['chest'][1]+.03)<.018*k_);b[z]=np.array([.78,.80,.80])*sh[z,None]
                if c.get('zip'): z=(np.abs(x)<.005)&(q[:,2]<Jn['chest'][2]);b[z]*=.35
                if c.get('text'): bakery.project_text(np.ones(len(q),bool)&(q[:,2]>0),q,b,text_img(c['text'],512,110,88),[0,Jn['chest'][1]+.06],.26*k_,.06*k_,rgbh(c.get('textc','#e8e4d8')))
            if p.kind in('cloth','coat','shoe','bag','strap'): d=ss(.52,.72,f1[m])*(.35+.65*ss(.7,.05,y));b=mix(b,np.array([.20,.165,.13]),d*c.get('dirt',.42))
            if p.kind=='metal': b=cl*(.7+.6*f2[m])[:,None]
        out[m]=np.clip(b,0,1)
    col[:]=out
def export(id,c,out,S=1024):
    parts,Jn,eyes=build(c)
    for p in parts: p.n=normals(p.v,p.F)
    aovert(parts);L=layout(parts,S);C=np.zeros((S,S,4),np.float32);G=np.zeros((S,S,9),np.float32);M=np.zeros((S,S),np.uint8)
    for i,p in enumerate(parts):
        lab2={}
        for j,r in enumerate(p.R):
            x,y,s,w,h=L[i,j];o=r[0]
            for k in r[2]: lab2[k]=(x+3-o[0]*s,y+3-o[1]*s,s)
            A=np.array([[s,0,x+3-o[0]*s-x],[0,s,y+3-o[1]*s-y]],np.float32)
            def cp(im):
                if s<.75: x0,y0=np.maximum(np.floor(o).astype(int)-8,0);x1,y1=np.minimum(np.ceil(r[1]).astype(int)+8,[im.shape[1],im.shape[0]]);cr=cv2.GaussianBlur(im[y0:y1,x0:x1],(0,0),.42/s);B_=A.copy();B_[0,2]+=x0*s;B_[1,2]+=y0*s;return cv2.warpAffine(cr,B_,(w,h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
                return cv2.warpAffine(im,A,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
            if p.img is not None:
                if p.kind in('hair','brow','lash') and not hasattr(p,'pm'):
                    im=p.img;al=im[...,3:];b=im[...,:3]*al;k=al.copy()
                    for q in(3,9,27): b=b+cv2.GaussianBlur(im[...,:3]*al,(0,0),q)*.02;k=k+cv2.GaussianBlur(al,(0,0),q)[...,None]*.02
                    p.img=np.dstack([b/np.maximum(k,1e-4),al[...,0]]).astype(np.float32);p.pm=1
                C[y:y+h,x:x+w]=np.clip(cp(p.img),0,1)
            else: C[y:y+h,x:x+w]=(.5,.5,.5,1)
        t=np.array([lab2.get(k,(0,0,1)) for k in p.lab]);p.auv=p.px*t[:,2:3]+t[:,:2];f=p.F;ao=p.ao[f[...,0]]
        at=np.concatenate([p.v[f[...,0]],p.n[f[...,0]],ao[...,None],np.zeros((len(f),3,1)),np.full((len(f),3,1),i)],-1).astype(np.float32);C_.raster(len(f),np.ascontiguousarray(p.auv[f[...,1]].reshape(-1,6),np.float32),np.ascontiguousarray(at),9,S,S,G,M)
    m=M>0;YX=np.argwhere(m);col=C[m][:,:3].astype(np.float64);g=G[m];LUMA=(C[...,:3]@np.array([.3,.6,.1],np.float32));PID=np.round(g[:,8]).astype(int);P=g[:,:3].astype(np.float64);paint2(c,parts,Jn,eyes,col,None,P,g[:,3:6],PID,LUMA,C[...,3],YX)
    ao=np.clip(g[:,6],0,1);ey_=np.isin(PID,[i for i,p in enumerate(parts) if p.kind=='eye']);ao=np.where(ey_,.92,ao);col[ey_]=np.clip(col[ey_]*1.12,0,1);col*=(.42+.58*ao**1.15)[:,None];C[m,:3]=np.clip(col,0,1);k=np.ones((3,3),np.uint8);mm=m.copy()
    for _ in range(6):
        n=cv2.dilate(mm.astype(np.uint8),k)>0;e=n&~mm;w=cv2.blur(mm.astype(np.float32),(3,3));q=cv2.blur(C*mm[...,None].astype(np.float32),(3,3));C[e,:3]=q[e][:,:3]/np.maximum(w[e][:,None],1e-6);mm=n
    a8=(np.clip(C[...,3],0,1)*255+.5).astype(np.uint8);Image.fromarray(np.dstack([(np.clip(C[...,:3],0,1)*255+.5).astype(np.uint8),a8])).save(f'{out}/{id}.webp',quality=82,method=6,exact=True)
    seen={};VV=[];MO=[];pcs=[]
    for i,p in enumerate(parts):
        I=[];mor=getattr(p,'mor',None)
        for f,z in zip(p.F,p.fz):
            for a,b in f:
                q=seen.get((i,int(a),int(b)))
                if q is None:
                    q=seen[(i,int(a),int(b))]=len(VV);w=p.w[a];o=np.argsort(-w)[:4];ww=w[o]/w[o].sum();VV.append((*p.v[a],*p.n[a],p.auv[b][0]/S,p.auv[b][1]/S,*o,*ww,int(z) if p.kind not in('metal','glass') else 9));MO.append(mor[a] if mor is not None else np.zeros((len(MORPH),3)))
                I.append(q)
        pcs.append((p,np.array(I,np.uint32)))
    A=np.array(VV);MO=np.array(MO);nv=len(A);tn=int(c.get('tris',6200)*1.12);wn=[len(I)*p.near for p,I in pcs];s1=[min(len(I),x/sum(wn)*tn*3) for (p,I),x in zip(pcs,wn)]
    b=A[:,:3].astype(np.float32).tobytes()+A[:,3:8].astype(np.float32).tobytes()+b''.join(I.tobytes() for p,I in pcs);tmp=f'/tmp/f_{id}';open(tmp+'.bin','wb').write(b);json.dump({'bin':tmp+'.bin','out':tmp+'.out.json','n':nv,'parts':[{'count':len(I),'targets':[int(s1[i])],'err':.5,'uw':2.5,'sloppy':False} for i,(p,I) in enumerate(pcs)]},open(tmp+'.json','w'));subprocess.run(['node',HERE+'/lod.mjs',tmp+'.json'],check=True)
    O=json.load(open(tmp+'.out.json'));order=sorted(range(len(pcs)),key=lambda i:(getattr(pcs[i][0],'pk',0),pcs[i][0].kind in('hair','brow','lash')));l0=np.array(sum([O[i][0] for i in order if not getattr(pcs[i][0],'pk',0)],[]),int);lp=np.array(sum([O[i][0] for i in order if getattr(pcs[i][0],'pk',0)],[]),int);al=np.r_[l0,lp].astype(int)
    u=np.unique(al);hasm=np.abs(MO[u]).sum((1,2))>1e-5;first=np.r_[u[hasm],u[~hasm]];nh=int(hasm.sum());mp=np.zeros(nv,int);mp[first]=np.arange(len(first));A=A[first];MO=MO[first][:nh];l0=mp[l0];lp=mp[lp] if len(lp) else lp
    pos=np.round((A[:,:3]-[0,1,0])/1.3*32767).astype('<i2');nr=np.round(np.clip(A[:,3:6],-1,1)*127).astype(np.int8);uv=np.round(np.clip(A[:,6:8],0,1)*65535).astype('<u2');sk_=A[:,8:12].astype(np.uint8);sw=np.round(A[:,12:16]*255).astype(int);sw[:,0]+=255-sw.sum(1);mo=np.round(np.clip(MO/.04,-1,1)*127).astype(np.int8)
    hd=json.dumps({'v':len(A),'m':nh,'nm':len(MORPH),'i':len(l0),'p':len(lp),'h':round(float(A[:,1].max()),4),'J':[Jn[k].round(4).tolist() for k in GN],'eye':round(float(np.mean([e[1] for e in eyes])),4)}).encode();hd+=b' '*((4-len(hd)%4)%4);pad=lambda x:x+b'\0'*((4-len(x)%4)%4)
    open(f'{out}/{id}.bin','wb').write(struct.pack('<I',len(hd))+hd+np.c_[pos,A[:,16].astype('<i2')].astype('<i2').tobytes()+np.c_[nr,np.zeros(len(nr),np.int8)].tobytes()+uv.tobytes()+sk_.tobytes()+sw.astype(np.uint8).tobytes()+pad(mo.tobytes())+pad(np.r_[l0,lp].astype('<u2').tobytes()))
    print(id,'verts',len(A),'morph',nh,'tris',len(l0)//3,len(lp)//3,'KB',[os.path.getsize(f'{out}/{id}{e}')//1024 for e in('.bin','.webp')],flush=True)
