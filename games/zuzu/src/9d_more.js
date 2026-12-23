// ---------- late additions: moving scenery on the world maps too ----------
{const E0=enterMap,D0=drawMap;
 enterMap=function(){E0();try{const hb=G.at>31,C=hb?campOf(G.at):null,r=rng(hb?313:131),set=LIFE_SET.find(q=>q[0].test(hb?'sky':'beach')),L=[];
   for(let i=0;i<LV.length;i++){if((i>31)!==hb||(hb&&campOf(i)!==C))continue;const p=npos(i);for(let j=0;j<2;j++){const air=true,kinds=set[1],k=kinds[floor(r()*kinds.length)],pal=set[4],q={c:pal[floor(r()*pal.length)],c2:pal[floor(r()*pal.length)],r:r(),q:r(),ph:r()*TAU,dark:hb},a=r()*TAU,d=air?1.5+r()*3:1.7+r()*.8;
     const[m,f]=LIFE[k]({x:p.x+cos(a)*d,y:p.y+(air?2.4+r()*2.4:-.05),z:-(p.z+sin(a)*d)},q,0);m.scale.multiplyScalar(air?.6:.5);V.grp.add(m);L.push(f)}}
   V.mapLife=L}catch(e){console.warn('map life',e);V.mapLife=null}};
 drawMap=function(dt,o){const v=D0(dt,o);if(V.mapLife)for(const f of V.mapLife)f(V.t);return v}}
