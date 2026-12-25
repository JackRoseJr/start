# Everything with scales, shells, claws or too many legs. Produced by Jack Orville Rose Jr.
from birds import *
class Bug:
    """bones by name, shapes, then colours by nearest tag"""
    def __init__(s,name,**k): s.name=name;s.b=[];s.ix={};s.L=[];s.meta=dict(rig='bug');s.k=k;s.legs=[]
    def bone(s,n,at,p=None): s.ix[n]=len(s.b);s.b.append(dict(n=n,p=-1 if p is None else s.ix[p],at=[float(x) for x in at]));return s.ix[n]
    def add(s,*p): s.L+=p;return s
    def leg(s,n,par,h,k,f,r,side,ph,tag='leg',tip=.4,mid=None,kk=.02):
        a=s.bone(n+'a',h,par);b=s.bone(n+'b',k,n+'a');s.L+=[cone(h,k,r[0],r[1],kk,a,tag=tag),cone(k,f,r[1]*1.02,r[2]*tip+.002,.008,b,tag=tag)];s.legs.append(dict(a=a,b=b,s=side,ph=ph))
    def save(s,out,coat,tris=4000,vox=.010,fur=0,sym=True,lapv=2,blend=.045,fo={}):
        nb=len(s.b);v,f=mesh(s.L,vox,sym=sym);A=adj(f,len(v));N=vnormals(v,f);W=weights(s.L,v,nb,blend);W=lap(W,A,5);v=lap(v,A,lapv,.35);N=vnormals(v,f);t=tags(s.L,v);col,ru,fl,kd,cm=coat(s,v,N,t);col=np.clip(col,0,1).astype(F);u,f2=simplify(v,f,tris,np.concatenate([N*.5,col],1),[.14]*3+[.25]*3,err=.05);n=len(u)
        ey=s.k.get('eyes');m=dict(s.meta);m['legs']=s.legs
        if ey: m['eyes']=ey
        p=[dict(name='skin',v=v[u],f=order(f2,n),n=N[u],c=col[u],fur=fl[u]*fur,furmax=fur,rough=ru[u],kind=kd[u],comb=cm[u],w=W[u],opt=fo)]+s.k.get('parts',[]);m['lift']=float(-v[:,1].min()) if s.k.get('ground',1) else 0;pack(f'{out}/{s.name}.bin',p,dict(name=s.name,bones=s.b,**m));print(s.name,n,'v',os.path.getsize(f'{out}/{s.name}.bin')//1024,'KB',flush=True)
def flatc(v,c,g=.10,fq=26): return np.tile(hexc(c),(len(v),1))*(1+g*noise(v,fq)[:,None])
def res(v,col,ru=.5,fl=None,kd=None,cm=None): n=len(v);return col,(np.full(n,ru,F) if np.isscalar(ru) else ru),(np.zeros(n,F) if fl is None else fl),(np.zeros(n) if kd is None else kd),(np.zeros((n,3),F) if cm is None else cm)
def ey(list_,iris='#120a06',pupil='none',bone=0,lid='#1a1411',open=1.,**k): return dict(list=[dict(at=[float(x) for x in a],r=float(r),dir=[float(x) for x in norm(d)]) for a,r,d in list_],iris=iris,pupil=pupil,bone=bone,lid=lid,open=open,**k)
MK={}
def reg(f): MK[f.__name__]=f;return f
@reg
def crab(o):
    s=Bug('crab');s.meta.update(yaw=-np.pi/2,skin=dict(amt=.8,det=30,bump=1.2),gait='crab');s.bone('body',(0,.34,0))
    s.add(ell((0,.36,0),(.30,.135,.47),.05,0,tag='shell'),ell((.02,.30,0),(.29,.11,.42),.05,0,tag='belly'),ell((-.12,.40,0),(.20,.12,.36),.08,0,tag='shell'))
    for i in range(4): s.add(cone((.24-.02*i,.36,.12+.09*i),(.31-.045*i,.375,.14+.095*i),.035,.008,.02,0,tag='shell'))
    for sd,n in((1,'l'),(-1,'r')):
        for i in range(4): x=.16-.13*i;s.leg(n+str(i),'body',(x*.9,.30,sd*.36),(x*1.35-.03,.44-.02*i,sd*(.66-.02*i)),(x*1.7-.04,.0,sd*(.86-.03*i)),(.052,.040,.03),sd,i*.25+(0 if sd>0 else .5),tip=.25)
        a=s.bone(n+'c1',(.20,.32,sd*.34),'body');b=s.bone(n+'c2',(.40,.42,sd*.56),n+'c1');c=s.bone(n+'c3',(.62,.46,sd*.40),n+'c2');s.add(cone((.18,.32,sd*.32),(.40,.42,sd*.56),.055,.062,.03,a,tag='claw'),cone((.40,.42,sd*.56),(.56,.45,sd*.44),.062,.075,.03,b,tag='claw'),ell((.68,.48,sd*.34),(.15,.115,.075),.04,b,rot=frame((.9,.12,-.5*sd)),tag='claw'),cone((.76,.52,sd*.29),(.96,.54,sd*.12),.058,.012,.03,b,tag='tip'),cone((.76,.42,sd*.29),(.95,.47,sd*.13),.048,.010,.02,c,tag='tip'))
        s.add(cone((.24,.42,sd*.10),(.28,.54,sd*.12),.022,.028,.02,0,tag='leg'))
    s.meta['claws']=[s.ix['lc1'],s.ix['rc1'],s.ix['lc3'],s.ix['rc3']];s.k['eyes']=ey([((.29,.565,z),.034,(.8,.3,z*4)) for z in(.12,-.12)])
    def coat(s,v,N,t): nz=fbm(v,7);c=flatc(v,'#b8391c');c=mix(c,hexc('#7a1f12'),smooth(.1,.6,nz)*.7);c=mix(c,hexc('#e8b184'),smooth(-.1,-.7,N[:,1])*.85);c=mix(c,hexc('#ead9c6'),(t['tip']<.008)*smooth(.70,.92,v[:,0])*.9);c=mix(c,hexc('#e07a45'),smooth(.3,-.0,v[:,1])*(t['leg']<.008)*.6);sp_=noise(v,34)>.55;c=mix(c,hexc('#e9c9a0'),sp_*(t['shell']<.01)*.55);return res(v,c,.33)
    s.save(o,coat,5200,.0105)
@reg
def beetle(o):
    s=Bug('beetle');s.meta.update(skin=dict(amt=.25,det=60,bump=.5),gait='bug');s.bone('body',(0,.30,0));h=s.bone('head',(.42,.28,0),'body')
    s.add(ell((-.12,.32,0),(.52,.27,.36),.03,0,tag='shell'),ell((.34,.30,0),(.18,.20,.27),.03,0,tag='neck'),ell((.54,.26,0),(.12,.11,.15),.02,h,tag='head'),box((-.20,.60,0),(.60,.10,.006),.002,.012,0,op='-'),ell((-.10,.22,0),(.45,.14,.30),.03,0,tag='under'))
    s.add(cone((.60,.26,.05),(.74,.30,.10),.035,.012,.02,h,tag='head'),cone((.60,.26,-.05),(.74,.30,-.10),.035,.012,.02,h,tag='head'))
    for sd,n in((1,'l'),(-1,'r')):
        for i in range(3): x=.28-.26*i;s.leg(n+str(i),'body',(x,.20,sd*.22),(x+.06-.09*i,.30,sd*.50),(x+.13-.16*i,.0,sd*.62),(.045,.032,.022),sd,i*.33+(0 if sd>0 else .5))
        a=s.bone(n+'n',(.62,.33,sd*.07),'head');s.add(cone((.62,.33,sd*.07),(.80,.46,sd*.20),.016,.012,.01,a,tag='leg'),cone((.80,.46,sd*.20),(.92,.44,sd*.28),.018,.026,.01,a,tag='leg'))
    s.k['eyes']=ey([((.60,.30,z),.035,(.5,.3,z*8)) for z in(.115,-.115)],bone=h)
    def coat(s,v,N,t): c=flatc(v,'#0e3f28',.05);c=mix(c,hexc('#8a6a1c'),smooth(.2,.9,noise(v,2.5)+N[:,2]*.3)*.5);g=np.sin(np.abs(v[:,2])*70)>.75;c=mix(c,hexc('#0a3320'),g*(t['shell']<.01)*.5);dk=np.minimum(np.minimum(t['leg'],t['under']),t['head'])<np.minimum(t['shell'],t['neck']);c=mix(c,hexc('#17130f'),dk*1.);return res(v,c,np.where(dk,.42,.2).astype(F))
    s.save(o,coat,3600)
@reg
def ant(o):
    s=Bug('ant');s.meta.update(skin=dict(amt=.2,det=70,bump=.4),gait='bug');s.bone('body',(0,.34,0));g=s.bone('gaster',(-.22,.36,0),'body');h=s.bone('head',(.26,.40,0),'body')
    s.add(ell((.05,.36,0),(.22,.115,.105),.03,0,tag='b'),ell((.20,.40,0),(.11,.12,.11),.04,0,tag='b'),ell((-.20,.35,0),(.06,.09,.05),.02,g,tag='b'),ell((-.50,.38,0),(.29,.20,.20),.02,g,tag='g'),ell((.46,.42,0),(.20,.165,.185),.02,h,tag='h'))
    for sd,n in((1,'l'),(-1,'r')):
        for i in range(3): x=.17-.15*i;s.leg(n+str(i),'body',(x,.28,sd*.08),(x+.10-.16*i,.52,sd*.34),(x+.20-.32*i,.0,sd*.52),(.034,.022,.016),sd,i*.33+(0 if sd>0 else .5))
        a=s.bone(n+'n',(.60,.50,sd*.07),'head');s.add(cone((.60,.50,sd*.07),(.72,.66,sd*.16),.017,.013,.01,a,tag='l2'),cone((.72,.66,sd*.16),(.94,.56,sd*.20),.013,.010,.01,a,tag='l2'),cone((.60,.36,sd*.10),(.76,.33,sd*.09),.034,.022,.02,h,tag='h'),cone((.76,.33,sd*.09),(.80,.32,sd*.01),.022,.006,.01,h,tag='h'))
    s.k['eyes']=ey([((.52,.47,z),.042,(.4,.4,z*6)) for z in(.155,-.155)],bone=h)
    def coat(s,v,N,t): c=flatc(v,'#6e2413',.08);c=mix(c,hexc('#2a0f0a'),(t['g']<.01)*smooth(.1,-.3,np.sin((v[:,0]+.8)*34))*.75);c=mix(c,hexc('#3a140c'),np.minimum(t['leg'],t['l2'])<.004);return res(v,c,.26)
    s.save(o,coat,3600)
@reg
def scorpion(o):
    s=Bug('scorpion');s.meta.update(skin=dict(amt=.6,det=40,bump=.8),gait='bug');s.bone('body',(0,.24,0))
    for i in range(6): s.add(ell((.22-.12*i,.25,0),(.10,.10+.01*np.sin(i),.17-.012*abs(i-2)),.012,0,tag='b'))
    s.add(ell((.34,.25,0),(.14,.10,.15),.015,0,tag='b'));p=[(-.42,.26,0),(-.62,.36,0),(-.76,.54,0),(-.78,.76,0),(-.64,.95,0),(-.44,1.02,0)];pr='body';tb=[]
    for i in range(5): b=s.bone('t%d'%i,p[i],pr);pr='t%d'%i;tb.append(b);s.add(cone(p[i],p[i+1],.062-.004*i,.054-.003*i,.006,b,tag='t'))
    b=s.bone('st',p[5],pr);tb.append(b);s.add(ell((-.36,1.0,0),(.10,.075,.07),.02,b,tag='t'),cone((-.29,.99,0),(-.16,.86,0),.03,.004,.02,b,tag='st'))
    for sd,n in((1,'l'),(-1,'r')):
        for i in range(4): x=.26-.15*i;s.leg(n+str(i),'body',(x,.20,sd*.13),(x+.05-.07*i,.32,sd*.38),(x+.08-.14*i,.0,sd*.54),(.032,.024,.016),sd,i*.25+(0 if sd>0 else .5))
        a=s.bone(n+'c1',(.40,.24,sd*.12),'body');b=s.bone(n+'c2',(.58,.28,sd*.34),n+'c1');c=s.bone(n+'c3',(.86,.30,sd*.28),n+'c2');s.add(cone((.40,.24,sd*.12),(.58,.28,sd*.34),.035,.042,.02,a,tag='c'),cone((.58,.28,sd*.34),(.72,.30,sd*.32),.042,.05,.02,b,tag='c'),ell((.82,.31,sd*.28),(.13,.075,.085),.03,b,tag='c'),cone((.90,.32,sd*.32),(1.12,.33,sd*.24),.038,.008,.02,b,tag='st'),cone((.90,.31,sd*.24),(1.10,.33,sd*.18),.030,.008,.012,c,tag='st'))
    s.meta['claws']=[s.ix['lc1'],s.ix['rc1'],s.ix['lc3'],s.ix['rc3']];s.meta['curl']=tb;s.k['eyes']=ey([((.42,.345,z),.022,(.4,.9,z*8)) for z in(.035,-.035)])
    def coat(s,v,N,t): c=flatc(v,'#8a5220',.12);c=mix(c,hexc('#3c1f0e'),smooth(.1,.8,N[:,1])*.6);c=mix(c,hexc('#c98d45'),smooth(-.1,-.7,N[:,1])*.7);c=mix(c,hexc('#2a120a'),smooth(.012,0,t['st'])*.85);return res(v,c,.3)
    s.save(o,coat,4400)
@reg
def snail(o):
    s=Bug('snail');s.meta.update(skin=dict(amt=1.,det=34,bump=1.2),gait='slide');s.bone('body',(0,.1,0));sh=s.bone('shell',(-.05,.25,0),'body');h=s.bone('head',(.40,.18,0),'body')
    s.add(cone((-.62,.045,0),(.10,.10,0),.03,.12,.06,0,sq=1.15,tag='b'),cone((.10,.10,0),(.44,.13,0),.12,.115,.06,(0,h),sq=1.1,tag='b'),cone((.44,.13,0),(.58,.24,0),.11,.10,.06,h,tag='b'),box((0,-.06,0),(.9,.065,.3),.005,.02,None,op='-'))
    n=52
    for i in range(n):
        a=i/n*2.9*2*np.pi;r=.36*np.exp(-.155*a);rr=r*.44;c=(-.12-np.cos(a-.6)*r*.62,.42+np.sin(a-.6)*r*.62*-1,0);z=.0+.05*(1-r/.36)
        for sd in(1,-1): s.add(ell((c[0],c[1],sd*z),(rr,rr,rr*1.05),.012,sh,tag='sh'))
    for sd,n_ in((1,'l'),(-1,'r')): a=s.bone(n_+'n',(.60,.30,sd*.05),'head');s.add(cone((.58,.28,sd*.05),(.70,.56,sd*.10),.026,.018,.02,a,tag='b'),ell((.70,.57,sd*.10),(.028,.028,.028),.006,a,tag='ey'),cone((.64,.20,sd*.05),(.76,.18,sd*.08),.02,.012,.015,h,tag='b'))
    def coat(s,v,N,t): sh_=t['sh']<t['b'];an=np.arctan2(v[:,1]-.42,-(v[:,0]+.12));rd=np.hypot(v[:,1]-.42,v[:,0]+.12);c=flatc(v,'#a68a66',.14);k=flatc(v,'#a85f2c',.08);k=mix(k,hexc('#e2bd86'),smooth(.0,.7,np.sin(an*13+rd*8+noise(v,5)))*.7);k=mix(k,hexc('#5b2c14'),smooth(.55,.9,np.sin(np.log(np.maximum(rd,.01))*2*np.pi/.155/2/np.pi*1.0*2.0+an*1.0))*.45);c=np.where(sh_[:,None],k,c);c[t['ey']<.004]=hexc('#120c08');return res(v,c,np.where(sh_,.28,.34).astype(F))
    s.save(o,coat,4200,.010)
def chain(s,pts,r,tag='b',k=.03,pre='c',sq=1.,sqax=(0,1,0)):
    par=None;out=[]
    for i in range(len(pts)-1): b=s.bone(pre+str(i),pts[i],par);par=pre+str(i);out.append(b)
    for i in range(len(pts)-1): s.add(cone(pts[i],pts[i+1],r[i],r[i+1],k,(out[i],out[min(i+1,len(out)-1)]),tag=tag,sq=sq,sqax=sqax))
    return out
@reg
def centipede(o):
    s=Bug('centipede');s.meta.update(skin=dict(amt=.3,det=50,bump=.5),gait='bug');n=12;b=chain(s,[(.62-.115*i,.15,0) for i in range(n+1)],[.05]*(n+1),k=.01);s.meta['wave']=dict(b=b,amp=.10,ax='y',f=1.2,k=.9)
    for i in range(n): s.add(ell((.56-.115*i,.16,0),(.066,.072,.105),.008,b[i],tag='b'))
    s.add(ell((.70,.16,0),(.095,.075,.10),.015,b[0],tag='h'))
    for i in range(n):
        for sd,q in((1,'l'),(-1,'r')): x=.56-.115*i;s.leg(q+str(i),'c%d'%i,(x,.14,sd*.08),(x-.02,.19,sd*.20),(x-.06,.0,sd*.30),(.018,.014,.01),sd,i*.13+(0 if sd>0 else .5))
    for sd,q in((1,'l'),(-1,'r')): a=s.bone(q+'n',(.76,.18,sd*.05),'c0');s.add(cone((.76,.18,sd*.05),(.96,.26,sd*.20),.013,.007,.008,a,tag='leg'));a=s.bone(q+'t',(-.78,.15,sd*.03),'c%d'%(n-1));s.add(cone((-.78,.15,sd*.03),(-1.0,.17,sd*.14),.016,.006,.01,a,tag='leg'))
    s.k['eyes']=ey([((.74,.195,z),.02,(.4,.4,z*9)) for z in(.075,-.075)],bone=b[0])
    def coat(s,v,N,t): c=flatc(v,'#7a2416',.08);c=mix(c,hexc('#2c0e0a'),smooth(-.2,.6,np.sin((v[:,0]-.56)/.115*2*np.pi+np.pi/2))*.6);c=mix(c,hexc('#a8341c'),t['h']<.006);c=mix(c,hexc('#d9932e'),(t['leg']<.004)*1.);return res(v,c,.25)
    s.save(o,coat,5200,.0095)
@reg
def worm(o):
    s=Bug('worm');s.meta.update(skin=dict(amt=.7,det=30,bump=.7),gait='inch');n=9;b=chain(s,[(.72-.17*i,.14+.0*i,0) for i in range(n+1)],[.05,.125,.135,.14,.14,.14,.135,.125,.10,.03],k=.03);s.meta['wave']=dict(b=b,amp=.30,ax='z',f=.9,k=1.1)
    def coat(s,v,N,t): c=flatc(v,'#b8746c',.08);r=np.sin(v[:,0]*130);c=mix(c,hexc('#8a4a48'),smooth(.2,.9,r)*.55);c=mix(c,hexc('#d99a8c'),smooth(.02,.0,np.abs(v[:,0]-.32)-.09)*.7);return res(v,c,.26)
    s.save(o,coat,3000,.012)
@reg
def snake(o):
    s=Bug('snake');s.meta.update(skin=dict(amt=1.,det=58,bump=1.1),gait='snake');n=13;P=[(.86,.42,0),(.72,.34,0),(.60,.20,0),(.44,.10,0)]+[(.44-.155*(i+1),.085,0) for i in range(n-4)]+[(-1.12,.06,0)];r=[.075,.068,.075,.085,.092,.096,.096,.094,.09,.082,.07,.056,.04,.012];b=chain(s,P,r[:len(P)],k=.03);s.meta['wave']=dict(b=b[3:],amp=.55,ax='y',f=.8,k=.85);s.meta['neck']=b[:3]
    h=b[0];s.add(ell((.95,.45,0),(.15,.062,.098),.03,h,tag='b',rot=frame((1,.06,0))),ell((.84,.45,0),(.10,.07,.105),.04,h,tag='b'));t=s.bone('tongue',(1.08,.44,0),'c0');s.add(cone((1.05,.435,0),(1.20,.435,0),.010,.008,.004,t,tag='tg'),cone((1.20,.435,0),(1.28,.45,.03),.008,.004,.004,t,tag='tg'),cone((1.20,.435,0),(1.28,.45,-.03),.008,.004,.004,t,tag='tg'))
    s.k['eyes']=ey([((.965,.48,z),.027,(.45,.2,z*10)) for z in(.080,-.080)],iris='#c9a22c',pupil='slit',bone=h,open=.95)
    def coat(s,v,N,t): nz=fbm(v,6);c=flatc(v,'#566a34',.10);dm=np.sin(v[:,0]*17+nz*1.2);c=mix(c,hexc('#2b2f18'),smooth(.25,.6,dm)*smooth(-.1,.35,N[:,1]+.25)*.9);c=mix(c,hexc('#d8cf9a'),smooth(-.25,-.7,N[:,1])*.9);c=mix(c,hexc('#a3a04c'),smooth(.12,.0,np.abs(dm-.25))*.5*(N[:,1]>-.2));c[t['tg']<.004]=hexc('#1a0a0c');return res(v,c,.32)
    s.save(o,coat,5000,.0105)
@reg
def fish(o):
    s=Bug('fish',ground=0);s.meta.update(skin=dict(amt=.5,det=60,bump=.7),gait='swim',fly=1);b=chain(s,[(.50,.0,0),(.12,.02,0),(-.22,.01,0),(-.52,.0,0)],[.10,.165,.135,.045],k=.06,sq=.62,sqax=(0,0,1));s.meta['wave']=dict(b=b,amp=.22,ax='y',f=2.2,k=1.2);s.add(ell((.60,-.005,0),(.17,.105,.075),.05,b[0],tag='b'))
    s.add(ear((-.52,.02,0),(-1,.95,0),(0,0,1),.42,.10,.010,.2,0,k=.03,bones=b[2],tag='fin'),ear((-.52,-.02,0),(-1,-1.15,0),(0,0,1),.50,.10,.010,.2,0,k=.03,bones=b[2],tag='fin'),ear((-.20,.12,0),(-.8,.7,0),(0,0,1),.24,.10,.008,.3,0,k=.02,bones=b[1],tag='fin'))
    for sd,q in((1,'l'),(-1,'r')): a=s.bone(q+'w',(.28,.05,sd*.10),'c0');s.add(ear((.28,.05,sd*.09),(-.55,.18,sd*1.),(0,1,0),.92,.20,.007,.35,.05,k=.02,bones=a,tag='fin'));a2=s.bone(q+'v',(-.10,-.10,sd*.06),'c1');s.add(ear((-.10,-.09,sd*.06),(-.6,-.3,sd*.8),(0,1,0),.36,.10,.007,.3,.05,k=.02,bones=a2,tag='fin'))
    s.meta['flap']=[s.ix['lw'],s.ix['rw']];s.k['eyes']=ey([((.60,.04,z),.048,(.15,.1,z*12)) for z in(.062,-.062)],iris='#d8dde0',pupil='round',bone=b[0],white='#c9d2d6',pr=.45)
    def coat(s,v,N,t): c=flatc(v,'#2d5f8f',.08);c=mix(c,hexc('#e6eef0'),smooth(.2,-.35,N[:,1]+(v[:,1]-.0)*2));c=mix(c,hexc('#16324e'),smooth(.4,.95,N[:,1])*.6);fn=t['fin']<np.minimum(t['b'],.02);ray=np.sin(np.arctan2(v[:,2],v[:,0]-.3)*60)*.5+.5;c=np.where(fn[:,None],mix(flatc(v,'#8fb6cc'),hexc('#3d6684'),ray*.6),c);return res(v,c,.18)
    s.save(o,coat,4400,.0085,blend=.03)
def wing4(at,L,W,ang,bone,tint='#cfe0e8',**k): return dict(at=at,L=L,W=W,ang=ang,b=bone,tint=tint,**k)
def hymen(o,name,c1,c2,fz,waist,L):
    s=Bug(name,ground=0);s.meta.update(fly=1,skin=dict(amt=.2,det=70,bump=.3),gait='fly');s.bone('body',(0,0,0));a=s.bone('abd',(-.10,.0,0),'body');h=s.bone('head',(.26,.02,0),'body')
    s.add(ell((.08,.04,0),(.20,.19,.185),.03,0,tag='th'),ell((.38,.02,0),(.115,.145,.155),.02,h,tag='h'));A=[(-.12,.0,0),(-.12-L*.5,-.06,0),(-.12-L,-.16,0)]
    if waist: s.add(cone((-.08,.02,0),(-.20,.0,0),.035,.035,.03,a,tag='ab'),cone((-.22,-.01,0),(-.22-L*.45,-.07,0),.06,.135,.05,a,tag='ab'),cone((-.22-L*.45,-.07,0),(-.24-L,-.22,0),.135,.02,.05,a,tag='ab'),cone((-.24-L,-.22,0),(-.30-L,-.27,0),.012,.003,.005,a,tag='sg'))
    else: s.add(cone(A[0],A[1],.15,.185,.05,a,tag='ab'),cone(A[1],A[2],.185,.06,.05,a,tag='ab'),cone(A[2],(-.18-L,-.20,0),.02,.004,.01,a,tag='sg'))
    for sd,q in((1,'l'),(-1,'r')):
        for i in range(3): x=.18-.10*i;s.leg(q+str(i),'body',(x,-.10,sd*.08),(x+.02-.05*i,-.26,sd*.17),(x-.10-.05*i,-.38,sd*.12),(.026,.022,.018),sd,i*.3,kk=.015)
        n=s.bone(q+'n',(.46,.12,sd*.05),'head');s.add(cone((.46,.12,sd*.05),(.56,.22,sd*.09),.013,.012,.008,n,tag='leg'),cone((.56,.22,sd*.09),(.70,.14,sd*.13),.014,.014,.008,n,tag='leg'))
    s.meta['wings']=[wing4([.08,.18,z*.09],(.62 if not waist else .70),.21,x,0,side=z) for z in(1,-1) for x in(.35,-.18)];s.k['eyes']=ey([((.42,.06,z),.075,(.6,.25,z*5)) for z in(.10,-.10)],iris='#2a1a10',bone=h,ir=1.2,white='#1a100a')
    def coat(s,v,N,t):
        c=flatc(v,c1,.08);st=np.sin((v[:,0]+.12+v[:,1]*-.35)*(30 if not waist else 26));ab=(t['ab']<np.minimum(t['th'],t['h']));c=mix(c,hexc(c2),ab*smooth(-.05,.35,st)*.97);c=mix(c,hexc('#1a1310'),np.minimum(t['leg'],t['sg'])<.004);c=mix(c,hexc(c2),(t['h']<.01)*.75);fl=np.where(t['th']<.01,1.,np.where(ab,.42,.35))*fz;fl=np.where(np.minimum(t['leg'],t['sg'])<.01,0,fl);cm=np.tile(np.array([-.8,-.1,0],F),(len(v),1));cm=cm-N*(cm*N).sum(1,keepdims=True);return res(v,c,np.where(ab,.30,.55).astype(F),fl.astype(F),None,cm)
    s.save(o,coat,3600,.0095,fur=.075 if fz>.3 else .02,fo=dict(fq=90,lay=.5))
@reg
def bee(o): hymen(o,'bee','#c98a1c','#1b1410',1.,0,.40)
@reg
def wasp(o): hymen(o,'wasp','#e2b21c','#15110e',.25,1,.52)
@reg
def dragonfly(o):
    s=Bug('dragonfly',ground=0);s.meta.update(fly=1,skin=dict(amt=.3,det=60,bump=.4),gait='fly');s.bone('body',(0,0,0));a=s.bone('abd',(-.10,.02,0),'body');h=s.bone('head',(.24,.02,0),'body');s.add(ell((.08,.03,0),(.19,.135,.115),.03,0,tag='th'),ell((.32,.02,0),(.085,.10,.125),.015,h,tag='h'))
    for i in range(8): s.add(ell((-.16-.115*i,.03+.004*i,0),(.066,.040-.002*i,.040-.002*i),.008,a,tag='ab'))
    for sd,q in((1,'l'),(-1,'r')):
        for i in range(3): x=.20-.07*i;s.leg(q+str(i),'body',(x,-.07,sd*.05),(x+.06,-.18,sd*.12),(x+.02,-.27,sd*.09),(.014,.011,.008),sd,i*.3,kk=.01)
    s.meta['wings']=[wing4([.12-.12*(i),.13,z*.05],.86,.13+.03*i,[.10,-.16][i],0,side=z,spot=1) for z in(1,-1) for i in(0,1)];s.k['eyes']=ey([((.34,.055,z),.085,(.5,.5,z*6)) for z in(.065,-.065)],iris='#1f6a5a',bone=h,ir=1.2,white='#123a34')
    def coat(s,v,N,t): c=flatc(v,'#157a94',.06);c=mix(c,hexc('#0a2630'),smooth(.3,.8,np.sin((v[:,0]+.16)/.115*2*np.pi))*(t['ab']<.01)*.85);c=mix(c,hexc('#0f1a1c'),t['leg']<.004);c=mix(c,hexc('#2aa37a'),smooth(.3,.8,noise(v,9))*(t['th']<.01)*.6);return res(v,c,.22)
    s.save(o,coat,3200,.0075,lapv=1)
def plate(at,pts,bone,nb,colf,thick=.004):
    """flat wing from an outline, ribbed: both sides share it"""
    pass
@reg
def moth(o):
    s=Bug('moth',ground=0);s.meta.update(fly=1,skin=dict(amt=.2,det=50,bump=.3),gait='fly');s.bone('body',(0,0,0));h=s.bone('head',(.24,.02,0),'body');s.add(cone((.10,.02,0),(-.40,-.04,0),.13,.05,.05,0,tag='ab'),ell((.10,.03,0),(.17,.15,.15),.04,0,tag='th'),ell((.29,.02,0),(.085,.09,.10),.02,h,tag='h'))
    for sd,q in((1,'l'),(-1,'r')): n=s.bone(q+'n',(.34,.09,sd*.04),'head');s.add(ear((.34,.09,sd*.04),(.75,.45,sd*.55),(.0,.8,-.4*sd),.26,.045,.006,.3,.2,k=.008,bones=n,tag='an'))
    s.meta['wings']=[dict(at=[.10-.12*i,.10,z*.09],L=[.78,.58][i],W=[.36,.34][i],ang=[.20,-.52][i],b=0,side=z,kind='moth',tint=['#8f7152','#a68a68'][i]) for z in(1,-1) for i in(0,1)];s.k['eyes']=ey([((.33,.04,z),.042,(.6,.2,z*7)) for z in(.075,-.075)],bone=h)
    def coat(s,v,N,t): c=flatc(v,'#9c8263',.10);c=mix(c,hexc('#5b4531'),smooth(.1,.7,np.sin(v[:,0]*46))*(t['ab']<.01)*.6);c=mix(c,hexc('#d9c6a6'),(t['th']<.01)*.6);fl=np.where(t['an']<.006,0,1.);cm=np.tile(np.array([-.8,-.1,0],F),(len(v),1));cm=cm-N*(cm*N).sum(1,keepdims=True);return res(v,c,.7,fl.astype(F),None,cm)
    s.save(o,coat,2600,.0095,fur=.07,fo=dict(fq=80,lay=.6))
@reg
def bat(o):
    s=Bug('bat',ground=0);s.meta.update(fly=1,gait='fly');s.bone('body',(0,0,0));h=s.bone('head',(.20,.08,0),'body');r=.13
    s.add(cone((.12,.04,0),(-.26,-.04,0),.135,.09,.05,0,tag='b'),ell((.28,.12,0),(.125,.115,.115),.04,h,tag='h'),cone((.36,.10,0),(.46,.08,0),.06,.035,.03,h,tag='h'),ell((.49,.085,0),(.022,.018,.026),.006,h,tag='ns'))
    for sd,q in((1,'l'),(-1,'r')): e=s.bone(q+'e',(.24,.20,sd*.07),'head');s.add(ear((.24,.19,sd*.065),(-.05,1,sd*.42),(.92,0,.4*sd),.24,.075,.010,.3,.5,k=.015,bones=e,tag='ear'),cone((-.24,-.06,sd*.05),(-.34,-.14,sd*.07),.028,.014,.02,0,tag='ft'))
    # leather wings: fingers and skin
    V_=[];F_=[];C_=[];W_=[];nb=len(s.b)+4;nv=0
    for sd,q in((1,'l'),(-1,'r')):
        a=s.bone(q+'w1',(.10,.08,sd*.10),'body');b=s.bone(q+'w2',(.16,.10,sd*.46),q+'w1');sh=np.array([.10,.08,sd*.10]);wr=np.array([.24,.12,sd*.52]);tips=[np.array([.30,.10,sd*1.14]),np.array([-.02,.06,sd*1.02]),np.array([-.22,.03,sd*.78]),np.array([-.30,.0,sd*.50]),np.array([-.28,-.03,sd*.08])];org=[wr,wr,wr,wr,sh];g=9
        for j in range(4):
            p0,p1,o0,o1=tips[j],tips[j+1],org[j],org[j+1]
            for iu in range(g+1):
                u=iu/g;e0=o0+(p0-o0)*u;e1=o1+(p1-o1)*u
                for iv in range(g+1):
                    t=iv/g;p=e0*(1-t)+e1*t;p=p+(wr*.5+sh*.5-p)*.20*np.sin(np.pi*t)*u**2;p[1]-=.045*np.sin(np.pi*t)*u;V_.append(p);rib=abs(t-.5)*2;C_.append(hexc('#3a2620')*(1.0+.35*(rib<.86)*(.6+.4*np.sin(u*30+t*9))));w=np.zeros(nb);k=np.clip((abs(p[2])-.34)/.22,0,1);w[b]=k;w[a]=1-k;W_.append(w)
            for iu in range(g):
                for iv in range(g): x=nv+iu*(g+1)+iv;F_+=[(x,x+1,x+g+1),(x+1,x+g+2,x+g+1)]
            nv+=(g+1)**2
        for p,qq,rr in((sh,wr,.022),(wr,tips[0],.011),(wr,tips[1],.010),(wr,tips[2],.010),(wr,tips[3],.010)):
            D=norm(qq-p);x_=norm(np.cross(D,(1,.2,0)));y_=np.cross(D,x_);m0=nv
            for o_,rad in((p,rr),(qq,rr*.45)):
                for k in range(6): an=k/6*2*np.pi;V_.append(o_+(x_*np.cos(an)+y_*np.sin(an))*rad);C_.append(hexc('#241714'));w=np.zeros(nb);kk=np.clip((abs(o_[2])-.34)/.22,0,1);w[b]=kk;w[a]=1-kk;W_.append(w)
            F_+=[(m0+k,m0+(k+1)%6,m0+k+6) for k in range(6)]+[(m0+(k+1)%6,m0+(k+1)%6+6,m0+k+6) for k in range(6)];nv+=12
    v=np.array(V_,F);f=np.array(F_,np.uint32);n=len(v);s.k['parts']=[dict(name='wings',v=v,f=f,n=vnormals(v,f),c=np.array(C_,F),fur=np.zeros(n,F),furmax=0,rough=np.full(n,.55,F),kind=np.full(n,7),comb=np.zeros((n,3),F),w=np.array(W_,F))]
    s.meta['batw']=[[s.ix['lw1'],s.ix['lw2']],[s.ix['rw1'],s.ix['rw2']]];s.k['eyes']=ey([((.385,.155,z),.021,(.8,.2,z*6)) for z in(.055,-.055)],bone=h)
    def coat(s,v,N,t): c=flatc(v,'#5a3a2a',.12);c=mix(c,hexc('#8a6448'),smooth(.1,-.6,N[:,1])*.7);m=np.minimum(t['ear'],np.minimum(t['ns'],t['ft']))<.008;c=mix(c,hexc('#2a1a16'),m*1.);fl=np.where(m,.05,1.);fl*=np.where((t['h']<.02)&(v[:,0]>.36),.2,1);cm=np.tile(np.array([-.8,-.1,0],F),(len(v),1));cm=cm-N*(cm*N).sum(1,keepdims=True);return res(v,c,.6,fl.astype(F),None,cm)
    s.save(o,coat,3000,.0085,fur=.05,fo=dict(fq=100,lay=.6))
# ---- turtle, frog, toad, lizard wear the four-legged bones
def shellT(S,I,H): return [custom(lambda P:np.maximum((np.sqrt((((P-V(-.10,.30,0))/V(.60,.40,.45))**2).sum(1))-1)*.40,.20-P[:,1])-.004*np.sin(P[:,0]*1),V(-.75,.15,-.5),V(.55,.75,.5),.012,None,tag='shell'),ell((-.10,.22,0),(.64,.045,.49),.02,I['spine'],tag='rim')]
def coat_turtle(c):
    P=c.P;col=flatc(P,'#5f7038',.12);nz=fbm(P,8);sh=np.minimum(c.tag['shell'],c.tag['rim'])<.008;x=(P[:,0]+.10);z=P[:,2];hx=np.stack([x*3.4+((np.floor(z*3.4+.5)%2)*.5),z*3.4+.5],1)%1-.5;ed=np.max(np.abs(hx),axis=1);s1=flatc(P,'#4d4a24',.10);s1=mix(s1,hexc('#a8923e'),smooth(.35,.05,np.hypot(hx[:,0],hx[:,1])+nz*.06)*.8);s1=mix(s1,hexc('#1f1c10'),smooth(.40,.47,ed));rm=c.tag['rim']<c.tag['shell'];s1=mix(s1,hexc('#8a7a35'),rm*smooth(.0,.5,np.sin(np.arctan2(z,x)*22))*.8);col=mix(col,hexc('#d8c25a'),smooth(.25,.6,np.sin((P[:,1]*2+np.abs(z))*46))*(c.head+c.leg)*.55);col=np.where(sh[:,None],s1,col);r=finish(c,col,np.zeros(len(P),F),.46);r[2][sh]=.30;return r
SP['turtle']=dict(zf=.36,zh=.34,sq=1.2,fur=.0001,tris=5600,vox=.012,J=P4(.19,.80,.0,cy=.24,hy=.24,neck=(.16,.06),head=(.17,.08),tail=[(-.62,.20,0),(-.70,.16,0),(-.78,.13,0),(-.84,.11,0),(-.90,.10,0)],toe=.08),R=R4(.13,.13,.13,.095,.135,f=(.095,.08,.066),h=(.095,.08,.066),tail=(.045,.035,.026,.018,.008)),paw=(.07,.04,.06),toe=.4,claw=.4,pitch=-.05,H=dict(skull=(1.15,.85,.88),muz=(.50,.42,.46,.24,.24,.06),eye=(.62,.22,.60,.15),chk=.8,nose=0,look=(.45,.12,.88)),iris='#c9a02c',lid='#3a4522',open=.8,more=[shellT],meta=dict(skin=dict(amt=1.,det=40,bump=1.1),gait=dict(flex=.02,stride=1.6,bob=.2)),coat=coat_turtle)
def bulge(H,r,I): return [ell(H(.38,.62,s*.52),(r*.34,r*.32,r*.30),.05,I['head'],tag='brow') for s in(1,-1)]
def coat_frog(a,b,bel,spot,wart=0):
    def f(c):
        P=c.P;nz=fbm(P,6);col=flatc(P,a,.08);col=mix(col,hexc(b),smooth(.15,.45,nz)*smooth(-.2,.2,c.N[:,1])*.75);bd=np.sin(P[:,0]*22)>.4;col=mix(col,hexc(spot),bd*c.leg*.6);col=mix(col,hexc(bel),smooth(-.05,-.5,c.N[:,1])*.92)
        if wart: w=noise(P,24)>.42;col=mix(col,hexc('#4a3320'),w*(c.N[:,1]>-.1)*.6)
        return finish(c,col,np.zeros(len(P),F),.6 if wart else .2)
    return f
FR=dict(zf=.17,zh=.21,sq=1.12,fur=.0001,tris=5200,vox=.0115,kb=.14,J=dict(pelvis=(-.36,.34,0),spine=(-.10,.47,0),chest=(.18,.46,0),neck=(.26,.50,0),head=(.38,.53,0),f=[(.18,.36),(.10,.20,1.25),(.18,.07,1.2),(.27,.02,1.15)],h=[(-.34,.32),(.02,.30,1.75),(-.44,.10,1.5),(-.10,.02,1.62)],tail=[(-.44,.32,0),(-.45,.32,0),(-.46,.32,0),(-.47,.32,0),(-.48,.32,0)]),R=R4(.18,.24,.23,.21,.235,f=(.065,.046,.034),h=(.115,.060,.036),tail=(.03,.02,.02,.02,.02)),belly=(-.05,.32,.21),paw=(.07,.022,.055),hpaw=(.17,.020,.10),toe=1.1,claw=0,pitch=.10,H=dict(skull=(1.0,.72,1.10),muz=(.46,.40,.95,.24,.52,.10),eye=(.42,.74,.60,.24),chk=.95,nose=0,look=(.45,.35,.80),sink=.35,mouth=1,more=[bulge]),pupil='bar',iris='#d8a82c',open=.95,eyeo=dict(ir=.98,pr=.5),meta=dict(skin=dict(amt=.35,det=30,bump=.6),gait=dict(gait='hop',flex=.12,stride=2.6,jaw=.3)))
SP['frog']=dict(FR,lid='#3f6a22',coat=coat_frog('#4a7a2a','#2c4d1a','#e6e6c4','#27551a'))
SP['toad']=dict(FR,lid='#5a4428',iris='#c98a2c',R=dict(FR['R'],mid=.27,hip=.21,chest=.25),meta=dict(skin=dict(amt=1.2,det=17,bump=2.),gait=dict(gait='hop',flex=.12,stride=2.2,jaw=.3)),coat=coat_frog('#7d6a42','#594628','#cbbb95','#4a3820',1))
def coat_liz(c):
    P=c.P;nz=fbm(P,7);col=flatc(P,'#4a6d33',.12);col=mix(col,hexc('#24401c'),smooth(.1,.5,np.sin(P[:,0]*26+nz*2))*smooth(0,.5,c.N[:,1]+.2)*.75);col=mix(col,hexc('#d9d59a'),smooth(-.1,-.6,c.N[:,1])*.85);col=mix(col,hexc('#3aa0a8'),c.tail*smooth(.3,.8,c.T)*.7);return finish(c,col,np.zeros(len(P),F),.40)
SP['lizard']=dict(zf=.30,zh=.32,sq=1.05,fur=.0001,tris=5400,vox=.0105,J=P4(.18,1.05,.0,cy=.20,hy=.20,neck=(.18,.03),head=(.20,.05),tail=[(-.84,.18,0),(-1.15,.14,0),(-1.5,.11,0),(-1.85,.09,0),(-2.2,.09,0)],toe=.10),R=R4(.12,.135,.125,.095,.12,f=(.055,.042,.032),h=(.07,.05,.036),tail=(.095,.07,.05,.032,.01)),paw=(.055,.024,.05),toe=1.1,claw=.6,pitch=-.05,H=dict(skull=(1.15,.80,.88),muz=(1.05,.42,.48,.18,.20,.05),eye=(.60,.30,.62,.15),chk=.95,nose=0,look=(.4,.2,.9)),pupil='round',iris='#d99a2c',lid='#35591f',open=.85,meta=dict(skin=dict(amt=1.,det=60,bump=1.),gait=dict(gait='trot',flex=.03,stride=2.4,bob=.3,tail=dict(wave=.05,side=2.6))),coat=coat_liz)
if __name__=='__main__':
    from multiprocessing import Pool
    O='./work/out/c'
    def go(k):
        try: MK[k](O) if k in MK else build(k,SP[k],O)
        except Exception as e:
            import traceback;traceback.print_exc();print('FAIL',k,e)
    with Pool(2) as p: p.map(go,sys.argv[1:] or list(MK)+['turtle','frog','toad','lizard'],chunksize=1)
