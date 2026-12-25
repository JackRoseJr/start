# A walking skeleton on the same seventeen joints as the people. Produced by Jack Orville Rose Jr.
from bugs import *
import struct
b=open('./work/ppl/out/cop.bin','rb').read();n=struct.unpack('<I',b[:4])[0];h=json.loads(b[4:4+n])
GN=['hips','spine','chest','neck','head','uaL','faL','haL','uaR','faR','haR','thL','shL','ftL','thR','shR','ftR']
import sys;sys.path.insert(0,'./work/ppl')
def main(o,GN):
    J=dict(zip(GN,[np.array(x) for x in h['J']]));P=dict(hips=None,spine='hips',chest='spine',neck='chest',head='neck',uaL='chest',faL='uaL',haL='faL',uaR='chest',faR='uaR',haR='faR',thL='hips',shL='thL',ftL='shL',thR='hips',shR='thR',ftR='shR')
    s=Bug('skeleton',ground=0);s.meta.update(rig='human',skin=dict(amt=.8,det=22,bump=.9))
    ord_=['hips','spine','chest','neck','head','uaL','faL','haL','uaR','faR','haR','thL','shL','ftL','thR','shR','ftR']
    for k in ord_: s.bone(k,J[k],P[k])
    I=s.ix;b_=lambda k,a,c,r1,r2,kk=.02,t='b':s.add(cone(a,c,r1,r2,kk,I[k],tag=t))
    def lb(k,a,c,r):   # a long bone with knuckled ends
        a=np.array(a);c=np.array(c);s.add(cone(a,lerp(a,c,.5),r*1.0,r*.72,.012,I[k],tag='b'),cone(lerp(a,c,.5),c,r*.72,r*1.0,.012,I[k],tag='b'),ell(a,(r*1.55,)*3,.012,I[k],tag='b'),ell(c,(r*1.6,r*1.3,r*1.6),.012,I[k],tag='b'))
    H=J['hips'];C=J['chest'];N=J['neck'];Hd=J['head'];S=J['spine']
    for i in range(16): t=i/15;p=np.array([0,H[1]+.02+(N[1]+.02-H[1])*t,H[2]+.045+.03*np.sin(t*5)*(1)]);k='hips' if t<.15 else 'spine' if t<.5 else 'chest' if t<.9 else 'neck';s.add(ell(p,(.022,.013,.022),.005,I[k],tag='b'),ell(p+[0,0,.028],(.006,.010,.018),.006,I[k],tag='b'))
    for i in range(4): p=np.array([0,N[1]+.02+i*(Hd[1]-N[1])/3.2,N[2]+.02]);s.add(ell(p,(.018,.011,.018),.005,I['neck'],tag='b'))
    for i in range(10):   # ribs
        t=i/9;y=C[1]+.10-.27*t;w=.075+.065*np.sin(np.pi*min(1,.25+t*.62));d=.082+.03*np.sin(np.pi*min(1,.25+t*.6));z=C[2]-.01;pts=[(w*np.sin(a),y-.045*(1-np.cos(a))*.8-.02*t,z+.045-d*(1-np.cos(a))*.95) for a in np.linspace(.12,np.pi*(.93 if t<.72 else .70),9)]
        for sd in(1,-1):
            q=[np.array(p)*[sd,1,1] for p in pts]
            for a,c in zip(q,q[1:]): s.add(cone(a,c,.0085,.0085,.004,I['chest'] if t<.65 else I['spine'],tag='b'))
    s.add(cone((0,C[1]+.09,C[2]-.125),(0,C[1]-.09,C[2]-.135),.017,.011,.01,I['chest'],sq=.45,sqax=(0,0,1),tag='b'))
    for sd,q in((-1,'L'),(1,'R')):
        U=J['ua'+q];sd=np.sign(U[0]);s.add(cone((sd*.02,N[1]-.01,C[2]-.10),(U[0]*.95,U[1]+.03,U[2]-.01),.011,.012,.008,I['chest'],tag='b'),cone((U[0]*.9,U[1]+.02,U[2]+.03),(U[0]*.45,C[1]-.04,C[2]+.085),.040,.012,.02,I['chest'],sq=.28,sqax=(0,.1,1),tag='b'))
        lb('ua'+q,U,J['fa'+q],.0165);D=J['ha'+q]-J['fa'+q];pz=np.array([0,0,.012]);s.add(cone(J['fa'+q]+pz,J['ha'+q]+pz,.012,.009,.006,I['fa'+q],tag='b'),cone(J['fa'+q]-pz,J['ha'+q]-pz,.009,.012,.006,I['fa'+q],tag='b'));hd=norm(D)
        s.add(ell(J['ha'+q]+hd*.02,(.022,.018,.026),.01,I['ha'+q],tag='b'))
        for f in range(4): a=J['ha'+q]+hd*.035+np.array([0,0,(f-1.5)*.014]);c=a+hd*.055;e=c+hd*.035+np.array([0,-.018,-.004]);g=e+hd*.018+np.array([0,-.02,-.004]);s.add(cone(a,c,.0065,.006,.004,I['ha'+q],tag='b'),cone(c,e,.0072,.005,.003,I['ha'+q],tag='b'),cone(e,g,.0058,.003,.003,I['ha'+q],tag='b'))
        T=J['th'+q];K=J['sh'+q];Fz=J['ft'+q];s.add(ell((T[0]*.72,H[1]+.03,H[2]+.02),(.030,.075,.062),.03,I['hips'],rot=frame((1,.35*sd,.3)),tag='b'),cone((T[0]*.9,T[1]-.01,T[2]),(sd*.015,H[1]-.085,H[2]-.05),.018,.012,.012,I['hips'],tag='b'),cone((T[0]*.8,T[1],T[2]+.01),(T[0]*.7,H[1]-.11,H[2]+.02),.016,.016,.012,I['hips'],tag='b'));lb('th'+q,T,K,.021);s.add(ell(K+[0,.005,-.035],(.018,.02,.010),.006,I['sh'+q],tag='b'));lb('sh'+q,K-[0,.02,0],Fz,.0175);s.add(cone(K+[sd*.022,-.03,.01],Fz+[sd*.02,0,.008],.006,.007,.006,I['sh'+q],tag='b'),ell(Fz+[0,-.035,.035],(.022,.022,.035),.012,I['ft'+q],tag='b'))
        for f in range(5): a=Fz+[(f-2)*.012,-.028,-.03];c=Fz+[(f-2)*.0165,-.052,-.115];e=c+np.array([(f-2)*.002,-.012,-.045]);s.add(cone(a,c,.008,.006,.006,I['ft'+q],tag='b'),cone(c,e,.0068,.004,.003,I['ft'+q],tag='b'))
    s.add(ell((0,H[1]-.02,H[2]+.055),(.032,.055,.018),.02,I['hips'],tag='b'))
    y=Hd[1]+.085;z=Hd[2]-.015;hh=I['head'];s.add(ell((0,y+.028,z+.012),(.074,.080,.094),.02,hh,tag='sk'),ell((0,y-.018,z-.052),(.050,.048,.042),.025,hh,tag='sk'),cone((-.024,y-.055,z-.074),(.024,y-.055,z-.074),.020,.020,.015,hh,tag='sk'))
    for sd in(1,-1): s.add(cone((sd*.046,y-.022,z-.066),(sd*.066,y-.024,z-.01),.011,.007,.008,hh,tag='sk'))
    s.add(cone((-.040,y-.118,z-.072),(.040,y-.118,z-.072),.014,.014,.012,hh,tag='sk'));[s.add(cone((sd*.040,y-.118,z-.072),(sd*.058,y-.062,z-.002),.013,.011,.01,hh,tag='sk')) for sd in(1,-1)]
    for sd in(1,-1): s.add(ell((sd*.030,y-.002,z-.088),(.021,.019,.032),.008,hh,op='-'))
    s.add(ell((0,y-.034,z-.10),(.010,.016,.024),.005,hh,op='-'))
    for i in range(8):
        x=(i-3.5)*.0088;zz=z-.0945+.9*x*x*6; s.add(ell((x,y-.074,zz),(.0042,.0085,.0045),.0015,hh,tag='tooth'),ell((x,y-.096,zz+.003),(.0040,.0085,.0045),.0015,hh,tag='tooth'))
    def coat(s,v,N,t): c=flatc(v,'#d8ccae',.08);c=mix(c,hexc('#8a7448'),smooth(.0,.6,fbm(v,16))*.55);c=mix(c,hexc('#efe8d6'),smooth(.004,0,t['tooth']));return res(v,c,.5)
    s.save(o,coat,9000,.0052,sym=False,lapv=1,blend=.02)
import folk
main('./work/out/c',list(folk.GN))
