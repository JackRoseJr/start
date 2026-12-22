(async()=>{const T=__T,out={};T.visitLib(-1);await new Promise(r=>setTimeout(r,700));
T.FLR[1].g.visible=false;T.P.floor=2;T.FLR[2].g.visible=true;const [x,z]=T.toW(2,2.95,1.9);T.P.x=x;T.P.z=z;T.P.gyS=0;
const [a,b]=T.toL(2,T.P.x,T.P.z);out.ab=[a,b];out.inT=T.FLR[2].inTower(x,z);out.h=T.FLR[2].gy(x,z);out.ride=T.P.ride;out.seat=T.P.seat;out.upd=T.FLR[2].upd.length;
T.extraUpdate(.02,1);out.f=T.P.floor;out.cur=T.curFloor?1:0;return out})()
