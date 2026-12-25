# The bandits. Produced by Jack Orville Rose Jr.
from gear import *
import sys
SP={}
FT=dict(tip='#d8cdbb',tipA=.35)
def coat_raccoon(c):
    P,q,N=c.P,c.q,c.N;n=len(P);nz=fbm(P,7);n2=noise(P,26)
    col=np.tile(hexc('#7d7367'),(n,1));col=mix(col,hexc('#463f39'),smooth(.35,.95,N[:,1]+nz*.35)*.8);col=mix(col,hexc('#a59a8b'),smooth(-.1,-.75,N[:,1]+nz*.3)*.8);col*=1+.16*n2[:,None]
    leg=c.leg;col=mix(col,hexc('#4a4039'),leg*smooth(.55,.12,c.y)*.8);col=mix(col,hexc('#2c2521'),leg*c.paw*.6)
    # tail: pale rings and dark rings
    w=np.sin((c.T*5.6+.28+nz*.035)*2*np.pi);ring=smooth(-.12,.2,w)*smooth(.10,.2,c.T);tl=mix(np.tile(hexc('#a89a86'),(n,1)),hexc('#241d1a'),ring);tl=mix(tl,hexc('#1a1513'),smooth(.88,.93,c.T));col=col+(tl-col)*(c.tail*smooth(.0,.1,c.T))[:,None]
    # face
    x,y,z=q[:,0],q[:,1],np.abs(q[:,2]);w1=nz*.07;ex,ey,ez,er=c.S['H']['eye'];face=np.tile(hexc('#8d8276'),(n,1));face=mix(face,hexc('#5d544c'),smooth(.35,.9,y))
    white=hexc('#e9e2d6');blk=hexc('#17120f')
    face=mix(face,white,smooth(.62,.8,x+w1)*smooth(.34,.2,y));brow=smooth(.15,.05,np.abs(y-(ey+.40-.22*np.maximum(z-ez,0))+w1))*smooth(.12,.24,z)*smooth(1.12,.95,z)*smooth(-.1,.2,x);face=mix(face,white,brow)
    my=y-(ey-.07)+.50*np.maximum(z-ez,0)-.25*np.maximum(ez-z,0)+w1;mask=smooth(.33,.23,np.abs(my)*(1+.25*smooth(ez,1.,z)))*smooth(.06,.2,z+x*.05)*smooth(-.42,-.12,x);face=mix(face,blk,mask)
    stripe=smooth(.14,.07,z+w1*.6)*smooth(-.35,-.1,y)*smooth(.9,.6,y);face=mix(face,blk,stripe*smooth(1.75,1.6,x)*.9);face=mix(face,white,smooth(-.3,-.45,y)*smooth(.3,.6,x));ruff=smooth(.78,1.0,z)*smooth(-.95,-.5,y)*smooth(-.12,-.34,y)*smooth(.4,.0,x);face=mix(face,white,ruff*.75)
    col=col+(face-col)*c.head[:,None];e=c.earm;rim=smooth(.35,.75,(np.linalg.norm(q-np.array([-.1,.62,0]),axis=1)*0+smooth(.95,1.18,y)));col=mix(col,hexc('#3a322d'),e*.9);col=mix(col,white,e*smooth(1.02,1.16,y)*.85);col=mix(col,hexc('#b7a79a'),c.ein*smooth(1.14,1.0,y)*.7)
    fur=furmap(c,body=.92,head=.34,muz=.10,leg=.4,paw=.10,tail=1.1,ear=.14,belly=1.05,cheek=.75);return finish(c,col,fur)
SP['raccoon']=dict(zf=.175,zh=.20,sq=.88,kb=.17,fur=.135,tris=15000,vox=.0095,
 J=dict(pelvis=(-.60,.72,0),spine=(-.12,.83,0),chest=(.38,.70,0),neck=(.58,.79,0),head=(.82,.90,0),f=[(.42,.56),(.34,.34),(.41,.12),(.52,.035)],h=[(-.56,.58),(-.38,.36,1.12),(-.66,.17,1.05),(-.50,.035,1.05)],tail=[(-.88,.66,0),(-1.15,.55,0),(-1.42,.49,0),(-1.70,.49,0),(-1.98,.58,0)]),
 R=dict(hip=.30,mid=.31,chest=.275,neck=.175,head=.265,f=(.10,.072,.052),h=(.165,.095,.055),tail=(.10,.115,.12,.11,.06)),
 belly=(-.12,.60,.27),paw=(.085,.045,.058),hpaw=(.115,.045,.06),toe=.62,claw=.42,pitch=-.12,
 H=dict(skull=(.95,.88,1.0),muz=(.92,.40,.42,.17,.175,.14),eye=(.70,.14,.40,.175),chk=1.15,nose=.15,ear=dict(at=(-.14,.60,.60),up=(-.10,1,.42),face=(.92,.0,.5),L=.80,W=.33,th=.055,tip=.72,bend=.45)),
 scarf=dict(at=(.56,.76,0),ax=(.86,.42,0),r=.42,w=.055,knot=(.44,1.02,.03),len=.66,col='#9c1c16'),strap=dict(at=(.10,.70,0),n=(.62,.30,.42),pouch=(-.06,.62,.355),sz=(.135,.105,.052)),wear=wear,scarfat=(.42,1.02,.03),whisk=(9,1.5),iris='#4a2c16',fo=FT,coat=coat_raccoon)
