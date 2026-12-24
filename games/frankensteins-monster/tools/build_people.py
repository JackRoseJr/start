# Shapes both characters and the last boss from the CC0 MakeHuman base mesh, poses them, tailors their
# clothes, lays their hair and bakes soft shading, then writes js/people.js.
#   python3 build_people.py path/to/makehuman/data      (needs numpy, scipy, trimesh, embreex)
import numpy as np, json, base64, sys, os
from collections import defaultdict
# pass the folder makehuman/data from github.com/makehumancommunity/makehuman
R=(sys.argv[1] if len(sys.argv)>1 else 'makehuman/makehuman/data').rstrip('/')+'/'
# ---------- base mesh
V=[];VT=[];F=defaultdict(list);FT=defaultdict(list);cur=None
for l in open(R+'3dobjs/base.obj'):
    p=l.split()
    if not p:continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g':cur=p[1]
    elif p[0]=='f':
        q=[x.split('/') for x in p[1:]];a=[int(x[0])-1 for x in q];b=[int(x[1])-1 if len(x)>1 and x[1] else 0 for x in q]
        if len(a)==3:a.append(a[2]);b.append(b[2])
        F[cur].append(a);FT[cur].append(b)
V=np.array(V);VT=np.array(VT);F={k:np.array(v) for k,v in F.items()};FT={k:np.array(v) for k,v in FT.items()}
sk=json.load(open(R+'rigs/default.mhskel'));bones=sk['bones'];joints=sk['joints'];W=json.load(open(R+'rigs/default_weights.mhw'))['weights']
order=[];
def add(b):
    if b in order:return
    if bones[b]['parent']:add(bones[b]['parent'])
    order.append(b)
for b in bones:add(b)
WM=np.zeros((len(V),len(order)))
for b,l in W.items():
    if b in order and l:
        a=np.array(l);WM[a[:,0].astype(int),order.index(b)]=a[:,1]
s=WM.sum(1,keepdims=True);WM=np.where(s>0,WM/np.maximum(s,1e-9),0)
def sub(b):return [i for i,x in enumerate(order) if x==b or any(c==b for c in chain(x))]
def chain(x):
    o=[]
    while bones[x]['parent']:x=bones[x]['parent'];o.append(x)
    return o
_t={}
def tgt(n):
    if n not in _t:
        a=np.array([[float(x) for x in l.split()] for l in open(R+'targets/'+n+'.target') if l.strip() and l[0] not in '#"']);a=a.reshape(-1,4);_t[n]=(a[:,0].astype(int),a[:,1:4])
    return _t[n]
def shape(spec):
    v=V.copy()
    for n,w in spec.items():
        names=[n] if '*' not in n else [n.replace('*','l'),n.replace('*','r')]
        for m in names:
            i,d=tgt(m);v[i]+=d*w
    return v
def rot(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);c=np.cross(a,b);d=a@b;K=np.array([[0,-c[2],c[1]],[c[2],0,-c[0]],[-c[1],c[0],0]]);return np.eye(3)+K+K@K/(1+d)
def axr(ax,t):
    ax=ax/np.linalg.norm(ax);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
def pose(v,curl=.5):
    J={n:v[i].mean(0) for n,i in joints.items()};hd={b:J[bones[b]['head']] for b in bones};tl={b:J[bones[b]['tail']] for b in bones}
    G={};
    def local(b,A):
        P=G.get(bones[b]['parent'],np.eye(4));h=hd[b];M=np.eye(4);M[:3,:3]=A;T=np.eye(4);T[:3,3]=h;Ti=np.eye(4);Ti[:3,3]=-h;return P@T@M@Ti
    for b in order:
        P=G.get(bones[b]['parent'],np.eye(4));A=np.eye(3);s=1 if b.endswith('.L') else -1
        side=b[-2:]
        def want(d,frm,to):   # rotation, in the parent's frame, taking frm->to onto world direction d
            c=P[:3,:3]@(to-frm);return P[:3,:3].T@rot(c,np.array(d,float))@P[:3,:3]
        if b.startswith('upperarm01'):A=want([s*.05,-1,0],hd[b],hd['lowerarm01'+side])
        if b.startswith('lowerarm01'):A=want([0,-1,.0],hd[b],hd['wrist'+side])
        if b.startswith('lowerarm02'):
            d=P[:3,:3]@(hd['finger1-2'+side]-hd['wrist'+side]);ang=np.arctan2(d[0],d[2]);A=P[:3,:3].T@axr(np.array([0,1.,0]),-ang-s*.35)@P[:3,:3]
        if b.startswith('wrist'):A=want([0,-1,.05],hd['wrist'+side],hd['finger3-1'+side])
        if b.startswith('upperleg01'):A=want([s*.0,-1,0],hd[b],hd['lowerleg01'+side])
        if b.startswith('lowerleg01'):A=want([0,-1,0],hd[b],hd['foot'+side])
        if b.startswith('finger'):
            f=int(b[6]);j=int(b[8]);w=hd['wrist'+side];n=np.cross(hd['finger2-1'+side]-w,hd['finger5-1'+side]-w);n/=np.linalg.norm(n);
            if n@(tl['finger1-3'+side]-w)<0:n=-n
            fd=tl[b]-hd[b];fd/=np.linalg.norm(fd);ax=np.cross(fd,n);A=axr(ax,curl*(([.0,.5,.3] if f==1 else [.55,1,.7])[j-1])*(1+.12*(f-2)))
        G[b]=local(b,A)
    M=np.stack([G[b] for b in order]);h=np.c_[v,np.ones(len(v))]
    # helper geometry has no weights: borrow from the nearest body point
    wm=WM.copy();z=np.where(wm.sum(1)==0)[0]
    if len(z):
        from scipy.spatial import cKDTree
        bi=np.unique(F['body']);t=cKDTree(v[bi]);d,i=t.query(v[z],k=3);ww=1/(d+1e-4);ww/=ww.sum(1,keepdims=True);wm[z]=(wm[bi[i]]*ww[...,None]).sum(1)
    out=np.einsum('vb,bij,vj->vi',wm,M,h)[:,:3]
    P2={b:(G[b]@np.r_[hd[b],1])[:3] for b in bones};return out,P2,wm

import trimesh
from scipy.spatial import cKDTree
rng=np.random.default_rng(4)
M='macrodetails/'
SPEC={
 'him':{M+'caucasian-male-young':.62,M+'caucasian-male-old':.38,M+'universal-male-young-maxmuscle-averageweight':.7,M+'universal-male-old-maxmuscle-minweight':.3,
  'head/head-square':.55,'head/head-age-incr':.35,'head/head-scale-vert-incr':.3,'chin/chin-width-incr':.7,'chin/chin-prominent-incr':.5,'chin/chin-jaw-drop-incr':.35,'chin/chin-bones-incr':.8,'chin/chin-height-incr':.4,
  'forehead/forehead-trans-forward':.5,'forehead/forehead-scale-vert-incr':.6,'eyebrows/eyebrows-trans-forward':1.0,'eyebrows/eyebrows-trans-down':.35,'eyebrows/eyebrows-angle-up':.55,'cheek/*-cheek-bones-incr':1.0,'cheek/*-cheek-volume-decr':.8,'cheek/*-cheek-inner-decr':.5,
  'eyes/*-eye-bag-incr':.9,'eyes/*-eye-height1-decr':.25,'eyes/*-eye-scale-incr':.55,'eyes/*-eye-push1-in':.2,'mouth/mouth-scale-horiz-incr':.5,'mouth/mouth-angles-down':.35,'mouth/mouth-lowerlip-volume-incr':.35,'mouth/mouth-laugh-lines-in':.7,
  'asym/asym-brown-1-l':.5,'asym/asym-jaw-1-r':.6,'asym/asym-mouth-1-l':.35,'asym/asym-cheek-1-r':.5,'neck/neck-scale-horiz-incr':.5,'ears/*-ear-scale-incr':.3},
 'her':{M+'caucasian-female-young':1,M+'universal-female-young-averagemuscle-averageweight':1,'head/head-oval':.4,'cheek/*-cheek-bones-incr':.6,'eyes/*-eye-scale-incr':.8,'eyebrows/eyebrows-angle-up':.35,'mouth/mouth-lowerlip-volume-incr':.4,'mouth/mouth-upperlip-volume-incr':.3,'mouth/mouth-angles-up':.25,'asym/asym-mouth-1-l':.3,'asym/asym-brown-1-l':.35,'eyes/*-eye-bag-incr':.4},
 'draft':{M+'caucasian-male-old':1,M+'universal-male-old-maxmuscle-maxweight':.7,M+'universal-male-old-minmuscle-minweight':.3,'head/head-square':1,'head/head-fat-decr':.5,'chin/chin-width-incr':1.2,'chin/chin-jaw-drop-incr':.9,'chin/chin-bones-incr':1.2,'eyebrows/eyebrows-trans-forward':1.4,'eyebrows/eyebrows-trans-down':.7,'eyebrows/eyebrows-angle-down':.8,'cheek/*-cheek-bones-incr':1.4,'cheek/*-cheek-volume-decr':1.2,'eyes/*-eye-bag-incr':1.4,'mouth/mouth-scale-horiz-incr':1,'mouth/mouth-angles-down':1,'mouth/mouth-laugh-lines-in':1.3,
  'asym/asym-brown-1-l':1.2,'asym/asym-jaw-1-r':1.3,'asym/asym-mouth-1-l':1,'asym/asym-cheek-1-r':1.2,'asym/asym-nose-1-l':1,'asym/asym-eye-1-r':.8,'ears/*-ear-scale-incr':.8,'expression/units/caucasian/mouth-open':.0},
}
# ---------- Catmull-Clark on quads
def cc(v,f,uv,fu,n=1):
    for _ in range(n):
        nv=len(v);E=np.sort(np.stack([f,np.roll(f,-1,1)],-1).reshape(-1,2),1);ue,inv,cnt=np.unique(E,axis=0,return_inverse=True,return_counts=True);inv=inv.reshape(len(f),4)
        fp=v[f].mean(1);es=np.zeros((len(ue),3));np.add.at(es,inv.ravel(),np.repeat(fp,4,0));mid=v[ue].mean(1);bd=cnt==1;ep=np.where(bd[:,None],mid,(v[ue].sum(1)+es)/4)
        val=np.zeros(nv);Q=np.zeros((nv,3));Rr=np.zeros((nv,3));np.add.at(val,f.ravel(),1);np.add.at(Q,f.ravel(),np.repeat(fp,4,0));ec=np.zeros(nv);np.add.at(ec,ue.ravel(),1);np.add.at(Rr,ue.ravel(),np.repeat(mid,2,0))
        m=np.maximum(val,1)[:,None];n2=(Q/m+2*Rr/np.maximum(ec,1)[:,None]+(m-3)*v)/m
        bs=np.zeros((nv,3));bc=np.zeros(nv);np.add.at(bs,ue[bd].ravel(),np.repeat(mid[bd],2,0));np.add.at(bc,ue[bd].ravel(),1);on=bc>0;n2[on]=v[on]*.5+bs[on]/bc[on][:,None]*.5
        V2=np.r_[n2,ep,fp];ei=inv+nv;fi=np.arange(len(f))+nv+len(ue)
        F2=np.concatenate([np.stack([f[:,k],ei[:,k],fi,ei[:,k-1]],1) for k in range(4)])
        # face-varying texture coordinates
        c=uv[fu];em=(c+np.roll(c,-1,1))/2;fc=c.mean(1);U=np.concatenate([np.stack([c[:,k],em[:,k],fc,em[:,k-1]],1) for k in range(4)]).reshape(-1,2)
        v,f=V2,F2;uu,ui=np.unique(U.round(6),axis=0,return_inverse=True);uv,fu=uu,ui.reshape(-1,4)
    return v,f,uv,fu
def pick(v,g,mask):   # faces of a group whose corners all pass
    f=F[g];k=mask[f].all(1);return f[k],FT[g][k]
def compact(f):
    u,i=np.unique(f,return_inverse=True);return u,i.reshape(f.shape)
def tri(f):return np.r_[f[:,[0,1,2]],f[:,[0,2,3]]]
def split(v,f,uv,fu,ex=()):  # one vertex per position+uv
    k=f.ravel().astype(np.int64)*(len(uv)+1)+fu.ravel();u,a,i=np.unique(k,return_index=True,return_inverse=True);p=f.ravel()[a];return v[p],uv[fu.ravel()[a]],i.reshape(f.shape),p
def normals(v,f):
    t=tri(f) if f.shape[1]==4 else f;n=np.zeros_like(v);c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    for k in range(3):np.add.at(n,t[:,k],c)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
D=[]
for i in range(56):
    y=1-2*(i+.5)/56;a=i*2.39996;q=np.sqrt(1-y*y);D.append([np.cos(a)*q,y,np.sin(a)*q])
D=np.array(D)
def ao(v,n,occ,far=.5):
    m=trimesh.Trimesh(*occ,process=False);h=np.zeros(len(v));w=np.zeros(len(v));
    for d in D:
        c=n@d;k=np.where(c>.05)[0]
        o=v[k]+n[k]*.004;hit,ix,_=(lambda r:(r[0],r[1],r[2]))(m.ray.intersects_location(o,np.tile(d,(len(k),1)),multiple_hits=False));dd=np.linalg.norm(hit-o[ix],axis=1);z=np.zeros(len(k));z[ix]=np.clip(1-dd/far,0,1);h[k]+=c[k]*z;w[k]+=c[k]
    return 1-h/np.maximum(w,1e-6)
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def nz(p,f,s=0):  # smooth value noise in 3D
    q=p*f+s;i=np.floor(q).astype(int);r=q-i;r=r*r*(3-2*r);o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):
                h=(i[:,0]+a)*374761393+(i[:,1]+b)*668265263+(i[:,2]+c)*2147483647%(1<<31);h=(h^(h>>13))*1274126177;h=((h^(h>>16))&0xffff)/65535.;o=o+h*(r[:,0] if a else 1-r[:,0])*(r[:,1] if b else 1-r[:,1])*(r[:,2] if c else 1-r[:,2])
    return o
def fb(p,f,s=0,o=4):
    t=0;a=.5
    for k in range(o):t=t+a*nz(p,f*2.03**k,s+k*7);a*=.5
    return t
OUT={}
def b64(a):return base64.b64encode(a.tobytes()).decode()
def store(name,v,f,uv=None,**attr):
    t=tri(f) if f.shape[1]==4 else f;lo=v.min(0);hi=v.max(0);q=((v-lo)/(hi-lo)*65535).round().astype('<u2');o={'n':len(v),'lo':lo.round(5).tolist(),'hi':hi.round(5).tolist(),'p':b64(q)}
    if f is not None:o['i']=b64(t.astype('<u2' if len(v)<65536 else '<u4'))
    if uv is not None:o['u']=b64((np.clip(uv,0,1)*65535).round().astype('<u2'))
    for k,a in attr.items():o[k]=b64((np.clip(a,0,1)*255).round().astype('u1'))
    OUT[name]=o;print(name,'verts',len(v),'tris',len(t))
RIG={}
hb=sub('head');CH=[None]
for who,sp in SPEC.items():
    v=shape(sp);o,P,wm=pose(v,curl=.42 if who!='draft' else .55)
    her=who=='her';hip=(P['upperleg01.L']+P['upperleg01.R'])/2;sole=o[np.unique(F['body'])].min(0)[1];s=.915/(hip[1]-sole)
    HS=1.5 if not her else 1.62;US=1.2 if not her else 1.14;WX=1.1 if not her else 1.0;HA=1.3
    wh=wm[:,hb].sum(1)+.3*wm[:,order.index('neck01')]+.6*wm[:,order.index('neck02')]+.85*wm[:,order.index('neck03')]
    N=P['neck01'].copy()
    def fin(p,wt=None,arm=0):
        p=(p-hip)*s;up=ss(0,.12,p[:,1:2]);k=1+(US-1)*up;p=p*k;return p
    # enlarge head and hands about their joints before anything else
    o=N+(o-N)*(1+(HS-1)*wh[:,None])
    ww={}
    for S in('L','R'):
        w=wm[:,sub('wrist.'+S)].sum(1);wr=P['wrist.'+S];o=wr+(o-wr)*(1+(HA-1)*w[:,None]);
    allp=(o-hip)*s;arms={S:wm[:,sub('upperarm01.'+S)].sum(1) for S in('L','R')}
    armw=np.maximum(arms['L'],arms['R']);legw=wm[:,sub('upperleg01.L')].sum(1)+wm[:,sub('upperleg01.R')].sum(1)
    body=1-legw;g=allp.copy();scale=1+(US-1)*np.clip(ss(-.02,.14,allp[:,1])*(1-legw)+armw,0,1);g=g*scale[:,None]
    J={b:(P[b]-hip)*s*US for b in P};
    if WX!=1:
        g[:,0]*=1+(WX-1)*np.clip(1-wh-0,0,1)*(1-legw)*(1-armw)
        for S,sg in(('L',1),('R',-1)):
            dx=J['upperarm01.'+S][0]*(WX-1);g[:,0]+=dx*arms[S]
            for b in J:
                if b.endswith('.'+S) and any(x in b for x in('arm','wrist','finger')):J[b][0]+=dx
    hd=J['neck01']+(J['head']-J['neck01'])*(1+(HS-1)*.9)
    # --- head and neck
    hw=wm[:,hb].sum(1)+wm[:,[order.index(x) for x in('neck01','neck02','neck03')]].sum(1);y0=J['neck01'][1]-.035
    m=(g[:,1]>y0)&(hw>.25)&(armw<.05);f,fu=pick(g,'body',m)
    if who=='him':HF=(f,fu)
    f,fu=HF
    # leave out the mouth cavity and eye sockets' far interiors by keeping only outward-visible skin later
    u,f2=compact(f);base=g[u]
    lips=np.zeros(len(V));bag=np.zeros(len(V));
    for n in('mouth/mouth-upperlip-volume-incr','mouth/mouth-lowerlip-volume-incr'):
        i,d=tgt(n);lips[i]=np.maximum(lips[i],np.linalg.norm(d,axis=1)/max(1e-9,np.linalg.norm(d,axis=1).max()))
    for n in('eyes/l-eye-bag-incr','eyes/r-eye-bag-incr'):
        i,d=tgt(n);bag[i]=np.maximum(bag[i],np.linalg.norm(d,axis=1)/max(1e-9,np.linalg.norm(d,axis=1).max()))
    pk=np.c_[base,lips[u],bag[u]]
    vv,ff,uu,uf=cc(base,f2,VT,fu,1);at,_,_,_=cc(np.c_[lips[u],bag[u],np.zeros(len(u))],f2,VT,fu,1)
    a,b,c,pi=split(vv,ff,uu,uf);piv=np.array([0,J['neck01'][1]+.03,J['neck01'][2]])
    nn=normals(vv,ff)
    # clay handling: faint thumb dents and pores
    amp=.0016 if not her else .0008;vv=vv+nn*((fb(vv,16,3)-.47)*amp*2.2+(fb(vv,60,9,2)-.37)*amp*.7)[:,None];nn=normals(vv,ff)
    A=ao(vv,nn,(vv,tri(ff)),.16)
    if CH[0] is None:CH[0]=(c,b);store('head',vv[pi]-piv,c,b)
    else:assert len(c)==len(CH[0][0]);
    h=vv[pi]-piv;lo=h.min(0);hi=h.max(0);OUT['head_'+who]={'lo':lo.round(5).tolist(),'hi':hi.round(5).tolist(),'p':b64(((h-lo)/(hi-lo)*65535).round().astype('<u2')),'a':b64((np.clip(A[pi],0,1)*255).astype('u1')),'l':b64((np.clip(at[pi,0],0,1)*255).astype('u1')),'b':b64((np.clip(at[pi,1],0,1)*255).astype('u1'))}
    if who=='him':OUT['head']={k:OUT['head'][k] for k in('n','i','u')}
    r={'neck':piv.round(4).tolist(),'top':float(h[:,1].max())}
    for S in('l','r'):
        e=np.unique(F[f'helper-{S}-eye']);c0=(g[e].max(0)+g[e].min(0))/2-piv;r['eye_'+S]=c0.round(4).tolist()+[round(float(np.ptp(g[e][:,1]))/2,4)]
    HM=trimesh.Trimesh(h,tri(CH[0][0]),process=False)
    def front(x,y):
        l,ir,it=HM.ray.intersects_location([[x,y,2]],[[0,0,-1]],multiple_hits=False);return (l[0].round(4).tolist()+HM.face_normals[it[0]].round(3).tolist()) if len(l) else None
    eyY=(r['eye_l'][1]+r['eye_r'][1])/2;ex=r['eye_l'][0];T=h[:,1].max()
    lp=at[pi,0]>.6;mc=h[lp].mean(0) if lp.any() else np.zeros(3);r['mouth']=mc.round(4).tolist()
    def path(l,n=24):
        l=np.array(l,float);t=np.linspace(0,1,n);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(l,axis=0),axis=1))];d/=d[-1];return [q for q in(front(np.interp(k,d,l[:,0]),np.interp(k,d,l[:,1])) for k in t) if q]
    ch=mc[1]-(eyY-mc[1])*.62
    r['scar1']=path([[ex*1.25,T*.93],[ex*.95,eyY+(T-eyY)*.45],[ex*1.12,eyY+.055],[ex*1.75,eyY-.01],[ex*1.6,mc[1]+.05]]);r['scar2']=path([[-ex*1.75,mc[1]+.045],[-ex*1.35,mc[1]-.005],[-ex*.75,ch+.012],[0,ch-.002]]);r['brow_l']=path([[ex*.42,eyY+.036],[ex*1.0,eyY+.05],[ex*1.62,eyY+.034]],10);r['brow_r']=path([[-ex*.42,eyY+.038],[-ex*1.0,eyY+.052],[-ex*1.62,eyY+.032]],10)
    # --- hair: strands that lie on the skull, then hang
    if who!='draft':
        scalp=h[:,1]>eyY+(T-eyY)*(.52 if not her else .55);bz=h[:,2]<r['eye_l'][2]*.25;sm=(scalp|((h[:,1]>eyY-.02)&bz&(h[:,2]<-.01)))&(np.linalg.norm(h[:,[0]],axis=1)<9)
        vn=normals(h,CH[0][0]);si=np.where(sm&(vn[:,1]>-.35))[0];pts=h[si];sel=[int(rng.integers(len(pts)))];dm=np.full(len(pts),9.)
        NS=460 if not her else 420
        for _ in range(NS-1):dm=np.minimum(dm,np.linalg.norm(pts-pts[sel[-1]],axis=1));sel.append(int(dm.argmax()))
        p=pts[sel].copy();n0=vn[si][sel];L=np.where(np.ones(len(p)),.33+rng.random(len(p))*.17,0) if not her else .26+rng.random(len(p))*.08;K=9;step=L/K
        HK=cKDTree(h);HN=normals(h,CH[0][0]);dirv=np.c_[np.sign(p[:,0]+1e-3)*.55+p[:,0]*2,np.full(len(p),.05),-.35-np.maximum(0,p[:,2])*.6];S=[p+n0*.003];q=p+n0*.007
        for k in range(K):
            g2=np.array([0,-1,0.])*(.25+k*.16);dirv=dirv*.72+g2+rng.normal(0,.07,dirv.shape);dirv/=np.linalg.norm(dirv,axis=1,keepdims=True);q=q+dirv*step[:,None]
            dist,ti=HK.query(q);cp=h[ti];fn=HN[ti];sd=((q-cp)*fn).sum(1);off=.0085+.003*(k>2)+.011*rng.random(len(q))**2;pu=np.maximum(0,off-sd)*(dist<.09);q=q+fn*pu[:,None]
            # keep the face clear, and clear the shoulders
            zl=np.interp(q[:,1],[eyY-.12,eyY+(T-eyY)*.2,eyY+(T-eyY)*.62],[-.03,.02,.2])+.02*rng.random(len(q));q[:,2]=np.minimum(q[:,2],zl)
            S.append(q.copy())
        H=np.stack(S,1);lo=H.reshape(-1,3).min(0);hi=H.reshape(-1,3).max(0);OUT['hair_'+who]={'n':len(H),'k':K+1,'lo':lo.round(4).tolist(),'hi':hi.round(4).tolist(),'p':b64(((H-lo)/(hi-lo)*65535).round().astype('<u2'))}
        cf=CH[0][0];keep=sm[cf].all(1);cu,ci=compact(cf[keep]);store('cap_'+who,h[cu]+vn[cu]*.006,ci,CH[0][1][cu])
    # --- hands (wrist at the origin)
    for S in(('L','R') if who=='him' else ('L',) if who=='her' else ()):
        el=J['lowerarm01.'+S];wr=J['wrist.'+S];aw=arms[S];m=(aw>.9)&(g[:,1]<el[1]*.42+wr[1]*.58);f,fu=pick(g,'body',m);u,f2=compact(f);vv,ff,uu,uf=cc(g[u],f2,VT,fu,1) if who=='him' else (g[u],f2,VT,fu)
        tip=np.zeros(len(V));
        for k in range(1,6):tip=np.maximum(tip,wm[:,order.index(f'finger{k}-3.{S}')])
        if who=='him':tt=cc(np.c_[tip[u],tip[u],tip[u]],f2,VT,fu,1)[0][:,0]
        else:tt=tip[u]
        nn=normals(vv,ff);vv=vv+nn*((fb(vv,30,5)-.47)*.0022)[:,None];nn=normals(vv,ff);A=ao(vv,nn,(vv,tri(ff)),.1);a,b,c,pi=split(vv,ff,uu,uf);store(f'hand_{who}_{S}',vv[pi]-wr,c,b,a=A[pi],l=tt[pi])
    # --- clothes from the fitted body: sleeves, legs, trunk
    if who!='draft':
        T_=np.unique(F['helper-tights']);aw=armw
        for S in('L','R'):
            sh=J['upperarm01.'+S];el=J['lowerarm01.'+S];wr=J['wrist.'+S];m=(arms[S]>.12)&(g[:,1]>wr[1]+.028);f,fu=pick(g,'helper-tights',m);u,f2=compact(f);vv,ff,uu,uf=cc(g[u],f2,VT,fu,2);nn=normals(vv,ff);t=(sh[1]-vv[:,1])/(sh[1]-wr[1]);e=np.exp(-((vv[:,1]-el[1])/.075)**2)
            ang=np.arctan2(vv[:,2]-el[2],vv[:,0]-el[0]);cr=1-np.abs(2*fb(vv*np.array([1,2.6,1])+np.c_[np.zeros(len(vv)),np.sin(ang)*.05,np.zeros(len(vv))],13,2,2)/.75-1)*2
            th=.019+.006*ss(.3,1,t)+(fb(vv,11,1 if S=='L' else 40)-.47)*.022+cr*(.0022+.0062*e+.004*ss(.75,1,t));vv=vv+nn*th[:,None];nn=normals(vv,ff);A=ao(vv,nn,(vv,tri(ff)),.12);w=ss(.055,-.055,vv[:,1]-el[1]);a,b,c,pi=split(vv,ff,uu,uf);store(f'sleeve_{who}_{S}',vv[pi]-sh,c,b,a=A[pi],w=w[pi])
        for S in('L','R'):
            hp=J['upperleg01.'+S].copy();hp=(P['upperleg01.'+S]-hip)*s;kn=(P['lowerleg01.'+S]-hip)*s;an=(P['foot.'+S]-hip)*s;sg=1 if S=='L' else -1;lw=wm[:,sub('upperleg01.'+S)].sum(1);m=(lw>.3)&(g[:,1]>an[1]+.05)&(g[:,1]<.03);f,fu=pick(g,'helper-tights',m);u,f2=compact(f);vv,ff,uu,uf=cc(g[u],f2,VT,fu,2);nn=normals(vv,ff);e=np.exp(-((vv[:,1]-kn[1])/.09)**2);ang=np.arctan2(vv[:,2]-kn[2],vv[:,0]-kn[0]);cr=1-np.abs(2*fb(vv*np.array([1,2.4,1])+np.c_[np.zeros(len(vv)),np.sin(ang)*.06,np.zeros(len(vv))],11,4,2)/.75-1)*2;t=(hp[1]-vv[:,1])/(hp[1]-an[1])
            th=.016+.008*ss(.4,1,t)+(fb(vv,9,11 if S=='L' else 60)-.47)*.024+cr*(.0022+.006*e+.007*ss(.62,.95,t));vv=vv+nn*th[:,None];nn=normals(vv,ff);A=ao(vv,nn,(vv,tri(ff)),.14);w=ss(.06,-.06,vv[:,1]-kn[1]);a,b,c,pi=split(vv,ff,uu,uf);store(f'leg_{who}_{S}',vv[pi]-hp,c,b,a=A[pi],w=w[pi])
            if S=='L':r['hip']=hp.round(4).tolist();r['knee']=round(float(hp[1]-kn[1]),4);r['ank']=(an-hp).round(4).tolist()
        # trunk, shirt over skin
        m=(armw<.75)&(legw<.8);f,fu=pick(g,'helper-tights',m);u,f2=compact(f);vv,ff,uu,uf=cc(g[u],f2,VT,fu,1);nn=normals(vv,ff);TM=trimesh.Trimesh(vv,tri(ff),process=False);sv=vv+nn*((.007 if not her else .001)+(fb(vv,10,8)-.47)*.01)[:,None];nn=normals(sv,ff);A=ao(sv,nn,(sv,tri(ff)),.2);a,b,c,pi=split(sv,ff,uu,uf);store('shirt_'+who,sv[pi],c,b,a=A[pi])
        # coat or dress: rays out of the trunk, smoothed, eased, then left to hang
        full=trimesh.Trimesh(g,tri(np.r_[F['helper-tights']]),process=False);shy=J['upperarm01.L'][1];na=96;AN=np.linspace(0,2*np.pi,na,endpoint=False);zc=float(np.median(vv[:,2]));waist=.1 if not her else .13;top=J['neck01'][1]
        rows=[];lim=J['upperarm01.L'][0]+.034
        el=np.r_[np.zeros(13),np.linspace(0,1.12,13)[1:]];ys=np.r_[np.linspace(waist,shy-.09,13),np.full(12,shy-.09)]
        for y,e in zip(ys,el):
            d=np.stack([np.sin(AN)*np.cos(e),np.full(na,np.sin(e)),np.cos(AN)*np.cos(e)],1);oo=np.tile([0,y,zc],(na,1));loc,ir,_=TM.ray.intersects_location(oo,d,multiple_hits=True);rr=np.full(na,np.nan)
            for l,i in zip(loc,ir):
                q=np.linalg.norm(l-oo[i]);rr[i]=q if np.isnan(rr[i]) else max(rr[i],q)
            cap=lim/np.maximum(np.abs(np.sin(AN)*np.cos(e)),1e-3);rr=np.minimum(rr,cap);k=np.isnan(rr);rr[k]=np.interp(AN[k],AN[~k],rr[~k],period=2*np.pi) if (~k).any() else .1;rr[k]=np.minimum(rr[k],cap[k]);rows.append(rr)
        RR=np.array(rows)
        from scipy.ndimage import gaussian_filter
        RR=gaussian_filter(RR,[.9,1.6],mode=['nearest','wrap'])
        nh=20;hem=-.36 if not her else -.6;PT=[];FR=[]
        w0=RR[0]
        for j in range(nh):
            t=1-j/nh;y=waist+(hem-waist)*t;fl=(.085 if not her else .27)*t**(1.0 if not her else 1.15);rx=np.maximum(w0,(.19 if her else .2)*(1-.12*np.abs(np.cos(AN))));rr=w0*(1-min(1,t*2.2))+np.maximum(w0,rx)*min(1,t*2.2)+fl;PT.append(np.stack([np.sin(AN)*rr,np.full(na,y),zc+np.cos(AN)*rr*(1 if not her else 1)],1));FR.append(t)
        for j,(y,e) in enumerate(zip(ys,el)):
            rr=RR[j];PT.append(np.stack([np.sin(AN)*np.cos(e)*rr,y+np.sin(e)*rr,zc+np.cos(AN)*np.cos(e)*rr],1));FR.append(0)
        G=np.stack(PT);nr=len(G);FR=np.array(FR)
        # opening down the front: slide the columns round so the edge is clean
        co=np.zeros(nr);yy=G[:,0,1]
        if not her:
            co=np.where(FR>0,.3+.75*FR,.0)+np.where(FR==0,.3+.24*ss(waist,shy+.05,yy)-.1*np.exp(-((yy-(waist+.1))/.08)**2),0)
        an=(AN[None]-np.pi)/np.pi;an2=np.pi+an*(np.pi-co[:,None])
        G2=np.empty_like(G)
        for j in range(nr):
            for k in range(3):G2[j,:,k]=np.interp(an2[j],np.r_[AN,2*np.pi],np.r_[G[j,:,k],G[j,0,k]])
        if not her:
            last=G2[:,-1].copy();G2=np.concatenate([G2,G2[:,-1:]],1);
            for j in range(nr):
                for k in range(3):G2[j,-1,k]=np.interp(2*np.pi-co[j],np.r_[AN,2*np.pi],np.r_[G[j,:,k],G[j,0,k]])
        G=G2;nc=G.shape[1];idx=np.arange(nr*nc).reshape(nr,nc);cl=[(c,(c+1)%nc) for c in range(nc if her else nc-1)];ff=np.array([[idx[j,a],idx[j,b],idx[j+1,b],idx[j+1,a]] for j in range(nr-1) for a,b in cl])
        vv=G.reshape(-1,3);nn=normals(vv,ff);fr=np.repeat(FR,nc);aa=np.tile(np.linspace(0,1,nc,endpoint=False),nr)*2*np.pi
        pl=np.sin(aa*(11 if not her else 13)+fb(vv,5,3)*6)*fr*(.02 if not her else .034);wr2=np.sin(vv[:,1]*70+aa*2+fb(vv,7,8)*8)*.0028*(1-fr)*(1+2*np.exp(-((vv[:,1]-waist-.03)/.05)**2))
        vv=vv+nn*((.026 if not her else .024)+pl+wr2+(fb(vv,8,20)-.47)*.026)[:,None]
        # worn, uneven hem
        hm=np.arange(nc);vv[idx[0]]+=np.c_[np.zeros(nc),(fb(np.c_[np.cos(aa[:nc]),np.sin(aa[:nc]),np.zeros(nc)]*1.0,3.4,5,4)-.45)*(.2 if not her else .1),np.zeros(nc)]
        # one round of smoothing subdivision keeps folds soft
        uvg=np.stack([np.tile(np.linspace(0,1,nc),nr),np.repeat(np.linspace(0,1,nr),nc)],1);fu=ff.copy()
        if her:
            uvg=np.r_[uvg,np.c_[np.ones(nr),np.linspace(0,1,nr)]];
            for q in range(len(ff)):
                for k in range(4):
                    if ff[q,k]%nc==0 and (ff[q]%nc).max()==nc-1:fu[q,k]=nr*nc+ff[q,k]//nc
        vv,ff,uu,uf=cc(vv,ff,uvg,fu,1);nn=normals(vv,ff);A=ao(vv,nn,(np.r_[vv,sv],np.r_[tri(ff),tri(np.zeros((0,4),int))]),.25);a,b,c,pi=split(vv,ff,uu,uf);store('coat_'+who,vv[pi],c,b,a=A[pi]);n2=normals(vv,ff)
        r['shoulder']=J['upperarm01.L'].round(4).tolist();r['elbow']=round(float(J['upperarm01.L'][1]-J['lowerarm01.L'][1]),4);r['wrist']=(J['wrist.L']-J['upperarm01.L']).round(4).tolist()
        r['waist']=[round(float(np.nanmax(np.abs(G[nh,:,0]))),4),waist,round(float(G[nh,:,2].max()),4),zc];r['edge']=[] if her else [G[j,0].round(4).tolist() for j in range(0,nr,2)];ci=np.argmin(np.linalg.norm(vv-np.array([.1,shy-.06,.3]),axis=1));r['port']=vv[ci].round(4).tolist()+n2[ci].round(3).tolist()
    RIG[who]=r
OUT['rig']=RIG
js='// Bodies shaped from the MakeHuman base mesh (makehumancommunity.org, released CC0), posed and tailored for this game.\nvar G=globalThis.G=globalThis.G||{};G.PEOPLE='+json.dumps(OUT,separators=(',',':'))+';\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../js/people.js'),'w').write(js);print(len(js)/1e6,'MB');print(json.dumps({k:{a:b for a,b in v.items() if 'scar' not in a and 'brow' not in a and a!='edge'} for k,v in RIG.items()},indent=0))
