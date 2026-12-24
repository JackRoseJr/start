from human import *
from skimage import measure
from PIL import ImageFilter
rng=np.random.default_rng(11)
def sm(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def ellip(p,c,r): q=(p-c)/r;l=np.linalg.norm(q,axis=-1);return (l-1)*min(r)
def caps(p,a,b,r0,r1):
    a=np.array(a,float);b=np.array(b,float);d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1);return np.linalg.norm(p-(a+t[...,None]*d),axis=-1)-(r0+(r1-r0)*t)
def vn(p,f,s=0):
    q=p*f+s*3.7;i=np.floor(q);u=q-i;u=u*u*(3-2*u);o=0
    for dx in(0,1):
        for dy in(0,1):
            for dz in(0,1):
                h=np.sin((i[...,0]+dx)*127.1+(i[...,1]+dy)*311.7+(i[...,2]+dz)*74.7)*43758.5453;h=h-np.floor(h);o=o+h*(u[...,0] if dx else 1-u[...,0])*(u[...,1] if dy else 1-u[...,1])*(u[...,2] if dz else 1-u[...,2])
    return o
def mesh(fn,lo,hi,res):
    ax=[np.arange(l,h+res,res) for l,h in zip(lo,hi)];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1);D=fn(G);v,f,n,_=measure.marching_cubes(D,0,spacing=(res,)*3);v=v+np.array(lo);e=res*.5
    N=np.stack([fn(v+np.eye(3)[i]*e)-fn(v-np.eye(3)[i]*e) for i in range(3)],-1);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    a=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);flip=(a*N[f[:,0]]).sum(1).mean()<0
    if flip: f=f[:,::-1]
    return v,N,f
def hairs(v,N,f,n,ln,w,lay,back=np.array([0,0,-1.]),mask=None):
    A=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)
    if mask is not None: A=A*mask(v[f].mean(1))
    t=rng.choice(len(f),n,p=A/A.sum());r=rng.random((n,2));s=np.sqrt(r[:,0]);b=np.c_[1-s,s*(1-r[:,1]),s*r[:,1]];P=(v[f[t]]*b[:,:,None]).sum(1);M=(N[f[t]]*b[:,:,None]).sum(1);d=M+back*lay+rng.normal(0,.22,(n,3));d/=np.linalg.norm(d,axis=1,keepdims=True);L=ln*(.5+rng.random(n))[:,None];sd=np.cross(d,rng.normal(size=(n,3)));sd/=np.linalg.norm(sd,axis=1,keepdims=True)
    V=np.stack([P-sd*w,P+sd*w,P+d*L],1).reshape(-1,3);NN=np.repeat(M,3,0);I=np.arange(3*n).reshape(-1,3);return V,NN,I
def join(*ms):
    V=[];N=[];F=[];C=[];o=0
    for v,n,f,c in ms: V.append(v);N.append(n);F.append(f+o);C.append(np.broadcast_to(c,(len(v),3)));o+=len(v)
    return np.vstack(V),np.vstack(N),np.vstack(F),np.vstack(C)
def buv(P,N,t):
    a=np.argmax(np.abs(N),1);return np.where((a==0)[:,None],P[:,[2,1]],np.where((a==1)[:,None],P[:,[0,2]],P[:,[0,1]]))/t
class Out(GLB):
    def m(s,name,v,n,f,c,mat,pos=(0,0,0),parent=None,uvt=.35,uv=None):
        uv=buv(v,n,uvt) if uv is None else uv;C=np.c_[np.clip(np.broadcast_to(c,(len(v),3)),0,1),np.ones(len(v))];at=dict(POSITION=s.acc(v.astype(np.float32),34962),NORMAL=s.acc(n.astype(np.float32),34962),TEXCOORD_0=s.acc(uv.astype(np.float32),34962),COLOR_0=s.acc((C*255).astype(np.uint8),34962,True))
        s.j['meshes'].append(dict(name=name,primitives=[dict(attributes=at,indices=s.acc(f.reshape(-1).astype(np.uint32 if len(v)>65000 else np.uint16),34963),material=mat)]));s.j['nodes'].append(dict(name=name,mesh=len(s.j['meshes'])-1,translation=[float(x) for x in pos]));i=len(s.j['nodes'])-1
        if parent is None: s.j['scenes'][0]['nodes'].append(i)
        else: s.j['nodes'][parent].setdefault('children',[]).append(i)
        return i
    def save(s,p): s.write(p);print(p,round(os.path.getsize(p)/1e6,2),'MB',sum(s.j['accessors'][m['primitives'][0]['indices']]['count']//3 for m in s.j['meshes']),'tris')
# ---------------- cave spider
g=Out();g.j['materials']+= [dict(name='chitin',pbrMetallicRoughness=dict(roughnessFactor=.55,metallicFactor=0)),dict(name='hair',doubleSided=True,pbrMetallicRoughness=dict(roughnessFactor=.8,metallicFactor=0)),dict(name='eye',emissiveFactor=[1,1,1],pbrMetallicRoughness=dict(baseColorFactor=[.02,.02,.02,1],roughnessFactor=.05,metallicFactor=0))]
def bodyf(p):
    q=p.copy();q[...,0]=np.abs(q[...,0]);d=ellip(p,[0,.02,.18],np.array([.2,.125,.235]));d=sm(d,ellip(p,[0,.07,.27],np.array([.12,.075,.12])),.05);d=sm(d,ellip(p,[0,-.05,.13],np.array([.13,.06,.17])),.05)
    for k in range(4): d=sm(d,caps(q,[.1,-.03,.33-.12*k],[.22,0,.35-.135*k],.05,.045),.03)
    d=sm(d,caps(q,[.045,.0,.36],[.055,-.055,.45],.055,.045),.03);d=d+.009*np.abs(np.sin(np.arctan2(p[...,0],p[...,2]-.12)*4))*np.clip((p[...,1]-.05)*12,0,1);return d+(vn(p,30,1)-.5)*.008
def abdf(p):
    d=ellip(p,[0,.1,-.33],np.array([.235,.215,.31]));d=sm(d,ellip(p,[0,.03,-.05],np.array([.045,.04,.09])),.06);d=sm(d,caps(p,[0,.04,-.6],[0,.02,-.69],.04,.018),.05);return d+(vn(p,9,2)-.5)*.02+(vn(p,34,3)-.5)*.009
b=mesh(bodyf,(-.34,-.2,-.12),(.34,.2,.56),.02);a=mesh(abdf,(-.3,-.2,-.76),(.3,.38,.06),.027)
cb=np.array([.10,.065,.045])*(.6+.9*vn(b[0],14,5))[:,None];ca=np.array([.085,.055,.042])*(.55+.9*vn(a[0],11,6))[:,None];pat=np.clip(1-np.abs(a[0][:,0])/(.05+.035*np.sin(a[0][:,2]*38)),0,1)*(a[0][:,1]>.12);ca=ca+np.array([.26,.15,.07])*pat[:,None]
hc=lambda n:np.repeat((np.array([.12,.075,.045])*(.5+1.4*rng.random((n,1)))),3,0)
h1=hairs(*b,900,.05,.0018,.6);h2=hairs(*a,2300,.075,.002,.9,mask=lambda q:np.clip((q[:,1]+.02)*6,.15,1))
root=g.m('body',*join((*b,cb)),0);g.m('bodyhair',*h1,hc(900),1,parent=root)
ai=g.m('abdomen',a[0]-np.array([0,.04,-.05]),a[1],a[2],ca,0,(0,.04,-.05),root);g.m('abhair',h2[0]-np.array([0,.04,-.05]),h2[1],h2[2],hc(2300),1,parent=ai)
ev=[];
for x,y_,z,r in[(.028,.105,.375,.02),(.07,.095,.36,.015),(.045,.125,.335,.013),(.09,.115,.31,.011)]:
    for s in(1,-1): m_=mesh(lambda p:np.linalg.norm(p,axis=-1)-r,(-r*1.4,)*3,(r*1.4,)*3,r/2.6);ev.append((m_[0]+np.array([s*x,y_,z]),m_[1],m_[2],np.array([.02,.02,.02])))
g.m('eyes',*join(*ev),2,parent=root)
def seg(L,r0,r1,bulge,seed,nh,hl):
    f=lambda p:sm(caps(p,[0,0,0],[L,0,0],r0,r1),ellip(p,[L*.3,.004,0],np.array([L*.33,r0*1.25*bulge,r0*1.2*bulge])),.03)+(vn(p,40,seed)-.5)*.005
    m_=mesh(f,(-r0*1.8,-r0*2.2,-r0*2.2),(L+r1*2,r0*2.2,r0*2.2),max(.0135,r1*.7));c=np.array([.10,.062,.042])*(.5+.9*vn(m_[0],16,seed))[:,None];c=c+np.array([.2,.11,.05])*(np.exp(-((m_[0][:,0]-L*.93)/.03)**2)+.8*np.exp(-((m_[0][:,0]-.03)/.025)**2))[:,None];h=hairs(*m_,nh,hl,.0022,.5,np.array([1.,0,0]));return join((*m_,c)),(h[0],h[1],h[2],hc(nh))
F_=seg(.36,.05,.036,1.1,21,110,.055);T_=seg(.36,.037,.024,1.05,22,110,.055);M_=seg(.36,.024,.009,1.,23,60,.04)
for i in range(8):
    s=1 if i%2==0 else -1;k=i//2;pos=(s*.21,0,.35-.135*k-.0)
    n0=g.m(f'leg{i}a',*F_[0],0,pos,root);g.m(f'leg{i}ah',*F_[1],1,parent=n0);n1=g.m(f'leg{i}b',*T_[0],0,(.36,0,0),n0);g.m(f'leg{i}bh',*T_[1],1,parent=n1);n2=g.m(f'leg{i}c',*M_[0],0,(.36,0,0),n1);g.m(f'leg{i}ch',*M_[1],1,parent=n2)
fg=mesh(lambda p:sm(sm(caps(p,[0,0,0],[0,-.07,.05],.045,.04),caps(p,[0,-.08,.055],[0,-.15,.03],.022,.012),.02),caps(p,[0,-.15,.03],[0,-.2,-.01],.011,.002),.01),(-.08,-.23,-.08),(.08,.07,.13),.012)
for s,n_ in((1,'fangL'),(-1,'fangR')): g.m(n_,fg[0],fg[1],fg[2],np.where((fg[0][:,1]<-.1)[:,None],[.012,.008,.008],[.09,.045,.03]),0,(s*.052,-.03,.44),root)

def skinify(g,path):
    J=g.j;nodes=J['nodes'];pos={};par={}
    def walk(i,p,pa):
        t=np.array(nodes[i].get('translation',[0,0,0]),float);pos[i]=p+t;par[i]=pa
        for c in nodes[i].get('children',[]): walk(c,pos[i],i)
    for r in J['scenes'][0]['nodes']: walk(r,np.zeros(3),None)
    def rd(a):
        A=J['accessors'][a];v=J['bufferViews'][A['bufferView']];dt={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}[A['componentType']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[A['type']];return np.frombuffer(bytes(g.b[v['byteOffset']:v['byteOffset']+v['byteLength']]),dt).reshape(-1,n)
    keep=[i for i in pos if not nodes[i]['name'].endswith('h') and 'hair' not in nodes[i]['name'] and nodes[i]['name']!='eyes'];jx={i:k for k,i in enumerate(keep)};owner=lambda i:i if i in jx else owner(par[i])
    o=GLB();o.j['materials']=J['materials'];o.j['images']=[];o.j['textures']=[]
    for i in keep: o.j['nodes'].append(dict(name=nodes[i]['name'],translation=[float(x) for x in (pos[i]-(pos[owner(par[i])] if par[i] is not None else 0))]))
    for i in keep:
        if par[i] is not None: o.j['nodes'][jx[owner(par[i])]].setdefault('children',[]).append(jx[i])
    ib=np.zeros((len(keep),16),np.float32)
    for i in keep: m=np.eye(4);m[3,:3]=-pos[i];ib[jx[i]]=m.reshape(-1)
    o.j['skins']=[dict(joints=list(range(len(keep))),inverseBindMatrices=o.acc(ib))];o.j['scenes'][0]['nodes'].append(jx[J['scenes'][0]['nodes'][0]])
    for mi in range(len(J['materials'])):
        P=[];N=[];U=[];C=[];W=[];I=[];off=0
        for i in pos:
            p=J['meshes'][nodes[i]['mesh']]['primitives'][0]
            if p['material']!=mi: continue
            a=p['attributes'];v=rd(a['POSITION'])+pos[i];P.append(v);N.append(rd(a['NORMAL']));U.append(rd(a['TEXCOORD_0']));C.append(rd(a['COLOR_0']));w=np.zeros((len(v),4),np.uint8);w[:,0]=jx[owner(i)];W.append(w);I.append(rd(p['indices']).reshape(-1).astype(np.uint32)+off);off+=len(v)
        ww=np.zeros((off,4),np.uint8);ww[:,0]=255;at=dict(POSITION=o.acc(np.vstack(P).astype(np.float32),34962),NORMAL=o.acc(np.vstack(N).astype(np.float32),34962),TEXCOORD_0=o.acc(np.vstack(U).astype(np.float32),34962),COLOR_0=o.acc(np.vstack(C).astype(np.uint8),34962,True),JOINTS_0=o.acc(np.vstack(W),34962),WEIGHTS_0=o.acc(ww,34962,True))
        idx=np.concatenate(I);o.j['meshes'].append(dict(name=J['materials'][mi]['name'],primitives=[dict(attributes=at,indices=o.acc(idx.astype(np.uint16) if off<65535 else idx,34963),material=mi)]));o.j['nodes'].append(dict(name='m_'+J['materials'][mi]['name'],mesh=len(o.j['meshes'])-1,skin=0));o.j['scenes'][0]['nodes'].append(len(o.j['nodes'])-1);print(J['materials'][mi]['name'],len(idx)//3)
    o.write(path)
skinify(g,'./spider0.glb')
# ---------------- giant moth
def wingtex(kind):
    S=768;yy,xx=np.mgrid[0:S,0:S]/S;im=np.zeros((S,S,4));n1=vn(np.dstack([xx,yy,xx*0]),9,1);n2=vn(np.dstack([xx,yy,xx*0]),46,2);r=np.hypot(xx,(yy-.42)*1.15) if kind else np.hypot(xx,(yy-.3)*1.1)
    th=np.arctan2(yy-(.42 if kind==0 else .3),xx+.02)
    if kind==0: edge=.93-.20*np.abs(th+.25)**1.2-.30*np.clip(th-.12,0,2)**1.05+.012*np.sin(th*46)
    else: edge=.80-.16*np.abs(th-.35)**1.6+.02*np.sin(th*38)
    rr=np.hypot(xx,yy-(.42 if kind==0 else .3));t=rr/edge;al=(t<1).astype(float)
    base=np.array([.20,.125,.07]) if kind==0 else np.array([.30,.155,.055]);c=base*(.55+.7*n1+.35*(n2-.5))[...,None]
    for tt,wd,col in((.36,.035,[.05,.03,.02]),(.62,.05,[.42,.31,.2]),(.68,.02,[.04,.025,.02]),(.88,.05,[.07,.045,.03])): k=np.exp(-((t-tt-.02*np.sin(th*17+tt*9)-.03*(n1-.5))/wd)**2)[...,None]*.8;c=c*(1-k)+np.array(col)*k
    ey=((.60,.40) if kind==0 else (.45,.36));d=np.hypot((xx-ey[0]),(yy-ey[1]));
    for rad,col in((.105,[.03,.02,.015]),(.085,[.45,.33,.16]),(.062,[.02,.015,.015]),(.028,[.5,.52,.5])): k=np.clip((rad-d)*90,0,1)[...,None];c=c*(1-k)+np.array(col)*k
    ve=np.abs(((th*7.5+.12*np.sin(rr*9))%1)-.5)<.022+.01*(1-t);c=np.where((ve&(t<.97))[...,None],c*.45,c);im[...,:3]=np.clip(c,0,1)**(1/2.2);im[...,3]=np.asarray(Image.fromarray((al*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8)))/255;return Image.fromarray((im*255).astype(np.uint8))
g=Out();fw,hw=wingtex(0),wingtex(1);fw.convert('RGB').save('./wing.png')
g.j['materials']+=[dict(name='fur',pbrMetallicRoughness=dict(roughnessFactor=.95,metallicFactor=0)),dict(name='hair',doubleSided=True,pbrMetallicRoughness=dict(roughnessFactor=.9,metallicFactor=0)),dict(name='eye',emissiveFactor=[1,1,1],pbrMetallicRoughness=dict(baseColorFactor=[.02,.02,.02,1],roughnessFactor=.05,metallicFactor=0)),dict(name='wing',doubleSided=True,alphaMode='MASK',alphaCutoff=.5,pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tex(fw,86)),roughnessFactor=.85,metallicFactor=0)),dict(name='wing2',doubleSided=True,alphaMode='MASK',alphaCutoff=.5,pbrMetallicRoughness=dict(baseColorTexture=dict(index=g.tex(hw,86)),roughnessFactor=.85,metallicFactor=0))]
f=lambda p:sm(sm(ellip(p,[0,.02,.05],np.array([.085,.085,.12])),ellip(p,[0,-.01,-.2+0],np.array([.062,.06,.2])),.05),ellip(p,[0,.01,.19],np.array([.05,.048,.05])),.03)+.006*np.sin(p[...,2]*70)*(p[...,2]<-.06)+(vn(p,40,2)-.5)*.008
b=mesh(f,(-.14,-.13,-.44),(.14,.15,.28),.014);bn=.5+.5*np.sin(b[0][:,2]*70);c=np.where((b[0][:,2]<-.05)[:,None],np.array([.16,.10,.055])*(.5+.7*bn)[:,None],np.array([.15,.11,.075])*(.6+.8*vn(b[0],18,4))[:,None]);root=g.m('body',b[0],b[1],b[2],c,0)
h=hairs(*b,1800,.06,.0016,.7,mask=lambda q:np.where(q[:,2]>-.06,1.,.25));g.m('bodyhair',*h,np.repeat(np.array([.22,.16,.10])*(.4+1.2*rng.random((1800,1))),3,0),1,parent=root)
e=[]
for s in(1,-1): m_=mesh(lambda p:np.linalg.norm(p,axis=-1)-.026,(-.034,)*3,(.034,)*3,.007);e.append((m_[0]+np.array([s*.04,.02,.21]),m_[1],m_[2],np.array([.02]*3)))
g.m('eyes',*join(*e),2,parent=root)
def wing(w,hh,cy,curv,s):
    n=12;P=[];U=[];
    for i in range(n+1):
        for j in range(n+1): u=i/n;v=j/n;P.append([s*u*w,curv*np.sin(u*2.6)*.5-.05*u*u+.018*np.sin(v*9+u*4),(cy-v)*hh]);U.append([u,v])
    P=np.array(P);F=[]
    for i in range(n):
        for j in range(n): a=i*(n+1)+j;q=[a,a+1,a+n+2,a+n+1];F+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]] if s>0 else [[q[0],q[2],q[1]],[q[0],q[3],q[2]]]
    F=np.array(F);return P,-vnormals(P,F) if vnormals(P,F)[:,1].mean()<0 else vnormals(P,F),F,np.ones(3),np.array(U)
for s,t in((1,'L'),(-1,'R')):
    w=wing(.95,.85,.42,.10,s);g.m('wing'+t,*w[:4],3,(s*.05,.07,.07),root,uv=w[4]);w=wing(.62,.66,.3,.05,s);g.m('hind'+t,*w[:4],4,(s*.045,.05,-.08),root,uv=w[4])
    P=[];F=[]
    for k in range(14):
        z=k/13;c0=np.array([s*(.025+.12*z),.05+.09*np.sin(z*1.6),.21+.20*z]);ln=.05*np.sin(np.pi*min(1,z+.12))+.004;P+=[c0,c0+np.array([s*.035+0,-.0,ln*.2])*ln*18,c0+np.array([-s*.035,.0,ln*.2])*ln*18]
    P=np.array(P);
    for k in range(13): a=k*3;F+=[[a,a+1,a+3],[a,a+3,a+2]]
    F=np.array(F);g.m('ant'+t,P,np.tile([0,1.,0],(len(P),1)),F,np.array([.2,.14,.08]),1,parent=root)
g.save('../../assets/moth.glb')
# ---------------- moray eel: body runs along -z so it can be bent in the shader
prof=np.array([[.30,.035,.03,.00],[.24,.075,.065,.0],[.14,.10,.11,.01],[.02,.115,.15,.02],[-.15,.13,.18,.02],[-.4,.125,.17,.01],[-.8,.115,.155,.0],[-1.2,.09,.125,.0],[-1.55,.055,.085,.0],[-1.8,.025,.05,.0],[-1.95,.006,.02,.0]])
zz=np.linspace(.30,-1.95,96);pw=lambda k:np.interp(-zz,-prof[:,0],prof[:,k]);m=28;P=[];U=[]
for i,z in enumerate(zz):
    w,hh,o=pw(1)[i],pw(2)[i],pw(3)[i]
    for j in range(m+1):
        a=j/m*2*np.pi;x,y_=np.sin(a),np.cos(a);jaw=np.clip((z-.02)/.2,0,1);yy=y_*hh+o+(.02*jaw if y_>0 else .035*jaw);P.append([x*w*(1+.10*np.cos(2*a)),yy,z]);U.append([j/m*2,-z/.55])
P=np.array(P);F=[]
for i in range(len(zz)-1):
    for j in range(m): a=i*(m+1)+j;F+=[[a,a+m+2,a+1],[a,a+m+1,a+m+2]]
F=np.array(F);N=vnormals(P,F);N*=np.sign((N*(P-np.array([0,0,1])*P[:,2:3])).sum(1).mean());P=P+N*((vn(P,14,3)-.5)*.012)[:,None]
sp=vn(P*np.array([1,1,1]),11,8);sp2=vn(P,26,9);k=np.clip((sp-.5)*9,0,1)[:,None];C=np.array([.21,.155,.05])*(1-k)+np.array([.035,.026,.018])*k;C=C*(.6+.8*sp2)[:,None]+np.clip(-P[:,1:2]*3,0,.25)*np.array([.5,.45,.3]);C*=np.where(P[:,2:3]>.24,.5,1)
g=Out();g.j['materials']+=[dict(name='skin',pbrMetallicRoughness=dict(roughnessFactor=.22,metallicFactor=0)),dict(name='eye',emissiveFactor=[1,1,1],pbrMetallicRoughness=dict(baseColorFactor=[.02,.02,.02,1],roughnessFactor=.05,metallicFactor=0)),dict(name='tooth',pbrMetallicRoughness=dict(baseColorFactor=[.75,.7,.55,1],roughnessFactor=.3,metallicFactor=0))]
root=g.m('body',P,N,F,C,0,uv=np.array(U))
fz=np.linspace(-.12,-1.9,90);fp=[];
for i,z in enumerate(fz): t_=np.interp(-z,-prof[:,0],prof[:,2])+np.interp(-z,-prof[:,0],prof[:,3]);q=i/89;fp+=[[0,t_-.02,z],[.012*np.sin(i*1.3),t_+.085*np.sin(np.pi*min(1,q*1.15+.05))**.6+.01*np.sin(i*2.1),z-.03]]
fp=np.array(fp);ff=[]
for i in range(89): a=i*2;ff+=[[a,a+1,a+2],[a+1,a+3,a+2],[a,a+2,a+1],[a+1,a+2,a+3]]
g.m('fin',fp,np.tile([1.,0,0],(len(fp),1)),np.array(ff),np.where((np.arange(len(fp))%2==1)[:,None],[.32,.25,.10],[.09,.065,.03]),0,parent=root)
jw=mesh(lambda p:np.maximum(sm(caps(p,[0,-.035,.06],[0,-.055,.29],.075,.035),caps(p,[0,-.05,-.05],[0,-.04,.1],.09,.07),.05),p[...,1]+.03),(-.13,-.18,-.2),(.13,.0,.36),.011);jc=np.array([.2,.15,.06])*(.4+1.1*vn(jw[0],20,3))[:,None];jc=np.where((jw[1][:,1]>.7)[:,None],[.16,.05,.045],jc);j_=g.m('jaw',jw[0]-np.array([0,-.03,-.02]),jw[1],jw[2],jc,0,(0,-.03,-.02),root)
th=[];
for s in(1,-1):
    for i in range(9): z=.27-.026*i;x=s*np.interp(-z,-prof[:,0],prof[:,1])*.72;l=.03+.012*((i*7)%3);th.append((np.array([[x-.006,-.02,z],[x+.006,-.02,z],[x,-.02,z+.008],[x*.96,-.02+l,z-.004]])-np.array([0,-.03,-.02]),np.tile([s*1.,.2,.2],(4,1)),np.array([[0,1,3],[1,2,3],[2,0,3],[1,0,3],[2,1,3],[0,2,3]]),np.ones(3)))
g.m('teeth',*join(*th),2,parent=j_)
ut=[(v+np.array([0,-.03,-.02]),n,f,c) for v,n,f,c in th];ut=[(v*np.array([1,-1,1])+np.array([0,-.02,.012]),n,f,c) for v,n,f,c in ut];g.m('teeth2',*join(*ut),2,parent=root)
e=[]
for s in(1,-1): m_=mesh(lambda p:np.linalg.norm(p,axis=-1)-.02,(-.028,)*3,(.028,)*3,.006);e.append((m_[0]+np.array([s*.078,.075,.165]),m_[1],m_[2],np.array([.02]*3)))
g.m('eyes',*join(*e),1,parent=root);g.save('../../assets/eel.glb')
