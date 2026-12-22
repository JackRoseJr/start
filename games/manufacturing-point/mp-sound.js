// Produced by Jack Orville Rose Jr.
/* Manufacturing Point — procedural machine sound (Web Audio, no files). Off until the player presses the 🔊 button.
   Six shared voices follow the nearest running stations. Each voice = looping noise through a filter + one low tone,
   with volume from distance, quieter and duller when the listener is on a different level. */
(function(){
var S=window.MPSound={on:false,ctx:null,voices:[],list:null,tNext:0};
var R=30,NV=6,KEY='mp.sound';
var REC={pump:{tone:118,tg:.05,nf:420,nq:.8,nt:'bandpass',ng:.22},fan:{tone:62,tg:.05,nf:320,nq:.4,nt:'lowpass',ng:.45},heat:{tone:48,tg:.07,nf:170,nq:.5,nt:'lowpass',ng:.5},cut:{tone:210,tg:.02,nf:2400,nq:1.1,nt:'bandpass',ng:.3},elec:{tone:100,tg:.06,nf:240,nq:2,nt:'bandpass',ng:.06},lab:{tone:0,tg:0,nf:900,nq:.5,nt:'lowpass',ng:.05},def:{tone:90,tg:.02,nf:700,nq:.6,nt:'lowpass',ng:.16}};
var KIND={pumpstation:'pump',pumpjack:'pump',cooltank:'pump',filter:'fan',coolingtower:'fan',compressor:'fan',vacuum:'fan',chiller:'fan',melt:'heat',furnace:'heat',eaf:'heat',glassfurnace:'heat',rotkiln:'heat',firelab:'heat',cnc:'cut',grinder:'cut',saw:'cut',blast:'cut',shear:'cut',shredder:'cut',crusher:'cut',mill:'cut',router:'cut',polish:'cut',xfmr:'elec',ups:'elec',genset:'elec',rectifier:'elec',tensile:'lab',charpy:'lab',cmm:'lab',oes:'lab',xray:'lab',control:'lab',stores:'lab',lab:'lab',mixer:'pump'};
function noiseBuf(c){var n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){var w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=(w*.5+l*7)*.5;}return b;}
function init(){if(S.ctx)return true;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;try{var c=S.ctx=new AC();S.out=c.createGain();S.out.gain.value=.5;S.out.connect(c.destination);var nb=noiseBuf(c);
 for(var i=0;i<NV;i++){var src=c.createBufferSource();src.buffer=nb;src.loop=true;src.playbackRate.value=.9+i*.05;var f=c.createBiquadFilter(),g=c.createGain(),o=c.createOscillator(),og=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;
  o.type='sawtooth';o.frequency.value=80;og.gain.value=0;g.gain.value=0;var lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=400;
  src.connect(f);f.connect(g);o.connect(lp);lp.connect(og);og.connect(g);if(p){g.connect(p);p.connect(S.out);}else g.connect(S.out);src.start();o.start();S.voices.push({f:f,g:g,o:o,og:og,p:p,id:null});}
 return true;}catch(e){console.warn('sound',e);S.ctx=null;return false;}}
S.set=function(on){S.on=!!on;try{localStorage.setItem(KEY,on?'1':'0');}catch(e){}if(on){if(!init()){S.on=false;return;}if(S.ctx.state==='suspended')S.ctx.resume();}else if(S.ctx){S.voices.forEach(function(v){v.g.gain.setTargetAtTime(0,S.ctx.currentTime,.1);});S.ctx.suspend&&setTimeout(function(){if(!S.on&&S.ctx)S.ctx.suspend();},400);}
 var b=document.getElementById('mp-snd');if(b){b.textContent=S.on?'🔊 Machines: on':'🔈 Machines: off';b.setAttribute('aria-pressed',S.on);}};
function build(WS){var o=[],st=WS.st||{};for(var id in st){var w=st[id];if(!w.g)continue;var e=w.g.matrixWorld.elements,d=window.SIM&&SIM.st&&SIM.st[id]&&SIM.st[id].def;o.push({id:id,x:e[12],y:e[13],z:e[14],rec:REC[KIND[d&&d.k]||'def']});}return o;}
S.tick=function(cam,yaw,WS,dt){if(!S.on||!S.ctx||S.ctx.state!=='running')return;S.tNext-=dt;if(S.tNext>0)return;S.tNext=.12;
 if(!S.list||S.list.n!==Object.keys(WS.st).length){S.list=build(WS);S.list.n=Object.keys(WS.st).length;}
 var c=S.ctx.currentTime,ly=cam.y-1.7,best=[];
 for(var i=0;i<S.list.length;i++){var s=S.list[i],dx=s.x-cam.x,dz=s.z-cam.z,dy=s.y-ly,d=Math.sqrt(dx*dx+dz*dz);if(d>R)continue;var lv=Math.abs(dy)>3;var g=Math.pow(1-d/R,1.6)*(lv?.3:1);var w=WS.st[s.id];var run=w&&w.v==='RUN'?1:.12;best.push({s:s,g:g*run,lv:lv,dx:dx,dz:dz});}
 best.sort(function(a,b){return b.g-a.g;});
 for(var j=0;j<NV;j++){var v=S.voices[j],b=best[j];if(!b||b.g<.01){v.g.gain.setTargetAtTime(0,c,.15);v.og.gain.setTargetAtTime(0,c,.15);continue;}
  var r=b.s.rec;if(v.id!==b.s.id){v.id=b.s.id;v.f.type=r.nt;v.f.Q.value=r.nq;v.o.frequency.setTargetAtTime(r.tone||80,c,.05);}
  v.f.frequency.setTargetAtTime(r.nf*(b.lv?.5:1),c,.1);v.g.gain.setTargetAtTime(Math.min(1,b.g*1.4)*r.ng*3,c,.12);v.og.gain.setTargetAtTime(r.tone?r.tg*5:0,c,.12);
  if(v.p){var rx=Math.cos(yaw),rz=-Math.sin(yaw);var side=(b.dx*rx+b.dz*rz)/Math.max(4,Math.hypot(b.dx,b.dz));v.p.pan.setTargetAtTime(Math.max(-1,Math.min(1,side)),c,.1);}}};
function ui(){if(document.getElementById('mp-snd'))return;var b=document.createElement('button');b.id='mp-snd';b.type='button';b.textContent='🔈 Machines: off';b.title='Machine sound: louder near running machines, muffled through floors. Click to turn on.';b.onclick=function(){S.set(!S.on);};document.body.appendChild(b);}
document.addEventListener('visibilitychange',function(){if(!S.ctx)return;if(document.hidden)S.ctx.suspend();else if(S.on)S.ctx.resume();});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui);else ui();
})();
