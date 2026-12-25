from lib import *
import numpy as np
from skimage import measure
reset(); COL.update({'sandstone':(.55,.25,.12)})
rng=np.random.default_rng(7); PERM=rng.random((64,64,64)).astype(np.float32)
def vn(x,y,z):
    xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);zi=np.floor(z).astype(int); fx=x-xi;fy=y-yi;fz=z-zi; s=lambda t:t*t*t*(t*(t*6-15)+10); u,v,w=s(fx),s(fy),s(fz); g=lambda a,b,c:PERM[(xi+a)&63,(yi+b)&63,(zi+c)&63]
    l=lambda a,b,t:a+(b-a)*t
    return l(l(l(g(0,0,0),g(1,0,0),u),l(g(0,1,0),g(1,1,0),u),v),l(l(g(0,0,1),g(1,0,1),u),l(g(0,1,1),g(1,1,1),u),v),w)*2-1
def fbm(x,y,z,o=5,r=.5):
    s=0;a=1;t=0
    for i in range(o): s=s+a*vn(x*2**i+i*7.3,y*2**i+i*3.1,z*2**i+i*5.7); t+=a; a*=r
    return s/t
def ridge(x,y,z,o=4): 
    s=0;a=1;t=0
    for i in range(o): s=s+a*(1-2*np.abs(vn(x*2**i+i*9.1,y*2**i+i*2.3,z*2**i))); t+=a; a*=.5
    return s/t
def strata(z,k=1.):   # ledges: positive sticks out
    s=np.tanh(3*fbm(z*0+3.3,z*0+1.7,z*.55*k,3))*.55+np.tanh(4*fbm(z*0+8.3,z*0+4.7,z*1.7*k,2))*.3+.15*fbm(z*0+1.1,z*0,z*5*k,2); return s
OUT=[]
def polar(name,H,R,nt,nz,ell=(1,1),talus=.22,top=.10,led=.10,joint=.16,seed=0,taper=.12,prof=None,sub_top=6,ks=1.):
    th=np.linspace(0,2*np.pi,nt,endpoint=False); zz=np.linspace(0,1,nz); T,Z=np.meshgrid(th,zz); c,s=np.cos(T),np.sin(T); q=1/(np.abs(c)**2.6+np.abs(s)**2.6)**(1/2.6)
    z=Z*H; base=q*(1+.24*fbm(c*1.3+seed,s*1.3,0*Z+seed*.7,3))
    p=(1-taper*Z) if prof is None else prof(Z)
    cr=ridge(c*2.6+seed,s*2.6,Z*.35+seed,3); cr2=ridge(c*7+seed,s*7,Z*.8,3)
    r=base*p*(1+led*strata(z+1.2*fbm(c*1.5,s*1.5,Z*0+seed,2),ks)*(1-.0*Z)); r=r*(1-joint*np.clip(cr,0,1)**1.5-.35*joint*np.clip(cr2,0,1)**2); r+= .035*fbm(c*9+seed,s*9,z*1.1,4)
    tl=np.clip(1-Z/talus,0,1) if talus>0 else 0*Z; r=np.maximum(r,base*(p)*(1+.95*tl**1.35)*(1+.03*fbm(c*12,s*12,Z*20,3))*(tl>0)) if talus>0 else r
    edge=np.clip((Z-(1-top))/top,0,1); r=r*(1-.16*edge**3)
    X=r*c*R*ell[0]; Y=r*s*R*ell[1]; Zc=z+H*.012*fbm(c*5+seed,s*5,Z*9,3)
    v=np.stack([X,Y,Zc-.02*H],-1).reshape(-1,3).tolist(); f=[]
    for i in range(nz-1):
        for k in range(nt): a=i*nt+k;b=i*nt+(k+1)%nt; f.append((a,b,b+nt,a+nt))
    # top cap rings
    last=(nz-1)*nt; prev=last
    for j in range(1,sub_top+1):
        t=j/sub_top; idx=len(v)
        if j==sub_top: v.append((0,0,H*(1.02))); f+=[(prev+k,prev+(k+1)%nt,idx) for k in range(nt)]
        else:
            for k in range(nt):
                x,y,zq=v[last+k]; v.append((x*(1-t),y*(1-t),zq+(H*.04*math.sin(t*1.57)+H*.02*float(fbm(np.array(x*.2*8/R),np.array(y*.2*8/R),np.array(t),3)))))
            f+=[(prev+k,prev+(k+1)%nt,idx+(k+1)%nt,idx+k) for k in range(nt)]; prev=idx
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(p) for p in v],[],f); me.materials.append(mat('sandstone')); o=link(bpy.data.objects.new(name,me)); 
    for p in me.polygons: p.use_smooth=True
    sharp(o,38); OUT.append(o); return o
# in metres; scaled when placed
polar('mesa_a',46,34,230,72,(1.5,1),.38,.05,.05,.24,1,ks=.22)
polar('mesa_b',58,20,190,86,(1,1.05),.46,.05,.06,.26,5,.10,ks=.2)
polar('mesa_c',38,48,260,60,(1.9,.9),.36,.05,.04,.20,9,ks=.26)
polar('fin_a',13,6.5,150,60,(3.1,.62),.18,.12,.05,.26,13,.20,ks=.7)
polar('fin_b',10,6,140,50,(2.3,.75),.20,.12,.06,.28,17,.16,ks=.8)
hp=lambda Z: np.interp(Z,[0,.12,.35,.55,.70,.76,.82,.92,1],[1.15,.95,.80,.66,.56,.60,1.02,1.05,.80])
polar('hoodoo_a',11,2.6,84,74,(1,1),0,.08,.08,.18,21,prof=hp,sub_top=4,ks=1.1)
hp2=lambda Z: np.interp(Z,[0,.1,.3,.42,.50,.62,.72,.80,.88,1],[1.3,1.05,.85,.62,.84,.70,.52,.62,.95,.7])
polar('hoodoo_b',8,2.2,80,64,(1,1.1),0,.09,.09,.16,25,prof=hp2,sub_top=4,ks=1.3)
# natural arch
def field(name,f,lo,hi,res,dec):
    ax=[np.linspace(lo[i],hi[i],res[i]) for i in range(3)]; X,Y,Z=np.meshgrid(*ax,indexing='ij'); D=f(X,Y,Z).astype(np.float32); D[0],D[-1],D[:,0],D[:,-1],D[:,:,0],D[:,:,-1]=[1]*6
    v,fc,_,_=measure.marching_cubes(D,0,spacing=tuple(a[1]-a[0] for a in ax)); v+=np.array(lo); me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],fc[:,::-1].tolist()); me.materials.append(mat('sandstone')); o=link(bpy.data.objects.new(name,me))
    if dec<1: m=o.modifiers.new('d','DECIMATE'); m.ratio=dec; apply(o)
    for p in o.data.polygons: p.use_smooth=True
    sharp(o,42); OUT.append(o); return o
def arch(X,Y,Z):
    w=fbm(X*.12,Y*.12,Z*.12,3)*1.5; Zs=Z+w; body=np.maximum(np.abs(X)/15.5-1,np.maximum(np.abs(Y+w*.4)/(2.9+.9*np.clip(1-Z/9,0,1))-1,(Z-11.6-1.2*np.cos(X*.16)-w)/8))*3
    hole=np.sqrt((X/8.4)**2+((Z-.5)/8.2)**2)-1; d=np.maximum(body,-hole*6); tal=np.sqrt(((np.abs(X)-13)/6.5)**2+(Y/5.5)**2)-1+Z/3.4; d=np.minimum(d,tal*1.6); return d-.17*strata(Zs*.8)-.62*fbm(X*.3,Y*.3,Z*.16,4)-.25*ridge(X*.35,Y*.35,Z*.05,2)
field('arch',arch,(-21,-7.5,-1.5),(21,7.5,16),(168,64,74),.28)
def boulder(sd,ell,bl):
    def f(X,Y,Z):
        x,y,z=X/ell[0],Y/ell[1],Z/ell[2]; p=2+bl; d=(np.abs(x)**p+np.abs(y)**p+np.abs(z)**p)**(1/p)-.86
        return d+.17*fbm(X*.9+sd,Y*.9,Z*.9,3)+.05*strata(Z*4+sd+X*.3)+.05*ridge(X*1.7+sd,Y*1.7,Z*1.2,3)
    return f
for i,(e,b) in enumerate([((1.25,.95,.80),1.6),((.95,1.05,1.05),1.0),((1.55,.9,.62),2.4)]): field('boulder_%s'%'abc'[i],boulder(i*5.1+2,e,b),(-1.9,-1.5,-1.4),(1.9,1.5,1.4),(64,52,48),.42)
if len(sys.argv)<2:
    x=0
    for o in OUT: d=o.dimensions.x; o.location=(x+d/2,0,0); x+=d+2
    print([(o.name,tris(o)) for o in OUT],x)
    shots('/tmp/rock',{'a':(110,-190,45),'b':(x-75,-60,12),'c':(x-14,-13,4)},(1000,460),16,0,None,40,(130,0,25)) if 0 else None
    shots('/tmp/rockA',{'x':(120,-230,50)},(1200,460),16,0,None,40,(150,0,22)); shots('/tmp/rockB',{'x':(x-60,-62,10)},(1200,460),16,0,None,40,(x-55,0,5)); shots('/tmp/rockC',{'x':(x-8,-10,2.6)},(1200,460),16,0,None,40,(x-6.5,0,.5))
else:
    for o in OUT:
        for q in OUT: q.hide_render=q is not o
        bake_ao([o],-.75 if o.name.startswith('boulder') else 0,64,6 if o.dimensions.z>6 else 1.2)
    ex=[]
    for o in OUT:
        ex.append(o); o.hide_render=False
        c=o.copy(); c.data=o.data.copy(); link(c); c.name=o.name+'_lod'; m=c.modifiers.new('d','DECIMATE'); m.ratio=.11 if o.name.startswith('mesa') else .22; apply(c); ex.append(c)
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in ex: o.location=(0,0,0); o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=sys.argv[2],use_selection=True,export_format='GLB',export_apply=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_yup=True,export_texcoords=False,export_animations=False)
