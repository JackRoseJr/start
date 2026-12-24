from human import *
import clips
from mocap import qvec,qrot
V=BV.copy()
target('macrodetails/african-male-young',.5,V);target('macrodetails/caucasian-male-old',.3,V);target('macrodetails/universal-male-young-maxmuscle-averageweight',1.,V);target('macrodetails/universal-male-young-maxmuscle-maxweight',.35,V)
J=joints(V);V=curl_fingers(V,J,62);H={b[0]:J[SK['bones'][b[2]]['head']]*.1 for b in BONES}
body=[f for g,f in BF if g=='body'];ids=np.array(sorted({i for f in body for i,_ in f}));foot0=V[ids][:,1].min()*.1
P0=V.copy();TI=np.array([[c[0] for c in t] for t in tri(body)]);N=vnormals(P0,TI)
def n3(p,f,seed): # cheap lattice noise
    q=p*f+seed*7.31;i=np.floor(q);u=q-i;u=u*u*(3-2*u);o=0
    for dx in(0,1):
        for dy in(0,1):
            for dz in(0,1):
                h=np.sin((i[:,0]+dx)*127.1+(i[:,1]+dy)*311.7+(i[:,2]+dz)*74.7)*43758.5453;h-=np.floor(h);w=(u[:,0] if dx else 1-u[:,0])*(u[:,1] if dy else 1-u[:,1])*(u[:,2] if dz else 1-u[:,2]);o=o+h*w
    return o
chip=np.clip(n3(P0,1.1,1)-.62,0,1)*-.55+(n3(P0,2.6,2)-.5)*.12;P0=P0+N*chip[:,None]*np.where(BW[:,[BI['handL'],BI['handR']]].sum(1)>.5,.25,1)[:,None]
def boxuv(name,P,W,faces,mat,tile=9.):
    # planar mapping by face direction so scanned stone keeps its scale
    T=tri(faces);T=[[c[0] for c in t] for t in T];Pq=[];Wq=[];UV=[];I=[];Nq=vnormals(P,np.array(T));Nn=[];mp={}
    for t in T:
        n=np.cross(P[t[1]]-P[t[0]],P[t[2]]-P[t[0]]);a=int(np.argmax(np.abs(n)))
        for v in t:
            k=(v,a)
            if k not in mp:
                mp[k]=len(Pq);p=P[v];Pq.append(p);Wq.append(W[v]);Nn.append(Nq[v]);UV.append([p[2]/tile,-p[1]/tile] if a==0 else [p[0]/tile,p[2]/tile] if a==1 else [p[0]/tile,-p[1]/tile])
            I.append(mp[k])
    o=Part.__new__(Part);o.name=name;o.P=np.array(Pq);o.W=np.array(Wq);o.N=np.array(Nn);o.UV=np.array(UV);o.I=np.array(I,np.uint32);o.mat=mat;return o
hd=BW[:,BI['head']]
parts=[boxuv('body',P0,BW,[f for f in body if max(hd[i] for i,_ in f)<.55],'stone')]
def shell(name,sel,off,mat,round_=0):
    # armour plate: the chosen faces pushed outward, with a rim closing the edge
    F=[f for f in body if all(sel[i] for i,_ in f)];vs=sorted({i for f in F for i,_ in f});m={v:k for k,v in enumerate(vs)};PO=V[vs]+N[vs]*off;PIn=V[vs]+N[vs]*.02;W=BW[vs];n=len(vs);FF=[[(m[i],0) for i,_ in f] for f in F];E={}
    for f in FF:
        for a,b in zip(f,f[1:]+f[:1]): E[(a[0],b[0])]=1
    rim=[(a,b) for a,b in E if (b,a) not in E];FF+= [[(b,0),(a,0),(a+n,0),(b+n,0)] for a,b in rim];return boxuv(name,np.vstack([PO,PIn]),np.vstack([W,W]),FF,mat)
y=V[:,1];w=lambda *b:BW[:,[BI[x] for x in b]].sum(1)
def seg(b,c,lo,hi): # position along a limb segment
    a=H[b]*10;d=H[c]*10-a;t=((V-a)@d)/(d@d);return (t>lo)&(t<hi)&(w(b)>.5)
for s in 'LR':
    parts.append(shell('greave'+s,seg('shin'+s,'foot'+s,.12,.86),.16,'metal'));parts.append(shell('bracer'+s,seg('fore'+s,'hand'+s,.25,.9),.15,'metal'))
ch=H['chest'][1]*10;hp=H['hips'][1]*10
parts.append(shell('cuirass',(w('armL','armR','clavL','clavR','neck','head')<.62)&(y<H['neck'][1]*10-.1)&(y>hp+.75)&(w('thighL','thighR')<.2),.2,'metal'))
def ell(c,r,Rz,n=20,m=11): # rounded shoulder guard
    P=[];F=[]
    for i in range(m):
        for j in range(n): a=i/(m-1)*np.pi*.5;b=j/n*2*np.pi;p=np.array([np.sin(a)*np.cos(b)*r[0],np.cos(a)*r[1],np.sin(a)*np.sin(b)*r[2]])*(1+.05*(i in(8,10)));c_,s_=np.cos(Rz),np.sin(Rz);P.append(c+np.array([p[0]*c_-p[1]*s_,p[0]*s_+p[1]*c_,p[2]]))
    for i in range(m-1):
        for j in range(n): F.append([(i*n+j,0),(i*n+(j+1)%n,0),((i+1)*n+(j+1)%n,0),((i+1)*n+j,0)])
    return np.array(P),F
for s,g_ in(('L',1),('R',-1)):
    for k in range(3):
        P,F=ell(H['arm'+s]*10+np.array([g_*(.12+.32*k),.28-.34*k,0]),(1.02-.06*k,.55,1.08-.06*k),-g_*(.55+.12*k));W=np.zeros((len(P),len(BONES)));W[:,BI['arm'+s]]=.55+.2*k;W[:,BI['clav'+s]]=.45-.2*k;parts.append(boxuv(f'pauldron{s}{k}',P,W,F,'metal',7))
# stone kilt of hanging straps
k0=hp+.55
for i in range(16):
    a=i/16*2*np.pi;d=np.array([np.sin(a),0,np.cos(a)]);t=np.array([np.cos(a),0,-np.sin(a)]);L=3.0 if i%2 else 3.35;P=[];W=[]
    for r_ in range(7):
        q=r_/6;rad=np.array([1.95,0,1.6]);c=d*rad*(1+.10*q)+np.array([0,k0-q*L,.05]);wd=.36*(1-.12*(q>.9))
        for x,z in((-1,0),(-1,.13),(1,.13),(1,0)): P.append(c+t*x*wd+d*z);ww=np.zeros(len(BONES));kk=min(.72,q*.9);l=.5+.5*np.clip(d[0]*1.3,-1,1);ww[BI['hips']]=1-kk;ww[BI['thighL']]=kk*l;ww[BI['thighR']]=kk*(1-l);W.append(ww)
    F=[];
    for r_ in range(6):
        for j in range(4): a_=r_*4+j;b_=r_*4+(j+1)%4;F.append([(b_,0),(a_,0),(a_+4,0),(b_+4,0)])
    F.append([(24,0),(25,0),(26,0),(27,0)]);parts.append(boxuv(f'strap{i}',np.array(P),np.array(W),F,'stone',6))
R=[];n=40
P=[];F=[]
for i,(yy,o) in enumerate([(k0-.28,.0),(k0-.28,.28),(k0+.28,.28),(k0+.28,0)]):
    for j in range(n): a=j/n*2*np.pi;P.append([np.sin(a)*(1.92+o),yy,np.cos(a)*(1.58+o)+.05])
for i in range(3):
    for j in range(n): F.append([(i*n+j,0),(i*n+(j+1)%n,0),((i+1)*n+(j+1)%n,0),((i+1)*n+j,0)])
W=np.zeros((4*n,len(BONES)));W[:,BI['hips']]=1;parts.append(boxuv('belt',np.array(P),W,F,'metal',6))
g=GLB();H1={k:v-np.array([0,foot0,0]) for k,v in H.items()}
for m in('stone','metal'): g.j['materials'].append(dict(name=m,pbrMetallicRoughness=dict(roughnessFactor=.9,metallicFactor=0)))
add_skeleton(g,H1)
def merge(ps,name,mat):
    o=ps[0];off=0;I=[]
    for p in ps: I.append(p.I+off);off+=len(p.P)
    q=Part.__new__(Part);q.name=name;q.P=np.vstack([p.P for p in ps]);q.N=np.vstack([p.N for p in ps]);q.W=np.vstack([p.W for p in ps]);q.UV=np.vstack([p.UV for p in ps]);q.I=np.concatenate(I).astype(np.uint32);q.mat=mat;return q
for i,m in enumerate(('stone','metal')): q=merge([p for p in parts if p.mat==m],m,m);q.P=q.P-np.array([0,foot0*10,0]);print(m,len(q.I)//3);add_part(g,q,i)
clips.add(g,H1,'guardian');g.write('../../assets/guardian.glb');print('MB',os.path.getsize('../../assets/guardian.glb')/1e6,{k:np.round(H1[k],3).tolist() for k in('head','handR','neck')})
