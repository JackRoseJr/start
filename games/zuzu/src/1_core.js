/* Zuzu and the Wind-Up Isles. Produced by Jack Orville Rose Jr. */
const {sin,cos,abs,min,max,floor,ceil,round,hypot,atan2,sqrt,sign,PI,pow}=Math,TAU=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t),damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const rng=s=>{let a=s*2654435769>>>0;return()=>{a=a+0x6D2B79F5>>>0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const hash=(x,y=0,z=0)=>{let h=(x*374761393+y*668265263+z*982451653)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const noise=(x,s=0)=>{const i=floor(x),f=smooth(x-i);return lerp(hash(i,s),hash(i+1,s),f)};
const noise2=(x,y,s=0)=>{const i=floor(x),j=floor(y),f=smooth(x-i),g=smooth(y-j);return lerp(lerp(hash(i,j,s),hash(i+1,j,s),f),lerp(hash(i,j+1,s),hash(i+1,j+1,s),f),g)};
const HAS=typeof window!=='undefined';

// ----- what the player has done, kept in the browser -----
const FRESH=()=>({v:1,at:0,at2:32,at3:50,done:{},prism:{},best:{},lives:5,figs:0,keys:{},ended:0,true:0,secs:0,opt:null});
const OPT0={mus:7,rec:true,sfx:8,look:0,gentle:false,shake:true,lives:true,res:0};
let S=FRESH(),OPT={...OPT0};
function save(){try{localStorage.setItem('zuzu-1',JSON.stringify(S))}catch(e){}}
function saveOpt(){try{localStorage.setItem('zuzu-opt',JSON.stringify(OPT))}catch(e){}}
function loadAll(){try{Object.assign(OPT,JSON.parse(localStorage.getItem('zuzu-opt')||'{}'));const s=JSON.parse(localStorage.getItem('zuzu-1')||'null');if(s&&s.v===1){S=Object.assign(FRESH(),s);return true}}catch(e){}return false}
// inside the Game library page the game offers its own way back
const LIB=HAS&&/[?&]library\b/.test(location.search)&&parent!==window,libSay=m=>{try{parent.postMessage(m,location.origin)}catch(e){}};
if(LIB)libSay({type:'library:back',show:false});

// ----- keys, controller and touch all end up here -----
const KEYS={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',KeyJ:'jump',KeyK:'twirl',KeyE:'twirl',ShiftLeft:'twirl',ShiftRight:'twirl',KeyX:'twirl',Enter:'ok',Escape:'pause',KeyP:'pause',Backspace:'back',KeyF:'look',KeyC:'crouch',KeyL:'crouch',ControlLeft:'crouch'};
const In={held:{},hit:{},ax:0,ay:0,down(a){if(!this.held[a])this.hit[a]=1;this.held[a]=1},up(a){this.held[a]=0},clear(){this.hit={}},
  vec(){let x=(this.held.right?1:0)-(this.held.left?1:0),y=(this.held.up?1:0)-(this.held.down?1:0);if(!x&&!y){x=this.ax;y=-this.ay}const l=hypot(x,y);return l<.22?[0,0]:l>1?[x/l,y/l]:[x,y]}};
const padWas={};
function readPad(){const l=navigator.getGamepads?navigator.getGamepads():[];for(const p of l){if(!p||!p.connected)continue;const M={0:'jump',1:'back',2:'twirl',3:'twirl',4:'crouch',6:'crouch',5:'look',7:'lookback',9:'pause',12:'up',13:'down',14:'left',15:'right'};
  for(const i in M){const v=!!(p.buttons[i]&&p.buttons[i].pressed);if(v&&!padWas[i]){In.down(M[i]);if(i==='0')In.hit.ok=1;if(i==='1')In.down('crouch');In.pad=1}if(!v&&padWas[i]){In.up(M[i]);if(i==='1')In.up('crouch')}padWas[i]=v}
  const ax=p.axes[0]||0,ay=p.axes[1]||0;if(hypot(ax,ay)>.25){In.ax=ax;In.ay=ay;padWas.st=1;In.pad=1;const d=abs(ax)>abs(ay)?(ax<0?'left':'right'):(ay<0?'up':'down');if(padWas.d!==d&&hypot(ax,ay)>.6){In.hit[d]=1;padWas.d=d}}else{padWas.d='';if(padWas.st){In.ax=In.ay=0;padWas.st=0}}return}}
