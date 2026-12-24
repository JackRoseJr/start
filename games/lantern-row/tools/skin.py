import cv2,gzip
from outfits import *
S=1024
def fwd(s):return 1.45*s-.45*s**3
_t=np.linspace(-1,1,4001);_f=fwd(_t)
def frame(m):
    e=m.eye0;return e[2]-.088,m.j['neck'][1]-.07,e[1]+.135   # axis z, bottom, top
def uvof(m,p):
    zc,y0,y1=frame(m);a=np.arctan2(p[...,0],p[...,2]-zc)/np.pi;return np.stack([.5+.5*fwd(a),(p[...,1]-y0)/(y1-y0)],-1)
def headskin(m,keep):
    q=m.quads[keep];uv=uvof(m,m.V[q]);arm=np.abs(m.V[q][:,:,0]).mean(1)>.2;uv[arm]=[.03,.12];cr=(uv[...,0].max(1)-uv[...,0].min(1)>.5);w=uv[...,0]<.5;uv[...,0]=np.where(cr[:,None]&w,uv[...,0]+1,uv[...,0]);uv[...,0]*=.5 # stored at half scale so wrapped u fits in 0..1
    key={};v=[];U=[];src=[];Fc=[]
    for a,b in zip(q,uv):
        r=[]
        for x,y in zip(a,b):
            k=(x,round(float(y[0]),5),round(float(y[1]),5))
            if k not in key:key[k]=len(v);v.append(m.V[x]);U.append(y);src.append(x)
            r.append(key[k])
        Fc.append(r[:3]);
        if r[3]!=r[2]:Fc.append([r[0],r[2],r[3]])
    src=np.array(src);m.layers.append(dict(mat='skin',v=np.array(v),n=m.vn[src],f=np.array(Fc),w=m.w[src],uv=np.array(U)));print(f'  skin: {len(v)} v {len(Fc)} f')
def lipset():
    d=json.load(gzip.open(R+'uv_layers/lips_solid.json.gz'));return d
def paint(m,o):
    zc,y0,y1=frame(m);u=(np.arange(S)+.5)/S;a=np.interp((u-.5)*2,_f,_t)*np.pi;vv=y1-(np.arange(S)+.5)/S*(y1-y0);A,Y=np.meshgrid(a,vv);D=np.stack([-np.sin(A),0*A,-np.cos(A)],-1).reshape(-1,3);O=np.stack([np.sin(A)*.4,Y,zc+np.cos(A)*.4],-1).reshape(-1,3)
    loc,ri,ti=m.tm.ray.intersects_location(O,D,multiple_hits=False);P=np.stack([np.sin(A)*.07,Y,zc+np.cos(A)*.07],-1).reshape(-1,3);T=np.full(S*S,-1);P[ri]=loc;T[ri]=ti;P=P.reshape(S,S,3);T=T.reshape(S,S)
    e=m.eye0;mo=m.mouth;x,y,z=P[...,0],P[...,1],P[...,2];ax=np.abs(x);ey,ex=e[1],e[0];front=sm(zc+.02,zc+.06,z);G=lambda cx,cy,rx,ry:np.exp(-((ax-cx)/rx)**2-((y-cy)/ry)**2)*front
    isl=np.zeros(len(m.quads),bool)
    for k in lipset():
        g,q=ALL[int(k)]
        if g=='body':isl[q]=1
    mo=m.mouth;print('  mouth',mo,m.mw,'eye',m.eye0)
    nq=len(m.quads);tq=np.concatenate([np.arange(nq),np.arange(nq)]);full=np.concatenate([m.quads[:,[0,1,2]],m.quads[:,[0,2,3]]]);ok=(full[:,0]!=full[:,1])&(full[:,1]!=full[:,2])&(full[:,0]!=full[:,2]);tq=tq[ok]
    lip=np.where(T>=0,isl[tq[T]],False).astype(np.float32);print('  lip faces',isl.sum());mh_=np.where(y>mo[1],.0112-.0022*np.exp(-(ax/.0035)**2),.0118);lip=cv2.GaussianBlur(lip,(0,0),2.)*sm(1.12,.9,np.hypot(ax/(m.mw+.002),(y-mo[1])/mh_)).astype(np.float32)
    sc=np.where(T>=0,m.scalp[T],False).astype(np.float32);sc=cv2.GaussianBlur(sc,(0,0),7);bd=np.where(T>=0,m.beardmask[T],False).astype(np.float32) if hasattr(m,'beardmask') else 0*x.astype(np.float32);bd=cv2.GaussianBlur(bd,(0,0),6)
    f1,f2,f3=fbm(P*22,4,1),fbm(P*110,3,5),fbm(P*600,2,9);c=np.ones((S,S,3))*np.array(o['base']);c*=(1+.16*(f1-.5)+.10*(f2-.5)+.07*(f3-.5))[...,None]
    red=.85*G(.040,ey-.040,.024,.020)+.7*G(0,mo[1]+.036,.015,.014)+.45*G(.0,mo[1]-.036,.018,.012)+.45*np.exp(-((ax-.080)/.009)**2-((y-ey+.01)/.026)**2-((z-zc-.01)/.02)**2)+.35*G(ex,ey-.012,.018,.007);red*=.7+.6*f1
    c=c*(1+red[...,None]*np.array(o['blush']));c*=(1-o.get('eyeshade',.18)*(G(ex,ey+.006,.020,.010)+.8*G(ex*.8,ey-.013,.016,.007)))[...,None];c*=(1-.35*np.exp(-(((ax-ex)/.0165)**2+((y-ey-.003)/.0075)**2-1)**2*3)*front)[...,None]
    L=np.zeros((S,S));ln=lambda d,w:np.exp(-(d/w)**2);wr=o['age'];wob=(noise3(P*np.array([45,18,45]),3)-.5)
    if wr>0:
        for i in range(5):L=np.maximum(L,ln(y-(ey+.036+i*.0088)-.004*np.cos(ax*60)-wob*.006,.0011)*sm(.052,.03,ax)*(.65+.5*noise3(P*30,i))*front)
        for i in range(4):# crow's feet
            q=np.arctan2(y-ey+.002,ax-ex-.012);r_=np.hypot(y-ey+.002,ax-ex-.012);L=np.maximum(L,ln((q-(-.55+i*.36)-wob*.4)*r_,.0009)*sm(.005,.010,r_)*sm(.030,.018,r_)*(ax>ex+.012)*.85)
        ny=mo[1]+.036;t=np.clip((ny-y)/.044,0,1);L=np.maximum(L,ln(ax-(.0185+.0135*t**.8)-wob*.003,.0019)*sm(ny+.004,ny-.004,y)*sm(mo[1]-.014,mo[1]-.004,y)*1.1*front);L=np.maximum(L,ln(ax-.0072-wob*.003,.0011)*sm(ey+.002,ey+.010,y)*sm(ey+.034,ey+.02,y)*front*.9)
        for i in range(2):L=np.maximum(L,ln(np.hypot((ax-ex)*.62,(y-ey-.003))-(.0135+i*.0052)-wob*.002,.0010)*(y<ey-.004)*(np.abs(ax-ex)<.02)*.8*front)
        for i in range(3):L=np.maximum(L,ln(y-(m.j['neck'][1]+.035+i*.016)-wob*.012,.0013)*.7*(z>zc-.02)*sm(mo[1]-.070,mo[1]-.085,y))
        L*=wr
    c*=(1-.20*L)[...,None]
    lc=np.array(o['lip'])*(1+.22*(f2-.5)[...,None]);c=c*(1-lip[...,None]*.88)+lc*lip[...,None]*.88;seam=np.exp(-((y-mo[1]-.0004)/.0013)**2)*(ax<.024)*front;c*=(1-.55*seam)[...,None]
    if o.get('freck'):
        cs=noise3(P*430,21)*noise3(P*190,22);fr=sm(.50,.62,cs)*(G(.028,ey-.034,.026,.016)+.8*G(0,mo[1]+.042,.016,.012));c*=(1-.20*np.clip(fr,0,1))[...,None]
    if o.get('spots'):sp=sm(.70,.80,fbm(P*85,2,31))*sm(.4,.6,f1);c*=(1-.18*sp[...,None]*np.array([.5,1,1.3]))
    hc=np.array(o['hair']);k=(sc*o.get('scalpk',.8))[...,None];c=c*(1-k)+(hc*.55+c*.12)*k;k=(np.clip(bd,0,1)*.7)[...,None];c=c*(1-k)+(hc*.6)*k
    stb=o.get('stubble',0)*sm(mo[1]+.034,mo[1]+.018,y)*sm(zc-.0,zc+.03,z)*(.5+f3)*sm(mo[1]-.085,mo[1]-.055,y)*(1-lip);c=c*(1-stb[...,None]*.4)+np.array([.45,.46,.5])*stb[...,None]*.28
    ht=(f3-.5)*.00034+(noise3(P*1500,40)-.5)*.00016+(f2-.5)*.0004*(1+wr)-L*.0010-seam*.0006;ht-=lip*.00028*np.abs(np.sin(x*1700+3*f2))
    ht=cv2.GaussianBlur(ht.astype(np.float32),(0,0),.8);mpx=np.maximum(np.gradient(a)*.085,2e-5);dx=np.gradient(ht,axis=1)/mpx[None];dy=-np.gradient(ht,axis=0)/((y1-y0)/S);n=nrm(np.stack([-dx,-dy,np.ones_like(dx)],-1))
    im=(np.clip(c,0,1)*255).astype(np.uint8);cv2.imwrite(f'out/{m.name}-skin.jpg',im[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,88]);cv2.imwrite(f'out/{m.name}-skin-n.jpg',((n*.5+.5)*255).round().astype(np.uint8)[...,::-1],[cv2.IMWRITE_JPEG_QUALITY,86]);print('  skin maps',os.path.getsize(f'out/{m.name}-skin.jpg')//1024,os.path.getsize(f'out/{m.name}-skin-n.jpg')//1024)
LOOK={'wren':dict(base=(.545,.345,.235),blush=(.16,-.10,-.10),lip=(.52,.25,.21),age=0,freck=1,hair=(.10,.06,.05),scalpk=.95),
'tug':dict(base=(.83,.60,.485),blush=(.10,-.17,-.17),lip=(.70,.39,.34),age=.55,hair=(.50,.21,.09),scalpk=.9,eyeshade=.22),
'wright':dict(base=(.84,.67,.575),blush=(.07,-.15,-.13),lip=(.68,.44,.40),age=1.15,hair=(.86,.84,.80),scalpk=.35,spots=1,stubble=.5,eyeshade=.3)}
if __name__=='__main__':
    import outfits
    for n in sys.argv[1:]:
        m=Man(n,{'wren':.028,'tug':.034,'wright':.026}[n]);head_common(m)
        if n=='tug':
            src=open('outfits.py').read();
            c_=m.fc;e=m.eye0;mo=m.mouth;outfits.tugmask(m)
        paint(m,LOOK[n])
