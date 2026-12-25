from lib import *
import numpy as np
reset()
COL.update({'cactus':(.16,.27,.10),'spine':(.75,.68,.5),'trunk':(.35,.27,.2),'frond':(.2,.3,.08),'bone':(.8,.74,.62),'horn':(.3,.24,.18),'canvas':(.62,.52,.38),'canvas2':(.2,.07,.05),'wood':(.35,.24,.15),'mud':(.62,.45,.30),'rope':(.5,.42,.3),'drum':(.12,.25,.3),'banner':(.8,.2,.1),'steel':(.6,.6,.62),'light':(1,.95,.8),'post':(.9,.9,.88),'rubber':(.03,.03,.03),'fruit':(.5,.2,.05)})
random.seed(5); OUT=[]
def uvtube(pts,rad,m,seg,name,ribs=0,depth=.0,vscale=1.0,cap=True,twist=0,rfun=None):
    P=[V(p) for p in pts]; bm=bmesh.new(); uv=bm.loops.layers.uv.new('UVMap'); rings=[]; N=len(P); prev=None; L=[0]
    for i in range(1,N): L.append(L[-1]+(P[i]-P[i-1]).length)
    for i,p in enumerate(P):
        t=(P[min(i+1,N-1)]-P[max(i-1,0)]).normalized()
        if prev is None:
            up=V((1,0,0)) if abs(t.x)<.9 else V((0,1,0)); u=t.cross(up).normalized()
        else: u=(prev-t*prev.dot(t)).normalized()
        prev=u; w=t.cross(u); r=rad[i]; R=[]
        for k in range(seg+1):
            a=2*math.pi*k/seg+twist*L[i]; rr=r
            if ribs: 
                c=abs(math.cos(ribs*(2*math.pi*k/seg)/2)); rr=r*(1-depth*(1-c)**1.3)
            if rfun: rr*=rfun(a,L[i])
            R.append(p+(u*math.cos(a)+w*math.sin(a))*rr)
        rings.append(R)
    vs=[[bm.verts.new(q) for q in R[:-1]] for R in rings]
    for i in range(N-1):
        for k in range(seg):
            f=bm.faces.new((vs[i][k],vs[i][(k+1)%seg],vs[i+1][(k+1)%seg],vs[i+1][k]))
            for l,(a,b) in zip(f.loops,((k,i),(k+1,i),(k+1,i+1),(k,i+1))): l[uv].uv=(a/seg,L[b]*vscale)
    if cap: 
        try: bm.faces.new(vs[0][::-1]); bm.faces.new(vs[-1])
        except: pass
    return fin(bm,name,m),rings
# ---------- saguaro
def saguaro(name,H,arms,R=.30,seedv=1):
    rnd=random.Random(seedv); ribs=16; seg=ribs*2; parts=[]; spb=bmesh.new()
    def limb(path,r0,taper=.9):
        P=smoothpath(path,4); n=len(P); L=[0]
        for i in range(1,n): L.append(L[-1]+(P[i]-P[i-1]).length)
        T=L[-1]; rad=[]
        for l in L:
            t=l/T; e=max(0,(l-(T-r0*1.15))/(r0*1.15)); rad.append(r0*(.86+.14*math.sin(min(1,t*1.6)*math.pi))*math.sqrt(max(.0006,1-e*e)))
        # finer end
        Q=[];RR=[]
        for i in range(n): Q.append(P[i]);RR.append(rad[i])
        last=P[-1]; d=(P[-1]-P[-2]).normalized()
        o,rings=uvtube(Q,RR,'cactus',seg,'limb',ribs,.17); parts.append(o)
        # areoles
        s=.0; step=.12; i=0
        while s<T-.03:
            while i<n-2 and L[i+1]<s: i+=1
            f=(s-L[i])/max(1e-6,L[i+1]-L[i]); c=P[i].lerp(P[i+1],f); 
            for k in range(ribs):
                a=rings[i][k*2].lerp(rings[i+1][k*2],f); a=a+V((0,0,0)); nrm=(a-c).normalized(); ax=(P[i+1]-P[i]).normalized(); tn=nrm.cross(ax)
                for j in range(4):
                    ang=rnd.uniform(0,6.28); dr=(nrm*rnd.uniform(.35,1)+(ax*math.sin(ang)+tn*math.cos(ang))*.9).normalized(); ln=rnd.uniform(.03,.06); sd=dr.cross(nrm+V((.01,.02,.03))).normalized()*.0022
                    spb.faces.new((spb.verts.new(a+sd),spb.verts.new(a-sd),spb.verts.new(a+dr*ln)))
            s+=step*rnd.uniform(.9,1.1)
    n=9; limb([(math.sin(i*.8+seedv)*.03*i/n,math.cos(i*.7)*.03*i/n,H*i/n-.15) for i in range(n)]+[(0.02,0.02,H-.12),(0.02,.02,H-.03),(0.02,.02,H)],R)
    for az,z0,out,up,r in arms:
        c,s=math.cos(az),math.sin(az); limb([(c*R*.4,s*R*.4,z0),(c*(R+out*.45),s*(R+out*.45),z0+.02),(c*(R+out*.9),s*(R+out*.9),z0+.16),(c*(R+out),s*(R+out),z0+.55),(c*(R+out*.98),s*(R+out*.98),z0+up*.6),(c*(R+out*.96),s*(R+out*.96),z0+up-.08),(c*(R+out*.96),s*(R+out*.96),z0+up)],r)
    sp=fin(spb,'sp','spine',False); parts.append(sp); o=join(parts,name); OUT.append(o); return o
saguaro('cactus_a',5.6,[(.4,1.9,.62,2.3,.19),(3.4,2.5,.58,1.6,.17),(2.2,3.0,.5,1.1,.15)],.31,1)
saguaro('cactus_b',4.3,[(1.2,1.6,.6,1.9,.18)],.29,2)
saguaro('cactus_c',6.4,[(.2,2.2,.68,2.9,.20),(2.1,2.7,.6,2.2,.18),(3.7,1.9,.62,1.7,.18),(5.0,3.2,.5,1.4,.15)],.34,3)
# barrel cactus cluster
def barrel(name):
    parts=[]; spb=bmesh.new(); rnd=random.Random(9)
    for (x,y,r,h) in [(0,0,.30,.52),(.46,.12,.20,.32),(-.28,.38,.17,.26)]:
        P=[V((x,y,-.05+h*1.05*i/12)) for i in range(13)]; rad=[max(.02,r*math.sqrt(max(0,1-((i/12-.42)/.60)**2))) for i in range(13)]; o,rings=uvtube(P,rad,'cactus',22*2,'b',22,.22); parts.append(o)
        for i in range(2,13):
            for k in range(22):
                a=rings[i][k*2]; nrm=(a-P[i]).normalized(); 
                for j in range(5):
                    dr=(nrm+V((rnd.uniform(-1,1),rnd.uniform(-1,1),rnd.uniform(-.6,1)))*.9).normalized(); ln=rnd.uniform(.04,.08); sd=dr.cross(V((.3,.5,.8))).normalized()*.002; spb.faces.new((spb.verts.new(a+sd),spb.verts.new(a-sd),spb.verts.new(a+dr*ln)))
    parts.append(fin(spb,'sp','spine',False)); OUT.append(join(parts,name))
barrel('barrel')
# prickly pear
def pear(name):
    rnd=random.Random(4); parts=[]; spb=bmesh.new()
    def pad(base,az,tilt,s,depth):
        M=Matrix.Translation(base)@Euler((0,0,az)).to_matrix().to_4x4()@Euler((0,tilt,0)).to_matrix().to_4x4()
        bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=12,v_segments=8,radius=1)
        for v in bm.verts: z=v.co.z; v.co=V((v.co.x*.055*s*3.2*.35,v.co.y*.17*s*3.2*.35*(1+.18*z),(z*.5+.5)*.38*s))
        uvl=bm.loops.layers.uv.new('UVMap')
        for f in bm.faces:
            for l in f.loops: l[uvl].uv=(l.vert.co.y*3,l.vert.co.z*3)
        for i in range(60):
            y=rnd.uniform(-1,1);z=rnd.uniform(.05,.97); 
            if y*y+(2*z-1)**2>.95: continue
            sx=rnd.choice((-1,1)); th=math.sqrt(max(0,1-y*y-(2*z-1)**2)); a=V((sx*th*.0616*s,y*.19*s,z*.38*s)); 
            for j in range(4): dr=V((sx*rnd.uniform(.4,1),rnd.uniform(-.7,.7),rnd.uniform(-.5,.8))).normalized(); sd=V((0,.0018,.0012)); spb.faces.new([spb.verts.new(M@q) for q in (a+sd,a-sd,a+dr*rnd.uniform(.025,.05))])
        bmesh.ops.transform(bm,matrix=M,verts=bm.verts); parts.append(fin(bm,'pad','cactus'))
        if depth>0:
            for k in range(rnd.choice((1,2,2,3))): t=rnd.uniform(-.8,.8); pad(M@V((0,t*.14*s,.36*s-abs(t)*.05)),az+rnd.uniform(-.9,.9),tilt*.4+rnd.uniform(-.5,.5),s*rnd.uniform(.75,.95),depth-1)
    for k in range(6): a=k*1.05; pad(V((math.cos(a)*.18,math.sin(a)*.18,-.04)),a+rnd.uniform(-.4,.4),rnd.uniform(.1,.6),1.15,2)
    parts.append(fin(spb,'sp','spine',False)); OUT.append(join(parts,name))
pear('pear')
# ---------- palms (textured)
def palm(name,H,lean,sd,nf=30,lite=False):
    rnd=random.Random(sd); parts=[]; n=26; P=[];R=[]
    for i in range(n+1):
        t=i/n; P.append(V((lean*t*t,0.12*math.sin(t*3+sd),H*t-.3))); R.append((.30-.10*t+.16*math.exp(-t*14)+(.06 if t>.93 else 0))*(1+.05*(i%2)))
    tr,_=uvtube(P[::4]+[P[-1]] if lite else P,R[::4]+[R[-1]] if lite else R,'trunk',7 if lite else 20,'tr',vscale=.55,rfun=lambda a,l:1+.03*math.sin(a*7+l*9)); parts.append(tr); top=P[-1]
    # cut-off frond boots near the crown
    for i in range(0 if lite else 40):
        t=rnd.uniform(.78,.99); k=int(t*n); a=i*2.4; c=P[k]; d=V((math.cos(a),math.sin(a),.7)).normalized(); parts.append(box(c+d*(R[k]+.04),(.05,.09,.22),'trunk',.012,(rnd.uniform(-.2,.2),.6,a)))
    def frond(az,el,L,wid,droop,m):
        bm=bmesh.new(); uv=bm.loops.layers.uv.new('UVMap'); n=4 if lite else 9; c,s=math.cos(az),math.sin(az); p=top+V((c*.12,s*.12,.05)); ang=el; rows=[]; tw=rnd.uniform(-.25,.25)
        for i in range(n+1):
            t=i/n; d=V((c*math.cos(ang),s*math.cos(ang),math.sin(ang))); side=V((-s,c,0)); up=side.cross(d)*-1; up=d.cross(side)*-1 if up.z<0 else up
            w=wid*(1.0)*.5; fold=.42*(1-.3*t); a=side*math.cos(fold+tw*t)-up*math.sin(fold)*1.0; b=side*-1*math.cos(fold-tw*t)-up*math.sin(fold)
            rows.append((bm.verts.new(p+a*w),bm.verts.new(p),bm.verts.new(p+b*w),t)); p=p+d*(L/n); ang-=droop/n*(1+.9*t)
        for i in range(n):
            A=rows[i];B=rows[i+1]
            for (q,ua,ub) in ((0,0,.5),(1,.5,1)):
                f=bm.faces.new((A[q],A[q+1],B[q+1],B[q]))
                for l,u in zip(f.loops,((ua,A[3]),(ub,A[3]),(ub,B[3]),(ua,B[3]))): l[uv].uv=(u[0],u[1]*.98+.01)
        return fin(bm,'fr',m)
    for i in range(nf):
        t=i/nf; parts.append(frond(i*2.39996+rnd.uniform(-.2,.2),1.25-1.45*t+rnd.uniform(-.1,.1),rnd.uniform(3.1,3.9)*(1 if t>.15 else .8),1.15,1.0+.75*t,'frond'))
    for i in range(16): parts.append(frond(i*2.39996+1,-.75-rnd.uniform(0,.45),rnd.uniform(2.0,2.8),.9,.55,'deadfrond'))
    # dates
    for i in range(0 if lite else 5):
        a=i*1.3+.4; b=top+V((math.cos(a)*.45,math.sin(a)*.45,-.35)); parts.append(tube(smoothpath([top,top+V((math.cos(a)*.4,math.sin(a)*.4,.1)),b],4),.018,'fruit','st',6))
        for j in range(26): parts.append(ball(b+V((rnd.gauss(0,.08),rnd.gauss(0,.08),rnd.uniform(-.45,.05))),(.028,.028,.04),'fruit',1))
    for o in parts:
        if not o.data.uv_layers: o.data.uv_layers.new(name='UVMap')
        o.data.uv_layers[0].name='UVMap'
    OUT.append(join(parts,name))
palm('palm_a',8.2,1.3,1); palm('palm_b',6.2,-1.9,2,26); palm('palm_c',10.0,.5,3,32)
palm('palm_a_lod',8.2,1.3,1,30,True); palm('palm_b_lod',6.2,-1.9,2,26,True); palm('palm_c_lod',10.0,.5,3,32,True)
# ---------- shrub cards (textured by shrub atlas) : a dome of crossed, leaning cards
def cards(name,n,w,h,lean,m,ring=.18,seedv=3,cells=1):
    rnd=random.Random(seedv); bm=bmesh.new(); uv=bm.loops.layers.uv.new('UVMap')
    for i in range(n):
        a=i*2.39996; r=ring*math.sqrt((i+.5)/n); c=V((math.cos(a)*r,math.sin(a)*r,-.03)); face=a+rnd.uniform(-.6,.6); s=V((-math.sin(face),math.cos(face),0)); o=V((math.cos(a),math.sin(a),0)); L=lean*(i/max(1,n-1)); k=rnd.uniform(.8,1.1); cell=rnd.randrange(cells)
        g=[]
        for j in range(4):
            t=j/3; p=c+(V((0,0,1))*math.cos(L*t*1.2)+o*math.sin(L*(.4+t*.8)))*h*k*t; g.append((bm.verts.new(p-s*w*.5*k),bm.verts.new(p+s*w*.5*k),t))
        fl=rnd.random()<.5
        for j in range(3):
            f=bm.faces.new((g[j][0],g[j][1],g[j+1][1],g[j+1][0])); 
            for l,(u,v) in zip(f.loops,((0,g[j][2]),(1,g[j][2]),(1,g[j+1][2]),(0,g[j+1][2]))): u=1-u if fl else u; l[uv].uv=((cell+u)/cells,v)
    OUT.append(fin(bm,name,m))
cards('sage',11,1.5,1.05,1.0,'sage',.28,3,2); cards('tuft',7,.75,.62,.8,'grass',.10,5); cards('reeds',9,1.1,1.9,.32,'reeds',.35,6)
# ---------- skull from a distance field
from skimage import measure
def sdf_mesh(f,lo,hi,res,m,name):
    ax=[np.linspace(lo[i],hi[i],res[i]) for i in range(3)]; X,Y,Z=np.meshgrid(*ax,indexing='ij'); D=f(X,Y,Z); v,fc,_,_=measure.marching_cubes(D,0,spacing=tuple(a[1]-a[0] for a in ax)); v+=np.array(lo); me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],fc[:,::-1].tolist()); me.materials.append(mat(m)); 
    for p in me.polygons: p.use_smooth=True
    return link(bpy.data.objects.new(name,me))
def el(X,Y,Z,c,r): 
    k=np.sqrt(((X-c[0])/r[0])**2+((Y-c[1])/r[1])**2+((Z-c[2])/r[2])**2); return (k-1)*min(r)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def cap3(X,Y,Z,a,b,ra,rb):
    a=np.array(a);b=np.array(b); d=b-a; t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/d.dot(d),0,1); return np.sqrt((X-a[0]-d[0]*t)**2+(Y-a[1]-d[1]*t)**2+(Z-a[2]-d[2]*t)**2)-(ra+(rb-ra)*t)
def skull(X,Y,Z):
    Ya=np.abs(Y); d=el(X,Y,Z,(-.16,0,.17),(.17,.13,.12)); d=smin(d,cap3(X,Y,Z,(-.06,0,.18),(.34,0,.10),.095,.055),.07); d=smin(d,el(X,Y,Z,(.38,0,.085),(.085,.075,.05)),.04); d=smin(d,cap3(X,Ya,Z,(-.02,.11,.13),(-.2,.13,.10),.03,.025),.03); d=smin(d,cap3(X,Ya,Z,(-.03,.10,.19),(-.10,.135,.21),.035,.03),.03)
    d=smin(d,cap3(X,Ya,Z,(.05,.07,.09),(.36,.045,.045),.03,.022),.03)
    d=smax(d,-el(X,Ya,Z,(-.045,.135,.165),(.055,.05,.045)),.012); d=smax(d,-el(X,Ya,Z,(.36,.026,.13),(.085,.018,.045)),.01); d=smax(d,-el(X,Ya,Z,(-.16,.13,.12),(.06,.04,.035)),.01)
    return d+.0025*np.sin(X*70+Z*40)*np.sin(Y*60)
sk=sdf_mesh(skull,(-.40,-.24,-.03),(.52,.24,.36),(110,64,56),'bone','skull')
hs=[]
for s in (-1,1): hs.append(tube(smoothpath([(-.20,s*.10,.23),(-.22,s*.26,.25),(-.18,s*.48,.27),(-.06,s*.66,.36),(.02,s*.70,.52)],6),.04,'horn','horn',12,radii=[.040-.0014*i for i in range(25)]))
m=sk.modifiers.new('d','DECIMATE'); m.ratio=.35; apply(sk); OUT.append(join([sk]+hs,'skull'))
# ---------- trackside
def tyrestack():
    prof=[(.20,-.09),(.215,-.10),(.30,-.105),(.335,-.085),(.345,-.05),(.345,.05),(.335,.085),(.30,.105),(.215,.10),(.20,.09)]; o=[]; r=random.Random(2)
    for i in range(3): o.append(revolve(prof,'rubber' if i!=1 else 'post',30,'ty','z',(r.uniform(-.03,.03),r.uniform(-.03,.03),.10+i*.205),closed=True)); 
    return join(o,'tyres')
OUT.append(tyrestack())
OUT.append(join([cyl((0,0,-.3),(0,0,1.0),.042,'post',14),cyl((0,0,.70),(0,0,.90),.0435,'band',14),cyl((0,0,.93),(0,0,1.02),.045,'dark',14,.008),box((0.044,0,.80),(.004,.045,.12),'reflect',.001),box((-0.044,0,.80),(.004,.045,.12),'reflect',.001)],'marker'))
def drum(): return join([revolve([(0,.88),(.27,.88),(.275,.90),(.29,.90),(.29,.60),(.302,.59),(.302,.575),(.29,.565),(.29,.32),(.302,.31),(.302,.295),(.29,.285),(.29,0),(0,0)],'drum',30,'d','z'),cyl((.15,.05,.88),(.15,.05,.90),.035,'steel',12)],'drum')
OUT.append(drum())
def crate():
    o=[box((0,0,.4),(.96,.96,.76),'wood',.006)]; 
    for s in (-1,1):
        for z in (.06,.74): o+=[box((0,s*.495,z),(1.02,.03,.11),'wood',.006),box((s*.495,0,z),(.03,1.02,.11),'wood',.006)]
        for t in (-1,1): o+=[box((t*.455,s*.495,.4),(.10,.032,.6),'wood',.006),box((s*.495,t*.455,.4),(.032,.10,.6),'wood',.006)]
        o.append(box((0,s*.494,.4),(.09,.026,.86),'wood',.005,(0,.86,0)))
    o.append(box((0,0,.795),(1.0,1.0,.03),'wood',.006)); return join(o,'crate')
OUT.append(crate())
# start gantry: span along y, 24 m between legs; banner has uv
def gantry(half):
    o=[]
    for s in (-1,1):
        for dx in (-.28,.28):
            for dy in (-.28,.28): o.append(tube([(dx,s*half+dy,-.6),(dx,s*half+dy,6.5)],.036,'steel','leg',10))
        z=0
        for z in range(0,8):
            z0=z*.8; 
            for a,b in (((-.28,-.28),(.28,-.28)),((.28,-.28),(.28,.28)),((.28,.28),(-.28,.28)),((-.28,.28),(-.28,-.28))):
                o+=[tube([(a[0],s*half+a[1],z0),(b[0],s*half+b[1],z0)],.016,'steel','r',6),tube([(a[0],s*half+a[1],z0),(b[0],s*half+b[1],z0+.8)],.014,'steel','r',6)]
        o.append(box((0,s*half,.12),(1.3,1.3,.5),'concrete',.06))
        o.append(tube(smoothpath([(0,s*half,6.45),(0,s*(half+1.6),3.2),(0,s*(half+3.4),0)],3),.008,'dark','guy',5))
    L=half+.28
    for dx in (-.28,.28):
        for z in (5.94,6.5): o.append(tube([(dx,-L,z),(dx,L,z)],.036,'steel','ch',10))
    n=int(2*L/.8); 
    for i in range(n):
        y0=-L+2*L*i/n; y1=-L+2*L*(i+1)/n
        for dx in (-.28,.28): o.append(tube([(dx,y0,5.94),(dx,y1,6.5)] if i%2 else [(dx,y0,6.5),(dx,y1,5.94)],.014,'steel','r',6))
        o+=[tube([(-.28,y0,6.5),(.28,y0,6.5)],.014,'steel','r',6),tube([(-.28,y0,5.94),(.28,y0,5.94)],.014,'steel','r',6)]
    for i in range(8): 
        y=(-.875+i*.25)*half; o+=[box((-.38,y,5.86),(.14,.30,.20),'dark',.02,(0,.5,0)),box((-.447,y,5.822),(.01,.26,.16),'light',.002,(0,.5,0))]
    g=join(o,'gantry'); OUT.append(g)
    bm=bmesh.new(); uv=bm.loops.layers.uv.new('UVMap'); w=half*.86; N=40
    for side in (-1,1):
        rows=[]
        for i in range(N+1):
            t=i/N; y=(-w+2*w*t); sag=.05*math.sin(t*math.pi*9)+.03*math.sin(t*23); rows.append((bm.verts.new((side*(.34+sag*.5),y,5.90-.02*math.sin(t*math.pi*8)**2)),bm.verts.new((side*(.40+sag),y,4.28+.05*math.sin(t*math.pi*8)**2)),t))
        for i in range(N):
            A=rows[i];B=rows[i+1]; f=bm.faces.new((A[1],B[1],B[0],A[0]) if side<0 else (B[1],A[1],A[0],B[0])); 
            for l in f.loops:
                r=A if l.vert in A[:2] else B; u=r[2] if side>0 else 1-r[2]; l[uv].uv=(u,1 if l.vert is r[0] else 0)
    b=fin(bm,'banner','banner'); OUT.append(b)
gantry(14.2)
# feather flag (uv), light tower, tent, awning, tool of the ruins
bm=bmesh.new(); uv=bm.loops.layers.uv.new('UVMap'); rows=[]
for i in range(15):
    t=i/14; z=.7+3.2*t; w=.62*(1 if t<.78 else math.sqrt(max(0,1-((t-.78)/.22)**2))*.97+.03); bend=.10*t*t; rows.append((bm.verts.new((0+bend,0,z)),bm.verts.new((w*.5+bend,.05*math.sin(t*5),z)),bm.verts.new((w+bend,.03*math.sin(t*7+1),z)),t))
for A,B in zip(rows,rows[1:]):
    for q in (0,1):
        f=bm.faces.new((A[q],A[q+1],B[q+1],B[q]))
        for l,u in zip(f.loops,((q*.5,A[3]),(q*.5+.5,A[3]),(q*.5+.5,B[3]),(q*.5,B[3]))): l[uv].uv=u
fl=fin(bm,'fl','flagcloth'); po=tube(smoothpath([(0,0,-.2),(0,0,1.8),(.10,0,3.9),(.3,0,4.05)],5),.018,'steel','po',8); po.data.uv_layers.new(name='UVMap'); OUT.append(join([fl,po],'flag'))
def tower():
    o=[box((0,0,.35),(1.5,1.0,.6),'drum',.05),tube([(0,0,.6),(0,0,7.2)],.055,'steel','m',12),tube([(0,-1.0,7.2),(0,1.0,7.2)],.035,'steel','m',10)]
    for y in (-.8,-.27,.27,.8): o+=[box((.12,y,7.25),(.14,.42,.34),'dark',.03,(0,.45,0)),box((.192,y,7.215),(.012,.38,.30),'light',.003,(0,.45,0))]
    for a in range(4): o.append(tube([(0,0,.3),(math.cos(a*1.57+.78)*1.3,math.sin(a*1.57+.78)*1.1,.02)],.03,'steel','s',8))
    return join(o,'tower')
OUT.append(tower())
def tent():   # low black goat-hair tent
    o=[]; nx,ny=7,5; X=[-5.0,-3.0,-1.5,0,1.5,3.0,5.0]; Y=[-2.6,-1.3,0,1.3,2.6]; H=[[.75,1.75,1.15,1.8,1.15,1.75,.75],[1.0,1.9,1.45,1.95,1.45,1.9,1.0],[1.15,3.0,1.75,3.1,1.75,3.0,1.15],[.85,1.7,1.35,1.75,1.35,1.7,.85],[.25,.75,.5,.8,.5,.75,.25]]
    top=panel([[(X[i],Y[j],H[j][i]) for i in range(nx)] for j in range(ny)],'canvas2','tt',2,.02); o.append(top)
    back=panel([[(X[i],2.6+.12*math.sin(i*2),H[4][i]) for i in range(nx)],[(X[i],2.95,-.1) for i in range(nx)]],'canvas2','tb',2,.02); o.append(back)
    for s in (-1,1): o.append(panel([[(s*5.0,Y[j],H[j][0]) for j in range(ny)],[(s*5.3,Y[j],-.1) for j in range(ny)]],'canvas','ts',2,.02))
    for x in (-3.0,0,3.0):
        o.append(tube([(x,0,0),(x,0,2.62)],.05,'wood','p',8)); o.append(tube([(x,-2.6,0),(x,-2.6,1.62)],.04,'wood','p',8))
    for x in (-5.0,-3.0,0,3.0,5.0): o.append(tube([(x,-2.6,1.55 if abs(x)<4 else .75),(x*1.08,-5.0,-.05)],.012,'rope','r',5))
    for k in range(3): o.append(box((-2+k*1.6,.9,.10),(1.4,1.6,.12),['canvas','paint2','canvas'][k],.05))
    return join(o,'tent')
OUT.append(tent())
def canopy():
    o=[]; 
    for sx in (-1,1):
        for sy in (-1,1): o.append(tube([(sx*1.95,sy*1.45,0),(sx*1.95,sy*1.45,2.25)],.026,'steel','p',8))
    rows=[]
    for j in range(7):
        t=j/6*2-1; r=[]
        for i in range(7):
            u=i/6*2-1; d=max(abs(u),abs(t)); r.append((u*2.05,t*1.55,2.25+.85*(1-d)**.9-.06*(abs(u)*abs(t))))
        rows.append(r)
    o.append(panel(rows,'banner2','roof',1,.01))
    for s in (-1,1): o+=[panel([[(-2.05,s*1.55,2.26),(0,s*1.56,2.25),(2.05,s*1.55,2.26)],[(-2.06,s*1.57,1.98),(0,s*1.58,1.98),(2.06,s*1.57,1.98)]],'post','val',0,.008),panel([[(s*2.05,-1.55,2.26),(s*2.06,0,2.25),(s*2.05,1.55,2.26)],[(s*2.07,-1.56,1.98),(s*2.08,0,1.98),(s*2.07,1.56,1.98)]],'post','val',0,.008)]
    o+=[box((0,.6,.74),(2.4,.7,.04),'wood',.008)]+[tube([(x,y,0),(x,y,.73)],.018,'steel','l',6) for x in (-1.1,1.1) for y in (.32,.88)]
    o+=[box((-.6,.6,.90),(.42,.30,.28),'paint2',.03),box((.3,.62,.86),(.5,.34,.2),'dark',.03),cyl((.9,.6,.76),(.9,.6,1.02),.09,'paint',16)]
    return join(o,'canopy')
OUT.append(canopy())
# mud-brick ruins
def ruin(name,segs,h,sd,arch_at=None):
    rnd=random.Random(sd); o=[]
    for (x0,y0,x1,y1) in segs:
        L=math.hypot(x1-x0,y1-y0); n=max(2,int(L/.35)); a=math.atan2(y1-y0,x1-x0); bm=bmesh.new(); T=.55; rowsz=9; ph=rnd.uniform(0,9)
        Hs=[h*(.45+.55*abs(math.sin(i*.33+ph))**.7)*(1-.25*rnd.random()*(i%3==0)) for i in range(n+1)]; g=[]
        for i in range(n+1):
            t=i/n; ring=[]
            for side in (-1,1):
                for j in range(rowsz):
                    v=j/(rowsz-1); z=Hs[i]*v-.4*(1-v); th=T*(1.15-.45*v)+rnd.uniform(-.03,.03); ring.append(bm.verts.new((x0+(x1-x0)*t-math.sin(a)*side*th*.5+rnd.uniform(-.03,.03),y0+(y1-y0)*t+math.cos(a)*side*th*.5+rnd.uniform(-.03,.03),z)))
            g.append(ring)
        for i in range(n):
            for j in range(rowsz-1):
                bm.faces.new((g[i][j],g[i+1][j],g[i+1][j+1],g[i][j+1])); q=rowsz; bm.faces.new((g[i][q+j],g[i][q+j+1],g[i+1][q+j+1],g[i+1][q+j]))
            bm.faces.new((g[i][rowsz-1],g[i+1][rowsz-1],g[i+1][2*rowsz-1],g[i][2*rowsz-1]))
        for i in (0,n):
            for j in range(rowsz-1): bm.faces.new((g[i][j],g[i][j+1],g[i][rowsz+j+1],g[i][rowsz+j]))
        bmesh.ops.recalc_face_normals(bm,faces=bm.faces); w=fin(bm,'w','mud'); subsurf(w,1); o.append(w)
    r=join(o,name); 
    # openings
    for (x,y,az,w,hh) in (arch_at or []):
        c=box((x,y,hh*.4),(w,1.6,hh*.8),'mud',0,(0,0,az)); boolean(r,c); c=cyl((x+math.sin(az)*.8,y-math.cos(az)*.8,hh*.8),(x-math.sin(az)*.8,y+math.cos(az)*.8,hh*.8),w*.5,'mud',28); boolean(r,c)
    sharp(r,40); OUT.append(r)
ruin('ruin_a',[(-5,-4,5,-4),(5,-4,5,4),(5,4,-1,4),(-5,-4,-5,1)],3.8,3,[(0,-4,0,1.5,2.3),(5,0,math.pi/2,1.2,1.9)])
ruin('ruin_b',[(-3,0,3,0),(3,0,3,3.5)],2.8,8,[(-.4,0,0,1.2,1.9)])
def koubba():  # small domed shrine
    o=[box((0,0,1.5),(4.2,4.2,3.2),'plaster',.10),revolve([(0,5.15),(.5,5.08),(1.05,4.82),(1.5,4.35),(1.72,3.7),(1.74,3.05)],'plaster',40,'dome','z')]
    for sx in (-1,1):
        for sy in (-1,1): o.append(cyl((sx*1.95,sy*1.95,3.05),(sx*1.95,sy*1.95,3.65),.16,'plaster',4,r2=.02))
    o.append(cyl((0,0,5.1),(0,0,5.75),.03,'steel',8)); r=join(o,'koubba'); c=box((0,-2.1,.9),(1.1,.7,1.8),'dark',0); boolean(r,c); c=cyl((0,-2.45,1.8),(0,-1.75,1.8),.55,'dark',28); boolean(r,c); sharp(r,40); OUT.append(r)
koubba()
if len(sys.argv)<2:
    x=0; 
    for o in OUT:
        d=max(o.dimensions.x,1.2); o.location=(x+d/2 if o.name not in('gantry','banner') else 0,0 if o.name not in('gantry','banner') else 24,0); x+=0 if o.name in('gantry','banner') else d+.8
    print([ (o.name,tris(o)) for o in OUT]); print('row',x)
    for m,c in {'frond':(.16,.25,.06),'deadfrond':(.35,.25,.12),'sage':(.3,.33,.22),'grass':(.5,.42,.25),'reeds':(.3,.35,.1),'plaster':(.85,.8,.7),'concrete':(.5,.48,.45),'flagcloth':(.8,.2,.1),'banner2':(.8,.25,.1),'band':(.8,.2,.1),'reflect':(.9,.5,.1)}.items(): mat(m).node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*c,1)
    v={}; k=0; cx=0
    for i in range(4): cx=x*(i+.5)/4; v[str(i)]=((cx,-x/4*1.35,4.2),(cx,0,2.6))
    sc=bpy.context.scene
    for a,(p,t) in v.items(): shots('/tmp/prop'+a,{'x':p},(1000,460),16,0,None,40,t)
else:
    for o in OUT: 
        if o.name in('banner','sage','tuft','reeds','flag'): continue
        others=[q for q in OUT if q is not o]
        for q in others: q.hide_render=True
        o.hide_render=False
        bake_ao([o],0,32 if tris(o)>9000 else 64,1.5)
    for o in OUT: o.hide_render=False
    import json
    for x in bpy.context.selected_objects: x.select_set(False)
    # light versions for far away
    ex=[]
    for o in OUT:
        ex.append(o)
        if o.name.startswith(('cactus','barrel','pear')):
            c=o.copy(); c.data=o.data.copy(); link(c); c.name=o.name+'_lod'; bm=bmesh.new(); bm.from_mesh(c.data); si=[i for i,m in enumerate(c.data.materials) if m.name=='spine'][0]; bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index==si],context='FACES'); bm.to_mesh(c.data); bm.free(); m=c.modifiers.new('d','DECIMATE'); m.ratio=.3; apply(c); ex.append(c)
    for o in ex: o.location=(0,0,0); o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=sys.argv[2],use_selection=True,export_format='GLB',export_apply=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_yup=True,export_texcoords=True,export_animations=False)
