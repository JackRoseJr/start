# Trees: grown branch by branch, leafed with cards cut from photographs and drawings. Produced by Jack Orville Rose Jr.
import numpy as np, json, struct, gzip, os, sys
from PIL import Image, ImageFilter
G='./games/';EZ='./work/dl/ez/package/src/lib/assets/';OUT=os.environ.get('OUT','./games/elk-river-bandit-4k/gfx/data/')
CELL=['pine','oak','ash','aspen','willow','cherry','palm','fern','ivy','olive','hemlock','twig','bamboo','maple','reed','needle']
def norm(v): v=np.asarray(v,float);return v/max(1e-9,np.linalg.norm(v))
def rot(v,ax,a): ax=norm(ax);v=np.asarray(v,float);return v*np.cos(a)+np.cross(ax,v)*np.sin(a)+ax*np.dot(ax,v)*(1-np.cos(a))
def fit(im,s=496,pad=8,bottom=True):
    im=im.convert('RGBA');bb=im.getchannel('A').point(lambda a:255*(a>30)).getbbox();im=im.crop(bb);w,h=im.size;k=s/max(w,h);im=im.resize((max(1,int(w*k)),max(1,int(h*k))),Image.LANCZOS);o=Image.new('RGBA',(512,512),(0,0,0,0));o.paste(im,((512-im.size[0])//2,512-pad-im.size[1]));return o
def bleed(o):   # colour spreads under the clear part so edges stay clean
    a=np.asarray(o).astype(np.float32);al=a[...,3:]/255;c=a[...,:3]*al;w=al.copy();r=c/np.maximum(w,1e-3);import cv2
    acc=c.copy();ww=w.copy()
    for s in(3,9,27,81): b=cv2.GaussianBlur(c,(0,0),s);k=cv2.GaussianBlur(w[...,0],(0,0),s)[...,None];m=ww<.02;acc=np.where(m,b,acc);ww=np.where(m,k,ww)
    r=acc/np.maximum(ww,1e-3);return Image.fromarray(np.dstack([np.clip(np.where(al>.02,a[...,:3],r),0,255),a[...,3]]).astype(np.uint8))
def leafshape(d,x,y,a,L,W,col,kind='leaf'):
    ca,sa=np.cos(a),np.sin(a);P=[]
    if kind=='maple':
        for t,r in((-2.6,.35),(-2.1,.55),(-1.75,.42),(-1.25,.85),(-.85,.52),(-.45,.80),(-.22,.66),(0,1.0),(.22,.66),(.45,.80),(.85,.52),(1.25,.85),(1.75,.42),(2.1,.55),(2.6,.35)): P.append((np.cos(t)*r*L*.62+L*.4,np.sin(t)*r*W*1.25))
    else:
        for t in np.linspace(0,1,9): P.append((t*L,W*np.sin(np.pi*t**.8)*.5))
        for t in np.linspace(1,0,9): P.append((t*L,-W*np.sin(np.pi*t**.8)*.5))
    q=[(x+px*ca-py*sa,y+px*sa+py*ca) for px,py in P];d.polygon(q,fill=col);d.line([(x,y),(x+L*.95*ca,y+L*.95*sa)],fill=tuple(int(c*.72) for c in col[:3])+(255,),width=max(1,int(W*.07)))
def drawn(kind):
    from PIL import ImageDraw
    S=2;im=Image.new('RGBA',(512*S,512*S),(0,0,0,0));d=ImageDraw.Draw(im);r=np.random.default_rng(dict(twig=3,bamboo=4,maple=5,reed=6)[kind]);B=S
    def br(x,y,a,L,w,lv):
        n=7;pts=[(x,y)]
        for i in range(n): a+=r.normal(0,.10);x+=np.cos(a)*L/n;y+=np.sin(a)*L/n;pts.append((x,y))
        col=dict(twig=(92,80,70,255),bamboo=(120,130,70,255),maple=(84,66,52,255),reed=(130,120,70,255))[kind]
        d.line([(p[0]*B,p[1]*B) for p in pts],fill=col,width=max(1,int(w*B)),joint='curve')
        if lv>0:
            for i in range(1,n+1):
                for s in(-1,1):
                    if r.random()<.72: br(*pts[i],a+s*(.55+.4*r.random()),L*(.42+.2*r.random()),w*.6,lv-1)
        elif kind=='maple':
            for i in range(1,n+1): g=int(190+50*r.random());leafshape(d,pts[i][0]*B,pts[i][1]*B,a+r.normal(0,.9),(34+18*r.random())*B,(30+10*r.random())*B,(g,g,g,255),'maple')
    if kind=='twig': br(256,508,-np.pi/2,430,7,3)
    elif kind=='maple': br(256,508,-np.pi/2,400,6,2)
    elif kind=='bamboo':
        pts=[(256+10*np.sin(t*3),508-t*420) for t in np.linspace(0,1,12)];d.line([(p[0]*B,p[1]*B) for p in pts],fill=(130,140,76,255),width=4*B)
        for i in range(1,12):
            for k in range(4): a=-np.pi/2+r.choice([-1,1])*(.5+.9*r.random());g=.75+.35*r.random();leafshape(d,pts[i][0]*B,pts[i][1]*B,a+.35*np.sign(np.cos(a)),(110+90*r.random())*B,(15+6*r.random())*B,(int(118*g),int(142*g),int(62*g),255))
    elif kind=='reed':
        for i in range(26):
            x0=256+r.normal(0,46);a=-np.pi/2+(x0-256)*.0035+r.normal(0,.10);L=240+230*r.random();pts=[];x,y=x0,508
            for q in range(14): pts.append((x*B,y*B));a+=(.018+.03*r.random())*np.sign(x0-256+r.normal(0,20));x+=np.cos(a)*L/14;y+=np.sin(a)*L/14
            g=.7+.5*r.random();c=(int(112*g),int(124*g),int(58*g),255)
            for q in range(13): d.line([pts[q],pts[q+1]],fill=c,width=max(1,int((7-q*.45)*B)))
        for i in range(5):
            x0=256+(i-2)*46+r.normal(0,10);h=400+70*r.random();x1=x0+(i-2)*12;d.line([(x0*B,508*B),(x1*B,(508-h)*B)],fill=(126,118,62,255),width=5*B);d.rounded_rectangle([(x1-9)*B,(508-h+14)*B,(x1+9)*B,(508-h+104)*B],radius=9*B,fill=(92,56,30,255));d.line([(x1*B,(508-h+16)*B),(x1*B,(508-h-14)*B)],fill=(140,126,70,255),width=3*B)
    return im.resize((512,512),Image.LANCZOS)
def atlas():
    L1=Image.open(G+'first-loaf/assets/leaves.webp').convert('RGBA');L2=Image.open(G+'first-loaf/assets/leaves2.webp').convert('RGBA');q=lambda im,i,j:im.crop((j*1024,i*1024,j*1024+1024,i*1024+1024));ez=lambda n:Image.open(EZ+'leaves/'+n+'_color.png').convert('RGBA')
    src=dict(pine=ez('pine'),oak=ez('oak'),ash=ez('ash'),aspen=ez('aspen'),willow=q(L2,1,0).transpose(Image.FLIP_TOP_BOTTOM),cherry=q(L1,0,1),palm=q(L2,0,0),fern=q(L1,1,0).transpose(Image.FLIP_TOP_BOTTOM) if 0 else q(L1,1,0),ivy=q(L1,1,1),olive=q(L2,1,1),hemlock=Image.open(G+'first-warm-rain/tex/hemlock.webp').convert('RGBA'),twig=drawn('twig'),bamboo=drawn('bamboo'),maple=drawn('maple'),reed=drawn('reed'),needle=ez('pine'))
    A=Image.new('RGBA',(2048,2048),(0,0,0,0))
    import cv2
    yy,xx=np.mgrid[0:512,0:512]/511.*2-1;nz=cv2.GaussianBlur(np.random.default_rng(2).normal(0,1,(512,512)).astype(np.float32),(0,0),9);nz/=nz.std()
    for i,n in enumerate(CELL):
        o=fit(src[n])
        if n in('maple','cherry','twig','ivy','olive'): a=np.asarray(o).copy();d=(np.abs(xx)**3.2+np.abs((yy+.02)*.98)**3.2)**(1/3.2)+nz*.05;a[...,3]=(a[...,3]*np.clip((.93-d)/.03,0,1)).astype(np.uint8);o=Image.fromarray(a)
        A.paste(bleed(o),(i%4*512,i//4*512))
    a=np.asarray(A).copy();Image.fromarray(a).save(OUT+'t/leaves.webp',quality=86,method=6,exact=True);Image.fromarray(a).resize((1024,1024)).convert('RGBA').save('/tmp/w/atlas.png');return A
class Tree:
    def __init__(s,seed): s.r=np.random.default_rng(seed);s.B=[];s.L=[]
    def tube(s,pts,rad,seg,vs=1.,tag=0):
        pts=np.array(pts);n=len(pts);T=np.gradient(pts,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9);u=norm(np.cross(T[0],(0,0,1) if abs(T[0][2])<.9 else (1,0,0)));V=[];N=[];U=[];F=[];d=0
        for i in range(n):
            u=norm(u-T[i]*np.dot(u,T[i]));w=np.cross(T[i],u);d+=0 if i==0 else np.linalg.norm(pts[i]-pts[i-1])
            for k in range(seg+1): a=k/seg*2*np.pi;nn=u*np.cos(a)+w*np.sin(a);V.append(pts[i]+nn*rad[i]);N.append(nn);U.append((k/seg*max(1,round(rad[0]*2*np.pi/vs*1.0)),d/vs))
        for i in range(n-1):
            for k in range(seg): a=i*(seg+1)+k;F+=[(a,a+seg+1,a+1),(a+1,a+seg+1,a+seg+2)]
        s.B.append((np.array(V),np.array(N),np.array(U),np.array(F),tag))
    def path(s,p,d,L,n,gn,force=(0,1,0),fs=0.,curve=0):
        P=[np.array(p,float)];d=norm(d)
        for i in range(n): d=norm(d+s.r.normal(0,gn,3)+np.array(force)*fs+np.array([0,curve*i/n,0]));P.append(P[-1]+d*L/n)
        return P
    def leaf(s,p,d,up,size,cell,asp=1.,bend=.25,hue=0): s.L.append((np.array(p,float),norm(d),norm(up),size,CELL.index(cell),asp,bend,hue))
def finish(t,name,center,crown,lod=1,leafn=1.,seg=1):
    """bark and leaf geometry with soft crown normals and dark insides"""
    V=[];N=[];U=[];C=[];F=[];nv=0;H=max(p[:,1].max() for p,_,_,_,_ in t.B) if t.B else 1
    for v,n,u,f,lv_ in [b for b in t.B if not(lod==2 and b[4]>=2)]: V.append(v);N.append(n);U.append(u);c=np.zeros((len(v),4));dc=np.linalg.norm((v-center)/crown,axis=1);c[:,0]=np.clip(.55+.45*np.clip(dc,0,1.4),0,1);c[:,1]=np.clip(v[:,1]/H,0,1)**2*.6;c[:,2]=.5;c[:,3]=0;C.append(c);F.append(f+nv);nv+=len(v)
    nb=sum(len(f) for f in F)
    r=np.random.default_rng(1);LL=t.L;step=1
    for i,(p,d,up,sz,cell,asp,bend,hue) in enumerate(LL):
        if lod==2 and i%3: continue
        k=1.62 if lod==2 else 1.;sz=sz*k;sd=norm(np.cross(d,up));u2=np.cross(sd,d);cx,cy=cell%4*.25,cell//4*.25;e=.004;rows=2 if lod==1 else 1;hv=r.random();dc=np.linalg.norm((p-center)/crown)
        for i2 in range(rows+1):
            q=i2/rows
            for k2 in(-.5,.5):
                vv=p+d*sz*q+sd*sz*asp*k2-u2*bend*sz*q*q;V.append(vv[None]);nn=norm((vv-center)/crown/np.array(crown).mean()*1.0);nn=norm(nn*.75+u2*.45*(1 if u2[1]>=0 else -1)+np.array([0,.25,0]));N.append(nn[None]);U.append(np.array([[cx+(.25-2*e)*(k2+.5)+e,cy+.25-e-(.25-2*e)*q]]));C.append(np.array([[np.clip(.30+.72*np.linalg.norm((vv-center)/crown),0.25,1),np.clip(vv[1]/H,0,1)**2*.6+.12+q*.28,np.clip(hue if hue else hv,0,1),1.]]))
        b=nv
        for i2 in range(rows): F.append(np.array([(b+i2*2,b+i2*2+1,b+i2*2+2),(b+i2*2+1,b+i2*2+3,b+i2*2+2)]))
        nv+=(rows+1)*2
    V=np.concatenate(V).astype(np.float32);N=np.concatenate(N);U=np.concatenate(U).astype(np.float32);C=np.concatenate(C);F=np.concatenate(F).astype(np.uint32);return dict(name=name,v=V,n=N,u=U,c=C,f=F,nb=nb)
def save(ts,fn):
    head=[];blob=b''
    for t in ts:
        v=t['v'];lo=v.min(0);hi=v.max(0);sc=float((hi-lo).max())/65000;n=len(v);c0=(lo+hi)/2;q=np.round((v-c0)/sc).astype('<i2');q=np.c_[q,np.zeros(n,'<i2')].astype('<i2');nn=np.round(np.clip(t['n'],-1,1)*127).astype(np.int8);nn=np.c_[nn,np.zeros(n,np.int8)].astype(np.int8);c=np.clip(np.round(t['c']*255),0,255).astype(np.uint8);u=t['u'].astype('<f4');f=t['f'].astype('<u4' if n>65535 else '<u2').ravel();b=q.tobytes()+nn.tobytes()+c.tobytes()+u.tobytes();fb=f.tobytes();fb+=b'\0'*(-len(fb)%4);head.append(dict(name=t['name'],nv=n,ni=int(f.size),nb=int(t['nb'])*3,off=len(blob),ioff=len(blob)+len(b),i32=n>65535,c=[float(x) for x in c0],s=sc,lo=[float(x) for x in lo],hi=[float(x) for x in hi],**t.get('m',{})));blob+=b+fb;print(t['name'],n,'v',len(t['f']),'t')
    h=json.dumps(head).encode();h+=b' '*(-(len(h)+4)%4);open(fn,'wb').write(gzip.compress(struct.pack('<I',len(h))+h+blob,9,mtime=0));print(fn,os.path.getsize(fn)//1024,'KB')
up=np.array([0,1.,0])
def conifer(seed,H,cell,rb,base=.18,n=60,ln=.30,droop=.10,rise=.25,size=1.3,dens=1.,crownpow=.85,bark='pine',top=.05,jit=.25,side=1):
    t=Tree(seed);r=t.r;P=t.path((0,-.3,0),(r.normal(0,.02),1,r.normal(0,.02)),H+.3,14,.012);rad=[rb*(1.25 if i==0 else 1)*(1-i/14)**.9+.02 for i in range(15)];rad[0]*=1.25;t.tube(P,rad,10,1.6);P=np.array(P)
    for i in range(int(n)):
        q=i/n;h=base+(1-base)*(q**.92);k=h*14;j=min(13,int(k));p=P[j]+(P[j+1]-P[j])*(k-j);a=i*2.39996+r.normal(0,.3);L=H*ln*((1-h)/(1-base))**crownpow*(1+r.normal(0,.12))+H*.022;el=rise*(h-.45)*2+r.normal(0,.06);d=np.array([np.cos(a)*np.cos(el),np.sin(el),np.sin(a)*np.cos(el)]);B=t.path(p,d,L,5,.035,(0,-1,0),droop);t.tube(B,[max(.012,rb*.22*(1-h*.6)*(1-m/5.5)) for m in range(6)],4,1.);B=np.array(B);m=int(max(3,L/size*2.6*dens))
        for s in range(m):
            f=.18+.82*(s+.5)/m;kk=f*5;jj=min(4,int(kk));pp=B[jj]+(B[jj+1]-B[jj])*(kk-jj);dd=norm(B[jj+1]-B[jj]);sg=1 if s%2 else -1;sd=norm(np.cross(dd,up));dr=norm(dd*(.75+.4*r.random())+sd*sg*(.75 if f<.9 else .1)+up*r.normal(-.05,.16));nn=norm(up+r.normal(0,.34,3));t.leaf(pp,dr,nn,size*(.72+.5*r.random())*(1-.35*h)*(1.05-.25*f),cell,.95,.16)
            if s%2==0: t.leaf(pp,norm(dd+up*r.normal(-.35,.2)),norm(sd+r.normal(0,.3,3)),size*(.6+.4*r.random())*(1-.35*h),cell,.9,.12)
    for s in range(5): a=s*1.3;t.leaf(P[-1]-up*.5,norm(up+np.array([np.cos(a),0,np.sin(a)])*.25),np.array([np.cos(a),0,np.sin(a)]),size*.8,cell,.8,.0)
    return t
def decid(seed,H,cell,rb,lv=3,ch=(9,6,4),trunk=.55,ang=(55,48,45),lens=(.42,.55,.55),gn=(.05,.10,.14),leaf=1.,ln=7,start=.38,up_=.06,cellb=None,hang=0,seg=(10,6,4,3),rat=.62,leafper=1.,flat=0):
    t=Tree(seed);r=t.r
    def br(p,d,L,R,l):
        n=[9,7,5,4][min(l,3)];P=t.path(p,d,L,n,gn[min(l,len(gn)-1)],(0,1,0),up_*(1 if l else .5));tp=.45 if l==0 else .25;rad=[R*(1-(1-tp)*i/n) for i in range(n+1)]
        if l==0: rad[0]*=1.5;rad[1]*=1.12
        t.tube(P,rad,seg[min(l,3)],1.4 if l==0 else 1.,l);P=np.array(P)
        if l>=lv:
            m=int(ln*leafper)
            for s in range(m):
                f=.15+.85*(s+r.random()*.6)/m;k=min(f,.999)*n;j=int(k);pp=P[j]+(P[j+1]-P[j])*(k-j);dd=norm(P[j+1]-P[j]);sd=norm(np.cross(dd,r.normal(0,1,3)));dr=norm(dd*.55+sd*.8+up*(.15-hang*1.6));
                if hang:
                    w=np.array([dd[0],0,dd[2]])+r.normal(0,.35,3)*np.array([1,0,1]);w=norm(w+np.array([1e-3,0,0]))
                    t.leaf(pp,norm(np.array([0,-1,0])+w*.10+r.normal(0,.08,3)),norm(np.array([np.cos(s*2.1),0,np.sin(s*2.1)])),leaf*(.50+.80*r.random()**1.4),cell,.45,.0)
                    # the crown: short young withies that spring up and out before they fall
                    for q in range(2): e=r.normal(0,.45,3);t.leaf(pp,norm(w*.75+np.array([0,.55-.55*q,0])+e*.6),norm(np.cross(w,(0,1,0))+e*.5),leaf*(.22+.22*r.random()),cell,.75,.55)
                else: t.leaf(pp,dr,norm(up*.8+r.normal(0,.6,3)),leaf*(.75+.5*r.random()),cell,1.,.22)
            return
        c=ch[l]
        for i in range(c):
            f=(start if l==0 else .28)+(1-(start if l==0 else .28))*(i+.5+r.normal(0,.2))/c;f=min(.99,max(.1,f));k=f*n;j=min(n-1,int(k));pp=P[j]+(P[j+1]-P[j])*(k-j);dd=norm(P[j+1]-P[j]);a=i*2.39996+r.normal(0,.4);sd=norm(np.cross(dd,(1,.1,.2)));sd=rot(sd,dd,a);an=np.radians(ang[min(l,len(ang)-1)]*(1.1-.45*f)+r.normal(0,6));nd=norm(dd*np.cos(an)+sd*np.sin(an));
            if flat and l==0: nd=norm(nd*np.array([1,.45,1]))
            br(pp,nd,L*lens[min(l,len(lens)-1)]*(1.15-.45*f)*(1+r.normal(0,.1)),rad[j]*rat*(.9 if l else .72),l+1)
        if l>0 or 1: br(P[-1],norm(P[-1]-P[-2]),L*lens[min(l,len(lens)-1)]*.75,rad[-1]*.95,l+1)
    br(np.array([0,-.3,0]),(r.normal(0,.05),1,r.normal(0,.05)),H*trunk+.3,rb,0);return t
def palm(seed,H):
    t=Tree(seed);r=t.r;P=t.path((0,-.3,0),(.12,1,.05),H+.3,12,.02,(-1,0,0),.018);t.tube(P,[.24*(1.5 if i==0 else 1)*(1-.35*i/12)+.012*(i%2) for i in range(13)],10,.8);p=P[-1]
    for i in range(20):
        a=i*2.39996;el=.95-1.35*(i/20);d=np.array([np.cos(a)*np.cos(el),np.sin(el),np.sin(a)*np.cos(el)]);L=H*.42*(.85+.3*r.random());B=np.array(t.path(p,d,L,5,.01,(0,-1,0),.16+.05*(i%3)));t.tube(B,[.035*(1-m/5.5) for m in range(6)],4,1.)
        for m in range(4):
            dd=norm(B[m+1]-B[m]);sd=norm(np.cross(dd,up))
            for sg in(1,-1):
                u2=norm(np.cross(sd,dd)*.8+sd*sg*.5);t.leaf(B[m],norm(B[min(5,m+2)]-B[m]),u2,L*.62*(1-.10*m),'palm',.72,.10)
    return t
def bamboo(seed,H):
    t=Tree(seed);r=t.r
    for i in range(15):
        a=r.random()*6.28;q=.25+1.1*r.random()**.6;p=np.array([np.cos(a)*q,-.2,np.sin(a)*q]);h=H*(.7+.4*r.random());P=np.array(t.path(p,(np.cos(a)*.08,1,np.sin(a)*.08),h,12,.006,(np.cos(a),0,np.sin(a)),.012));rr=.045+.03*r.random();rad=[rr*(1-.6*k/12)*(1.12 if k%2 else 1) for k in range(13)];t.tube(P,rad,7,.9)
        for k in range(5,13):
            for s in range(2): b=r.random()*6.28;d=np.array([np.cos(b),.25,np.sin(b)]);t.leaf(P[k],d,norm(up+r.normal(0,.5,3)),1.25*(.7+.5*r.random()),'bamboo',.9,.35)
    return t
def bush(seed,cell,n=70,R=1.,h=.9,size=.6):
    t=Tree(seed);r=t.r
    for i in range(9): a=i*2.4;t.tube(t.path((0,-.05,0),(np.cos(a)*.7,1,np.sin(a)*.7),h*.8,4,.08),[.02,.016,.012,.008,.004],4,1.)
    for i in range(n): a=r.random()*6.28;q=r.random()**.5*R;y=h*np.sqrt(max(0,1-(q/R)**2))*(.25+.75*r.random());p=np.array([np.cos(a)*q*.8,y*.8,np.sin(a)*q*.8]);d=norm(p*np.array([1,.8,1])+np.array([0,.25,0])+r.normal(0,.25,3));t.leaf(p,d,norm(up+r.normal(0,.6,3)),size*(.7+.6*r.random()),cell,1.,.25)
    return t
def dead(seed,H,rb,tw=1): return decid(seed,H,'twig',rb,lv=3,ch=(7,5,3),trunk=.6,ang=(62,55,50),lens=(.46,.55,.5),gn=(.10,.20,.22),leaf=1.5,ln=2*tw,start=.35,up_=.03,rat=.66)
A=atlas()
c=lambda y,rx,ry:(np.array([0,y,0.]),np.array([rx,ry,rx]))
SPEC={
 'pine1':(lambda:conifer(1,13,'pine',.20,.30,46,.25,.06,.30,1.7,1.,.8),c(8,3.6,6),dict(bark='pine')),
 'pine2':(lambda:conifer(2,16,'pine',.24,.42,40,.24,.05,.35,1.9,1.,.7),c(11,4,6.5),dict(bark='pine')),
 'spruce1':(lambda:conifer(3,14,'needle',.20,.07,74,.27,.10,.10,1.55,1.05,1.0),c(6.5,3.8,7.5),dict(bark='pine')),
 'spruce2':(lambda:conifer(4,10.5,'needle',.16,.05,62,.29,.11,.08,1.35,1.05,1.),c(5,3.2,5.6),dict(bark='pine')),
 'redwood':(lambda:conifer(5,34,'needle',1.15,.50,64,.15,.07,.15,2.7,1.,.75),c(26,5.5,10),dict(bark='redwood')),
 'birch1':(lambda:decid(11,11,'aspen',.15,3,(11,5,3),.78,(48,45,45),(.27,.55,.55),(.03,.09,.12),1.0,6,.32,.07,seg=(9,5,3,3)),c(7,3,4.6),dict(bark='birch')),
 'birch2':(lambda:decid(12,12.5,'aspen',.16,3,(12,5,3),.80,(44,45,45),(.25,.55,.55),(.03,.09,.12),1.0,6,.38,.08,seg=(9,5,3,3)),c(8,3,5),dict(bark='birch')),
 'oak1':(lambda:decid(21,11,'oak',.42,3,(9,6,4),.46,(62,50,48),(.62,.55,.52),(.06,.12,.15),1.25,6,.40,.05),c(7.5,5.2,4.4),dict(bark='oak')),
 'oak2':(lambda:decid(22,9.5,'ash',.34,3,(9,6,4),.48,(60,50,48),(.60,.55,.52),(.06,.12,.15),1.15,6,.38,.05),c(6.4,4.6,3.9),dict(bark='oak')),
 'maple1':(lambda:decid(31,10,'maple',.30,3,(10,6,4),.50,(55,48,46),(.55,.55,.52),(.05,.10,.14),1.20,6,.34,.07),c(6.6,4.4,4.2),dict(bark='oak')),
 'maple2':(lambda:decid(32,12,'maple',.34,3,(11,6,4),.54,(50,46,46),(.48,.55,.52),(.05,.10,.14),1.25,6,.36,.08),c(8,4.4,5),dict(bark='oak')),
 'willow':(lambda:decid(41,9,'willow',.40,2,(9,7),.44,(58,60),(.72,.62),(.07,.13,.15),2.9,7,.42,.03,hang=1),c(6,5,4.5),dict(bark='willow')),
 'cherry':(lambda:decid(51,7.5,'cherry',.30,3,(8,6,4),.40,(64,52,48),(.74,.55,.5),(.09,.14,.16),1.05,6,.42,.03,flat=1),c(5,4.6,3),dict(bark='willow')),
 'palm1':(lambda:palm(61,8.5),c(8,4,3),dict(bark='palm')),'palm2':(lambda:palm(62,6.5),c(6,3.4,2.6),dict(bark='palm')),
 'bamboo':(lambda:bamboo(71,9),c(6,2.6,4.5),dict(bark='bamboo')),
 'dead1':(lambda:dead(81,9,.26),c(6,3,4),dict(bark='willow')),'dead2':(lambda:dead(82,11,.34),c(7,3.6,5),dict(bark='willow')),'dead3':(lambda:dead(83,6.5,.20),c(4,2.6,3),dict(bark='willow')),
 'bush1':(lambda:bush(91,'ash',80,1.,.95,.62),c(.35,1.,.9),dict(bark='oak')),'bush2':(lambda:bush(92,'olive',70,.9,.8,.7),c(.3,.9,.8),dict(bark='oak')),'bush3':(lambda:bush(93,'maple',70,.9,.85,.6),c(.3,.9,.8),dict(bark='oak')),
}
if __name__=='__main__':
    os.makedirs(OUT+'t',exist_ok=True);ts=[]
    for k,(f,(ce,cr),m) in SPEC.items():
        t=f();a=finish(t,k,ce,cr,1);a['m']=m;ts.append(a)
        if not k.startswith('bush'): b=finish(t,k+'_l',ce,cr,2);b['m']=m;ts.append(b)
    save(ts,OUT+'trees.bin')
