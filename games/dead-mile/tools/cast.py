from people import *
from PIL import Image,ImageDraw,ImageFont
FNT=next(f for f in['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'] if os.path.exists(f))
YC='young_caucasian_male';plain=lambda *a:a
# colour zones on each MakeHuman outfit, by position on its texture sheet (x right, y down): 1 top 2 bottom 3 shoe
def reg(n):
    return {'male_casualsuit04':lambda x,y:np.where((y>.42)&(x<.8),2,1),'male_casualsuit02':lambda x,y:np.where((y>.41)&(x<.77),2,1),'male_casualsuit06':lambda x,y:np.where(y>.42,2,1),
     'female_casualsuit01':lambda x,y:np.where((y>.43)&(x<.75),2,1),'female_sportsuit01':lambda x,y:np.where((y>.43)&(x<.72),2,1),'female_casualsuit02':lambda x,y:np.where((y>.40)&(x<.745)&~((x>.7)&(y<.5)),2,1),
     'male_casualsuit03':lambda x,y:np.where((y<.59)&(x>.055)&(x<.82)&~((x>.42)&(x<.455)&(y>.3)),2,1),'male_casualsuit05':lambda x,y:np.where((y>.55)&(x<.6),2,1),'male_casualsuit01':lambda x,y:np.where((x<.32)&(y<.33),3,np.where((x>.36)&(x<.72),2,1)),
     'male_elegantsuit01':lambda x,y:np.where((x>.7)&(y>.46)&(y<.73),3,np.where((y>.46)&(x<.7),2,1)),'female_elegantsuit01':lambda x,y:np.where((y<.55)&(x<.79),2,1),'male_worksuit01':lambda x,y:np.where((x<.3)&(y<.18),3,np.where((x>.3)&(x<.7)&(y<.34),1,2))}[n]
PLAIN={'male_casualsuit04','male_casualsuit02','male_casualsuit06','female_casualsuit01','female_sportsuit01','female_casualsuit02'}
Z=lambda **k:dict({'zed':1,'curl':((10,14,12),(22,48,34)),'fan':-3,'tex':1536,'n':1024,'near':9000,'far':1900,'ex':{'mouth-open':1.,'nose-left-elevation':.5,'nose-right-elevation':.5,'eyebrows-left-down':.6,'eyebrows-right-down':.5,'mouth-retraction':.5}},**k)
GAUNT={'head/head-fat-decr':.75,'cheek/*-cheek-volume-decr':.8,'cheek/*-cheek-bones-incr':.5}
CAST={
 'mara':dict(m=0,mus=.68,wei=.40,race=(.15,.15,.7),seed=8,h=1.70,hs='oval',t={'head/head-fat-incr':.25,'mouth/mouth-angles-up':.3,'eyes/*-eye-scale-incr':.35,'chin/chin-width-decr':.4},skin='young_caucasian_female',tone='#a9785a',eyes='brown',brow='eyebrow004',hair='ponytail01',hairc='#3a2416',outfit='female_casualsuit01',top='#31475c',bot='#24272e',shoe='shoes02',shoec='#d9d4c8',sleeve='#1d2229',gear='pack',packc='#e2591d',trim='#14171b'),
 'dex':dict(m=1,mus=.92,wei=.55,race=(.95,0,.05),seed=11,h=1.80,skin='young_african_male',tone='#74492f',eyes='darkbrown',brow='eyebrow001',hair='short01',hairc='#120c0a',outfit='male_casualsuit02',puff=.014,top='#a98348',bot='#9c7a42',coat=1,shoe='shoes04',shoec='#17181a',gear='scba',packc='#c4201a',trim='#dfe04a'),
 'ines':dict(m=0,mus=.66,wei=.44,race=(.05,.15,.8),seed=23,h=1.68,hs='round',skin='young_caucasian_female2',tone='#b68768',eyes='brownlight',brow='eyebrow006',hair='ponytail01',hairc='#1b1310',outfit='female_casualsuit01',top='#e4e8e5',bot='#1f3352',vest=1,shoe='shoes04',shoec='#22262c',gear='medic',packc='#c81f26',trim='#c9e832'),
 'walt':dict(m=1,mus=.9,wei=.62,race=(0,0,1),old=.35,seed=31,h=1.80,skin='middleage_caucasian_male',tone='#b5846a',eyes='grey',brow='eyebrow003',hair=None,outfit='male_casualsuit04',top='#e0621a',bot='#dc5f19',number='D-4417',shoe='shoes02',shoec='#dcd8ce',gear=None,trim='#ffffff'),
 'z0':Z(m=1,mus=.3,wei=.25,race=(0,0,1),seed=41,h=1.77,skin='young_caucasian_male',hair='short02',hairc='#2a2018',outfit='male_casualsuit04',bot='jeans',shoe='shoes02',tint=(1,.45),t=GAUNT),
 'z1':Z(m=0,mus=.3,wei=.3,race=(0,.8,.2),seed=42,h=1.66,skin='young_asian_female',hair='long01',hairc='#17110e',outfit='female_casualsuit02',bot='jeans',shoe='shoes02',tint=(1,.4),t=GAUNT),
 'z2':Z(m=1,mus=.95,wei=.97,race=(0,0,1),old=.3,seed=43,h=1.80,skin='middleage_caucasian_male',hair=None,outfit='male_worksuit01',vest=1,shoe=None,tint=(.6,.3),trim='#c9d23a',t={'neck/neck-scale-horiz-incr':.6}),
 'z3':Z(m=1,mus=.35,wei=.45,race=(0,0,1),old=.85,seed=44,h=1.76,skin='old_caucasian_male',hair='short04',hairc='#6d675e',outfit='male_elegantsuit01',shoe=None,tint=(.25,.25),t=GAUNT),
 'z4':Z(m=0,mus=.35,wei=.4,race=(.1,0,.9),old=.3,seed=45,h=1.67,skin='middleage_caucasian_female',hair='bob01',hairc='#4a2c1c',outfit='female_elegantsuit01',shoe='shoes03',tint=(.3,.4),t=GAUNT),
 'z5':Z(m=1,mus=.45,wei=.3,race=(1,0,0),seed=46,h=1.81,skin='young_african_male',hair='afro01',hairc='#15100d',outfit='male_casualsuit05',bot='jeans',shoe='shoes02',tint=(.5,.4),t=GAUNT),
 'z6':Z(m=1,mus=.35,wei=.6,race=(0,.9,.1),old=.6,seed=47,h=1.71,skin='old_asian_male',hair='short04',hairc='#3a3835',outfit='male_casualsuit03',bot='jeans',shoe='shoes04',tint=(.35,.4),t=GAUNT),
 'z7':Z(m=0,mus=.4,wei=.28,race=(.9,0,.1),seed=48,h=1.70,skin='young_african_female',hair='braid01',hairc='#191210',outfit='female_casualsuit01',bot='jeans',shoe='shoes02',tint=(1,.45),t=GAUNT)}
# ---------------- dressing ----------------
def build(id):
    c=CAST[id];v,s=shape(c);w0=WS;rig=repose(v,c);parts=[];gone=np.zeros(NB+99999,bool);pv=rig.skin(v,w0)
    G0=np.asarray(w0@GM)
    sheets=[]
    if c['outfit']:
        P,p=proxy('outfit_'+c['outfit'],v,rig,w0,far=.22,near=.62);r=reg(c['outfit']);gone[P.deleteVerts]=1
        cu=p.uv[p.F[...,1]].mean(1);p.fz=np.broadcast_to(r(cu[:,0],1-cu[:,1]),len(p.F)).copy();p.kind='cloth'
        if c.get('puff'):
            n=normals(p.v,p.F);k=c['puff']*(.55+.45*(p.fz.mean()>0));p.v=p.v+n*k
        parts.append(p)
    if c['shoe']:
        P,p=proxy('shoes_'+c['shoe'],v,rig,w0,far=.1,near=.32,dens=.75);gone[P.deleteVerts]=1;p.fz=np.full(len(p.F),3);p.kind='shoe';parts.append(p)
    bf=[];
    for f,u in zip(BODY,BUV):
        if not gone[f].all(): bf.append((f,u))
    # keep one more ring of skin under the clothes' openings, hide the rest
    sk_=rgb('skin_'+c['skin']+'.jpg');F=tris(bf);b=Part('skin',pv,F,VT,G0,sk_,None,far=.3,near=.9,dens=1.0);b.fz=np.zeros(len(F),int);b.kind='skin'
    bw=G0[:NB]
    if c.get('sleeve'):
        arm=[];fa=G0[:,[GI['faL'],GI['faR'],GI['uaL'],GI['uaR']]].sum(1);W0=[rig.h('wrist.L'),rig.h('wrist.R')]
        dw=np.min([np.linalg.norm(pv-q,axis=1) for q in W0],0);m=(fa>.5)&(dw>.022);fm=m[F[...,0]].all(1);n=normals(pv,F)
        sl=Part('sleeve',pv+n*(.0045+.0015*np.sin(dw*160))[:,None],F[fm],VT,G0,None,None,far=.3,near=.8,dens=.5);sl.fz=np.full(fm.sum(),1);sl.kind='sleeve';parts.append(clean(sl));b.F=F[~m[F[...,0]].all(1)|((dw[F[...,0]]<.03).any(1))];b.fz=np.zeros(len(b.F),int)
    jaw=None
    parts.append(clean(b))
    P,e=proxy('eyes_low-poly',v,rig,w0,img='eyes_'+c.get('eyes','ice')+'.png',far=.3,near=1,dens=.30 if c.get('zed') else .5);e.fz=np.full(len(e.F),8);e.kind='eye';parts.append(e)
    eyec=[e.v[e.v[:,0]>0].mean(0),e.v[e.v[:,0]<0].mean(0)]
    if c.get('zed'):
        P,t=proxy('teeth_teeth_base',v,rig,w0,far=.03,near=.12,dens=.18);t.fz=np.full(len(t.F),7);t.kind='teeth';parts.append(t)
    P,br=proxy('eyebrows_'+c.get('brow','eyebrow001'),v,rig,w0,far=.0,near=1,dens=.5);br.fz=np.full(len(br.F),4);br.kind='brow';parts.append(br)
    if not c.get('zed'):
        P,la=proxy('eyelashes_eyelashes01',v,rig,w0,far=0,near=1,dens=.4);la.fz=np.full(len(la.F),4);la.kind='lash';parts.append(la)
    if c['hair']:
        P,h=proxy('hair_'+c['hair'],v,rig,w0,far=.25,near=.6 if c.get('zed') else 1,dens=.55);h.fz=np.full(len(h.F),4);h.kind='hair';parts.append(h)
    # to game space: facing -z, soles on the ground
    lo=min(p.v[:,1].min() for p in parts);fl=lambda p:np.asarray(p)*[-1,1,-1]-np.array([0,lo,0])
    for p in parts: p.v=fl(p.v)
    J_={k:fl(rig.h(b)) for k,b in dict(spine='spine04',chest='spine02',neck='neck01',head='head',uaL='upperarm01.L',faL='lowerarm01.L',haL='wrist.L',thL='upperleg01.L',shL='lowerleg01.L',ftL='foot.L').items()}
    J_['hips']=np.array([0,J_['thL'][1]+.03,J_['thL'][2]])
    for k in('hips','spine','chest','neck','head'): J_[k][0]=0
    for k in list(J_):
        if k.endswith('L'): a=J_[k].copy();a[0]=-abs(a[0]);J_[k]=a;J_[k[:-1]+'R']=a*[-1,1,1]
    eyec=[fl(q) for q in eyec]
    for p in parts:
        y=p.v[p.F[...,0]][...,1].mean(1)
        if p.kind=='cloth':
            if c['outfit']!='male_worksuit01': p.fz=np.where((p.fz==2)&(y>1.15),1,p.fz)
            p.fz=np.where((p.fz==3)&(y>.2),np.where(y>.95,1,2),p.fz)
        if p.kind=='shoe' and c['outfit'] not in('female_casualsuit02','female_elegantsuit01'):
            k=(p.v[p.F[...,0]][...,1]<.115).all(1);p.F=p.F[k];p.fz=p.fz[k];clean(p)
    gear(c,parts,J_,eyec)
    for p in parts:
        if not hasattr(p,'fz'): p.fz=np.full(len(p.F),p.zone)
    return c,parts,J_,eyec
def gear(c,parts,Jn,eyes):
    g=c.get('gear');body=[p for p in parts if p.kind=='cloth'][0];aw=body.w[:,[GI[k] for k in('uaL','uaR','faL','faR','haL','haR')]].sum(1);tm=trimesh.Trimesh(body.v,body.F[...,0][(aw[body.F[...,0]]<.35).all(1)],process=False);ry=RayMeshIntersector(tm)
    def hit(o,d,off=.004):
        for j in range(4):
            l,_,_=ry.intersects_location(np.array([o],float)+[[.0007*j+.0003,.0005*j+.0002,.0004*j]],np.array([d],float),multiple_hits=False)
            if len(l): return l[0]-np.array(d)*off
        return None
    out=[]
    ch=Jn['chest'];sh=Jn['uaR'];wy=Jn['hips'][1]
    if g:
        back=max(hit([x,y,.6],[0,0,-1])[2] for x in(-.05,0,.05) for y in(ch[1]-.12,ch[1],ch[1]+.1))
        top=sh[1]+.015;K=dict(near=1,far=.2,dens=.8)
        def strapset(px,pyt,pyb,pz,wd=.046,col=9):
            for sg in(1,-1):
                pts=[];nr=[];x0=px*sg
                # over the shoulder: march rays around the torso in the plane x=x0
                cz=Jn['neck'][2]+.0;cy=sh[1]-.10
                for a in np.linspace(.62,-2.35,26): # angle from up/back to front and down
                    d=np.array([0,np.sin(a+np.pi/2),np.cos(a+np.pi/2)*-1]) # a=0 straight up
                    d=np.array([0,np.cos(a),np.sin(a)]);xx=x0*(1+.28*ss(-1.2,-2.3,np.array(a)));h=hit([xx,cy,cz]+d*.6,-d,-.0)
                    if h is None: continue
                    pts.append(h+d*.004);nr.append(d)
                pts=np.array(pts);pts=np.vstack([[x0*.8,pyt,pz],pts]);nr=np.vstack([[0,.6,.8],nr])
                for _ in range(3): pts[1:-1]=pts[1:-1]*.5+(pts[:-2]+pts[2:])*.25
                r=ribbon('strap',pts,nr,wd*np.ones(len(pts)),.009,zone=9,**K);r.kind='strap';out.append(r)
                # lower webbing from the chest strap back under the arm to the pack
                p0=pts[-1];q=[];qn=[]
                for a in np.linspace(0,1,16):
                    th=-np.pi/2+a*np.pi*.92;d=np.array([sg*np.cos(th),0,np.sin(th)]);yy=p0[1]*(1-a)+pyb*a
                    if a==0: q.append(p0);qn.append([0,0,-1]);continue
                    h=hit(np.array([0,yy,ch[2]])+d*.6,-d);
                    if h is None: continue
                    if abs(h[0])>abs(p0[0])*.9 or a>.5: q.append(h+d*.006);qn.append(d)
                q=np.array(q);
                for _ in range(3): q[1:-1]=q[1:-1]*.5+(q[:-2]+q[2:])*.25
                r=ribbon('web',q,qn,.024*np.ones(len(q)),.004,zone=9,**K);r.kind='strap';out.append(r)
        if g in('pack','medic'):
            W_,Hh,D=(.15,.225,.085) if g=='pack' else (.165,.19,.10);cy=top-.02-Hh+.02;cz=back+D-.004
            def sag(p): y=p[...,1:2];k=1+.10*ss(.2,-1,y)-.10*ss(.3,1,y);q=p*np.concatenate([k,np.ones_like(k),k],-1);q[...,2:3]+=(-.10*y)*(q[...,2:3]>0);return q
            wr=lambda p,a=.022:p*(1+a*(fbm(p*1.3,2.4,3,seed=7).reshape(p.shape[:-1])-.5)[...,None])
            m=shell('pack',[0,cy,cz],[W_,Hh,D],(.42,.5),40,60,f=lambda p:wr(sag(p)),zone=5,**K);m.kind='pack';out.append(orient(m))
            m=shell('pocket',[0,cy-Hh*.42,cz+D*.86],[W_*.74,Hh*.46,D*.52],(.4,.5),22,40,f=lambda p:wr(p,.03),zone=5,**{**K,'dens':.7});m.kind='pack';out.append(orient(m))
            if g=='pack':
                m=shell('lid',[0,cy+Hh*.70,cz+D*.10],[W_*.98,Hh*.36,D*1.10],(.55,.55),24,44,f=lambda p:wr(p,.03),zone=5,**{**K,'dens':.7});m.kind='lid';out.append(orient(m))
                for sg in(1,-1):
                    m=shell('side',[sg*(W_*1.02),cy-Hh*.45,cz-.005],[.032,Hh*.42,D*.62],(.45,.55),16,26,zone=9,**{**K,'dens':.5});m.kind='mesh';out.append(orient(m))
                m=lathe('bottle',[(0,-.105),(.030,-.103),(.034,-.09),(.034,.05),(.030,.07),(.016,.085),(.016,.09),(.019,.092),(.019,.112),(0,.114)],[W_*1.06,cy-Hh*.22,cz],cols=20,bone='chest',zone=9,**{**K,'dens':.5});m.kind='bottle';out.append(orient(m))
            else:
                m=shell('lid',[0,cy+Hh*.62,cz+D*.9],[W_*.66,Hh*.26,D*.30],(.4,.5),18,34,zone=5,**{**K,'dens':.7});m.kind='pack';out.append(orient(m))
            # compression straps, haul loop, zip line
            for y in(cy+Hh*.16,cy-Hh*.86):
                a=np.linspace(0,2*np.pi,40);cs=lambda q,e:np.sign(q)*np.abs(q)**e;k=1.0
                pp=np.stack([W_*1.03*cs(np.cos(a),.5),np.full(40,y),cz+D*(1.05 if y>cy else 1.02)*cs(np.sin(a),.5)],1);nn=np.stack([np.cos(a)/W_,0*a,np.sin(a)/D],1);r=ribbon('band',pp,nn/np.linalg.norm(nn,axis=1,keepdims=True),.018*np.ones(40),.004,zone=9,**K);r.kind='strap';out.append(r)
            a=np.linspace(0,np.pi,12);r=ribbon('loop',np.stack([.035*np.cos(a),cy+Hh+.004+.035*np.sin(a),np.full(12,cz-D*.5)],1),np.stack([np.cos(a),np.sin(a),0*a],1),.02*np.ones(12),.005,zone=9,**K);r.kind='strap';out.append(r)
            strapset(.078,cy+Hh*.92,cy-Hh*.8,cz-D*.8)
        if g=='scba':
            Rr=.078;cy=ch[1]-.0;cz=back+Rr+.028;L=.235
            pr=[(0,-L-Rr*.9)]+[(Rr*np.cos(t),-L-Rr*.9*np.sin(t)) for t in np.linspace(1.45,0,9)]+[(Rr,y) for y in np.linspace(-L*.98,L*.9,14)]+[(Rr*np.cos(t),L+Rr*.9*np.sin(t)-.02) for t in np.linspace(0.05,1.25,8)]+[(.022,L+.075),(.022,L+.10),(0,L+.10)]
            fl=[(r,-y) for r,y in pr][::-1]
            m=lathe('tank',fl,[0,cy,cz],cols=36,bone='chest',zone=5,**K);m.kind='tank';out.append(orient(m))
            m=shell('plate',[0,cy,back+.014],[.105,.25,.020],(.3,.4),20,36,zone=9,**{**K,'dens':.6});m.kind='plate';out.append(orient(m))
            for y in(cy+.13,cy-.13):
                a=np.linspace(-.25,np.pi+.25,30);pp=np.stack([(Rr+.003)*np.cos(a),np.full(30,y),cz+(Rr+.003)*np.sin(a)],1);r=ribbon('band',pp,np.stack([np.cos(a),0*a,np.sin(a)],1),.032*np.ones(30),.005,zone=9,**K);r.kind='strap';out.append(r)
            m=lathe('valve',[(0,-.03),(.02,-.03),(.024,-.02),(.024,.02),(.02,.03),(0,.03)],[.045,cy-L-.09,cz],cols=16,bone='chest',R=rot(np.array([0,0,1.]),1.57),zone=9,**{**K,'dens':.4});m.kind='metal';out.append(orient(m))
            strapset(.085,cy+.22,cy-.2,back+.02,wd=.055)
            # waist belt
        q=[];qn=[]
        for a in np.linspace(0,2*np.pi,48):
            d=np.array([np.cos(a),0,np.sin(a)]);h=hit(np.array([0,wy+.085,ch[2]])+d*.6,-d)
            if h is not None: q.append(h+d*.006);qn.append(d)
        q=np.array(q)
        r=ribbon('belt',q,qn,.036*np.ones(len(q)),.005,bone='spine',zone=9,**K);r.kind='strap';r.w[:]=0;r.w[:,GI['hips']]=.55;r.w[:,GI['spine']]=.45;out.append(r)
    hd=[p for p in parts if p.kind=='skin'][0];hv=hd.v[(hd.w[:,GI['head']]>.8)];ey=np.mean([e[1] for e in eyes]);cap_=hv[hv[:,1]>ey+.05];cx=np.array([0,0,(cap_[:,2].min()+cap_[:,2].max())/2]);rx=np.abs(cap_[:,0]).max();rz=(cap_[:,2].max()-cap_[:,2].min())/2;tp=hv[:,1].max()
    K=dict(near=1,far=.25,dens=.8)
    if g=='scba': # traditional fire helmet, long at the back
        a=rx+.022;b=rz+.024;y0=ey+.055;H_=tp-y0+.030
        dome=[(math.sin(t),y0+H_*math.cos(t)) for t in np.linspace(0,np.pi/2,16)]+[(1.03,y0-.006),(1.10,y0-.012),(1.36,y0-.020),(1.37,y0-.025),(1.10,y0-.018),(.98,y0-.012)]
        def rib(p,th):
            r=np.hypot(p[...,0],p[...,2]);k=1+.022*np.maximum(0,np.cos(th*8))**8*(p[...,1]>y0+.004)*ss(.1,.6,r);q=p.copy();q[...,0]*=k;q[...,2]*=k
            bk=ss(1.05,1.3,r)*np.maximum(0,np.sin(th));q[...,2]*=1+.32*bk;q[...,1]-=.045*bk+.012*ss(1.05,1.3,r);return q*np.array([a,1,b])
        m=lathe('helmet',dome,cx,cols=64,f=rib,zone=5,**K);m.kind='helmet';out.append(orient(m))
        m=shell('shield',cx+[0,y0+H_*.52,-b*1.02],[.036,.052,.006],(.35,.55),14,24,bone='head',R=rot(np.array([1.,0,0]),.34),zone=9,**{**K,'dens':1.2});m.kind='badge';out.append(orient(m))
    if g=='medic': # ball cap
        a=rx+.016;b=rz+.018;y0=ey+.052;H_=tp-y0+.016
        dome=[(math.sin(t),y0+H_*math.cos(t)) for t in np.linspace(0,np.pi/2,16)]+[(1.0,y0-.012),(.96,y0-.012)]
        m=lathe('cap',dome,cx,sx=a,sz=b,cols=56,zone=5,**K);m.kind='cap';out.append(orient(m))
        u=np.linspace(-1,1,25);t=np.linspace(0,1,10);U,Tt=np.meshgrid(u,t);ang=-np.pi/2+U*1.05;X=np.cos(ang)*a*1.0;Zz=np.sin(ang)*b;pt=np.stack([X*(1-.05*Tt),y0-.006-.020*U**2*(.4+Tt)-.012*Tt,Zz-Tt*.075*np.sqrt(np.maximum(0,1-(U*.93)**2))],-1)
        th2=np.concatenate([pt,(pt-[0,.004,0])[::-1]],0);vv,ff,uu=grid(th2+cx*[1,0,1],20,24,False);m=Part('bill',vv,ff,uu,one(len(vv),'head'),zone=5,**K);m.kind='cap';out.append(orient(m))
    if g in('scba','medic'): # tuck the hair under the hat
        for p in parts:
            if p.kind=='hair':
                q=(p.v-cx)/[a,1,b];lim=y0-.004;ins=p.v[:,1]>lim;hide=ins
                p.F=p.F[~hide[p.F[...,0]].any(1)]
                p.fz=p.fz[:len(p.F)]
                clean(p)
    parts+=out
