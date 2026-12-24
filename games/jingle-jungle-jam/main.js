var kl="188dev";var Hd=0,zh=1,zd=2;var Xa=1,Dl=2,kr=3,Ci=0,zn=1,Sn=2,Ji=0,si=1,bt=2,Gh=3,Vh=4,Gd=5;var Hs=100,Vd=101,Wd=102,Xd=103,qd=104,Yd=200,$d=201,Zd=202,Jd=203,Wh=204,Xh=205,jd=206,Kd=207,Qd=208,ef=209,tf=210,nf=211,sf=212,rf=213,af=214,Qo=0,el=1,tl=2,_r=3,nl=4,il=5,sl=6,rl=7,qh=0,of=1,lf=2,Pi=0,qa=1,Ya=2,$a=3,zs=4,Yh=5,Za=6,Ja=7;var $h=300,Gs=301,Dr=302,Nl=303,Ul=304,Ei=1e3,Ti=1001,al=1002,Mn=1003,cf=1004;var ja=1005;var Bn=1006,Fl=1007;var ji=1008;var Vn=1009,Zh=1010,Jh=1011,Nr=1012,Ol=1013,xi=1014,ri=1015,wn=1016,Bl=1017,Hl=1018,Vs=1020,jh=35902,Kh=35899,Qh=1021,eu=1022,vi=1023,Wi=1026,Ki=1027,zl=1028,Gl=1029,ys=1030,Vl=1031;var Wl=1033,Ka=33776,Qa=33777,eo=33778,to=33779,Xl=35840,ql=35841,Yl=35842,$l=35843,Zl=36196,Jl=37492,jl=37496,Kl=37488,Ql=37489,no=37490,ec=37491,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,dc=37819,fc=37820,pc=37821,mc=36492,gc=36494,xc=36495,vc=36283,yc=36284,io=36285,bc=36286;var ca=2300,ol=2301,jo=2302,Ph=2303,Ih=2400,Lh=2401,kh=2402;var hf=3200;var _c=0,uf=1,Qi="",Kt="srgb",ha="srgb-linear",ua="linear",Ct="srgb";var Ko=7680;var df=519,ff=512,pf=513,mf=514,tu=515,gf=516,xf=517,nu=518,iu=519,su=35044;var ru="300 es",ni=2e3,Mr=2001;function bp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=da("canvas");return i.style.display="block",i}var sd={},Sr=null;function fa(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function yf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=yf(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=yf(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function aa(...i){let e=i.join(" ");e in sd||(sd[e]=!0,et(...i))}function bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _f={[Qo]:Qo,[tl]:sl,[nl]:nl,[_r]:il,[el]:el,[sl]:tl,[rl]:rl,[il]:_r},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sh=Math.PI/180,ll=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Sp(i,e){return(i%e+e)%e}function rh(i,e,t){return(1-t)*i+t*e}function Mf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],p=r[a+0],x=r[a+1],h=r[a+2],y=r[a+3];if(m!==y||l!==p||c!==x||u!==h){let f=l*p+c*x+u*h+m*y;f<0&&(p=-p,x=-x,h=-h,y=-y,f=-f);let d=1-o;if(f<.9995){let g=Math.acos(f),b=Math.sin(g);d=Math.sin(d*g)/b,o=Math.sin(o*g)/b,l=l*d+p*o,c=c*d+x*o,u=u*d+h*o,m=m*d+y*o}else{l=l*d+p*o,c=c*d+x*o,u=u*d+h*o,m=m*d+y*o;let g=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=g,c*=g,u*=g,m*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],p=r[a+1],x=r[a+2],h=r[a+3];return e[t]=o*h+u*m+l*x-c*p,e[t+1]=l*h+u*p+c*m-o*x,e[t+2]=c*h+u*x+o*p-l*m,e[t+3]=u*h-o*m-l*p-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),p=l(n/2),x=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=p*u*m+c*x*h,this._y=c*x*m-p*u*h,this._z=c*u*h+p*x*m,this._w=c*u*m-p*x*h;break;case"YXZ":this._x=p*u*m+c*x*h,this._y=c*x*m-p*u*h,this._z=c*u*h-p*x*m,this._w=c*u*m+p*x*h;break;case"ZXY":this._x=p*u*m-c*x*h,this._y=c*x*m+p*u*h,this._z=c*u*h+p*x*m,this._w=c*u*m-p*x*h;break;case"ZYX":this._x=p*u*m-c*x*h,this._y=c*x*m+p*u*h,this._z=c*u*h-p*x*m,this._w=c*u*m+p*x*h;break;case"YZX":this._x=p*u*m+c*x*h,this._y=c*x*m+p*u*h,this._z=c*u*h-p*x*m,this._w=c*u*m-p*x*h;break;case"XZY":this._x=p*u*m-c*x*h,this._y=c*x*m-p*u*h,this._z=c*u*h+p*x*m,this._w=c*u*m+p*x*h;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],m=t[10],p=n+o+m;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>m){let x=2*Math.sqrt(1+n-o-m);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>m){let x=2*Math.sqrt(1+o-n-m);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+m-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new L,rd=new ii,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],p=n[2],x=n[5],h=n[8],y=s[0],f=s[3],d=s[6],g=s[1],b=s[4],M=s[7],T=s[2],R=s[5],v=s[8];return r[0]=a*y+o*g+l*T,r[3]=a*f+o*b+l*R,r[6]=a*d+o*M+l*v,r[1]=c*y+u*g+m*T,r[4]=c*f+u*b+m*R,r[7]=c*d+u*M+m*v,r[2]=p*y+x*g+h*T,r[5]=p*f+x*b+h*R,r[8]=p*d+x*M+h*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=u*a-o*c,p=o*l-u*r,x=c*r-a*l,h=t*m+n*p+s*x;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/h;return e[0]=m*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=p*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return aa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(e,t)),this}rotate(e){return aa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return aa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},oh=new ot,ad=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){let i={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ha]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var yt=Tp();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=da("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,Tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lh(s[a].image)):r.push(lh(s[a]))}else r=lh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var wp=0,ch=new L,Hn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=Bn,a=ji,o=vi,l=Vn,c=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=bs(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=$h;Hn.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],m=l[8],p=l[1],x=l[5],h=l[9],y=l[2],f=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(m-y)<.01&&Math.abs(h-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(m+y)<.1&&Math.abs(h+f)<.1&&Math.abs(c+x+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(x+1)/2,T=(d+1)/2,R=(u+p)/4,v=(m+y)/4,_=(h+f)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,t),this}let g=Math.sqrt((f-h)*(f-h)+(m-y)*(m-y)+(p-u)*(p-u));return Math.abs(g)<.001&&(g=1),this.x=(f-h)/g,this.y=(m-y)/g,this.z=(p-u)/g,this.w=Math.acos((c+x+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=o.depth>1)}this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,m,p,x,h,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,m,p,x,h,y,f)}set(e,t,n,s,r,a,o,l,c,u,m,p,x,h,y,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=m,d[14]=p,d[3]=x,d[7]=h,d[11]=y,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*u,x=a*m,h=o*u,y=o*m;t[0]=l*u,t[4]=-l*m,t[8]=c,t[1]=x+h*c,t[5]=p-y*c,t[9]=-o*l,t[2]=y-p*c,t[6]=h+x*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,x=l*m,h=c*u,y=c*m;t[0]=p+y*o,t[4]=h*o-x,t[8]=a*c,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=x*o-h,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,x=l*m,h=c*u,y=c*m;t[0]=p-y*o,t[4]=-a*m,t[8]=h+x*o,t[1]=x+h*o,t[5]=a*u,t[9]=y-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,x=a*m,h=o*u,y=o*m;t[0]=l*u,t[4]=h*c-x,t[8]=p*c+y,t[1]=l*m,t[5]=y*c+p,t[9]=x*c-h,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,x=a*c,h=o*l,y=o*c;t[0]=l*u,t[4]=y-p*m,t[8]=h*m+x,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*m+h,t[10]=p-y*m}else if(e.order==="XZY"){let p=a*l,x=a*c,h=o*l,y=o*c;t[0]=l*u,t[4]=-m,t[8]=c*u,t[1]=p*m+y,t[5]=a*u,t[9]=x*m-h,t[2]=h*m-x,t[6]=o*u,t[10]=y*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Ap)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),os.crossVectors(n,$n),os.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),os.crossVectors(n,$n)),os.normalize(),Mo.crossVectors($n,os),s[0]=os.x,s[4]=Mo.x,s[8]=$n.x,s[1]=os.y,s[5]=Mo.y,s[9]=$n.y,s[2]=os.z,s[6]=Mo.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],p=n[9],x=n[13],h=n[2],y=n[6],f=n[10],d=n[14],g=n[3],b=n[7],M=n[11],T=n[15],R=s[0],v=s[4],_=s[8],I=s[12],C=s[1],N=s[5],B=s[9],D=s[13],O=s[2],G=s[6],J=s[10],X=s[14],ie=s[3],$=s[7],se=s[11],ye=s[15];return r[0]=a*R+o*C+l*O+c*ie,r[4]=a*v+o*N+l*G+c*$,r[8]=a*_+o*B+l*J+c*se,r[12]=a*I+o*D+l*X+c*ye,r[1]=u*R+m*C+p*O+x*ie,r[5]=u*v+m*N+p*G+x*$,r[9]=u*_+m*B+p*J+x*se,r[13]=u*I+m*D+p*X+x*ye,r[2]=h*R+y*C+f*O+d*ie,r[6]=h*v+y*N+f*G+d*$,r[10]=h*_+y*B+f*J+d*se,r[14]=h*I+y*D+f*X+d*ye,r[3]=g*R+b*C+M*O+T*ie,r[7]=g*v+b*N+M*G+T*$,r[11]=g*_+b*B+M*J+T*se,r[15]=g*I+b*D+M*X+T*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],m=e[6],p=e[10],x=e[14],h=e[3],y=e[7],f=e[11],d=e[15],g=l*x-c*p,b=o*x-c*m,M=o*p-l*m,T=a*x-c*u,R=a*p-l*u,v=a*m-o*u;return t*(y*g-f*b+d*M)-n*(h*g-f*T+d*R)+s*(h*b-y*T+d*v)-r*(h*M-y*R+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],m=e[9],p=e[10],x=e[11],h=e[12],y=e[13],f=e[14],d=e[15],g=t*o-n*a,b=t*l-s*a,M=t*c-r*a,T=n*l-s*o,R=n*c-r*o,v=s*c-r*l,_=u*y-m*h,I=u*f-p*h,C=u*d-x*h,N=m*f-p*y,B=m*d-x*y,D=p*d-x*f,O=g*D-b*B+M*N+T*C-R*I+v*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*D-l*B+c*N)*G,e[1]=(s*B-n*D-r*N)*G,e[2]=(y*v-f*R+d*T)*G,e[3]=(p*R-m*v-x*T)*G,e[4]=(l*C-a*D-c*I)*G,e[5]=(t*D-s*C+r*I)*G,e[6]=(f*M-h*v-d*b)*G,e[7]=(u*v-p*M+x*b)*G,e[8]=(a*B-o*C+c*_)*G,e[9]=(n*C-t*B-r*_)*G,e[10]=(h*R-y*M+d*g)*G,e[11]=(m*M-u*R-x*g)*G,e[12]=(o*I-a*N-l*_)*G,e[13]=(t*N-n*I+s*_)*G,e[14]=(y*b-h*T-f*g)*G,e[15]=(u*T-m*b+p*g)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,m=o+o,p=r*c,x=r*u,h=r*m,y=a*u,f=a*m,d=o*m,g=l*c,b=l*u,M=l*m,T=n.x,R=n.y,v=n.z;return s[0]=(1-(y+d))*T,s[1]=(x+M)*T,s[2]=(h-b)*T,s[3]=0,s[4]=(x-M)*R,s[5]=(1-(p+d))*R,s[6]=(f+g)*R,s[7]=0,s[8]=(h+b)*v,s[9]=(f-g)*v,s[10]=(1-(p+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,u=1/o,m=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=m,hi.elements[9]*=m,hi.elements[10]*=m,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ni,l=!1){let c=this.elements,u=2*r/(t-e),m=2*r/(n-s),p=(t+e)/(t-e),x=(n+s)/(n-s),h,y;if(l)h=r/(a-r),y=a*r/(a-r);else if(o===ni)h=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Mr)h=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ni,l=!1){let c=this.elements,u=2/(t-e),m=2/(n-s),p=-(t+e)/(t-e),x=-(n+s)/(n-s),h,y;if(l)h=1/(a-r),y=a/(a-r);else if(o===ni)h=-2/(a-r),y=-(a+r)/(a-r);else if(o===Mr)h=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=h,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new L,hi=new Lt,Rp=new L(0,0,0),Ap=new L(1,1,1),os=new L,Mo=new L,$n=new L,ld=new Lt,cd=new ii,Xi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cp=0,hd=new L,sr=new ii,Fi=new Lt,So=new L,Jr=new L,Pp=new L,Ip=new ii,ud=new L(1,0,0),dd=new L(0,1,0),fd=new L(0,0,1),pd={type:"added"},Lp={type:"removed"},rr={type:"childadded",child:null},hh={type:"childremoved",child:null},en=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Xi,n=new ii,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new ot}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Jr,So,this.up):Fi.lookAt(So,Jr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Fi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),rr.child=e,this.dispatchEvent(rr),rr.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),m=a(e.shapes),p=a(e.skeletons),x=a(e.animations),h=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),h.length>0&&(n.nodes=h)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ce=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),d=this._getHandJoint(c,y);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=u.position.distanceTo(m.position),x=.02,h=.005;c.inputState.pinching&&p>x+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=x-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function uh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Sp(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=uh(a,r,e+1/3),this.g=uh(a,r,e),this.b=uh(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return yt.workingToColorSpace(In.copy(this),e),Math.round(pt(In.r*255,0,255))*65536+Math.round(pt(In.g*255,0,255))*256+Math.round(pt(In.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Kt){yt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Cs),ui.s===0&&(ui.h=Cs.h),Cs.s===0&&(Cs.h=ui.h);let n=rh(ui.h,Cs.h,t),s=rh(ui.s,Cs.s,t),r=rh(ui.l,Cs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ve;Ve.NAMES=Ef;var ga=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xa=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new L,Oi=new L,dh=new L,Bi=new L,ar=new L,or=new L,md=new L,fh=new L,ph=new L,mh=new L,gh=new Qt,xh=new Qt,vh=new Qt,Gi=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Oi.subVectors(n,t),dh.subVectors(e,t);let a=di.dot(di),o=di.dot(Oi),l=di.dot(dh),c=Oi.dot(Oi),u=Oi.dot(dh),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,x=(c*l-o*u)*p,h=(a*u-o*l)*p;return r.set(1-x-h,h,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gh.setScalar(0),xh.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),vh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gh,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(vh,r.z),a}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Oi.subVectors(e,t),di.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),di.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,n),or.subVectors(r,n),fh.subVectors(e,n);let l=ar.dot(fh),c=or.dot(fh);if(l<=0&&c<=0)return t.copy(n);ph.subVectors(e,s);let u=ar.dot(ph),m=or.dot(ph);if(u>=0&&m<=u)return t.copy(s);let p=l*m-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ar,a);mh.subVectors(e,r);let x=ar.dot(mh),h=or.dot(mh);if(h>=0&&x<=h)return t.copy(r);let y=x*c-l*h;if(y<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(or,o);let f=u*h-x*m;if(f<=0&&m-u>=0&&x-h>=0)return md.subVectors(r,s),o=(m-u)/(m-u+(x-h)),t.copy(s).addScaledVector(md,o);let d=1/(f+y+p);return a=y*d,o=p*d,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Eo.subVectors(this.max,jr),lr.subVectors(e.a,jr),cr.subVectors(e.b,jr),hr.subVectors(e.c,jr),ls.subVectors(cr,lr),cs.subVectors(hr,cr),Ps.subVectors(lr,hr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ps.y,Ps.x,0];return!yh(t,lr,cr,hr,Eo)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,lr,cr,hr,Eo))?!1:(wo.crossVectors(ls,cs),t=[wo.x,wo.y,wo.z],yh(t,lr,cr,hr,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,To=new Ri,lr=new L,cr=new L,hr=new L,ls=new L,cs=new L,Ps=new L,jr=new L,Eo=new L,wo=new L,Is=new L;function yh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var dn=new L,Ro=new re,Dp=0,gn=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tf(e,this.array)}};var va=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Np=new Ri,Kr=new L,bh=new L,qi=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Np.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(bh)),this.expandByPoint(Kr.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Up=0,ti=new Lt,_h=new en,ur=new L,Zn=new Ri,Qr=new Ri,Mi=new L,Ao=new L,Co=new L,Ot=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bp(e)?ya:va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ao.addVectors(this.boundingBox.min,Zn.min),Co.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Ao),this.boundingBox.expandByPoint(Co)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ao.addVectors(Zn.min,Qr.min),Co.addVectors(Zn.max,Qr.max),Zn.expandByPoint(Ao),Zn.expandByPoint(Co)):(Zn.expandByPoint(Qr.min),Zn.expandByPoint(Qr.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Mi.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(e,c),Mi.add(ur)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let u=new L,m=new L,p=new L,x=new re,h=new re,y=new re,f=new L,d=new L;function g(I,C,N){c[I]=c[C]=c[N]=1,u.fromBufferAttribute(n,I),m.fromBufferAttribute(n,C),p.fromBufferAttribute(n,N),x.fromBufferAttribute(r,I),h.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),m.sub(u),p.sub(u),h.sub(x),y.sub(x);let B=1/(h.x*y.y-y.x*h.y);isFinite(B)&&(f.copy(m).multiplyScalar(y.y).addScaledVector(p,-h.y).multiplyScalar(B),d.copy(p).multiplyScalar(h.x).addScaledVector(m,-y.x).multiplyScalar(B),o[I].add(f),o[C].add(f),o[N].add(f),l[I].add(d),l[C].add(d),l[N].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,C=b.length;I<C;++I){let N=b[I],B=N.start,D=N.count;for(let O=B,G=Math.min(e.count,B+D);O<G;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new L,T=new L,R=new L,v=new L;function _(I){R.fromBufferAttribute(s,I),v.copy(R);let C=o[I];M.copy(C),M.sub(R.multiplyScalar(R.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,C);let B=T.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,C=n.count;I<C;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,m=new L;if(e)for(let p=0,x=e.count;p<x;p+=3){let h=e.getX(p+0),y=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,h),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,m=o.normalized,p=new c.constructor(l.length*u),x=0,h=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*u;for(let d=0;d<u;d++)p[h++]=c[x++]}return new gn(p,u,m)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let p=c[u],x=e(p,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,p=c.length;m<p;m++){let x=c[m];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],m=r[c];for(let p=0,x=m.length;p<x;p++)u.push(m[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new L,ba=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tf(e,this.data.array)}},Mh=new L,Fp=new L,Op=new ot,pi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mh.subVectors(n,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Op.getNormalMatrix(e),s=this.coplanarPoint(Mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bp=0,Ai=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=si,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dr,ea=new L,fr=new L,pr=new L,mr=new re,ta=new re,wf=new Lt,Po=new L,na=new L,Io=new L,xd=new re,Sh=new re,vd=new re,Ut=class extends en{constructor(e=new kt){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dl(t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new ba(n,3,0,!1)),dr.setAttribute("uv",new ba(n,2,3,!1))}this.geometry=dr,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),wf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Lo(Po.set(-.5,-.5,0),pr,a,fr,s,r),Lo(na.set(.5,-.5,0),pr,a,fr,s,r),Lo(Io.set(.5,.5,0),pr,a,fr,s,r),xd.set(0,0),Sh.set(1,0),vd.set(1,1);let o=e.ray.intersectTriangle(Po,na,Io,!1,ea);if(o===null&&(Lo(na.set(-.5,.5,0),pr,a,fr,s,r),Sh.set(0,1),o=e.ray.intersectTriangle(Po,Io,na,!1,ea),o===null))return;let l=e.ray.origin.distanceTo(ea);l<e.near||l>e.far||t.push({distance:l,point:ea.clone(),uv:Gi.getInterpolation(ea,Po,na,Io,xd,Sh,vd,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Lo(i,e,t,n,s,r){mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ta.x=r*mr.x-s*mr.y,ta.y=s*mr.x+r*mr.y):ta.copy(mr),i.copy(e),i.x+=ta.x,i.y+=ta.y,i.applyMatrix4(wf)}var zi=new L,Th=new L,ko=new L,Do=new L,_a=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Th.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(Th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ko),o=Do.dot(this.direction),l=-Do.dot(ko),c=Do.lengthSq(),u=Math.abs(1-a*a),m,p,x,h;if(u>0)if(m=a*l-o,p=a*o-l,h=r*u,m>=0)if(p>=-h)if(p<=h){let y=1/u;m*=y,p*=y,x=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),x=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),x=-m*m+p*(p+2*l)+c;else p<=-h?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),x=-m*m+p*(p+2*l)+c):p<=h?(m=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),x=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),x=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Th).addScaledVector(ko,p),x}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=e.x-a.x,p=e.y-a.y,x=e.z-a.z,h=t.x-a.x,y=t.y-a.y,f=t.z-a.z,d=n.x-a.x,g=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),R=Math.abs(u),v,_,I,C,N,B,D,O,G,J,X,ie;if(M>=T&&M>=R?(I=l,B=m,G=h,ie=d,l>=0?(v=c,_=u,C=p,N=x,D=y,O=f,J=g,X=b):(v=u,_=c,C=x,N=p,D=f,O=y,J=b,X=g)):T>=R?(I=c,B=p,G=y,ie=g,c>=0?(v=u,_=l,C=x,N=m,D=f,O=h,J=b,X=d):(v=l,_=u,C=m,N=x,D=h,O=f,J=d,X=b)):(I=u,B=x,G=f,ie=b,u>=0?(v=l,_=c,C=m,N=p,D=h,O=y,J=d,X=g):(v=c,_=l,C=p,N=m,D=y,O=h,J=g,X=d)),I===0)return null;let $=v/I,se=_/I,ye=1/I,De=C-$*B,lt=N-se*B,j=D-$*G,Ee=O-se*G,Fe=J-$*ie,Ze=X-se*ie,we=Fe*Ee-Ze*j,Je=De*Ze-lt*Fe,Zt=j*lt-Ee*De;if(s){if(we<0||Je<0||Zt<0)return null}else if((we<0||Je<0||Zt<0)&&(we>0||Je>0||Zt>0))return null;let Ke=we+Je+Zt;if(Ke===0)return null;let ft=ye*(we*B+Je*G+Zt*ie);return(Ke>0?ft<0:ft>0)?null:this.at(ft/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new Lt,Ls=new _a,No=new qi,bd=new L,Uo=new L,Fo=new L,Oo=new L,Eh=new L,Bo=new L,_d=new L,Ho=new L,ae=class extends en{constructor(e=new Ot,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],m=r[l];u!==0&&(Eh.fromBufferAttribute(m,e),a?Bo.addScaledVector(Eh,u):Bo.addScaledVector(Eh.sub(t),u))}t.add(Bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(No.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(No,bd)===null||Ls.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(yd.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,p=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,y=p.length;h<y;h++){let f=p[h],d=a[f.materialIndex],g=Math.max(f.start,x.start),b=Math.min(o.count,Math.min(f.start+f.count,x.start+x.count));for(let M=g,T=b;M<T;M+=3){let R=o.getX(M),v=o.getX(M+1),_=o.getX(M+2);s=zo(this,d,e,n,c,u,m,R,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let h=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let f=h,d=y;f<d;f+=3){let g=o.getX(f),b=o.getX(f+1),M=o.getX(f+2);s=zo(this,a,e,n,c,u,m,g,b,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,y=p.length;h<y;h++){let f=p[h],d=a[f.materialIndex],g=Math.max(f.start,x.start),b=Math.min(l.count,Math.min(f.start+f.count,x.start+x.count));for(let M=g,T=b;M<T;M+=3){let R=M,v=M+1,_=M+2;s=zo(this,d,e,n,c,u,m,R,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let h=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let f=h,d=y;f<d;f+=3){let g=f,b=f+1,M=f+2;s=zo(this,a,e,n,c,u,m,g,b,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Hp(i,e,t,n,s,r,a,o){let l;if(e.side===zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:i}}function zo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Uo),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo);let u=Hp(i,e,t,n,Uo,Fo,Oo,_d);if(u){let m=new L;Gi.getBarycoord(_d,Uo,Fo,Oo,m),s&&(u.uv=Gi.getInterpolatedAttribute(s,o,l,c,m,new re)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,o,l,c,m,new re)),a&&(u.normal=Gi.getInterpolatedAttribute(a,o,l,c,m,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new L,materialIndex:0};Gi.getNormal(Uo,Fo,Oo,p.normal),u.face=p,u.barycoord=m}return u}var Ma=class extends Hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Mn,u=Mn,m,p){super(null,a,o,l,c,u,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Lt,Md=new Lt,Go=[],Sd=new Ri,zp=new Lt,ia=new ae,sa=new qi,Ns=class extends ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Sd.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),sa.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Md.multiplyMatrices(n,gr),ia.matrixWorld=Md,ia.raycast(e,Go);for(let a=0,o=Go.length;a<o;a++){let l=Go[a];l.instanceId=r,l.object=this,t.push(l)}Go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(s*this.count),s,this.count,zl,ri));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new qi,Gp=new re(.5,.5),Vo=new L,us=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],p=r[6],x=r[7],h=r[8],y=r[9],f=r[10],d=r[11],g=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,x-u,d-h,T-g).normalize(),s[1].setComponents(c+a,x+u,d+h,T+g).normalize(),s[2].setComponents(c+o,x+m,d+y,T+b).normalize(),s[3].setComponents(c-o,x-m,d-y,T-b).normalize(),n)s[4].setComponents(l,p,f,M).normalize(),s[5].setComponents(c-l,x-p,d-f,T-M).normalize();else if(s[4].setComponents(c-l,x-p,d-f,T-M).normalize(),t===ni)s[5].setComponents(c+l,x+p,d+f,T+M).normalize();else if(t===Mr)s[5].setComponents(l,p,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Gp.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vo.x=s.normal.x>0?e.max.x:e.min.x,Vo.y=s.normal.y>0?e.max.y:e.min.y,Vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Lt,fl=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ds=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ed=new Lt,Dh=new _a,Wo=new qi,Xo=new L,fs=class extends en{constructor(e=new Ot,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Ed.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(Ed);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let h=p,y=x;h<y;h++){let f=c.getX(h);Xo.fromBufferAttribute(m,f),wd(Xo,f,l,s,e,t,this)}}else{let p=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count);for(let h=p,y=x;h<y;h++)Xo.fromBufferAttribute(m,h),wd(Xo,h,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wd(i,e,t,n,s,r,a){let o=Dh.distanceSqToPoint(i);if(o<t){let l=new L;Dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ta=class extends Hn{constructor(e=[],t=Gs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kn=class extends Hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Hn{constructor(e,t,n=xi,s,r,a,o=Mn,l=Mn,c,u=Wi,m=1){if(u!==Wi&&u!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:m};super(p,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends Yi{constructor(e,t=xi,n=Gs,s,r,a=Mn,o=Mn,l,c=Wi){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],p=0,x=0;h("z","y","x",-1,-1,n,t,e,a,r,0),h("z","y","x",1,-1,n,t,-e,a,r,1),h("x","z","y",1,1,e,n,t,s,a,2),h("x","z","y",1,-1,e,n,-t,s,a,3),h("x","y","z",1,-1,e,t,n,s,r,4),h("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(m,2));function h(y,f,d,g,b,M,T,R,v,_,I){let C=M/v,N=T/_,B=M/2,D=T/2,O=R/2,G=v+1,J=_+1,X=0,ie=0,$=new L;for(let se=0;se<J;se++){let ye=se*N-D;for(let De=0;De<G;De++){let lt=De*C-B;$[y]=lt*g,$[f]=ye*b,$[d]=O,c.push($.x,$.y,$.z),$[y]=0,$[f]=0,$[d]=R>0?1:-1,u.push($.x,$.y,$.z),m.push(De/v),m.push(1-se/_),X+=1}}for(let se=0;se<_;se++)for(let ye=0;ye<v;ye++){let De=p+ye+G*se,lt=p+ye+G*(se+1),j=p+(ye+1)+G*(se+1),Ee=p+(ye+1)+G*se;l.push(De,lt,Ee),l.push(lt,j,Ee),ie+=6}o.addGroup(x,ie,I),x+=ie,p+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$i=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,m=Math.PI/2*e,p=t,x=2*m+p,h=n*2+r,y=s+1,f=new L,d=new L;for(let g=0;g<=h;g++){let b=0,M=0,T=0,R=0;if(g<=n){let I=g/n,C=I*Math.PI/2;M=-u-e*Math.cos(C),T=e*Math.sin(C),R=-e*Math.cos(C),b=I*m}else if(g<=n+r){let I=(g-n)/r;M=-u+I*t,T=e,R=0,b=m+I*p}else{let I=(g-n-r)/n,C=I*Math.PI/2;M=u+e*Math.sin(C),T=e*Math.cos(C),R=e*Math.sin(C),b=m+p+I*m}let v=Math.max(0,Math.min(1,b/x)),_=0;g===0?_=.5/s:g===h&&(_=-.5/s);for(let I=0;I<=s;I++){let C=I/s,N=C*Math.PI*2,B=Math.sin(N),D=Math.cos(N);d.x=-T*D,d.y=M,d.z=T*B,o.push(d.x,d.y,d.z),f.set(-T*D,R,T*B),f.normalize(),l.push(f.x,f.y,f.z),c.push(C+_,v)}if(g>0){let I=(g-1)*y;for(let C=0;C<s;C++){let N=I+C,B=I+C+1,D=g*y+C,O=g*y+C+1;a.push(N,B,D),a.push(B,O,D)}}}this.setIndex(a),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Us=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,u=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=t;m++,p+=3){let x=n+m/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],p=[],x=[],h=0,y=[],f=n/2,d=0;g(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(x,2));function g(){let M=new L,T=new L,R=0,v=(t-e)/n;for(let _=0;_<=r;_++){let I=[],C=_/r,N=C*(t-e)+e;for(let B=0;B<=s;B++){let D=B/s,O=D*l+o,G=Math.sin(O),J=Math.cos(O);T.x=N*G,T.y=-C*n+f,T.z=N*J,m.push(T.x,T.y,T.z),M.set(G,v,J).normalize(),p.push(M.x,M.y,M.z),x.push(D,1-C),I.push(h++)}y.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let C=y[I][_],N=y[I+1][_],B=y[I+1][_+1],D=y[I][_+1];(e>0||I!==0)&&(u.push(C,N,D),R+=3),(t>0||I!==r-1)&&(u.push(N,B,D),R+=3)}c.addGroup(d,R,0),d+=R}function b(M){let T=h,R=new re,v=new L,_=0,I=M===!0?e:t,C=M===!0?1:-1;for(let B=1;B<=s;B++)m.push(0,f*C,0),p.push(0,C,0),x.push(.5,.5),h++;let N=h;for(let B=0;B<=s;B++){let O=B/s*l+o,G=Math.cos(O),J=Math.sin(O);v.x=I*J,v.y=f*C,v.z=I*G,m.push(v.x,v.y,v.z),p.push(0,C,0),R.x=G*.5+.5,R.y=J*.5*C+.5,x.push(R.x,R.y),h++}for(let B=0;B<s;B++){let D=T+B,O=N+B;M===!0?u.push(O,O+1,D):u.push(O+1,O,D),_+=3}c.addGroup(d,_,M===!0?1:2),d+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ln=class i extends fn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let b=new L,M=new L,T=new L;for(let R=0;R<t.length;R+=3)x(t[R+0],b),x(t[R+1],M),x(t[R+2],T),l(b,M,T,g)}function l(g,b,M,T){let R=T+1,v=[];for(let _=0;_<=R;_++){v[_]=[];let I=g.clone().lerp(M,_/R),C=b.clone().lerp(M,_/R),N=R-_;for(let B=0;B<=N;B++)B===0&&_===R?v[_][B]=I:v[_][B]=I.clone().lerp(C,B/N)}for(let _=0;_<R;_++)for(let I=0;I<2*(R-_)-1;I++){let C=Math.floor(I/2);I%2===0?(p(v[_][C+1]),p(v[_+1][C]),p(v[_][C])):(p(v[_][C+1]),p(v[_+1][C+1]),p(v[_+1][C]))}}function c(g){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(g),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let g=new L;for(let b=0;b<r.length;b+=3){g.x=r[b+0],g.y=r[b+1],g.z=r[b+2];let M=f(g)/2/Math.PI+.5,T=d(g)/Math.PI+.5;a.push(M,1-T)}h(),m()}function m(){for(let g=0;g<a.length;g+=6){let b=a[g+0],M=a[g+2],T=a[g+4],R=Math.max(b,M,T),v=Math.min(b,M,T);R>.9&&v<.1&&(b<.2&&(a[g+0]+=1),M<.2&&(a[g+2]+=1),T<.2&&(a[g+4]+=1))}}function p(g){r.push(g.x,g.y,g.z)}function x(g,b){let M=g*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function h(){let g=new L,b=new L,M=new L,T=new L,R=new re,v=new re,_=new re;for(let I=0,C=0;I<r.length;I+=9,C+=6){g.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),R.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),_.set(a[C+4],a[C+5]),T.copy(g).add(b).add(M).divideScalar(3);let N=f(T);y(R,C+0,g,N),y(v,C+2,b,N),y(_,C+4,M,N)}}function y(g,b,M,T){T<0&&g.x===1&&(a[b]=g.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function f(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,x=(a-u)/p;return(s+x)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Lt;for(let x=0;x<=e;x++){let h=x/e;s[x]=this.getTangentAt(h,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let x=1;x<=e;x++){if(r[x]=r[x-1].clone(),a[x]=a[x-1].clone(),o.crossVectors(s[x-1],s[x]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(pt(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(l.makeRotationAxis(o,h))}a[x].crossVectors(s[x],r[x])}if(t===!0){let x=Math.acos(pt(r[0].dot(r[e]),-1,1));x/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(x=-x);for(let h=1;h<=e;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],x*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,x=c-this.aY;l=p*u-x*m+this.aX,c=p*m+x*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pl=class extends wr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,m){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,x=(o-a)/u-(l-a)/(u+m)+(l-o)/m;p*=u,x*=u,s(a,o,p,x)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Rd=new L,Ad=new L,wh=new au,Rh=new au,Ah=new au,Rr=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),c=Ad);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(m),x),y=Math.pow(m.distanceToSquared(p),x),f=Math.pow(p.distanceToSquared(u),x);y<1e-4&&(y=1),h<1e-4&&(h=y),f<1e-4&&(f=y),wh.initNonuniformCatmullRom(c.x,m.x,p.x,u.x,h,y,f),Rh.initNonuniformCatmullRom(c.y,m.y,p.y,u.y,h,y,f),Ah.initNonuniformCatmullRom(c.z,m.z,p.z,u.z,h,y,f)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(c.x,m.x,p.x,u.x,this.tension),Rh.initCatmullRom(c.y,m.y,p.y,u.y,this.tension),Ah.initCatmullRom(c.z,m.z,p.z,u.z,this.tension));return n.set(wh.calc(l),Rh.calc(l),Ah.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Vp(i,e){let t=1-i;return t*t*e}function Wp(i,e){return 2*(1-i)*i*e}function Xp(i,e){return i*i*e}function oa(i,e,t,n){return Vp(i,e)+Wp(i,t)+Xp(i,n)}function qp(i,e){let t=1-i;return t*t*t*e}function Yp(i,e){let t=1-i;return 3*t*t*i*e}function $p(i,e){return 3*(1-i)*i*i*e}function Zp(i,e){return i*i*i*e}function la(i,e,t,n,s){return qp(i,e)+Yp(i,t)+$p(i,n)+Zp(i,s)}var Aa=class extends Jn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(la(e,s.x,r.x,a.x,o.x),la(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends Jn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(la(e,s.x,r.x,a.x,o.x),la(e,s.y,r.y,a.y,o.y),la(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Jn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Jn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Jn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oa(e,s.x,r.x,a.x),oa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Jn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(oa(e,s.x,r.x,a.x),oa(e,s.y,r.y,a.y),oa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Cd(o,l.x,c.x,u.x,m.x),Cd(o,l.y,c.y,u.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:Rr,CubicBezierCurve:Aa,CubicBezierCurve3:ml,EllipseCurve:wr,LineCurve:Ca,LineCurve3:gl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:Ia,SplineCurve:La}),vl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ka=class extends vl{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Aa(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new La(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new wr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fs=class extends ka{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ka().fromJSON(s))}return this}};function Jp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,m=l;for(let p=t;p<s;p+=t){let x=i[p],h=i[p+1];x<o&&(o=x),h<l&&(l=h),x>u&&(u=x),h>m&&(m=h)}c=Math.max(u-o,m-l),c=c!==0?32767/c:0}return Da(r,a,t,o,l,c,0),a}function Rf(i,e,t,n,s){let r;if(s===dm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Pd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Pd(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(Ua(r),r=r.next),r}function Os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||tn(t.prev,t,t.next)===0)){if(Ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,a){if(!i)return;!a&&r&&am(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kp(i,n,s,r):jp(i)){e.push(l.i,i.i,c.i),Ua(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Qp(Os(i),e),Da(i,e,t,n,s,r,2)):a===2&&em(i,e,t,n,s,r):Da(Os(i),e,t,n,s,r,1);break}}}function jp(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),m=Math.min(o,l,c),p=Math.max(s,r,a),x=Math.max(o,l,c),h=n.next;for(;h!==e;){if(h.x>=u&&h.x<=p&&h.y>=m&&h.y<=x&&ra(s,o,r,l,a,c,h.x,h.y)&&tn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,m=r.y,p=a.y,x=Math.min(o,l,c),h=Math.min(u,m,p),y=Math.max(o,l,c),f=Math.max(u,m,p),d=Nh(x,h,e,t,n),g=Nh(y,f,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=d&&M&&M.z<=g;){if(b.x>=x&&b.x<=y&&b.y>=h&&b.y<=f&&b!==s&&b!==a&&ra(o,u,l,m,c,p,b.x,b.y)&&tn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=x&&M.x<=y&&M.y>=h&&M.y<=f&&M!==s&&M!==a&&ra(o,u,l,m,c,p,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=x&&b.x<=y&&b.y>=h&&b.y<=f&&b!==s&&b!==a&&ra(o,u,l,m,c,p,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=g;){if(M.x>=x&&M.x<=y&&M.y>=h&&M.y<=f&&M!==s&&M!==a&&ra(o,u,l,m,c,p,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ar(n,s)&&Cf(n,t,t.next,s)&&Na(n,s)&&Na(s,n)&&(e.push(n.i,t.i,s.i),Ua(t),Ua(t.next),t=i=s),t=t.next}while(t!==i);return Os(t)}function em(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cm(a,o)){let l=Pf(a,o);a=Os(a,a.next),l=Os(l,l.next),Da(a,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(lm(c))}s.sort(nm);for(let r=0;r<s.length;r++)t=im(s[r],t);return t}function nm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function im(i,e){let t=sm(i,e);if(!t)return e;let n=Pf(t,i);return Os(n,n.next),Os(t,t.next)}function sm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=n&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Af(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let m=Math.abs(s-t.y)/(n-t.x);Na(t,i)&&(m<u||m===u&&(t.x>a.x||t.x===a.x&&rm(a,t)))&&(a=t,u=m)}t=t.next}while(t!==o);return a}function rm(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function am(i,e,t,n){let s=i;do s.z===0&&(s.z=Nh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,om(s)}function om(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Nh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function lm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Af(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ra(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Af(i,e,t,n,s,r,a,o)}function cm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!hm(i,e)&&(Na(i,e)&&Na(e,i)&&um(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||Ar(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let s=Yo(tn(i,e,t)),r=Yo(tn(i,e,n)),a=Yo(tn(t,n,i)),o=Yo(tn(t,n,e));return!!(s!==r&&a!==o||s===0&&qo(i,t,e)||r===0&&qo(i,n,e)||a===0&&qo(t,i,n)||o===0&&qo(t,e,n))}function qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yo(i){return i>0?1:i<0?-1:0}function hm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function um(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=Uh(i.i,i.x,i.y),n=Uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Pd(i,e,t,n){let s=Uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fh=class{static triangulate(e,t,n=2){return Jp(e,t,n)}},Ds=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Id(e),Ld(n,e);let a=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ld(n,t[l]);let o=Fh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ld(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cr=class i extends Ot{constructor(e=new Fs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,h=t.bevelSize!==void 0?t.bevelSize:x-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:fm,b,M=!1,T,R,v,_;if(d){b=d.getSpacedPoints(u),M=!0,p=!1;let ne=d.isCatmullRomCurve3?d.closed:!1;T=d.computeFrenetFrames(u,ne),R=new L,v=new L,_=new L}p||(f=0,x=0,h=0,y=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;if(!Ds.isClockWise(C)){C=C.reverse();for(let ne=0,ge=N.length;ne<ge;ne++){let fe=N[ne];Ds.isClockWise(fe)&&(N[ne]=fe.reverse())}}function D(ne){let fe=10000000000000001e-36,Ne=ne[0];for(let Se=1;Se<=ne.length;Se++){let ct=Se%ne.length,We=ne[ct],gt=We.x-Ne.x,Mt=We.y-Ne.y,At=gt*gt+Mt*Mt,F=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(Ne.x),Math.abs(Ne.y)),un=fe*F*F;if(At<=un){ne.splice(ct,1),Se--;continue}Ne=We}}D(C),N.forEach(D);let O=N.length,G=C;for(let ne=0;ne<O;ne++){let ge=N[ne];C=C.concat(ge)}function J(ne,ge,fe){return ge||it("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ge,fe)}let X=C.length;function ie(ne,ge,fe){let Ne,Se,ct,We=ne.x-ge.x,gt=ne.y-ge.y,Mt=fe.x-ne.x,At=fe.y-ne.y,F=We*We+gt*gt,un=We*At-gt*Mt;if(Math.abs(un)>Number.EPSILON){let xt=Math.sqrt(F),zt=Math.sqrt(Mt*Mt+At*At),pe=ge.x-gt/xt,nn=ge.y+We/xt,Qe=fe.x-At/zt,rt=fe.y+Mt/zt,P=((Qe-pe)*At-(rt-nn)*Mt)/(We*At-gt*Mt);Ne=pe+We*P-ne.x,Se=nn+gt*P-ne.y;let E=Ne*Ne+Se*Se;if(E<=2)return new re(Ne,Se);ct=Math.sqrt(E/2)}else{let xt=!1;We>Number.EPSILON?Mt>Number.EPSILON&&(xt=!0):We<-Number.EPSILON?Mt<-Number.EPSILON&&(xt=!0):Math.sign(gt)===Math.sign(At)&&(xt=!0),xt?(Ne=-gt,Se=We,ct=Math.sqrt(F)):(Ne=We,Se=gt,ct=Math.sqrt(F/2))}return new re(Ne/ct,Se/ct)}let $=[];for(let ne=0,ge=G.length,fe=ge-1,Ne=ne+1;ne<ge;ne++,fe++,Ne++)fe===ge&&(fe=0),Ne===ge&&(Ne=0),$[ne]=ie(G[ne],G[fe],G[Ne]);let se=[],ye,De=$.concat();for(let ne=0,ge=O;ne<ge;ne++){let fe=N[ne];ye=[];for(let Ne=0,Se=fe.length,ct=Se-1,We=Ne+1;Ne<Se;Ne++,ct++,We++)ct===Se&&(ct=0),We===Se&&(We=0),ye[Ne]=ie(fe[Ne],fe[ct],fe[We]);se.push(ye),De=De.concat(ye)}let lt;if(f===0)lt=Ds.triangulateShape(G,N);else{let ne=[],ge=[];for(let fe=0;fe<f;fe++){let Ne=fe/f,Se=x*Math.cos(Ne*Math.PI/2),ct=h*Math.sin(Ne*Math.PI/2)+y;for(let We=0,gt=G.length;We<gt;We++){let Mt=J(G[We],$[We],ct);Je(Mt.x,Mt.y,-Se),Ne===0&&ne.push(Mt)}for(let We=0,gt=O;We<gt;We++){let Mt=N[We];ye=se[We];let At=[];for(let F=0,un=Mt.length;F<un;F++){let xt=J(Mt[F],ye[F],ct);Je(xt.x,xt.y,-Se),Ne===0&&At.push(xt)}Ne===0&&ge.push(At)}}lt=Ds.triangulateShape(ne,ge)}let j=lt.length,Ee=h+y;for(let ne=0;ne<X;ne++){let ge=p?J(C[ne],De[ne],Ee):C[ne];M?(v.copy(T.normals[0]).multiplyScalar(ge.x),R.copy(T.binormals[0]).multiplyScalar(ge.y),_.copy(b[0]).add(v).add(R),Je(_.x,_.y,_.z)):Je(ge.x,ge.y,0)}for(let ne=1;ne<=u;ne++)for(let ge=0;ge<X;ge++){let fe=p?J(C[ge],De[ge],Ee):C[ge];M?(v.copy(T.normals[ne]).multiplyScalar(fe.x),R.copy(T.binormals[ne]).multiplyScalar(fe.y),_.copy(b[ne]).add(v).add(R),Je(_.x,_.y,_.z)):Je(fe.x,fe.y,m/u*ne)}for(let ne=f-1;ne>=0;ne--){let ge=ne/f,fe=x*Math.cos(ge*Math.PI/2),Ne=h*Math.sin(ge*Math.PI/2)+y;for(let Se=0,ct=G.length;Se<ct;Se++){let We=J(G[Se],$[Se],Ne);Je(We.x,We.y,m+fe)}for(let Se=0,ct=N.length;Se<ct;Se++){let We=N[Se];ye=se[Se];for(let gt=0,Mt=We.length;gt<Mt;gt++){let At=J(We[gt],ye[gt],Ne);M?Je(At.x,At.y+b[u-1].y,b[u-1].x+fe):Je(At.x,At.y,m+fe)}}}Fe(),Ze();function Fe(){let ne=s.length/3;if(p){let ge=0,fe=X*ge;for(let Ne=0;Ne<j;Ne++){let Se=lt[Ne];Zt(Se[2]+fe,Se[1]+fe,Se[0]+fe)}ge=u+f*2,fe=X*ge;for(let Ne=0;Ne<j;Ne++){let Se=lt[Ne];Zt(Se[0]+fe,Se[1]+fe,Se[2]+fe)}}else{for(let ge=0;ge<j;ge++){let fe=lt[ge];Zt(fe[2],fe[1],fe[0])}for(let ge=0;ge<j;ge++){let fe=lt[ge];Zt(fe[0]+X*u,fe[1]+X*u,fe[2]+X*u)}}n.addGroup(ne,s.length/3-ne,0)}function Ze(){let ne=s.length/3,ge=0;we(G,ge),ge+=G.length;for(let fe=0,Ne=N.length;fe<Ne;fe++){let Se=N[fe];we(Se,ge),ge+=Se.length}n.addGroup(ne,s.length/3-ne,1)}function we(ne,ge){let fe=ne.length;for(;--fe>=0;){let Ne=fe,Se=fe-1;Se<0&&(Se=ne.length-1);for(let ct=0,We=u+f*2;ct<We;ct++){let gt=X*ct,Mt=X*(ct+1),At=ge+Ne+gt,F=ge+Se+gt,un=ge+Se+Mt,xt=ge+Ne+Mt;Ke(At,F,un,xt)}}}function Je(ne,ge,fe){l.push(ne),l.push(ge),l.push(fe)}function Zt(ne,ge,fe){ft(ne),ft(ge),ft(fe);let Ne=s.length/3,Se=g.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);wt(Se[0]),wt(Se[1]),wt(Se[2])}function Ke(ne,ge,fe,Ne){ft(ne),ft(ge),ft(Ne),ft(ge),ft(fe),ft(Ne);let Se=s.length/3,ct=g.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);wt(ct[0]),wt(ct[1]),wt(ct[3]),wt(ct[1]),wt(ct[2]),wt(ct[3])}function ft(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function wt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return pm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xl[s.type]().fromJSON(s)),new i(n,e.options)}},fm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],m=e[n*3+2],p=e[s*3],x=e[s*3+1],h=e[s*3+2],y=e[r*3],f=e[r*3+1],d=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-m),new re(p,1-h),new re(y,1-d)]:[new re(o,1-l),new re(u,1-m),new re(x,1-h),new re(f,1-d)]}};function pm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zi=class i extends Ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fa=class i extends Ot{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=pt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,m=new L,p=new re,x=new L,h=new L,y=new L,f=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,x.x=d*1,x.y=-f,x.z=d*0,y.copy(x),x.normalize(),l.push(x.x,x.y,x.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:f=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,x.x=d*1,x.y=-f,x.z=d*0,h.copy(x),x.x+=y.x,x.y+=y.y,x.z+=y.z,x.normalize(),l.push(x.x,x.y,x.z),y.copy(h)}for(let g=0;g<=t;g++){let b=n+g*u*s,M=Math.sin(b),T=Math.cos(b);for(let R=0;R<=e.length-1;R++){m.x=e[R].x*M,m.y=e[R].y,m.z=e[R].x*T,a.push(m.x,m.y,m.z),p.x=g/t,p.y=R/(e.length-1),o.push(p.x,p.y);let v=l[3*R+0]*M,_=l[3*R+1],I=l[3*R+0]*T;c.push(v,_,I)}}for(let g=0;g<t;g++)for(let b=0;b<e.length-1;b++){let M=b+g*e.length,T=M,R=M+e.length,v=M+e.length+1,_=M+1;r.push(T,R,_),r.push(v,_,R)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ps=class i extends Ra{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mi=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=e/o,p=t/l,x=[],h=[],y=[],f=[];for(let d=0;d<u;d++){let g=d*p-a;for(let b=0;b<c;b++){let M=b*m-r;h.push(M,-g,0),y.push(0,0,1),f.push(b/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){let b=g+c*d,M=g+c*(d+1),T=g+1+c*(d+1),R=g+1+c*d;x.push(b,M,R),x.push(M,T,R)}this.setIndex(x),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ms=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],m=e,p=(t-e)/s,x=new L,h=new re;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let d=r+f/n*a;x.x=m*Math.cos(d),x.y=m*Math.sin(d),l.push(x.x,x.y,x.z),c.push(0,0,1),h.x=(x.x/t+1)/2,h.y=(x.y/t+1)/2,u.push(h.x,h.y)}m+=p}for(let y=0;y<s;y++){let f=y*(n+1);for(let d=0;d<n;d++){let g=d+f,b=g,M=g+n+1,T=g+n+2,R=g+1;o.push(b,M,R),o.push(M,T,R)}}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var cn=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new L,p=new L,x=[],h=[],y=[],f=[];for(let d=0;d<=n;d++){let g=[],b=d/n,M=a+b*o,T=e*Math.cos(M),R=Math.sqrt(e*e-T*T),v=0;d===0&&a===0?v=.5/t:d===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let I=_/t,C=s+I*r;m.x=-R*Math.cos(C),m.y=T,m.z=R*Math.sin(C),h.push(m.x,m.y,m.z),p.copy(m).normalize(),y.push(p.x,p.y,p.z),f.push(I+v,1-b),g.push(c++)}u.push(g)}for(let d=0;d<n;d++)for(let g=0;g<t;g++){let b=u[d][g+1],M=u[d][g],T=u[d+1][g],R=u[d+1][g+1];(d!==0||a>0)&&x.push(b,M,R),(d!==n-1||l<Math.PI)&&x.push(M,T,R)}this.setIndex(x),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bt=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],m=[],p=new L,x=new L,h=new L;for(let y=0;y<=n;y++){let f=a+y/n*o;for(let d=0;d<=s;d++){let g=d/s*r;x.x=(e+t*Math.cos(f))*Math.cos(g),x.y=(e+t*Math.cos(f))*Math.sin(g),x.z=t*Math.sin(f),c.push(x.x,x.y,x.z),p.x=e*Math.cos(g),p.y=e*Math.sin(g),h.subVectors(x,p).normalize(),u.push(h.x,h.y,h.z),m.push(d/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let d=(s+1)*y+f-1,g=(s+1)*(y-1)+f-1,b=(s+1)*(y-1)+f,M=(s+1)*y+f;l.push(d,g,M),l.push(g,b,M)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Oa=class i extends Ot{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],u=[],m=new L,p=new L,x=new L,h=new L,y=new L,f=new L,d=new L;for(let b=0;b<=n;++b){let M=b/n*r*Math.PI*2;g(M,r,a,e,x),g(M+.01,r,a,e,h),f.subVectors(h,x),d.addVectors(h,x),y.crossVectors(f,d),d.crossVectors(y,f),y.normalize(),d.normalize();for(let T=0;T<=s;++T){let R=T/s*Math.PI*2,v=-t*Math.cos(R),_=t*Math.sin(R);m.x=x.x+(v*d.x+_*y.x),m.y=x.y+(v*d.y+_*y.y),m.z=x.z+(v*d.z+_*y.z),l.push(m.x,m.y,m.z),p.subVectors(m,x).normalize(),c.push(p.x,p.y,p.z),u.push(b/n),u.push(T/s)}}for(let b=1;b<=n;b++)for(let M=1;M<=s;M++){let T=(s+1)*(b-1)+(M-1),R=(s+1)*b+(M-1),v=(s+1)*b+M,_=(s+1)*(b-1)+M;o.push(T,R,_),o.push(R,v,_)}this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2));function g(b,M,T,R,v){let _=Math.cos(b),I=Math.sin(b),C=T/M*b,N=Math.cos(C);v.x=R*(2+N)*.5*_,v.y=R*(2+N)*I*.5,v.z=R*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ba=class i extends Ot{constructor(e=new Ia(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new re,u=new L,m=[],p=[],x=[],h=[];y(),this.setIndex(h),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(x,2));function y(){for(let b=0;b<t;b++)f(b);f(r===!1?t:0),g(),d()}function f(b){u=e.getPointAt(b/t,u);let M=a.normals[b],T=a.binormals[b];for(let R=0;R<=s;R++){let v=R/s*Math.PI*2,_=Math.sin(v),I=-Math.cos(v);l.x=I*M.x+_*T.x,l.y=I*M.y+_*T.y,l.z=I*M.z+_*T.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,m.push(o.x,o.y,o.z)}}function d(){for(let b=1;b<=t;b++)for(let M=1;M<=s;M++){let T=(s+1)*(b-1)+(M-1),R=(s+1)*b+(M-1),v=(s+1)*b+M,_=(s+1)*(b-1)+M;h.push(T,R,_),h.push(R,v,_)}}function g(){for(let b=0;b<=t;b++)for(let M=0;M<=s;M++)c.x=b/t,c.y=M/s,x.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kd(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var es={clone:Ws,merge:Dn},gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pr=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yl=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:r=e,o=2*t-n;break;case kh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:a=e,l=2*n-t;break;case kh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,x=this._weightNext,h=(n-t)/(s-t),y=h*h,f=y*h,d=-p*f+2*p*y-p*h,g=(1+p)*f+(-1.5-2*p)*y+(-.5+p)*h+1,b=(-1-x)*f+(1.5+x)*y+.5*h,M=x*f-x*y;for(let T=0;T!==o;++T)r[T]=d*a[u+T]+g*a[c+T]+b*a[l+T]+M*a[m+T];return r}},Ml=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),m=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*u;return r}},Sl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends gs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let h=(n-t)/(s-t),y=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*h;return r}let p=o*2,x=e-1;for(let h=0;h!==o;++h){let y=a[c+h],f=a[l+h],d=x*p+h*2,g=m[d],b=m[d+1],M=e*p+h*2,T=u[M],R=u[M+1],v=ym(n,t,g,T,s);r[h]=If(v,y,b,R,f)}return r}};function If(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ym(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=If(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$o(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ca:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return jo;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$o(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$o(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,x=m+n;for(let h=0;h!==n;++h){let y=t[m+h];if(y!==t[p+h]||y!==t[x+h]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let x=0;x!==n;++x)t[p+x]=t[m+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=ol;var xs=class extends jn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ca;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="color";var wl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};wl.prototype.ValueTypeName="number";var Rl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ha=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends jn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ca;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,p=c.length;m<p;m+=2){let x=c[m],h=c[m+1];if(x.global&&(x.lastIndex=0),x.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new Cl,Pl=class{constructor(e){this.manager=e!==void 0?e:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends za{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ch=new Lt,Ud=new L,Fd=new L,Il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new L,Jo=new ii,Si=new L,Va=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Jo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Zo,Jo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new L,Od=new re,Bd=new re,On=class extends Va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Od,Bd),t.subVectors(Bd,Od)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bs=class extends Va{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends Il{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vr=-90,yr=1,Lr=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(vr,yr,e,t);s.layers=this.layers,this.add(s);let r=new On(vr,yr,e,t);r.layers=this.layers,this.add(r);let a=new On(vr,yr,e,t);a.layers=this.layers,this.add(a);let o=new On(vr,yr,e,t);o.layers=this.layers,this.add(o);let l=new On(vr,yr,e,t);l.layers=this.layers,this.add(l);let c=new On(vr,yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,p,x),e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},Ll=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",bm=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",_m="[^"+lu.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",cu),Sm=/(WCOD+)?/.source.replace("WCOD",_m),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),wm=new RegExp("^"+Mm+Sm+Tm+Em+"$"),Rm=["material","materials","bones","map"],Bh=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Bh;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ky=new Float32Array(1);var Wa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,et("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Hh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function hu(i,e,t,n){let s=Am(n);switch(t){case Qh:return i*e;case zl:return i*e/s.components*s.byteLength;case Gl:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case Vl:return i*e*2/s.components*s.byteLength;case eu:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Wl:return i*e*4/s.components*s.byteLength;case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Yl:return Math.max(i,8)*Math.max(e,8)/2;case Zl:case Jl:case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:case no:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case io:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case Vn:case Zh:return{byteLength:1,components:1};case Nr:case Jh:case wn:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case xi:case Ol:case ri:return{byteLength:4,components:1};case jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function e0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cm(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,m=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let u=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,u);else{m.sort((x,h)=>x.start-h.start);let p=0;for(let x=1;x<m.length;x++){let h=m[p],y=m[x];y.start<=h.start+h.count+1?h.count=Math.max(h.count,y.start+y.count-h.start):(++p,m[p]=y)}m.length=p+1;for(let x=0,h=m.length;x<h;x++){let y=m[x];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 reflectVec = normalize( mix( reflect( - viewDir, normal ), normal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], reflectVec );
		}
		#pragma unroll_loop_end
	#endif
	return irradiance * RECIPROCAL_PI;
}
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ag=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = getIndirectLightRadiance( geometryViewDir, geometryNormal, material.roughness );
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ux=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ox=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$x=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:km,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Um,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:Hm,beginnormal_vertex:zm,bsdfs:Gm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:$m,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:jm,color_vertex:Km,common:Qm,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:_g,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:bg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Sg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:wg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Ag,lights_fragment_maps:Cg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Gg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:$g,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:jg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:vx,specularmap_fragment:yx,specularmap_pars_fragment:bx,tonemapping_fragment:_x,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:Tx,uv_pars_fragment:Ex,uv_pars_vertex:wx,uv_vertex:Rx,worldpos_vertex:Ax,background_vert:Cx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Lx,cube_vert:kx,cube_frag:Dx,depth_vert:Nx,depth_frag:Ux,distance_vert:Fx,distance_frag:Ox,equirect_vert:Bx,equirect_frag:Hx,linedashed_vert:zx,linedashed_frag:Gx,meshbasic_vert:Vx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:$x,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:jx,meshphong_frag:Kx,meshphysical_vert:Qx,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:r1,shadow_frag:a1,sprite_vert:o1,sprite_frag:l1},Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Li={basic:{uniforms:Dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Dn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Dn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Dn([Ce.points,Ce.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Dn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Dn([Ce.common,Ce.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Dn([Ce.sprite,Ce.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Dn([Ce.common,Ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Dn([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Li.physical={uniforms:Dn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Sc={r:0,b:0,g:0},c1=new Lt,t0=new ot;t0.set(-1,0,0,0,1,0,0,0,1);function h1(i,e,t,n,s,r){let a=new Ve(0),o=s===!0?0:1,l,c,u=null,m=0,p=null;function x(g){let b=g.isScene===!0?g.background:null;if(b&&b.isTexture){let M=g.backgroundBlurriness>0;b=e.get(b,M)}return b}function h(g){let b=!1,M=x(g);M===null?f(a,o):M&&M.isColor&&(f(M,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(g,b){let M=x(b);M&&M.isCubeTexture?(c===void 0&&(c=new ae(new Ft(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ws(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(t0),c.material.toneMapped=yt.getTransfer(M.colorSpace)!==Ct,(u!==M||m!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,m=M.version,p=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ae(new mi(2,2),new rn({name:"BackgroundMaterial",uniforms:Ws(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=yt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||m!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,m=M.version,p=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function f(g,b){g.getRGB(Sc,ou(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,b,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,b=1){a.set(g),o=b,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,f(a,o)},render:h,addToRenderList:y,dispose:d}}function u1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(N,B,D,O,G){let J=!1,X=m(N,O,D,B);r!==X&&(r=X,c(r.object)),J=x(N,O,D,G),J&&h(N,O,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(N,B,D,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function m(N,B,D,O){let G=O.wireframe===!0,J=n[B.id];J===void 0&&(J={},n[B.id]=J);let X=N.isInstancedMesh===!0?N.id:0,ie=J[X];ie===void 0&&(ie={},J[X]=ie);let $=ie[D.id];$===void 0&&($={},ie[D.id]=$);let se=$[G];return se===void 0&&(se=p(l()),$[G]=se),se}function p(N){let B=[],D=[],O=[];for(let G=0;G<t;G++)B[G]=0,D[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:O,object:N,attributes:{},index:null}}function x(N,B,D,O){let G=r.attributes,J=B.attributes,X=0,ie=D.getAttributes();for(let $ in ie)if(ie[$].location>=0){let ye=G[$],De=J[$];if(De===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(De=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(De=N.instanceColor)),ye===void 0||ye.attribute!==De||De&&ye.data!==De.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function h(N,B,D,O){let G={},J=B.attributes,X=0,ie=D.getAttributes();for(let $ in ie)if(ie[$].location>=0){let ye=J[$];ye===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ye=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ye=N.instanceColor));let De={};De.attribute=ye,ye&&ye.data&&(De.data=ye.data),G[$]=De,X++}r.attributes=G,r.attributesNum=X,r.index=O}function y(){let N=r.newAttributes;for(let B=0,D=N.length;B<D;B++)N[B]=0}function f(N){d(N,0)}function d(N,B){let D=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;D[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),G[N]!==B&&(i.vertexAttribDivisor(N,B),G[N]=B)}function g(){let N=r.newAttributes,B=r.enabledAttributes;for(let D=0,O=B.length;D<O;D++)B[D]!==N[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function b(N,B,D,O,G,J,X){X===!0?i.vertexAttribIPointer(N,B,D,G,J):i.vertexAttribPointer(N,B,D,O,G,J)}function M(N,B,D,O){y();let G=O.attributes,J=D.getAttributes(),X=B.defaultAttributeValues;for(let ie in J){let $=J[ie];if($.location>=0){let se=G[ie];if(se===void 0&&(ie==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),ie==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),se!==void 0){let ye=se.normalized,De=se.itemSize,lt=e.get(se);if(lt===void 0)continue;let j=lt.buffer,Ee=lt.type,Fe=lt.bytesPerElement,Ze=Ee===i.INT||Ee===i.UNSIGNED_INT||se.gpuType===Ol;if(se.isInterleavedBufferAttribute){let we=se.data,Je=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Zt=se.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ke=0;Ke<$.locationSize;Ke++)d($.location+Ke,we.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ke=0;Ke<$.locationSize;Ke++)f($.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ke=0;Ke<$.locationSize;Ke++)b($.location+Ke,De/$.locationSize,Ee,ye,Je*Fe,(Zt+De/$.locationSize*Ke)*Fe,Ze)}else{if(se.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)d($.location+we,se.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<$.locationSize;we++)f($.location+we);i.bindBuffer(i.ARRAY_BUFFER,j);for(let we=0;we<$.locationSize;we++)b($.location+we,De/$.locationSize,Ee,ye,De*Fe,De/$.locationSize*we*Fe,Ze)}}else if(X!==void 0){let ye=X[ie];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv($.location,ye);break;case 3:i.vertexAttrib3fv($.location,ye);break;case 4:i.vertexAttrib4fv($.location,ye);break;default:i.vertexAttrib1fv($.location,ye)}}}}g()}function T(){I();for(let N in n){let B=n[N];for(let D in B){let O=B[D];for(let G in O){let J=O[G];for(let X in J)u(J[X].object),delete J[X];delete O[G]}}delete n[N]}}function R(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let D in B){let O=B[D];for(let G in O){let J=O[G];for(let X in J)u(J[X].object),delete J[X];delete O[G]}}delete n[N.id]}function v(N){for(let B in n){let D=n[B];for(let O in D){let G=D[O];if(G[N.id]===void 0)continue;let J=G[N.id];for(let X in J)u(J[X].object),delete J[X];delete G[N.id]}}}function _(N){for(let B in n){let D=n[B],O=N.isInstancedMesh===!0?N.id:0,G=D[O];if(G!==void 0){for(let J in G){let X=G[J];for(let ie in X)u(X[ie].object),delete X[ie];delete G[J]}delete D[O],Object.keys(D).length===0&&delete n[B]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:f,disableUnusedAttributes:g}}function d1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==vi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Vn&&v!==ri&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:h,maxTextureSize:y,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:g,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:R}}function p1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pi,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||n!==0||s;return s=p,n=m.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=u(m,p,0)},this.setState=function(m,p,x){let h=m.clippingPlanes,y=m.clipIntersection,f=m.clipShadows,d=i.get(m);if(!s||h===null||h.length===0||r&&!f)r?u(null):c();else{let g=r?0:n,b=g*4,M=d.clippingState||null;l.value=M,M=u(h,p,b,x);for(let T=0;T!==b;++T)M[T]=t[T];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,p,x,h){let y=m!==null?m.length:0,f=null;if(y!==0){if(f=l.value,h!==!0||f===null){let d=x+y*4,g=p.matrixWorldInverse;o.getNormalMatrix(g),(f===null||f.length<d)&&(f=new Float32Array(d));for(let b=0,M=x;b!==y;++b,M+=4)a.copy(m[b]).applyMatrix4(g,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var ao=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ft(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Ji});r.uniforms.tEquirect.value=t;let a=new ae(s,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=Bn),new Lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kf=256,m1=3,g1=20,n0=256,i0=16,x1=3,v1=new L,y1=new Ve,Ec=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new ae(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=v1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,h=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(y1));let f=new Lr(n,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=h,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,Mf(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===Dr?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Df(e,!1,!1),n=Math.log2(e)-m1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Gs||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=_1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/i0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-x1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(n0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Df(i,e,t){return new ao(i,{minFilter:ji,generateMipmaps:e,type:wn,colorSpace:ha,depthBuffer:t})}function oo(i,e,t){return new rn({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:zn,blending:Ji,depthTest:!1,depthWrite:!1})}function b1(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${n0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _1(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:i0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M1(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nf(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uf(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function S1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?a(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Nl||x===Ul)if(e.has(p)){let h=e.get(p).texture;return o(h,p.mapping)}else{let h=p.image;if(h&&h.height>0){let y=new ao(h.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",c),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,h=x===Nl||x===Ul,y=x===Gs||x===Dr;if(h||y){let f=t.get(p),d=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new Ec(i)),f=h?n.fromEquirectangular(p,f):n.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let g=p.image;return h&&g&&g.height>0||y&&g&&l(g)?(n===null&&(n=new Ec(i)),f=h?n.fromEquirectangular(p):n.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",u),f.texture):null}}}return p}function o(p,x){return x===Nl?p.mapping=Gs:x===Ul&&(p.mapping=Dr),p}function l(p){let x=0,h=6;for(let y=0;y<h;y++)p[y]!==void 0&&x++;return x===h}function c(p){let x=p.target;x.removeEventListener("dispose",c);let h=e.get(x);h!==void 0&&(e.delete(x),h.dispose())}function u(p){let x=p.target;x.removeEventListener("dispose",u);let h=t.get(x);h!==void 0&&(t.delete(x),h.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function T1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&aa("WebGLRenderer: "+n+" extension not supported."),s}}}function E1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let y=r.get(h);y&&(e.remove(y),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(h){let y=h.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function m(h){let y=h.index,f=h.attributes.position,d=0;if(f===void 0)return;let g=y!==null?y.count:f.count-1,b=f.count>=65535?ya:va,M=new b(Math.ceil(g/3)*6,1),T=M.array;if(y!==null){let v=y.array;d=y.version;for(let _=0,I=0;_<g;_+=3){let C=v[_+0],N=v[_+1],B=v[_+2];T[I++]=C,T[I++]=N,T[I++]=N,T[I++]=B,T[I++]=B,T[I++]=C}}else{d=f.version;for(let v=0,_=0;v<g;v+=3){let I=v+0,C=v+1,N=v+2;T[_++]=I,T[_++]=C,T[_++]=C,T[_++]=N,T[_++]=N,T[_++]=I}}M.version=d;let R=r.get(h);R&&e.remove(R),r.set(h,M)}function p(h){let y=r.get(h);if(y){let f=h.index;f!==null&&y.version<f.version&&m(h)}else m(h);return r.get(h)}function x(){for(let h in s){let y=s[h].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:p,dispose:x}}function w1(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){i.drawElements(n,p,r,m*a),t.update(p,n,1)}function c(m,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,m*a,x),t.update(p,n,x))}function u(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,x);let y=0;for(let f=0;f<x;f++)y+=p[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function R1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,e,t){let n=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==m){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],b=0;x===!0&&(b=1),h===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*T*4*m),v=new pa(R,M,T,m);v.type=ri,v.needsUpdate=!0;let _=b*4;for(let C=0;C<m;C++){let N=f[C],B=d[C],D=g[C],O=M*T*4*C;for(let G=0;G<N.count;G++){let J=G*_;x===!0&&(s.fromBufferAttribute(N,G),R[O+J+0]=s.x,R[O+J+1]=s.y,R[O+J+2]=s.z,R[O+J+3]=0),h===!0&&(s.fromBufferAttribute(B,G),R[O+J+4]=s.x,R[O+J+5]=s.y,R[O+J+6]=s.z,R[O+J+7]=0),y===!0&&(s.fromBufferAttribute(D,G),R[O+J+8]=s.x,R[O+J+9]=s.y,R[O+J+10]=s.z,R[O+J+11]=D.itemSize===4?s.w:1)}}p={count:m,texture:v,size:new re(M,T)},n.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let y=0;y<c.length;y++)x+=c[y];let h=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function C1(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,p=e.get(c,m);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return p}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var P1={[qa]:"LINEAR_TONE_MAPPING",[Ya]:"REINHARD_TONE_MAPPING",[$a]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function I1(i,e,t,n,s,r){let a=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ot;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));let m=new Pr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new ae(u,m),x=new Bs(-1,1,1,-1,0,1),h=null,y=null,f=!1,d,g=null,b=[],M=!1;this.setSize=function(T,R){a.setSize(T,R),o!==null&&o.setSize(T,R),l!==null&&l.setSize(T,R);for(let v=0;v<b.length;v++){let _=b[v];_.setSize&&_.setSize(T,R)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let R=a.width,v=a.height;b.length>0&&o===null&&(o=new xn(R,v,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(R,v,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(I=>I.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new Yi(R,v),r===!0&&(c.format=Ki,c.type=Vs)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let I=0;I<b.length;I++){let C=b[I];C.setSize&&C.setSize(R,v),_&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,R){if(f||T.toneMapping===Pi&&b.length===0)return!1;if(g=R,R!==null){let v=R.width,_=R.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return M===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=Pi,!0},this.hasRenderPass=function(){return M},this.end=function(T,R){T.toneMapping=d,f=!0;let v=a,_=o;for(let I=0;I<b.length;I++){let C=b[I];C.enabled!==!1&&(C.render(T,_,v,R),C.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(h!==T.outputColorSpace||y!==T.toneMapping){h=T.outputColorSpace,y=T.toneMapping,m.defines={},yt.getTransfer(h)===Ct&&(m.defines.SRGB_TRANSFER="");let I=P1[y];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(g),T.render(p,x),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var s0=new Hn,r0=new Yi(1,1),a0=new Ea(1),o0=new pa,l0=new ul,c0=new Ta,Ff=[],Of=[],Bf=new Float32Array(16),Hf=new Float32Array(9),zf=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),yn(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),yn(t,n)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(vn(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),yn(t,n)}}function B1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(r0):r=s0,t.setTexture2D(e||r,s)}function $1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||l0,s)}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(a0):r=c0,t.setTextureCube(e||r,s)}function J1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||o0,s)}function j1(i){switch(i){case 5126:return L1;case 35664:return k1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return H1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function K1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function ev(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function tv(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function nv(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iv(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rv(i,e){i.uniform1iv(this.addr,e)}function av(i,e){i.uniform2iv(this.addr,e)}function ov(i,e){i.uniform3iv(this.addr,e)}function lv(i,e){i.uniform4iv(this.addr,e)}function cv(i,e){i.uniform1uiv(this.addr,e)}function hv(i,e){i.uniform2uiv(this.addr,e)}function uv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ac(r0):a=s0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function pv(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||l0,r[a])}function mv(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ac(a0):a=c0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gv(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||o0,r[a])}function xv(i){switch(i){case 5126:return K1;case 35664:return Q1;case 35665:return ev;case 35666:return tv;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}var fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j1(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xv(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function Gf(i,e){i.seq.push(e),i.map[e.id]=e}function vv(i,e,t){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gf(t,c===void 0?new fu(o,i,e):new pu(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new mu(o),Gf(t,m)),t=m}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yv=37297,bv=0;function _v(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wf=new ot;function Mv(i){yt._getMatrix(Wf,yt.workingColorSpace,i);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_v(i.getShaderSource(e),o)}else return r}function Sv(i,e){let t=Mv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tv={[qa]:"Linear",[Ya]:"Reinhard",[$a]:"Cineon",[zs]:"ACESFilmic",[Za]:"AgX",[Ja]:"Neutral",[Yh]:"Custom"};function Ev(i,e){let t=Tv[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new L;function wv(){yt.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(Pv,Iv)}function Iv(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Lv,kv)}function kv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Dv={[Xa]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function Nv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uv={[Dr]:"ENVMAP_MODE_REFRACTION"};function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ov={[qh]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function Bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function Hv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Nv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fv(t),m=Bv(t),p=Rv(t),x=Av(r),h=s.createProgram(),y,f,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ro).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ro).join(`
`),f.length>0&&(f+=`
`)):(y=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),f=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Pi?Ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Sv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=gu(a),a=qf(a,t),a=Yf(a,t),o=gu(o),o=qf(o,t),o=Yf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let g=d+y+a,b=d+f+o,M=Vf(s,s.VERTEX_SHADER,g),T=Vf(s,s.FRAGMENT_SHADER,b);s.attachShader(h,M),s.attachShader(h,T),t.index0AttributeName!==void 0?s.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function R(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(h)||"",B=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(T)||"",O=N.trim(),G=B.trim(),J=D.trim(),X=!0,ie=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,M,T);else{let $=Xf(s,M,"vertex"),se=Xf(s,T,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+$+`
`+se)}else O!==""?et("WebGLProgram: Program Info Log:",O):(G===""||J==="")&&(ie=!1);ie&&(C.diagnostics={runnable:X,programLog:O,vertexShader:{log:G,prefix:y},fragmentShader:{log:J,prefix:f}})}s.deleteShader(M),s.deleteShader(T),v=new Ur(s,h),_=Cv(s,h)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(h,yv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=T,this}var zv=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}};function Gv(i){return i===ys||i===no||i===io}function Vv(i,e,t,n,s,r){let a=new ma,o=new xu,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,_,I,C,N,B){let D=C.fog,O=N.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||G,J),ie=p[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=se!==void 0?se.length:0,De=0;O.morphAttributes.position!==void 0&&(De=1),O.morphAttributes.normal!==void 0&&(De=2),O.morphAttributes.color!==void 0&&(De=3);let lt,j,Ee,Fe;if(ie){let Ae=Li[ie];lt=Ae.vertexShader,j=Ae.fragmentShader}else{lt=v.vertexShader,j=v.fragmentShader;let Ae=o.getVertexShaderStage(v),_t=o.getFragmentShaderStage(v);o.update(v,Ae,_t),Ee=Ae.id,Fe=_t.id}let Ze=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Je=N.isInstancedMesh===!0,Zt=N.isBatchedMesh===!0,Ke=!!v.map,ft=!!v.matcap,wt=!!X,ne=wt&&X.isPMREMTexture===!0,ge=!!v.aoMap,fe=!!v.lightMap,Ne=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,ct=!!v.displacementMap,We=!!v.emissiveMap,gt=!!v.metalnessMap,Mt=!!v.roughnessMap,At=v.anisotropy>0,F=v.clearcoat>0,un=v.diffuseRoughness>0,xt=v.dispersion>0,zt=v.retroreflectivity>0,pe=v.iridescence>0,nn=v.sheen>0,Qe=v.transmission>0,rt=At&&!!v.anisotropyMap,P=F&&!!v.clearcoatMap,E=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,ue=un&&!!v.diffuseRoughnessMap,te=pe&&!!v.iridescenceMap,me=pe&&!!v.iridescenceThicknessMap,be=nn&&!!v.sheenColorMap,K=nn&&!!v.sheenRoughnessMap,ee=!!v.specularMap,xe=!!v.specularColorMap,Oe=!!v.specularIntensityMap,k=Qe&&!!v.transmissionMap,Z=Qe&&!!v.thicknessMap,oe=!!v.gradientMap,de=!!v.alphaMap,Te=v.alphaTest>0,Re=!!v.alphaHash,nt=!!v.extensions,le=Pi;v.toneMapped&&(Ze===null||Ze.isXRRenderTarget===!0)&&(le=i.toneMapping);let ht=ne?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:lt,fragmentShader:j,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:Fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:Zt,batchingColor:Zt&&N._colorsTexture!==null,instancing:Je,instancingColor:Je&&N.instanceColor!==null,instancingMorph:Je&&N.morphTexture!==null,outputColorSpace:Ze===null?i.outputColorSpace:Ze.isXRRenderTarget===!0?Ze.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:ft,envMap:wt,envMapMode:wt&&X.mapping,envMapPMREM:ne,envMapMaxLod:ne?ht.length-1:null,envMapSize:ne?ht[0].width:null,aoMap:ge,lightMap:fe,bumpMap:Ne,normalMap:Se,displacementMap:ct,emissiveMap:We,normalMapObjectSpace:Se&&v.normalMapType===uf,normalMapTangentSpace:Se&&v.normalMapType===_c,packedNormalMap:Se&&v.normalMapType===_c&&Gv(v.normalMap.format),metalnessMap:gt,roughnessMap:Mt,anisotropy:At,anisotropyMap:rt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:un,diffuseRoughnessMap:ue,dispersion:xt,retroreflection:zt,iridescence:pe,iridescenceMap:te,iridescenceThicknessMap:me,sheen:nn,sheenColorMap:be,sheenRoughnessMap:K,specularMap:ee,specularColorMap:xe,specularIntensityMap:Oe,transmission:Qe,transmissionMap:k,thicknessMap:Z,gradientMap:oe,opaque:v.transparent===!1&&v.blending===si&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:Te,alphaHash:Re,combine:v.combine,mapUv:Ke&&x(v.map.channel),aoMapUv:ge&&x(v.aoMap.channel),lightMapUv:fe&&x(v.lightMap.channel),bumpMapUv:Ne&&x(v.bumpMap.channel),normalMapUv:Se&&x(v.normalMap.channel),displacementMapUv:ct&&x(v.displacementMap.channel),emissiveMapUv:We&&x(v.emissiveMap.channel),metalnessMapUv:gt&&x(v.metalnessMap.channel),roughnessMapUv:Mt&&x(v.roughnessMap.channel),anisotropyMapUv:rt&&x(v.anisotropyMap.channel),clearcoatMapUv:P&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&x(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&x(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&x(v.sheenRoughnessMap.channel),specularMapUv:ee&&x(v.specularMap.channel),specularColorMapUv:xe&&x(v.specularColorMap.channel),specularIntensityMapUv:Oe&&x(v.specularIntensityMap.channel),transmissionMapUv:k&&x(v.transmissionMap.channel),thicknessMapUv:Z&&x(v.thicknessMap.channel),alphaMapUv:de&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||At),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Ke||de),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:we,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:De,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:nt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&v.extensions.multiDraw===!0||Zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)_.push(I),_.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(f(_,v),d(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function f(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function d(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function g(v){let _=p[v.type],I;if(_){let C=Li[_];I=es.clone(C.uniforms)}else I=v.uniforms;return I}function b(v,_){let I=u.get(_);return I!==void 0?++I.usedTimes:(I=new Hv(i,_,v,s),c.push(I),u.set(_,I)),I}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function R(){o.dispose()}return{getParameters:h,getProgramCacheKey:y,getUniforms:g,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:R}}function Wv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function o(p,x,h,y,f,d){let g=i[e];return g===void 0?(g={id:p.id,object:p,geometry:x,material:h,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:f,group:d},i[e]=g):(g.id=p.id,g.object=p,g.geometry=x,g.material=h,g.materialVariant=a(p),g.groupOrder=y,g.renderOrder=p.renderOrder,g.z=f,g.group=d),e++,g}function l(p,x,h,y,f,d,g){g.reversedDepth===!0&&(f=-f);let b=o(p,x,h,y,f,d);h.transmission>0?n.push(b):h.transparent===!0?s.push(b):t.push(b)}function c(p,x,h,y,f,d){let g=o(p,x,h,y,f,d);h.transmission>0?n.unshift(g):h.transparent===!0?s.unshift(g):t.unshift(g)}function u(p,x){t.length>1&&t.sort(p||Xv),n.length>1&&n.sort(x||Jf),s.length>1&&s.sort(x||Jf)}function m(){for(let p=e,x=i.length;p<x;p++){let h=i[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function qv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ve};break;case"SpotLight":t={position:new L,direction:new L,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function $v(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zv=0;function Jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jv(i){let e=new Yv,t=$v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Lt,a=new Lt;function o(c){let u=0,m=0,p=0,x=0,h=0,y=0,f=0,d=0,g=0,b=0,M=0,T=0,R=0,v=0,_=0,I=0;c.sort(Jv);for(let N=0,B=c.length;N<B;N++){let D=c[N],O=D.color,G=D.intensity,J=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ys?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*G,m+=O.g*G,p+=O.b*G;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,se=t.get(D);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[h]=se,n.sunShadowMap[h]=X;let ye=$.getViewportCount();for(let De=0;De<ye;De++)n.sunShadowMatrix[y+De]=$.getMatrix(De),n.sunShadowCascade[y+De]=$._cascadeData[De];y+=ye,h++}n.sun[x]=ie,x++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,se=t.get(D);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,n.directionalShadow[f]=se,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=D.shadow.matrix,T++}n.directional[f]=ie,f++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(O).multiplyScalar(G),ie.distance=J,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,n.spot[g]=ie;let $=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,$.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[g]=$.matrix,D.castShadow){let se=t.get(D);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,n.spotShadow[g]=se,n.spotShadowMap[g]=X,v++}g++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(O).multiplyScalar(G),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=ie,b++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let $=D.shadow,se=t.get(D);se.shadowIntensity=$.intensity,se.shadowBias=$.bias,se.shadowNormalBias=$.normalBias,se.shadowRadius=$.radius,se.shadowMapSize=$.mapSize,se.shadowCameraNear=$.camera.near,se.shadowCameraFar=$.camera.far,n.pointShadow[d]=se,n.pointShadowMap[d]=X,n.pointShadowMatrix[d]=D.shadow.matrix,R++}n.point[d]=ie,d++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar(G),ie.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[M]=ie,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=p;let C=n.hash;(C.sunLength!==x||C.directionalLength!==f||C.pointLength!==d||C.spotLength!==g||C.rectAreaLength!==b||C.hemiLength!==M||C.numSunShadows!==h||C.numDirectionalShadows!==T||C.numPointShadows!==R||C.numSpotShadows!==v||C.numSpotMaps!==_)&&(n.sun.length=x,n.directional.length=f,n.spot.length=g,n.rectArea.length=b,n.point.length=d,n.hemi.length=M,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,C.sunLength=x,C.directionalLength=f,C.pointLength=d,C.spotLength=g,C.rectAreaLength=b,C.hemiLength=M,C.numSunShadows=h,C.numDirectionalShadows=T,C.numPointShadows=R,C.numSpotShadows=v,C.numSpotMaps=_,n.version=Zv++)}function l(c,u){let m=0,p=0,x=0,h=0,y=0,f=0,d=u.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let M=c[g];if(M.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),m++}else if(M.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),p++}else if(M.isSpotLight){let T=n.spot[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(d),h++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),x++}else if(M.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),f++}}}return{setup:o,setupView:l,state:n}}function Kf(i){let e=new jv(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kf(i),e.set(s,[o])):r>=a.length?(o=new Kf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ty=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ny=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Qf=new Lt,so=new L,du=new L;function iy(i,e,t){let n=new us,s=new re,r=new re,a=new Qt,o=new yl,l=new bl,c={},u=t.maxTextureSize,m={[Ci]:zn,[zn]:Ci,[Sn]:Sn},p=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Qv,fragmentShader:ey}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let h=new Ot;h.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(h,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let d=this.type;this.render=function(R,v,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;this.type===Dl&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xa);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=d!==this.type;D&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=R.length;O<G;O++){let J=R[O],X=J.shadow;if(X===void 0){et("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ie=X.getFrameExtents();s.multiply(ie),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,X.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===kr){if(J.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xn(s.x,s.y,{format:ys,type:wn,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Yi(s.x,s.y,ri),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=Wi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Mn,X.map.depthTexture.magFilter=Mn}else J.isPointLight?(X.map=new ao(s.x),X.map.depthTexture=new Ea(s.x,xi)):(X.map=new xn(s.x,s.y),X.map.depthTexture=new Yi(s.x,s.y,xi)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=Wi,this.type===Xa?(X.map.depthTexture.compareFunction=$?nu:tu,X.map.depthTexture.minFilter=Bn,X.map.depthTexture.magFilter=Bn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Mn,X.map.depthTexture.magFilter=Mn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let se=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,_);let ye=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:_.layers;for(let De=0;De<se;De++){let lt=X.getCamera(De);if(J.isPointLight){let j=X.camera,Ee=X.matrix,Fe=J.distance||j.far;Fe!==j.far&&(j.far=Fe,j.updateProjectionMatrix()),so.setFromMatrixPosition(J.matrixWorld),j.position.copy(so),du.copy(j.position),du.add(ty[De]),j.up.copy(ny[De]),j.lookAt(du),j.updateMatrixWorld(),Ee.makeTranslation(-so.x,-so.y,-so.z),Qf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Qf,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,De),i.clear();else{De===0&&(i.setRenderTarget(X.map),i.clear());let j=X.getViewport(De);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(a)}n=X.getFrustum(De),M(v,_,lt,J,ye,this.type)}X.isPointLightShadow!==!0&&this.type===kr&&g(X,_),X.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(I,C,N)};function g(R,v){let _=e.update(y);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,x.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),R.mapPass===null?R.mapPass=new xn(s.x,s.y,{format:ys,type:wn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),p.uniforms.shadow_pass.value=R.map.depthTexture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(v,null,_,p,y,null),x.uniforms.shadow_pass.value=R.mapPass.texture,x.uniforms.resolution.value.set(R.map.width,R.map.height),x.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(v,null,_,x,y,null)}function b(R,v,_,I){let C=null,N=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)C=N;else if(C=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=C.uuid,D=v.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let G=O[D];G===void 0&&(G=C.clone(),O[D]=G,v.addEventListener("dispose",T)),C=G}if(C.visible=v.visible,C.wireframe=v.wireframe,I===kr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:m[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,_.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=_}return C}function M(R,v,_,I,C,N){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&N===kr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let O=e.update(R),G=R.material;if(Array.isArray(G)){let J=O.groups;for(let X=0,ie=J.length;X<ie;X++){let $=J[X],se=G[$.materialIndex];if(se&&se.visible){let ye=b(R,se,I,N);R.onBeforeShadow(i,R,v,_,O,ye,$),i.renderBufferDirect(_,null,O,ye,R,$),R.onAfterShadow(i,R,v,_,O,ye,$)}}}else if(G.visible){let J=b(R,G,I,N);R.onBeforeShadow(i,R,v,_,O,J,null),i.renderBufferDirect(_,null,O,J,R,null),R.onAfterShadow(i,R,v,_,O,J,null)}}let D=R.children;for(let O=0,G=D.length;O<G;O++)M(D[O],v,_,I,C,N)}function T(R){R.target.removeEventListener("dispose",T);for(let _ in c){let I=c[_],C=R.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function sy(i,e){function t(){let k=!1,Z=new Qt,oe=null,de=new Qt(0,0,0,0);return{setMask:function(Te){oe!==Te&&!k&&(i.colorMask(Te,Te,Te,Te),oe=Te)},setLocked:function(Te){k=Te},setClear:function(Te,Re,nt,le,ht){ht===!0&&(Te*=le,Re*=le,nt*=le),Z.set(Te,Re,nt,le),de.equals(Z)===!1&&(i.clearColor(Te,Re,nt,le),de.copy(Z))},reset:function(){k=!1,oe=null,de.set(-1,0,0,0)}}}function n(){let k=!1,Z=!1,oe=null,de=null,Te=null;return{setReversed:function(Re){if(Z!==Re){let nt=e.get("EXT_clip_control");Re?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),Z=Re;let le=Te;Te=null,this.setClear(le)}},getReversed:function(){return Z},setTest:function(Re){Re?we(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(Re){oe!==Re&&!k&&(i.depthMask(Re),oe=Re)},setFunc:function(Re){if(Z&&(Re=_f[Re]),de!==Re){switch(Re){case Qo:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Re}},setLocked:function(Re){k=Re},setClear:function(Re){Te!==Re&&(Te=Re,Z&&(Re=1-Re),i.clearDepth(Re))},reset:function(){k=!1,oe=null,de=null,Te=null,Z=!1}}}function s(){let k=!1,Z=null,oe=null,de=null,Te=null,Re=null,nt=null,le=null,ht=null;return{setTest:function(Xe){k||(Xe?we(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(Xe){Z!==Xe&&!k&&(i.stencilMask(Xe),Z=Xe)},setFunc:function(Xe,Ae,_t){(oe!==Xe||de!==Ae||Te!==_t)&&(i.stencilFunc(Xe,Ae,_t),oe=Xe,de=Ae,Te=_t)},setOp:function(Xe,Ae,_t){(Re!==Xe||nt!==Ae||le!==_t)&&(i.stencilOp(Xe,Ae,_t),Re=Xe,nt=Ae,le=_t)},setLocked:function(Xe){k=Xe},setClear:function(Xe){ht!==Xe&&(i.clearStencil(Xe),ht=Xe)},reset:function(){k=!1,Z=null,oe=null,de=null,Te=null,Re=null,nt=null,le=null,ht=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},m={},p={},x=new WeakMap,h=[],y=null,f=!1,d=null,g=null,b=null,M=null,T=null,R=null,v=null,_=new Ve(0,0,0),I=0,C=!1,N=null,B=null,D=null,O=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ie>=2);let se=null,ye={},De=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),j=new Qt().fromArray(De),Ee=new Qt().fromArray(lt);function Fe(k,Z,oe,de){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(k,Re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<oe;nt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Z+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let Ze={};Ze[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ze[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ze[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ze[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(_r),Se(!1),ct(zh),we(i.CULL_FACE),fe(Ji);function we(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Je(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Zt(k,Z){return k===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===Z&&p[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),p[i.DRAW_FRAMEBUFFER]=Z,p[i.READ_FRAMEBUFFER]=Z,!0):p[k]===Z?!1:(i.bindFramebuffer(k,Z),p[k]=Z,!0)}function Ke(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),p[k]||null}function ft(k,Z){let oe=h,de=!1;if(k){oe=x.get(Z),oe===void 0&&(oe=[],x.set(Z,oe));let Te=k.textures;if(oe.length!==Te.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,nt=Te.length;Re<nt;Re++)oe[Re]=i.COLOR_ATTACHMENT0+Re;oe.length=Te.length,de=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,de=!0);de&&i.drawBuffers(oe)}function wt(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let ne={[Hs]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};ne[Xd]=i.MIN,ne[qd]=i.MAX;let ge={[Yd]:i.ZERO,[$d]:i.ONE,[Zd]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[rf]:i.CONSTANT_ALPHA,[af]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(k,Z,oe,de,Te,Re,nt,le,ht,Xe){if(k===Ji){f===!0&&(Je(i.BLEND),f=!1);return}if(f===!1&&(we(i.BLEND),f=!0),k!==Gd){if(k!==d||Xe!==C){if((g!==Hs||T!==Hs)&&(i.blendEquation(i.FUNC_ADD),g=Hs,T=Hs),Xe)switch(k){case si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bt:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",k);break}else switch(k){case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",k);break}b=null,M=null,R=null,v=null,_.set(0,0,0),I=0,d=k,C=Xe}return}Te=Te||Z,Re=Re||oe,nt=nt||de,(Z!==g||Te!==T)&&(i.blendEquationSeparate(ne[Z],ne[Te]),g=Z,T=Te),(oe!==b||de!==M||Re!==R||nt!==v)&&(i.blendFuncSeparate(ge[oe],ge[de],ge[Re],ge[nt]),b=oe,M=de,R=Re,v=nt),(le.equals(_)===!1||ht!==I)&&(i.blendColor(le.r,le.g,le.b,ht),_.copy(le),I=ht),d=k,C=!1}function Ne(k,Z){k.side===Sn?Je(i.CULL_FACE):we(i.CULL_FACE);let oe=k.side===zn;Z&&(oe=!oe),Se(oe),k.blending===si&&k.transparent===!1?fe(Ji):fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let de=k.stencilWrite;o.setTest(de),de&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function ct(k){k!==Hd?(we(i.CULL_FACE),k!==B&&(k===zh?i.cullFace(i.BACK):k===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),B=k}function We(k){k!==D&&(X&&i.lineWidth(k),D=k)}function gt(k,Z,oe){k?(we(i.POLYGON_OFFSET_FILL),(O!==Z||G!==oe)&&(O=Z,G=oe,a.getReversed()&&(Z=-Z,oe=-oe),i.polygonOffset(Z,oe))):Je(i.POLYGON_OFFSET_FILL)}function Mt(k){k?we(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function At(k){k===void 0&&(k=i.TEXTURE0+J-1),se!==k&&(i.activeTexture(k),se=k)}function F(k,Z,oe){oe===void 0&&(se===null?oe=i.TEXTURE0+J-1:oe=se);let de=ye[oe];de===void 0&&(de={type:void 0,texture:void 0},ye[oe]=de),(de.type!==k||de.texture!==Z)&&(se!==oe&&(i.activeTexture(oe),se=oe),i.bindTexture(k,Z||Ze[k]),de.type=k,de.texture=Z)}function un(){let k=ye[se];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function pe(){try{i.texSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function nn(){try{i.texSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function P(){try{i.texStorage2D(...arguments)}catch(k){it("WebGLState:",k)}}function E(){try{i.texStorage3D(...arguments)}catch(k){it("WebGLState:",k)}}function z(){try{i.texImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function ue(){try{i.texImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function te(k){return m[k]!==void 0?m[k]:i.getParameter(k)}function me(k,Z){m[k]!==Z&&(i.pixelStorei(k,Z),m[k]=Z)}function be(k){j.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),j.copy(k))}function K(k){Ee.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ee.copy(k))}function ee(k,Z){let oe=c.get(Z);oe===void 0&&(oe=new WeakMap,c.set(Z,oe));let de=oe.get(k);de===void 0&&(de=i.getUniformBlockIndex(Z,k.name),i.uniformBlockBinding(Z,de,de),oe.set(k,de))}function xe(k,Z,oe){let Te=c.get(Z).get(k);l[Te]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,oe),l[Te]=oe)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},se=null,ye={},p={},l={},x=new WeakMap,h=[],y=null,f=!1,d=null,g=null,b=null,M=null,T=null,R=null,v=null,_=new Ve(0,0,0),I=0,C=!1,N=null,B=null,D=null,O=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Je,bindFramebuffer:Zt,getBoundFramebuffer:Ke,drawBuffers:ft,useProgram:wt,setBlending:fe,setMaterial:Ne,setFlipSided:Se,setCullFace:ct,setLineWidth:We,setPolygonOffset:gt,setScissorTest:Mt,activeTexture:At,bindTexture:F,unbindTexture:un,compressedTexImage2D:xt,compressedTexImage3D:zt,texImage2D:z,texImage3D:ue,pixelStorei:me,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:E,texSubImage2D:pe,texSubImage3D:nn,compressedTexSubImage2D:Qe,compressedTexSubImage3D:rt,scissor:be,viewport:K,reset:Oe}}function ry(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,m=new Set,p,x=new WeakMap,h=new Set,y=new FinalizationRegistry(P=>h.delete(P)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,E){return f?new OffscreenCanvas(P,E):da("canvas")}function g(P,E,z){let ue=1,te=rt(P);if((te.width>z||te.height>z)&&(ue=z/Math.max(te.width,te.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let me=Math.floor(ue*te.width),be=Math.floor(ue*te.height);p===void 0&&(p=d(me,be));let K=E?d(me,be):p;return K.width=me,K.height=be,K.getContext("2d").drawImage(P,0,0,me,be),et("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+me+"x"+be+")."),K}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function b(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(P,E,z,ue,te,me=!1){if(P!==null){if(i[P]!==void 0)return i[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;ue&&(be=e.get("EXT_texture_norm16"),be||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&be&&(K=be.R16_EXT),z===i.SHORT&&be&&(K=be.R16_SNORM_EXT)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),E===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&be&&(K=be.RG16_EXT),z===i.SHORT&&be&&(K=be.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_SHORT&&be&&(K=be.RGB16_EXT),z===i.SHORT&&be&&(K=be.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let ee=me?ua:yt.getTransfer(te);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=ee===Ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&be&&(K=be.RGBA16_EXT),z===i.SHORT&&be&&(K=be.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(P,E){let z;return P?E===null||E===xi||E===Vs?z=i.DEPTH24_STENCIL8:E===ri?z=i.DEPTH32F_STENCIL8:E===Nr&&(z=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xi||E===Vs?z=i.DEPTH_COMPONENT24:E===ri?z=i.DEPTH_COMPONENT32F:E===Nr&&(z=i.DEPTH_COMPONENT16),z}function _(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Mn&&P.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);n.get(P).__ref=E,h.add(E),y.register(P,E,E)}function C(P){let E=n.get(P).__ref;E!==void 0&&(h.delete(E),y.unregister(E))}function N(P){D(P.target)}function B(P){O(P.target)}function D(P){P.removeEventListener("dispose",N),C(P),J(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&m.delete(P)}function O(P){P.removeEventListener("dispose",B),C(P),ie(P)}function G(){for(let P of h){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):D(E))}h.clear(),m.clear()}function J(P){let E=n.get(P);if(E.__webglInit===void 0)return;let z=P.source,ue=x.get(z);if(ue){let te=ue[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&X(P),Object.keys(ue).length===0&&x.delete(z)}n.remove(P)}function X(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let z=P.source,ue=x.get(z);delete ue[E.__cacheKey],a.memory.textures--}function ie(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=P.depthTexture;if(z&&z.renderTarget===P&&D(z),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let me=0;me<E.__webglFramebuffer[te].length;me++)i.deleteFramebuffer(E.__webglFramebuffer[te][me]);else i.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)i.deleteFramebuffer(E.__webglFramebuffer[te]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ue=P.textures;for(let te=0,me=ue.length;te<me;te++){let be=n.get(ue[te]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ue[te])}n.remove(P)}let $=0;function se(){$=0}function ye(){return $}function De(P){$=P}function lt(){let P=$;return P>=s.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,P}function j(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Ee(P,E){let z=n.get(P);if(P.isVideoTexture&&nn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let ue=P.image;if(ue===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(z,P,E);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function Fe(P,E){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){fe(z,P,E);return}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function Ze(P,E){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){fe(z,P,E);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function we(P,E){let z=n.get(P);if(P.version>0&&z.__version!==P.version){Ne(z,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let Je={[Ei]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},Zt={[Mn]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Ke={[ff]:i.NEVER,[iu]:i.ALWAYS,[pf]:i.LESS,[tu]:i.LEQUAL,[mf]:i.EQUAL,[nu]:i.GEQUAL,[gf]:i.GREATER,[xf]:i.NOTEQUAL};function ft(P,E){if(E.type===ri&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===Fl||E.magFilter===ja||E.magFilter===ji||E.minFilter===Bn||E.minFilter===Fl||E.minFilter===ja||E.minFilter===ji)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Je[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Je[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Je[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Zt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Zt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==ja&&E.minFilter!==ji||E.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function wt(P,E){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",N),I(E));let ue=E.source,te=x.get(ue);te===void 0&&(te={},x.set(ue,te));let me=j(E);if(me!==P.__cacheKey){te[me]===void 0&&(te[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[me].usedTimes++;let be=te[P.__cacheKey];be!==void 0&&(te[P.__cacheKey].usedTimes--,be.usedTimes===0&&X(E)),P.__cacheKey=me,P.__webglTexture=te[me].texture}return z}function ne(P,E,z){return Math.floor(Math.floor(P/z)/E)}function ge(P,E,z,ue){let me=P.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,ue,E.data);else{me.sort((Oe,k)=>Oe.start-k.start);let be=0;for(let Oe=1;Oe<me.length;Oe++){let k=me[be],Z=me[Oe],oe=k.start+k.count,de=ne(Z.start,E.width,4),Te=ne(k.start,E.width,4);Z.start<=oe+1&&de===Te&&ne(Z.start+Z.count-1,E.width,4)===de?k.count=Math.max(k.count,Z.start+Z.count-k.start):(++be,me[be]=Z)}me.length=be+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Oe=0,k=me.length;Oe<k;Oe++){let Z=me[Oe],oe=Math.floor(Z.start/4),de=Math.ceil(Z.count/4),Te=oe%E.width,Re=Math.floor(oe/E.width),nt=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Te,Re,nt,le,z,ue,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function fe(P,E,z){let ue=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ue=i.TEXTURE_3D);let te=wt(P,E),me=E.source;t.bindTexture(ue,P.__webglTexture,i.TEXTURE0+z);let be=n.get(me);if(me.version!==be.__version||te===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=yt.getPrimaries(yt.workingColorSpace),ht=E.colorSpace===Qi?null:yt.getPrimaries(E.colorSpace),Xe=E.colorSpace===Qi||le===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=g(E.image,!1,s.maxTextureSize);ee=Qe(E,ee);let xe=r.convert(E.format,E.colorSpace),Oe=r.convert(E.type),k=R(E.internalFormat,xe,Oe,E.normalized,E.colorSpace,E.isVideoTexture);ft(ue,E);let Z,oe=E.mipmaps,de=E.isVideoTexture!==!0,Te=be.__version===void 0||te===!0,Re=me.dataReady,nt=_(E,ee);if(E.isDepthTexture)k=v(E.format===Ki,E.type),Te&&(de?t.texStorage2D(i.TEXTURE_2D,1,k,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,k,ee.width,ee.height,0,xe,Oe,null));else if(E.isDataTexture)if(oe.length>0){de&&Te&&t.texStorage2D(i.TEXTURE_2D,nt,k,oe[0].width,oe[0].height);for(let le=0,ht=oe.length;le<ht;le++)Z=oe[le],de?Re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Oe,Z.data):t.texImage2D(i.TEXTURE_2D,le,k,Z.width,Z.height,0,xe,Oe,Z.data);E.generateMipmaps=!1}else de?(Te&&t.texStorage2D(i.TEXTURE_2D,nt,k,ee.width,ee.height),Re&&ge(E,ee,xe,Oe)):t.texImage2D(i.TEXTURE_2D,0,k,ee.width,ee.height,0,xe,Oe,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){de&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,k,oe[0].width,oe[0].height,ee.depth);for(let le=0,ht=oe.length;le<ht;le++)if(Z=oe[le],E.format!==vi)if(xe!==null)if(de){if(Re)if(E.layerUpdates.size>0){let Xe=hu(Z.width,Z.height,E.format,E.type);for(let Ae of E.layerUpdates){let _t=Z.data.subarray(Ae*Xe/Z.data.BYTES_PER_ELEMENT,(Ae+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,Z.width,Z.height,1,xe,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,ee.depth,xe,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,k,Z.width,Z.height,ee.depth,0,Z.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,ee.depth,xe,Oe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,k,Z.width,Z.height,ee.depth,0,xe,Oe,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{de&&Te&&t.texStorage2D(i.TEXTURE_2D,nt,k,oe[0].width,oe[0].height);for(let le=0,ht=oe.length;le<ht;le++)Z=oe[le],E.format!==vi?xe!==null?de?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,le,k,Z.width,Z.height,0,Z.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Z.width,Z.height,xe,Oe,Z.data):t.texImage2D(i.TEXTURE_2D,le,k,Z.width,Z.height,0,xe,Oe,Z.data)}else if(E.isDataArrayTexture)if(de){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,k,ee.width,ee.height,ee.depth),Re)if(E.layerUpdates.size>0){let le=hu(ee.width,ee.height,E.format,E.type);for(let ht of E.layerUpdates){let Xe=ee.data.subarray(ht*le/ee.data.BYTES_PER_ELEMENT,(ht+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,ee.width,ee.height,1,xe,Oe,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Oe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ee.width,ee.height,ee.depth,0,xe,Oe,ee.data);else if(E.isData3DTexture)de?(Te&&t.texStorage3D(i.TEXTURE_3D,nt,k,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Oe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,k,ee.width,ee.height,ee.depth,0,xe,Oe,ee.data);else if(E.isFramebufferTexture){if(Te)if(de)t.texStorage2D(i.TEXTURE_2D,nt,k,ee.width,ee.height);else{let le=ee.width,ht=ee.height;for(let Xe=0;Xe<nt;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,k,le,ht,0,xe,Oe,null),le>>=1,ht>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ee.parentNode!==le){le.appendChild(ee),m.add(E),le.onpaint=ht=>{let Xe=ht.changedElements;for(let Ae of m)Xe.includes(Ae.image)&&(Ae.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let Xe=i.RGBA,Ae=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,Ae,_t,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&Te){let le=rt(oe[0]);t.texStorage2D(i.TEXTURE_2D,nt,k,le.width,le.height)}for(let le=0,ht=oe.length;le<ht;le++)Z=oe[le],de?Re&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe,Oe,Z):t.texImage2D(i.TEXTURE_2D,le,k,xe,Oe,Z);E.generateMipmaps=!1}else if(de){if(Te){let le=rt(ee);t.texStorage2D(i.TEXTURE_2D,nt,k,le.width,le.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Oe,ee)}else t.texImage2D(i.TEXTURE_2D,0,k,xe,Oe,ee);b(E)&&E.mipmapsAutoUpdate===!0&&M(ue),be.__version=me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ne(P,E,z){if(E.image.length!==6)return;let ue=wt(P,E),te=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let me=n.get(te);if(te.version!==me.__version||ue===!0){t.activeTexture(i.TEXTURE0+z);let be=yt.getPrimaries(yt.workingColorSpace),K=E.colorSpace===Qi?null:yt.getPrimaries(E.colorSpace),ee=E.colorSpace===Qi||be===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,Oe=E.image[0]&&E.image[0].isDataTexture,k=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Oe?k[Ae]=g(E.image[Ae],!0,s.maxCubemapSize):k[Ae]=Oe?E.image[Ae].image:E.image[Ae],k[Ae]=Qe(E,k[Ae]);let Z=k[0],oe=r.convert(E.format,E.colorSpace),de=r.convert(E.type),Te=R(E.internalFormat,oe,de,E.normalized,E.colorSpace),Re=E.isVideoTexture!==!0,nt=me.__version===void 0||ue===!0,le=te.dataReady,ht=_(E,Z);ft(i.TEXTURE_CUBE_MAP,E);let Xe;if(E.isDepthTexture){if(Te=v(E.format===Ki,E.type),nt)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,Z.width,Z.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,Z.width,Z.height,0,oe,de,null)}else if(xe){Re&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Te,Z.width,Z.height);for(let Ae=0;Ae<6;Ae++){Xe=k[Ae].mipmaps;for(let _t=0;_t<Xe.length;_t++){let bn=Xe[_t];E.format!==vi?oe!==null?Re?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,0,0,bn.width,bn.height,oe,bn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,Te,bn.width,bn.height,0,bn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,0,0,bn.width,bn.height,oe,de,bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t,Te,bn.width,bn.height,0,oe,de,bn.data)}}}else{if(Xe=E.mipmaps,Re&&nt){Xe.length>0&&ht++;let Ae=rt(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Te,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Oe){Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,k[Ae].width,k[Ae].height,oe,de,k[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,k[Ae].width,k[Ae].height,0,oe,de,k[Ae].data);for(let _t=0;_t<Xe.length;_t++){let rs=Xe[_t].image[Ae].image;Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,0,0,rs.width,rs.height,oe,de,rs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,Te,rs.width,rs.height,0,oe,de,rs.data)}}else{Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,oe,de,k[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,oe,de,k[Ae]);for(let _t=0;_t<Xe.length;_t++){let bn=Xe[_t];Re?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,0,0,oe,de,bn.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,_t+1,Te,oe,de,bn.image[Ae])}}}b(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),me.__version=te.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Se(P,E,z,ue,te,me){let be=r.convert(z.format,z.colorSpace),K=r.convert(z.type),ee=R(z.internalFormat,be,K,z.normalized,z.colorSpace),xe=n.get(E),Oe=n.get(z);if(Oe.__renderTarget=E,!xe.__hasExternalTextures){let k=Math.max(1,E.width>>me),Z=Math.max(1,E.height>>me);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,me,ee,k,Z,E.depth,0,be,K,null):t.texImage2D(te,me,ee,k,Z,0,be,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,te,Oe.__webglTexture,0,zt(E)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,te,Oe.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ue=E.depthTexture,te=ue&&ue.isDepthTexture?ue.type:null,me=v(E.stencilBuffer,te),be=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(E),me,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(E),me,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,P)}else{let ue=E.textures;for(let te=0;te<ue.length;te++){let me=ue[te],be=r.convert(me.format,me.colorSpace),K=r.convert(me.type),ee=R(me.internalFormat,be,K,me.normalized,me.colorSpace);pe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(E),ee,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(P,E,z){let ue=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(E.depthTexture);te.__renderTarget=E;let me=ue?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),ue?we(E.depthTexture,0):Ee(E.depthTexture,0);let be=te.__webglTexture,K=zt(E),ee=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,xe=E.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Wi)pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ee,be,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ee,be,0);else if(E.depthTexture.format===Ki)pe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ee,be,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ee,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(P){let E=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ue){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ue.removeEventListener("dispose",te)};ue.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=ue}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ue=0;ue<6;ue++)We(E.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?We(E.__webglFramebuffer[0],P,0):We(E.__webglFramebuffer,P,0);else if(z){E.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ue]),E.__webglDepthbuffer[ue]===void 0)E.__webglDepthbuffer[ue]=i.createRenderbuffer(),ct(E.__webglDepthbuffer[ue],P,!1);else{let te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ct(E.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(P,E,z){let ue=n.get(P);E!==void 0&&Se(ue.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&gt(P)}function At(P){let E=P.texture,z=n.get(P),ue=n.get(E);P.addEventListener("dispose",B),I(P);let te=P.textures,me=P.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=E.version,a.memory.textures++),me){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let ee=0;ee<E.mipmaps.length;ee++)z.__webglFramebuffer[K][ee]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(be)for(let K=0,ee=te.length;K<ee;K++){let xe=n.get(te[K]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&pe(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let ee=te[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let xe=r.convert(ee.format,ee.colorSpace),Oe=r.convert(ee.type),k=R(ee.internalFormat,xe,Oe,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),Z=zt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,k,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),ft(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Se(z.__webglFramebuffer[K][ee],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee);else Se(z.__webglFramebuffer[K],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(be){for(let K=0,ee=te.length;K<ee;K++){let xe=te[K],Oe=n.get(xe),k=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),ft(k,xe),Se(z.__webglFramebuffer,P,xe,i.COLOR_ATTACHMENT0+K,k,0),b(xe)&&M(k)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ue.__webglTexture),ft(K,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Se(z.__webglFramebuffer[ee],P,E,i.COLOR_ATTACHMENT0,K,ee);else Se(z.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,K,0);b(E)?M(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&gt(P)}function F(P){let E=P.textures;for(let z=0,ue=E.length;z<ue;z++){let te=E[z];if(b(te)&&te.mipmapsAutoUpdate===!0){let me=T(P),be=n.get(te).__webglTexture;t.bindTexture(me,be),M(me),t.unbindTexture()}}}let un=[];function xt(P){if(P.samples>0){if(pe(P)===!1){let E=P.textures,z=P.width,ue=P.height,te=i.COLOR_BUFFER_BIT,me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(P),K=E.length>1;if(K)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Oe=n.get(E[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,z,ue,0,0,z,ue,te,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&un.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let Oe=n.get(E[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function zt(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nn(P){let E=a.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Qe(P,E){let z=P.colorSpace,ue=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==ha&&z!==Qi&&(yt.getTransfer(z)===Ct?(ue!==vi||te!==Vn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",z)),E}function rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=se,this.getTextureUnits=ye,this.setTextureUnits=De,this.setTexture2D=Ee,this.setTexture2DArray=Fe,this.setTexture3D=Ze,this.setTextureCube=we,this.rebindTextures=Mt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=pe,this.dispose=G}function ay(i,e){function t(n,s=Qi){let r,a=yt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Qh)return i.ALPHA;if(n===eu)return i.RGB;if(n===vi)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===Ka||n===Qa||n===eo||n===to)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===jl||n===Kl||n===Ql||n===no||n===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Jl)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===io||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ae(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,p=null,x=null,h=null,y=typeof XRWebGLBinding<"u",f=new yu,d={},g=t.getContextAttributes(),b=null,M=null,T=[],R=[],v=new re,_=null,I=null,C=new On;C.viewport=new Qt;let N=new On;N.viewport=new Qt;let B=[C,N],D=new Ll,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Ee=T[j];return Ee===void 0&&(Ee=new Er,T[j]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(j){let Ee=T[j];return Ee===void 0&&(Ee=new Er,T[j]=Ee),Ee.getGripSpace()},this.getHand=function(j){let Ee=T[j];return Ee===void 0&&(Ee=new Er,T[j]=Ee),Ee.getHandSpace()};function J(j){let Ee=R.indexOf(j.inputSource);if(Ee===-1)return;let Fe=T[Ee];Fe!==void 0&&(Fe.update(j.inputSource,j.frame,c||a),Fe.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let j=0;j<T.length;j++){let Ee=R[j];Ee!==null&&(R[j]=null,T[j].disconnect(Ee))}O=null,G=null,f.reset();for(let j in d)delete d[j];if(e.setRenderTarget(b),x=null,p=null,m=null,s=null,M=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),g.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Ze=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=g.stencil?Ki:Wi,Ze=g.stencil?Vs:xi);let Je={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(Je),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new xn(p.textureWidth,p.textureHeight,{format:vi,type:Vn,depthTexture:new Yi(p.textureWidth,p.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Fe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new xn(x.framebufferWidth,x.framebufferHeight,{format:vi,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ie(j){for(let Ee=0;Ee<j.removed.length;Ee++){let Fe=j.removed[Ee],Ze=R.indexOf(Fe);Ze>=0&&(R[Ze]=null,T[Ze].disconnect(Fe))}for(let Ee=0;Ee<j.added.length;Ee++){let Fe=j.added[Ee],Ze=R.indexOf(Fe);if(Ze===-1){for(let Je=0;Je<T.length;Je++)if(Je>=R.length){R.push(Fe),Ze=Je;break}else if(R[Je]===null){R[Je]=Fe,Ze=Je;break}if(Ze===-1)break}let we=T[Ze];we&&we.connect(Fe)}}function $(j,Ee){Ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Ee=j.near,Fe=j.far;f.texture!==null&&(f.depthNear>0&&(Ee=f.depthNear),f.depthFar>0&&(Fe=f.depthFar)),D.near=N.near=C.near=Ee,D.far=N.far=C.far=Fe,(O!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,G=D.far),D.layers.mask=j.layers.mask|6,C.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Ze=j.parent,we=D.cameras;$(D,Ze);for(let Je=0;Je<we.length;Je++)$(we[Je],Ze);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),se(j,D,Ze)};function se(j,Ee,Fe){Fe===null?j.matrix.copy(Ee.matrixWorld):(j.matrix.copy(Fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(Ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Ee.projectionMatrix),j.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ll*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(j){return d[j]};let ye=null;function De(j,Ee){if(u=Ee.getViewerPose(c||a),h=Ee,u!==null){let Fe=u.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let Ze=!1;Fe.length!==D.cameras.length&&(D.cameras.length=0,Ze=!0);for(let Ke=0;Ke<Fe.length;Ke++){let ft=Fe[Ke],wt=null;if(x!==null)wt=x.getViewport(ft);else{let ge=m.getViewSubImage(p,ft);wt=ge.viewport,Ke===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let ne=B[Ke];ne===void 0&&(ne=new On,ne.layers.enable(Ke),ne.viewport=new Qt,B[Ke]=ne),ne.matrix.fromArray(ft.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ft.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(wt.x,wt.y,wt.width,wt.height),Ke===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ze===!0&&D.cameras.push(ne)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Ke=m.getDepthInformation(Fe[0]);Ke&&Ke.isValid&&Ke.texture&&f.init(Ke,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Ke=0;Ke<Fe.length;Ke++){let ft=Fe[Ke].camera;if(ft){let wt=d[ft];wt||(wt=new wa,d[ft]=wt);let ne=m.getCameraImage(ft);wt.sourceTexture=ne}}}}for(let Fe=0;Fe<T.length;Fe++){let Ze=R[Fe],we=T[Fe];Ze!==null&&we!==void 0&&we.update(Ze,Ee,c||a)}ye&&ye(j,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),h=null}let lt=new e0;lt.setAnimationLoop(De),this.setAnimationLoop=function(j){ye=j},this.dispose=function(){}}},cy=new Lt,h0=new ot;h0.set(-1,0,0,0,1,0,0,0,1);function hy(i,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,ou(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,g,b,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),m(f,d)):d.isMeshPhongMaterial?(r(f,d),u(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&x(f,d,M)):d.isMeshMatcapMaterial?(r(f,d),h(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),y(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,g,b):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===zn&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===zn&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let g=e.get(d),b=g.envMap,M=g.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(h0),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,g,b){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*g,f.scale.value=b*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function m(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function x(f,d,g){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zn&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=g.texture,f.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function h(f,d){d.matcap&&(f.matcap.value=d.matcap)}function y(f,d){let g=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(g.matrixWorld),f.nearDistance.value=g.shadow.camera.near,f.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uy(i,e,t,n){let s={},r={};function a(g,b){let M=b.program;n.uniformBlockBinding(g,M,s[g.id])}function o(g,b){let M=s[g.id];M===void 0&&(h(g),M=l(g),s[g.id]=M,g.addEventListener("dispose",f));let T=b.program;n.updateUBOMapping(g,T);let R=e.render.frame;r[g.id]!==R&&(c(g),r[g.id]=R)}function l(g){let b=i.createBuffer(),M=g.__size,T=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(g){let b=s[g.id],M=g.uniforms,T=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,v=M.length;R<v;R++){let _=M[R];if(Array.isArray(_))for(let I=0,C=_.length;I<C;I++)u(_[I],R,I,T);else u(_,R,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,b,M,T){if(p(g,b,M,T)===!0){let R=g.__offset,v=g.value;if(Array.isArray(v)){let _=0;for(let I=0;I<v.length;I++){let C=v[I],N=y(C,!0);m(C,g.__data,_),_+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,g.__data)}}function m(g,b,M){typeof g=="number"||typeof g=="boolean"?b[M]=g:g.isMatrix3?(b[M]=g.elements[0],b[M+1]=g.elements[1],b[M+2]=g.elements[2],b[M+3]=0,b[M+4]=g.elements[3],b[M+5]=g.elements[4],b[M+6]=g.elements[5],b[M+7]=0,b[M+8]=g.elements[6],b[M+9]=g.elements[7],b[M+10]=g.elements[8],b[M+11]=0):ArrayBuffer.isView(g)?b.set(g.subarray(0,b.length-M),M):g.toArray(b,M)}function p(g,b,M,T){let R=g.value,v=b+"_"+M;if(Array.isArray(R)){T[v]===void 0&&(T[v]=[]);let _=T[v],I=!1;for(let C=0;C<R.length;C++)x(R[C],_,C)===!0&&(I=!0);return I}return x(R,T,v)}function x(g,b,M){if(b[M]===void 0)return typeof g=="number"||typeof g=="boolean"?b[M]=g:ArrayBuffer.isView(g)?b[M]=g.slice():b[M]=g.clone(),!0;{let T=b[M];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return b[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function h(g){let b=g.uniforms,M=0,T=16;for(let v=0,_=b.length;v<_;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let C=0,N=I.length;C<N;C++){let B=I[C],D=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(b[v])||Array.isArray(B.value),G=M;for(let X=0,ie=D.length;X<ie;X++){let $=D[X],se=y($,O),ye=M%T,De=ye%se.boundary,lt=ye+De;M+=De,lt!==0&&T-lt<se.storage&&(M+=T-lt),X===0&&(G=M),M+=se.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((M-G)/Float32Array.BYTES_PER_ELEMENT),B.__offset=G}}let R=M%T;return R>0&&(M+=T-R),g.__size=M,g.__cache={},this}function y(g,b){let M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):et("WebGLRenderer: Unsupported uniform value type.",g),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(g){let b=g.target;b.removeEventListener("dispose",f),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:a,update:o,dispose:d}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function fy(){return Ii===null&&(Ii=new Ma(dy,16,16,ys,wn),Ii.name="DFG_LUT",Ii.minFilter=Bn,Ii.magFilter=Bn,Ii.wrapS=Ti,Ii.wrapT=Ti,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var wc=class{constructor(e={}){let{canvas:t=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:x=Vn}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let y=x,f=new Set([Wl,Vl,Gl]),d=new Set([Vn,xi,Nr,Vs,Bl,Hl]),g=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,R=null,v=[],_=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,B=null,D=null,O=null,G=null;this._outputColorSpace=Kt;let J=0,X=0,ie=null,$=-1,se=null,ye=new Qt,De=new Qt,lt=null,j=new Ve(0),Ee=0,Fe=t.width,Ze=t.height,we=1,Je=null,Zt=null,Ke=new Qt(0,0,Fe,Ze),ft=new Qt(0,0,Fe,Ze),wt=!1,ne=new us,ge=new fl,fe=!1,Ne=!1,Se=new Lt,ct=new L,We=new Qt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function At(){return ie===null?we:1}let F=n;function un(A,U){return t.getContext(A,U)}let xt,zt,pe,nn,Qe,rt,P,E,z,ue,te,me,be,K,ee,xe,Oe,k,Z,oe,de,Te,Re;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),F===null){let U="webgl2";if(F=un(U,A),F===null)throw un(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),it("WebGLRenderer: "+A.message),A}function nt(){xt=new T1(F),xt.init(),de=new ay(F,xt),zt=new f1(F,xt,e,de),pe=new sy(F,xt),zt.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),D=F.createFramebuffer(),O=F.createFramebuffer(),G=F.createFramebuffer(),nn=new R1(F),Qe=new Wv,rt=new ry(F,xt,pe,Qe,zt,de,nn),P=new S1(C),E=new Cm(F),Te=new u1(F,E),z=new E1(F,E,nn,Te),ue=new C1(F,z,E,Te,nn),k=new A1(F,zt,rt),ee=new p1(Qe),te=new Vv(C,P,xt,zt,Te,ee),me=new hy(C,Qe),be=new qv,K=new Kv(xt),Oe=new h1(C,P,pe,ue,h,l),xe=new iy(C,ue,zt),Re=new uy(F,nn,zt,pe),Z=new d1(F,xt,nn),oe=new w1(F,xt,nn),nn.programs=te.programs,C.capabilities=zt,C.extensions=xt,C.properties=Qe,C.renderLists=be,C.shadowMap=xe,C.state=pe,C.info=nn}y!==Vn&&(I=new I1(y,t.width,t.height,o,s,r));let le=new bu(C,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A!==void 0&&(we=A,this.setSize(Fe,Ze,!1))},this.getSize=function(A){return A.set(Fe,Ze)},this.setSize=function(A,U,Y=!0){if(le.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=A,Ze=U,t.width=Math.floor(A*we),t.height=Math.floor(U*we),Y===!0&&(t.style.width=A+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Fe*we,Ze*we).floor()},this.setDrawingBufferSize=function(A,U,Y){Fe=A,Ze=U,we=Y,t.width=Math.floor(A*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(y===Vn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ye)},this.getViewport=function(A){return A.copy(Ke)},this.setViewport=function(A,U,Y,H){A.isVector4?Ke.set(A.x,A.y,A.z,A.w):Ke.set(A,U,Y,H),pe.viewport(ye.copy(Ke).multiplyScalar(At()).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,U,Y,H){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,U,Y,H),pe.scissor(De.copy(ft).multiplyScalar(At()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(A){pe.setScissorTest(wt=A)},this.setOpaqueSort=function(A){Je=A},this.setTransparentSort=function(A){Zt=A},this.getClearColor=function(A){return A.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,Y=!0){let H=0;if(A){let V=!1;if(ie!==null){let _e=ie.texture.format;V=f.has(_e)}if(V){let _e=ie.texture.type,Be=d.has(_e),Me=Oe.getClearColor(),Le=Oe.getClearAlpha(),qe=Me.r,st=Me.g,St=Me.b;Be?(g[0]=qe,g[1]=st,g[2]=St,g[3]=Le,F.clearBufferuiv(F.COLOR,0,g)):(b[0]=qe,b[1]=st,b[2]=St,b[3]=Le,F.clearBufferiv(F.COLOR,0,b))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Oe.dispose(),be.dispose(),K.dispose(),rt.dispose(),Qe.dispose(),P.dispose(),ue.dispose(),z.dispose(),Te.dispose(),Re.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",$u),le.removeEventListener("sessionend",Zu),ws.stop()};function ht(A){A.preventDefault(),fa("WebGLRenderer: Context Lost."),N=!0}function Xe(){fa("WebGLRenderer: Context Restored."),N=!1;let A=nn.autoReset,U=xe.enabled,Y=xe.autoUpdate,H=xe.needsUpdate,V=xe.type;nt(),nn.autoReset=A,xe.enabled=U,xe.autoUpdate=Y,xe.needsUpdate=H,xe.type=V}function Ae(A){it("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){let U=A.target;U.removeEventListener("dispose",_t),bn(U)}function bn(A){rs(A),Qe.remove(A)}function rs(A){let U=Qe.get(A).programs;U!==void 0&&(U.forEach(function(Y){te.releaseProgram(Y)}),A.isShaderMaterial&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,Y,H,V,_e){U===null&&(U=gt);let Be=V.isMesh&&V.matrixWorld.determinantAffine()<0,Me=xp(A,U,Y,H,V);pe.setMaterial(H,Be);let Le=Y.index,qe=1;if(H.wireframe===!0){if(Le=z.getWireframeAttribute(Y),Le===void 0)return;qe=2}let st=Y.drawRange,St=Y.attributes.position,Ge=st.start*qe,vt=(st.start+st.count)*qe;_e!==null&&(Ge=Math.max(Ge,_e.start*qe),vt=Math.min(vt,(_e.start+_e.count)*qe)),Le!==null?(Ge=Math.max(Ge,0),vt=Math.min(vt,Le.count)):St!=null&&(Ge=Math.max(Ge,0),vt=Math.min(vt,St.count));let sn=vt-Ge;if(sn<0||sn===1/0)return;Te.setup(V,H,Me,Y,Le);let Xt,Gt=Z;if(Le!==null&&(Xt=E.get(Le),Gt=oe,Gt.setIndex(Xt)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*At()),Gt.setMode(F.LINES)):Gt.setMode(F.TRIANGLES);else if(V.isLine){let An=H.linewidth;An===void 0&&(An=1),pe.setLineWidth(An*At()),V.isLineSegments?Gt.setMode(F.LINES):V.isLineLoop?Gt.setMode(F.LINE_LOOP):Gt.setMode(F.LINE_STRIP)}else V.isPoints?Gt.setMode(F.POINTS):V.isSprite&&Gt.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let An=V._multiDrawStarts,He=V._multiDrawCounts,Un=V._multiDrawCount,It=Le?E.get(Le).bytesPerElement:1,Rs=Qe.get(H).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)Rs.setValue(F,"_gl_DrawID",Cn),Gt.render(An[Cn]/It,He[Cn])}else if(V.isInstancedMesh)Gt.renderInstances(Ge,sn,V.count);else if(Y.isInstancedBufferGeometry){let An=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,He=Math.min(Y.instanceCount,An);Gt.renderInstances(Ge,sn,He)}else Gt.render(Ge,sn)};function Yu(A,U,Y,H){B!==null&&A.isNodeMaterial&&B.setObject(H,A),fe===!0&&ee.setState(A,Y,!1),A.transparent===!0&&A.side===Sn&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,Zr(A,U,H),A.side=Ci,A.needsUpdate=!0,Zr(A,U,H),A.side=Sn):Zr(A,U,H)}this.compile=function(A,U,Y=null){Y===null&&(Y=A),B!==null&&B.renderStart(A,U,Y),R=K.get(Y),R.init(U),_.push(R),Y.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),A!==Y&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(R.pushLight(V),V.castShadow&&R.pushShadow(V))}),R.setupLights(),B!==null&&B.updateLights(R.state.lightsArray),Ne=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Ne),fe===!0&&ee.setGlobalState(this.clippingPlanes,U),B!==null&&xe.render(R.state.shadowsArray,Y,U);let H=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let Be=0;Be<_e.length;Be++){let Me=_e[Be];Yu(Me,Y,U,V),H.add(Me)}else Yu(_e,Y,U,V),H.add(_e)}),R=_.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(A,U,Y=null){let H=this.compile(A,U,Y);return new Promise(V=>{function _e(){if(H.forEach(function(Be){let Le=Qe.get(Be).currentProgram;(Le===void 0||Le.isReady())&&H.delete(Be)}),H.size===0){V(A);return}setTimeout(_e,10)}xt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let nh=null;function mp(A){nh&&nh(A)}function $u(){ws.stop()}function Zu(){ws.start()}let ws=new e0;ws.setAnimationLoop(mp),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(A){nh=A,le.setAnimationLoop(A),A===null?ws.stop():ws.start()},le.addEventListener("sessionstart",$u),le.addEventListener("sessionend",Zu),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(A,U);let Y=le.enabled===!0&&le.isPresenting===!0,H=I!==null&&(ie===null||Y)&&I.begin(C,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,ie),R=K.get(A,_.length),R.init(U),R.state.textureUnits=rt.getTextureUnits(),_.push(R),Se.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ge.setFromArrayCamera(U):ne.setFromProjectionMatrix(Se,ni,U.reversedDepth),Ne=this.localClippingEnabled,fe=ee.init(this.clippingPlanes,Ne),T=be.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();Be!==null&&ih(Be,U,-1/0,C.sortObjects)}ih(A,U,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(R.state.lightsArray),C.sortObjects===!0&&T.sort(Je,Zt),Mt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Mt&&Oe.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),fe===!0&&ee.beginShadows();let V=R.state.shadowsArray;if(xe.render(V,A,U),fe===!0&&ee.endShadows(),(H&&I.hasRenderPass())===!1){let Be=T.opaque,Me=T.transmissive;if(R.setupLights(),U.isArrayCamera){let Le=U.cameras;if(Me.length>0)for(let qe=0,st=Le.length;qe<st;qe++){let St=Le[qe];ju(Be,Me,A,St)}Mt&&Oe.render(A);for(let qe=0,st=Le.length;qe<st;qe++){let St=Le[qe];Ju(T,A,St,St.viewport)}}else Me.length>0&&ju(Be,Me,A,U),Mt&&Oe.render(A),Ju(T,A,U)}ie!==null&&X===0&&(rt.updateMultisampleRenderTarget(ie),rt.updateRenderTargetMipmap(ie)),H&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),Te.resetDefaultState(),$=-1,se=null,_.pop(),_.length>0?(R=_[_.length-1],rt.setTextureUnits(R.state.textureUnits),fe===!0&&ee.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,B!==null&&B.renderEnd()};function ih(A,U,Y,H){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Be=U.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Be)){H&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let Me=ue.update(A),Le=A.material;Le.visible&&T.push(A,Me,Le,Y,We.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=U.isArrayCamera?ge:ne;if(!A.frustumCulled||A.intersectsFrustum(Be)){let Me=ue.update(A),Le=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),We.copy(Me.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(Le)){let qe=Me.groups;for(let st=0,St=qe.length;st<St;st++){let Ge=qe[st],vt=Le[Ge.materialIndex];vt&&vt.visible&&T.push(A,Me,vt,Y,We.z,Ge,U)}}else Le.visible&&T.push(A,Me,Le,Y,We.z,null,U)}}}let _e=A.children;for(let Be=0,Me=_e.length;Be<Me;Be++)ih(_e[Be],U,Y,H)}function Ju(A,U,Y,H){let{opaque:V,transmissive:_e,transparent:Be}=A;R.setupLightsView(Y),fe===!0&&ee.setGlobalState(C.clippingPlanes,Y),H&&pe.viewport(ye.copy(H)),V.length>0&&bo(V,U,Y),_e.length>0&&bo(_e,U,Y),Be.length>0&&bo(Be,U,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function ju(A,U,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[H.id]===void 0){let Ge=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[H.id]=new xn(1,1,{generateMipmaps:!0,type:Ge?wn:Vn,minFilter:ji,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let _e=R.state.transmissionRenderTarget[H.id],Be=H.viewport||ye;_e.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Le=C.getActiveCubeFace(),qe=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(j),Ee=C.getClearAlpha(),Ee<1&&C.setClearColor(16777215,.5),C.clear(),Mt&&Oe.render(Y);let st=C.toneMapping;C.toneMapping=Pi;let St=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),R.setupLightsView(H),fe===!0&&ee.setGlobalState(C.clippingPlanes,H),bo(A,Y,H),rt.updateMultisampleRenderTarget(_e),rt.updateRenderTargetMipmap(_e),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let vt=0,sn=U.length;vt<sn;vt++){let Xt=U[vt],{object:Gt,geometry:An,material:He,group:Un}=Xt;if(He.side===Sn&&Gt.layers.test(H.layers)){let It=He.side;He.side=zn,He.needsUpdate=!0,Ku(Gt,Y,H,An,He,Un),He.side=It,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(rt.updateMultisampleRenderTarget(_e),rt.updateRenderTargetMipmap(_e))}C.setRenderTarget(Me,Le,qe),C.setClearColor(j,Ee),St!==void 0&&(H.viewport=St),C.toneMapping=st}function bo(A,U,Y){let H=U.isScene===!0?U.overrideMaterial:null;for(let V=0,_e=A.length;V<_e;V++){let Be=A[V],{object:Me,geometry:Le,group:qe}=Be,st=Be.material;st.allowOverride===!0&&H!==null&&(st=H),Me.layers.test(Y.layers)&&Ku(Me,U,Y,Le,st,qe)}}function Ku(A,U,Y,H,V,_e){B!==null&&V.isNodeMaterial&&B.setObject(A,V),A.onBeforeRender(C,U,Y,H,V,_e),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(C,U,Y,H,A,_e),V.transparent===!0&&V.side===Sn&&V.forceSinglePass===!1?(V.side=zn,V.needsUpdate=!0,C.renderBufferDirect(Y,U,H,V,A,_e),V.side=Ci,V.needsUpdate=!0,C.renderBufferDirect(Y,U,H,V,A,_e),V.side=Sn):C.renderBufferDirect(Y,U,H,V,A,_e),A.onAfterRender(C,U,Y,H,V,_e)}function Qu(A){let U=0;for(let Y of A)Y.texture!==null&&U++;return U}function Zr(A,U,Y){U.isScene!==!0&&(U=gt);let H=Qe.get(A),V=R.state.lights,_e=R.state.shadowsArray,Be=V.state.version,Me=te.getParameters(A,V.state,_e,U,Y,R.state.lightProbeGridArray),Le=te.getProgramCacheKey(Me),qe=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=P.get(A.envMap||H.environment,st),H.envMapRotation=H.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",_t),qe=new Map,H.programs=qe,H.programVariants=new Map);let St=qe.get(Le);if(St!==void 0){if(H.currentProgram===St&&H.lightsStateVersion===Be)return td(A,Me),St}else Me.uniforms=te.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,Y,Me),A.onBeforeCompile(Me,C),St=te.acquireProgram(Me,Le),qe.set(Le,St),H.uniforms=Me.uniforms;let Ge=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=ee.uniform),td(A,Me),H.needsLights=yp(A),H.lightsStateVersion=Be,H.needsLights&&(Ge.ambientLightColor.value=V.state.ambient,Ge.sunLights.value=V.state.sun,Ge.sunLightShadows.value=V.state.sunShadow,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.sunShadowMatrix.value=V.state.sunShadowMatrix,Ge.sunShadowCascade.value=V.state.sunShadowCascade,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Qu(R.state.lightProbeGridArray),H.currentProgram=St,H.uniformsList=null,St}function gp(A,U,Y,H,V){let _e=Qe.get(A),Be=_e.currentProgram.id+","+H+","+V,Me=_e.programVariants.get(Be);return Me===void 0?(Me=Zr(A,U,Y),_e.programVariants.set(Be,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=V),Me}function ed(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function td(A,U){let Y=Qe.get(A);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function xp(A,U,Y,H,V){U.isScene!==!0&&(U=gt),rt.resetTextureUnits();let _e=U.fog,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Me=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:yt.workingColorSpace,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,qe=P.get(H.envMap||Be,Le),st=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,St=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ge=!!Y.morphAttributes.position,vt=!!Y.morphAttributes.normal,sn=!!Y.morphAttributes.color,Xt=Pi;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Xt=C.toneMapping);let Gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,An=Gt!==void 0?Gt.length:0,He=Qe.get(H),Un=R.state.lights;if(fe===!0&&(Ne===!0||A!==se)){let Jt=A===se&&H.id===$;ee.setState(H,A,Jt)}let It=!1,Rs=!1;H.version===He.__version?He.needsLights&&He.lightsStateVersion!==Un.state.version||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==qe||H.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ee.numPlanes||He.numIntersection!==ee.numIntersection)||He.vertexAlphas!==st||He.vertexTangents!==St||He.morphTargets!==Ge||He.morphNormals!==vt||He.morphColors!==sn||He.morphTargetsCount!==An||He.numLightProbeGrids!==Qu(R.state.lightProbeGridArray)?It=!0:(He.outputColorSpace!==Me||He.toneMapping!==Xt)&&(Rs=!0):(It=!0,He.__version=H.version);let Cn=He.currentProgram;(It===!0||Rs===!0)&&(Cn=Rs===!0?gp(H,U,V,Me,Xt):Zr(H,U,V),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Cn,He));let _o=!1,as=!1,As=!1,Rt=Cn.getUniforms(),_n=He.uniforms;if(pe.useProgram(Cn.program)&&(_o=!0,as=!0,As=!0),H.id!==$&&($=H.id,as=!0),_o||se!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Rt.setValue(F,"projectionMatrix",A.projectionMatrix),Rt.setValue(F,"viewMatrix",A.matrixWorldInverse);let mn=Rt.map.cameraPosition;mn!==void 0&&mn.setValue(F,ct.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&Rt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Rt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),se!==A&&(se=A,as=!0,As=!0)}if(He.needsLights&&(Un.state.sunShadowMap.length>0&&Rt.setValue(F,"sunShadowMap",Un.state.sunShadowMap,rt),Un.state.directionalShadowMap.length>0&&Rt.setValue(F,"directionalShadowMap",Un.state.directionalShadowMap,rt),Un.state.spotShadowMap.length>0&&Rt.setValue(F,"spotShadowMap",Un.state.spotShadowMap,rt),Un.state.pointShadowMap.length>0&&Rt.setValue(F,"pointShadowMap",Un.state.pointShadowMap,rt)),V.isSkinnedMesh){Rt.setOptional(F,V,"bindMatrix"),Rt.setOptional(F,V,"bindMatrixInverse");let Jt=V.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(F,"boneTexture",Jt.boneTexture,rt))}V.isBatchedMesh&&(Rt.setOptional(F,V,"batchingTexture"),Rt.setValue(F,"batchingTexture",V._matricesTexture,rt),Rt.setOptional(F,V,"batchingIdTexture"),Rt.setValue(F,"batchingIdTexture",V._indirectTexture,rt),Rt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&Rt.setValue(F,"batchingColorTexture",V._colorsTexture,rt));let ci=Y.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&k.update(V,Y,Cn),(as||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Rt.setValue(F,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=fy()),as){if(Rt.setValue(F,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&vp(_n,As),_e&&H.fog===!0&&me.refreshFogUniforms(_n,_e),me.refreshMaterialUniforms(_n,H,we,Ze,R.state.transmissionRenderTarget[A.id]),He.needsLights&&He.numLightProbeGrids>0){let Jt=M,mn=0;for(let _i of R.state.lightProbeGridArray)_i.texture!==null&&(Jt.textures[mn]=_i.texture,Jt.min[mn]=_i.boundingBox.min,Jt.max[mn]=_i.boundingBox.max,Jt.resolution[mn]=_i.resolution,Jt.intensity[mn]=_i.intensity,mn++);for(let _i in Jt)Jt[_i].length=mn;_n.probesSH.value=Jt.textures,_n.probesMin.value=Jt.min,_n.probesMax.value=Jt.max,_n.probesResolution.value=Jt.resolution,_n.probesIntensity.value=Jt.intensity}Ur.upload(F,ed(He),_n,rt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ur.upload(F,ed(He),_n,rt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Rt.setValue(F,"center",V.center),Rt.setValue(F,"modelViewMatrix",V.modelViewMatrix),Rt.setValue(F,"normalMatrix",V.normalMatrix),Rt.setValue(F,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Jt=H.uniformsGroups;for(let mn=0,_i=Jt.length;mn<_i;mn++){let id=Jt[mn];Re.update(id,Cn),Re.bind(id,Cn)}}return Cn}function vp(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function yp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,U,Y){let H=Qe.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Qe.get(A.texture).__webglTexture=U,Qe.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let Y=Qe.get(A);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,Y=0){ie=A,J=U,X=Y;let H=null,V=!1,_e=!1;if(A){let Me=Qe.get(A);if(Me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),ye.copy(A.viewport),De.copy(A.scissor),lt=A.scissorTest,pe.viewport(ye),pe.scissor(De),pe.setScissorTest(lt),$=-1;return}else if(Me.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(Me.__hasExternalTextures)rt.rebindTextures(A,Qe.get(A.texture).__webglTexture,Qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(Me.__boundDepthTexture!==st){if(st!==null&&Qe.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(_e=!0);let qe=Qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?H=qe[U][Y]:H=qe[U],V=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?H=Qe.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[Y]:H=qe,ye.copy(A.viewport),De.copy(A.scissor),lt=A.scissorTest}else ye.copy(Ke).multiplyScalar(we).floor(),De.copy(ft).multiplyScalar(we).floor(),lt=wt;if(Y!==0&&(H=D),pe.bindFramebuffer(F.FRAMEBUFFER,H)&&pe.drawBuffers(A,H),pe.viewport(ye),pe.scissor(De),pe.setScissorTest(lt),V){let Me=Qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,Y)}else if(_e){let Me=U;for(let Le=0;Le<A.textures.length;Le++){let qe=Qe.get(A.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,qe.__webglTexture,Y,Me)}}else if(A!==null&&Y!==0){let Me=Qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,Y)}$=-1};function nd(A){let U=Qe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=zt.textureFormatReadable(A.format),U.__typeReadable=zt.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,Y,H,V,_e,Be,Me=0){if(!(A&&A.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le){let qe=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Le);try{let st=A.textures[Me],St=st.format,Ge=st.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let vt=nd(st);if(vt.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-H&&Y>=0&&Y<=A.height-V&&F.readPixels(U,Y,H,V,de.convert(St),de.convert(Ge),_e)}finally{pe.bindFramebuffer(F.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,U,Y,H,V,_e,Be,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le)if(U>=0&&U<=A.width-H&&Y>=0&&Y<=A.height-V){let qe=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let st=A.textures[Me],St=st.format,Ge=st.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);let vt=nd(st);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,sn),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(U,Y,H,V,de.convert(St),de.convert(Ge),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(F.READ_FRAMEBUFFER,qe);let Xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bf(F,Xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,sn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(sn),F.deleteSync(Xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,Y=0){let H=Math.pow(2,-Y),V=Math.floor(A.image.width*H),_e=Math.floor(A.image.height*H),Be=U!==null?U.x:0,Me=U!==null?U.y:0;rt.setTexture2D(A,0),pe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Be,Me,V,_e),pe.unbindTexture()},this.copyTextureToTexture=function(A,U,Y=null,H=null,V=0,_e=0){let Be,Me,Le,qe,st,St,Ge,vt,sn,Xt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(Y!==null)Be=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,st=Y.min.y,St=Y.isBox3?Y.min.z:0;else{let Rt=Math.pow(2,-V);Be=Math.floor(A.width*Rt),Me=Math.floor(A.height*Rt),A.isDataArrayTexture?Le=Xt.depth:A.isData3DTexture?Le=Math.floor(Xt.depth*Rt):Le=1,qe=0,st=0,St=0}H!==null?(Ge=H.x,vt=H.y,sn=H.z):(Ge=0,vt=0,sn=0);let Gt=de.convert(U.format),An=de.convert(U.type),He;U.isData3DTexture?(rt.setTexture3D(U,0),He=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(rt.setTexture2DArray(U,0),He=F.TEXTURE_2D_ARRAY):(rt.setTexture2D(U,0),He=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Un=pe.getParameter(F.UNPACK_ROW_LENGTH),It=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),Rs=pe.getParameter(F.UNPACK_SKIP_PIXELS),Cn=pe.getParameter(F.UNPACK_SKIP_ROWS),_o=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Xt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,qe),pe.pixelStorei(F.UNPACK_SKIP_ROWS,st),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,St);let as=A.isDataArrayTexture||A.isData3DTexture,As=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let Rt=Qe.get(A),_n=Qe.get(U),ci=Qe.get(Rt.__renderTarget),Jt=Qe.get(_n.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,ci.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let mn=0;mn<Le;mn++)as&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,V,St+mn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.get(U).__webglTexture,_e,sn+mn)),F.blitFramebuffer(qe,st,qe+Be,st+Me,Ge,vt,Ge+Be,vt+Me,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Qe.has(A)){let Rt=Qe.get(A),_n=Qe.get(U);pe.bindFramebuffer(F.READ_FRAMEBUFFER,O),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let ci=0;ci<Le;ci++)as?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,V,St+ci):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,V),As?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_n.__webglTexture,_e,sn+ci):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_n.__webglTexture,_e),V!==0?F.blitFramebuffer(qe,st,qe+Be,st+Me,Ge,vt,Ge+Be,vt+Me,F.COLOR_BUFFER_BIT,F.NEAREST):As?F.copyTexSubImage3D(He,_e,Ge,vt,sn+ci,qe,st,Be,Me):F.copyTexSubImage2D(He,_e,Ge,vt,qe,st,Be,Me);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else As?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(He,_e,Ge,vt,sn,Be,Me,Le,Gt,An,Xt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(He,_e,Ge,vt,sn,Xt.width,Xt.height,Le,Gt,Xt.data):F.texSubImage3D(He,_e,Ge,vt,sn,Be,Me,Le,Gt,An,Xt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,Ge,vt,Be,Me,Gt,An,Xt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,Ge,vt,Xt.width,Xt.height,Gt,Xt.data):F.texSubImage2D(F.TEXTURE_2D,_e,Ge,vt,Be,Me,Gt,An,Xt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Un),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Rs),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,_o),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(He),pe.unbindTexture()},this.initRenderTarget=function(A){Qe.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){J=0,X=0,ie=null,pe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},py=new Bs(-1,1,1,-1,0,1),_u=class extends Ot{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},my=new _u,_s=class{constructor(e){this._mesh=new ae(my,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,py)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ms=class extends Kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=es.clone(e.uniforms),this.material=new rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new _s(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var lo=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cc=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ms(Or),this.copyPass.material.blending=Ji,this.clock=new Wa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}lo!==void 0&&(a instanceof lo?n=!0:a instanceof Cc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ic=class extends Kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Lc=class extends Ms{constructor(){super(Or)}setSize(){}};var u0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Br=class i extends Kn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new Ve(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,a,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){let p=new xn(r,a,{type:wn});p.texture.name="UnrealBloomPass.h"+m,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let x=new xn(r,a,{type:wn});x.texture.name="UnrealBloomPass.v"+m,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),r=Math.round(r/2),a=Math.round(a/2)}let o=u0;this.highPassUniforms=es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Or;this.copyUniforms=es.clone(u.uniforms),this.blendMaterial=new rn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:bt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ve,this.oldClearAlpha=1,this.basic=new Ln,this.fsQuad=new _s(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Br.BlurDirectionX=new re(1,0);Br.BlurDirectionY=new re(0,1);var d0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var kc=class extends Kn{constructor(){super();let e=d0;this.uniforms=es.clone(e.uniforms),this.material=new Pr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new _s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ja&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yi=class i extends Ft{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=Math.max(1,Math.floor(s))*2+1,r=Math.min(r,Math.min(e,t,n)/2-1e-5),super(1,1,1,s,s,s),s===1)return;this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r};let a=this.attributes.position,o=this.attributes.normal,l=new L(e/2-r,t/2-r,n/2-r),c=new L,u=new L,m=new L;for(let p=0;p<a.count;p++){c.fromBufferAttribute(a,p),u.set(Math.sign(c.x)*l.x,Math.sign(c.y)*l.y,Math.sign(c.z)*l.z);let x=new L(c.x*2*l.x,c.y*2*l.y,c.z*2*l.z);m.set(c.x*2,c.y*2,c.z*2),m.set(Math.abs(m.x)>.999?Math.sign(m.x):0,Math.abs(m.y)>.999?Math.sign(m.y):0,Math.abs(m.z)>.999?Math.sign(m.z):0);let h=new L(c.x*2,c.y*2,c.z*2),y=1-1/s,f=new L(Math.abs(h.x)>=y?Math.sign(h.x)*(Math.abs(h.x)-y)/(1-y):0,Math.abs(h.y)>=y?Math.sign(h.y)*(Math.abs(h.y)-y)/(1-y):0,Math.abs(h.z)>=y?Math.sign(h.z)*(Math.abs(h.z)-y)/(1-y):0);f.lengthSq()===0&&f.copy(m),f.normalize();let d=new L(Math.max(-l.x,Math.min(l.x,x.x)),Math.max(-l.y,Math.min(l.y,x.y)),Math.max(-l.z,Math.min(l.z,x.z)));d.x=Math.abs(h.x)>=y?Math.sign(h.x)*l.x:d.x*(1/y)*1,d.y=Math.abs(h.y)>=y?Math.sign(h.y)*l.y:d.y*(1/y)*1,d.z=Math.abs(h.z)>=y?Math.sign(h.z)*l.z:d.z*(1/y)*1,d.x=Math.max(-l.x,Math.min(l.x,d.x)),d.y=Math.max(-l.y,Math.min(l.y,d.y)),d.z=Math.max(-l.z,Math.min(l.z,d.z)),c.copy(d).addScaledVector(f,r),a.setXYZ(p,c.x,c.y,c.z),o.setXYZ(p,f.x,f.y,f.z)}a.needsUpdate=!0,o.needsUpdate=!0,this.computeBoundingSphere()}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Mu=new Map,Xs=null;function gy(){if(Xs)return Xs;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createImageData(128,128),n=1337,s=()=>(n=n*16807%2147483647,n/2147483647);for(let r=0;r<16384;r++){let a=128+(s()-.5)*150;t.data[r*4]=t.data[r*4+1]=t.data[r*4+2]=a,t.data[r*4+3]=255}return e.putImageData(t,0,0),e.globalAlpha=.5,e.filter="blur(1px)",e.drawImage(i,0,0),Xs=new kn(i),Xs.wrapS=Xs.wrapT=Ei,Xs.repeat.set(5,5),Xs}function S(i,e={}){let t=`${i}|${e.rough}|${e.metal}|${e.emissive}|${e.ei}|${e.map?.uuid}|${e.opacity}|${e.flat}|${e.side}`,n=Mu.get(t);return n||(n=new gi({color:i,roughness:(e.metal??0)>.3?e.rough??.65:Math.max(e.rough??.65,.62),metalness:e.metal??0,bumpMap:gy(),bumpScale:.9,emissive:e.emissive??0,emissiveIntensity:e.ei??(e.emissive?1:0),map:e.map??null,transparent:e.transparent??e.opacity!==void 0,opacity:e.opacity??1,flatShading:e.flat??!1,side:e.side??Ci}),Su.clay&&(n.roughness=Math.max(n.roughness,.9),n.metalness*=.15,n.bumpMap=v0(),n.bumpScale=2.4),Mu.set(t,n)),n}function Ss(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}var ki=i=>"#"+i.toString(16).padStart(6,"0"),f0=new Map;function Ys(i,e){let t=f0.get(i);return t||(t=e(),f0.set(i,t)),t}function Qn(i,e,t=1){return Ys(`stripe${i}${e}${t}`,()=>{let[n,s]=Ss(128,128);s.fillStyle=ki(i),s.fillRect(0,0,128,128),s.fillStyle=ki(e);for(let a=-2;a<6;a++)s.beginPath(),s.moveTo(a*32,0),s.lineTo(a*32+16,0),s.lineTo(a*32+16+128,128),s.lineTo(a*32+128,128),s.closePath(),s.fill();let r=new kn(n);return r.wrapS=r.wrapT=Ei,r.repeat.set(t,t),r.colorSpace=Kt,r})}function $s(i,e=22,t=1){return Ys(`noise${i}${e}${t}`,()=>{let[n,s]=Ss(128,128),r=i>>16&255,a=i>>8&255,o=i&255,l=t*9301,c=()=>(l=l*16807%2147483647,l/2147483647);s.fillStyle=ki(i),s.fillRect(0,0,128,128);for(let m=0;m<900;m++){let p=(c()-.5)*e*2;s.fillStyle=`rgb(${Math.max(0,Math.min(255,r+p))},${Math.max(0,Math.min(255,a+p))},${Math.max(0,Math.min(255,o+p))})`,s.beginPath(),s.arc(c()*128,c()*128,1+c()*5,0,7),s.fill()}let u=new kn(n);return u.wrapS=u.wrapT=Ei,u.colorSpace=Kt,u})}function p0(i,e,t){let[n,s]=Ss(8,256),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,ki(i)),r.addColorStop(.55,ki(e)),r.addColorStop(1,ki(t)),s.fillStyle=r,s.fillRect(0,0,8,256);let a=new kn(n);return a.colorSpace=Kt,a}function m0(i,e=14826299,t=16777215){return Ys(`letter${i}${e}`,()=>{let[n,s]=Ss(128,128);s.fillStyle=ki(16765503),s.fillRect(0,0,128,128),s.fillStyle=ki(e),s.fillRect(8,8,112,112),s.fillStyle=ki(t),s.font="bold 92px Georgia, serif",s.textAlign="center",s.textBaseline="middle",s.shadowColor="rgba(0,0,0,0.4)",s.shadowBlur=6,s.fillText(i,64,70);let r=new kn(n);return r.colorSpace=Kt,r})}function g0(){return Ys("sweater",()=>{let[i,e]=Ss(128,128);e.fillStyle="#2f9e44",e.fillRect(0,0,128,128),e.fillStyle="#d6336c";for(let n=0;n<128;n+=32)e.fillRect(0,n+8,128,8);e.fillStyle="#fff";for(let n=4;n<128;n+=32)for(let s=4;s<128;s+=16)e.fillRect(s,n+s/16%2*8,4,4);let t=new kn(i);return t.wrapS=t.wrapT=Ei,t.colorSpace=Kt,t})}function x0(){return Ys("arrow",()=>{let[i,e]=Ss(128,64);e.fillStyle="#ff5ea8",e.fillRect(0,0,128,64),e.fillStyle="#fff";for(let n=0;n<3;n++)e.beginPath(),e.moveTo(14+n*38,48),e.lineTo(34+n*38,14),e.lineTo(54+n*38,48),e.lineTo(44+n*38,48),e.lineTo(34+n*38,30),e.lineTo(24+n*38,48),e.fill();let t=new kn(i);return t.colorSpace=Kt,t})}function Dc(i){return Ys(`crack${i}`,()=>{let[e,t]=Ss(128,128);t.fillStyle=ki(i),t.fillRect(0,0,128,128),t.strokeStyle="rgba(40,20,10,0.8)",t.lineWidth=3;for(let s=0;s<6;s++){t.beginPath();let r=10+s*20,a=0;t.moveTo(r,a);for(let o=0;o<6;o++)r+=(Math.random()-.5)*24,a+=22,t.lineTo(r,a);t.stroke()}let n=new kn(e);return n.colorSpace=Kt,n})}function qt(i="#ffffff"){return Ys(`glow${i}`,()=>{let[e,t]=Ss(64,64),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,i),n.addColorStop(.35,i+"88"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new kn(e);return s.colorSpace=Kt,s})}var qs=null;function v0(){if(qs)return qs;let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);let t=4242,n=()=>(t=t*16807%2147483647,t/2147483647);for(let s=0;s<26;s++){let r=n()*256,a=n()*256,o=4+n()*8,l=n()*6.28;for(let c=0;c<7;c++)e.strokeStyle=c%2?"rgba(60,60,60,.55)":"rgba(200,200,200,.55)",e.lineWidth=1.6,e.beginPath(),e.ellipse(r,a,o+c*2.4,(o+c*2.4)*.8,l,.3,5.4),e.stroke()}for(let s=0;s<500;s++){let r=128+(n()-.5)*90;e.fillStyle=`rgba(${r},${r},${r},.5)`,e.beginPath(),e.arc(n()*256,n()*256,2+n()*8,0,7),e.fill()}return qs=new kn(i),qs.wrapS=qs.wrapT=Ei,qs.repeat.set(2.5,2.5),qs}function y0(i){for(let e of Mu.values()){let t=e.userData;i?(t.clay0??={rough:e.roughness,metal:e.metalness,bump:e.bumpMap,bs:e.bumpScale},e.roughness=Math.max(e.roughness,.9),e.metalness=e.metalness*.15,e.bumpMap=v0(),e.bumpScale=2.4):t.clay0&&(e.roughness=t.clay0.rough,e.metalness=t.clay0.metal,e.bumpMap=t.clay0.bump,e.bumpScale=t.clay0.bs,t.clay0=void 0),e.needsUpdate=!0}}var Su={clay:!1};var Tt=(i,e,t=16,n=12)=>{let s=new ae(new cn(i,t,n),e);return s.castShadow=!0,s},Nc=(i,e,t,n,s=12)=>{let r=new ae(new fn(i,e,t,s),n);return r.castShadow=!0,r},Tu=(i,e,t,n=10)=>{let s=new ae(new ln(i,e,n),t);return s.castShadow=!0,s},En=(i,e,t,n)=>{let s=new ae(new Ft(i,e,t),n);return s.castShadow=!0,s},Tn=(i,e,t,n=Math.PI*2)=>{let s=new ae(new Bt(i,e,8,24,n),t);return s.castShadow=!0,s},ve=(i,e=0,t=0,n=0)=>(i.position.set(e,t,n),i),ai=(i,e,t=e,n=e)=>(i.scale.set(e,t,n),i);var Hr=(i,e,t=.5)=>{let n=new Ut(new kt({map:qt(i),transparent:!0,opacity:t,depthWrite:!1,blending:bt}));return n.scale.set(e,e,1),n};function zr(i,e,t,n,s,r,a=16751258){let o=S(a,{rough:.9,opacity:.55}),l=S(16777215,{emissive:16777215,ei:1.2});for(let c of[-1,1])i.add(ve(En(r*.5,r*.35,r*1.8,e),t-.02,n+r*1.6,s*c).rotateX(c*.2)),i.add(ve(ai(Tt(r*1.1,o,8,6),.35,.7,1),t+.03,n-r*2.2,s*c*1.3)),i.add(ve(Tt(r*.22,l,6,6),t+r*.85,n+r*.35,s*c-r*.15))}function b0(i,e){let{body:t,head:n,armL:s,armR:r,legL:a,legR:o}=e,l=S(16765503,{rough:.3,metal:.8}),c=S(16777215,{rough:1}),u=S(1776415,{rough:.5}),m=S(14035001,{rough:.7}),p=h=>{h(s,1),h(r,-1)},x=h=>{h(a,1),h(o,-1)};switch(i){case"frosty":{let h=S(7029795),y=S(1381653,{rough:.4}),f=S(14692657),d=S(16055295,{rough:.85});zr(n,y,.26,.08,.14,.07,16747162),p((g,b)=>{for(let M=-1;M<=1;M++)g.add(ve(Nc(.012,.018,.2,h,5),.05,-.82,M*.05).rotateZ(.5+M*.1).rotateX(M*.5))});for(let g=0;g<3;g++)n.add(ve(Tn(.055-g*.012,.008,S(13916672)),.4+g*.1,-.02,0).rotateY(Math.PI/2));n.add(ve(En(.07,.07,.05,l),.225,.37,0)),n.add(ve(ai(Tt(.07,S(3120708),6,6),1,.3,1.6),0,.43,.2),ve(Tt(.035,m,6,6),.02,.46,.2),ve(Tt(.035,m,6,6),-.03,.46,.25)),t.add(ve(Tt(.01,f),0,0,0)),t.add(ve(En(.12,.45,.1,f),.05,1.5,.36).rotateX(.2));for(let g of[1.74,1.82])t.add(ve(Tn(.405,.025,c),0,g,0).rotateX(Math.PI/2));for(let g=0;g<4;g++)t.add(ve(En(.02,.1,.02,f),-.28+g*.03,1.27,.3));for(let g=0;g<6;g++)t.add(ve(Tt(.07+g%3*.02,d,8,6),Math.cos(g*1.05)*.55,.2,Math.sin(g*1.05)*.55));for(let g=0;g<3;g++)t.add(ve(Tt(.025,c,6,6),.46-g*.02-0,1.24-g*.28+.03,.16));x((g,b)=>g.add(ve(ai(Tt(.22,d,10,8),1.3,.5,1),.05,-.28,0))),n.add(ve(Hr("#bfe9ff",1.6,.25),-.1,.1,0));for(let g=0;g<3;g++)t.add(ve(Hr("#ffffff",.25,.8),Math.cos(g*2.1)*.5,.9+g*.3,Math.sin(g*2.1)*.5));break}case"elf":{let h=S(3120708,{rough:.8}),y=S(14250778,{rough:.9}),f=S(7029795);zr(n,y,.28,.05,.14,.08),n.add(ve(Tn(.2,.04,c),-.05,.62,0).rotateZ(.4+Math.PI/2).rotateX(0)),n.add(ve(Tt(.06,l,8,6),.2,.42,0)),n.add(ve(Tt(.05,l,8,6),-.5,.98,0)),x(d=>d.add(ve(Tu(.08,.25,f,8),.2,-.52,0).rotateZ(-Math.PI/2+.6))),t.add(ve(En(.14,.12,.06,l),.5,.62,0));for(let d=0;d<8;d++)t.add(ve(Tu(.06,.12,c,4),Math.cos(d*.785)*.28,1.3,Math.sin(d*.785)*.28).rotateZ(Math.PI));for(let d=0;d<12;d++)t.add(ve(Tt(.07,h,6,6),Math.cos(d*.5236)*.5,.47,Math.sin(d*.5236)*.5));for(let d=0;d<3;d++)t.add(ve(Tt(.03,m,6,6),.4-d*.04,1.1-d*.2,0));p(d=>d.add(ve(Tn(.12,.03,c),0,-.5,0).rotateX(Math.PI/2)));for(let d of[-1,1])for(let g=0;g<3;g++)n.add(ve(Tt(.012,S(11753007),4,4),.34,-.05+g%2*.03,d*(.14+g*.03)));for(let d of[-1,1])n.add(ve(Tt(.035,l,6,6),0,-.02,d*.6));for(let d of[-1,1])n.add(ve(ai(Tt(.12,y,8,6),1,.7,.9),-.05,.22,d*.28));n.add(ve(Hr("#ffe9a0",.9,.35),-.4,.9,0));break}case"reindeer":{let h=S(10185276,{rough:.8}),y=S(15257510,{rough:.8}),f=S(7031339,{rough:.7}),d=S(15243914);zr(n,S(5913117),.28,.12,.17,.08);for(let g of[-1,1])n.add(ve(ai(Tt(.07,d,6,6),.4,1.2,.6),-.11,.28,g*.3)),n.add(ve(Tu(.03,.15,f,5),.1,.8,g*.27).rotateZ(-.4)),n.add(ve(Tt(.04,y,6,6),.25,.86,g*.2)),n.add(ve(Tt(.015,u,4,4),.72,-.1,g*.05));t.add(ve(ai(Tt(.28,y,10,8),.8,1,1),.4,1.25,0)),x(g=>{g.add(ve(Nc(.12,.14,.12,u),0,-.68,0)),g.add(ve(Tn(.13,.03,c),0,-.55,0).rotateX(Math.PI/2))}),t.add(ve(Tn(.55,.035,m),0,1,0).rotateX(Math.PI/2-.2));for(let g=0;g<3;g++)t.add(ve(Tt(.06,l,8,6),.55,.75+g*.12,(g-1)*.2));t.add(ve(En(.5,.05,.8,S(12721459)),-.2,1.5,0));for(let g=0;g<4;g++)t.add(ve(ai(Tt(.08,y,6,6),1,1,.3),-.3-g%2*.1,.9+g*.12,.45*(g%2?1:-1)));t.add(ve(Tt(.12,c,8,6),-.62,.8,0)),n.add(ve(Hr("#ff3030",.9,.7),.62,-.05,0));break}case"mallsanta":{let h=S(15329764,{rough:1}),y=S(12854830,{rough:.95});zr(n,S(14540253),.28,.06,.14,.08);for(let f of[-1,1])n.add(ve(Tn(.07,.01,l),.36,.06,f*.14));n.add(ve(Nc(.01,.01,.1,l,4),.38,.07,0).rotateX(Math.PI/2)),n.add(ve(Nc(.008,.008,.5,u,4),0,0,.36).rotateZ(0)),t.add(ve(En(.14,.05,.14,c),.58,1.32,.18));for(let f=0;f<3;f++)t.add(ve(Tt(.04,S([16765503,3120708,5090295][f]),6,6),.55,1.2-f*.2,.1*(f-1)));n.add(ve(En(.1,.06,.02,c),-.4,.62,.12));for(let f=0;f<8;f++)t.add(ve(En(.04,.03,.03,l),Math.cos(f*.785)*.59,.85,Math.sin(f*.785)*.59));p(f=>f.add(ve(Tn(.14,.04,h),0,-.5,0).rotateX(Math.PI/2))),x(f=>f.add(ve(En(.04,.08,.08,l),.14,-.35,0))),t.add(ve(En(.08,.14,.02,c),.4,1,.45).rotateY(.6)),n.add(ve(ai(Tt(.14,h,8,6),1.2,.5,1.6),.36,.02,0));for(let f of[-1,1])n.add(ve(ai(Tt(.06,h,6,6),1,.4,1.4),.3,.18,f*.14));t.add(ve(Tt(.06,y,6,6),.1,1.6,0));break}case"realsanta":{let h=S(11887901),y=S(16777215,{rough:1});zr(n,y,.3,.06,.14,.075),t.add(ve(Tn(.2,.02,l),.5,.95,0).rotateY(Math.PI/2));for(let f=0;f<3;f++)t.add(ve(Tt(.05,l,8,6),.6,1.2-f*.2,0));t.add(ve(Tn(.66,.025,l),0,.64,0).rotateX(Math.PI/2)),p(f=>f.add(ve(Tn(.17,.05,y),0,-.6,0).rotateX(Math.PI/2))),x(f=>{f.add(ve(Tn(.18,.05,y),0,-.4,0).rotateX(Math.PI/2)),f.add(ve(En(.05,.1,.1,l),.17,-.42,0))}),n.add(ve(ai(Tt(.14,y,8,6),1.2,.5,1.7),.34,0,0));for(let f of[-1,1])n.add(ve(Tn(.06,.008,l),.36,.06,f*.14));n.add(ve(Tt(.04,l,8,6),-.15,.58,.2)),n.add(ve(Hr("#ffffff",.5,.3),-.45,.88,0)),t.add(ve(Tn(.2,.025,S(12755040)),-.55,1.7,0).rotateX(Math.PI/2));for(let f=0;f<3;f++)t.add(ve(f===1?Tt(.1,S(5090295),8,6):En(.14,.14,.14,S([16722731,0,3120708][f])),-.55+(f-1)*.12,1.85,(f-1)*.1));t.add(ve(Hr("#ffd23f",2.6,.18),0,.15,0));break}case"fatman":{let h=S(15263976,{rough:.95}),y=S(3825566,{rough:.9}),f=S(3811869);zr(n,f,.32,.06,.15,.08),t.add(ve(Tn(.4,.07,h),0,1.7,0).rotateX(Math.PI/2)),p(d=>d.add(ve(Tn(.17,.04,h),0,-.55,0).rotateX(Math.PI/2))),t.add(ve(Tn(.8,.05,S(13619151)),0,.42,0).rotateX(Math.PI/2)),t.add(ve(En(.18,.14,.04,l),0,.82,.72));for(let d of[-1,1])t.add(ve(En(.07,.9,.04,S(2829104)),.3,1.1,d*.5).rotateX(-d*.4));n.add(ve(ai(Tt(.3,S(15910560),10,8),.8,.5,1),.12,-.3,0)),n.add(ve(ai(Tt(.2,f,8,6),.7,.5,1),.28,-.22,0).rotateZ(0));for(let d of[-1,1])n.add(ve(Tt(.07,f,6,6),-.1,.1,d*.37));for(let d of[-1,1])n.add(ve(Tn(.07,.01,u),.4,.07,d*.15));x(d=>{d.add(ve(En(.5,.06,.28,c),.08,-.55,0)),d.add(ve(En(.04,.06,.16,c),.22,-.4,0))}),x(d=>d.add(ve(En(.18,.18,.04,S(3099776)),.22,-.28,0))),t.add(ve(Tt(.06,l,8,6),0,1.55,.7));break}}}var W=(i,e,t=28,n=20)=>{let s=new ae(new cn(i,t,n),e);return s.castShadow=!0,s},ze=(i,e,t,n,s=16)=>{let r=new ae(new fn(i,e,t,s),n);return r.castShadow=!0,r},mt=(i,e,t,n=14)=>{let s=new ae(new ln(i,e,n),t);return s.castShadow=!0,s},ke=(i,e,t,n)=>{let s=new ae(new Ft(i,e,t),n);return s.castShadow=!0,s},xy=(i,e,t)=>{let n=new ae(new $i(i,e,6,12),t);return n.castShadow=!0,n},tt=(i,e,t,n=Math.PI*2)=>{let s=new ae(new Bt(i,e,8,24,n),t);return s.castShadow=!0,s},w=(i,e=0,t=0,n=0)=>(i.position.set(e,t,n),i),Pe=(i,e,t=e,n=e)=>(i.scale.set(e,t,n),i),co=(i,e,t=.5)=>{let n=new Ut(new kt({map:qt(i),transparent:!0,opacity:t,depthWrite:!1,blending:bt}));return n.scale.set(e,e,1),n};function Ue(i,e,t,n,s,r,a){let o=new ce;return o.position.set(n,s,r),o.add(w(xy(e,Math.max(.01,i-e*2),t),0,-i/2,0)),a&&o.add(w(W(e*1.25,a,12,8),0,-i+e*.4,0)),o}function Wn(i,e,t,n,s,r=1118481){let a=S(16777215,{rough:.3}),o=S(r,{rough:.2}),l=S(16777215,{emissive:16777215,ei:1.2});for(let c of[-1,1])i.add(w(Pe(W(s,a,14,10),.8,1,1),e,t,n*c)),i.add(w(W(s*.55,o,10,8),e+s*.45,t,n*c)),i.add(w(W(s*.2,l,6,6),e+s*.85,t+s*.3,n*c-s*.15))}function oi(i,e,t,n,s,r=.2,a=.18){for(let o of[-1,1])i.add(w(ke(.04,.035,a,s),e,t,n*o).rotateX(o*r))}function Ts(i,e,t,n,s,r=16747146){let a=S(r,{rough:.9,opacity:.55});for(let o of[-1,1])i.add(w(Pe(W(s,a,8,6),.35,.7,1),e,t,n*o))}function _0(i,e,t,n,s){i.add(w(tt(n,n*.12,s,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2),e,t,0))}function ho(i,e,t,n,s,r,a=.07,o=0){for(let l=0;l<s;l++)i.add(w(ke(.012,.045,.012,r),e,t+l*a,n).rotateZ(o+(l%2?.5:-.5)))}function Eu(i,e,t,n,s,r,a=1){for(let o=0;o<n;o++){let l=o*2.399+a,c=1-(o+.5)/n*2,u=Math.sqrt(1-c*c),m=new L(Math.cos(l)*u,c,Math.sin(l)*u),p=W(r*(.7+o%3*.2),S(s[o%s.length],{rough:.6}),10,8);p.scale.set(1,1,.45),p.position.set(e[0]+m.x*t[0],e[1]+m.y*t[1],e[2]+m.z*t[2]),p.lookAt(new L(e[0]+m.x*t[0]*2,e[1]+m.y*t[1]*2,e[2]+m.z*t[2]*2)),i.add(p)}}var ns=()=>S(9067052,{rough:.6}),vy={cogsby:{c:10135477,c2:13161180,a:14035001,a2:16765503,bh:.9,br:.5,hr:.32,H:1.9,metal:!0,boot:!0,round:!1},twirl:{c:16176832,c2:16771288,a:16748472,a2:16777215,bh:.75,br:.3,hr:.28,H:1.6,ear:"none",round:!0},cymbo:{c:12089660,c2:15255704,a:14035001,a2:16765503,bh:.8,br:.36,hr:.34,H:1.6,ear:"round",round:!0},patch:{c:13144152,c2:15255704,a:6986464,a2:15231626,bh:.9,br:.55,hr:.4,H:1.7,ear:"round",round:!0},tubby:{c:9067068,c2:15257776,a:3832534,a2:16765503,bh:.7,br:.4,hr:.34,H:1.5,ear:"round",round:!0},ripple:{c:8016438,c2:15257776,a:14035001,a2:16765503,bh:.8,br:.4,hr:.34,H:1.6,ear:"round",round:!0},jugsy:{c:9071178,c2:14731416,a:5913122,a2:16765503,bh:.95,br:.58,hr:.4,H:1.8,ear:"none",round:!1},croak:{c:4892746,c2:11067530,a:16765503,a2:14035001,bh:.7,br:.42,hr:.38,H:1.5,ear:"none",round:!1},riffraff:{c:6974068,c2:13154488,a:14035001,a2:16732072,bh:.8,br:.4,hr:.32,H:1.6,ear:"round",round:!0,limb:"dark",boot:!0},chainsy:{c:13625077,c2:15267071,a:11184810,a2:16765503,bh:1,br:.45,hr:.34,H:1.9,ear:"none",round:!0},scrimp:{c:15251604,c2:16175280,a:5917322,a2:16765503,bh:.9,br:.42,hr:.34,H:1.7,ear:"none",round:!0},quill:{c:3828438,c2:9090815,a:16765503,a2:14035001,bh:.85,br:.4,hr:.34,H:1.7,ear:"none",round:!0},bowler:{c:6965818,c2:14731432,a:2763312,a2:16765503,bh:1,br:.5,hr:.4,H:1.9,ear:"round",round:!0},goggles:{c:16175280,c2:16769224,a:16752328,a2:16777215,bh:.72,br:.4,hr:.38,H:1.5,ear:"none",round:!0},puff:{c:15263984,c2:16777215,a:14043194,a2:2775744,bh:.75,br:.5,hr:.38,H:1.5,ear:"none",round:!0},glim:{c:15910560,c2:16769216,a:15251530,a2:16765503,bh:1,br:.34,hr:.28,H:1.9,ear:"none",round:!0}};function M0(i,e,t){let n=S(15910560,{rough:.6}),s=S(16250866,{rough:.9}),r=S(1776415,{rough:.5}),a=S(14035001,{rough:.7}),o=S(16765503,{rough:.3,metal:.8}),l,c,u,m,p=1.8,x=void 0;switch(i){case"lumi":{let h=S(14262374,{rough:.85}),y=S(16180936,{rough:.9}),f=S(2074528,{rough:.8}),d=S(16773808,{emissive:16765024,ei:1.6,opacity:.85});e.add(w(Pe(W(.5,h),1,1.1,.85),0,.9,0)),e.add(w(Pe(W(.36,y),.7,1,.9),.18,.85,0)),Eu(e,[0,.95,0],[.5,.55,.42],14,[16774364],.06),t.position.set(.08,1.75,0),t.add(W(.36,h)),t.add(w(Pe(W(.22,y),1.2,.9,.9),.3,-.1,0)),t.add(w(W(.07,r,10,8),.52,-.04,0)),Wn(t,.26,.12,.16,.09,4860442),oi(t,.27,.27,.16,r,.3,.12),Ts(t,.3,-.04,.2,.07);for(let b of[-1,1])t.add(w(Pe(W(.14,h,10,8),.4,1.4,.8),-.1,.3,b*.3).rotateX(b*.35)),t.add(w(Pe(W(.09,S(15243914),8,6),.3,1.2,.6),-.07,.3,b*.3).rotateX(b*.35)),t.add(w(ze(.025,.035,.28,S(8018490),6),-.05,.5,b*.16).rotateX(b*.3)),t.add(w(mt(.02,.12,S(8018490),5),0,.66,b*.2).rotateZ(-.6));let g=new ce;g.add(w(ze(.004,.004,.2,o,4),0,.1,0),w(ke(.1,.13,.1,d),0,-.04,0),w(mt(.08,.06,o,4),0,.06,0),w(ke(.11,.02,.11,o),0,-.12,0),w(co("#ffd060",1.1,.7),0,-.04,0)),g.position.set(.18,.62,.22),t.add(g),e.add(w(tt(.33,.06,f),.1,1.38,0).rotateX(Math.PI/2-.2)),e.add(w(ke(.1,.4,.07,f),.15,1.18,.32).rotateX(.15)),e.add(w(W(.1,s,10,8),-.52,.8,0)),l=Ue(.6,.08,h,0,1.15,.42,y),c=Ue(.6,.08,h,0,1.15,-.42,y),u=Ue(.6,.1,h,0,.6,.18,r),m=Ue(.6,.1,h,0,.6,-.18,r),p=2.2;break}case"fiddle":{let h=S(16055295,{rough:.85}),y=S(1381653,{rough:.4}),f=S(5974662,{rough:.7}),d=S(9062943,{rough:.35}),g=S(5910290,{rough:.4});e.add(w(Pe(W(.6,h),1,.92,1),0,.7,0)),e.add(w(W(.44,h),0,1.4,0));for(let M=0;M<3;M++)e.add(w(W(.055,y,8,8),.45-M*.02,1.15-M*.26,.1));t.position.set(0,1.98,0),t.add(W(.36,h)),Wn(t,.26,.08,.13,.065),t.add(w(mt(.055,.38,S(16742938,{rough:.5}),10),.48,-.02,0).rotateZ(-Math.PI/2));for(let M=0;M<5;M++)t.add(w(W(.025,y,6,6),.31,-.16-Math.abs(M-2)*.012,(M-2)*.07));oi(t,.28,.2,.13,y,.35,.12),t.add(w(ze(.34,.34,.04,f),0,.3,0)),t.add(w(ze(.22,.24,.4,f),0,.52,0)),t.add(w(ze(.245,.245,.08,o),0,.38,0)),t.add(w(W(.04,o,6,6),.24,.38,0)),e.add(w(ke(.13,.28,.06,a),.4,1.7,.1)),e.add(w(ke(.08,.14,.04,a).rotateZ(.7),.4,1.62,-.05)),e.add(w(W(.05,a,6,6),.4,1.72,0));let b=new ce;b.add(w(Pe(W(.2,d),1.5,.35,1),0,0,0),w(Pe(W(.17,g),1.2,.2,.9),0,.06,0),w(ke(.34,.03,.02,r),0,.1,0),w(ze(.02,.02,.4,g,6),.35,.02,0).rotateZ(Math.PI/2),w(W(.04,g,6,6),.56,.02,0));for(let M of[-.12,-.04,.04])b.add(w(ze(.004,.004,.4,S(13421772,{metal:1,rough:.3}),4),M,.12,0).rotateZ(Math.PI/2));b.position.set(.15,1.5,.4),b.rotation.z=.5,e.add(b),l=new ce,l.position.set(0,1.5,.42),l.add(w(ze(.035,.035,.7,g,6),0,-.3,0));for(let M of[-.62,-.68])l.add(w(ze(.015,.015,.22,g,5),.08,M,0).rotateZ(.8));c=new ce,c.position.set(0,1.5,-.42),c.add(w(ze(.035,.035,.7,g,6),0,-.3,0)),c.add(w(ze(.01,.01,.8,r,4),.25,-.5,0).rotateZ(.9)),c.add(w(ke(.01,.01,0,s),0,0,0)),u=Ue(.3,.17,h,0,.3,.26),m=Ue(.3,.17,h,0,.3,-.26),p=2.6;break}case"molar":{let h=S(15661311,{rough:.7}),y=S(5090295,{rough:.6}),f=S(13161180,{rough:.2,metal:.9}),d=S(13201962,{rough:.9});e.add(w(mt(.5,1,h,22),0,.9,0)),e.add(w(ke(.2,.16,.04,s),.42,1.15,.2).rotateY(.4)),e.add(w(ke(.08,.1,.02,y),.45,1.15,.21).rotateY(.4));for(let g=0;g<3;g++)e.add(w(W(.035,f,6,6),.46-g*.04,1-g*.2,0));e.add(w(tt(.3,.05,y),0,1.38,0).rotateX(Math.PI/2)),t.position.set(0,1.62,0),t.add(W(.36,n)),Wn(t,.28,.05,.14,.075,3811866),oi(t,.3,.2,.14,d,.15,.14),Ts(t,.32,-.08,.2,.08),_0(t,.34,-.15,.1,S(12603469)),t.add(w(Pe(W(.05,S(15243914),6,6),1,1,1),.38,-.02,0));for(let g of[-1,1])t.add(w(Pe(mt(.12,.55,n,8),1,1,.5),0,.1,g*.42).rotateX(g*-1.15)),t.add(w(tt(.075,.012,f),.34,.05,g*.14));t.add(w(ze(.008,.008,.1,f,4),.36,.06,0).rotateX(Math.PI/2)),t.add(w(Pe(W(.4,d,18,12),1,.65,1.02),-.07,.15,0)),t.add(w(tt(.34,.025,r),0,.28,0).rotateX(Math.PI/2)),t.add(w(ze(.12,.12,.015,f,18),.18,.35,0).rotateZ(Math.PI/2-.4)),t.add(w(mt(.3,.55,a,16),-.1,.5,0).rotateZ(.5)),l=Ue(.6,.09,h,0,1.2,.48,y),c=Ue(.6,.09,h,0,1.2,-.48,y),c.add(w(ze(.012,.012,.35,f,5),0,-.78,0),w(tt(.05,.01,f),0,-.98,0)),u=Ue(.5,.1,S(2767498),0,.5,.16,s),m=Ue(.5,.1,S(2767498),0,.5,-.16,s),p=2.1;break}case"nugget":{let h=S(11883546,{rough:1}),y=S(3103400,{rough:.8}),f=S(14035001,{rough:.9}),d=S(8018483,{rough:.95}),g=S(10135218,{rough:.3,metal:.9}),b=S(9067051,{rough:.7});e.add(w(Pe(W(.62,f),1,1.1,.95),0,1,0)),e.add(w(Pe(W(.64,y),1,.8,.96),0,.82,0));for(let T of[-1,1])e.add(w(ke(.1,.8,.05,y),.2,1.3,T*.38).rotateX(-T*.25));e.add(w(ke(.18,.18,.04,S(13146682)),.58,.9,.12)),e.add(w(ke(.18,.2,.04,S(9054762)),.55,.7,-.2)),ho(e,.6,.98,.12,2,r,.06),t.position.set(0,1.95,0),t.add(W(.38,n)),Wn(t,.3,.1,.14,.07,1718890),oi(t,.32,.22,.14,h,.25,.2),Ts(t,.34,0,.2,.09,15231578),t.add(w(W(.1,S(15310992),8,6),.4,.02,0));for(let T=0;T<14;T++)t.add(w(W(.13+T%3*.03,h,8,6),.2+T%2*.04,-.15-Math.abs(T-6.5)*.045-Math.floor(T/7)*.08,(T%7-3)*.1));t.add(w(Pe(W(.15,h,8,6),1.2,.5,2),.36,-.07,0)),t.add(w(ze(.5,.5,.04,d),0,.3,0)),t.add(w(ze(.3,.33,.28,d),0,.46,0)),t.add(w(tt(.32,.03,S(2759178)),0,.36,0).rotateX(Math.PI/2));let M=new ce;M.add(w(ze(.025,.03,1.2,b,6),0,0,0),w(Pe(tt(.28,.035,g,Math.PI),1,1.2,1),0,.58,0),w(mt(.04,.12,g,6),.28,.5,0).rotateZ(-Math.PI/2-.3),w(mt(.04,.12,g,6),-.28,.5,0).rotateZ(Math.PI/2+.3)),M.position.set(-.4,1.3,-.55),M.rotation.z=-.3,e.add(M),e.add(w(W(.14,S(9071162,{rough:.9}),10,8),-.4,.5,.5)),e.add(w(W(.05,o,6,6),-.4,.62,.55)),l=Ue(.7,.14,f,0,1.5,.66,S(13607008)),c=Ue(.7,.14,f,0,1.5,-.66,S(13607008)),u=Ue(.55,.16,y,0,.55,.26,S(3810320)),m=Ue(.55,.16,y,0,.55,-.26,S(3810320)),p=2.5;break}case"daisy":{let h=S(13212262,{rough:.85}),y=S(16180936,{rough:.9}),f=S(16748467,{rough:.7});e.add(w(Pe(W(.5,h),1,1.15,.85),0,.95,0)),e.add(w(Pe(W(.36,y),.7,1.1,.9),.18,.9,0)),t.position.set(.1,1.85,0),t.add(W(.35,h)),t.add(w(Pe(W(.22,y),1.2,.9,.9),.3,-.11,0)),t.add(w(W(.065,r,10,8),.52,-.05,0)),Wn(t,.26,.12,.16,.1,3809298);for(let d of[-1,1]){for(let g=0;g<3;g++)t.add(w(ke(.01,.07,.01,r),.33,.2+g*.01,d*(.17+g*.04)).rotateX(d*(.4+g*.3)));t.add(w(Pe(W(.16,h,10,8),.4,1.5,.8),-.08,.32,d*.3).rotateX(d*.35)),t.add(w(Pe(W(.1,f,8,6),.3,1.3,.6),-.05,.32,d*.3).rotateX(d*.35))}for(let d=0;d<6;d++)t.add(w(Pe(W(.05,S(d%2?16777215:16773280,{rough:.6}),8,6),1,1.6,.6),-.05+Math.cos(d*1.047)*.07,.5+Math.sin(d*1.047)*.07,.24).rotateZ(d*1.047));t.add(w(W(.04,o,6,6),-.05,.5,.25)),e.add(w(tt(.3,.05,f),.12,1.45,0).rotateX(Math.PI/2-.2)),e.add(w(W(.1,s,10,8),-.52,.8,0));for(let d=0;d<10;d++)e.add(w(W(.04,y,6,6),-.1+d%5*.12,1.25-Math.floor(d/5)*.2,.42-d%2*.05));l=Ue(.6,.075,h,0,1.2,.42,y),c=Ue(.6,.075,h,0,1.2,-.42,y),u=Ue(.65,.09,h,0,.65,.17,r),m=Ue(.65,.09,h,0,.65,-.17,r),p=2.3;break}case"pounce":{let h=S(15249482,{rough:.8}),y=S(11883546,{rough:1}),f=S(16775920,{rough:.6});e.add(w(Pe(W(.6,h),1.1,1,.9),0,.95,0)),e.add(w(Pe(W(.4,S(16178336)),.7,1,.9),.25,.9,0)),t.position.set(.2,1.85,0),t.add(W(.38,h));for(let d=0;d<16;d++){let g=d*.3927;t.add(w(W(.17,y,8,6),-.1+Math.cos(g)*.1,Math.sin(g)*.42,Math.cos(g)*.42))}t.add(w(Pe(W(.22,S(16178336)),1.2,.9,1),.3,-.12,0)),t.add(w(W(.07,S(3807770),10,8),.52,-.05,0)),Wn(t,.28,.12,.17,.085,8014352),oi(t,.3,.26,.17,y,.2,.16);for(let d of[-1,1]){t.add(w(Pe(W(.1,h,8,6),.5,1,1),-.05,.4,d*.25));for(let g=0;g<3;g++)t.add(w(ze(.004,.004,.25,s,3),.45,-.1-g*.03,d*(.15+g*.02)).rotateX(d*1.4))}t.add(w(ze(.2,.24,.18,o,8),0,.42,0));for(let d=0;d<5;d++)t.add(w(mt(.04,.12,o,4),Math.cos(d*1.2566)*.2,.55,Math.sin(d*1.2566)*.2));t.add(w(W(.04,S(16726876,{emissive:16719936,ei:1}),8,6),.22,.43,0));for(let d of[-1,1])for(let g=0;g<7;g++){let b=w(Pe(W(.4,f,12,8),.07,1.4-g*.12,.35),-.5-g*.03,1.4-g*.14,d*(.55+g*.12));b.rotation.x=d*(.35+g*.08),e.add(b)}e.add(w(ze(.04,.05,.9,h,6),-.9,.7,0).rotateZ(Math.PI/2+.5)),e.add(w(W(.15,y,8,6),-1.28,.5,0)),l=Ue(.7,.14,h,0,1.3,.62,S(16178336)),c=Ue(.7,.14,h,0,1.3,-.62,S(16178336)),u=Ue(.6,.16,h,0,.6,.26,S(16178336)),m=Ue(.6,.16,h,0,.6,-.26,S(16178336)),p=2.5;break}case"jester":{let h=[S(14035001,{rough:.5}),S(16765503,{rough:.5}),S(3120708,{rough:.5}),S(5090295,{rough:.5})],y=S(16446440,{rough:.6});e.add(w(ke(1,.7,.9,h[0]),0,.4,0));for(let f=0;f<4;f++)e.add(w(ke(.25,.7,.92,h[f]),-.375+f*.25,.4,0));e.add(w(ke(1.06,.1,.96,S(6961690,{rough:.5})),0,.78,0)),e.add(w(ke(1.06,.1,.96,S(6961690,{rough:.5})),0,.04,0)),e.add(w(ze(.05,.05,.3,o,8),.6,.45,0).rotateZ(Math.PI/2)),e.add(w(W(.08,a,8,6),.78,.45,0));for(let f=0;f<9;f++)e.add(w(tt(.2-Math.abs(f-4)*.004,.025,S(12634328,{metal:1,rough:.25})),0,.9+f*.09,0).rotateX(Math.PI/2+.25));e.add(w(Pe(W(.4,S(3120708,{rough:.6})),1,.8,.9),0,1.9,0));for(let f=0;f<8;f++)e.add(w(W(.06,h[f%4],8,6),Math.cos(f*.785)*.4,1.62,Math.sin(f*.785)*.36));e.add(w(tt(.34,.07,s),0,1.7,0).rotateX(Math.PI/2)),t.position.set(0,2.45,0),t.add(W(.38,y)),Wn(t,.3,.06,.15,.075,1710698),oi(t,.31,.2,.15,r,-.35,.16),t.add(w(W(.1,S(16722731,{rough:.25}),12,10),.4,-.04,0)),_0(t,.36,-.22,.12,a),t.add(w(W(.04,S(5090295),6,6),.34,-.1,.15)),Ts(t,.34,-.1,.22,.1,16738922);for(let f=0;f<3;f++){let d=(f-1)*.9,g=w(mt(.17,.75,h[f===1?1:0],12),0,.5,(f-1)*.28);g.rotation.x=-(f-1)*.7,t.add(g),t.add(w(W(.07,o,8,6),0,.5+.4*Math.cos(d),(f-1)*.28+.4*Math.sin(-d)*.6))}t.add(w(ze(.36,.36,.1,h[2],14),0,.3,0)),l=Ue(.6,.1,h[0],0,1.95,.48,s),c=Ue(.6,.1,h[0],0,1.95,-.48,s),u=Ue(.001,.01,s,0,.1,.2),m=Ue(.001,.01,s,0,.1,-.2),p=3;break}case"dotty":{let h=S(10203336,{rough:.85}),y=S(13162214,{rough:.9});e.add(w(Pe(W(.8,h),1.1,1,.95),0,.95,0)),Eu(e,[0,.95,0],[.88,.8,.76],34,[16738970,16763210,5949600,8035327,12618495],.13),t.position.set(.25,1.9,0),t.add(W(.45,h)),Eu(t,[0,0,0],[.46,.46,.44],10,[16738970,16763210,8035327],.08,3);for(let d of[-1,1])t.add(w(Pe(W(.5,y,16,12),.18,1.1,.95),-.1,0,d*.48).rotateX(d*.2)),t.add(w(Pe(W(.38,S(16103624,{rough:.8}),14,10),.14,.9,.78),-.07,0,d*.5).rotateX(d*.2)),t.add(w(mt(.06,.4,S(16774880,{rough:.4}),8),.32,-.3,d*.22).rotateZ(-2.1));[[.42,-.1,.16],[.5,-.3,.14],[.52,-.5,.12],[.46,-.68,.1],[.38,-.8,.09]].forEach(([d,g,b],M)=>t.add(w(W(b,h,12,10),d,g,0))),t.add(w(W(.08,S(16103624),8,6),.34,-.84,0)),Wn(t,.36,.12,.2,.08,2763322),oi(t,.38,.24,.2,h,-.2,.14);for(let d=0;d<5;d++)t.add(w(ke(.01,.06,.01,r),.4,.16+d*.004,.2+d*.015).rotateX(.6+d*.2));t.add(w(W(.06,S(16738970),8,6),.08,.46,0)),e.add(w(tt(.5,.06,S(14035001)),.2,1.62,0).rotateX(Math.PI/2-.15)),e.add(w(ze(.025,.04,.5,h,6),-.85,.7,0).rotateZ(Math.PI/2+.7)),e.add(w(W(.06,r,6,6),-1.05,.52,0)),l=Ue(.6,.2,h,0,1.2,.68,y),c=Ue(.6,.2,h,0,1.2,-.68,y),u=Ue(.6,.22,h,0,.6,.38,y),m=Ue(.6,.22,h,0,.6,-.38,y),p=2.8;break}case"blizzo":{let h=S(15266040,{rough:1}),y=S(6987992,{rough:.8}),f=S(15261896,{rough:.5}),d=S(3820122,{rough:.4});e.add(w(Pe(W(.8,h),1.1,1.05,1),0,1,0)),e.add(w(Pe(W(.5,y),.5,1.1,.9),.62,1,0)),t.position.set(.2,2.15,0),t.add(W(.48,h)),t.add(w(Pe(W(.34,y),.8,1,1.15),.28,-.04,0)),Wn(t,.4,.14,.17,.085,16724016),oi(t,.42,.28,.17,h,-.5,.2),t.add(w(W(.08,d,8,6),.55,-.02,0));for(let g=0;g<6;g++)t.add(w(mt(.04,.12,s,4),.5,-.2,(g-2.5)*.065).rotateZ(Math.PI));for(let g of[-1,1])t.add(w(mt(.08,.5,f,8),-.05,.5,g*.28).rotateX(g*-.4).rotateZ(.2)),t.add(w(mt(.04,.12,s,4),.55,-.22,g*.1).rotateZ(Math.PI));l=Ue(.9,.2,h,0,1.6,.9,y),c=Ue(.9,.2,h,0,1.6,-.9,y);for(let g of[l,c])for(let b of[-1,0,1])g.add(w(mt(.035,.14,d,5),.12,-.95,b*.08).rotateZ(-Math.PI/2-.2));u=Ue(.6,.22,h,0,.6,.4,y),m=Ue(.6,.22,h,0,.6,-.4,y),p=2.9;break}case"choo":{let h=S(14035001,{rough:.4}),y=S(2368554,{rough:.5}),f=S(16765503,{rough:.4});e.add(w(ze(.45,.45,1.2,h,20),0,1,0).rotateZ(Math.PI/2)),e.add(w(ke(.9,.6,.9,h),-.7,1.15,0)),e.add(w(ke(1,.08,1,y),-.7,1.5,0)),e.add(w(ke(2,.12,.95,y),-.1,.6,0));for(let d of[.15,.55])e.add(w(tt(.46,.03,f),d,1,0).rotateY(Math.PI/2));e.add(w(ze(.12,.17,.5,y,12),.35,1.65,0)),e.add(w(ze(.2,.12,.1,y,12),.35,1.93,0)),e.add(w(W(.18,s,10,8),.3,2.15,0)),e.add(w(co("#ffffff",.8,.5),.3,2.2,0)),e.add(w(ze(.1,.1,.16,f,10),.1,1.6,0)),e.add(w(W(.14,f,10,8),.75,1,0)),e.add(w(co("#ffe9a0",.9,.7),.85,1,0)),e.add(w(mt(.5,.5,y,4),.78,.55,0).rotateZ(-Math.PI/2));for(let d=0;d<5;d++)e.add(w(ke(.04,.04,.9,f),.9+d*0,.4+d*.07,0));t.position.set(.5,1,0);for(let d of[-1,1])t.add(w(W(.1,s,12,10),.4,.08,d*.2)),t.add(w(W(.05,r,8,6),.47,.08,d*.2));t.add(w(tt(.14,.025,r,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2),.44,-.12,0)),oi(t,.45,.22,.2,r,.3,.12),e.add(w(ke(.5,.7,.04,S(3836632)),-.7,1.2,.46)),e.add(w(ke(.5,.7,.04,S(3836632)),-.7,1.2,-.46)),e.add(w(W(.05,f,6,6),-.7,1.55,0)),l=Ue(.5,.07,y,-.1,.9,.5,f),c=Ue(.5,.07,y,-.1,.9,-.5,f),u=Ue(.001,.01,y,0,.3,.3),m=Ue(.001,.01,y,0,.3,-.3);for(let[d,g]of[[u,.3],[m,-.3]])d.add(w(ke(.5,.5,.14,y),.2,-.1,0)),d.add(w(ke(.15,.15,.16,f),.2,-.1,0));p=2.4;break}case"dusty":{let h=S(6965818,{rough:1}),y=S(15920351,{rough:1}),f=S(15249552,{rough:.9}),d=S(8014378,{rough:.7}),g=S(13146714,{rough:.9});e.add(w(Pe(W(.6,h),1.2,1,.9),0,.95,0)),e.add(w(Pe(W(.5,y),1,.7,.9),-.55,1.1,0));for(let M=0;M<6;M++)e.add(w(Pe(W(.14,y,8,6),1,.6,1.4),-.9-M*.04,.8+M*.1,(M%3-1)*.2));for(let M=0;M<7;M++)e.add(w(ze(.1-M*.008,.12-M*.008,.28,f,8),.5+M*.03,1.4+M*.26,0).rotateZ(-.12));t.position.set(.7,3.3,0),t.add(Pe(W(.17,f),1.2,1,.9)),t.add(w(mt(.06,.28,S(15245376),8),.28,-.04,0).rotateZ(-Math.PI/2)),Wn(t,.14,.06,.1,.05,3807754);for(let M=0;M<4;M++)t.add(w(ke(.01,.05,.01,r),.16,.1+M*.004,.1+M*.01).rotateX(.5+M*.3));t.add(w(Pe(W(.1,h,8,6),1,.7,1),-.12,.14,0));let b=new ce;b.position.set(-.05,1.55,0),b.add(w(Pe(W(.36,S(14209216,{rough:.9})),1,1.1,.9),0,.35,0),w(ke(.38,.5,.06,d),.1,.35,.3),w(W(.3,f,14,12),.05,.95,0));for(let M of[-1,1])b.add(w(W(.05,r,6,6),.3,1,M*.12)),b.add(w(ke(.04,.03,.1,S(5913114)),.3,1.06,M*.12));b.add(w(Pe(W(.1,S(5913114),8,6),1.4,.5,2),.28,.85,0)),b.add(w(ze(.45,.5,.04,g),.05,1.22,0).rotateZ(.08)),b.add(w(ze(.22,.25,.3,g),.05,1.38,0)),b.add(w(tt(.24,.025,d),.05,1.26,0).rotateX(Math.PI/2)),b.add(w(tt(.3,.02,S(14200912,{metal:.5}),Math.PI*1.5),.6,.4,.4)),b.add(w(ze(.02,.02,.2,d,5),.5,.35,.5));for(let M=0;M<3;M++)b.add(w(ke(.04,.04,.04,S(12632256,{metal:1,rough:.3})),.28,.5-M*.12,.34));e.add(b),l=Ue(.6,.09,S(14209216),0,2,.42,f),c=Ue(.6,.09,S(14209216),0,2,-.42,f),u=Ue(1,.07,f,0,1,.2,S(15245376)),m=Ue(1,.07,f,0,1,-.2,S(15245376));for(let M of[u,m])M.add(w(ke(.26,.04,.1,S(15245376)),.1,-1,0));p=3.6;break}case"finch":{let h=S(2799816,{rough:.35}),y=S(16751162,{rough:.5}),f=S(16773312,{rough:.6}),d=S(3828448,{rough:.6});e.add(w(Pe(W(.55,h),1.2,1,.8),0,.95,0)),e.add(w(Pe(W(.4,f),1,.7,.75),.1,.78,0));for(let g=0;g<4;g++)for(let b=0;b<6;b++)e.add(w(Pe(W(.085,S(g%2?2071210:3723488,{rough:.3}),8,6),1,1.1,.35),-.45+g*.22,1.2-b%6*.1,.4-Math.abs(b-2.5)*.02+g%2*.02));for(let g=0;g<5;g++)e.add(w(Pe(W(.35,y,10,8),.1,1.2-Math.abs(g-2)*.15,.5),-.75-Math.abs(g-2)*.08,.95+(g-2)*.22,0).rotateZ((g-2)*.25));for(let g of[-1,1])for(let b=0;b<5;b++)e.add(w(Pe(W(.3,d,10,8),.07,1.3-b*.12,.35),-.1-b*.05,1.3-b*.1,g*(.58+b*.06)).rotateX(g*(.3+b*.1)));t.position.set(.55,1.45,0),t.add(W(.3,h)),t.add(w(mt(.09,.34,S(16763210,{rough:.4}),10),.42,-.06,0).rotateZ(-Math.PI/2)),t.add(w(mt(.07,.2,S(16763210),10),.38,-.12,0).rotateZ(-Math.PI/2-.4)),Wn(t,.2,.1,.17,.1,1718890);for(let g=0;g<3;g++)t.add(w(mt(.05,.28-g*.05,y,6),-.05-g*.07,.34-g*.04,0).rotateZ(.5+g*.4));Ts(t,.22,-.08,.22,.07,16751258),l=Ue(.3,.05,d,0,1.1,.55),c=Ue(.3,.05,d,0,1.1,-.55),u=Ue(.5,.05,S(16763210),0,.5,.2),m=Ue(.5,.05,S(16763210),0,.5,-.2);for(let g of[u,m])for(let b of[-1,0,1])g.add(w(mt(.02,.18,S(16763210),4),.1,-.5,b*.05).rotateZ(-Math.PI/2));p=2.2;break}case"dolly":{let h=S(16179400,{rough:1}),y=S(6990056,{rough:.9}),f=S(15245344,{rough:1}),d=[S(14035001),S(3120708),S(16765503)],g=S(2759178,{rough:.3});e.add(w(mt(.6,1.1,y,22),0,.85,0)),e.add(w(tt(.6,.05,s),0,.3,0).rotateX(Math.PI/2));for(let b=0;b<3;b++)e.add(w(ke(.2,.2,.03,d[b]),.35-b*.05,.75+b*.2,.25*(b-1)).rotateY(.5-b*.3)),ho(e,.44-b*.05,.72+b*.2,.25*(b-1),2,r,.06);e.add(w(ke(.3,.1,.05,a),.3,1.2,.3).rotateY(.6)),e.add(w(W(.07,a,8,6),.36,1.22,.3)),t.position.set(0,1.75,0),t.add(W(.42,h));for(let b of[-1,1]){t.add(w(W(.07,g,10,8),.34,.08,b*.17));for(let M=0;M<4;M++)t.add(w(ke(.012,.012,.012,r),.36,.08+(M%2?.02:-.02),b*(.17+(M<2,0))).rotateZ(M*.8));t.add(w(tt(.09,.012,r),.35,.08,b*.17).rotateY(Math.PI/2)),t.add(w(ke(.012,.05,.14,f),.34,.2,b*.17).rotateX(b*.2))}t.add(w(ke(.02,.03,.2,r),.4,-.18,0));for(let b=0;b<5;b++)t.add(w(ke(.012,.045,.012,r),.42,-.2,(b-2)*.05).rotateX(b%2?.5:-.5));Ts(t,.38,-.08,.22,.09,16738922),t.add(w(W(.04,S(15243914),6,6),.42,-.04,0)),t.add(w(ke(.05,.06,.05,d[0]),.1,.35,.3)),ho(t,.12,.34,.33,2,r,.05);for(let b of[-1,1]){for(let M=0;M<9;M++)t.add(w(ze(.025,.025,.4,f,5),-.1,.15-M*.04,b*(.3+M%3*.04)).rotateX(b*.2));t.add(w(W(.1,f,10,8),-.1,-.35,b*.45)),t.add(w(tt(.07,.02,a),-.1,-.3,b*.43).rotateX(Math.PI/2))}t.add(w(Pe(W(.43,f,18,12),1,.55,1.02),-.08,.2,0));for(let b=0;b<5;b++)t.add(w(ze(.02,.02,.2,f,5),.3,.3,(b-2)*.1).rotateZ(-.4));l=Ue(.7,.08,h,0,1.25,.5,h),c=Ue(.7,.08,h,0,1.25,-.5,h);for(let b of[l,c])b.add(w(ke(.012,.045,.012,r),0,-.3,.08));u=Ue(.55,.09,S(14035001),0,.5,.2,r),m=Ue(.55,.09,S(16777215),0,.5,-.2,r);for(let b=0;b<4;b++)u.add(w(ke(.2,.05,.2,s),0,-.1-b*.1,0));p=2.4;break}case"sinker":{let h=S(14035001,{rough:.4}),y=S(16446440,{rough:.5}),f=S(3836632,{rough:.3}),d=S(8048895,{rough:.1,opacity:.7,emissive:4890848,ei:.3});e.add(w(Pe(W(.8,h),1.3,.55,.75),0,.55,0)),e.add(w(mt(.5,.8,h,4),1,.7,0).rotateZ(-Math.PI/2)),e.add(w(ke(2,.07,1.1,S(15784096,{rough:.7})),0,.88,0));{let g=w(tt(.9,.03,s),0,.5,0).rotateX(Math.PI/2);g.scale.set(1.3,.75,1),e.add(g)}e.add(w(ke(.8,.7,.7,y),-.2,1.3,0)),e.add(w(ze(.15,.2,.55,f,12),-.3,1.9,0)),e.add(w(tt(.17,.03,r),-.3,2.15,0).rotateX(Math.PI/2)),e.add(w(mt(.5,.4,a,4),-.2,1.8,0).rotateY(Math.PI/4)),e.add(w(tt(.26,.07,a),.15,.95,.5)),e.add(w(tt(.26,.07,s,Math.PI/2),.15,.95,.5)),e.add(w(ze(.015,.015,1.2,r,4),.5,1.5,0)),e.add(w(ke(.3,.2,.01,S(16765503)),.62,2,0));for(let g=0;g<6;g++)e.add(w(W(.05,d,8,6),-.5+g*.1,.12-g%3*.1,.55+g%2*.1));t.position.set(.2,1.3,0);for(let g of[-1,1])t.add(w(tt(.14,.03,S(13146682,{metal:.8,rough:.3})),.37,.1,g*.2).rotateY(Math.PI/2)),t.add(w(W(.12,s,12,10),.35,.1,g*.2)),t.add(w(W(.05,r,8,6),.42,.06,g*.2));t.add(w(tt(.12,.02,r,Math.PI),.38,-.15,0)),oi(t,.38,.27,.2,r,-.35,.14),t.add(w(W(.04,d,6,6),.4,0,.35)),l=Ue(.5,.07,S(9067051),-.2,.9,.55,h),c=Ue(.5,.07,S(9067051),-.2,.9,-.55,h),u=Ue(.001,.01,h,0,.35,.3),m=Ue(.001,.01,h,0,.35,-.3);for(let g of[u,m])g.add(w(Pe(W(.3,h,12,8),1.3,.4,.7),0,-.1,0));p=2.6;break}case"tinsel":{let h=S(2787922,{rough:.8}),y=S(14035001,{rough:.8}),f=S(5913117),d=S(13146714,{rough:.6});e.add(w(Pe(W(.5,h),1,1.15,.9),0,.95,0)),e.add(w(ke(.18,.7,.03,y),.44,1.1,0));for(let g=0;g<4;g++)e.add(w(W(.04,o,6,6),.48,1.35-g*.18,0));e.add(w(ke(.16,.1,.03,o),.46,1.5,.22)),e.add(w(tt(.35,.05,r),0,.62,0).rotateX(Math.PI/2)),e.add(w(ke(.12,.1,.04,o),.35,.62,0)),e.add(w(ze(.008,.008,.4,o,4),.15,1.55,.32)),e.add(w(W(.05,o,6,6),.15,1.35,.32)),t.position.set(0,1.85,0),t.add(W(.37,n)),Wn(t,.29,.04,.14,.075),oi(t,.31,.18,.14,f,-.45,.2),t.add(w(ke(.02,.025,.14,r),.37,-.15,0)),Ts(t,.33,-.07,.2,.07),t.add(w(W(.05,S(15243914),6,6),.39,-.02,0));for(let g of[-1,1])t.add(w(Pe(mt(.12,.5,n,8),1,1,.5),0,.08,g*.42).rotateX(g*-1.2));t.add(w(mt(.37,.7,h,16),-.08,.52,0).rotateZ(.45)),t.add(w(tt(.34,.07,y),0,.26,0).rotateX(Math.PI/2)),t.add(w(ze(.1,.1,.02,o,12),.3,.3,0).rotateZ(Math.PI/2)),t.add(w(W(.08,o,8,6),-.4,.8,0)),t.add(w(ze(.025,.025,.1,Gr(),6),.34,-.3,0)),l=Ue(.6,.11,h,0,1.4,.55,y),c=Ue(.6,.11,h,0,1.4,-.55,y),l.add(w(ke(.3,.4,.03,d),.2,-.65,.05),w(ke(.2,.3,.035,s),.2,-.65,.07),w(ke(.1,.04,.04,Gr()),.2,-.47,.07));for(let g=0;g<4;g++)l.add(w(ke(.14,.01,.04,r),.2,-.55-g*.07,.09));u=Ue(.55,.12,f,0,.55,.2,r),m=Ue(.55,.12,f,0,.55,-.2,r),p=2.35;break}case"stag":{let h=S(9067052,{rough:.85}),y=S(14729360,{rough:.9}),f=S(14035001,{rough:.7}),d=S(7031339,{rough:.7});e.add(w(Pe(W(.62,h),1.1,1.1,.9),0,1,0)),e.add(w(Pe(W(.44,y),.7,1,.9),.24,.95,0)),e.add(w(Pe(W(.64,f),1.05,.5,.95),0,.9,0));for(let g of[-1,1])e.add(w(ke(1.1,.07,.03,s),0,1,g*.55));e.add(w(tt(.4,.025,r),.1,1.55,0).rotateX(Math.PI/2-.3)),e.add(w(ze(.12,.12,.05,S(12634328,{metal:1,rough:.3}),14),.45,1.2,0).rotateZ(Math.PI/2)),e.add(w(W(.1,s,10,8),.5,1.45,0)),e.add(w(ze(.01,.01,.2,r,4),.38,1.35,0)),t.position.set(.12,2,0),t.add(Pe(W(.4,h),1.1,1,.95)),t.add(w(Pe(W(.26,y),1.2,.9,.9),.38,-.13,0)),t.add(w(W(.09,r,10,8),.64,-.06,0)),Wn(t,.3,.13,.18,.085),oi(t,.33,.28,.18,r,-.5,.2);for(let g=0;g<5;g++)t.add(w(W(.012,r,4,4),.58,-.1+g%2*.02,(g-2)*.05));t.add(w(tt(.4,.04,s),0,.1,0).rotateX(Math.PI/2-.15)),t.add(w(ze(.012,.012,.12,S(12634328,{metal:1}),5),.62,-.25,0).rotateZ(Math.PI/2)),t.add(w(ze(.04,.04,.1,S(12634328,{metal:1,rough:.3}),8),.7,-.25,0).rotateZ(Math.PI/2));for(let g of[-1,1]){let b=new ce;b.add(w(ze(.04,.06,.7,d,6),0,.35,0));for(let M=0;M<4;M++)b.add(w(ze(.025,.04,.4-M*.04,d,5),.14*(M%2?-1:1),.3+M*.16,0).rotateZ(M%2?.8:-.8));b.add(w(mt(.03,.14,d,5),0,.76,0)),b.position.set(-.05,.32,g*.22),b.rotation.x=g*.4,t.add(b),t.add(w(Pe(W(.12,h,8,6),.5,1.2,.7),-.12,.28,g*.32))}l=Ue(.7,.13,h,0,1.35,.6,y),c=Ue(.7,.13,h,0,1.35,-.6,y),u=Ue(.7,.15,f,0,.7,.24,r),m=Ue(.7,.15,f,0,.7,-.24,r);for(let g of[u,m])g.add(w(tt(.16,.025,s),0,-.45,0).rotateX(Math.PI/2));p=2.6;break}case"cogsby":case"twirl":case"cymbo":case"patch":case"tubby":case"ripple":case"jugsy":case"croak":case"riffraff":case"chainsy":case"scrimp":case"quill":case"bowler":case"goggles":case"puff":case"glim":{let h=vy[i],y=S(h.c,{rough:h.metal?.3:.85,metal:h.metal?.8:0}),f=S(h.c2,{rough:h.metal?.3:.85,metal:h.metal?.6:0}),d=S(h.a,{rough:.5}),g=S(h.a2,{rough:.6}),b=h.bh,M=h.br;p=h.H,e.add(w(Pe(W(M,y),1,b/M*.9,.85),0,b*.55,0)),e.add(w(Pe(W(M*.7,f),.7,1,.9),M*.3,b*.5,0)),t.position.set(.04,b*1.2+h.hr*.9,0),t.add(h.round?W(h.hr,y):Pe(W(h.hr,y),1,.95,.95)),t.add(w(Pe(W(h.hr*.5,f),1.1,.8,.9),h.hr*.75,-h.hr*.25,0)),t.add(w(W(h.hr*.16,r,8,6),h.hr*1.15,-h.hr*.18,0)),Wn(t,h.hr*.72,h.hr*.22,h.hr*.4,h.hr*.24,h.iris??2759178),Ts(t,h.hr*.8,-h.hr*.2,h.hr*.55,h.hr*.2);for(let R of[-1,1])h.ear==="round"?t.add(w(W(h.hr*.34,y,10,8),-h.hr*.1,h.hr*.85,R*h.hr*.6)):h.ear==="long"?t.add(w(Pe(W(h.hr*.3,y,10,8),.4,2.2,.8),-h.hr*.2,h.hr*1.2,R*h.hr*.35).rotateX(R*.2)):h.ear==="point"?t.add(w(mt(h.hr*.25,h.hr*.7,y,6),-h.hr*.1,h.hr*1,R*h.hr*.55).rotateX(R*.5)):h.ear==="eye"&&t.add(w(W(h.hr*.3,y,10,8),h.hr*.4,h.hr*.8,R*h.hr*.4));switch(i){case"cogsby":e.add(w(ze(.07,.07,.04,o,12),-M,b*.7,0).rotateZ(Math.PI/2));for(let _=0;_<4;_++)e.add(w(ke(.5,.1,.05,o),-M-.06,b*.7,0).rotateX(_*Math.PI/4+.1));e.add(w(tt(M*.75,.04,r),0,b*.2,0).rotateX(Math.PI/2));for(let _=0;_<6;_++)e.add(w(W(.035,o,6,6),M*.9*Math.cos(_),b*.95,M*.9*Math.sin(_)*.5));t.add(w(ze(h.hr*.5,h.hr*.6,h.hr*.4,a,14),0,h.hr*.95,0)),t.add(w(W(.05,o,6,6),0,h.hr*1.3,0));break;case"twirl":e.add(w(mt(M*1.7,b*.8,d,24),0,b*.35,0)),e.add(w(tt(M*1.35,.03,s),0,b*.12,0).rotateX(Math.PI/2)),t.add(w(tt(h.hr*.95,.04,o),0,h.hr*.95,0).rotateX(Math.PI/2)),t.add(w(W(h.hr*.38,r,8,6),-h.hr*.6,h.hr*.75,0)),e.add(w(ze(.015,.015,.25,o,4),-M,b*.1,0));break;case"cymbo":for(let _ of[-1,1])e.add(w(ze(.18,.18,.02,o,18),.1,b*.4,_*(M+.2)).rotateX(Math.PI/2*.15));e.add(w(Pe(W(M*.8,d),1,.35,1.05),0,b*.2,0)),t.add(w(ze(h.hr*.45,h.hr*.5,h.hr*.5,a,12),0,h.hr*.95,0)),t.add(w(tt(h.hr*.9,.02,o),0,h.hr*.7,0).rotateX(Math.PI/2)),e.add(w(tt(.25,.04,f,Math.PI*1.4),-M,b*.2,0).rotateY(Math.PI/2));break;case"patch":for(let[_,I,C]of[[.1,.5,.5],[-.1,.8,-.5],[.3,.3,-.4]])e.add(w(ke(.22,.2,.03,d),_,I,C)),ho(e,_,I-.08,C+.02,3,r,.07);t.add(w(ke(.18,.16,.03,g),-.05,h.hr*.5,h.hr*.9)),e.add(w(tt(M*.7,.04,a),M*.3,b*1.15,0).rotateX(Math.PI/2-.2)),e.add(w(W(.09,o,8,6),M*.9,b*.9,0));break;case"tubby":e.add(w(ze(.34,.3,.3,S(12106948,{rough:.3,metal:.9}),18),.55,b*.45,0)),e.add(w(ze(.01,.01,.95,ns(),4),.55,b*.95,0).rotateZ(-.2)),e.add(w(ze(.005,.005,.9,s,3),.62,b*.9,0).rotateZ(-.2));for(let _ of[-1,1])t.add(w(W(h.hr*.12,r,6,6),h.hr*.9,h.hr*.05,_*h.hr*.2));e.add(w(mt(M*.4,.5,f,8),-M*1.1,b*.3,0).rotateZ(Math.PI/2+.4)),e.add(w(ke(.18,.08,.5,a),M*.4,b*1.1,0));break;case"ripple":e.add(w(ke(.5,.4,.06,ns()),.5,b*.5,0).rotateZ(-.2));for(let _=0;_<6;_++)e.add(w(ke(.5,.012,.07,Gr()),.5,b*.35+_*.05,0).rotateZ(-.2));e.add(w(mt(M*.4,.55,y,8),-M*1.1,b*.3,0).rotateZ(Math.PI/2+.5)),t.add(w(ke(.04,.3,.3,d),0,h.hr*.9,0).rotateZ(.3)),e.add(w(tt(M*.75,.05,d),0,b*1.1,0).rotateX(Math.PI/2));break;case"jugsy":e.add(w(Pe(W(.28,ns(),12,10),1,1.3,1),.62,b*.55,0)),e.add(w(ze(.07,.07,.2,ns(),10),.62,b*.9,0)),e.add(w(tt(.14,.03,ns()),.76,b*.7,0).rotateY(Math.PI/2));for(let _ of[-1,1])t.add(w(Pe(W(h.hr*.4,y,10,8),.5,2,.8),-h.hr*.1,-h.hr*.5,_*h.hr*.95));e.add(w(ke(.9,.22,.4,a),0,b*1.15,0)),e.add(w(tt(M*.6,.05,o),0,b*.5,0).rotateX(Math.PI/2));break;case"croak":e.add(w(Pe(W(M*.85,s),.8,1,.9),M*.4,b*.5,0)),t.add(w(W(h.hr*.3,d,8,6),h.hr*.5,h.hr*.55,h.hr*.55),w(W(h.hr*.3,d,8,6),h.hr*.5,h.hr*.55,-h.hr*.55)),t.add(w(Pe(W(h.hr*.9,f),1,.12,1.1),h.hr*.4,-h.hr*.4,0)),e.add(w(ze(.03,.04,.35,r,8),.5,b*.4,0).rotateZ(Math.PI/2-.3)),e.add(w(W(.06,g,6,6),.72,b*.45,0)),e.add(w(tt(M*.6,.05,a),M*.35,b*1.1,0).rotateX(Math.PI/2-.2));break;case"riffraff":e.add(w(Pe(W(M*1.02,r,18,14),1,.9,.9),0,b*.55,0));for(let _=0;_<6;_++)e.add(w(W(.03,Gr(),6,6),.35,b*.3+_*.1,.3));let R=new ce;R.add(w(Pe(W(.25,d),1,1.3,.4),0,0,0),w(ke(.04,.6,.04,ns()),0,.45,0),w(ke(.1,.14,.03,r),0,.8,0)),R.position.set(.4,b*.5,.15),R.rotation.z=-.6,e.add(R);for(let _=0;_<5;_++)t.add(w(mt(.04,.2,g,4),-h.hr*.2+_*.04,h.hr*1+_%2*.05,0));e.add(w(mt(M*.4,.7,y,8),-M*1.1,b*.3,0).rotateZ(Math.PI/2+.6)),t.add(w(ke(.04,.05,.5,r),h.hr*.5,h.hr*.3,0));break;case"chainsy":{e.children.forEach(_=>{let I=_.material;I&&(I.transparent=!0,I.opacity=.7)}),e.add(co("#bfe9ff",2.4,.4));for(let _=0;_<9;_++)e.add(w(tt(.07,.02,Gr()),-M*.8-_*.08,.15+Math.sin(_)*.04,.2).rotateX(_%2?0:Math.PI/2));e.add(w(ke(.26,.2,.26,ns()),-M*.8-.8,.1,.2)),e.add(w(ke(.28,.03,.28,o),-M*.8-.8,.22,.2)),t.add(w(ze(h.hr*.6,h.hr*.7,h.hr*.5,S(15658734,{rough:.8}),14),0,h.hr*.95,0)),t.add(w(tt(h.hr*.9,.03,Gr()),0,-h.hr*.4,0).rotateX(Math.PI/2));break}case"scrimp":t.add(w(mt(h.hr*.6,h.hr*1.6,d,12),-h.hr*.4,h.hr*1.1,0).rotateZ(.5)),t.add(w(W(h.hr*.15,s,8,6),-h.hr*1,h.hr*1.5,0)),e.add(w(mt(M*1.05,b*.9,d,16),0,b*.3,0));for(let _ of[-1,1])t.add(w(tt(h.hr*.2,.015,o),h.hr*.75,h.hr*.2,_*h.hr*.4));e.add(w(W(.16,o,10,8),.4,b*.35,.3)),e.add(w(tt(.16,.025,o),.4,b*.35,.3)),e.add(w(ke(.5,.08,.5,s),0,b*1.05,0));break;case"quill":t.add(w(ze(h.hr*.55,h.hr*.62,h.hr*1.2,r,14),0,h.hr*1.4,0)),t.add(w(ze(h.hr*1,h.hr*1,.04,r,20),0,h.hr*.9,0)),t.add(w(tt(h.hr*.6,.03,a),0,h.hr*1,0).rotateX(Math.PI/2)),t.add(w(mt(h.hr*.3,h.hr*.9,o,8),h.hr*1.15,-h.hr*.2,0).rotateZ(-Math.PI/2));for(let _=0;_<4;_++)e.add(w(Pe(W(.18,f,10,8),2,.35,1),-M*1.2-.12*_,b*.4+_*.05,0).rotateZ(.2-_*.1));e.add(w(ke(.4,.3,.04,s),.5,b*.5,.3).rotateY(.4)),ho(e,.5,b*.45,.33,3,r,.06);break;case"bowler":t.add(w(Pe(W(h.hr*.9,r,16,10),1,.7,1),0,h.hr*.85,0)),t.add(w(ze(h.hr*1.15,h.hr*1.15,.03,r,20),0,h.hr*.65,0)),t.add(w(tt(h.hr*.9,.025,a),0,h.hr*.72,0).rotateX(Math.PI/2));let v=new ce;v.add(w(ze(.012,.012,1.1,r,5),0,.55,0),w(mt(.5,.22,d,12),0,1.1,0),w(tt(.14,.02,ns(),Math.PI),0,0,0).rotateZ(Math.PI)),v.position.set(.5,.05,.4),e.add(v),e.add(w(ke(.08,.4,.04,a),.4,b*.85,.01)),e.add(w(mt(.1,.18,g,4),.42,b*1,0)),t.add(w(ze(.01,.01,.18,r,3),h.hr*.95,-h.hr*.45,h.hr*.3).rotateX(Math.PI/2));break;case"goggles":for(let _ of[-1,1])t.add(w(tt(h.hr*.22,.02,r),h.hr*.92,h.hr*.22,_*h.hr*.4));t.add(w(ze(.015,.015,h.hr*.4,r,4),h.hr*.95,h.hr*.22,0).rotateX(Math.PI/2));for(let _ of[-1,1])t.add(w(Pe(W(h.hr*.32,d,10,8),.45,2.4,.8),-h.hr*.2,h.hr*1.4,_*h.hr*.35).rotateX(_*.2));e.add(w(W(.12,s,8,6),-M,b*.25,0)),e.add(w(ze(.015,.015,.5,ns(),5),.55,b*.7,.3).rotateZ(-.6));break;case"puff":e.add(w(tt(M*.95,.12,g),0,b*.2,0).rotateX(Math.PI/2)),e.add(w(Pe(W(M*1.1,d,18,14),1,.9,1),0,b*.6,0)),t.add(w(tt(h.hr*.95,.12,g),0,0,0).rotateY(Math.PI/2)),t.add(w(W(h.hr*.2,s,8,6),0,h.hr*1,0)),t.add(w(tt(h.hr*.4,.04,r),h.hr*.95,h.hr*.05,0).rotateY(Math.PI/2)),e.add(w(ke(M*2,.16,.06,a),0,b*.95,0));break;case"glim":e.add(w(mt(M*1.5,b*1.2,d,24),0,b*.95,0));for(let _=0;_<20;_++)e.add(w(ze(.012,.012,.18,o,3),M*1.35*Math.cos(_*.314),b*.35,M*1.35*Math.sin(_*.314)));e.add(co("#ffd060",3.2,.5)),t.add(w(W(h.hr*.4,S(16773808,{emissive:16765024,ei:1.8}),10,8),0,h.hr*1.1,0));break}let T=h.limb==="dark"?r:y;l=Ue(h.H*.36,.08,T,0,b*1,M*.95,f),c=Ue(h.H*.36,.08,T,0,b*1,-M*.95,f),u=Ue(h.H*.32,.1,T,0,h.H*.32,M*.4,h.boot?r:f),m=Ue(h.H*.32,.1,T,0,h.H*.32,-M*.4,h.boot?r:f);break}default:l=c=u=m=new ce}return{armL:l,armR:c,legL:u,legR:m,height:p,ball:x}}function Gr(){return S(13161180,{rough:.2,metal:.9})}var Ye=(i,e,t=28,n=20)=>{let s=new ae(new cn(i,t,n),e);return s.castShadow=!0,s},is=(i,e,t,n,s=16)=>{let r=new ae(new fn(i,e,t,s),n);return r.castShadow=!0,r},Rn=(i,e,t,n=14)=>{let s=new ae(new ln(i,e,n),t);return s.castShadow=!0,s},Di=(i,e,t,n)=>{let s=new ae(new Ft(i,e,t),n);return s.castShadow=!0,s},yy=(i,e,t)=>{let n=new ae(new $i(i,e,6,12),t);return n.castShadow=!0,n},li=(i,e,t,n=Math.PI*2)=>{let s=new ae(new Bt(i,e,8,24,n),t);return s.castShadow=!0,s},he=(i,e=0,t=0,n=0)=>(i.position.set(e,t,n),i),Vt=(i,e,t=e,n=e)=>(i.scale.set(e,t,n),i),uo=(i,e,t=.5)=>{let n=new Ut(new kt({map:qt(i),transparent:!0,opacity:t,depthWrite:!1,blending:bt}));return n.scale.set(e,e,1),n};function dt(i,e,t,n,s,r,a){let o=new ce;return o.position.set(n,s,r),o.add(he(yy(e,Math.max(.01,i-e*2),t),0,-i/2,0)),a&&o.add(he(Ye(e*1.25,a,12,8),0,-i+e*.4,0)),o}function Ni(i,e,t,n,s,r=1118481){let a=S(16777215,{rough:.3}),o=S(r,{rough:.2}),l=S(16777215,{emissive:16777215,ei:1.2});for(let c of[-1,1])i.add(he(Vt(Ye(s,a,14,10),.8,1,1),e,t,n*c)),i.add(he(Ye(s*.55,o,10,8),e+s*.45,t,n*c)),i.add(he(Ye(s*.2,l,6,6),e+s*.85,t+s*.3,n*c-s*.15))}function Zs(i,e,t,n,s,r=16747146){let a=S(r,{rough:.9,opacity:.55});for(let o of[-1,1])i.add(he(Vt(Ye(s,a,8,6),.35,.7,1),e,t,n*o))}function Uc(i,e,t,n,s){i.add(he(li(n,n*.12,s,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2),e,t,0))}function S0(i,e,t){let n=S(15910560,{rough:.6}),s=S(16250866,{rough:.9}),r=S(1776415,{rough:.5}),a=S(14035001,{rough:.7}),o=S(16765503,{rough:.3,metal:.8}),l,c,u,m,p=1.8,x;switch(i){case"crumb":{let h=S(11891514,{rough:.9}),y=S(16777215,{rough:.6}),f=[S(16726876,{rough:.3}),S(3120708,{rough:.3}),S(5090295,{rough:.3})];e.add(he(Vt(Ye(.55,h),1,1.15,.8),0,1,0)),t.position.set(0,1.85,0),t.add(Ye(.42,h)),Ni(t,.33,.08,.15,.07),Zs(t,.38,-.05,.22,.09),Uc(t,.4,-.12,.14,y);for(let d=0;d<3;d++)e.add(he(Ye(.07,f[d],10,8),.5,1.3-d*.28,0));for(let d=0;d<8;d++)t.add(he(Ye(.055,y,8,6),Math.cos(d*.785)*.38,.1+Math.sin(d*.785)*.4,0).rotateY(0));e.add(he(li(.4,.04,y),0,1.5,0).rotateX(Math.PI/2)),l=dt(.6,.12,h,0,1.3,.55,y),c=dt(.6,.12,h,0,1.3,-.55,y),u=dt(.55,.14,h,0,.55,.22,y),m=dt(.55,.14,h,0,.55,-.22,y),p=2.1;break}case"nutcracker":{let h=S(11866651,{rough:.6}),y=S(2047112,{rough:.6}),f=S(14262374,{rough:.5});e.add(he(Di(.95,1,.7,h),0,1,0)),e.add(he(Di(1,.12,.74,o),0,.52,0));for(let d=0;d<4;d++)e.add(he(Ye(.06,o,8,6),.37,1.35-d*.2,0));t.position.set(0,1.95,0),t.add(Di(.62,.62,.6,f)),t.add(he(Di(.5,.22,.58,s),.12,-.38,0)),t.add(he(Di(.08,.16,.5,r),.36,-.3,0)),Ni(t,.31,.08,.17,.09,2759178),t.add(he(Vt(Ye(.14,s,8,6),1.2,.5,2),.32,-.1,0)),t.add(he(is(.3,.34,.7,r),0,.62,0)),t.add(he(is(.35,.35,.06,o),0,.32,0)),t.add(he(Ye(.06,a,8,6),.3,.9,0));for(let d of[-1,1])e.add(he(Di(.3,.1,.22,o),0,1.5,d*.55));l=dt(.7,.13,h,0,1.45,.62,s),c=dt(.7,.13,h,0,1.45,-.62,s),u=dt(.6,.16,s,0,.55,.25,r),m=dt(.6,.16,s,0,.55,-.25,r),p=2.55;break}case"waddles":{let h=S(16747546,{rough:.5});e.add(he(Vt(Ye(.6,r),1,1.2,.95),0,.95,0)),e.add(he(Vt(Ye(.5,s),.7,1.1,.9),.22,.9,0)),t.position.set(0,1.95,0),t.add(Ye(.4,r)),t.add(he(Vt(Ye(.3,s),.6,.9,1),.14,-.05,0)),Ni(t,.3,.1,.15,.08),t.add(he(Rn(.09,.3,h,10),.46,-.06,0).rotateZ(-Math.PI/2)),Zs(t,.34,-.06,.25,.08),e.add(he(li(.4,.09,S(3120708)),.03,1.55,0).rotateX(Math.PI/2)),t.add(he(Rn(.3,.5,a,14),-.08,.5,0).rotateZ(.5)),t.add(he(Ye(.08,s,8,6),-.34,.74,0)),l=dt(.7,.1,r,0,1.4,.58),c=dt(.7,.1,r,0,1.4,-.58);for(let y of[l,c])y.children[0].scale.set(1,1,.5);u=dt(.3,.12,h,0,.35,.22),m=dt(.3,.12,h,0,.35,-.22);for(let y of[u,m])y.add(he(Vt(Ye(.18,h,10,8),1.6,.4,1),.12,-.3,0));p=2.2;break}case"bruno":{let h=S(16448767,{rough:1}),y=S(1381653,{rough:.3}),f=S(3120708);e.add(he(Vt(Ye(.85,h),1.05,1,1),0,1,0)),e.add(he(li(.55,.1,f),.1,1.72,0).rotateX(Math.PI/2)),t.position.set(.1,2,0),t.add(Ye(.5,h)),t.add(he(Vt(Ye(.28,h),1.1,.8,1),.42,-.14,0)),t.add(he(Ye(.09,y,10,8),.68,-.05,0)),Ni(t,.36,.14,.2,.07),Zs(t,.4,-.05,.3,.08,16757683);for(let d of[-1,1])t.add(he(Ye(.15,h,12,8),-.1,.42,d*.34)),t.add(he(Ye(.08,S(16761024),8,6),-.04,.42,d*.34));l=dt(.8,.2,h,0,1.45,.85,h),c=dt(.8,.2,h,0,1.45,-.85,h),u=dt(.6,.22,h,0,.6,.38,h),m=dt(.6,.22,h,0,.6,-.38,h);for(let d of[u,m,l,c])for(let g of[-1,0,1])d.add(he(Rn(.03,.08,y,5),.12,d===l||d===c?-.85:-.65,g*.07).rotateZ(-Math.PI/2));p=2.7;break}case"halo":{let h=S(16777215,{rough:.7,emissive:16774080,ei:.12}),y=S(16767334,{rough:.6}),f=S(16769658,{rough:.2,metal:.6,emissive:16765503,ei:1.4}),d=S(16777215,{rough:.5,emissive:14676223,ei:.2});e.add(he(Rn(.6,1.3,h,22),0,.85,0)),e.add(he(li(.42,.05,o),0,1.35,0).rotateX(Math.PI/2)),t.position.set(0,1.85,0),t.add(Ye(.38,n)),Ni(t,.3,.05,.14,.075,3829413),Zs(t,.34,-.08,.2,.08),Uc(t,.36,-.15,.1,S(12603469)),t.add(he(Vt(Ye(.4,y,18,12),1,.7,1.02),-.06,.15,0));for(let g=0;g<5;g++)t.add(he(Ye(.09,y,8,6),.3,.18-Math.abs(g-2)*.03,(g-2)*.12));t.add(he(li(.26,.04,f),0,.72,0).rotateX(Math.PI/2)),t.add(he(uo("#ffe27a",1.1,.5),0,.72,0));for(let g of[-1,1]){let b=he(Vt(Ye(.5,d,16,10),.18,1.1,.7),-.5,1.25,g*.55);b.rotation.x=g*.5,e.add(b);let M=he(Vt(Ye(.4,d,16,10),.15,.8,.6),-.45,.95,g*.6);M.rotation.x=g*.8,e.add(M)}l=dt(.6,.1,h,0,1.3,.5,n),c=dt(.6,.1,h,0,1.3,-.5,n),u=dt(.3,.1,n,0,.3,.16,s),m=dt(.3,.1,n,0,.3,-.16,s),e.add(he(uo("#fff3c0",3,.28),-.1,1.1,0)),p=2.4;break}case"cinder":{let h=S(12855356,{rough:.6}),y=S(2759194,{rough:.4}),f=S(16742938,{rough:.3,emissive:16734720,ei:1.3});e.add(he(Vt(Ye(.5,h),1,1.1,.9),0,.9,0)),e.add(he(Vt(Ye(.35,S(15231578)),.6,1,.9),.2,.85,0)),t.position.set(0,1.7,0),t.add(Ye(.4,h)),Ni(t,.32,.08,.15,.09,16761856),t.add(he(li(.17,.025,r,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2),.4,-.12,0));for(let g of[-1,1]){t.add(he(Rn(.09,.45,y,8),-.05,.42,g*.2).rotateX(g*-.35)),t.add(he(Vt(Rn(.14,.5,h,8),1,1,.4),-.05,.12,g*.45).rotateX(g*-1.2));for(let b=0;b<2;b++)t.add(he(Ye(.03,s,6,4),.37,-.12,g*(.08+b*.07)))}let d=new ce;for(let g=0;g<6;g++)d.add(he(Ye(.07-g*.004,h,8,6),-.5-g*.12,.5+Math.sin(g*.6)*.25,0));d.add(he(Rn(.12,.25,h,3),-1.25,.9,0).rotateZ(Math.PI/2+.8)),e.add(d),e.add(he(uo("#ff6a00",1.8,.28),0,.9,0)),t.add(he(Ye(.05,f,8,6),-.05,.62,0)),l=dt(.6,.1,h,0,1.15,.5,y),c=dt(.6,.1,h,0,1.15,-.5,y),u=dt(.5,.11,h,0,.5,.2,y),m=dt(.5,.11,h,0,.5,-.2,y),p=2.1;break}case"tintin":{let h=S(2050728,{rough:.5}),y=S(14035001,{rough:.5}),f=S(15775904,{rough:.5});e.add(he(Di(.9,1.05,.65,h),0,1,0));for(let d of[-1,1])e.add(he(Di(.08,1.2,.04,s),.1,1.05,d*0+.33).rotateZ(d*.5));e.add(he(Di(1,.12,.7,r),0,.55,0)),e.add(he(Di(.14,.12,.04,o),.5,.55,0));for(let d=0;d<3;d++)e.add(he(Ye(.05,o,8,6),.34,1.35-d*.2,.15));e.add(he(is(.2,.2,.3,y,18),-.2,.9,.5).rotateX(Math.PI/2)),e.add(he(is(.2,.2,.02,s,18),-.2,.9,.66).rotateX(Math.PI/2)),t.position.set(0,1.95,0),t.add(Ye(.36,f)),Ni(t,.29,.05,.13,.07),Zs(t,.33,-.08,.2,.09,15224922),t.add(he(Vt(Ye(.1,r,8,6),1.4,.4,2.6),.33,-.17,0)),t.add(he(is(.3,.34,.6,y),0,.55,0)),t.add(he(is(.35,.35,.05,r),0,.28,0)),t.add(he(is(.3,.3,.05,o),0,.83,0)),t.add(he(Ye(.08,s,8,6),.02,.92,0)),t.add(he(is(.05,.05,.1,o),.3,.6,0).rotateZ(Math.PI/2)),l=dt(.7,.12,h,0,1.45,.58,s),c=dt(.7,.12,h,0,1.45,-.58,s),u=dt(.6,.15,s,0,.55,.24,r),m=dt(.6,.15,s,0,.55,-.24,r),p=2.5;break}case"flurry":{let h=S(12577279,{rough:.4,emissive:10146047,ei:.25}),y=S(15266559,{rough:.5}),f=S(14677247,{rough:.2,opacity:.6,emissive:11198463,ei:.5}),d=S(16773280,{rough:.2,emissive:16769126,ei:1.5});e.add(he(Rn(.5,1,h,20),0,.85,0)),e.add(he(li(.3,.04,s),0,1.3,0).rotateX(Math.PI/2)),t.position.set(0,1.65,0),t.add(Ye(.33,n)),Ni(t,.26,.05,.12,.07,4876965),Zs(t,.3,-.08,.17,.07),Uc(t,.32,-.13,.09,S(12603469)),t.add(he(Vt(Ye(.36,y,18,12),1,.75,1.02),-.05,.12,0)),t.add(he(li(.22,.03,S(14674175,{rough:.2,metal:.8})),0,.3,0).rotateX(Math.PI/2)),t.add(he(Rn(.06,.2,d,5),0,.5,0)),t.add(he(uo("#aadfff",1.2,.5),0,.3,0));for(let g of[-1,1]){let b=he(Vt(Ye(.55,f,16,10),.08,1.1,.8),-.4,1.2,g*.5);b.rotation.x=g*.55,e.add(b);let M=he(Vt(Ye(.4,f,16,10),.07,.75,.7),-.38,.9,g*.55);M.rotation.x=g*.9,e.add(M)}l=dt(.55,.08,n,0,1.2,.4,n),c=dt(.55,.08,n,0,1.2,-.4,n),l.add(he(is(.015,.015,.6,S(14674175,{metal:.8,rough:.2}),6),.15,-.55,0).rotateZ(.3),he(Rn(.09,.14,d,5),.3,-.85,0)),u=dt(.4,.07,n,0,.4,.15,s),m=dt(.4,.07,n,0,.4,-.15,s),e.add(he(uo("#ffffff",2.4,.3),0,1,0)),p=2;break}case"shelfie":{let h=S(14035001,{rough:1}),y=S(16510688,{rough:.8}),f=S(15921902,{rough:1});e.add(he(Vt(Ye(.45,h),1,1.2,.9),0,.85,0)),e.add(he(li(.32,.07,s),0,1.3,0).rotateX(Math.PI/2));for(let d=0;d<3;d++)e.add(he(Ye(.04,s,6,6),.4,1-d*.2,0));t.position.set(0,1.65,0),t.add(Ye(.42,y)),Ni(t,.34,.06,.17,.1,2763306),Zs(t,.4,-.1,.24,.1,16751258),t.add(he(Vt(Ye(.05,S(15231594),6,6),1,1,1),.42,-.04,0)),Uc(t,.4,-.18,.12,S(12603469)),t.add(he(Rn(.42,.9,h,18),-.1,.62,0).rotateZ(.5)),t.add(he(Ye(.11,s,10,8),-.52,.98,0)),t.add(he(li(.4,.07,s),0,.27,0).rotateX(Math.PI/2));for(let d of[-1,1])t.add(he(Vt(Rn(.1,.4,y,8),1,1,.5),0,.05,d*.5).rotateX(d*-1.2));l=dt(.6,.09,h,0,1.15,.45,f),c=dt(.6,.09,h,0,1.15,-.45,f),u=dt(.5,.1,f,0,.45,.18,h),m=dt(.5,.1,f,0,.45,-.18,h),p=1.9;break}case"yule":{let h=S(14924106,{rough:1}),y=S(4864544,{rough:.8}),f=S(14035001,{rough:.5});e.add(he(Vt(Ye(.65,h),1.15,1,.9),0,.95,0));for(let d=0;d<14;d++){let g=d*.55;e.add(he(Rn(.04,.35,h,5),Math.cos(g)*.55,.95+Math.sin(g)*.55,(d%3-1)*.3).rotateZ(g-Math.PI/2))}e.add(he(li(.55,.06,f),.15,1.45,0).rotateX(Math.PI/2-.2)),e.add(he(Ye(.1,f,8,6),.4,1.55,.05)),t.position.set(.2,1.85,0),t.add(Vt(Ye(.38,h),1.1,1,.95)),t.add(he(Vt(Ye(.22,h),1.2,.9,.9),.38,-.12,0)),t.add(he(Ye(.06,y,8,6),.62,-.08,0)),Ni(t,.3,.12,.17,.08,2759178),t.add(he(Rn(.08,.35,h,8),.45,-.38,0).rotateZ(Math.PI));for(let d of[-1,1]){let g=new ce;g.add(he(Rn(.09,.5,y,8),0,.2,0),he(Rn(.07,.35,y,8),.12,.5,0).rotateZ(-.7)),g.position.set(-.05,.25,d*.2),g.rotation.x=d*.4,t.add(g),t.add(he(Vt(Ye(.12,h,8,6),1.2,.5,.7),-.15,.1,d*.4))}l=dt(.7,.09,h,0,1.2,.55,y),c=dt(.7,.09,h,0,1.2,-.55,y),u=dt(.65,.11,h,0,.65,.25,y),m=dt(.65,.11,h,0,.65,-.25,y),e.add(he(Rn(.1,.3,h,6),-.7,.9,0).rotateZ(Math.PI/2+.3)),p=2.4;break}default:return M0(i,e,t)}return{armL:l,armR:c,legL:u,legR:m,height:p,ball:x}}var Ui=class{s;constructor(e){this.s=e>>>0}next(){this.s=this.s+1831565813>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}};var fo={mult:1},by=10,_y=i=>i>=3?i*by:i;function w0(i){fo.mult=i}var T0={};function My(i){let e=T0[i];if(e)return e;switch(i){case"tuft":e=new ln(.5,1,4).translate(0,.5,0);break;case"blade":e=new ln(.35,1,3).translate(0,.5,0);break;case"dot":e=new Zi(.5,0);break;case"flake":e=new ps(.5,0);break;case"stud":e=new cn(.5,6,4);break;default:e=new ps(.5,0)}return T0[i]=e,e}var E0=new Map;function Sy(i){let e=i==="sparkle",t=e?"sp":i==="stud"?"st":"m",n=E0.get(t);return n||(n=new gi({color:16777215,roughness:e?.2:i==="stud"?.3:.95,metalness:i==="stud"?.8:0,emissive:e?16777215:0,emissiveIntensity:e?1.4:0,flatShading:!0}),E0.set(t,n)),n}var Q=(i,e,t,n,s,r,a,o=1,l)=>({p:i,c:e,r:t,n,shape:s,col:r,s:a,len:o,skip:l}),pn="face",Ty={cogsby:["stud",[10135477,13161180],[16765503],.5,.45,.9,.32],twirl:["sparkle",[16765152,16777215],[16765503],.3,.3,.75,.28],cymbo:["tuft",[12089660,11037228],[15255704],.36,.34,.8,.34],patch:["tuft",[13144152,12091464],[15255704],.55,.4,.9,.4],tubby:["tuft",[9067068,8014380],[15257776],.4,.34,.7,.34],ripple:["tuft",[8016438,6963750],[15257776],.4,.34,.8,.34],jugsy:["tuft",[9071178,8018490],[14731416],.58,.4,.95,.4],croak:["dot",[4892746,3840058],[11067530],.42,.38,.7,.38],riffraff:["tuft",[6974068,5921380],[13154488],.4,.32,.8,.32],chainsy:["sparkle",[12577279,16777215],[16777215],.45,.34,1,.34],scrimp:["dot",[15251604,14198916],[16175280],.42,.34,.9,.34],quill:["tuft",[3828438,2775750],[9090815],.4,.34,.85,.34],bowler:["tuft",[6965818,5913130],[14731432],.5,.4,1,.4],goggles:["tuft",[16752328,15764152],[16777215],.4,.38,.72,.38],puff:["tuft",[14043194,12990506],[16777215],.5,.38,.75,.38],glim:["stud",[15251530,16765503],[16773808],.4,.28,1,.28]};function Ey(){let i={};for(let[e,[t,n,s,r,a,o,l]]of Object.entries(Ty)){let c=t==="tuft"?.7:1;i[e]=[Q("body",[0,o*.55,0],[r*1.05,o*.6,r*.9],220,t,n,[.04,.08],c),Q("body",[r*.3,o*.5,0],[r*.7,o*.55,r*.8],100,t,s,[.04,.07],c),Q("head",[0,0,0],[l*1.05,l*1.05,l*1],110,t,n,[.03,.07],c,pn),Q("body",[0,o*.6,0],[r*1.2,o*.7,r*1.1],40,"sparkle",[16777215,...s],[.02,.04])]}return i}var wy={...Ey(),frosty:[Q("body",[0,.72,0],[.62,.57,.62],80,"flake",[16777215,14677247,12577279],[.04,.09]),Q("body",[0,1.45,0],[.46,.46,.46],50,"flake",[16777215,14677247],[.04,.08]),Q("head",[0,0,0],[.38,.38,.38],40,"flake",[16777215,14677247],[.03,.07],1,pn),Q("body",[0,1,0],[.6,.9,.6],60,"sparkle",[16777215,12577279],[.025,.05])],elf:[Q("body",[0,.95,0],[.46,.5,.46],100,"tuft",[3120708,4174423,2591290],[.05,.08],.5),Q("head",[-.08,.55,0],[.26,.4,.26],60,"tuft",[14035001,15223386],[.05,.08],.5),Q("head",[-.05,.12,0],[.34,.2,.34],40,"tuft",[14250778,15239722],[.05,.09],1.2),Q("body",[0,1.1,0],[.5,.7,.5],40,"sparkle",[16765503,16777215],[.02,.04])],reindeer:[Q("body",[0,.95,0],[.55,.63,.5],220,"tuft",[10185276,9067571,11369291],[.06,.1],1.2),Q("body",[.2,.95,0],[.34,.42,.42],90,"tuft",[15257510,15916212],[.06,.1],1.2),Q("head",[0,0,0],[.42,.38,.36],120,"tuft",[10185276,9067571],[.05,.09],1.1,pn)],mallsanta:[Q("body",[0,.95,0],[.6,.63,.57],130,"tuft",[12854830,13776959,11804198],[.05,.09],.6),Q("head",[.22,-.22,0],[.2,.22,.36],110,"tuft",[15329764,16777215],[.06,.1],1.4),Q("head",[-.05,.3,0],[.4,.15,.4],50,"tuft",[15329764],[.06,.1],1),Q("body",[0,.85,0],[.62,.1,.6],40,"sparkle",[12634328,16777215],[.02,.04])],realsanta:[Q("body",[0,1,0],[.62,.68,.59],170,"tuft",[11866651,12853803,10489623],[.05,.09],.6),Q("head",[.2,-.3,0],[.22,.32,.42],240,"tuft",[16777215,15921906],[.06,.12],1.6),Q("body",[0,.5,0],[.66,.16,.66],70,"tuft",[16777215],[.06,.1],1),Q("body",[0,1,0],[.7,.8,.7],50,"sparkle",[16765503,16774064],[.02,.04])],fatman:[Q("body",[0,1,0],[.86,.78,.82],280,"dot",[15263976,16053492,14211288],[.05,.1]),Q("body",[0,1,0],[.86,.78,.82],110,"dot",[14035001,3120708],[.05,.09]),Q("head",[-.05,.28,0],[.32,.18,.32],70,"tuft",[5913117,6965805],[.05,.09],1.1)],crumb:[Q("body",[0,1,0],[.55,.63,.44],170,"dot",[16777215,16773328],[.02,.05]),Q("body",[0,1,0],[.55,.63,.44],90,"dot",[8014370,9067054],[.03,.06]),Q("head",[0,0,0],[.42,.42,.42],90,"dot",[16777215,16773328,8014370],[.02,.05],1,pn),Q("body",[0,1,0],[.58,.66,.46],50,"sparkle",[16777215],[.02,.04])],nutcracker:[Q("body",[0,1,0],[.5,.52,.36],70,"stud",[16765503,15251456],[.04,.07]),Q("body",[0,1,0],[.5,.52,.36],120,"tuft",[11866651,10489623],[.04,.07],.4),Q("head",[0,0,0],[.31,.31,.3],80,"dot",[9067050,14725240],[.03,.06],1,pn),Q("head",[0,.62,0],[.3,.35,.3],40,"stud",[16765503],[.03,.05])],waddles:[Q("body",[0,.95,0],[.6,.72,.57],210,"tuft",[1776415,2763312,1118484],[.05,.09],.9),Q("body",[.22,.9,0],[.34,.54,.42],120,"tuft",[16777215,15791352],[.05,.09],.9,"back"),Q("head",[0,0,0],[.4,.4,.4],90,"tuft",[1776415,2763312],[.04,.08],.9,pn),Q("body",[0,1,0],[.65,.75,.62],40,"sparkle",[12577279,16777215],[.02,.04])],bruno:[Q("body",[0,1,0],[.89,.85,.85],420,"tuft",[16777215,16054527,15265528],[.07,.12],1.4),Q("head",[.1,0,0],[.5,.5,.5],220,"tuft",[16777215,16054527],[.06,.11],1.3,pn),Q("body",[0,1,0],[.92,.9,.9],70,"sparkle",[16777215,12577279],[.02,.04])],halo:[Q("body",[0,.85,0],[.5,.62,.5],140,"tuft",[16777215,16774877],[.05,.09],.7),Q("body",[0,.9,0],[.55,.7,.55],120,"sparkle",[16765503,16774064,16777215],[.025,.05]),Q("head",[-.06,.15,0],[.4,.28,.4],100,"tuft",[16767334,16770186],[.05,.09],1.2),Q("body",[-.5,1.2,.55],[.1,.55,.45],90,"tuft",[16777215],[.05,.1],1.4),Q("body",[-.5,1.2,-.55],[.1,.55,.45],90,"tuft",[16777215],[.05,.1],1.4)],cinder:[Q("body",[0,.9,0],[.5,.55,.45],130,"flake",[9051179,11020346,7214114],[.05,.09]),Q("head",[0,0,0],[.4,.4,.4],60,"flake",[9051179,11020346],[.04,.07],1,pn),Q("body",[0,.9,0],[.7,.8,.65],50,"sparkle",[16742938,16761856],[.03,.06]),Q("head",[0,.1,0],[.5,.5,.5],30,"sparkle",[16742938,16761856],[.03,.06])],tintin:[Q("body",[0,1,0],[.46,.53,.33],130,"tuft",[2050728,2775744],[.04,.07],.4),Q("body",[0,1,0],[.46,.53,.33],60,"stud",[16765503,15251456],[.03,.06]),Q("head",[0,.6,0],[.3,.3,.3],60,"tuft",[14035001,15223386],[.04,.07],.4),Q("head",[0,0,0],[.36,.36,.36],40,"dot",[15775904,15247504],[.03,.06],1,pn)],flurry:[Q("body",[0,.85,0],[.4,.52,.4],170,"sparkle",[16777215,12577279,14677247],[.025,.055]),Q("body",[0,.85,0],[.42,.52,.42],90,"tuft",[12577279,14677247],[.04,.07],.6),Q("head",[-.05,.12,0],[.36,.27,.36],90,"tuft",[15266559,16777215],[.04,.08],1.2),Q("body",[-.4,1.1,0],[.1,.6,.8],90,"sparkle",[16777215,12577279],[.025,.05])],shelfie:[Q("body",[0,.85,0],[.45,.54,.4],190,"tuft",[14035001,15223386,12590896],[.04,.07],.5),Q("head",[0,0,0],[.42,.42,.42],70,"tuft",[16510688,16777215],[.03,.06],.5,pn),Q("head",[-.1,.62,0],[.3,.45,.3],80,"tuft",[14035001,15223386],[.04,.07],.5),Q("body",[0,1,0],[.5,.7,.45],30,"sparkle",[16777215],[.02,.04])],yule:[Q("body",[0,.95,0],[.75,.65,.58],520,"blade",[14924106,13936698,15780960],[.035,.06],2.4),Q("head",[.2,0,0],[.42,.38,.36],170,"blade",[14924106,13936698],[.03,.055],2,pn),Q("body",[0,.95,0],[.8,.7,.62],60,"sparkle",[16765503,16773280],[.02,.04])],lumi:[Q("body",[0,.9,0],[.5,.55,.43],150,"tuft",[14262374,13144149],[.05,.09],.8),Q("head",[.08,0,0],[.36,.36,.36],80,"tuft",[14262374],[.04,.08],.8,pn),Q("head",[.2,.6,.22],[.12,.12,.12],30,"sparkle",[16765024,16777215],[.025,.05])],fiddle:[Q("body",[0,.7,0],[.6,.55,.6],80,"flake",[16777215,14677247],[.04,.09]),Q("body",[0,1.4,0],[.44,.44,.44],50,"flake",[16777215,14677247],[.04,.08]),Q("body",[.15,1.5,.4],[.2,.08,.2],40,"stud",[13148256,9062943],[.02,.04]),Q("body",[0,1,0],[.62,.9,.6],60,"sparkle",[16777215,14205183],[.025,.05])],molar:[Q("body",[0,.9,0],[.45,.55,.45],110,"tuft",[15661311,16777215],[.04,.07],.5),Q("head",[-.07,.15,0],[.4,.26,.4],70,"tuft",[13201962,14254650],[.04,.08],1.1),Q("head",[-.1,.5,0],[.28,.4,.28],50,"tuft",[14035001],[.04,.07],.5)],nugget:[Q("body",[0,1,0],[.64,.7,.6],120,"tuft",[14035001,11804208],[.05,.08],.5),Q("body",[0,.8,0],[.66,.5,.62],90,"tuft",[3103400,3828416],[.05,.08],.5),Q("head",[.2,-.2,0],[.24,.3,.4],260,"tuft",[11883546,13132840,10109968],[.06,.12],1.6),Q("head",[0,.4,0],[.34,.12,.34],50,"tuft",[8018483],[.05,.09],.8)],daisy:[Q("body",[0,.95,0],[.5,.58,.43],150,"tuft",[13212262,12159574],[.05,.09],.8),Q("head",[.1,0,0],[.35,.35,.35],80,"tuft",[13212262],[.04,.08],.8,pn),Q("head",[-.05,.5,.24],[.1,.1,.1],24,"sparkle",[16773280,16777215],[.025,.05])],pounce:[Q("body",[0,.95,0],[.66,.6,.54],170,"tuft",[15249482,14196794],[.05,.09],.8),Q("head",[.2,0,0],[.5,.5,.5],200,"tuft",[11883546,13132840],[.07,.13],1.4,pn),Q("body",[-.55,1.2,.6],[.12,.6,.55],110,"tuft",[16775920,16777215],[.05,.1],1.4),Q("body",[-.55,1.2,-.6],[.12,.6,.55],110,"tuft",[16775920,16777215],[.05,.1],1.4),Q("body",[0,1,0],[.7,.7,.6],40,"sparkle",[16765503,16777215],[.02,.04])],jester:[Q("body",[0,.4,0],[.52,.36,.46],70,"stud",[16765503,15251456],[.04,.07]),Q("body",[0,1.9,0],[.4,.32,.36],90,"tuft",[3120708,4174423],[.04,.07],.5),Q("head",[0,.6,0],[.3,.3,.3],60,"stud",[16765503,15251456],[.03,.06]),Q("head",[0,0,0],[.38,.38,.38],40,"dot",[16446440,16777215],[.03,.06],1,pn)],dotty:[Q("body",[0,.95,0],[.88,.8,.76],200,"tuft",[10203336,9085112],[.05,.09],.5),Q("body",[0,.95,0],[.9,.82,.78],120,"dot",[16738970,16763210,5949600,8035327],[.05,.1]),Q("head",[0,0,0],[.46,.46,.44],70,"tuft",[10203336],[.04,.08],.5,pn),Q("body",[0,1,0],[.95,.9,.8],40,"sparkle",[16777215,16765152],[.02,.04])],blizzo:[Q("body",[0,1,0],[.88,.84,.8],380,"tuft",[15266040,16054527,14214384],[.07,.12],1.4),Q("head",[.2,0,0],[.48,.48,.48],220,"tuft",[15266040,16054527],[.06,.11],1.3,pn),Q("body",[0,1,0],[.92,.9,.86],60,"sparkle",[12577279,16777215],[.02,.04])],choo:[Q("body",[.2,1,0],[.7,.45,.45],90,"stud",[16765503,15251456,12634328],[.03,.06]),Q("body",[-.7,1.15,0],[.45,.3,.45],70,"dot",[14035001,11804208],[.04,.08]),Q("body",[.35,2.1,0],[.2,.2,.2],60,"sparkle",[16777215,14540253],[.04,.09]),Q("body",[0,.8,0],[1,.3,.5],60,"dot",[2368554,3816002],[.04,.08])],dusty:[Q("body",[0,.95,0],[.7,.6,.54],240,"tuft",[6965818,5913130,8018506],[.06,.1],1.1),Q("body",[-.55,1.1,0],[.5,.35,.45],110,"tuft",[15920351,16777215],[.06,.1],1.3),Q("body",[0,2,0],[.34,.4,.3],60,"tuft",[14209216],[.04,.07],.5),Q("head",[.7,3.3,0],[.17,.17,.17],30,"tuft",[6965818],[.03,.06],.8)],finch:[Q("body",[0,.95,0],[.66,.55,.44],200,"flake",[2799816,3723488,2071210],[.05,.1]),Q("body",[.1,.78,0],[.48,.28,.4],70,"tuft",[16773312],[.04,.07],.6),Q("body",[-.1,1.3,.6],[.1,.4,.4],90,"tuft",[3828448,4881136],[.05,.09],1.2),Q("body",[-.1,1.3,-.6],[.1,.4,.4],90,"tuft",[3828448,4881136],[.05,.09],1.2),Q("body",[0,1,0],[.7,.6,.5],40,"sparkle",[12577279,16777215],[.02,.04])],dolly:[Q("body",[0,.85,0],[.55,.7,.55],170,"tuft",[6990056,5937368],[.04,.08],.5),Q("head",[0,0,0],[.42,.42,.42],90,"tuft",[16179400,15650992],[.03,.06],.5,pn),Q("head",[-.1,.2,0],[.4,.2,.42],120,"tuft",[15245344,15773744],[.04,.08],1.3),Q("body",[0,.5,0],[.62,.1,.62],40,"dot",[16777215],[.04,.07])],sinker:[Q("body",[0,.55,0],[1,.45,.6],100,"stud",[14035001,11804208,12634328],[.03,.06]),Q("body",[-.2,1.3,0],[.4,.35,.35],60,"dot",[16446440],[.04,.07]),Q("body",[0,.3,0],[.9,.3,.6],80,"sparkle",[8048895,16777215],[.03,.06]),Q("body",[0,.5,0],[1,.5,.64],60,"dot",[8048895,10148095],[.03,.06])],tinsel:[Q("body",[0,.95,0],[.5,.58,.45],150,"tuft",[2787922,3316316],[.04,.08],.5),Q("head",[-.08,.52,0],[.3,.38,.3],60,"tuft",[2787922],[.04,.07],.5),Q("body",[.4,1.1,0],[.1,.4,.1],40,"stud",[16765503],[.03,.05]),Q("head",[0,0,0],[.37,.37,.37],40,"dot",[15910560],[.03,.06],1,pn)],stag:[Q("body",[0,1,0],[.66,.68,.56],240,"tuft",[9067052,8014364,10119740],[.06,.1],1.1),Q("body",[.24,.95,0],[.45,.6,.5],100,"tuft",[14729360],[.06,.1],1.1),Q("head",[.12,0,0],[.42,.4,.38],130,"tuft",[9067052,8014364],[.05,.09],1.1,pn),Q("body",[0,.9,0],[.66,.34,.6],60,"tuft",[14035001],[.05,.08],.5)]},Ry=new L(0,1,0);function R0(i,e,t){if(fo.mult<=0)return;let n=new Ui(i.length*7919+i.charCodeAt(0)*31),s=new en,r=new Ve,a=new L,o=new ii;for(let l of wy[i]){let c=Math.floor(l.n*_y(fo.mult));if(c<=0)continue;let u=new Ns(My(l.shape),Sy(l.shape),c);u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1;let m=0,p=0;for(;m<c&&p++<c*12;){if(a.set(n.range(-1,1),n.range(-1,1),n.range(-1,1)),a.lengthSq()<.01||a.lengthSq()>1||(a.normalize(),l.skip==="face"&&a.x>.3&&a.y>-.6&&a.y<.6)||l.skip==="back"&&a.x<.1||l.skip==="front"&&a.x>0)continue;let x=n.range(l.s[0],l.s[1]);if(s.position.set(l.c[0]+a.x*l.r[0],l.c[1]+a.y*l.r[1],l.c[2]+a.z*l.r[2]),l.shape==="tuft"||l.shape==="blade"){let h=new L(a.x/l.r[0],a.y/l.r[1],a.z/l.r[2]).normalize();o.setFromUnitVectors(Ry,h),s.quaternion.copy(o),s.rotateY(n.range(0,6.28)),s.scale.set(x,x*(l.len??1)*.6*n.range(.8,1.3),x),s.position.addScaledVector(h,-x*.15)}else s.quaternion.identity(),s.rotation.set(n.range(0,3),n.range(0,3),0),s.scale.setScalar(x);s.updateMatrix(),u.setMatrixAt(m,s.matrix),u.setColorAt(m,r.setHex(l.col[Math.floor(n.range(0,l.col.length))%l.col.length]).offsetHSL(0,0,n.range(-.04,.04))),m++}u.count=m,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),(l.p==="head"?t:e).add(u)}}var Ie=(i,e,t=32,n=22)=>{let s=new ae(new cn(i,t,n),e);return s.castShadow=!0,s},Yt=(i,e,t,n,s=16)=>{let r=new ae(new fn(i,e,t,s),n);return r.castShadow=!0,r},an=(i,e,t,n=16)=>{let s=new ae(new ln(i,e,n),t);return s.castShadow=!0,s},Nt=(i,e,t,n)=>{let s=new ae(new Ft(i,e,t),n);return s.castShadow=!0,s},Fc=(i,e,t)=>{let n=new ae(new $i(i,e,6,12),t);return n.castShadow=!0,n};function q(i,e=0,t=0,n=0){return i.position.set(e,t,n),i}function Ht(i,e,t=e,n=e){return i.scale.set(e,t,n),i}function Dt(i,e,t,n,s,r,a){let o=new ce;return o.position.set(n,s,r),o.add(q(Fc(e,Math.max(.01,i-e*2),t),0,-i/2,0)),a&&o.add(q(Ie(e*1.25,a,12,8),0,-i+e*.4,0)),o}function Vr(i,e,t,n,s,r=!1){let a=S(16777215,{rough:.3}),o=S(1118481,{rough:.2});for(let l of[-1,1])i.add(q(Ht(Ie(s,a,12,10),.8,1,1),e,t,n*l)),i.add(q(Ie(s*.55,o,10,8),e+s*.45,t,n*l)),r&&i.add(q(Nt(s*.5,s*.9,s*2.2,S(15247754)),e+s*.2,t+s*.7,n*l))}function A0(i){let e=new Set;return i.traverse(t=>{let n=t.material;n&&n.isMeshStandardMaterial&&e.add(n)}),[...e]}function Au(i){let e=new ce,t=new ce,n=new ce,s=new ce;e.add(t),t.add(n),n.add(s);let r=new ce,a=new ce,o=new ce,l=new ce,c=1.7,u,m={},p=S(15910560,{rough:.6}),x=S(14035001,{rough:.7}),h=S(16250866,{rough:.9}),y=S(1776415,{rough:.5}),f=S(16765503,{rough:.3,metal:.8});switch(i){case"frosty":{let T=S(16055295,{rough:.85}),R=S(1381653,{rough:.4}),v=S(7029795);n.add(q(Ht(Ie(.62,T),1,.92,1),0,.72,0)),n.add(q(Ie(.46,T),0,1.45,0)),s.position.set(0,2.05,0),s.add(Ie(.38,T)),Vr(s,.26,.08,.14,.07),s.add(q(an(.06,.4,S(16742938,{rough:.5})),.5,-.02,0).rotateZ(-Math.PI/2));for(let _=0;_<5;_++)s.add(q(Ie(.025,R,6,6),.32,-.16-Math.abs(_-2)*.01,(_-2)*.07));s.add(q(Yt(.3,.3,.05,R),0,.3,0)),s.add(q(Yt(.2,.22,.32,R),0,.5,0)),s.add(q(Yt(.225,.225,.07,x),0,.37,0)),n.add(q(new ae(new Bt(.4,.09,8,20),S(14692657)),0,1.78,0).rotateX(Math.PI/2)),n.add(q(Nt(.12,.5,.1,S(14692657)),-.25,1.55,.3));for(let _=0;_<3;_++)n.add(q(Ie(.06,R,8,8),.45-_*.02,1.22-_*.28,.12));r=new ce,r.position.set(0,1.55,.44),r.add(q(Yt(.035,.035,.75,v,6),0,-.35,0)),r.add(q(Yt(.02,.02,.25,v,6),.1,-.7,0).rotateZ(.7)),a=new ce,a.position.set(0,1.55,-.44),a.add(q(Yt(.035,.035,.75,v,6),0,-.35,0)),a.add(q(Yt(.02,.02,.25,v,6),.1,-.7,0).rotateZ(.7)),o=Dt(.3,.17,T,0,.3,.28),l=Dt(.3,.17,T,0,.3,-.28),c=2.45,u=Ie(.95,T,28,20),u.position.y=.95;break}case"elf":{let T=S(3120708,{rough:.8}),R=S(16777215,{map:Qn(14035001,16777215,2)});n.add(q(Ht(an(.5,.95,T,20),1,1,1),0,.95,0)),n.add(q(Yt(.5,.5,.1,f,20),0,.62,0)),s.position.set(0,1.55,0),s.add(Ie(.36,p)),Vr(s,.28,.05,.14,.08),s.add(q(an(.06,.12,S(15309450)),.38,-.04,0).rotateZ(-Math.PI/2)),s.add(q(Ht(Ie(.08,S(15231594),8,6),.4,1,1),.34,-.17,0));for(let v of[-1,1])s.add(q(Ht(an(.12,.5,p,8),1,1,.5),0,.1,v*.42).rotateX(v*-1.1));s.add(q(an(.38,.8,x,20),-.08,.55,0).rotateZ(.5)),s.add(q(Ie(.1,f,10,8),-.4,.88,0)),s.add(q(new ae(new Bt(.34,.07,8,20),h),0,.28,0).rotateX(Math.PI/2)),r=Dt(.6,.1,T,0,1.05,.5,p),a=Dt(.6,.1,T,0,1.05,-.5,p),o=Dt(.55,.11,R,0,.6,.18,S(7029795)),l=Dt(.55,.11,R,0,.6,-.18,S(7029795)),c=2;break}case"reindeer":{let T=S(10185276,{rough:.8}),R=S(15257510,{rough:.8}),v=S(16722731,{rough:.2,emissive:16720418,ei:1.6});n.add(q(Ht(Ie(.55,T),1,1.15,.9),0,.95,0)),n.add(q(Ht(Ie(.4,R),.7,1,.9),.2,.9,0)),s.position.set(.1,1.85,0),s.add(Ht(Ie(.38,T),1.1,1,.95)),s.add(q(Ht(Ie(.25,R),1.2,.9,.9),.35,-.12,0)),s.add(q(Ie(.12,v,12,10),.62,-.05,0)),Vr(s,.28,.12,.17,.08);let _=S(7031339,{rough:.7});for(let I of[-1,1]){let C=new ce;C.add(q(Yt(.035,.05,.6,_,6),0,.3,0)),C.add(q(Yt(.03,.04,.35,_,6),.16,.5,0).rotateZ(-.9)),C.add(q(Yt(.03,.04,.35,_,6),-.12,.62,0).rotateZ(.8)),C.position.set(-.05,.3,I*.2),C.rotation.x=I*.35,s.add(C),s.add(q(Ht(Ie(.12,T,8,6),.5,1.2,.7),-.12,.28,I*.3))}n.add(q(an(.1,.25,h),-.55,.8,0).rotateZ(Math.PI/2+.2)),r=Dt(.7,.1,T,0,1.25,.5,R),a=Dt(.7,.1,T,0,1.25,-.5,R),o=Dt(.7,.13,T,0,.7,.2,y),l=Dt(.7,.13,T,0,.7,-.2,y),c=2.4;break}case"mallsanta":{let T=S(12854830,{rough:.95}),R=S(15329764,{rough:1}),v=S(12634328,{rough:.2,metal:.9});n.add(q(Ht(Ie(.6,T),1,1.05,.95),0,.95,0)),n.add(q(new ae(new Bt(.58,.07,8,24),y),0,.85,0).rotateX(Math.PI/2)),n.add(q(Nt(.18,.14,.04,f),.55,.85,0)),n.add(q(Nt(.22,.12,.03,h),.45,1.2,.32).rotateY(.4)),n.add(q(new ae(new Bt(.42,.06,8,20),v),0,1.45,0).rotateX(Math.PI/2)),s.position.set(0,1.85,0),s.add(Ie(.36,p)),Vr(s,.28,.06,.14,.08,!0);let _=new ce;for(let I=0;I<7;I++)_.add(q(Ie(.16+I%2*.03,R,8,6),.22,-.2-Math.abs(I-3)*.05,(I-3)*.1));_.rotation.z=.15,s.add(_),s.add(q(an(.35,.65,T,18),-.08,.5,0).rotateZ(.55)),s.add(q(Ie(.1,R,8,6),-.4,.78,0)),s.add(q(new ae(new Bt(.33,.07,8,20),R),0,.25,0).rotateX(Math.PI/2)),s.add(q(Ht(Ie(.16,R,8,6),1,.4,1.8),.3,.1,0)),r=Dt(.6,.12,T,0,1.4,.58,S(16777215)),a=Dt(.6,.12,T,0,1.4,-.58,S(16777215)),o=Dt(.5,.14,y,0,.5,.22,y),l=Dt(.5,.14,y,0,.5,-.22,y),c=2.4;break}case"realsanta":{let T=S(11866651,{rough:.75}),R=S(16777215,{rough:1});n.add(q(Ht(Ie(.62,T),1,1.1,.95),0,1,0)),n.add(q(Yt(.64,.64,.28,R,20),0,.5,0)),n.add(q(Nt(1.1,.14,.3,y),0,.95,0)),n.add(q(Nt(.2,.18,.34,f),.45,.95,0)),n.add(q(Yt(.05,.05,1.2,R,6),.52,1,0));let v=Ie(.45,S(9067051,{rough:.95}));v.position.set(-.55,1.35,0),v.scale.set(.9,1.15,1),n.add(v),m.sack=v,n.add(q(Ie(.08,x,8,6),-.55,1.78,0)),s.position.set(0,2,0),s.add(Ie(.38,p)),Vr(s,.3,.06,.14,.075);let _=new ce;for(let C=0;C<9;C++)_.add(q(Ie(.17+C%3*.03,R,8,6),.2,-.22-Math.abs(C-4)*.07,(C-4)*.085));s.add(_),s.add(q(Ie(.1,S(15310992),8,6),.4,-.02,0)),s.add(q(an(.38,.8,T,18),-.1,.55,0).rotateZ(.55)),s.add(q(Ie(.11,R,8,6),-.45,.88,0)),s.add(q(new ae(new Bt(.34,.08,8,20),R),0,.27,0).rotateX(Math.PI/2)),r=Dt(.7,.14,T,0,1.55,.62,S(16119285)),a=Dt(.7,.14,T,0,1.55,-.62,S(16119285)),o=Dt(.55,.16,S(1315866),0,.55,.25,y),l=Dt(.55,.16,S(1315866),0,.55,-.25,y),c=2.55;let I=new Ut(new kt({map:qt("#ffe9a0"),transparent:!0,opacity:.35,depthWrite:!1,blending:bt}));I.scale.set(3.6,3.6,1),I.position.set(0,1.3,-.3),n.add(I);break}case"fatman":{let T=S(16777215,{map:g0(),rough:.95}),R=S(3825566,{rough:.9});n.add(q(Ht(Ie(.82,T),1.05,.95,1),0,1,0)),n.add(q(Nt(1.4,.12,.2,y),0,.82,.6).rotateY(0)),s.position.set(0,2,0),s.add(Ie(.4,p)),Vr(s,.32,.06,.15,.08),s.add(q(Ht(Ie(.2,S(15771800),10,8),1,.45,1.7),.33,-.16,0)),s.add(q(Ie(.1,S(15310992),8,6),.42,0,0));let v=S(5913117);s.add(q(new ae(new Bt(.36,.035,6,20,Math.PI),v),0,.12,0).rotateY(Math.PI/2));for(let _ of[-1,1])s.add(q(Yt(.02,.03,.4,v,6),-.05,.55,_*.22).rotateX(_*.3)),s.add(q(Yt(.02,.025,.2,v,6),.05,.7,_*.3).rotateZ(-.6)),s.add(q(Ie(.06,S(16722731,{emissive:16720418,ei:1.5}),8,6),-.05,.78,_*.2));r=Dt(.7,.16,T,0,1.45,.82,p),a=Dt(.7,.16,T,0,1.45,-.82,p),o=Dt(.55,.2,R,0,.55,.3,y),l=Dt(.55,.2,R,0,.55,-.3,y),c=2.6;break}default:{let T=S0(i,n,s);r=T.armL,a=T.armR,o=T.legL,l=T.legR,c=T.height,u=T.ball;break}}b0(i,{body:n,head:s,armL:r,armR:a,legL:o,legR:l}),R0(i,n,s),n.add(o,l,r,a),u&&(u.visible=!1,e.add(u));let d={frosty:1.75,elf:1.5,reindeer:1.85,mallsanta:1.75,realsanta:1.95,fatman:1.9,crumb:1.6,nutcracker:1.9,waddles:1.5,bruno:1.95,halo:1.6,cinder:1.55,tintin:1.8,flurry:1.5,shelfie:1.35,yule:1.7,lumi:1.8,fiddle:1.9,molar:1.55,nugget:1.9,daisy:1.9,pounce:2,jester:2.1,dotty:2.1,blizzo:2.1,choo:1.7,dusty:2.4,finch:1.6,dolly:1.7,sinker:1.8,tinsel:1.7,stag:2,cogsby:1.9,twirl:1.6,cymbo:1.6,patch:1.7,tubby:1.5,ripple:1.6,jugsy:1.8,croak:1.5,riffraff:1.6,chainsy:1.9,scrimp:1.7,quill:1.7,bowler:1.9,goggles:1.5,puff:1.5,glim:1.9},g=d[i]/c;e.scale.setScalar(g);let b=c*.4;t.position.y=b,n.position.y=-b,e.userData.center=b;let M=A0(e);return{root:e,spin:t,body:n,head:s,armL:r,armR:a,legL:o,legR:l,mats:M,height:d[i],ball:u,extras:m}}function Oc(i,e){let{anim:t,t:n}=e,s=Math.min(1,Math.abs(e.vx)/6);i.spin.rotation.set(0,0,0),i.body.rotation.set(0,0,0),i.body.scale.set(1,1,1),i.head.rotation.set(0,0,0),i.armL.rotation.set(0,0,0),i.armR.rotation.set(0,0,0),i.legL.rotation.set(0,0,0),i.legR.rotation.set(0,0,0);let r=i.root.userData.center;i.spin.position.y=r,i.body.position.y=-r,i.body.visible=!0,i.ball&&(i.ball.visible=!1);let a=1,o=1;switch(t){case"run":{let c=n*13*(.6+.4*s);i.legL.rotation.z=Math.sin(c)*.95,i.legR.rotation.z=-Math.sin(c)*.95,i.armL.rotation.z=-Math.sin(c)*.8,i.armR.rotation.z=Math.sin(c)*.8,i.body.rotation.z=-.14,i.body.position.y=-r+Math.abs(Math.sin(c))*.1,i.head.rotation.z=.1;break}case"idle":i.body.position.y=-r,o=1+Math.sin(n*2.2)*.02,a=1-Math.sin(n*2.2)*.012,i.armL.rotation.z=.08+Math.sin(n*2)*.04,i.armR.rotation.z=-.08-Math.sin(n*2)*.04,i.head.rotation.z=Math.sin(n*1.3)*.05;break;case"jump":i.body.position.y=-r,i.legL.rotation.z=.7,i.legR.rotation.z=-.45,i.armL.rotation.z=2.3,i.armR.rotation.z=2.5,o=1.1,a=.93,i.body.rotation.z=-.05;break;case"fall":i.body.position.y=-r,i.legL.rotation.z=.25,i.legR.rotation.z=-.35,i.armL.rotation.z=2.7,i.armR.rotation.z=-2.7,i.armR.rotation.x=.3,o=1.05;break;case"glide":i.body.position.y=-r,i.armL.rotation.z=1.5,i.armR.rotation.z=-1.5,i.armL.rotation.x=1.4,i.armR.rotation.x=-1.4,i.body.rotation.z=-.35,i.legL.rotation.z=.5,i.legR.rotation.z=.5;break;case"roll":case"flight":case"cannon":case"dash":{i.body.position.y=-r,t==="dash"?(i.body.rotation.z=-1.2,i.legL.rotation.z=-.5,i.legR.rotation.z=-.9,i.armL.rotation.z=2.8,i.armR.rotation.z=2.8,i.armL.rotation.x=.4,o=1):(i.spin.rotation.z=-n*18*(t==="roll"?1:.35),i.legL.rotation.z=1.6,i.legR.rotation.z=1.6,i.armL.rotation.z=1.6,i.armR.rotation.z=1.6,a=o=.78,t==="roll"&&(i.body.position.y=-r*.78,i.spin.position.y=r*.78));break}case"snow":i.body.visible=!1,i.ball?(i.ball.visible=!0,i.ball.rotation.z=-n*14,i.spin.rotation.z=0):(i.spin.rotation.z=-n*20,a=o=.8,i.body.visible=!0,i.body.position.y=-r*.8,i.spin.position.y=r*.8);break;case"pound":i.body.position.y=-r,a=.82,o=1.3,i.armL.rotation.z=3,i.armR.rotation.z=3,i.legL.rotation.z=.2,i.legR.rotation.z=-.2;break;case"spin":i.body.position.y=-r,i.body.rotation.y=-n*26,i.armL.rotation.z=1.6,i.armR.rotation.z=-1.6;break;case"hook":i.body.position.y=-r,i.body.rotation.z=-.5,i.armL.rotation.z=3,i.armR.rotation.z=2.8;break;case"hurt":i.body.position.y=-r,i.body.rotation.z=.5,i.armL.rotation.z=2.4,i.armR.rotation.z=2.4,i.legL.rotation.z=-.5;break;case"win":i.body.position.y=-r+Math.abs(Math.sin(n*6))*.3,i.armL.rotation.z=2.9+Math.sin(n*12)*.25,i.armR.rotation.z=2.9-Math.sin(n*12)*.25,i.legL.rotation.z=Math.sin(n*6)*.3,i.legR.rotation.z=-Math.sin(n*6)*.3,i.head.rotation.z=Math.sin(n*6)*.15;break;case"dead":i.body.position.y=-r,i.spin.rotation.z=n*8,i.armL.rotation.z=2.5,i.armR.rotation.z=2.5;break}o*=1-e.squash*.28,a*=1+e.squash*.22,i.body.scale.set(a,o,a);let l=e.invuln>0&&Math.floor(e.invuln*14)%2===0;for(let c of i.mats)c.emissive.setHex(l?16724016:c.userData.baseEmissive??0),l?c.emissiveIntensity=.9:c.emissiveIntensity=c.userData.baseEI??c.emissiveIntensity}function C0(i){for(let e of i.mats)e.userData.baseEmissive=e.emissive.getHex(),e.userData.baseEI=e.emissiveIntensity}function P0(i){let e=new ce,t=new ce;e.add(t);let n=[],s=S(16724016,{emissive:16720384,ei:1.8}),r=S(16777215,{rough:.3}),a=(o,l,c,u,m)=>{for(let p of[-1,1])o.add(q(Ie(m,r,10,8),l,c,u*p)),o.add(q(Ie(m*.5,S(1118481),8,6),l+m*.5,c-m*.1,u*p*1.05)),o.add(q(Nt(m*2.6,m*.5,m*.8,S(1118481)),l+.02,c+m*1.1,u*p).rotateZ(p*.5))};switch(i){case"coal":{let o=S(1908002,{rough:.35,metal:.15,flat:!0});t.add(q(new ae(new Zi(.55,1),o),0,.55,0)),t.children[0].castShadow=!0;let l=new ce;l.position.set(.1,.62,0),a(l,.4,.05,.2,.1),t.add(l);let c=Dt(.2,.09,o,0,.2,.25),u=Dt(.2,.09,o,0,.2,-.25);t.add(c,u),n.push(c,u),t.add(q(Ie(.1,s,8,6),-.2,.9,.1));break}case"nut":{let o=S(12658477,{rough:.5}),l=S(2051745,{rough:.5}),c=S(16765503,{rough:.3,metal:.8}),u=S(15913124);t.add(q(Nt(.7,.8,.5,o),0,.75,0)),t.add(q(Nt(.74,.1,.54,c),0,.55,0));let m=new ce;m.position.set(0,1.35,0),m.add(Ie(.3,u)),m.add(q(Yt(.28,.3,.6,l,12),0,.42,0)),m.add(q(Ie(.08,c,8,6),0,.78,0)),m.add(q(Nt(.3,.2,.34,S(16777215)),.28,-.22,0)),a(m,.25,.05,.12,.07),t.add(m),n.push(m);let p=Dt(.6,.1,l,0,.3,.2),x=Dt(.6,.1,l,0,.3,-.2);t.add(p,x),n.push(p,x);let h=new ae(new fn(.4,.4,.08,16),S(12634328,{rough:.2,metal:.9}));h.rotation.x=Math.PI/2,h.position.set(.3,.8,.45),h.castShadow=!0,t.add(h);break}case"gremlin":{let o=S(12576511,{rough:.8});t.add(q(Ie(.5,o),0,.5,0));let l=new ce;l.position.set(0,.55,0),a(l,.38,.05,.17,.1),t.add(l);for(let m of[-1,1])t.add(q(an(.1,.4,o,6),-.1,.95,m*.28).rotateX(m*-.4));t.add(q(Nt(.4,.06,.2,S(2239044)),.4,.3,0));let c=Dt(.2,.08,o,0,.15,.2),u=Dt(.2,.08,o,0,.15,-.2);t.add(c,u),n.push(c,u);break}case"drone":{let o=S(14692657,{rough:.35,metal:.4}),l=S(14540253,{rough:.3,metal:.8});t.add(q(Ht(Ie(.5,o),1.2,.8,1),0,.45,0)),t.add(q(an(.15,.7,o,8),-.6,.5,0).rotateZ(Math.PI/2)),t.add(q(Yt(.04,.04,.3,l,6),0,.95,0));let c=new ce;c.position.y=1.12,c.add(Nt(1.7,.04,.12,l)),c.add(Nt(.12,.04,1.7,l)),t.add(c),n.push(c);let u=new ce;u.position.set(.3,.5,0),a(u,.4,0,.18,.1),t.add(u),t.add(q(Ie(.08,s,8,6),.1,.1,0));break}case"hog":{let o=S(8014806,{rough:.4,flat:!0}),l=S(16769162,{rough:.3,metal:.6});t.add(q(Ht(Ie(.55,o),1.1,.9,1),0,.55,0));for(let p=0;p<16;p++){let x=p/16*Math.PI*1.2-.1,h=an(.07,.4,l,5);h.position.set(Math.cos(x+1.9)*.5,.55+Math.sin(x+1.9)*.5,(p%2-.5)*.5),h.rotation.z=x+1.9-Math.PI/2,t.add(h)}let c=new ce;c.position.set(.1,.55,0),a(c,.5,0,.18,.09),t.add(c),t.add(q(Ie(.1,S(1118481),8,6),.68,-.08,0));let u=Dt(.2,.08,o,0,.2,.25),m=Dt(.2,.08,o,0,.2,-.25);t.add(u,m),n.push(u,m);break}}return{root:e,inner:t,parts:n}}function I0(i){let e=new ce,t=new ce;e.add(t);let n=[],s=[],r=S(16777215,{rough:.3}),a=S(1118481,{rough:.3}),o=(u,m,p,x,h)=>{for(let y of[-1,1]){u.add(q(Ie(h,r,14,10),m,p,x*y));let f=q(Ie(h*.55,a,10,8),m+h*.55,p,x*y);u.add(f),s.push(f),u.add(q(Nt(h*2.8,h*.6,h*.9,a),m,p+h*1.3,x*y).rotateZ(y*.45))}};switch(i){case"gumdrop":{let u=S(15014238,{rough:.15,metal:.1,emissive:5570584,ei:.5,opacity:.92}),m=S(16777215,{rough:1});t.add(q(Ht(Ie(1.7,u,32,24),1,.95,.95),0,1.6,0));for(let x=0;x<60;x++){let h=Math.random()*Math.PI*2,y=Math.random()*1.2,f=q(Ie(.05,m,4,4),Math.cos(h)*Math.sin(y+.3)*1.65,1.6+Math.cos(y+.3)*1.55,Math.sin(h)*Math.sin(y+.3)*1.5);t.add(f)}let p=new ce;p.position.set(0,1.9,0),o(p,1.45,.1,.55,.32),p.add(q(Ht(Ie(.6,a,12,8),.4,.55,1.2),1.62,-.55,0)),t.add(p);for(let x of[-1,1]){let h=new ce;h.position.set(0,1.5,x*1.55),h.add(q(Ie(.38,u,14,10),0,-.4,0)),t.add(h),n.push(h)}t.add(q(Ie(.5,u,12,8),-.7,.35,.8)),t.add(q(Ie(.5,u,12,8),-.7,.35,-.8));break}case"icicle":{let u=S(10479871,{rough:.1,metal:.2,emissive:2263210,ei:.6,opacity:.88}),m=S(13227750,{rough:.25,metal:.9});t.add(q(Ht(an(1.5,3,u,8),1,1,.9),0,1.7,0).rotateZ(Math.PI)),t.add(q(Ie(.9,u,16,12),0,3,0)),t.add(q(an(.55,1.4,m,8),0,4.2,0));for(let x=0;x<7;x++){let h=an(.22,1.1+x%3*.3,u,6);h.position.set(Math.cos(x)*1.3,2.5,Math.sin(x)*.9),h.rotation.z=Math.cos(x)*.6,t.add(h)}let p=new ce;p.position.set(0,3,0),o(p,.72,.05,.3,.2),t.add(p);for(let x of[-1,1]){let h=new ce;h.position.set(0,2.2,x*1.2),h.add(q(an(.28,1.6,m,6),0,-.8,0).rotateZ(Math.PI)),t.add(h),n.push(h)}break}case"gingerbrute":{let u=S(11887901,{rough:.85}),m=S(16777215,{rough:.5});t.add(q(Ht(Ie(1.4,u,20,14),1,1.2,.55),0,2,0)),t.add(q(Ie(.95,u,20,14),0,3.3,0)),[0,1,2].forEach(x=>t.add(q(Ie(.12,S([14692657,3120708,1867478][x]),8,6),1.3*.6,2.5-x*.55,.78)));let p=new ce;p.position.set(0,3.35,0),o(p,.82,.1,.34,.2),p.add(q(Nt(.08,.5,.9,m),.9,-.4,0).rotateX(Math.PI/2).rotateZ(0)),t.add(p);for(let x of[-1,1]){let h=new ce;h.position.set(0,2.7,x*1.2),h.add(q(Ht(Ie(.4,u,12,8),1,2.2,1),0,-.9,0)),h.add(q(new ae(new Bt(.4,.07,6,12),m),0,-.4,0).rotateX(Math.PI/2)),t.add(h),n.push(h);let y=new ce;y.position.set(0,.9,x*.55),y.add(q(Ht(Ie(.45,u,12,8),1,2.1,1),0,-.4,0)),t.add(y)}t.add(q(Ie(.2,S(16733440,{emissive:16724736,ei:2}),8,6),1.1,.9,0));break}case"mannequin":{let u=S(15854820,{rough:.3}),m=S(2830187,{rough:.6}),p=S(14692657);t.add(q(Ht(Ie(1.1,m,20,14),1,1.5,.75),0,2.3,0)),t.add(q(Nt(.3,1.2,.1,p),.9,2.3,.05)),t.add(q(Ie(.7,u,18,14),0,4,0)),t.add(q(Nt(.5,.3,.5,u),0,3.4,0));let x=new ce;x.position.set(0,4.05,0),x.add(q(Nt(.1,.22,.9,S(1118481,{rough:.1})),.62,.08,0)),t.add(x),t.add(q(Nt(.5,.35,.04,S(16769162)),.75,2.9,.62).rotateY(.3));for(let h of[-1,1]){let y=new ce;y.position.set(0,3,h*1.15),y.add(q(Fc(.22,1.8,m),0,-1,0)),y.add(q(Ie(.28,u,10,8),0,-2,0)),t.add(y),n.push(y);let f=new ce;f.position.set(0,1.3,h*.5),f.add(q(Fc(.3,1.1,S(1776964)),0,-.6,0)),t.add(f)}break}case"king":{let u=S(3968331,{rough:1}),m=S(2310187,{rough:1}),p=S(1710618,{rough:.3,metal:.3}),x=S(7999263,{rough:.8,side:Sn});t.add(q(Ht(Ie(1.7,u,24,16),1,1.2,1),0,2.2,0)),t.add(q(Ie(1.05,u,20,14),.2,4.2,0)),t.add(q(Nt(.15,3.2,3.2,x),-1.3,2.6,0).rotateZ(.1));for(let y=0;y<28;y++){let f=y*2.4,d=an(.18,.7,m,5);d.position.set(Math.cos(f)*1.5,1.2+y%7*.55,Math.sin(f)*1.4),d.rotation.z=Math.cos(f)*-1.1,t.add(d)}let h=new ce;h.position.set(.2,4.25,0),o(h,.9,.12,.4,.22),h.add(q(Ht(Ie(.5,S(1118481),12,8),.35,.5,1.3),1,-.4,0));for(let y of[-1,1])h.add(q(an(.14,.5,r,6),.95,-.55,y*.28).rotateZ(Math.PI));t.add(h);for(let y=0;y<5;y++)t.add(q(an(.22,.75,p,5),.2+Math.cos(y*1.26)*.7,5.35,Math.sin(y*1.26)*.7));t.add(q(new ae(new Bt(.75,.12,8,18),p),.2,5.05,0).rotateX(Math.PI/2)),t.add(q(Ie(.14,S(16722731,{emissive:16720418,ei:2}),8,6),.9,5.1,0));for(let y of[-1,1]){let f=new ce;f.position.set(0,3.2,y*1.7),f.add(q(Fc(.4,1.6,u),0,-1.1,0)),f.add(q(Ie(.5,m,10,8),0,-2,0)),t.add(f),n.push(f)}break}}let l=new ce,c=S(16765503,{emissive:16755200,ei:1.5});for(let u=0;u<4;u++)l.add(q(Ie(.2,c,6,6),Math.cos(u*1.57)*1.2,0,Math.sin(u*1.57)*1.2));return e.add(l),t.traverse(u=>{u.castShadow=!0}),{root:e,body:t,arms:n,stars:l,eyes:s,mats:A0(e)}}var wu=null;function L0(){if(!wu){let e=[];for(let t=0;t<=10;t++)e.push(new L(0,-.28+t*.056,0));for(let t=1;t<=10;t++){let n=t/10*Math.PI;e.push(new L(Math.sin(n)*.16,.28+(1-Math.cos(n))*.1,0))}wu=new Ba(new Rr(e),40,.055,8,!1)}let i=new ae(wu,S(16777215,{map:Qn(15214652,16777215,3),rough:.35,emissive:5574929,ei:.9}));return i.castShadow=!1,i.rotation.z=-.2,i.scale.setScalar(1.7),i}function k0(){let i=new ce,e=S(16765503,{rough:.12,metal:1,emissive:11167232,ei:.7});i.add(Ie(.42,e,24,16)),i.add(q(Yt(.12,.14,.14,S(12634328,{metal:1,rough:.2})),0,.46,0)),i.add(q(new ae(new Bt(.08,.025,6,12),e),0,.6,0)),i.add(q(new ae(new Bt(.43,.035,6,24),S(16726891,{emissive:16720469,ei:.8})),0,0,0));let t=new Ut(new kt({map:qt("#ffd23f"),transparent:!0,opacity:.7,depthWrite:!1,blending:bt}));return t.scale.set(2.2,2.2,1),i.add(t),i}function D0(i){let e=new ce,t="MERRY"[i],n=m0(t,[14826299,3120708,1867478,15239436,10237621][i]),s=new ae(new Ft(.85,.85,.22),[S(16765503),S(16765503),S(16765503),S(16765503),S(16777215,{map:n,emissive:2236962,ei:.5}),S(16777215,{map:n,emissive:2236962,ei:.5})]);e.add(s);let r=new Ut(new kt({map:qt("#ffffff"),transparent:!0,opacity:.45,depthWrite:!1,blending:bt}));return r.scale.set(2,2,1),e.add(r),e}function N0(){let i=new ce,e=new Fs;e.moveTo(0,-.3),e.bezierCurveTo(-.55,.05,-.35,.5,0,.2),e.bezierCurveTo(.35,.5,.55,.05,0,-.3);let t=new ae(new Cr(e,{depth:.18,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),S(16726876,{rough:.25,emissive:11145523,ei:.8}));return t.position.z=-.09,i.add(t),i}function U0(){let i=new ce,e=new Fs;for(let t=0;t<10;t++){let n=t%2?.2:.48,s=t/10*Math.PI*2+Math.PI/2;t?e.lineTo(Math.cos(s)*n,Math.sin(s)*n):e.moveTo(Math.cos(s)*n,Math.sin(s)*n)}return i.add(q(new ae(new Cr(e,{depth:.14,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),S(16765503,{rough:.2,metal:.8,emissive:11171584,ei:.9})),0,0,-.07)),i}function F0(){let i=new ce,e=[];for(let s=0;s<=12;s++){let r=s/12;e.push(new re(.15+Math.pow(r,1.8)*.9+(r>.9?.12:0),r*1.2))}let t=new ae(new Fa(e,28),S(16765503,{rough:.15,metal:1,emissive:11171584,ei:1,side:Sn}));t.rotation.x=Math.PI,t.position.y=1.3,i.add(t),i.add(q(Ie(.17,S(16765503,{metal:1,rough:.2}),12,10),0,.1,0)),i.add(q(new ae(new Bt(.2,.05,8,14),S(16726876)),0,1.45,0));let n=new Ut(new kt({map:qt("#ffe08a"),transparent:!0,opacity:.9,depthWrite:!1,blending:bt}));return n.scale.set(5,5,1),n.position.y=.7,i.add(n),i}function O0(){let i=new ce,e=S(12658477,{rough:.5}),t=S(16765503,{rough:.3,metal:.4});return i.add(q(Nt(1.1,1.1,1.1,e),0,.55,0)),i.add(q(Nt(.18,1.14,1.14,t),0,.55,0)),i.add(q(Nt(1.14,.18,1.14,t),0,.55,0)),i.add(q(Nt(1.14,1.14,.18,t),0,.55,0)),i.add(q(Ht(Ie(.22,t,10,8),1.4,.8,.8),.18,1.2,0)),i.add(q(Ht(Ie(.22,t,10,8),1.4,.8,.8),-.18,1.2,0)),i}function B0(){let i=new ce,e=S(2895674,{rough:.4,metal:.7});i.add(q(Yt(.07,.09,2.6,e,8),0,1.3,0)),i.add(q(Yt(.3,.2,.12,e,8),0,2.6,0));let t=q(Ie(.28,S(16769162,{emissive:16755234,ei:.2,opacity:.95}),14,10),0,2.9,0);t.name="lamp",i.add(t),i.add(q(an(.35,.3,e,8),0,3.25,0));let n=new Ut(new kt({map:qt("#ffcc66"),transparent:!0,opacity:0,depthWrite:!1,blending:bt}));return n.scale.set(4,4,1),n.position.y=2.9,n.name="glow",i.add(n),i}function H0(){let i=new ce,e=new ce,t=S(12658477,{rough:.4,metal:.3}),n=S(16765503,{rough:.3,metal:.8});e.position.y=.7;let s=Yt(.55,.7,1.8,t,20);s.rotation.z=-Math.PI/2,s.position.x=.4,e.add(s);let r=new ae(new Bt(.62,.12,8,20),n);r.rotation.y=Math.PI/2,r.position.x=1.3,e.add(r),e.add(q(new ae(new Us(.5,20),S(328965)),1.32,0,0).rotateY(Math.PI/2)),i.add(e),i.add(q(Yt(.7,.95,.5,S(4935516,{rough:.5,metal:.6}),16),0,.25,0));for(let a of[-1,1]){let o=Yt(.4,.4,.15,n,14);o.rotation.x=Math.PI/2,o.position.set(0,.4,a*.72),i.add(o)}return{root:i,barrel:e}}function z0(){let i=new ce,e=S(16777215,{map:Qn(15214652,16777215,2),rough:.3});i.add(q(new ae(new Bt(.45,.1,10,24,Math.PI*1.5),e),0,0,0)),i.add(q(Yt(.1,.1,.7,e,8),.45,.35,0));let t=new Ut(new kt({map:qt("#ff8fa3"),transparent:!0,opacity:.6,depthWrite:!1,blending:bt}));return t.scale.set(2.4,2.4,1),i.add(t),i}function G0(i){let e=new ce,t=S(16777215,{map:Qn(15214652,16777215,1),rough:.35}),n=Math.max(2,Math.round(i/.55));for(let s=0;s<n;s++){let r=an(.28,.95,t,8);r.position.set(-i/2+(s+.5)*(i/n),.42,(s%2-.5)*.7),e.add(r);let a=an(.26,.85,t,8);a.position.set(-i/2+(s+.5)*(i/n),.38,(s%2?.7:-.7)*.5+.4),e.add(a)}return e}function V0(i){let e=new ce,t=S(16742938,{emissive:16733440,ei:2.4,opacity:.9,rough:.2});for(let s=0;s<3;s++){let r=an(.5-s*.12,i*(1-s*.18),t,10);r.position.y=i*(1-s*.18)/2,r.name="flame",e.add(r)}e.add(q(Yt(.45,.55,.3,S(2895674,{metal:.7,rough:.4}),10),0,.1,0));let n=new Ut(new kt({map:qt("#ff8833"),transparent:!0,opacity:.8,depthWrite:!1,blending:bt}));return n.scale.set(4,5,1),n.position.y=i/2,e.add(n),e}function W0(){let i=new ce,e=S(12658477,{rough:.4}),t=S(16765503,{rough:.25,metal:.8,emissive:6702080,ei:.5}),n=S(3120708,{rough:.5});i.add(q(Nt(2.8,2.6,2.6,e),0,1.3,0)),i.add(q(Nt(.5,2.7,2.7,t),0,1.3,0)),i.add(q(Nt(2.9,.5,2.7,t),0,1.3,0)),i.add(q(Nt(3,.5,2.8,n),0,2.7,0));let s=q(new ae(new Oa(.5,.17,60,8,2,3),t),0,3.4,0);s.name="bow",i.add(s);let r=new Ut(new kt({map:qt("#ffe08a"),transparent:!0,opacity:.6,depthWrite:!1,blending:bt}));r.scale.set(9,9,1),r.position.y=2,i.add(r);for(let a of[-1,1])i.add(q(Yt(.12,.14,4.6,S(16777215,{map:Qn(15214652,16777215,3)}),8),a*2.6,2.3,0));return i.add(q(Nt(5.4,.5,.4,S(16777215,{map:Qn(15214652,16777215,6)})),0,4.7,0)),i}function X0(){return S(16777215,{map:x0(),emissive:16723322,ei:.3,rough:.4})}function q0(){return S(16777215,{map:Dc(9071173),rough:.9})}var Ru={};function Y0(i){if(!Ru[i]){let e=Au(i);Ru[i]=e.root.scale.x}return Ru[i]}var Xn=["frosty","elf","reindeer","mallsanta","realsanta","fatman","crumb","nutcracker","waddles","bruno","halo","cinder","tintin","flurry","shelfie","yule","lumi","fiddle","molar","nugget","daisy","pounce","jester","dotty","blizzo","choo","dusty","finch","dolly","sinker","tinsel","stag","cogsby","twirl","cymbo","patch","tubby","ripple","jugsy","croak","riffraff","chainsy","scrimp","quill","bowler","goggles","puff","glim"],$t={frosty:{id:"frosty",name:"Frosty",title:"The Snowman",blurb:"Round, rolling and unstoppable. Becomes a giant snowball.",special:"Snowball: a long, invincible roll you can steer",passive:"Melts in hot zones",partnerPerk:"Rolls last 35% longer",speed:8,jumpV:15,gravity:38,rollSpeed:14,rollTime:.55,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.4,w:1.1,h:1.7,kind:"roll",spT:1.3,spS:16,spCd:2.2,perk:{roll:1.35}},elf:{id:"elf",name:"Pip the Elf",title:"Workshop Acrobat",blurb:"Tiny and nimble with a double jump and a candy-cane hook.",special:"Candy Hook: swing to a hook anchor, or air-dash",passive:"Double jump",partnerPerk:"Jumps 8% higher",speed:8.4,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.2,w:.8,h:1.45,kind:"hook",spT:.28,spS:17,spCd:.9,perk:{jump:1.08}},reindeer:{id:"reindeer",name:"Rudy",title:"The Reindeer",blurb:"Fastest on the team. Antler charge and a glide.",special:"Antler Charge: a smashing dash",passive:"Hold jump to glide",partnerPerk:"10% faster running",speed:9.4,jumpV:15,gravity:38,rollSpeed:15,rollTime:.5,doubleJump:!1,glide:!0,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.4,w:1,h:1.8,kind:"dash",spT:.5,spS:19,spCd:1.1,perk:{speed:1.1}},mallsanta:{id:"mallsanta",name:"Mall Santa",title:"Seasonal Employee",blurb:"Tired, tinselled, and bouncy. Throws gift boxes.",special:"Gift Toss: throw a gift that breaks crates and foes",passive:"Bounces 25% higher off foes",partnerPerk:"Candy magnet",speed:7.8,jumpV:15,gravity:38,rollSpeed:13.5,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.25,knockResist:!1,poundRadius:2.4,w:1.1,h:1.7,kind:"throw",spT:0,spS:14,spCd:.5,perk:{magnet:4}},realsanta:{id:"realsanta",name:"Santa Claus",title:"The Real Deal",blurb:"Majestic and a little floaty. Sack-swing bell spin.",special:"Bell Spin: a hovering spin attack",passive:"Floaty fall",partnerPerk:"+50% safety time after a hit",speed:8.2,jumpV:15.2,gravity:33,rollSpeed:14,rollTime:.55,doubleJump:!1,glide:!1,floaty:!0,bounceMul:1,knockResist:!1,poundRadius:2.6,w:1.2,h:1.9,kind:"spin",spT:.5,spS:0,spCd:1,perk:{invuln:1.5}},fatman:{id:"fatman",name:"Big Jolly",title:"The Fat Man",blurb:"The heaviest hitter. Belly quake breaks floors.",special:"Belly Quake: a huge shockwave",passive:"Cannot be knocked back",partnerPerk:"Bigger ground pound",speed:7.4,jumpV:14.6,gravity:42,rollSpeed:13,rollTime:.6,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!0,poundRadius:4,w:1.5,h:1.8,kind:"quake",spT:0,spS:4.6,spCd:1.3,perk:{poundMul:1.4}},crumb:{id:"crumb",name:"Crumb",title:"Gingerbread Runner",blurb:"A cookie on the run. Fastest feet, crunchiest dash.",special:"Sugar Sprint: a short, quick dash",passive:"Extra fast",partnerPerk:"6% faster running",speed:10.2,jumpV:14.4,gravity:38,rollSpeed:15.5,rollTime:.45,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.2,w:.9,h:1.6,kind:"dash",spT:.3,spS:20,spCd:.7,perk:{speed:1.06}},nutcracker:{id:"nutcracker",name:"Colonel Crack",title:"The Nutcracker",blurb:"Stiff, proud and tough as oak. Cracks foes with a jaw-snap shockwave.",special:"Crack Shot: a hard shockwave in front of you",passive:"Cannot be knocked back",partnerPerk:"Bigger ground pound",speed:7.6,jumpV:14.8,gravity:40,rollSpeed:13,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!0,poundRadius:3,w:1,h:1.9,kind:"blast",spT:0,spS:3.4,spCd:.9,perk:{poundMul:1.25}},waddles:{id:"waddles",name:"Waddles",title:"The Penguin",blurb:"Belly-slides across the ice and flaps to glide.",special:"Belly Slide: a long, invincible slide",passive:"Hold jump to flap and glide",partnerPerk:"Rolls last 20% longer",speed:8.6,jumpV:14.8,gravity:38,rollSpeed:15,rollTime:.5,doubleJump:!1,glide:!0,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.2,w:1,h:1.5,kind:"roll",spT:1,spS:17,spCd:1.8,perk:{roll:1.2}},bruno:{id:"bruno",name:"Bruno",title:"The Polar Bear",blurb:"A friendly mountain of fluff. Heavy landings flatten foes.",special:"Paw Slam: a huge shockwave",passive:"Cannot be knocked back",partnerPerk:"Bigger ground pound",speed:7.2,jumpV:14.4,gravity:43,rollSpeed:12.5,rollTime:.6,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!0,poundRadius:3.8,w:1.5,h:1.9,kind:"quake",spT:0,spS:5,spCd:1.4,perk:{poundMul:1.35}},halo:{id:"halo",name:"Halo",title:"The Little Angel",blurb:"Floats gently and double-jumps on tiny wings.",special:"Halo Spin: a hovering spin attack",passive:"Double jump and floaty fall",partnerPerk:"Jumps 6% higher and 25% longer safety after a hit",speed:8,jumpV:15,gravity:31,rollSpeed:13.5,rollTime:.5,doubleJump:!0,glide:!1,floaty:!0,bounceMul:1,knockResist:!1,poundRadius:2.2,w:.9,h:1.6,kind:"spin",spT:.55,spS:0,spCd:.9,perk:{jump:1.06,invuln:1.25}},cinder:{id:"cinder",name:"Cinder",title:"The Mischief Imp",blurb:"Quick, sneaky and hot-tempered. Double jump and a fiery dash.",special:"Ember Dash: a fast dash that smashes foes",passive:"Double jump",partnerPerk:"8% faster running",speed:9,jumpV:14.2,gravity:39,rollSpeed:15,rollTime:.45,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.2,w:.85,h:1.55,kind:"dash",spT:.4,spS:21,spCd:1,perk:{speed:1.08}},tintin:{id:"tintin",name:"Private Tin",title:"The Toy Soldier",blurb:"Marches straight and fires toy drums rapidly.",special:"Drum Roll: throw a bouncing toy drum, quick recharge",passive:"Bounces 15% higher off foes",partnerPerk:"Candy magnet",speed:8,jumpV:15,gravity:38,rollSpeed:13.5,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.15,knockResist:!1,poundRadius:2.4,w:1,h:1.8,kind:"throw",spT:0,spS:16,spCd:.3,perk:{magnet:3}},flurry:{id:"flurry",name:"Flurry",title:"The Snow Fairy",blurb:"Light as a snowflake. Glides, floats and blinks forward.",special:"Snow Blink: a very quick forward dash",passive:"Hold jump to glide, floaty fall",partnerPerk:"Jumps 10% higher",speed:8.4,jumpV:15.6,gravity:32,rollSpeed:14,rollTime:.45,doubleJump:!1,glide:!0,floaty:!0,bounceMul:1,knockResist:!1,poundRadius:2,w:.8,h:1.5,kind:"dash",spT:.2,spS:24,spCd:.6,perk:{jump:1.1}},shelfie:{id:"shelfie",name:"Shelfie",title:"The Elf on the Shelf",blurb:"Watches everything. Tiny, springy and great with hooks.",special:"Spy Hook: swing to a hook anchor, or air-dash",passive:"Double jump",partnerPerk:"Jumps 8% higher",speed:8.8,jumpV:15.4,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2,w:.75,h:1.35,kind:"hook",spT:.3,spS:18,spCd:.85,perk:{jump:1.08}},yule:{id:"yule",name:"Yule",title:"The Straw Goat",blurb:"A festive straw goat with a very hard head. Charges through anything.",special:"Horn Charge: a long smashing dash",passive:"Bounces 20% higher off foes",partnerPerk:"10% faster running and a stronger pound",speed:8.8,jumpV:15,gravity:38,rollSpeed:15,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.2,knockResist:!1,poundRadius:2.6,w:1.1,h:1.7,kind:"dash",spT:.6,spS:20,spCd:1.3,perk:{speed:1.1,poundMul:1.15}},lumi:{id:"lumi",name:"Lumi",title:"The Lantern Fawn",blurb:"A gentle fawn who carries a glowing lantern. Light bursts push foes away.",special:"Lantern Burst: a bright shockwave in front of you",passive:"Double jump",partnerPerk:"Jumps 6% higher",speed:8.8,jumpV:15,gravity:36,rollSpeed:14,rollTime:.5,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.6,w:.9,h:1.7,kind:"blast",spT:0,spS:3,spCd:.8,perk:{jump:1.06}},fiddle:{id:"fiddle",name:"Fiddlesticks",title:"The Fiddling Snowman",blurb:"A cheerful snowman who plays a fiddle. His notes bounce off foes.",special:"Fiddle Note: throw a bouncing music note, quick recharge",passive:"Bounces 10% higher off foes",partnerPerk:"Candy magnet",speed:7.8,jumpV:15,gravity:38,rollSpeed:13.5,rollTime:.55,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.1,h:1.8,kind:"throw",spT:0,spS:15,spCd:.4,perk:{magnet:3}},molar:{id:"molar",name:"Molar",title:"The Dentist Elf",blurb:"A tiny elf with a head mirror and a very steady hand. Great with hooks.",special:"Spy Mirror: swing to a hook anchor, or air-dash",passive:"Double jump",partnerPerk:"Jumps 8% higher",speed:8.6,jumpV:15.2,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2,w:.85,h:1.5,kind:"hook",spT:.28,spS:17,spCd:.85,perk:{jump:1.08}},nugget:{id:"nugget",name:"Nugget",title:"The Prospector",blurb:"A loud, bearded prospector with a mighty pickaxe. Smashes the ground.",special:"Pick Smash: a big shockwave",passive:"Cannot be knocked back",partnerPerk:"Bigger ground pound",speed:7.4,jumpV:14.6,gravity:41,rollSpeed:13,rollTime:.6,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!0,poundRadius:3.6,w:1.3,h:1.9,kind:"quake",spT:0,spS:3.6,spCd:1.1,perk:{poundMul:1.3}},daisy:{id:"daisy",name:"Daisy",title:"The Kind Doe",blurb:"A graceful doe with a flower in her ear. Quick dash and a double jump.",special:"Meadow Dash: a quick, light dash",passive:"Double jump",partnerPerk:"10% faster running",speed:9.2,jumpV:15,gravity:36,rollSpeed:14.5,rollTime:.45,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.2,w:.9,h:1.9,kind:"dash",spT:.35,spS:19,spCd:.8,perk:{speed:1.1}},pounce:{id:"pounce",name:"Sir Pounce",title:"The Winged Lion",blurb:"A noble lion with great white wings. Glides and floats.",special:"Wing Spin: a hovering wing spin",passive:"Glide and floaty fall",partnerPerk:"25% longer safety after a hit",speed:8.2,jumpV:15.4,gravity:32,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!0,floaty:!0,bounceMul:1,knockResist:!1,poundRadius:2.6,w:1.2,h:2,kind:"spin",spT:.55,spS:0,spCd:.9,perk:{invuln:1.25}},jester:{id:"jester",name:"Jester Jack",title:"The Jack-in-the-Box",blurb:"A springy fellow who pops up high. Sad face, big bounce.",special:"Spring Pop: a very high spring jump",passive:"Bounces 25% higher off foes",partnerPerk:"Jumps 8% higher",speed:7.6,jumpV:15,gravity:38,rollSpeed:13,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.25,knockResist:!1,poundRadius:2.4,w:1.1,h:2.2,kind:"leap",spT:0,spS:22,spCd:1.1,perk:{jump:1.08}},dotty:{id:"dotty",name:"Dotty",title:"The Spotted Elephant",blurb:"Big, gentle and covered in polka dots. Her stomp shakes the ground.",special:"Dot Stomp: a huge shockwave",passive:"Cannot be knocked back",partnerPerk:"Bigger ground pound",speed:7,jumpV:14.4,gravity:44,rollSpeed:12.5,rollTime:.6,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!0,poundRadius:4.2,w:1.5,h:2,kind:"quake",spT:0,spS:4.8,spCd:1.4,perk:{poundMul:1.4}},blizzo:{id:"blizzo",name:"Blizzo",title:"The Snow Yeti",blurb:"A huge, grumpy yeti who is secretly very kind. Charges straight ahead.",special:"Yeti Rush: a long smashing charge",passive:"Cannot be knocked back and bounces 10% higher",partnerPerk:"Bigger ground pound and 5% faster",speed:8,jumpV:14.8,gravity:40,rollSpeed:14,rollTime:.6,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!0,poundRadius:3.4,w:1.5,h:2,kind:"dash",spT:.6,spS:18,spCd:1.2,perk:{poundMul:1.2,speed:1.05}},choo:{id:"choo",name:"Choo-Choo Corners",title:"The Square-Wheeled Train",blurb:"A little train with square wheels. Bumps along, then barrels through.",special:"Barrel Roll: a long, invincible roll",passive:"Bounces 15% higher off foes",partnerPerk:"Rolls last 25% longer",speed:8.4,jumpV:14.6,gravity:40,rollSpeed:15.5,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.15,knockResist:!1,poundRadius:2.4,w:1.4,h:1.6,kind:"roll",spT:1,spS:17,spCd:1.8,perk:{roll:1.25}},dusty:{id:"dusty",name:"Dusty",title:"The Cowboy on an Ostrich",blurb:"A cowboy riding a very fast ostrich. Hard to stop.",special:"Rodeo Charge: a long fast dash",passive:"Extra fast",partnerPerk:"10% faster running",speed:9.8,jumpV:14.8,gravity:38,rollSpeed:15.5,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.2,w:1.2,h:2.2,kind:"dash",spT:.5,spS:20,spCd:1,perk:{speed:1.1}},finch:{id:"finch",name:"Finch",title:"The Bird-Fish",blurb:"Half bird, half fish, all confused. Glides and darts.",special:"Splash Dart: a very quick dash",passive:"Glide and floaty fall",partnerPerk:"Jumps 6% higher",speed:8.6,jumpV:15.2,gravity:32,rollSpeed:14,rollTime:.45,doubleJump:!1,glide:!0,floaty:!0,bounceMul:1,knockResist:!1,poundRadius:2,w:.95,h:1.5,kind:"dash",spT:.22,spS:23,spCd:.6,perk:{jump:1.06}},dolly:{id:"dolly",name:"Dolly Dot",title:"The Rag Doll",blurb:"A patched rag doll with yarn pigtails. Spins and twirls.",special:"Pigtail Twirl: a hovering spin",passive:"Double jump",partnerPerk:"25% longer safety after a hit",speed:8.3,jumpV:15,gravity:36,rollSpeed:13.5,rollTime:.5,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.2,w:.9,h:1.9,kind:"spin",spT:.5,spS:0,spCd:.9,perk:{invuln:1.25}},sinker:{id:"sinker",name:"Sinker",title:"The Leaky Toy Boat",blurb:"A little boat that cannot stay afloat. Splashes everyone nearby.",special:"Big Splash: a wide splash shockwave",passive:"Floaty fall",partnerPerk:"Candy magnet",speed:7.8,jumpV:15,gravity:34,rollSpeed:13.5,rollTime:.55,doubleJump:!1,glide:!1,floaty:!0,bounceMul:1,knockResist:!1,poundRadius:3.2,w:1.3,h:1.7,kind:"blast",spT:0,spS:3.6,spCd:1,perk:{magnet:3}},tinsel:{id:"tinsel",name:"Foreman Tinsel",title:"The Workshop Foreman",blurb:"A strict elf with a clipboard. Throws paperwork very quickly.",special:"Paperwork: throw a clipboard, quick recharge",passive:"Bounces 10% higher off foes",partnerPerk:"Candy magnet",speed:8.2,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.8,kind:"throw",spT:0,spS:16,spCd:.35,perk:{magnet:3}},stag:{id:"stag",name:"Coach Stag",title:"The Games Coach",blurb:"A whistle-blowing coach with huge antlers. Always training.",special:"Sprint Drill: a fast, long dash",passive:"Extra fast",partnerPerk:"8% faster running",speed:9.4,jumpV:15,gravity:38,rollSpeed:15,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1,knockResist:!1,poundRadius:2.4,w:1.1,h:2,kind:"dash",spT:.5,spS:20,spCd:.9,perk:{speed:1.08}},cogsby:{id:"cogsby",name:"Captain Cogsby",title:"The Windup Robot",blurb:"A tin captain with a big key in his back. Wound up and ready.",special:"Wind-Up Dash: a charged sprint",passive:"Knockback resistant",partnerPerk:"Armour: +25% safety time",speed:8.4,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!0,poundRadius:2.4,w:1,h:1.9,kind:"dash",spT:.45,spS:19,spCd:1,perk:{invuln:1.25}},twirl:{id:"twirl",name:"Madame Twirl",title:"The Music-Box Dancer",blurb:"A tiny ballerina who never stops spinning.",special:"Pirouette: a spinning attack",passive:"Floaty fall",partnerPerk:"Jumps 8% higher",speed:8.2,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.6,kind:"spin",spT:.5,spS:0,spCd:.9,perk:{jump:1.08}},cymbo:{id:"cymbo",name:"Cymbo",title:"The Cymbal Monkey",blurb:"Loud, quick and impossible to ignore.",special:"Clash: a booming blast",passive:"Bounces higher off foes",partnerPerk:"Candy magnet",speed:8.6,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.1,h:1.6,kind:"blast",spT:0,spS:3.2,spCd:.9,perk:{magnet:3}},patch:{id:"patch",name:"Patches",title:"The Mended Bear",blurb:"A well-loved teddy held together with thread.",special:"Bear Hug Quake: a heavy pound",passive:"Tough",partnerPerk:"Pound is 25% stronger",speed:7.6,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.2,h:1.7,kind:"quake",spT:0,spS:4.2,spCd:1.2,perk:{poundMul:1.25}},tubby:{id:"tubby",name:"Tubby",title:"The Washtub Bassist",blurb:"A young otter who plays a washtub bass.",special:"Bass Boom: shockwave blast",passive:"Bouncy",partnerPerk:"Candy magnet",speed:8,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.1,h:1.5,kind:"blast",spT:0,spS:3.4,spCd:1,perk:{magnet:3}},ripple:{id:"ripple",name:"Ripple",title:"The Washboard Otter",blurb:"A river otter who rolls along the ice.",special:"River Roll: a long steerable roll",passive:"Quick roll",partnerPerk:"Rolls last 25% longer",speed:8.4,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.1,h:1.6,kind:"roll",spT:1,spS:17,spCd:1.8,perk:{roll:1.25}},jugsy:{id:"jugsy",name:"Jugsy",title:"The Jug Blower",blurb:"A big hound who blows a jug for a mighty note.",special:"Jug Blast: a booming shockwave",passive:"Heavy",partnerPerk:"Pound is 30% stronger",speed:7.8,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.3,h:1.8,kind:"quake",spT:0,spS:4.4,spCd:1.3,perk:{poundMul:1.3}},croak:{id:"croak",name:"Croak",title:"The Kazoo Frog",blurb:"A frog with huge hops and a squeaky kazoo.",special:"Frog Leap: a huge hop",passive:"Double jump",partnerPerk:"Jumps 10% higher",speed:8.2,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!0,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.5,kind:"leap",spT:0,spS:22,spCd:1,perk:{jump:1.1}},riffraff:{id:"riffraff",name:"Riff Raff",title:"The Rocker Rat",blurb:"A leather-clad rat with a very loud guitar.",special:"Power Chord: a fast dash",passive:"Fast",partnerPerk:"8% faster running",speed:9,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.6,kind:"dash",spT:.4,spS:21,spCd:.9,perk:{speed:1.08}},chainsy:{id:"chainsy",name:"Old Chainsy",title:"The Chained Ghost",blurb:"A see-through ghost dragging heavy cash boxes.",special:"Chain Whirl: a spinning attack",passive:"Floaty fall",partnerPerk:"+50% safety time",speed:8,jumpV:15,gravity:33,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!0,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.9,kind:"spin",spT:.55,spS:0,spCd:1,perk:{invuln:1.5}},scrimp:{id:"scrimp",name:"Mister Scrimp",title:"The Penny Miser",blurb:"A grumpy miser in a nightcap who hoards coins.",special:"Coin Toss: throw coins quickly",passive:"Candy magnet",partnerPerk:"Strong candy magnet",speed:7.6,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.7,kind:"throw",spT:0,spS:15,spCd:.3,perk:{magnet:5}},quill:{id:"quill",name:"Quill",title:"The Storyteller",blurb:"A top-hatted bird who narrates everything.",special:"Tall Tale: a gliding dash",passive:"Glides",partnerPerk:"Jumps 8% higher",speed:8.4,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!0,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.7,kind:"dash",spT:.3,spS:19,spCd:.8,perk:{jump:1.08}},bowler:{id:"bowler",name:"Sir Bowler",title:"The Bowler-Hat Bear",blurb:"A proper bear with a bowler hat and umbrella.",special:"Brolly Hover: a spinning attack",passive:"Floaty",partnerPerk:"+25% safety time",speed:8,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.1,h:1.9,kind:"spin",spT:.5,spS:0,spCd:.9,perk:{invuln:1.25}},goggles:{id:"goggles",name:"Goggles",title:"The Bunny-Suit Kid",blurb:"A kid in round glasses and a pink bunny suit.",special:"Pea-Shooter: quick throw",passive:"Bouncy",partnerPerk:"Candy magnet",speed:8.2,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.5,kind:"throw",spT:0,spS:16,spCd:.35,perk:{magnet:3}},puff:{id:"puff",name:"Puff",title:"The Snowsuit Kid",blurb:"So bundled up he can barely put his arms down.",special:"Snowsuit Tumble: a long steerable roll",passive:"Roll",partnerPerk:"Rolls last 30% longer",speed:7.4,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1.2,h:1.5,kind:"roll",spT:1.1,spS:16,spCd:2,perk:{roll:1.3}},glim:{id:"glim",name:"Glim",title:"The Fringe Lamp",blurb:"A glowing, fringed lamp with an exciting glow.",special:"Glow Flash: a blast",passive:"Lights the way",partnerPerk:"Candy magnet",speed:8,jumpV:15,gravity:38,rollSpeed:14,rollTime:.5,doubleJump:!1,glide:!1,floaty:!1,bounceMul:1.1,knockResist:!1,poundRadius:2.4,w:1,h:1.9,kind:"blast",spT:0,spS:3.2,spCd:.9,perk:{magnet:4}}};function Cu(i){let e={speed:1,jump:1,roll:1,invuln:1,magnet:0,poundMul:1,bounce:1};if(!i)return e;let t=$t[i].perk;return e.speed*=t.speed??1,e.jump*=t.jump??1,e.roll*=t.roll??1,e.invuln*=t.invuln??1,e.poundMul*=t.poundMul??1,e.bounce*=t.bounce??1,e.magnet+=t.magnet??0,e}var Js=(i,e,t=12,n=8)=>new ae(new cn(i,t,n),e),qn=(i,e,t,n,s=10)=>new ae(new fn(i,e,t,s),n),Es=(i,e,t,n=10)=>new ae(new ln(i,e,n),t),ei=(i,e,t,n)=>new ae(new Ft(i,e,t),n),$e=(i,e,t,n)=>(i.position.set(e,t,n),i),Wr={mult:1,clay:!1};function K0(i){Wr.mult=i}function Pt(i,e,t,n,s,r){let a=s>=70?s:Math.max(.35,s/Wr.mult),o=0;for(let l=t;l<n;l+=a*e.range(.7,1.3),o++){let c=r(l,o);if(c){let u=Math.sin(l*12.9898+o*78.233)*43758.5453,m=u-Math.floor(u),p=Math.abs(Math.sin(m*91.7)),x=Wr.clay?2.6:1;c.rotation.z+=(m-.5)*.1*x,c.scale.x*=1+(p-.5)*.16*x,c.scale.y*=1+(m-.5)*.2*x,i.add(c)}}}var Nu=[16748467,16765286,9298368,10146047,12822271,16752506],Du=(i,e,t=2)=>S(16777215,{map:Qn(i,e,t),rough:.35}),$S=S(16055295,{rough:.9}),Cy=new gi({color:16055295,roughness:.9,flatShading:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function Bc(i,e,t=2062925){let n=new ce,s=S(t,{rough:.9,flat:!0});for(let r=0;r<4;r++){let a=1.6-r*.28,o=1.9,l=1.6+r*1.15,c=Es(a,o,s,7);if(c.position.y=l,n.add(c),r===3){let u=o*.3,m=Es(a*.3*1.05,u,Cy,7);m.position.y=l+o/2-u/2+.02,n.add(m)}}return n.add($e(qn(.25,.3,1.4,S(5913117),6),0,.7,0)),n.scale.setScalar(e*i.range(.85,1.15)),n}function Pu(i,e=15214652){let t=new ce,n=Du(e,16777215,Math.ceil(i/2));t.add($e(qn(.45,.45,i,n,10),0,i/2,0));let s=new ae(new Bt(1.1,.45,8,16,Math.PI),Du(e,16777215,3));return s.position.set(-1.1,i,0),t.add(s),t}function $0(i){let e=new ce;e.add($e(qn(.1,.1,3.2,S(16777215),6),0,1.6,0));let t=qn(1.1,1.1,.3,Du(i.pick(Nu),16777215,3),20);return t.rotation.x=Math.PI/2,t.position.y=3.6,e.add(t),e}function Hc(i,e){let t=S(i.pick(Nu),{rough:.25,emissive:2236962,ei:.2}),n=Js(1,t,16,10);return n.scale.set(1.1*e,.9*e,1.1*e),n.position.y=.1*e,n}function Z0(i,e){let t=Js(1,S(i,{rough:1}),20,10);return t.scale.set(e*1.7,e*.8,e),t}function po(i,e){let t=new ce,n=S(e,{rough:1,flat:!0});t.add($e(qn(.7,1,22,n,6),0,8,0));for(let s=0;s<4;s++)t.add($e(Es(3+s*.3,4,n,6),i.range(-2,2),14+s*2.5,i.range(-1,1)));return t}function J0(i,e){let t=new ce,n=S(11887901,{rough:.9,map:$s(11887901,16,3)}),s=S(16777215,{rough:.5});t.add($e(ei(4,3,3.4,n),0,1.5,0));let r=Es(3.2,2.2,S(14241628,{rough:.6}),4);r.rotation.y=Math.PI/4,r.position.y=4.1,r.scale.set(1.15,1,1),t.add(r),t.add($e(ei(1.1,1.8,.1,S(3810320)),0,.9,1.72)),t.add($e(ei(.9,.9,.1,S(16769162,{emissive:16755251,ei:1.3})),1.3,1.9,1.72)),t.add($e(ei(.9,.9,.1,S(16769162,{emissive:16755251,ei:1.3})),-1.3,1.9,1.72));for(let a=0;a<6;a++)t.add($e(Js(.22,S(i.pick(Nu),{rough:.3}),8,6),-2.2+a*.88,3.05,1.75));return t.add($e(ei(4.2,.18,3.6,s),0,3.05,0)),t.scale.setScalar(e),t}function Iu(i,e,t,n=!0){let s=new ce,r=S(t,{rough:.4,metal:.8}),a=new ae(new Bt(i,i*.12,8,28),r);s.add(a);for(let o=0;o<e;o++){let l=o/e*Math.PI*2,c=ei(i*.28,i*.28,i*.25,r);c.position.set(Math.cos(l)*(i+i*.1),Math.sin(l)*(i+i*.1),0),c.rotation.z=l,s.add(c)}if(n)for(let o=0;o<4;o++){let l=ei(i*1.9,i*.1,i*.12,r);l.rotation.z=o/4*Math.PI,s.add(l)}return s.add(Js(i*.2,r,10,8)),s}function Py(i){let e=new ce,t=[14692657,1867478,15764480,3120708,10237621];for(let n=0;n<4;n++){let s=i.range(1.6,2.6),r=ei(s,s,s,S(i.pick(t),{rough:.5}));r.position.set(i.range(-1.5,1.5),s/2+(n>1?2:0),i.range(-.5,.5)),r.rotation.y=i.range(-.4,.4),e.add(r)}return e}function Lu(i,e,t,n,s="#ffffff",r=30,a=60){for(let o=0;o<16;o++){let l=new Ut(new kt({map:qt(s),transparent:!0,opacity:t.range(.35,.7),depthWrite:!1,fog:!1})),c=t.range(30,70);l.scale.set(c,c*.3,1);let u=t.range(-60,e+120),m=t.range(r,a);l.position.set(u,m,t.range(-150,-110));let p=t.range(.3,.9);n.push(x=>{l.position.x=u+x*p}),i.add(l)}}function ku(i,e,t,n=260){let s=new Float32Array(n*3);for(let a=0;a<n;a++)s[a*3]=t.range(-80,e+160),s[a*3+1]=t.range(25,95),s[a*3+2]=t.range(-170,-130);let r=new Ot;r.setAttribute("position",new gn(s,3)),i.add(new fs(r,new ds({color:16777215,size:1.4,sizeAttenuation:!0,transparent:!0,opacity:.85,fog:!1,depthWrite:!1})))}function j0(i,e,t,n){let s=new Ut(new kt({map:qt(t),transparent:!0,opacity:.85,depthWrite:!1,blending:bt,fog:!1}));s.scale.set(90,90,1),s.position.set(e*.3,60,-160),i.add(s),n.push(r=>{s.scale.setScalar(90+Math.sin(r*.4)*4)})}var Uu={forest:{sky:[7259903,12577279,16770802],fog:13626111,fogNear:40,fogFar:190,hemi:[14677247,16766696,1.1],sun:[16773846,2.4],sunDir:[-.5,1,.8],side:8212283,top:16186367,topAccent:10216368,abyss:3494042,bloom:.28,exposure:1.05,particle:{color:16777215,size:.16,vy:-1.6,vx:.4,count:700,additive:!1},build(i,e,t,n){Lu(i,e,t,n),j0(i,e,"#fff6c8",n),Pt(i,t,-60,e+80,38,(s,r)=>$e(Z0([16761560,13038044,13623551][r%3],t.range(22,34)),s,-14,-95)),Pt(i,t,-50,e+60,16,(s,r)=>$e(Pu(t.range(12,22),r%3?15214652:3120708),s,-4,t.range(-48,-32))),Pt(i,t,-40,e+50,7,s=>$e(Bc(t,t.range(1.5,2.2)),s,-2,t.range(-26,-14))),Pt(i,t,-30,e+40,5.5,s=>$e(Bc(t,1),s,-.5,t.range(-9,-5))),Pt(i,t,-30,e+40,11,s=>$e($0(t),s,-.4,t.range(-12,-6))),Pt(i,t,-30,e+40,4,s=>$e(Hc(t,t.range(.5,1.3)),s,-.3,t.range(-7,-3.6))),Pt(i,t,-10,e+30,70,s=>$e(po(t,1392682),s,-9,t.range(9,12)))},topProp(i){if(i.chance(.5)){let t=Hc(i,i.range(.35,.7));return t.position.z=-2.1,t.position.y=.2,t}let e=Pu(i.range(1.5,2.6));return e.scale.setScalar(.6),e.position.z=-2,e}},ice:{sky:[662090,2775720,10475775],fog:10472944,fogNear:35,fogFar:170,hemi:[12115199,6981320,1],sun:[13625087,2],sunDir:[-.4,1,.9],side:5938132,top:15399167,topAccent:12577279,abyss:1391994,bloom:.35,exposure:1,particle:{color:16777215,size:.14,vy:-1.4,vx:1.6,count:900,additive:!1},build(i,e,t,n){let s=new ae(new mi(e+300,70,1,1),new rn({transparent:!0,depthWrite:!1,blending:bt,uniforms:{t:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec2 vUv; uniform float t; void main(){ float w=sin(vUv.x*40.0+t*0.6)*0.5+sin(vUv.x*17.0-t*0.4)*0.5; float band=smoothstep(0.0,0.5,vUv.y)*smoothstep(1.0,0.4,vUv.y); vec3 c=mix(vec3(0.1,1.0,0.6),vec3(0.6,0.3,1.0),vUv.y+w*0.2); gl_FragColor=vec4(c, band*(0.35+0.25*w)*0.7); }"}));s.position.set(e/2,45,-130),i.add(s),ku(i,e,t,320),Lu(i,e,t,n,"#cfe6ff",20,40),n.push(r=>{s.material.uniforms.t.value=r}),Pt(i,t,-60,e+80,30,(r,a)=>{let o=Es(t.range(18,30),t.range(40,70),S(a%2?14676479:12113653,{rough:.9,flat:!0}),6);return $e(o,r,10,-110)}),Pt(i,t,-50,e+60,12,r=>{let a=new ce;for(let o=0;o<4;o++){let l=Es(t.range(.8,1.6),t.range(7,15),S(10937599,{rough:.1,metal:.2,emissive:2783912,ei:.5,opacity:.8,flat:!0}),5);l.position.set(t.range(-3,3),t.range(3,6),t.range(-2,2)),l.rotation.z=t.range(-.4,.4),a.add(l)}return $e(a,r,-2,t.range(-40,-22))}),Pt(i,t,-40,e+50,8,r=>$e(Bc(t,t.range(1.5,2.1),2910842),r,-1,t.range(-22,-12))),Pt(i,t,-30,e+40,6,r=>{let a=Es(t.range(.5,1),t.range(2,4),S(12577279,{rough:.1,opacity:.85,emissive:2783912,ei:.4,flat:!0}),5);return $e(a,r,1,t.range(-8,-4))}),Pt(i,t,-10,e+30,70,r=>$e(po(t,731722),r,-9,t.range(8,11)))},topProp(i){let e=Es(i.range(.3,.6),i.range(.9,1.8),S(12577279,{rough:.1,opacity:.85,emissive:2783912,ei:.4,flat:!0}),5);return e.position.set(0,.5,-2),e}},ginger:{sky:[3811946,16747610,16767392],fog:15775882,fogNear:35,fogFar:170,hemi:[16769208,11168330,1.3],sun:[16762496,2.6],sunDir:[-.7,.8,.8],side:11887901,top:16777215,topAccent:16748467,abyss:5904922,bloom:.32,exposure:1.05,particle:{color:16769200,size:.13,vy:-1.2,vx:.8,count:600,additive:!0},build(i,e,t,n){Lu(i,e,t,n,"#ffd7b0",25,55),j0(i,e,"#ffb06a",n),ku(i,e,t,120),Pt(i,t,-60,e+80,34,(s,r)=>$e(Z0([13075517,11887901,14262363][r%3],t.range(24,36)),s,-14,-100)),Pt(i,t,-50,e+60,14,s=>$e(J0(t,t.range(2.4,3.6)),s,-3,t.range(-50,-32))),Pt(i,t,-40,e+50,10,s=>$e(J0(t,t.range(1.2,1.7)),s,-1,t.range(-20,-13))),Pt(i,t,-30,e+40,9,s=>$e($0(t),s,-.4,t.range(-12,-6))),Pt(i,t,-30,e+40,7,s=>{let r=Pu(t.range(6,10),15214652);return $e(r,s,-1,t.range(-12,-7))}),Pt(i,t,-30,e+40,4,s=>$e(Hc(t,t.range(.6,1.5)),s,-.3,t.range(-7,-3.6))),Pt(i,t,-10,e+30,70,s=>$e(po(t,3807760),s,-9,t.range(8,11)))},topProp(i){let e=Hc(i,i.range(.3,.6));return e.position.z=-2.1,e.position.y=.2,e}},mall:{sky:[790576,1910624,3813242],fog:2764650,fogNear:30,fogFar:150,hemi:[14476543,9071242,1.5],sun:[16770760,2.3],sunDir:[-.3,1,.9],side:6970746,top:15919320,topAccent:16765503,abyss:1182250,bloom:.5,exposure:1,particle:{color:16771496,size:.2,vy:.25,vx:.2,count:400,additive:!0},build(i,e,t,n){let s=ei(e+300,70,1,S(1711434,{rough:.8}));s.position.set(e/2,25,-85),i.add(s),Pt(i,t,-60,e+80,22,r=>{let a=new ce;return a.add($e(ei(10,26,.5,S(8042751,{emissive:3832020,ei:.9,opacity:.8})),0,13,0)),a.add($e(qn(5,5,.5,S(8042751,{emissive:3832020,ei:.9,opacity:.8}),20),0,26,0).rotateX(Math.PI/2)),$e(a,r,-4,-80)}),Pt(i,t,-50,e+60,14,r=>{let a=new ce;a.add($e(qn(1.4,1.6,30,S(15327183,{rough:.4}),14),0,15,0));for(let o of[2,14,28])a.add($e(qn(1.9,1.9,.6,S(16765503,{metal:.9,rough:.2}),14),0,o,0));return $e(a,r,-4,t.range(-34,-28))}),Pt(i,t,-40,e+50,9,r=>{let a=Bc(t,t.range(1,1.4),2062925),o=new ce;for(let l=0;l<14;l++){let c=Js(.12,S(t.pick([16726876,16765503,5090295,6937468]),{emissive:16777215,ei:1.8}),6,5),u=l*1.9,m=2+l%7*1.1;c.position.set(Math.cos(u)*(1.7-m*.15),m,Math.sin(u)*(1.7-m*.15)),o.add(c)}return a.add(o),$e(a,r,-1,t.range(-18,-12))}),Pt(i,t,-30,e+40,7,r=>{let a=new ce;return a.add($e(ei(3.2,1.2,.2,S(1118481,{rough:.4})),0,0,0)),a.add($e(ei(2.9,.9,.22,S(t.pick([16726925,3725737,16765503]),{emissive:16777215,ei:1.2})),0,0,0)),a.add($e(qn(.05,.05,6,S(3355443),5),0,-3,0)),$e(a,r,7,t.range(-10,-7))}),Pt(i,t,-30,e+40,4,r=>{let a=new ae(new Bt(1,.28,8,20),S(2062925,{rough:.9})),o=$e(Js(.18,S(16726876,{emissive:16720469,ei:1}),6,5),0,-1,.3);return a.add(o),$e(a,r,t.range(10,14),t.range(-9,-6))}),Pt(i,t,-10,e+30,70,r=>$e(po(t,657440),r,-9,t.range(8,11)));for(let r=0;r<120;r++){let a=new Ut(new kt({map:qt("#ffd9a0"),transparent:!0,opacity:t.range(.2,.7),depthWrite:!1,blending:bt})),o=t.range(3,10);a.scale.set(o,o,1),a.position.set(t.range(-50,e+80),t.range(0,40),t.range(-75,-45)),i.add(a)}},topProp(i){let e=ei(.5,.5,.5,S(i.pick([14692657,1867478,3120708]),{rough:.4}));return e.position.set(0,.25,-2.1),e.rotation.y=i.range(0,3),e}},workshop:{sky:[1707818,4860474,10115642],fog:8014406,fogNear:34,fogFar:160,hemi:[16770760,9067082,1.7],sun:[16763024,2.6],sunDir:[-.4,1,.9],side:8014394,top:15259840,topAccent:16752451,abyss:1705992,bloom:.45,exposure:1.05,particle:{color:16752717,size:.12,vy:1.4,vx:.4,count:500,additive:!0},build(i,e,t,n){ku(i,e,t,90),Pt(i,t,-60,e+80,26,(s,r)=>{let a=Iu(t.range(8,16),14,[6969930,9071162,5917274][r%3]);a.position.set(s,t.range(8,24),t.range(-110,-70));let o=t.range(.06,.18)*(r%2?1:-1);return n.push(l=>{a.rotation.z=l*o}),a}),Pt(i,t,-50,e+60,18,s=>{let r=new ce;r.add($e(qn(2,2.4,28,S(4864570,{rough:.8}),8),0,14,0)),r.add($e(qn(2.4,2.4,1,S(2759194),8),0,28.5,0));let a=new Ut(new kt({map:qt("#ff9f43"),transparent:!0,opacity:.8,depthWrite:!1,blending:bt}));return a.scale.set(12,12,1),a.position.y=29,r.add(a),$e(r,s,-6,t.range(-60,-44))}),Pt(i,t,-50,e+60,14,(s,r)=>{let a=Iu(t.range(3,5.5),10,[10123850,8030874][r%2]);a.position.set(s,t.range(5,12),t.range(-30,-20));let o=t.range(.4,.9)*(r%2?1:-1);return n.push(l=>{a.rotation.z=l*o}),a}),Pt(i,t,-40,e+50,10,s=>$e(Py(t),s,-2,t.range(-18,-10))),Pt(i,t,-30,e+40,8,s=>{let r=qn(.5,.5,14,S(9071178,{metal:.8,rough:.4}),8);return r.rotation.z=Math.PI/2,$e(r,s,t.range(8,14),t.range(-9,-6))}),Pt(i,t,-30,e+40,9,s=>{let r=new ce;return r.add($e(qn(.9,1.1,2.6,S(14241628,{rough:.5}),10),0,1.3,0)),r.add($e(Js(.8,S(15910560),10,8),0,3.3,0)),r.add($e(qn(.6,.8,1.2,S(1849978),10),0,4.3,0)),$e(r,s,-.4,t.range(-10,-6))}),Pt(i,t,-10,e+30,70,s=>$e(po(t,1706506),s,-9,t.range(8,11)))},topProp(i){let e=Iu(i.range(.4,.8),8,9071162,!1);return e.position.set(0,.6,-2.2),e}}};function Q0(i){return p0(i.sky[0],i.sky[1],i.sky[2])}function Fu(i,e,t,n,s){let r=Wr.mult;if(r<.5)return;let a=e+120,o=new ae(new mi(a,70),S(n.top,{rough:.95,map:$s(n.top,40,11)}));o.rotation.x=-Math.PI/2,o.position.set(e/2,-.6,-39),o.receiveShadow=!0,i.add(o);let l=[n.topAccent,n.side,16734842,16765286,9298368,10146047,16777215],c=[{geo:new Zi(.5,0),n:14,size:[.12,.45],lift:.1},{geo:new ln(.4,1.6,5),n:6,size:[.3,.9],lift:.7},{geo:new cn(.5,8,6),n:8,size:[.1,.3],lift:.3},{geo:new fn(.04,.06,1,5),n:5,size:[.4,1.3],lift:.5}];for(let x of c){let h=Math.floor((e+80)*x.n*Math.min(r,20)/10),y=new Ns(x.geo,S(16777215,{rough:.7,flat:!0}),h);y.castShadow=!1,y.receiveShadow=!0;let f=new en,d=new Ve;for(let g=0;g<h;g++){let b=t.range(x.size[0],x.size[1]);f.position.set(t.range(-40,e+40),-.6+x.lift*b,t.range(-3.4,-48)),f.rotation.set(t.range(-.2,.2),t.range(0,6.28),t.range(-.2,.2)),f.scale.set(b,b*t.range(.8,1.6),b),f.updateMatrix(),y.setMatrixAt(g,f.matrix),y.setColorAt(g,d.setHex(l[Math.floor(t.range(0,l.length))]).offsetHSL(0,0,t.range(-.06,.06)))}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),i.add(y)}let u=Math.floor(Math.min(r,20)*14),m=new kt({map:qt("#ffe9a0"),transparent:!0,opacity:.85,depthWrite:!1,blending:bt,fog:!1}),p=[];for(let x=0;x<u;x++){let h=new Ut(m.clone());h.material.color.setHex(l[x%l.length]);let y=t.range(-20,e+30),f=3+Math.sin(y*.35)*.8+t.range(0,5);h.position.set(y,f,t.range(-12,-4)),h.scale.setScalar(t.range(.4,.9)),i.add(h),p.push({s:h,y:f,ph:t.range(0,6.28)})}if(p.length&&s.push(x=>{for(let h of p)h.s.position.y=h.y+Math.sin(x*1.3+h.ph)*.25,h.s.material.opacity=.55+Math.sin(x*2.1+h.ph)*.3}),r>=3)for(let x=0;x<Math.min(6,Math.floor(r/2));x++){let h=new Ve(n.fog).lerp(new Ve(n.side),.15+x*.05),y=new ae(new ln(1,1,4),new Ln({color:h,fog:!0}));for(let f=-80;f<e+100;f+=t.range(14,26)){let d=y.clone(),g=t.range(18,40);d.scale.set(t.range(18,32),g,8),d.position.set(f,g/2-14,-120-x*22),d.rotation.y=Math.PI/4,i.add(d)}}}var Iy=`attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=size*scale/-mv.z; gl_Position=projectionMatrix*mv; }`,Ly="varying vec4 vC; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.12,d); gl_FragColor=vec4(vC.rgb, vC.a*a); }",mo=class{mesh;N;pos;col;size;vel;life;maxLife;grav;base;next=0;mat;constructor(e,t){this.N=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*4),this.size=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e).fill(1),this.grav=new Float32Array(e),this.base=new Float32Array(e);let n=new Ot;n.setAttribute("position",new gn(this.pos,3)),n.setAttribute("color",new gn(this.col,4)),n.setAttribute("size",new gn(this.size,1)),this.mat=new rn({vertexShader:Iy,fragmentShader:Ly,transparent:!0,depthWrite:!1,uniforms:{scale:{value:600}},blending:t?bt:si}),this.mesh=new fs(n,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}burst(e,t,n,s={}){let r=Array.isArray(s.color)?s.color:[s.color??16777215],a=new Ve;for(let o=0;o<n;o++){let l=this.next;this.next=(this.next+1)%this.N;let c=Math.random()*Math.PI*2,u=(s.speed??4)*(.35+Math.random()*.65),m=s.spread??1;this.pos[l*3]=e+(Math.random()-.5)*.3,this.pos[l*3+1]=t+(Math.random()-.5)*.3,this.pos[l*3+2]=(s.z??.5)+(Math.random()-.5)*.8,this.vel[l*3]=Math.cos(c)*u*m,this.vel[l*3+1]=Math.sin(c)*u*m+(s.up??0),this.vel[l*3+2]=(Math.random()-.5)*u*.4,a.setHex(r[Math.floor(Math.random()*r.length)]),this.col[l*4]=a.r,this.col[l*4+1]=a.g,this.col[l*4+2]=a.b,this.col[l*4+3]=1,this.life[l]=this.maxLife[l]=(s.life??.7)*(.6+Math.random()*.6),this.base[l]=(s.size??.35)*(.6+Math.random()*.8),this.size[l]=this.base[l],this.grav[l]=s.grav??9}}update(e){for(let n=0;n<this.N;n++){if(this.life[n]<=0){this.col[n*4+3]=0,this.size[n]=0;continue}this.life[n]-=e;let s=Math.max(0,this.life[n]/this.maxLife[n]);this.vel[n*3+1]-=this.grav[n]*e,this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.col[n*4+3]=Math.min(1,s*1.6),this.size[n]=this.base[n]*(.4+.6*s)}let t=this.mesh.geometry;t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0,t.attributes.size.needsUpdate=!0}},zc=class{mesh;N;pos;seed;cfg={vy:-1.5,vx:.4};mat;constructor(e){this.N=e,this.pos=new Float32Array(e*3),this.seed=new Float32Array(e);for(let a=0;a<e;a++)this.pos[a*3]=(Math.random()-.5)*70,this.pos[a*3+1]=(Math.random()-.5)*30,this.pos[a*3+2]=-20+Math.random()*35,this.seed[a]=Math.random()*10;let t=new Ot;t.setAttribute("position",new gn(this.pos,3));let n=document.createElement("canvas");n.width=n.height=32;let s=n.getContext("2d"),r=s.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,"#fff"),r.addColorStop(.5,"#ffffffcc"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,32,32),this.mat=new ds({size:.16,color:16777215,transparent:!0,opacity:.85,depthWrite:!1,sizeAttenuation:!0,map:new kn(n),alphaTest:.02}),this.mesh=new fs(t,this.mat),this.mesh.frustumCulled=!1}configure(e,t,n,s,r,a){this.mat.color.setHex(e),this.mat.size=t,this.cfg.vy=n,this.cfg.vx=s,this.mat.blending=r?bt:si,this.mat.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,Math.min(a,this.N))}update(e,t,n,s){for(let r=0;r<this.N;r++){let a=this.pos[r*3]+(this.cfg.vx+Math.sin(t*.7+this.seed[r])*.5)*e,o=this.pos[r*3+1]+this.cfg.vy*e;o-s<-16&&(o+=32),o-s>16&&(o-=32),a-n<-36&&(a+=72),a-n>36&&(a-=72),this.pos[r*3]=a,this.pos[r*3+1]=o}this.mesh.geometry.attributes.position.needsUpdate=!0}},Gc=class{group=new ce;items=[];constructor(e=10){for(let t=0;t<e;t++){let n=new ae(new ms(.85,1,40),new Ln({color:16777215,transparent:!0,depthWrite:!1,blending:bt,side:Sn}));n.visible=!1,this.group.add(n),this.items.push({m:n,t:0,max:.5,size:3})}}spawn(e,t,n,s,r=!1){let a=this.items.find(o=>!o.m.visible)??this.items[0];a.m.visible=!0,a.t=0,a.size=s,a.max=.55,a.m.material.color.setHex(n),a.m.position.set(e,t,.6),a.m.rotation.set(r?-Math.PI/2.4:0,0,0)}update(e){for(let t of this.items){if(!t.m.visible)continue;t.t+=e;let n=t.t/t.max;if(n>=1){t.m.visible=!1;continue}t.m.scale.setScalar(.2+n*t.size),t.m.material.opacity=(1-n)*.9}}};var ky={uniforms:{tDiffuse:{value:null},vig:{value:.65},tint:{value:new Ve(1,1,1)},flash:{value:0},time:{value:0},clay:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float vig; uniform vec3 tint; uniform float flash; uniform float time; uniform float clay; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 c=vUv-0.5; float d=dot(c,c); vec2 off=c*d*0.004; vec3 col=vec3(texture2D(tDiffuse,vUv+off).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-off).b);
      float l=dot(col,vec3(0.299,0.587,0.114));
      col=min(col,vec3(1.6)); col=col/(1.0+col*0.2)*1.0; col=mix(col,col*col*(3.0-2.0*clamp(col,0.0,1.0)),0.25);
      col=mix(col,col*vec3(1.03,0.97,0.9),smoothstep(0.5,0.0,l)*0.55);
      col=mix(col,col*vec3(1.07,1.02,0.92),smoothstep(0.45,1.0,l)*0.6); col=col*1.04+vec3(0.04,0.03,0.022);
      l=dot(col,vec3(0.299,0.587,0.114)); col=mix(vec3(l),col,0.98); col*=tint; col*=1.0-vig*smoothstep(0.1,0.6,d);
      float fr=floor(time*12.0); col=mix(col,col*vec3(1.05,1.0,0.93)+0.02,clay); col+=(hash(floor(vUv*vec2(900.0,506.0))+fr)-0.5)*(0.032+clay*0.03); float fib=hash(floor(vUv*vec2(240.0,135.0)))*0.5+hash(floor(vUv*vec2(60.0,34.0)))*0.5; col*=0.975+fib*(0.05+clay*0.06); col+=flash;
      gl_FragColor=vec4(col,1.0); }`},Vc=(i,e,t)=>{let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t},Wc=5,Dy={forest:[1,1,1],ice:[.96,.99,1.06],ginger:[1.06,1,.92],mall:[1.02,.98,1.05],workshop:[1.04,1,.94]},Ou=["potato","low","medium","high","ultra","super"],ep=new Ve(16766880),Ny=new Ve(9067066),js={potato:{pr:.6,shadow:0,post:!1,bloom:!1,smaa:!1,ambient:0,detail:.25},low:{pr:1,shadow:0,post:!1,bloom:!1,smaa:!1,ambient:200,detail:.5},medium:{pr:1.25,shadow:1024,post:!0,bloom:!0,smaa:!1,ambient:1,detail:1},high:{pr:2,shadow:2048,post:!0,bloom:!0,smaa:!0,ambient:1,detail:3},ultra:{pr:2,shadow:4096,post:!0,bloom:!0,smaa:!0,ambient:1,detail:10},super:{pr:3,shadow:4096,post:!0,bloom:!0,smaa:!0,ambient:1.5,detail:20}},Xc=class{constructor(e){this.canvas=e;this.renderer=new wc({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=zs,this.renderer.outputColorSpace=Kt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dl,this.camera=new On(40,16/9,.5,400),this.scene.add(this.hemi,this.sun,this.lightTarget,this.levelGroup,this.decor,this.dyn,this.particles.mesh,this.sparkles.mesh,this.ambient.mesh,this.rings.group),this.sun.target=this.lightTarget,this.sun.castShadow=!0,this.rim.color.setHex(11195647),this.rim.intensity=.9,this.scene.add(this.rim,this.rim.target);let t=this.sun.shadow.camera;t.left=-22,t.right=22,t.top=20,t.bottom=-16,t.near=1,t.far=80,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.composer=new Pc(this.renderer),this.composer.addPass(new Ic(this.scene,this.camera)),this.bloom=new Br(new re(512,512),.3,.8,.92),this.composer.addPass(this.bloom),this.grade=new Ms(ky),this.composer.addPass(this.grade),this.composer.addPass(new kc),this.smaa=new Lc,this.composer.addPass(this.smaa),this.setTheme("forest"),this.resize(),window.addEventListener("resize",()=>this.resize())}canvas;renderer;scene=new xa;camera;composer;bloom;grade;smaa;hemi=new Ga;sun=new Ir;quality="ultra";levelGroup=new ce;decor=new ce;dyn=new ce;particles=new mo(1400,!1);sparkles=new mo(900,!0);ambient=new zc(900);rings=new Gc;rigs=new Map;partnerKey=null;time=0;cam={x:0,y:3,lookY:3};turn=-.5;partnerTurn=-.5;theme=Uu.forest;themeId="forest";mode="none";animated=[];platMeshes=new Map;enemyMeshes=new Map;pickMeshes=new Map;crateMeshes=new Map;hazMeshes=new Map;cpMeshes=new Map;cannonMeshes=new Map;projMeshes=new Map;bossRig=null;chaseGroup=null;exitGate=null;beltTex=[];backdropHero="frosty";heroFocus=!1;cycle=!1;cycleT=0;reduceFlash=!1;shakeScale=1;zoom=1;winT=0;hurtT=0;runAcc=0;trailAcc=0;fireAcc=0;gateAcc=0;fovCur=40;abyssMat=null;rim=new Ir;blobs=new Map;anchorMeshes=[];slamMark=null;bossAura=null;focusX=0;camShake=0;dead=!1;lightTarget=new en;levelRef=null;flash=0;rebuildHeroes(){for(let e of this.rigs.values())this.dyn.remove(e.root),e.root.traverse(t=>{let n=t;n.isMesh&&n.isInstancedMesh&&n.dispose()});this.rigs.clear()}resScale=1;setResScale(e){e=Math.max(.6,Math.min(1,e)),!(Math.abs(e-this.resScale)<.04)&&(this.resScale=e,this.resize())}clay=!1;setClay(e){e!==this.clay&&(this.clay=e,Su.clay=e,Wr.clay=e,y0(e),this.grade.uniforms.clay.value=e?1:0,this.mode==="backdrop"&&this.showBackdrop(this.themeId,this.backdropHero))}jit(e,t,n){let s=Math.sin(e*12.9898+t*78.233)*43758.5453;return(s-Math.floor(s)-.5)*n}setQuality(e){let t=js[e],n=this.quality;this.quality=e,K0(t.detail),fo.mult!==t.detail&&(w0(t.detail),this.rigs.size&&this.rebuildHeroes()),this.renderer.shadowMap.enabled=t.shadow>0,this.sun.castShadow=t.shadow>0,t.shadow&&(this.sun.shadow.mapSize.set(t.shadow,t.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.bloom.enabled=t.bloom,this.smaa.enabled=t.smaa,this.resize(),this.ambient.mesh.geometry.setDrawRange(0,Math.floor(t.ambient>1?this.theme.particle.count*t.ambient:t.ambient===1?this.theme.particle.count:t.ambient)),n!==e&&this.mode==="backdrop"&&this.showBackdrop(this.themeId,this.backdropHero)}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight,n=Math.min(window.devicePixelRatio||1,js[this.quality].pr)*this.resScale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let s=Math.min(1,e/1280);for(let r of[this.particles,this.sparkles])r.mat.uniforms.scale.value=t*n*.55*(.8+.2*s)}setTheme(e){this.themeId=e;let t=Uu[e];this.theme=t,this.scene.background=Q0(t),this.scene.fog=new ga(t.fog,t.fogNear,t.fogFar),this.hemi.color.setHex(t.hemi[0]).lerp(ep,.22),this.hemi.groundColor.setHex(t.hemi[1]).lerp(Ny,.35),this.hemi.intensity=t.hemi[2],this.sun.color.setHex(t.sun[0]).lerp(ep,.4),this.sun.intensity=t.sun[1],this.bloom.strength=t.bloom,this.renderer.toneMappingExposure=t.exposure,this.ambient.configure(t.particle.color,t.particle.size,t.particle.vy,t.particle.vx,t.particle.additive,Math.floor(js[this.quality].ambient>1?t.particle.count*js[this.quality].ambient:js[this.quality].ambient===1?t.particle.count:js[this.quality].ambient))}clear(e){for(let t of[...e.children])e.remove(t),t.traverse(n=>{let s=n;s.geometry&&!s.geometry.userData?.keep&&s.geometry.dispose?.()})}resetEntities(){this.clear(this.levelGroup),this.clear(this.decor),this.animated=[],this.platMeshes.clear(),this.enemyMeshes.clear(),this.pickMeshes.clear(),this.crateMeshes.clear(),this.hazMeshes.clear(),this.cpMeshes.clear(),this.cannonMeshes.clear();for(let e of this.projMeshes.values())this.dyn.remove(e);this.projMeshes.clear(),this.bossRig&&(this.dyn.remove(this.bossRig.root),this.bossRig=null),this.chaseGroup=null,this.exitGate=null,this.beltTex=[],this.anchorMeshes=[],this.slamMark=null,this.bossAura=null,this.winT=0,this.abyssMat=null;for(let e of this.blobs.values())this.dyn.remove(e);this.blobs.clear();for(let e of this.rigs.values())e.root.visible=!1}showBackdrop(e,t){this.resetEntities(),this.setTheme(e),this.mode="backdrop",this.heroFocus=!1,this.cycle=!1,this.cycleT=0,this.backdropHero=t,this.levelRef=null;let n=new Ui(77);this.theme.build(this.decor,140,n,this.animated),Fu(this.decor,140,n,this.theme,this.animated);let s=new ce,r=this.theme.top,a=new ae(new yi(60,1.2,8,3,.3),S(this.theme.side,{rough:.9,map:$s(this.theme.side,20,5)}));a.position.set(0,-.6,0),a.receiveShadow=!0,s.add(a);let o=new ae(new yi(60.4,.5,8.4,3,.2),S(r,{rough:.8}));o.position.set(0,0,0),o.receiveShadow=!0,s.add(o),s.position.x=5,this.levelGroup.add(s),this.cam.x=5,this.cam.y=2.2,this.cam.lookY=1.6;let l=new ae(new mi(900,300),S(this.theme.abyss,{rough:1}));l.rotation.x=-Math.PI/2,l.position.set(0,-9,-60),this.levelGroup.add(l)}setBackdropHero(e){this.backdropHero=e}loadLevel(e,t,n){this.resetEntities();let s=e.def;this.setTheme(s.theme),this.mode="game",this.levelRef=e,this.partnerKey=n;let r=new Ui(s.seed^2654435769),a=this.theme;a.build(this.decor,e.width,r,this.animated),Fu(this.decor,e.width,r,a,this.animated);let o=new ae(new mi(e.width+600,400),S(a.abyss,{rough:1,emissive:a.abyss,ei:.2}));o.rotation.x=-Math.PI/2,o.position.set(e.width/2,-15,-30),this.levelGroup.add(o),this.abyssMat=o.material;for(let l of e.platforms){let c=this.buildPlatform(l,a,r);this.platMeshes.set(l.id,c),this.levelGroup.add(c)}for(let l of e.crates){let c=O0();c.position.set(l.x,l.y,0),this.crateMeshes.set(l.id,c),this.levelGroup.add(c)}for(let l of e.hazards){let c=l.kind==="spikes"?G0(l.r-l.l):V0(l.t-l.b);c.position.set((l.l+l.r)/2,l.b,0),this.hazMeshes.set(l.id,c),this.levelGroup.add(c)}for(let l of e.zones){let c=l.r-l.l,u=l.t-l.b,m=l.kind==="wind"?12577279:l.kind==="honey"?15245850:16777215,p=new ae(new Ft(c,u,3),new Ln({color:m,transparent:!0,opacity:l.kind==="honey"?.42:.08,depthWrite:!1,blending:l.kind==="honey"?si:bt}));p.position.set((l.l+l.r)/2,l.b+u/2,.4),this.levelGroup.add(p);let x=[],h=l.kind==="honey"?10:14,y=new Ui(l.id*77+5);for(let f=0;f<h;f++){let d=new ae(l.kind==="wind"?new Ft(1.6,.06,.06):new cn(l.kind==="honey"?.13:.22,8,6),new Ln({color:l.kind==="honey"?16765530:16777215,transparent:!0,opacity:l.kind==="honey"?.8:.55,depthWrite:!1,blending:l.kind==="honey"?si:bt}));this.levelGroup.add(d),x.push({m:d,u:y.range(0,1),v:y.range(.05,.95),s:y.range(.6,1.4)})}this.animated.push(f=>{for(let d of x)if(l.kind==="wind"){let g=(d.u+f*.35*d.s*Math.sign(l.force))%1;d.m.position.set(l.l+(g<0?g+1:g)*c,l.b+d.v*u,.6),d.m.scale.x=Math.sign(l.force)||1}else if(l.kind==="vent"){let g=(d.v+f*.5*d.s)%1;d.m.position.set((l.l+l.r)/2+Math.sin(f*3+d.u*9)*c*.35,l.b+g*u,.6),d.m.scale.setScalar(.6+g*1.2),d.m.material.opacity=.6*(1-g)}else d.m.position.set(l.l+d.u*c,l.b+.1+Math.abs(Math.sin(f*1.6*d.s+d.u*20))*u*.8,.6)})}for(let l of e.checkpoints){let c=B0();c.position.set(l.x,l.y,-1.2),this.cpMeshes.set(l.id,c),this.levelGroup.add(c)}for(let l of e.cannons){let c=H0();c.root.position.set(l.x,l.y,0),this.cannonMeshes.set(l.id,c),this.levelGroup.add(c.root)}for(let l of e.anchors){let c=z0();c.position.set(l.x,l.y,0),this.levelGroup.add(c),this.anchorMeshes.push({m:c,x:l.x,y:l.y}),this.animated.push(u=>{c.rotation.y=Math.sin(u*1.4)*.5,c.position.y=l.y+Math.sin(u*2)*.1})}if(!e.boss){let l=W0();l.position.set(e.exit.x,e.exit.y,-1.5),this.levelGroup.add(l),this.exitGate=l}for(let l of e.enemies)this.ensureEnemy(l.id,l.kind);if(e.boss){this.bossRig=I0(e.boss),this.dyn.add(this.bossRig.root);let l=new Ut(new kt({map:qt("#ff3030"),transparent:!0,opacity:0,depthWrite:!1,blending:bt}));l.scale.set(12,12,1),l.position.y=2,this.bossRig.root.add(l),this.bossAura=l;let c=new ae(new ms(1,1.5,32),new Ln({color:16724016,transparent:!0,opacity:.85,side:Sn,depthWrite:!1,blending:bt}));c.rotation.x=-Math.PI/2,c.visible=!1,this.dyn.add(c),this.slamMark=c}e.chase&&this.buildChase(s.theme),e.arena&&this.buildArenaDecor(e),this.cam.x=e.spawn.x+3,this.cam.y=e.spawn.y+3,this.cam.lookY=this.cam.y,this.sun.shadow.needsUpdate=!0}buildArenaDecor(e){let t=e.arena,n=this.theme;for(let s=t.l+4;s<t.r;s+=9){let r=new ae(new fn(.2,.2,14,8),S(16777215,{map:Qn(15214652,16777215,6)}));r.position.set(s,7,-4),this.levelGroup.add(r);let a=new ae(new cn(.4,10,8),S(16765503,{emissive:16755200,ei:2}));a.position.set(s,14.2,-4),this.levelGroup.add(a)}for(let s of[t.l-1.5,t.r+1.5]){let r=new ae(new yi(3,16,Wc,3,.2),S(n.side,{rough:.9,map:$s(n.side,20,9)}));r.position.set(s,8,0),r.castShadow=!0,r.receiveShadow=!0,this.levelGroup.add(r)}}buildChase(e){let t=new ce,n=e==="ginger",s=new ae(new Ft(6,70,12),S(n?3806728:2763312,{rough:.8,emissive:n?16729088:7811840,ei:.5}));s.position.set(-3,15,0),t.add(s);let r=S(n?16738842:16753722,{emissive:n?16729088:16746496,ei:2.5,opacity:.92});for(let o=0;o<18;o++){let l=new ae(new cn(1.6+o%3*.5,12,10),r);l.position.set(.5,-6+o*2.2,(o%5-2)*1.8),l.name="f",t.add(l)}let a=new Ut(new kt({map:qt("#ff7a2a"),transparent:!0,opacity:.8,depthWrite:!1,blending:bt}));a.scale.set(30,60,1),a.position.set(1,12,3),t.add(a),this.chaseGroup=t,this.dyn.add(t)}buildPlatform(e,t,n){let s=new ce,r=e.r-e.l,a=Math.min(e.t-e.b,14);s.position.set((e.l+e.r)/2,e.t,0);let o=S(t.side,{rough:.95,map:$s(t.side,18,1+e.variant)}),l=(c,u=!0)=>(c.castShadow=u,c.receiveShadow=!0,s.add(c),c);switch(e.kind){case"ground":case"ice":case"belt":case"bounce":case"brittle":{let c=new ae(new Ft(r,a,Wc),o);c.position.y=-a/2-.1,l(c);let u;if(e.kind==="ice")u=S(13627391,{rough:.08,metal:.15,emissive:2779816,ei:.2});else if(e.kind==="belt"){let p=Qn(4475477,2895674,Math.max(2,r/1.5)).clone();p.needsUpdate=!0,this.beltTex.push(p),u=new gi({map:p,roughness:.5,metalness:.5,color:14540253}),u.userData.belt=e.belt,p.userData.belt=e.belt}else e.kind==="bounce"?u=X0():e.kind==="brittle"?u=q0():u=S(t.top,{rough:.7});let m=new ae(new yi(r+.12,.5,Wc+.12,3,.18),u);if(m.position.y=-.2,l(m),e.kind==="bounce"){let p=new ae(new fn(.4,.4,.5,8),S(12634328,{metal:1,rough:.3}));p.position.y=-.7,s.add(p),s.userData.pad=!0}if(e.kind==="ground"||e.kind==="ice"){let p=new ae(new Ft(r+.2,.22,.16),S(t.topAccent,{rough:.4}));if(p.position.set(0,-.42,Wc/2+.06),s.add(p),r>5&&e.t>-1)for(let x=-r/2+3;x<r/2-1.5;x+=n.range(4,7)){let h=t.topProp(n);h&&(h.position.x+=x,h.position.y+=.05,h.traverse(y=>{y.castShadow=!0}),s.add(h))}}break}case"oneway":{let c=new ae(new yi(r,.42,3.4,3,.14),S(16777215,{map:Qn(15214652,16777215,r/1.5),rough:.35}));c.position.y=-.21,l(c);for(let u of[-1,1]){let m=new ae(new fn(.08,.08,1.6,6),S(15263976,{rough:.4}));m.position.set(u*(r/2-.4),-1,-1),s.add(m)}break}case"crumble":{let c=new ae(new yi(r,.8,3.6,3,.2),S(16777215,{map:Dc(13077066),rough:.9}));c.position.y=-.4,l(c);let u=new ae(new yi(r*.8,.1,2.6,2,.05),S(16777215,{rough:.5}));u.position.y=0,s.add(u);break}case"moving":{let c=new ae(new yi(r,.7,3.8,3,.2),S(9082792,{rough:.3,metal:.8}));c.position.y=-.35,l(c);let u=new ae(new Ft(r+.1,.12,3.9),S(16765503,{emissive:16755200,ei:1.6}));u.position.y=-.55,s.add(u);let m=new Ut(new kt({map:qt("#ffd23f"),transparent:!0,opacity:.4,depthWrite:!1,blending:bt}));m.scale.set(r*2,3,1),m.position.y=-.8,s.add(m);break}}return s}ensureEnemy(e,t){if(this.enemyMeshes.has(e))return this.enemyMeshes.get(e);let n=P0(t),s={ice:9425151,ginger:14193743,mall:16743115,workshop:11053248}[this.mode==="game"?this.themeId:""];return s&&n.root.traverse(r=>{let a=r.material;a&&a.color&&a.emissiveIntensity<.5&&a.color.lerp(new Ve(s),.4)}),this.enemyMeshes.set(e,n),this.dyn.add(n.root),n}heroRig(e){let t=this.rigs.get(e);return t||(t=Au(e),C0(t),t.root.visible=!1,this.rigs.set(e,t),this.dyn.add(t.root)),t}handleEvents(e,t){let n=this.particles,s=this.sparkles;for(let r of e)switch(r.t){case"jump":n.burst(r.x,r.y+.1,6,{color:16777215,speed:2.2,up:1,life:.45,size:.5,grav:1});break;case"land":n.burst(r.x,r.y+.1,8,{color:15398655,speed:3,up:1,life:.5,size:.55,grav:2});break;case"candy":s.burst(r.x,r.y,5,{color:[16731501,16777215,16765503],speed:3,life:.5,size:.3,grav:4});break;case"ornament":s.burst(r.x,r.y,40,{color:[16765503,16777215,16748451],speed:8,life:1.1,size:.5,grav:3}),this.rings.spawn(r.x,r.y,16765503,5);break;case"letter":s.burst(r.x,r.y,26,{color:[16726876,6937468,5090295,16765503],speed:6,life:.9,size:.45,grav:3}),this.rings.spawn(r.x,r.y,16777215,4);break;case"heart":s.burst(r.x,r.y,16,{color:[16726876,16748451],speed:4,life:.8,size:.45,grav:-1});break;case"life":s.burst(r.x,r.y,30,{color:[16765503,6937468],speed:6,life:1,size:.5,grav:0}),this.rings.spawn(r.x,r.y,6937468,5);break;case"kill":case"stomp":n.burst(r.x,r.y,16,{color:[2236962,5592405,16777215],speed:5,up:2,life:.6,size:.5,grav:7}),s.burst(r.x,r.y,8,{color:16765503,speed:5,life:.5,size:.3});break;case"clink":s.burst(r.x,r.y,10,{color:[16777215,16765503],speed:6,life:.35,size:.3});break;case"crate":n.burst(r.x,r.y,18,{color:[12658477,16765503,16777215],speed:6,up:3,life:.7,size:.5,grav:12});break;case"pound":n.burst(r.x,r.y+.2,28,{color:15398655,speed:7,up:1,life:.6,size:.6,grav:3}),this.rings.spawn(r.x,r.y+.1,16777215,(r.n??2.4)*1.4,!0);break;case"quake":n.burst(r.x,r.y+.2,40,{color:15398655,speed:9,up:1,life:.7,size:.7,grav:3}),this.rings.spawn(r.x,r.y+.1,16765503,7,!0);break;case"bounce":this.rings.spawn(r.x,r.y+.1,16735912,3.4,!0),s.burst(r.x,r.y,14,{color:[16735912,16777215],speed:5,up:3,life:.5,size:.4});break;case"hurt":s.burst(r.x,r.y,22,{color:[16724016,16777215],speed:8,life:.5,size:.45,grav:4}),this.reduceFlash||(this.flash=.5,this.hurtT=.7);break;case"die":s.burst(r.x,r.y,40,{color:[16724016,16765503,16777215],speed:10,life:1.1,size:.6,grav:4}),this.rings.spawn(r.x,r.y,16737894,6);break;case"check":s.burst(r.x,r.y+2.9,30,{color:[16765503,16771488],speed:5,life:1,size:.4,grav:2}),this.rings.spawn(r.x,r.y+2.9,16765503,5);break;case"cannon":n.burst(r.x+1,r.y,24,{color:[4473924,11184810,16753722],speed:7,life:.7,size:.8,grav:0}),this.rings.spawn(r.x+1,r.y,16753722,5);break;case"special":case"roll":s.burst(r.x,r.y+.8,8,{color:[16777215,10146047],speed:4,life:.35,size:.35,grav:0});break;case"snowtrail":n.burst(r.x,r.y,2,{color:16777215,speed:1.5,life:.45,size:.6,grav:0});break;case"spin":s.burst(r.x,r.y+.4,26,{color:[16765503,16777215],speed:8,life:.5,size:.4,grav:0}),this.rings.spawn(r.x,r.y+.4,16765503,5);break;case"break":case"secret":n.burst(r.x,r.y,30,{color:[9071173,13077066,16777215],speed:7,up:3,life:.9,size:.6,grav:12}),s.burst(r.x,r.y,20,{color:16765503,speed:5,life:.8,size:.4});break;case"crumble":n.burst(r.x,r.y,14,{color:[13077066,16777215],speed:3,life:.7,size:.5,grav:10});break;case"bossHit":s.burst(r.x,r.y,36,{color:[16765503,16777215,16742938],speed:9,life:.8,size:.6,grav:2}),this.rings.spawn(r.x,r.y,16765503,6),this.reduceFlash||(this.flash=.4);break;case"boom":r.n===3&&(this.rings.spawn(r.x,r.y,16765503,10),this.rings.spawn(r.x,r.y,16742938,16),this.rings.spawn(r.x,r.y,16777215,6)),s.burst(r.x,r.y,40,{color:[16742938,16765503,16724016],speed:9,life:.9,size:.8,grav:2}),n.burst(r.x,r.y,18,{color:[3355443,6710886],speed:5,life:1,size:1.2,grav:-1});break;case"bossSlam":this.rings.spawn(r.x,.2,16746564,9,!0),n.burst(r.x,.3,30,{color:[13421772,11176038],speed:8,up:1,life:.7,size:.9,grav:2});break;case"bossBonk":s.burst(r.x,r.y,24,{color:[16765503,16777215],speed:8,life:.6,size:.5});break;case"bossRoar":this.rings.spawn(r.x,r.y,16724016,14),this.reduceFlash||(this.flash=.35);break;case"poof":n.burst(r.x,r.y,10,{color:r.n===1?[16742938,16765503]:r.n===2?[10479871,16777215]:[16777215],speed:4,life:.5,size:.6,grav:0});break;case"shatter":s.burst(r.x,.3,14,{color:[10479871,16777215],speed:6,up:2,life:.6,size:.4,grav:10});break;case"summon":this.rings.spawn(r.x,r.y,11701759,7),s.burst(r.x,r.y,24,{color:[11701759,16777215],speed:6,life:.7,size:.5});break;case"bellAppear":s.burst(r.x,r.y,60,{color:[16765503,16777215],speed:10,life:1.4,size:.7,grav:0}),this.rings.spawn(r.x,r.y,16765503,12);break;case"win":s.burst(r.x,r.y+1,80,{color:[16726876,6937468,5090295,16765503,16777215],speed:12,life:1.6,size:.7,grav:5});break;case"swap":s.burst(r.x,r.y,22,{color:[16777215,10146047,16765503],speed:6,life:.5,size:.45,grav:0}),this.rings.spawn(r.x,r.y,16777215,4);break;case"hook":s.burst(r.x,r.y,14,{color:[16748451,16777215],speed:4,life:.5,size:.4});break;case"throw":n.burst(r.x,r.y,4,{color:16777215,speed:2,life:.3,size:.4});break;case"rolljump":s.burst(r.x,r.y+.3,14,{color:[16777215,16765503],speed:5,up:1,life:.4,size:.4,grav:0}),this.rings.spawn(r.x,r.y+.2,16765503,3,!0);break;case"drop":n.burst(r.x,r.y,5,{color:16777215,speed:2,life:.35,size:.4,grav:1});break;case"rescue":s.burst(r.x,r.y+1,30,{color:[16777215,10146047],speed:6,life:.8,size:.5,grav:-1}),this.rings.spawn(r.x,r.y+1,10146047,6);break;case"swoop":n.burst(r.x,r.y,8,{color:[16737894,16777215],speed:3,life:.4,size:.5,grav:0});break;case"respawn":s.burst(r.x,r.y+1,30,{color:[16777215,16765503],speed:6,life:.9,size:.5,grav:-1}),this.rings.spawn(r.x,r.y+1,16777215,5);break}}render(e,t){this.time+=t;let n=this.time;for(let s of this.animated)s(n);for(let s of this.beltTex)s.offset.x-=(s.userData.belt??0)*t*.12;this.particles.update(t),this.sparkles.update(t),this.rings.update(t),this.flash=Math.max(0,this.flash-t*2),this.grade.uniforms.time.value=this.time%10,this.grade.uniforms.flash.value=this.reduceFlash?0:this.flash*.08,this.hurtT=Math.max(0,this.hurtT-t);{let s=this.hurtT,r=Dy[this.themeId]??[1,1,1];this.grade.uniforms.tint.value.setRGB(r[0],r[1]*(1-s*.45),r[2]*(1-s*.5))}this.abyssMat&&(this.abyssMat.emissiveIntensity=.2+Math.sin(n*1.3)*.08),this.mode==="game"&&e?this.syncGame(e,t):this.mode==="backdrop"&&this.syncBackdrop(t),js[this.quality].post?this.composer.render(t):this.renderer.render(this.scene,this.camera)}syncBackdrop(e){if(this.cycle&&(this.cycleT+=e,this.cycleT>6)){this.cycleT=0;let c=Xn;this.backdropHero=c[(c.indexOf(this.backdropHero)+1)%c.length]}let t=this.heroRig(this.backdropHero);for(let[c,u]of this.rigs)u.root.visible=c===this.backdropHero;let n=this.time*.6,s=this.time%9,r="idle",a=0;if(s>3&&s<5.5)r="run";else if(s>=5.5&&s<6.4){r="jump";let c=(s-5.5)/.9;a=Math.sin(c*Math.PI)*1.4,c>.5&&(r="fall")}else s>=6.4&&s<7.4?r="roll":s>=7.4&&s<8.2&&(r="win");t.root.position.set(5,a,0),t.root.rotation.y=-1.15+Math.sin(n)*.4,Oc(t,{anim:r,t:this.time,vx:r==="run"?8:0,vy:0,squash:0,invuln:0,facing:1,speed:0});let o=this.camera.aspect,l=this.heroFocus?2.6:3.4;this.camera.position.set(5-l-.4+Math.sin(this.time*.2)*.6,1.3,o<1.4?11:7.2),this.camera.lookAt(5-l,1.9,0),this.sun.position.set(-1,14,10),this.lightTarget.position.set(5,0,0),this.ambient.update(e,this.time,5,3)}syncGame(e,t){let n=e.level,s=e.p,r=this.time;e.state==="complete"?this.winT+=t:this.winT=0;let a=!!n.arena,o=(a?24:n.autorun?16.5:14.5)*this.zoom*(1-Math.min(.28,this.winT*.22)),l=this.camera.aspect,c=l<1.5?o*(1.5/l)**.6:o,u=s.x+s.facing*(n.autorun?3:2.5)+s.vx*.12,m=s.y+2.6;if(a&&e.boss){u=(s.x+e.boss.x)/2;let v=n.arena,_=c*Math.tan(this.camera.fov*Math.PI/360)*l;u=Math.max(v.l+_-1,Math.min(v.r-_+1,u)),u=Math.max(s.x-_*.8,Math.min(s.x+_*.8,u)),m=4.6}s.vy<-14&&s.mode!=="dead"&&(m-=Math.min(3.2,(-s.vy-14)*.22)),s.mode==="dead"&&(u=this.cam.x,m=this.cam.y),n.chase&&(u=Math.max(u,n.chase.x+9));let p=1-Math.pow(.0015,t);this.cam.x+=(u-this.cam.x)*Math.min(1,p*(a?1.2:1));let x=1-Math.pow(.02,t);this.cam.y+=(Math.max(m,2.8)-this.cam.y)*x,this.cam.lookY=this.cam.y-.6,this.camShake=e.shake*this.shakeScale;let h=(Math.random()-.5)*this.camShake*.7,y=(Math.random()-.5)*this.camShake*.7;{let v=s.anim==="dash"||s.anim==="snow"||s.anim==="flight"||s.anim==="roll",_=40+Math.min(5,Math.max(0,Math.abs(s.vx)-8)*.6)+(v?2:0)+(s.mode==="flight"?3:0);this.fovCur+=(_-this.fovCur)*Math.min(1,t*4),Math.abs(this.camera.fov-this.fovCur)>.02&&(this.camera.fov=this.fovCur,this.camera.updateProjectionMatrix())}this.camera.position.set(this.cam.x+h,this.cam.y+2.6+y,c),this.camera.lookAt(this.cam.x+h,this.cam.lookY,0);let f=this.theme.sunDir;this.sun.position.set(this.cam.x+f[0]*22,this.cam.y+f[1]*22,f[2]*22),this.lightTarget.position.set(this.cam.x,this.cam.y-2,0),this.rim.position.set(this.cam.x+8,this.cam.y+9,-16),this.rim.target.position.set(this.cam.x,this.cam.y-1,0),this.ambient.update(t,r,this.cam.x,this.cam.y);let d=(v,_=42)=>Math.abs(v-this.cam.x)<_;for(let v of n.platforms){let _=this.platMeshes.get(v.id);_&&(v.kind==="moving"?_.position.set((v.l+v.r)/2,v.t,0):v.kind==="crumble"?v.fallen?(_.userData.fy=(_.userData.fy??0)-v.fallV*t,_.position.y=v.t+_.userData.fy,_.rotation.z+=t*.8,_.visible=_.position.y>-30):(_.userData.fy=0,_.visible=!0,_.rotation.z=0,_.position.y=v.t,v.crumbleT>=0&&(_.position.x=(v.l+v.r)/2+Math.sin(r*60)*.06)):v.kind==="brittle"&&(_.visible=!v.broken))}for(let v of n.pickups){let _=this.pickMeshes.get(v.id);if(_||(_=v.kind==="candy"?L0():v.kind==="ornament"?k0():v.kind==="letter"?D0(v.letter):v.kind==="heart"?N0():v.kind==="life"?U0():F0(),this.pickMeshes.set(v.id,_),this.levelGroup.add(_)),_.visible=!v.taken&&d(v.x,40),!_.visible)continue;let I=Math.sin(r*3+v.id)*(v.kind==="candy"?.08:.15);_.position.set(v.x,v.y+I,0),_.rotation.y=v.kind==="letter"?Math.sin(r*1.8+v.id)*.5:r*(v.kind==="candy"?2.5:1.8)+v.id,v.kind==="bell"&&(_.rotation.z=Math.sin(r*4)*.12),v.kind==="ornament"&&_.scale.setScalar(1+.09*Math.sin(r*4+v.id))}for(let v of n.crates){let _=this.crateMeshes.get(v.id);_&&(_.visible=!v.broken&&d(v.x))}for(let v of n.hazards){let _=this.hazMeshes.get(v.id);if(_&&(_.visible=d(v.l),v.kind==="fire")){_.visible=_.visible&&(v.active||v.warn);let I=v.active?1:.18+Math.sin(r*40)*.05;_.scale.set(1,I,1),_.children.forEach((C,N)=>{C.name==="flame"&&(C.rotation.y=r*(3+N))})}}for(let v of n.checkpoints){let _=this.cpMeshes.get(v.id);if(!_)continue;let I=_.getObjectByName("glow"),C=_.getObjectByName("lamp");I.material.opacity=v.active?.8+Math.sin(r*5)*.15:0,C.material.emissiveIntensity=v.active?2.2:.3+Math.sin(r*3+v.id)*.12}for(let v of n.cannons){let _=this.cannonMeshes.get(v.id);_&&(_.barrel.rotation.z=v.angle)}if(this.exitGate){let v=this.exitGate.getObjectByName("bow");v&&(v.rotation.y=r),this.gateAcc+=t,this.gateAcc>.25&&d(n.exit.x,22)&&(this.gateAcc=0,this.sparkles.burst(n.exit.x+(Math.random()-.5)*4,n.exit.y+3+Math.random()*2,2,{color:[16765503,16777215],speed:1.5,life:1,size:.4,grav:-.5}))}for(let v of this.anchorMeshes){let _=s.hero==="elf"&&Math.abs(v.x-s.x)<8&&Math.abs(v.y-(s.y+1))<7,I=v.m.scale.x;v.m.scale.setScalar(I+((_?1.5:1)-I)*.15)}for(let v of n.enemies){let _=this.ensureEnemy(v.id,v.kind),I=(v.alive||v.deadT>0)&&d(v.x,45);if(_.root.visible=I,!I)continue;_.root.userData.born===void 0&&(_.root.userData.born=this.time);let C=Math.min(1,(this.time-_.root.userData.born)*3),N=C<1?1+Math.sin(C*Math.PI)*.25:1,B=v.dir;if(_.root.position.set(v.x,v.y,0),_.root.rotation.y=Vc(_.root.rotation.y,B>0?-.45:Math.PI+.45,.2),this.blob("e"+v.id,v.x,this.groundY(n,v.x,v.y),v.w*1.2,v.alive&&v.kind!=="drone"?.3:v.alive?.22:0),!v.alive){let G=Math.max(0,v.deadT/.6);_.root.scale.set(1+(1-G)*.4,Math.max(.05,G*.5),1+(1-G)*.4);continue}_.root.scale.set(N*C,N*C,N*C);let D=this.clay?Math.floor(v.t*12)/12:v.t,O=Math.sin(D*9);_.inner.position.y=v.kind==="drone"?0:Math.abs(O)*.06,_.inner.rotation.z=v.kind==="drone"?-B*.15:O*.06,_.parts.forEach((G,J)=>{v.kind==="drone"?G.rotation.y=r*30:G.rotation.z=Math.sin(D*9+J*Math.PI)*.7}),v.kind==="gremlin"&&_.inner.scale.set(1-Math.min(.2,Math.abs(v.vy)*.012)+(v.onGround?-.05:.05),1+Math.min(.25,Math.abs(v.vy)*.02),1)}let g=this.heroRig(s.hero);s.partner!==s.hero&&this.heroRig(s.partner);for(let[v,_]of this.rigs)_.root.visible=v===s.hero&&s.mode!=="cannon"||v===s.partner&&v!==s.hero&&s.mode==="normal"&&s.partner!==s.hero;g.root.position.set(s.x,s.y,0),this.turn=Vc(this.turn,s.facing>0?-.5:Math.PI+.5,1-Math.pow(1e-4,t)),g.root.rotation.y=this.turn;let b=e.state==="complete"&&s.mode!=="dead"?"win":s.anim;this.heroFx(e,t,b);let M=this.clay?Math.floor(r*12)/12:r,T=Math.floor(r*12);if(this.clay?(g.root.position.x+=this.jit(1,T,.05),g.root.position.y+=Math.abs(this.jit(2,T,.03)),g.root.rotation.z=this.jit(3,T,.07)):g.root.rotation.z=0,Oc(g,{anim:b,t:M,vx:s.vx,vy:s.vy,squash:s.landSquash,invuln:s.mode==="dead"?0:s.invuln,facing:s.facing,speed:Math.abs(s.vx)}),s.partner!==s.hero){let v=this.heroRig(s.partner),_=s.trail,I=Math.max(0,_.length-18),C=_[I]??{x:s.x,y:s.y},N=_[Math.max(0,I-3)]??C,B=C.x-N.x,D=(C.y-N.y)/.05;v.root.position.set(C.x-s.facing*.9,C.y,-.6),this.partnerTurn=Vc(this.partnerTurn,s.facing>0?-.5:Math.PI+.5,1-Math.pow(1e-4,t)),v.root.rotation.y=this.partnerTurn,v.root.scale.setScalar(Y0(s.partner)*.78),Oc(v,{anim:e.state==="complete"?"win":Math.abs(D)>1.2?D>0?"jump":"fall":Math.abs(B)>.01?"run":"idle",t:M,vx:B*60,vy:D,squash:0,invuln:0,facing:s.facing,speed:Math.abs(B)*60})}if(this.bossRig&&e.boss){let v=e.boss,_=this.bossRig;_.root.visible=v.state!=="dead"||v.dying>.2,_.root.position.set(v.x,v.y,0),_.root.rotation.y=Vc(_.root.rotation.y,v.dir>0?-.35:Math.PI+.35,.15);let I=1,C=1,N=0,B=0;switch(v.state){case"telegraph":B=Math.sin(r*70)*.05,I=1+Math.sin(v.t*12)*.05,v.attack==="slam"&&(I=.85+v.t*.1,C=1.1),v.attack==="charge"&&(N=.25);break;case"attack":v.attack==="charge"&&(N=-.2*v.dir),v.attack==="slam"&&(I=v.vy>0?1.15:.9,C=1/I);break;case"stunned":N=Math.sin(r*6)*.08,I=.92;break;case"hurt":B=Math.sin(r*80)*.1;break;case"dead":I=Math.max(.1,v.dying/2.2),B=Math.sin(r*70)*.15;break}if(_.body.scale.set(C,I,C),_.body.position.x=B,_.body.rotation.z=N,_.arms.forEach((O,G)=>{O.rotation.z=Math.sin(r*2+G)*.1+(v.state==="telegraph"?1.2:0)+(v.state==="attack"&&v.attack==="slam"?2.5:0)}),this.bossAura&&(this.bossAura.material.opacity=v.state==="telegraph"?.35+.3*Math.sin(r*18):0),this.slamMark){let O=v.state==="telegraph"&&v.attack==="slam";this.slamMark.visible=O,O&&(this.slamMark.position.set(v.targetX,.15,0),this.slamMark.scale.setScalar(1.2+.2*Math.sin(r*14)))}this.blob("boss",v.x,.03,v.w*1.1,_.root.visible&&v.y<4?.35:0),_.stars.visible=v.state==="stunned",_.stars.position.set(0,v.h+.6,0),_.stars.rotation.y=r*4;let D=v.flash>0&&Math.floor(v.flash*20)%2===0||v.state==="telegraph"&&Math.floor(v.t*14)%2===0;for(let O of _.mats)O.userData.be===void 0&&(O.userData.be=O.emissive.getHex(),O.userData.bi=O.emissiveIntensity),O.emissive.setHex(D?16724016:O.userData.be),O.emissiveIntensity=D?.9:O.userData.bi}let R=new Set;for(let v of e.projectiles){R.add(v.id);let _=this.projMeshes.get(v.id);if(_||(_=this.buildProj(v),this.projMeshes.set(v.id,_),this.dyn.add(_)),_.position.set(v.x,v.y,0),v.kind==="icicle"){let I=_.getObjectByName("mark");I&&(I.visible=v.warn>0,I.position.y=-v.y+.1,I.scale.setScalar(1+Math.sin(r*25)*.15)),_.visible=!0,_.position.y+=v.warn>0?Math.sin(r*40)*.05:0}v.warn<=0&&(v.kind==="fire"||v.kind==="ice"||v.kind==="gift")&&Math.random()<.5&&this.sparkles.burst(v.x,v.y,1,{color:v.kind==="fire"?[16746547,16765503]:v.kind==="ice"?[10479871,16777215]:[16765503,6937468],speed:.8,life:.35,size:.35,grav:0}),v.kind==="gift"&&(_.rotation.z=r*10),(v.kind==="fire"||v.kind==="ice")&&(_.rotation.z=r*8),v.kind==="wave"&&_.scale.set(1,.9+Math.sin(r*20)*.1,1)}for(let[v,_]of this.projMeshes)R.has(v)||(this.dyn.remove(_),this.projMeshes.delete(v));this.chaseGroup&&n.chase&&(this.chaseGroup.position.set(n.chase.x,0,0),this.chaseGroup.children.forEach((v,_)=>{v.name==="f"&&(v.position.y=-6+_*2.2+Math.sin(r*5+_)*.5,v.position.x=.5+Math.sin(r*3+_)*.6)})),this.dead=s.mode==="dead"}groundY(e,t,n){let s=-99;for(let r of e.platforms)r.broken||r.fallen||t<r.l||t>r.r||r.t<=n+.15&&r.t>s&&(s=r.t);return s===-99?n:s}blobGeo=new Us(.5,20);blobMat=new Ln({color:0,transparent:!0,opacity:.3,depthWrite:!1});blob(e,t,n,s,r){let a=this.blobs.get(e);if(!a){if(r<=0)return;a=new ae(this.blobGeo,this.blobMat.clone()),a.rotation.x=-Math.PI/2,a.renderOrder=1,this.dyn.add(a),this.blobs.set(e,a)}a.visible=r>0,a.visible&&(a.position.set(t,n+.04,.2),a.scale.set(s,s*.55,1),a.material.opacity=r)}heroFx(e,t,n){let s=e.p,r=e.level,a=this.groundY(r,s.x,s.y),o=Math.max(0,s.y-a);if(this.blob("hero",s.x,a,1.5*Math.max(.5,1-o*.1),s.mode==="cannon"?0:.38*Math.max(.3,1-o*.07)),s.partner!==s.hero&&s.mode==="normal"){let l=s.trail[Math.max(0,s.trail.length-18)];l&&this.blob("partner",l.x-s.facing*.9,this.groundY(r,l.x,l.y),1.1,.3)}else this.blob("partner",0,0,1,0);n==="run"&&s.onGround&&(this.runAcc+=t,this.runAcc>.13&&(this.runAcc=0,this.particles.burst(s.x-s.facing*.45,s.y+.06,2,{color:16777215,speed:1.1,up:.7,life:.4,size:.42,grav:0}))),(n==="roll"||n==="dash"||n==="snow"||n==="flight")&&(this.trailAcc+=t,this.trailAcc>.035&&(this.trailAcc=0,this.sparkles.burst(s.x,s.y+.8,2,{color:[16777215,10146047,16765503],speed:.5,life:.35,size:.55,grav:0}))),s.hero==="frosty"&&s.mode==="normal"&&r.hazards.some(c=>c.kind==="fire"&&Math.abs((c.l+c.r)/2-s.x)<3.4&&Math.abs(c.b-s.y)<3&&(c.active||c.warn))&&(this.fireAcc+=t,this.fireAcc>.09&&(this.fireAcc=0,this.particles.burst(s.x,s.y+1.4,2,{color:[16777215,12577279],speed:.8,up:2.2,life:.6,size:.5,grav:-2})))}buildProj(e){let t=new ce,n=(s,r)=>{let a=new Ut(new kt({map:qt(s),transparent:!0,opacity:.8,depthWrite:!1,blending:bt}));return a.scale.set(r,r,1),a};switch(e.kind){case"gift":t.add(new ae(new Ft(.6,.6,.6),S(3120708,{rough:.4}))),t.add(new ae(new Ft(.1,.64,.64),S(16765503))),t.add(new ae(new Ft(.64,.1,.64),S(16765503)));break;case"fire":t.add(new ae(new cn(.45,12,10),S(16742938,{emissive:16733440,ei:3}))),t.add(n("#ff8833",3));break;case"ice":t.add(new ae(new ps(.5),S(10479871,{emissive:3386111,ei:2.5,rough:.1}))),t.add(n("#88ddff",3));break;case"wave":{let s=new ae(new ln(.6,1.2,8),S(16746564,{emissive:16733440,ei:2.5,opacity:.9}));s.rotation.z=e.vx>0?-Math.PI/2:Math.PI/2,t.add(s),t.add(n("#ff8844",3));break}case"icicle":{let s=new ae(new ln(.45,1.8,6),S(12578815,{emissive:4500223,ei:1.2,rough:.1}));s.rotation.z=Math.PI,t.add(s);let r=new ae(new ms(.5,.8,24),new Ln({color:16724016,transparent:!0,opacity:.8,side:Sn,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.name="mark",t.add(r);break}}return t}};function Yn(i,e,t,n,s,r){return{id:i,kind:e,l:t,r:n,t:s,b:r,dx:0,dy:0,broken:!1,fallen:!1,crumbleT:-1,respawnT:0,fallV:0,cx:(t+n)/2,cy:s,ax:0,ay:0,speed:0,phase:0,belt:0,variant:0}}var Ks=()=>({left:!1,right:!1,up:!1,down:!1,jump:!1,jumpPressed:!1,rollPressed:!1,specialPressed:!1,swapPressed:!1,downPressed:!1});var np=["left","right","down","jump","roll","special","swap","pause"],ip={left:"Move left",right:"Move right",up:"Up",down:"Down / ground pound",jump:"Jump",roll:"Roll",special:"Special",swap:"Swap hero",pause:"Pause"},go={left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],jump:["Space","KeyZ"],roll:["ShiftLeft","ShiftRight","KeyX"],special:["KeyC","KeyE"],swap:["Tab","KeyQ"],pause:["Escape","KeyP"]},sp="jingle-jungle-jam-save-v1";function Xr(){return{version:1,unlocked:0,results:{},lead:"frosty",partner:"elf",heroesSeen:!1,settings:{quality:"high",gfx:4,music:.6,sfx:.8,keys:JSON.parse(JSON.stringify(go)),shake:!0,reduceFlash:!1,showFps:!1,zoom:1,autoQuality:!0,difficulty:"normal",practice:!1,textSize:1,fpsCap:0,haptics:!0,clay:!0},stats:{}}}function rp(){let i=Uy();return xo.all=!!i.settings.unlockAll,i}function Uy(){try{let i=localStorage.getItem(sp);if(!i)return Xr();let e=JSON.parse(i),t=Xr(),n={...t,...e,settings:{...t.settings,...e.settings,keys:{...t.settings.keys,...e.settings?.keys??{}}}};return(e.settings?.gfx??0)<4&&(e.settings?.mobileInit||(n.settings.quality="high"),n.settings.gfx=4),n}catch{return Xr()}}function hn(i){try{localStorage.setItem(sp,JSON.stringify(i))}catch{}}function ap(i){return btoa(unescape(encodeURIComponent(JSON.stringify({...i,settings:{...i.settings,keys:void 0}}))))}function op(i,e){try{let t=JSON.parse(decodeURIComponent(escape(atob(i.trim()))));if(t.version!==1||typeof t.unlocked!="number"||typeof t.results!="object")return null;let n=Xr();return{...n,...t,settings:{...n.settings,...t.settings,keys:e.settings.keys},stats:t.stats??{}}}catch{return null}}var tp=8,qr=i=>i<tp?0:Math.ceil((i-tp+1)*2.2);function Qs(i){let e=0;for(let t of Object.values(i))e+=2+t.ornaments+(t.letters>=5?1:0);return e}var xo={all:!1},ss=(i,e)=>xo.all||Qs(e)>=qr(Xn.indexOf(i)),lp=(i,e)=>xo.all||i<=e;var qc=class{keys=JSON.parse(JSON.stringify(go));held=new Set;pressedKeys=new Set;padPrev={};padNow={};touch={left:!1,right:!1,up:!1,down:!1,jump:!1};touchEdges=new Set;touchPress(e){this.touchEdges.add(e)}onAnyKey=null;rebinding=null;constructor(){window.addEventListener("keydown",e=>{if(this.rebinding){e.preventDefault();let t=this.rebinding;this.rebinding=null,t(e.code);return}["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),e.repeat||this.pressedKeys.add(e.code),this.held.add(e.code),this.onAnyKey?.(e.code)}),window.addEventListener("keyup",e=>this.held.delete(e.code)),window.addEventListener("blur",()=>this.held.clear())}k(e){return this.keys[e].some(t=>this.held.has(t))}kp(e){return this.keys[e].some(t=>this.pressedKeys.has(t))}pad(e){return!!this.padNow[e]}padp(e){return!!this.padNow[e]&&!this.padPrev[e]}pollPad(){this.padPrev=this.padNow,this.padNow={};let e=navigator.getGamepads?navigator.getGamepads():[];for(let t of e){if(!t)continue;let n=t.axes[0]??0,s=t.axes[1]??0,r=a=>!!t.buttons[a]?.pressed;(n<-.35||r(14))&&(this.padNow.left=!0),(n>.35||r(15))&&(this.padNow.right=!0),(s>.6||r(13))&&(this.padNow.down=!0),(s<-.6||r(12))&&(this.padNow.up=!0),r(0)&&(this.padNow.jump=!0),(r(2)||r(5))&&(this.padNow.roll=!0),(r(1)||r(7))&&(this.padNow.special=!0),(r(3)||r(4))&&(this.padNow.swap=!0),r(9)&&(this.padNow.pause=!0)}}frame(){this.pollPad();let e=Ks(),t=this.touch,n=this.touchEdges;return e.left=this.k("left")||this.pad("left")||t.left,e.right=this.k("right")||this.pad("right")||t.right,e.up=this.k("up")||this.pad("up")||t.up,e.down=this.k("down")||this.pad("down")||t.down,e.jump=this.k("jump")||this.pad("jump")||t.jump,e.jumpPressed=this.kp("jump")||this.padp("jump")||n.has("jump"),e.rollPressed=this.kp("roll")||this.padp("roll")||n.has("roll"),e.specialPressed=this.kp("special")||this.padp("special")||n.has("special"),e.swapPressed=this.kp("swap")||this.padp("swap")||n.has("swap"),e.downPressed=this.kp("down")||this.padp("down")||n.has("down"),this.pausePressed=this.kp("pause")||this.padp("pause")||n.has("pause"),n.clear(),this.pressedKeys.clear(),e}pausePressed=!1};var Yc=i=>440*Math.pow(2,(i-69)/12),cp=[{tempo:118,root:60,scale:[0,2,4,7,9],bass:[0,-1,0,3,0,-1,2,-1],lead:[4,-1,2,4,7,-1,4,2,0,-1,2,4,2,-1,0,-1],wave:"triangle",swing:.1},{tempo:104,root:57,scale:[0,2,3,7,8],bass:[0,-1,-1,0,3,-1,2,-1],lead:[7,-1,4,-1,3,-1,4,7,8,-1,7,-1,3,2,0,-1],wave:"sine",swing:0},{tempo:126,root:62,scale:[0,2,4,5,7,9],bass:[0,0,2,0,4,4,2,0],lead:[0,2,4,5,7,5,4,2,0,4,7,9,7,4,2,0],wave:"square",swing:.15},{tempo:132,root:55,scale:[0,2,4,7,9],bass:[0,-1,0,0,5,-1,5,3],lead:[9,7,4,7,9,7,4,2,0,2,4,7,4,2,0,-1],wave:"sawtooth",swing:.05},{tempo:138,root:52,scale:[0,3,5,7,10],bass:[0,0,-1,0,3,3,-1,5],lead:[0,3,5,7,10,7,5,3,0,-1,3,5,7,-1,5,3],wave:"square",swing:0},{tempo:150,root:50,scale:[0,2,3,5,7,8,10],bass:[0,0,0,3,0,0,5,3],lead:[7,7,5,3,7,10,8,7,5,3,5,7,3,2,0,-1],wave:"sawtooth",swing:0}],$c=class{ctx=null;master;musicGain;sfxGain;noiseBuf;musicVol=.6;sfxVol=.8;pan=0;muted=!1;ducked=!1;candyStreak=0;lastCandy=0;ambSrc=null;ambGain=null;theme=-1;step=0;nextTime=0;timer=null;intensity=0;playing=!1;init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.8;let n=t.createDynamicsCompressor();this.master.connect(n),n.connect(t.destination),this.musicGain=t.createGain(),this.musicGain.gain.value=this.musicVol*.5,this.musicGain.connect(this.master),this.sfxGain=t.createGain(),this.sfxGain.gain.value=this.sfxVol,this.sfxGain.connect(this.master);let s=t.sampleRate;this.noiseBuf=t.createBuffer(1,s,t.sampleRate);let r=this.noiseBuf.getChannelData(0);for(let a=0;a<s;a++)r[a]=Math.random()*2-1}setVolumes(e,t){this.musicVol=e,this.sfxVol=t,this.ctx&&(this.musicGain.gain.value=e*.5*(this.ducked?.25:1),this.sfxGain.gain.value=t)}toggleMute(){return this.muted=!this.muted,this.ctx&&(this.master.gain.value=this.muted?0:.8),this.muted}setDuck(e){this.ducked=e,this.setVolumes(this.musicVol,this.sfxVol)}setAmbient(e){let t=this.ctx;if(!t)return;if(this.ambSrc){try{this.ambSrc.stop()}catch{}this.ambSrc=null}if(!e)return;let s={ice:[.09,500,"bandpass",.7],forest:[.03,1800,"bandpass",.5],ginger:[.04,300,"lowpass",.6],mall:[.035,700,"lowpass",.5],workshop:[.07,160,"lowpass",1.2]}[e];if(!s)return;let r=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain();r.buffer=this.noiseBuf,r.loop=!0,a.type=s[2],a.frequency.value=s[1],a.Q.value=s[3],o.gain.value=s[0],r.connect(a),a.connect(o),o.connect(this.sfxGain),r.start(),this.ambSrc=r,this.ambGain=o}tone(e,t,n,s,r=0,a=0,o){let l=this.ctx;if(!l)return;let c=l.currentTime+r,u=l.createOscillator(),m=l.createGain();u.type=n,u.frequency.setValueAtTime(e,c),a&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e+a),c+t),m.gain.setValueAtTime(1e-4,c),m.gain.exponentialRampToValueAtTime(s,c+.008),m.gain.exponentialRampToValueAtTime(1e-4,c+t),u.connect(m),this.out(m,o),u.start(c),u.stop(c+t+.02)}out(e,t){let n=this.ctx;if(this.pan!==0&&!t&&n.createStereoPanner){let s=n.createStereoPanner();s.pan.value=this.pan,e.connect(s),s.connect(this.sfxGain)}else e.connect(t??this.sfxGain)}noise(e,t,n=0,s=800,r){let a=this.ctx;if(!a)return;let o=a.currentTime+n,l=a.createBufferSource(),c=a.createBiquadFilter(),u=a.createGain();l.buffer=this.noiseBuf,c.type="highpass",c.frequency.value=s,u.gain.setValueAtTime(t,o),u.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(u),this.out(u,r),l.start(o,Math.random()*.5),l.stop(o+e+.02)}sfx(e,t=0,n=0){if(this.ctx){this.pan=n;try{this.play(e,t)}finally{this.pan=0}}}play(e,t){switch(e){case"jump":this.tone(330,.16,"square",.18,0,330);break;case"doublejump":this.tone(520,.14,"square",.16,0,400);break;case"land":this.noise(.08,.15,0,300);break;case"candy":{let n=this.ctx.currentTime;this.candyStreak=n-this.lastCandy<.55?Math.min(9,this.candyStreak+1):0,this.lastCandy=n;let s=1+this.candyStreak*.07;this.tone(1200*s,.09,"triangle",.16),this.tone(1800*s,.12,"sine",.1,.05);break}case"step":this.noise(.04,.05,0,900+Math.random()*500);break;case"beat":this.tone(70,.12,"sine",.35),this.tone(60,.14,"sine",.3,.16);break;case"rumble":this.noise(.5,.1+t*.25,0,60),this.tone(48,.5,"sawtooth",.05+t*.12);break;case"start":[523,659,784,1046].forEach((n,s)=>this.tone(n,.25,"triangle",.18,s*.09));break;case"swoop":this.tone(600,.35,"sawtooth",.1,0,-450);break;case"rolljump":this.tone(400,.2,"square",.12,0,500);break;case"rescue":[392,523,659].forEach((n,s)=>this.tone(n,.2,"sine",.2,s*.08));break;case"drop":this.tone(300,.1,"triangle",.1,0,-150);break;case"ornament":[660,880,1320,1760].forEach((n,s)=>this.tone(n,.35,"sine",.22,s*.08));break;case"letter":[784,988,1175].forEach((n,s)=>this.tone(n,.22,"triangle",.2,s*.06));break;case"heart":[523,659,784].forEach((n,s)=>this.tone(n,.18,"triangle",.2,s*.07));break;case"life":[523,659,784,1046,1318].forEach((n,s)=>this.tone(n,.2,"square",.15,s*.07));break;case"stomp":{let n=1+Math.min(8,t)*.09;this.tone(220*n,.12,"square",.22,0,-140),this.noise(.08,.15),t>=2&&this.tone(660*n,.15,"triangle",.15,.05);break}case"kill":this.tone(300,.15,"sawtooth",.14,0,-200);break;case"clink":this.tone(1400,.08,"square",.12),this.tone(900,.1,"square",.1,.03);break;case"hurt":this.tone(300,.3,"sawtooth",.22,0,-220);break;case"die":[440,330,247,165].forEach((n,s)=>this.tone(n,.25,"triangle",.25,s*.14));break;case"roll":this.noise(.25,.12,0,500),this.tone(160,.25,"sawtooth",.08,0,140);break;case"special":this.tone(500,.3,"sawtooth",.14,0,600),this.noise(.2,.1,0,1500);break;case"bounce":this.tone(200,.35,"sine",.3,0,700);break;case"poundStart":this.tone(500,.2,"sawtooth",.1,0,-380);break;case"pound":this.tone(90,.35,"sine",.4,0,-50),this.noise(.3,.25,0,200);break;case"crate":this.noise(.18,.25,0,400),this.tone(180,.12,"square",.12);break;case"break":case"secret":[392,494,587,784].forEach((n,s)=>this.tone(n,.25,"triangle",.2,s*.07)),this.noise(.3,.2,0,300);break;case"check":[659,784,988].forEach((n,s)=>this.tone(n,.3,"sine",.2,s*.1));break;case"cannon":this.tone(80,.4,"sine",.5,0,-40),this.noise(.35,.3,0,200);break;case"cannonEnter":this.tone(180,.15,"square",.12,0,120);break;case"throw":this.tone(420,.12,"square",.12,0,300);break;case"spin":[880,1100,880,1320].forEach((n,s)=>this.tone(n,.12,"sine",.16,s*.07));break;case"hook":this.tone(700,.2,"triangle",.15,0,500);break;case"swap":this.tone(600,.1,"triangle",.15),this.tone(900,.12,"triangle",.15,.07);break;case"quake":this.tone(60,.5,"sine",.5,0,-20),this.noise(.4,.3,0,120);break;case"crumble":this.noise(.3,.2,0,250);break;case"bossHit":this.tone(140,.4,"sawtooth",.3,0,-90),this.noise(.3,.3,0,300);break;case"bossRoar":this.tone(90,.8,"sawtooth",.35,0,-40),this.tone(70,.8,"square",.2),this.noise(.6,.2,0,150);break;case"bossTele":this.tone(300,.2,"square",.12),this.tone(300,.2,"square",.12,.25);break;case"bossSlam":this.tone(60,.6,"sine",.6,0,-30),this.noise(.5,.35,0,100);break;case"bossBonk":this.tone(100,.4,"square",.3,0,-60),this.noise(.3,.3,0,200);break;case"bossShoot":this.tone(700,.2,"sawtooth",.12,0,-450);break;case"shatter":this.noise(.25,.2,0,3e3),this.tone(1800,.12,"triangle",.1,0,-900);break;case"boom":this.noise(.5,.35,0,100),this.tone(80,.5,"sine",.4,0,-40);break;case"summon":this.tone(200,.4,"triangle",.18,0,400);break;case"bellAppear":case"win":[784,988,1175,1568,1175,1568,1976].forEach((n,s)=>this.tone(n,.4,"sine",.25,s*.12));break;case"ui":this.tone(660,.07,"triangle",.15);break;case"uiOk":this.tone(660,.07,"triangle",.15),this.tone(990,.1,"triangle",.15,.06);break;case"gameover":[330,311,294,262].forEach((n,s)=>this.tone(n,.4,"sawtooth",.2,s*.25));break;case"respawn":this.tone(400,.2,"sine",.15,0,400);break}}playTheme(e){this.ctx&&(this.theme===e&&this.playing||(this.theme=e,this.step=0,this.nextTime=this.ctx.currentTime+.1,this.playing=!0,this.timer===null&&(this.timer=window.setInterval(()=>this.schedule(),60))))}stopMusic(){this.playing=!1,this.theme=-1,this.timer!==null&&(clearInterval(this.timer),this.timer=null)}setIntensity(e){this.intensity=e}schedule(){let e=this.ctx;if(!e||!this.playing)return;let t=cp[this.theme]??cp[0],n=60/t.tempo/2;for(;this.nextTime<e.currentTime+.3;){let s=this.step,r=this.nextTime-e.currentTime+(s%2?t.swing*n:0),a=Math.floor(s/16)%4,o=t.bass[Math.floor(s/2)%t.bass.length];s%2===0&&o>=0&&this.tone(Yc(t.root-24+t.scale[o%t.scale.length]+12*Math.floor(o/t.scale.length)),n*1.8,"triangle",.32,r,0,this.musicGain);let l=t.lead[s%t.lead.length];if(l>=0&&(a%2===0||this.intensity>.3)){let c=t.root+12+t.scale[l%t.scale.length]+12*Math.floor(l/t.scale.length);this.tone(Yc(c),n*.9,t.wave,.1,r,0,this.musicGain),s%4===0&&this.tone(Yc(c+12),n*1.5,"sine",.07,r+.01,0,this.musicGain)}s%8===0&&this.tone(120,.18,"sine",.35,r,-80,this.musicGain),this.intensity>.2&&s%2===1&&this.noise(.05,.05,r,6e3,this.musicGain),this.intensity>.6&&s%8===4&&this.noise(.12,.1,r,1500,this.musicGain),this.intensity>.5&&s%4===2&&this.tone(Yc(t.root+t.scale[(s>>2)%t.scale.length]),n,"square",.04,r,0,this.musicGain),this.step++,this.nextTime+=n}}};var er=[{id:0,name:"Candy Cane Forest",theme:"forest",blurb:"Gumdrop hills and peppermint pines.",boss:"gumdrop",bossName:"Big Gumdrop"},{id:1,name:"Frozen Lake Ferry",theme:"ice",blurb:"Slippery ice, crackling bridges and a sled run.",boss:"icicle",bossName:"Sir Icicle"},{id:2,name:"Gingerbread Village",theme:"ginger",blurb:"Cookie rooftops and hungry ovens.",boss:"gingerbrute",bossName:"Baron Gingerbrute"},{id:3,name:"Mall of Madness",theme:"mall",blurb:"Escalators, fountains and 11th-hour shoppers.",boss:"mannequin",bossName:"Manager Mannequin"},{id:4,name:"North Pole Workshop",theme:"workshop",blurb:"Gears, conveyors and the Grumble King.",boss:"king",bossName:"The Grumble King"}],Fy=[{n:1,world:0,index:0,name:"Sugarplum Trail",theme:"forest",difficulty:.08,segments:40,mode:"normal",music:0,pool:["run","run","walker","hop","crates","hill","gap","gap"],blurb:"A gentle stroll. Mind the coal."},{n:2,world:0,index:1,name:"Gumdrop Hollow",theme:"forest",difficulty:.2,segments:44,mode:"normal",music:0,pool:["run","walker","hop","crates","hill","gap","gap","crumble","nut"],blurb:"Bouncy gumdrops and crumbly bridges."},{n:3,world:0,index:2,name:"Peppermint Pass",theme:"forest",difficulty:.3,segments:48,mode:"normal",music:0,pool:["walker","hop","fly","nut","spikes","hill","gap","crates","crumble"],blurb:"Spikes, drones and tricky gaps."},{n:4,world:0,index:3,name:"Big Gumdrop",theme:"forest",difficulty:.3,segments:0,mode:"boss",boss:"gumdrop",music:5,pool:[],blurb:"Boss: a very large, very angry sweet."},{n:5,world:1,index:0,name:"Slippery Shore",theme:"ice",difficulty:.32,segments:46,mode:"normal",music:1,pool:["ice","wind","walker","gap","hop","wind","hill","crates"],blurb:"Brake early. There is no brake."},{n:6,world:1,index:1,name:"Crackle Bridge",theme:"ice",difficulty:.42,segments:50,mode:"normal",music:1,pool:["ice","crumble","wind","moving","gap","nut","wind","spikes","hill"],blurb:"Keep moving. The ice is thinking about it."},{n:7,world:1,index:2,name:"Sled Dash",theme:"ice",difficulty:.4,segments:64,mode:"autorun",music:1,pool:["run","gap","gap","spikes","walker","hill","crates","fly"],blurb:"Hang on! The sled never stops."},{n:8,world:1,index:3,name:"Sir Icicle",theme:"ice",difficulty:.45,segments:0,mode:"boss",boss:"icicle",music:5,pool:[],blurb:"Boss: a frosty knight with a sharp temper."},{n:9,world:2,index:0,name:"Cookie Rooftops",theme:"ginger",difficulty:.5,segments:50,mode:"normal",music:2,pool:["walker","honey","hill","crumble","nut","honey","gap","hog","hop"],blurb:"Rooftops made of questionable cookies."},{n:10,world:2,index:1,name:"Oven Alley",theme:"ginger",difficulty:.58,segments:52,mode:"normal",music:2,pool:["fire","honey","walker","hog","nut","gap","spikes","honey","fly"],blurb:"Time your dashes between the flame jets."},{n:11,world:2,index:2,name:"Runaway Oven",theme:"ginger",difficulty:.55,segments:40,mode:"chase",chaseSpeed:4.6,music:2,pool:["run","gap","hill","spikes","crumble","crates","run"],blurb:"Outrun the oven. It is rolling."},{n:12,world:2,index:3,name:"Baron Gingerbrute",theme:"ginger",difficulty:.6,segments:0,mode:"boss",boss:"gingerbrute",music:5,pool:[],blurb:"Boss: crumbs, fire and frosting."},{n:13,world:3,index:0,name:"Atrium Rush",theme:"mall",difficulty:.62,segments:52,mode:"normal",music:3,pool:["belt","cannon","hill","gap","nut","fly","crates","hop","spikes"],blurb:"Gift cannons and a very long escalator."},{n:14,world:3,index:1,name:"Escalator Panic",theme:"mall",difficulty:.7,segments:54,mode:"normal",music:3,pool:["belt","belt","hog","moving","nut","gap","hill","fly","cannon"],blurb:"Everything is moving. Including you."},{n:15,world:3,index:2,name:"Cart Chaos",theme:"mall",difficulty:.66,segments:64,mode:"autorun",music:3,pool:["run","gap","gap","spikes","hog","hill","crates","fly","walker"],blurb:"A shopping cart with no brakes."},{n:16,world:3,index:3,name:"Manager Mannequin",theme:"mall",difficulty:.72,segments:0,mode:"boss",boss:"mannequin",music:5,pool:[],blurb:"Boss: the customer is always wrong."},{n:17,world:4,index:0,name:"Gear Grinder",theme:"workshop",difficulty:.74,segments:56,mode:"normal",music:4,pool:["belt","vent","fire","hog","nut","vent","crumble","gap","cannon","spikes"],blurb:"Cogs, steam and tiny hammers."},{n:18,world:4,index:1,name:"Conveyor Crunch",theme:"workshop",difficulty:.78,segments:44,mode:"chase",chaseSpeed:4.8,music:4,pool:["run","gap","hill","spikes","crumble","fire","crates","run"],blurb:"The giant press is right behind you."},{n:19,world:4,index:2,name:"Toy Factory Floor",theme:"workshop",difficulty:.85,segments:60,mode:"normal",music:4,pool:["belt","vent","fire","wind","honey","nut","fly","hop","crumble","cannon","spikes","gap"],blurb:"Everything you have learned, at once."},{n:20,world:4,index:3,name:"The Grumble King",theme:"workshop",difficulty:.9,segments:0,mode:"boss",boss:"king",music:5,pool:[],blurb:"Final boss: reclaim the Golden Sleigh Bell."}],on=Fy.map(({n:i,...e})=>({...e,id:`w${e.world+1}l${e.index+1}`,seed:1e3+i*7919}));var je=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstElementChild},vo=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Oy={ArrowLeft:"\u2190",ArrowRight:"\u2192",ArrowUp:"\u2191",ArrowDown:"\u2193",Space:"Space",ShiftLeft:"Shift",ShiftRight:"Shift",ControlLeft:"Ctrl",ControlRight:"Ctrl",Escape:"Esc",Enter:"Enter",Tab:"Tab"},Zc=i=>Oy[i]??i.replace("Key","").replace("Digit",""),Jc=class{constructor(e,t){this.h=e;this.save=t}h;save;root=document.getElementById("ui");hudEl=document.getElementById("hud");hud=null;toastT=0;cache="";prevLetters=[!1,!1,!1,!1,!1];clear(){this.root.innerHTML=""}show(e){this.clear(),e.classList.contains("overlay")&&(e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true")),this.root.appendChild(e);let t=e.querySelector(".btn.gold, .btn");t&&e.classList.contains("overlay")&&!e.querySelector("input,select,textarea")&&t.focus({preventScroll:!0})}clayBtn(e){let t=!!this.save.settings.clay;return this.btn(`\u{1F9F1} Claymation: ${t?"On":"Off"}`,t?"gold":"ghost",()=>{this.h.setOpt("clay",!t),e()})}btn(e,t,n){let s=je(`<button class="btn ${t}">${e}</button>`);return s.onmouseenter=()=>this.h.sfx("ui"),s.onclick=()=>{if(this.h.sfx("uiOk"),this.save.settings.haptics!==!1)try{navigator.vibrate?.(8)}catch{}n()},s}title(){let e=je('<div class="screen center"><div class="title-logo">Jingle<br><span>Jungle</span> Jam</div><div class="tag">A snowman, an elf, a reindeer and three very different Santas race to rescue the Golden Sleigh Bell.</div></div>'),t=je("<div></div>"),n=this.save.unlocked>0||Object.keys(this.save.results).length>0,s=()=>this.h.startLevel(Math.min(this.save.unlocked,on.length-1));t.append(this.btn(n?"\u25B6 Continue":"\u25B6 Play","gold",()=>{this.save.welcomed?s():(this.save.welcomed=!0,this.h.persist(),this.help(s))}),this.btn("Levels","green",()=>this.h.map()),this.btn("Heroes","ghost",()=>this.h.heroes()),this.clayBtn(()=>this.title()),this.btn("How to play","ghost",()=>this.help(()=>this.h.title())),this.btn("Settings","ghost",()=>this.h.settings())),e.appendChild(t),e.appendChild(je('<div class="help" style="position:static;margin-top:3vh">Arrows/WASD move \xB7 Space jump \xB7 Shift roll \xB7 C special \xB7 \u2193 in air = ground pound \xB7 Tab swap partner \xB7 Esc pause \xB7 Gamepad supported</div>')),e.appendChild(je('<div style="position:fixed;right:14px;bottom:10px;font-size:14px;color:#fff;text-shadow:0 1px 4px #000,0 0 2px #000">Produced by Jack Orville Rose Jr</div>')),this.show(e)}heroes(){let e=je('<div class="screen"></div>');{let m=je('<div class="row" style="align-items:center;justify-content:space-between;flex-wrap:nowrap;margin-bottom:.8vh"><h2 style="margin:0">Choose your team</h2></div>'),p=this.btn("\u25C0 Back","ghost",()=>this.h.title()),x=this.btn("\u25B6 Start","green",()=>{this.h.sfx("uiOk"),this.h.startLevel(Math.min(this.save.unlocked,on.length-1))});for(let h of[p,x])h.style.minWidth="0",h.style.margin="0",h.style.fontSize="16px",h.style.padding=".45em 1.2em";m.prepend(p),m.append(x),e.appendChild(m)}let t=je('<div class="row" style="align-items:flex-start;flex:1"></div>'),n=je("<div></div>"),s=je(`<input class="searchbox" type="search" placeholder="Search ${Xn.length} heroes" aria-label="Search heroes">`);s.onkeydown=m=>m.stopPropagation(),s.onkeyup=m=>m.stopPropagation();let r="";s.oninput=()=>{r=s.value.trim().toLowerCase(),c(l)};let a=je('<div class="hero-grid"></div>'),o=je('<div class="panel info"></div>'),l=this.save.lead,c=m=>{a.innerHTML="";let p=0,x=[["dash","Sprinters (dash)"],["roll","Rollers"],["throw","Throwers"],["quake","Pounders (quake)"],["spin","Spinners"],["hook","Swingers (hook)"],["blast","Blasters"],["leap","Leapers"]],h=Qs(this.save.results);a.appendChild(je(`<div class="sect" style="grid-column:1/-1;margin:2px 4px">${Xn.filter(T=>ss(T,this.save.results)).length} of ${Xn.length} heroes unlocked \xB7 ${h} points (clear levels, collect ornaments and full MERRY)</div>`));let y="";for(let T of[...Xn].sort((R,v)=>x.findIndex(_=>_[0]===$t[R].kind)-x.findIndex(_=>_[0]===$t[v].kind))){if(r&&!($t[T].name+" "+$t[T].title).toLowerCase().includes(r))continue;p++;let R=$t[T].kind;R!==y&&(y=R,a.appendChild(je(`<div class="sect" style="grid-column:1/-1;margin:8px 4px 2px">${x.find(N=>N[0]===R)[1]}</div>`)));let v=ss(T,this.save.results),_=qr(Xn.indexOf(T))-h,I=$t[T],C=je(`<div class="card ${T===this.save.lead?"lead":T===this.save.partner?"partner":""}"><div class="n">${I.name}${T===this.save.lead?'<span class="badge">LEAD</span>':""}${T===this.save.partner?'<span class="badge p">PARTNER</span>':""}</div><div class="t">${I.title}</div></div>`);C.onpointerenter=()=>{l!==T&&(l=T,this.h.previewHero(T),c(T))},C.onclick=()=>{if(this.h.sfx("ui"),!v){l=T,this.h.previewHero(T),c(T);return}T===this.save.partner&&this.h.pickPartner(this.save.lead),this.h.pickLead(T),c(T)},C.oncontextmenu=N=>{N.preventDefault(),v&&(T===this.save.lead&&this.h.pickLead(this.save.partner),this.h.pickPartner(T),c(T))},C.tabIndex=0,C.setAttribute("role","button"),C.onkeydown=N=>{(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),C.click())},v||(C.classList.add("locked"),C.insertAdjacentHTML("beforeend",`<div class="d" style="font-size:11px">\u{1F512} ${_} more points</div>`)),a.appendChild(C)}p||a.appendChild(je('<div class="empty">No heroes match that search</div>'));let f=$t[m],d=(T,R)=>`<div style="display:flex;align-items:center;gap:8px;font-size:12px"><span style="width:60px;opacity:.8">${T}</span><span style="flex:1;height:8px;border-radius:0;background:rgba(255,255,255,.15);overflow:hidden"><span style="display:block;height:100%;width:${Math.round(Math.max(.08,Math.min(1,R))*100)}%;background:linear-gradient(90deg,#ffd23f,#ff7a1a)"></span></span></div>`,g=d("Speed",(f.speed-6.5)/3.5)+d("Jump",(f.jumpV-13)/3)+d("Power",(f.poundRadius-1.8)/2.6+(f.knockResist?.15:0))+d("Float",(f.glide?.7:0)+(f.floaty?.6:0)+(f.doubleJump?.8:.1));o.innerHTML=`<h2 style="font-size:clamp(20px,2.4vw,32px)">${f.name}</h2><div style="opacity:.8;margin-bottom:.8vh">${f.title}</div><p>${f.blurb}</p><div style="margin:.6vh 0 1vh">${g}</div><p><b>Special:</b> ${f.special}</p><p><b>Trait:</b> ${f.passive}</p><p><b>As partner:</b> ${f.partnerPerk}</p><p style="opacity:.75;font-size:.9em">Played ${this.save.stats?.[m]?.plays??0} times \xB7 cleared ${this.save.stats?.[m]?.clears??0} levels</p><div class="row" style="margin-top:1vh" data-k="hb"></div><p style="opacity:.7;font-size:.85em">Tap or click a hero to make them lead. Use the buttons here to pick your partner. Tab (or SWAP) in a level switches heroes.</p>`;let b=o.querySelector('[data-k="hb"]'),M=(T,R)=>{let v=je(`<button class="btn ghost" style="font-size:14px;padding:.4em 1em;min-width:0">${T}</button>`);v.onclick=()=>{this.h.sfx("uiOk"),R(),c(m)},b.appendChild(v)};M("Make lead",()=>{m===this.save.partner&&this.h.pickPartner(this.save.lead),this.h.pickLead(m)}),M("Make partner",()=>{m===this.save.lead&&this.h.pickLead(this.save.partner),this.h.pickPartner(m)}),ss(m,this.save.results)||(b.querySelectorAll("button").forEach(T=>{T.disabled=!0}),b.insertAdjacentHTML("beforebegin",`<p style="color:var(--ios-yellow)">\u{1F512} Locked: ${qr(Xn.indexOf(m))-Qs(this.save.results)} more points. Clearing a level gives 2, each golden ornament 1, and a full MERRY 1. Or turn on <b>Unlock everything</b> in Settings.</p>`))};c(l),n.append(s,a),t.style.gap="1.5vw",n.style.flex="1",o.style.maxWidth="min(34vw,440px)",o.style.maxHeight="72vh",o.style.overflowY="auto",t.append(n,o),e.appendChild(t);let u=je("<div></div>");u.append(this.btn("\u25C0 Back","ghost",()=>this.h.title()),this.btn("\u25B6 Start","green",()=>{this.h.sfx("uiOk"),this.h.startLevel(Math.min(this.save.unlocked,on.length-1))}),this.btn("Choose a level","gold",()=>this.h.map())),e.appendChild(u),this.show(e)}map(e){let t=0,n=0,s=0;for(let c of Object.values(this.save.results))t+=c.ornaments,n+=c.letters,c.perfect&&s++;let r=je('<div class="screen"></div>'),a=je(`<div class="row" style="justify-content:space-between;align-items:center"><h2>World map <small style="font-size:.5em;opacity:.8;margin-left:1em">\u2726 ${t}/45 \xB7 letters ${n}/75 \xB7 \u2B50 ${s}/15</small></h2><div style="opacity:.85">Team: <b style="color:var(--gold)">${$t[this.save.lead].name}</b> + ${$t[this.save.partner].name}</div></div>`);r.appendChild(a);let o=je('<div class="worlds"></div>');for(let c of er){let u=on.filter(h=>h.world===c.id),m=u.filter(h=>this.save.results[h.id]).length,p=["#30d158","#64d2ff","#ff9f0a","#ff375f","#bf5af2"][c.id%5],x=je(`<div class="panel world" style="--acc:${p}"><div class="wicon">${["\u{1F332}","\u{1F9CA}","\u{1F36A}","\u{1F6CD}\uFE0F","\u2699\uFE0F"][c.id%5]}</div><h3>${c.id+1}. ${c.name}</h3><p>${c.blurb}</p><div class="wprog"><i style="width:${Math.round(m/u.length*100)}%"></i></div><div class="wcount">${m}/${u.length} cleared</div></div>`);x.onpointerenter=()=>this.h.hoverWorld(c.id),on.forEach((h,y)=>{if(h.world!==c.id)return;let f=this.save.results[h.id],d=!lp(y,this.save.unlocked),g=je(`<button class="lvl ${h.mode==="boss"?"boss":""} ${f?"done":""} ${y===e?"next":""}" ${d?"disabled":""}><div class="ln">${h.mode==="boss"?"\u{1F451} ":""}${h.name}</div><div class="ls">${d?"\u{1F512} Locked":f?(h.mode==="boss"?`Defeated \xB7 ${vo(f.time)}`:`${"\u25CF".repeat(f.ornaments)}${"\u25CB".repeat(Math.max(0,3-f.ornaments))} \xB7 ${f.letters}/5 \xB7 ${vo(f.time)}`)+(f.perfect?" \u2B50":"")+(f.rank?` \xB7 <b style="color:var(--gold)">${f.rank}</b>`:""):h.mode==="autorun"?"Auto-run!":h.mode==="chase"?"Chase!":h.mode==="boss"?"Boss fight":"New"}</div></button>`);g.title=h.blurb,g.onmouseenter=()=>this.h.sfx("ui"),g.onclick=()=>{this.h.sfx("uiOk"),this.h.startLevel(y)},x.appendChild(g)}),o.appendChild(x)}r.appendChild(o);let l=je("<div></div>");l.append(this.btn("\u25C0 Title","ghost",()=>this.h.title()),this.btn("Heroes","green",()=>this.h.heroes()),this.clayBtn(()=>this.map(e)),this.btn("Settings","ghost",()=>this.h.settings())),r.appendChild(l),this.show(r)}buildHud(){this.hudEl.classList.remove("hidden"),this.hudEl.innerHTML=`<div class="hud"><div class="tl"><div class="pill"><span class="heart" data-k="hearts"></span></div><div class="pill">\u{1F36C} <span data-k="candy">0</span> &nbsp;\u2665 \xD7<span data-k="lives">5</span></div><div class="pill letters" data-k="letters"></div><div class="pill orn" data-k="orn"></div></div>
      <div class="tr"><div class="pill" data-k="goal"></div><div class="pill" data-k="time">0:00</div><div class="pill" data-k="hero"></div></div><div class="toast" data-k="toast"></div><div class="chase hidden" data-k="chase">\u26A0 RUN! \u26A0</div>
      <div class="bossbar hidden" data-k="boss"><div class="bn" data-k="bossN"></div><div class="bb"><div class="bf" data-k="bossF" style="width:100%"></div></div></div><div class="help" data-k="sp"></div></div>`;let e=t=>this.hudEl.querySelector(`[data-k="${t}"]`);this.hud={hearts:e("hearts"),candy:e("candy"),lives:e("lives"),letters:e("letters"),orn:e("orn"),time:e("time"),hero:e("hero"),toast:e("toast"),boss:e("boss"),bossN:e("bossN"),bossF:e("bossF"),chase:e("chase"),sp:e("sp"),goal:e("goal")}}banner(e,t,n=""){let s=je(`<div class="banner"><div class="b1">${e}</div><div class="b2">${t}</div>${n?`<div style="margin-top:.6em;font-size:clamp(13px,1.5vw,20px);opacity:.9">${n}</div>`:""}</div>`);this.hudEl.firstElementChild?.appendChild(s),setTimeout(()=>s.remove(),3200)}hideHud(){this.hudEl.classList.add("hidden"),this.hudEl.innerHTML="",this.hud=null}updateHud(e){let t=this.hud;if(!t)return;let n=e.p,s="\u2665".repeat(Math.max(0,n.hp))+`<span class="off">${"\u2665".repeat(Math.max(0,n.maxHp-n.hp))}</span>`,r=`${s}|${Math.round(e.chaseGap)}|${e.candy}|${e.lives}|${e.letters.join("")}|${e.ornaments.size}|${n.hero}|${n.partner}|${Math.floor(e.levelTime)}|${e.boss?.hp}|${Math.round((e.level.exit.x-n.x)/2)}|${e.toastMsg}${e.toastT>0}`;if(r!==this.cache){this.cache=r,t.hearts.innerHTML=s,t.hearts.classList.toggle("low",n.hp===1),t.candy.textContent=String(e.candy),t.lives.textContent=String(Math.max(0,e.lives)),t.letters.innerHTML="MERRY".split("").map((a,o)=>`<span class="${e.letters[o]?"on":""} ${e.letters[o]&&!this.prevLetters[o]?"pop":""}">${a}</span>`).join(""),this.prevLetters=[...e.letters],t.orn.innerHTML=e.level.ornamentCount?Array.from({length:e.level.ornamentCount},(a,o)=>`<i class="${o<e.ornaments.size?"on":""}"></i>`).join("")+" ornaments":"",t.orn.style.display=e.level.ornamentCount?"":"none",t.letters.style.display=e.level.boss?"none":"";{let a=e.level.exit.x-n.x,o=!e.level.boss&&!e.level.chase&&e.state==="playing";t.goal.style.display=o?"":"none",t.goal.textContent=a>6?`Goal \u25B6 ${Math.round(a)} m`:a<-6?`\u25C0 Goal ${Math.round(-a)} m`:"Goal is here!"}t.time.textContent=vo(e.levelTime),t.hero.innerHTML=`${$t[n.hero].name}${n.partner!==n.hero?` <small style="opacity:.7">\u21C4 ${$t[n.partner].name} [Tab]</small>`:""}`,t.toast.textContent=document.body.classList.contains("touch")?e.toastMsg.replace("Press Space to jump","Tap JUMP").replace(/Hold [→←] to run\./,"Hold the pad to run."):e.toastMsg,t.toast.classList.toggle("on",e.toastT>0),t.chase.classList.toggle("hidden",!e.level.chase||e.chaseDelay>0||n.mode==="dead"),e.level.chase&&(t.chase.textContent=`\u26A0 RUN! ${Math.max(0,Math.round(e.chaseGap))} m behind \u26A0`),e.boss?(t.boss.classList.remove("hidden"),t.bossN.textContent=e.boss.name,t.bossF.style.width=`${Math.max(0,e.boss.hp/e.boss.maxHp)*100}%`,e.boss.state==="stunned"&&(t.bossN.textContent=`${e.boss.name} \u2014 DIZZY! Hit it!`)):t.boss.classList.add("hidden"),t.sp.textContent=`Special [C]: ${$t[n.hero].special}`}}help(e){let t=document.body.classList.contains("touch"),n=this.save.settings.keys,s=l=>n[l].map(Zc).filter((c,u,m)=>m.indexOf(c)===u).join(" or "),r=t?[["Move","Hold the left or right side of the pad"],["Jump","JUMP button (hold for higher)"],["Roll","ROLL button: breaks crates and bashes foes"],["Special","SPECIAL button: every hero has a different one"],["Pound","Down on the pad while in the air"],["Swap hero","SWAP button"]]:[["Move",`${s("left")} and ${s("right")}`],["Jump",`${s("jump")} (hold for higher)`],["Roll",`${s("roll")}: breaks crates and bashes foes`],["Special",`${s("special")}: every hero has a different one`],["Ground pound",`${s("down")} while in the air`],["Swap hero",`${s("swap")}: your partner adds a perk`],["Pause",s("pause")]],a=je('<div class="screen center overlay"><div class="panel scroll" style="min-width:min(92vw,520px)"><h2>How to play</h2><p><b>Goal:</b> reach the exit at the end of each level. Collect golden ornaments, spell M-E-R-R-Y, stomp the Coal Crew, and beat the boss at the end of each world.</p></div></div>'),o=a.firstElementChild;o.appendChild(je('<div class="sect">Controls</div>'));for(let[l,c]of r)o.appendChild(je(`<div class="keyrow"><span>${l}</span><b>${c}</b></div>`));o.appendChild(je('<div class="sect">Tips</div>'));for(let l of["Pick a lead and a partner on the Heroes screen. Swap between them any time.","Hurt? Hearts refill at checkpoints. Out of lives sends you back to the map.","Cracked floors hide secret rooms: ground-pound them.","Stuck on a level? Settings has Relaxed difficulty and Practice mode."])o.appendChild(je(`<div class="keyrow"><span>${l}</span></div>`));o.appendChild(je('<div style="margin-top:1.2vh"></div>')).appendChild(this.btn("Got it","gold",e)),this.show(a)}pause(){let e=je('<div class="screen center overlay"><div class="panel" style="min-width:min(90vw,420px)"><h2>Paused</h2></div></div>'),t=e.firstElementChild,n=this.save.settings.keys,s=r=>n[r].map(Zc).filter((a,o,l)=>l.indexOf(a)===o).join(" or ");t.appendChild(je(`<div style="text-align:left;font-size:13px;opacity:.85;margin:0 0 1.2vh;line-height:1.6">Move <b>${s("left")}</b> \xB7 <b>${s("right")}</b> \xB7 Jump <b>${s("jump")}</b> \xB7 Roll <b>${s("roll")}</b> \xB7 Special <b>${s("special")}</b><br>Pound <b>${s("down")}</b> in air \xB7 Drop through platforms <b>${s("down")}+${s("jump")}</b> \xB7 Swap <b>${s("swap")}</b><br>Hotkeys: <b>R</b> restart \xB7 <b>M</b> mute \xB7 <b>F</b> fullscreen \xB7 <b>F3</b> FPS</div>`));for(let[r,a,o]of[["\u25B6 Resume","gold",this.h.resume],["\u21BB Restart level","green",this.h.restart],["? How to play","ghost",()=>this.help(()=>this.pause())],["\u2699 Settings","ghost",this.h.settings],[`\u{1F9F1} Claymation: ${this.save.settings.clay?"On":"Off"}`,this.save.settings.clay?"gold":"ghost",()=>{this.h.setOpt("clay",!this.save.settings.clay),this.pause()}],["\u2302 Quit to map","ghost",this.h.quit]]){let l=je("<div></div>");l.appendChild(this.btn(r,a,o)),t.appendChild(l)}this.show(e)}gameOver(){let e=je('<div class="screen center overlay"><div class="panel"><h2>Out of lives!</h2><p>The Coal Crew cackles. Try again?</p></div></div>');e.firstElementChild.append(this.btn("\u21BB Try again","gold",this.h.restart),this.btn("\u2302 Map","ghost",this.h.quit)),this.show(e)}results(e,t,n,s,r=[]){let a=e.result(),o=on[t],l=o.mode==="boss",c=je(`<div class="screen center overlay"><div class="panel" style="min-width:min(92vw,520px)"><h2>${l?"\u{1F451} Boss defeated!":"Level complete!"}</h2><div style="opacity:.8;margin-bottom:1vh">${o.name}${n.newBest?' \xB7 <b style="color:var(--gold)">New best!</b>':""}</div>
      ${r.length?`<div class="stat"><span>New hero${r.length>1?"es":""} unlocked!</span><b style="color:var(--ios-green)">${r.join(", ")}</b></div>`:""}<div class="stat"><span>Time</span><b>${vo(a.time)}</b></div>${l?"":`<div class="stat"><span>Golden ornaments</span><b>${a.ornaments} / ${a.ornamentTotal}</b></div><div class="stat"><span>M-E-R-R-Y letters</span><b>${a.letters} / 5</b></div><div class="stat"><span>Secret rooms</span><b>${a.secrets} / ${a.secretTotal}</b></div>`}
      <div class="stat"><span>Enemies defeated</span><b>${a.kills}</b></div><div class="stat"><span>Lives lost</span><b>${a.deaths}</b></div><div class="stat"><span>Par time</span><b>${vo(a.par)}</b></div>${a.bestCombo>=2?`<div class="stat"><span>Best stomp combo</span><b>x${a.bestCombo}</b></div>`:""}${a.rescues?`<div class="stat"><span>Pit rescues used</span><b>${a.rescues}</b></div>`:""}<div class="rank r${a.rank}">${a.rank}</div>${a.perfect?'<div style="margin-top:1vh;font-size:22px">\u2B50 PERFECT! \u2B50</div>':""}</div></div>`),u=c.firstElementChild,m=je('<div style="margin-top:1.5vh"></div>');s||m.append(this.btn("Next level \u25B6","gold",this.h.nextLevel)),m.append(this.btn("\u21BB Replay","green",this.h.restart),this.btn("\u2302 Map","ghost",this.h.quit)),u.appendChild(m);let p=je('<div class="confetti"></div>');for(let x=0;x<50;x++){let h=document.createElement("i");h.style.left=Math.random()*100+"%",h.style.background=["#ff3b5c","#ffd23f","#69db7c","#4dabf7"][x%4],h.style.animationDuration=2.5+Math.random()*3+"s",h.style.animationDelay=Math.random()*2+"s",p.appendChild(h)}c.appendChild(p),this.show(c)}ending(){let e=0,t=0,n=0;for(let r of on){let a=this.save.results[r.id];a&&(e+=a.ornaments,t+=a.letters,a.perfect&&n++)}let s=je(`<div class="screen center overlay"><div class="title-logo" style="font-size:clamp(34px,7vw,90px)">The Golden Sleigh Bell<br><span>is home!</span></div><div class="panel"><p>The Grumble King is defeated and the North Pole rings again.</p><div class="stat"><span>Golden ornaments</span><b>${e} / 45</b></div><div class="stat"><span>Letters collected</span><b>${t} / 75</b></div><div class="stat"><span>Perfect levels</span><b>${n} / 15</b></div></div></div>`);s.firstElementChild.after(),s.appendChild(this.btn("\u2302 Back to the map","gold",this.h.quit)),this.show(s)}settings(e){let t=this.save.settings,n=je('<div class="screen center overlay"><div class="panel scroll" style="min-width:min(92vw,560px)"><h2>Settings</h2></div></div>'),s=n.firstElementChild,r=je('<div class="range"><span>Graphics quality</span><select><option value="potato">Potato (bare minimum)</option><option value="low">Low (no post-processing)</option><option value="medium">Medium</option><option value="high">High (3x map detail)</option><option value="ultra">Ultra (10x map detail)</option><option value="super">Supercomputer (20x map detail)</option></select></div>'),a=r.querySelector("select");a.value=t.quality,a.onchange=()=>this.h.setQuality(a.value),s.appendChild(r);{let y=(f,d,g,b)=>{let M=je(`<div class="range"><span>${f}</span><select>${d.map(([R,v])=>`<option value="${R}">${v}</option>`).join("")}</select></div>`),T=M.querySelector("select");T.value=g,T.onchange=()=>b(T.value),s.appendChild(M)};y("Difficulty",[["relaxed","Relaxed (5 hearts, 9 lives)"],["normal","Normal (3 hearts, 5 lives)"],["hard","Hard (2 hearts, 3 lives)"]],t.difficulty??"normal",f=>this.h.setOpt("difficulty",f)),y("Text and menu size",[["0.9","Small"],["1","Normal"],["1.2","Large"],["1.4","Extra large"]],String(t.textSize??1),f=>this.h.setOpt("textSize",Number(f))),y("Frame rate cap",[["0","Off (match display)"],["30","30 FPS (saves battery)"]],String(t.fpsCap??0),f=>this.h.setOpt("fpsCap",Number(f)))}{let y=je('<div class="range"><span>Touch controls</span><select><option value="auto">Auto (phones and tablets)</option><option value="on">Always on</option><option value="off">Off</option></select></div>'),f=y.querySelector("select");f.value=t.touch??"auto",f.onchange=()=>this.h.setTouch(f.value),s.appendChild(y)}let o=(y,f,d)=>{let g=je(`<div class="range"><span>${y}</span><input type="range" min="0" max="1" step="0.05" value="${f}"></div>`);g.querySelector("input").oninput=b=>d(Number(b.target.value)),s.appendChild(g)},l=(y,f,d)=>{let g=je(`<div class="range"><span>${y}</span><input type="checkbox" ${f?"checked":""} style="width:22px;height:22px;accent-color:#ffd23f"></div>`);g.querySelector("input").onchange=b=>d(b.target.checked),s.appendChild(g)};l("Screen shake",t.shake,y=>this.h.setToggle("shake",y)),l("Reduce flashing effects",t.reduceFlash,y=>this.h.setToggle("reduceFlash",y)),l("Show FPS counter (F3)",t.showFps,y=>this.h.setToggle("showFps",y)),l("Auto-lower graphics if slow",t.autoQuality,y=>this.h.setToggle("autoQuality",y)),l("Claymation mode (clay look, stop-motion)",!!t.clay,y=>this.h.setOpt("clay",y)),l("Unlock everything (all heroes and all levels)",!!t.unlockAll,y=>this.h.setOpt("unlockAll",y)),l("Practice mode (infinite lives, results not saved)",!!t.practice,y=>this.h.setOpt("practice",y)),l("Vibration (gamepad and phone)",t.haptics!==!1,y=>this.h.setOpt("haptics",y));{let y=je('<div class="range" style="flex-direction:column;align-items:stretch"><span>Save code (move progress to another device)</span><textarea rows="2" style="width:100%;background:rgba(120,120,128,.3);color:#fff;border:0;font:11px monospace;padding:6px"></textarea><div class="row"><button class="btn ghost" data-k="ex" style="font-size:13px;min-width:0">Show my code</button><button class="btn ghost" data-k="im" style="font-size:13px;min-width:0">Load this code</button></div></div>'),f=y.querySelector("textarea");y.querySelector("[data-k=ex]").onclick=()=>{f.value=this.h.exportSave(),f.select(),navigator.clipboard?.writeText(f.value)},y.querySelector("[data-k=im]").onclick=()=>{f.value=this.h.importSave(f.value)?"Loaded! Progress restored.":"That code did not work."},s.appendChild(y)}{let y=je(`<div class="range"><span>Camera distance</span><input type="range" min="0.8" max="1.4" step="0.05" value="${t.zoom}"></div>`);y.querySelector("input").oninput=f=>this.h.setZoom(Number(f.target.value)),s.appendChild(y)}o("Music",t.music,y=>this.h.setVolume(y,t.sfx)),o("Sound effects",t.sfx,y=>this.h.setVolume(t.music,y)),s.appendChild(je('<h3 style="margin:1.5vh 0 .5vh">Controls (click to remap)</h3>'));for(let y of np){let f=je(`<div class="keyrow"><span>${ip[y]}</span></div>`),d=je(`<button class="btn ghost" style="font-size:13px;padding:.3em .8em;margin:0">${t.keys[y].map(Zc).filter((g,b,M)=>M.indexOf(g)===b).join(" or ")}</button>`);d.onclick=()=>{d.textContent="Press a key\u2026",this.h.rebind(y,()=>{d.textContent=t.keys[y].map(Zc).filter((g,b,M)=>M.indexOf(g)===b).join(" or ")})},f.appendChild(d),s.appendChild(f)}let c=je('<div style="margin-top:1.5vh"></div>');c.append(this.btn("Fullscreen","green",()=>this.h.fullscreen()),this.btn("Reset keys","ghost",()=>{this.h.resetKeys(),this.settings(e)}),this.btn("Erase progress","ghost",()=>{confirm("Erase all saved progress?")&&(this.h.resetSave(),this.settings(e))}),this.btn("Done","gold",e)),s.appendChild(c);let u=[["Graphics quality","Graphics"],["Difficulty","Gameplay"],["Music","Audio"],["Save code","Data"]];for(let[y,f]of u){let d=[...s.querySelectorAll(".range")].find(g=>g.firstElementChild?.textContent?.startsWith(y));d&&d.before(je(`<div class="sect">${f}</div>`))}{let y=this.save.deathLog??{},f=Object.entries(y).sort((b,M)=>M[1].length-b[1].length).slice(0,3).filter(b=>b[1].length>0),d=b=>on.find(M=>M.id===b)?.name??b,g=[...s.querySelectorAll(".range")].find(b=>b.firstElementChild?.textContent?.startsWith("Save code"));g&&g.after(je(`<div class="range"><span>Hardest levels for you</span><b style="text-align:right">${f.length?f.map(b=>`${d(b[0])}: ${b[1].length} falls`).join("<br>"):"None yet"}</b></div>`))}let m=[...s.querySelectorAll("h3")].find(y=>y.textContent?.startsWith("Controls"));m&&(m.className="sect",m.removeAttribute("style"),m.textContent="Controls (tap to remap)"),s.querySelectorAll(".btn").forEach(y=>{y.textContent==="Erase progress"&&y.classList.add("danger")});let p=s.querySelector("h2"),x=je('<div class="navbar"><span style="width:72px"></span></div>');p.removeAttribute("style"),p.style.flex="1",p.style.textAlign="center",x.appendChild(p);let h=this.btn("Done","ghost",e);h.style.fontWeight="600",h.style.width="72px",x.appendChild(h),s.prepend(x),this.show(n)}};function hp(){let i=navigator;return window.matchMedia?.("(pointer: coarse)").matches||/iPhone|iPad|iPod|Android/i.test(i.userAgent)||/Macintosh/.test(i.userAgent)&&i.maxTouchPoints>1}var jc=class{constructor(e,t){this.input=e;this.root=document.createElement("div"),this.root.id="touch",this.root.className="hidden",this.root.innerHTML=`<div class="tpad"><div class="tknob"></div><span class="tl-l">\u25C0</span><span class="tl-r">\u25B6</span><span class="tl-d">\u25BC</span></div>
      <button class="tb tb-jump" data-a="jump">JUMP</button><button class="tb tb-roll" data-a="roll">ROLL</button><button class="tb tb-spec" data-a="special">SPECIAL</button>
      <button class="tb tb-swap" data-a="swap">SWAP</button><button class="tb tb-pause" data-a="pause">\u275A\u275A</button>`,t.appendChild(this.root),this.pad=this.root.querySelector(".tpad"),this.knob=this.root.querySelector(".tknob"),this.pad.addEventListener("pointerdown",s=>{if(this.padId===-1){this.padId=s.pointerId;try{this.pad.setPointerCapture(s.pointerId)}catch{}this.moveKnob(s),s.preventDefault()}}),this.pad.addEventListener("pointermove",s=>{s.pointerId===this.padId&&(this.moveKnob(s),s.preventDefault())});let n=s=>{if(s.pointerId!==this.padId)return;this.padId=-1;let r=this.input.touch;r.left=r.right=r.down=r.up=!1,this.knob.style.transform="translate(-50%,-50%)"};this.pad.addEventListener("pointerup",n),this.pad.addEventListener("pointercancel",n),this.pad.addEventListener("lostpointercapture",n);for(let s of this.root.querySelectorAll(".tb")){let r=s.dataset.a,a=-1;s.addEventListener("pointerdown",l=>{a=l.pointerId;try{s.setPointerCapture(l.pointerId)}catch{}s.classList.add("on"),this.input.touchPress(r),r==="jump"&&(this.input.touch.jump=!0),navigator.vibrate&&navigator.vibrate(8),l.preventDefault()});let o=l=>{l.pointerId===a&&(a=-1,s.classList.remove("on"),r==="jump"&&(this.input.touch.jump=!1))};s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("lostpointercapture",o)}this.root.addEventListener("touchmove",s=>s.preventDefault(),{passive:!1}),this.root.addEventListener("contextmenu",s=>s.preventDefault())}input;root;pad;knob;padId=-1;moveKnob(e){let t=this.pad.getBoundingClientRect(),n=(e.clientX-(t.left+t.width/2))/(t.width/2),s=(e.clientY-(t.top+t.height/2))/(t.height/2),r=this.input.touch;r.left=n<-.22,r.right=n>.22,r.down=s>.55,r.up=s<-.55;let a=Math.max(-1,Math.min(1,n))*34,o=Math.max(-1,Math.min(1,s))*20;this.knob.style.transform=`translate(calc(-50% + ${a}px), calc(-50% + ${o}px))`}setVisible(e){if(this.root.classList.toggle("hidden",!e),!e){let t=this.input.touch;t.left=t.right=t.down=t.up=t.jump=!1,this.padId=-1}}};var Gu=14,Wt=i=>i.L.nextId++;function Et(i,e,t="ground",n=!0){let s=Yn(Wt(i),t,i.x,i.x+e,i.y,i.y-Gu);return s.variant=i.rng.int(0,3),i.L.platforms.push(s),n&&t!=="crumble"&&i.spans.push({x0:i.x,x1:i.x+e,y:i.y}),i.x+=e,s}function Yr(i,e,t){i.L.pickups.push({id:Wt(i),kind:"candy",x:e,y:t,letter:0,taken:!1}),i.L.candyCount++}function Gn(i,e,t,n,s,r){r=Math.max(3,Math.ceil(r*.65));for(let a=0;a<r;a++){let o=r===1?.5:a/(r-1);Yr(i,e+(t-e)*o,n+Math.sin(o*Math.PI)*s)}}function tr(i,e,t,n,s,r){for(let a=0;a<r;a++){let o=r===1?.5:a/(r-1);Yr(i,e+(n-e)*o,t+(s-t)*o)}}function Nn(i,e,t,n){let s={coal:[1,.95],nut:[1,1.6],gremlin:[.95,.95],drone:[1.1,.9],hog:[1.2,1]},[r,a]=s[e];i.L.enemies.push({id:Wt(i),kind:e,x:t,y:n,w:r,h:a,vx:0,vy:0,dir:i.rng.chance(.5)?1:-1,alive:!0,deadT:0,baseX:t,baseY:n,t:i.rng.range(0,6),onGround:!1,standing:null,hopT:i.rng.range(0,1.2),armored:e==="nut",spiky:e==="hog",active:!1,swoop:0,tx:0,ty:0,sx:0,sy:0})}function Bu(i,e,t,n="candy"){i.L.crates.push({id:Wt(i),x:e,y:t,w:1.1,h:1.1,contents:n,broken:!1})}function Hu(i,e,t){i.L.pickups.push({id:Wt(i),kind:"ornament",x:e,y:t,letter:0,taken:!1}),i.L.ornamentCount++,i.ornaments++}function zu(i,e,t,n,s,r=0,a=0,o=0){let l={id:Wt(i),kind:e,l:t,r:n,b:i.y,t:i.y+s,period:r,onT:a,phase:o,active:e==="spikes",warn:!1};i.L.hazards.push(l)}var Kc=i=>i.x>12,Vu={run(i){let e=i.rng.int(10,15),t=i.x;Et(i,e),Gn(i,t+2,t+e-2,i.y+.9,1.4,6),i.d>.45&&i.rng.chance(.45)&&Kc(i)&&Nn(i,"coal",t+e*.6,i.y)},wind(i){let e=i.x,t=18;Et(i,t);let n=i.rng.chance(.5)?1:-1;i.L.zones.push({id:Wt(i),kind:"wind",l:e+1,r:e+t-1,b:i.y,t:i.y+6,force:n*(11+i.d*6)}),Gn(i,e+3,e+t-3,i.y+1.2,2.2,7),i.d>.4&&Kc(i)&&Nn(i,"coal",e+t*.55,i.y)},honey(i){let e=i.x,t=16;Et(i,t),i.L.zones.push({id:Wt(i),kind:"honey",l:e+3,r:e+t-3,b:i.y,t:i.y+.9,force:.5}),Gn(i,e+3,e+t-3,i.y+1.4,2.4,7),i.d>.45&&Kc(i)&&Nn(i,"coal",e+t*.7,i.y)},vent(i){let e=i.x,t=18;Et(i,t);let n=e+t/2;i.L.zones.push({id:Wt(i),kind:"vent",l:n-1.4,r:n+1.4,b:i.y,t:i.y+9,force:58}),tr(i,n,i.y+2,n,i.y+8,6),Yr(i,n,i.y+8.8),i.d>.5&&Kc(i)&&Nn(i,"drone",e+4,i.y+3)},walker(i){let t=i.x;Et(i,13);let n=1+Math.min(2,Math.floor(i.d*3*i.rng.next()));for(let s=0;s<n;s++)Nn(i,"coal",t+5+s*3.5,i.y);Gn(i,t+2,t+13-2,i.y+.9,1.6,7)},nut(i){let e=i.x;Et(i,15),Nn(i,"nut",e+8,i.y),i.d>.5&&Nn(i,"coal",e+12,i.y),Gn(i,e+3,e+13,i.y+.9,1.8,6)},hop(i){let e=i.x;Et(i,15),Nn(i,"gremlin",e+7,i.y),i.d>.4&&Nn(i,"gremlin",e+11,i.y),Gn(i,e+2,e+13,i.y+1,2,7)},fly(i){let e=i.x;Et(i,15),Nn(i,"drone",e+8,i.y+2.4),i.d>.55&&Nn(i,"drone",e+12,i.y+3.2),tr(i,e+2,i.y+.9,e+6,i.y+.9,4)},hog(i){let e=i.x;Et(i,15),Nn(i,"hog",e+8,i.y),Gn(i,e+4,e+12,i.y+1.2,2.2,6)},crates(i){let e=i.x;Et(i,13),Bu(i,e+4,i.y,"candy"),Bu(i,e+4,i.y+1.1,i.rng.chance(.4)?"heart":"candy"),Bu(i,e+8.5,i.y,i.rng.chance(.15)?"life":"candy"),Gn(i,e+2,e+11,i.y+2.4,1.2,6)},hill(i){let e=i.rng.int(3,5),t=.9,n=2.4,s=i.x;Et(i,3);for(let r=1;r<=e;r++)i.y+=t,Et(i,n,"ground",!1);Et(i,4);for(let r=1;r<=e;r++)i.y-=t,Et(i,n,"ground",!1);Gn(i,s+3,i.x-3,i.y+.9+e*t,1.2,8),i.d>.5&&Nn(i,"coal",s+3+e*n+1.5,i.y+e*t)},gap(i){let e=3+i.d*1.2+i.rng.range(0,.3),t=i.x;Gn(i,t-.5,t+e+.5,i.y+1,2.4,6),i.d>.25&&i.rng.chance(.5)&&i.L.anchors.push({id:Wt(i),x:t+e/2,y:i.y+4.4}),i.x+=e,Et(i,5)},plat(i){let e=i.x,t=i.y,n=.5,s=Yn(Wt(i),"oneway",e+1.8,e+5,t+1.2,t+1.2-n),r=Yn(Wt(i),"oneway",e+6,e+9.2,t+1.2,t+1.2-n),a=Yn(Wt(i),"oneway",e+3.8,e+7,t+3.4,t+3.4-n);i.L.platforms.push(s,r,a),Hu(i,e+5.4,t+4.5),tr(i,e+2.2,t+2.2,e+4.6,t+2.2,3),tr(i,e+6.4,t+2.2,e+8.8,t+2.2,3),i.x+=11,Et(i,5)},bounce(i){Et(i,5);let e=i.x,t=Et(i,2.6,"bounce",!1),n=Yn(Wt(i),"oneway",e-.8,e+3.4,i.y+7,i.y+6.5);i.L.platforms.push(n),Hu(i,e+1.3,i.y+8.2),tr(i,e+1.3,i.y+2,e+1.3,i.y+6.4,4),Et(i,6)},spikes(i){let e=i.x,t=12;Et(i,t);let n=i.d>.5?3.2:2.2;zu(i,"spikes",e+t/2-n/2,e+t/2+n/2,.8),Gn(i,e+t/2-n/2-.5,e+t/2+n/2+.5,i.y+1,2.4,6)},crumble(i){let e=i.x;for(let t=0;t<4;t++){let n=Yn(Wt(i),"crumble",e+.8+t*2.8,e+.8+t*2.8+2.4,i.y,i.y-.8);i.L.platforms.push(n)}tr(i,e+1.5,i.y+1,e+10.5,i.y+1,7),i.x+=12.4,Et(i,5)},moving(i){let e=i.x,t=12,n=Yn(Wt(i),"moving",e+4.25,e+7.75,i.y,i.y-.8);n.cx=e+t/2,n.cy=i.y,n.ax=3.5,n.speed=.9,n.phase=i.rng.range(0,6),n.l=n.cx-1.75,n.r=n.cx+1.75,i.L.platforms.push(n),Gn(i,e+1,e+11,i.y+2,1.2,6),i.x+=t,Et(i,5)},ice(i){let e=i.x;Et(i,17,"ice"),Nn(i,"coal",e+8,i.y),i.d>.4&&Nn(i,"coal",e+13,i.y),Gn(i,e+2,e+15,i.y+.9,1.6,8)},cannon(i){let e=i.x,t=Et(i,6);i.L.cannons.push({id:Wt(i),x:e+3,y:i.y,a0:.52,a1:1.05,speed:24,angle:.8,occupied:!1,cooldown:0,t:0});let n=e+3;for(let s=0;s<7;s++){let r=(s+1)/8,a=14.5*r;Yr(i,n+a,i.y+.4+Math.tan(.8)*a-(9.81*0+38*a*a)/(2*576*Math.cos(.8)**2))}i.x=n+11.5,Et(i,14)},secret(i){Et(i,6);let e=i.x,t=Yn(Wt(i),"brittle",e,e+3,i.y,i.y-.8);i.L.platforms.push(t),i.spans.push({x0:e,x1:e+3,y:i.y});let n=i.y-5.5,s=Yn(Wt(i),"bounce",e,e+3,n,n-3);i.L.platforms.push(s),Hu(i,e+1.5,n+1.6),tr(i,e+1.5,i.y+1.6,e+1.5,i.y+3,3),i.L.secretCount++,i.x+=3,Et(i,6)},belt(i){let e=i.x,t=Et(i,10,"belt");i.belt=i.belt?-i.belt:i.rng.chance(.5)?1:-1,t.belt=i.belt*4.2,Nn(i,"coal",e+6,i.y),Gn(i,e+2,e+8,i.y+1,1.6,6),Et(i,5)},fire(i){let e=i.x;Et(i,15),zu(i,"fire",e+4,e+4.9,3.2,2.6,1.1,0),zu(i,"fire",e+9,e+9.9,3.2,2.6,1.1,1.3),Gn(i,e+2,e+13,i.y+1,1.8,8)},check(i){let e=i.x;Et(i,5),i.L.checkpoints.push({id:Wt(i),x:e+2.5,y:i.y,active:!1})}},R2=Object.keys(Vu);function By(i){return i.pool}function Hy(i,e){let t=By(i),n=[],s="";for(let c=0;c<i.segments;c++){let u=e.pick(t),m=0;for(;u===s&&m++<6;)u=e.pick(t);n.push(u),s=u}let r=i.mode==="autorun"?["bounce","bounce","plat"]:["bounce","secret","plat"],a=[.2,.5,.8].map(c=>Math.floor(n.length*c));r.forEach((c,u)=>{n[a[u]]=c});let o=[],l=0;for(let c of n)o.push(c),++l>=7&&(o.push("check"),l=0);return o}function zy(i){return{def:i,platforms:[],enemies:[],pickups:[],crates:[],hazards:[],zones:[],checkpoints:[],cannons:[],anchors:[],spawn:{x:3,y:0},exit:{x:0,y:0},width:0,deathY:-22,ornamentCount:0,secretCount:0,candyCount:0,arena:null,autorun:i.mode==="autorun"?10:0,chase:i.mode==="chase"?{x:-14,speed:i.chaseSpeed??4.2}:null,boss:i.boss??null,bossSpawn:null,nextId:1}}function up(i){let e=zy(i),t=new Ui(i.seed),n={x:0,y:0,L:e,rng:t,d:i.difficulty,def:i,spans:[],ornaments:0,belt:0};if(i.mode==="boss"){Et(n,46,"ground",!1),e.platforms.push(Yn(Wt(n),"ground",-3,0,16,-Gu),Yn(Wt(n),"ground",46,49,16,-Gu)),e.arena={l:0,r:46},e.spawn={x:8,y:0},e.bossSpawn={x:35,y:0},(i.boss==="king"||i.boss==="mannequin")&&e.platforms.push(Yn(Wt(n),"oneway",10,16,3.4,2.9),Yn(Wt(n),"oneway",30,36,3.4,2.9));for(let a=0;a<6;a++)Yr(n,8+a*4,1.2);return e.exit={x:23,y:0},e.width=46,e}Et(n,16);for(let a=0;a<5;a++)Yr(n,5+a*1.5,1);let s=i.recipe??Hy(i,t);for(let a of s)(Vu[a]??Vu.run)(n);Et(n,8),e.exit={x:n.x+4,y:n.y},Et(n,12),e.width=n.x;let r=n.spans.filter(a=>a.x1-a.x0>=9&&a.x0>20&&a.x1<e.width-25);for(let a=0;a<5&&r.length;a++){let o=r[Math.min(r.length-1,Math.floor((a+.5)/5*r.length))];e.pickups.push({id:Wt(n),kind:"letter",x:(o.x0+o.x1)/2,y:o.y+2.3,letter:a,taken:!1})}if(r.length>4){let a=r[Math.floor(r.length*.35)],o=r[Math.floor(r.length*.8)];e.pickups.push({id:Wt(n),kind:"heart",x:a.x1-2,y:a.y+1.2,letter:0,taken:!1}),e.pickups.push({id:Wt(n),kind:"life",x:o.x0+2,y:o.y+1.4,letter:0,taken:!1})}return e}var $r=i=>!i.broken&&!i.fallen;function Gy(i,e){return i.x+i.w/2>e.l+1e-4&&i.x-i.w/2<e.r-1e-4}function Wu(i,e,t){let n={wall:0,wallPlat:null,ceiling:!1,landed:null,wasAirborne:!i.onGround},s=i.w/2;i.standing&&$r(i.standing)&&(i.x+=i.standing.dx,i.y+=i.standing.dy),i.x+=i.vx*t;for(let a of e)a.kind==="oneway"||!$r(a)||i.x+s<=a.l||i.x-s>=a.r||i.y>=a.t-.001||i.y+i.h<=a.b+.001||(i.x<(a.l+a.r)/2?(i.x=a.l-s,n.wall=1):(i.x=a.r+s,n.wall=-1),n.wallPlat=a);let r=i.y;i.y+=i.vy*t,i.standing=null,i.onGround=!1;for(let a of e){if(!$r(a)||!Gy(i,a)||a.kind==="oneway"&&(i.dropT??0)>0)continue;let o=a.t-a.dy;if(i.vy<=0&&i.y<=a.t+.001&&r>=o-.04&&i.y>a.b-1.5)i.y=a.t,i.vy=0,i.onGround=!0,i.standing=a,n.landed=a;else if(i.vy>0&&a.kind!=="oneway"){let l=i.y+i.h,c=r+i.h;l>a.b&&c<=a.b-a.dy+.04&&i.y<a.t&&(i.y=a.b-i.h,i.vy=0,n.ceiling=!0)}}return n}function Xu(i,e,t,n=.6){for(let s of i)if(!(!$r(s)||e<s.l||e>s.r)&&s.t<=t+.05&&s.t>=t-n)return s;return null}function bi(i,e,t,n,s,r,a,o){return Math.abs(i-s)*2<t+a&&Math.abs(e+n/2-(r+o/2))*2<n+o}var Vy={gumdrop:[3.6,3.2,"Big Gumdrop"],icicle:[3.2,3.8,"Sir Icicle"],gingerbrute:[2.8,3.9,"Baron Gingerbrute"],mannequin:[2.4,3.9,"Manager Mannequin"],king:[3.6,4.4,"The Grumble King"]},Wy={gumdrop:[["slam"],["slam","charge"],["slam","charge","summon"]],icicle:[["charge"],["charge","rain"],["rain","charge","shoot"]],gingerbrute:[["shoot"],["shoot","charge"],["shoot","slam","summon"]],mannequin:[["summon","charge"],["summon","slam","shoot"],["rain","summon","charge","slam"]],king:[["charge","slam"],["shoot","rain","charge"],["slam","shoot","rain","summon","charge"]]},Xy={charge:.85,slam:.9,shoot:.7,rain:.9,summon:.8},qy=[1,1.2,1.4];function dp(i,e,t){let[n,s,r]=Vy[i];return{kind:i,x:e,y:t,w:n,h:s,vx:0,vy:0,hp:9,maxHp:9,phase:0,dir:-1,state:"intro",t:0,attack:"",invuln:0,stunDur:2,shots:0,shotT:0,rainT:0,rainLeft:0,dying:0,slamPhase:0,targetX:e,flash:0,name:r}}function Yy(i){return i>6?0:i>3?1:2}function Qc(i,e){if(e.state!=="stunned"||e.invuln>0)return!1;if(e.hp-=1,e.invuln=1,e.flash=.5,i.emit("bossHit",e.x,e.y+e.h*.6),i.shake=Math.max(i.shake,.5),i.hitstop=.11,e.hp<=0){e.state="dead",e.dying=2.2,i.emit("boom",e.x,e.y+e.h/2,3),i.projectiles.length=0,i.slowT=1.3;for(let n of i.level.enemies)n.alive&&(n.alive=!1,n.deadT=.5);return!0}let t=Yy(e.hp);if(e.state="hurt",e.t=0,t!==e.phase){e.phase=t,e.t=-.8,i.emit("bossRoar",e.x,e.y+e.h,t),i.projectiles.length=0;{let n=i.level.arena;i.level.pickups.push({id:i.level.nextId++,kind:"heart",x:(n.l+n.r)/2,y:1.3,letter:0,taken:!1})}i.toast(t===1?`${e.name} is getting angry!`:`${e.name} is furious!`)}return!0}function fp(i,e,t){let n=i.p,s=i.level.arena;e.invuln=Math.max(0,e.invuln-t),e.flash=Math.max(0,e.flash-t);let r=qy[e.phase],a=()=>{e.dir=n.x<e.x?-1:1},o=s.l+e.w/2+.2,l=s.r-e.w/2-.2,c=Wy[e.kind][e.phase];if(e.state==="dead"){e.dying-=t,Math.random()<t*14&&i.emit("boom",e.x+(Math.random()-.5)*e.w,e.y+Math.random()*e.h,1),e.dying<=0&&!i.exitOpen&&i.openExit();return}switch(e.t+=t,e.state){case"intro":e.t>1.4&&(e.state="idle",e.t=0,i.emit("bossRoar",e.x,e.y+e.h,0));break;case"hurt":a(),e.t>.7&&(e.state="idle",e.t=0);break;case"idle":if(a(),e.t>.55/r){let u=c[Math.floor(Math.random()*c.length)];u===e.attack&&c.length>1&&(u=c[(c.indexOf(u)+1)%c.length]),e.attack=u,e.state="telegraph",e.t=0,a(),i.emit("bossTele",e.x,e.y+e.h,0)}break;case"telegraph":e.attack!=="charge"&&a(),e.attack==="slam"&&(e.targetX=n.x),e.t>Xy[e.attack]/r&&$y(i,e,r);break;case"attack":Zy(i,e,t,r,o,l);break;case"stunned":e.t>e.stunDur&&(e.state="idle",e.t=0);break}e.x=Math.max(o,Math.min(l,e.x))}function yo(i,e){i.state="stunned",i.t=0,i.stunDur=e*[1,.9,.8][i.phase],i.vx=0}function $y(i,e,t){switch(e.state="attack",e.t=0,e.attack){case"charge":e.vx=e.dir*13*t;break;case"slam":e.slamPhase=0,e.vy=18,e.targetX=i.p.x,e.vx=(e.targetX-e.x)/1,i.emit("bossJump",e.x,e.y,0);break;case"shoot":e.shots=3+e.phase,e.shotT=0;break;case"rain":e.rainLeft=7+e.phase*2,e.rainT=0;break;case"summon":{for(let n of[-4.5,4.5]){let s=Math.max(i.level.arena.l+2,Math.min(i.level.arena.r-2,e.x+n));i.spawnEnemy(e.phase===0?"coal":Math.random()<.5?"gremlin":"coal",s,0)}i.emit("summon",e.x,e.y+1,0),yo(e,1.6);break}}}function Zy(i,e,t,n,s,r){switch(e.attack){case"charge":if(e.x+=e.vx*t,e.vx<0&&e.x<=s||e.vx>0&&e.x>=r){if(e.x=Math.max(s,Math.min(r,e.x)),i.shake=Math.max(i.shake,.8),i.emit("bossBonk",e.x+e.dir*e.w/2,e.y+e.h/2,0),e.kind==="icicle"||e.kind==="king")for(let a=0;a<3;a++)i.spawnProj("icicle",e.x+(Math.random()-.5)*10+(i.p.x-e.x)*.3,14,0,-1,.7+a*.35);yo(e,2.4)}break;case"slam":e.x+=e.vx*t,e.y+=e.vy*t,e.vy-=38*t,e.y<=0&&e.vy<0&&(e.y=0,e.vy=0,e.vx=0,i.shake=Math.max(i.shake,1),i.emit("bossSlam",e.x,0,0),i.spawnProj("wave",e.x+e.w/2,.4,9*n,0,0),i.spawnProj("wave",e.x-e.w/2,.4,-9*n,0,0),yo(e,1.8));break;case"shoot":if(e.shotT-=t,e.shotT<=0&&e.shots>0){e.shots--,e.shotT=.42/n;let a=e.x+e.dir*e.w*.45,o=e.y+e.h*.65,l=Math.atan2(i.p.y+.9-o,i.p.x-a),c=9.5*n;i.spawnProj(e.kind==="icicle"||e.kind==="king"?"ice":"fire",a,o,Math.cos(l)*c,Math.sin(l)*c,0),i.emit("bossShoot",a,o,0)}e.shots<=0&&e.shotT<=-.2&&yo(e,1.5);break;case"rain":if(e.rainT-=t,e.rainT<=0&&e.rainLeft>0){e.rainLeft--,e.rainT=.24/n;let a=i.level.arena,o=Math.random()<.4?i.p.x+(Math.random()-.5)*3:a.l+3+Math.random()*(a.r-a.l-6);i.spawnProj("icicle",o,15,0,0,.8)}e.rainLeft<=0&&e.t>2.4&&yo(e,1.8);break}}var eh=(i,e,t)=>i<e?Math.min(e,i+t):Math.max(e,i-t),Jy=[1,1.25,1.1,1.3,1.4],th=class i{level;p;boss=null;projectiles=[];events=[];time=0;levelTime=0;candy=0;lives;ornaments=new Set;letters=[!1,!1,!1,!1,!1];secrets=0;deaths=0;state="playing";exitOpen=!0;shake=0;mods;checkpoint;input=Ks();chaseDelay=2.5;toastMsg="";toastT=0;enemiesDefeated=0;kills=0;nextPid=1;introT=1.4;bounced=0;hitstop=0;slowT=0;seenHints=new Set;deathSpots=[];stuckShown=new Set;blockedT=0;toastQ=[];rescues=0;bestCombo=0;infinite=!1;constructor(e,t,n,s=5,r={}){this.infinite=!!r.infinite,this.level="platforms"in e?e:up(e),this.lives=s;let a=$t[t];this.mods=Cu(n===t?null:n),this.checkpoint={...this.level.spawn},this.p={x:this.level.spawn.x,y:this.level.spawn.y,w:a.w*.75,h:a.h*.95,vx:0,vy:0,onGround:!1,standing:null,hero:t,partner:n,facing:1,hp:r.maxHp??3,maxHp:r.maxHp??3,invuln:0,stun:0,coyote:0,jumpBuf:0,jumpsUsed:0,jumping:!1,rollT:0,rollCd:0,airRolled:!1,pounding:!1,specialCd:0,snowT:0,dashT:0,dashSp:0,spinT:0,swapCd:0,mode:"normal",deadT:0,cannon:null,cannonT:0,flightT:0,hookTarget:null,hookT:0,anim:"idle",landSquash:0,trail:[],dropT:0,boostT:0,combo:0,lastSafe:null,safeT:0},this.level.boss&&this.level.bossSpawn&&(this.boss=dp(this.level.boss,this.level.bossSpawn.x,0),this.exitOpen=!1),this.level.def.mode==="boss"&&(this.exitOpen=!1)}emit(e,t,n,s,r){this.events.push({t:e,x:t,y:n,n:s,msg:r})}toast(e){if(this.toastT>.4&&this.toastMsg!==e){this.toastQ.length<4&&!this.toastQ.includes(e)&&this.toastQ.push(e);return}this.toastMsg=e,this.toastT=2.2,this.emit("toast",0,0,0,e)}drain(){let e=this.events;return this.events=[],e}spawnProj(e,t,n,s,r,a){let o=e==="wave"||e==="icicle"?.5:.4;this.projectiles.push({id:this.nextPid++,kind:e,x:t,y:n,vx:s,vy:r,r:o,life:6,friendly:!1,warn:a})}spawnEnemy(e,t,n){let s={coal:[1,.95],nut:[1,1.6],gremlin:[.95,.95],drone:[1.1,.9],hog:[1.2,1]},[r,a]=s[e];this.boss&&this.level.enemies.filter(o=>o.alive).length>=4||this.level.enemies.push({id:this.level.nextId++,kind:e,x:t,y:n,w:r,h:a,vx:0,vy:0,dir:t<this.p.x?1:-1,alive:!0,deadT:0,baseX:t,baseY:n,t:0,onGround:!1,standing:null,hopT:.4,armored:e==="nut",spiky:e==="hog",active:!0,swoop:0,tx:0,ty:0,sx:0,sy:0})}openExit(){this.exitOpen=!0;let e=this.level.arena;this.level.pickups.push({id:this.level.nextId++,kind:"bell",x:(e.l+e.r)/2,y:1.4,letter:0,taken:!1}),this.toast("The Golden Bell appears!"),this.emit("bellAppear",(e.l+e.r)/2,1.4,0)}get mode(){return this.p.mode}isAttacking(){let e=this.p;return e.rollT>0||e.snowT>0||e.dashT>0||e.spinT>0||e.pounding||e.mode==="flight"}step(e,t){if(this.state==="playing"){if(this.hitstop>0){this.hitstop-=e,this.input=t;return}if(this.slowT>0&&(this.slowT-=e,e*=.35),this.input=t,this.time+=e,this.shake=Math.max(0,this.shake-e*2.2),this.toastT=Math.max(0,this.toastT-e),this.toastT<=0&&this.toastQ.length&&this.toast(this.toastQ.shift()),this.introT>0&&(this.introT-=e,this.boss)){this.updatePlatforms(e);return}this.levelTime+=e,this.updatePlatforms(e),this.updatePlayer(e,t),this.updateEnemies(e),this.updateProjectiles(e),this.boss&&(fp(this,this.boss,e),this.updateBossContact()),this.updatePickups(e),this.updateMisc(e)}}updatePlatforms(e){for(let t of this.level.platforms)if(t.dx=0,t.dy=0,t.kind==="moving"){let n=t.r-t.l,s=t.cx+Math.sin(this.time*t.speed+t.phase)*t.ax,r=t.cy+Math.sin(this.time*t.speed*.9+t.phase)*t.ay;t.dx=s-n/2-t.l,t.dy=r-t.t,t.l=s-n/2,t.r=s+n/2,t.b+=t.dy,t.t=r}else t.kind==="crumble"&&(t.fallen?(t.respawnT-=e,t.fallV+=30*e,t.respawnT<=0&&(t.fallen=!1,t.crumbleT=-1,t.fallV=0)):t.crumbleT>=0&&(t.crumbleT+=e,t.crumbleT>.55&&(t.fallen=!0,t.respawnT=3.2,t.fallV=0,this.emit("crumble",(t.l+t.r)/2,t.t,0))));for(let t of this.level.hazards)if(t.kind==="fire"){let n=(this.time+t.phase)%t.period;t.active=n<t.onT,t.warn=!t.active&&n>t.period-.55}for(let t of this.level.cannons)t.t+=e,t.cooldown=Math.max(0,t.cooldown-e),t.occupied||(t.angle=t.a0+(t.a1-t.a0)*(.5+.5*Math.sin(t.t*2)))}hurtPlayer(e,t=1){let n=this.p,s=$t[n.hero];if(!(n.invuln>0||n.snowT>0||n.mode==="dead"||n.mode==="flight"||n.mode==="cannon")){if(n.hp-=t,n.invuln=1.7*this.mods.invuln,n.pounding=!1,n.rollT=0,n.dashT=0,n.spinT=0,n.combo=0,this.hitstop=.08,this.emit("hurt",n.x,n.y+1,0),n.hp<=0){this.killPlayer("hurt");return}s.knockResist?n.vy=5:(n.vx=(n.x<e?-1:1)*7,n.vy=9,n.stun=.28)}}killPlayer(e){let t=this.p;t.mode!=="dead"&&(t.mode="dead",t.deadT=1.3,t.vy=14,t.vx=0,t.pounding=!1,this.deaths++,this.deathSpots.push(t.x),this.emit("die",t.x,t.y+1,0,e))}respawn(){let e=this.p;if(this.infinite||this.lives--,this.lives<0){this.state="gameover",this.emit("gameover",e.x,e.y,0);return}e.mode="normal",e.hp=e.maxHp,e.x=this.checkpoint.x,e.y=this.checkpoint.y,e.vx=e.vy=0,e.invuln=2.5,e.rollT=e.snowT=e.dashT=e.spinT=0,e.pounding=!1,e.onGround=!1,e.standing=null,this.level.chase&&(this.level.chase.x=this.checkpoint.x-16,this.chaseDelay=2),this.projectiles.length=0,this.emit("respawn",e.x,e.y,0)}special(){let e=this.p,t=$t[e.hero],n=this.input;switch(e.specialCd=1,t.kind){case"roll":e.snowT=t.spT,e.vx=e.facing*t.spS,e.specialCd=t.spCd,this.emit("special",e.x,e.y,0);break;case"hook":{let s=null,r=99;for(let a of this.level.anchors){let o=(a.x-e.x)*e.facing;o>-1.5&&o<8&&Math.abs(a.y-(e.y+1))<7&&Math.abs(a.x-e.x)<r&&(r=Math.abs(a.x-e.x),s=a)}s?(e.mode="hook",e.hookTarget=s,e.hookT=0,e.specialCd=.6,this.emit("hook",s.x,s.y,0)):(e.dashT=t.spT,e.dashSp=t.spS,e.vy=0,e.specialCd=t.spCd,this.emit("special",e.x,e.y,0));break}case"dash":e.dashT=t.spT,e.dashSp=t.spS,e.vy=Math.max(e.vy,0),e.specialCd=t.spCd,this.emit("special",e.x,e.y,0);break;case"throw":this.projectiles.push({id:this.nextPid++,kind:"gift",x:e.x+e.facing*.7,y:e.y+1.1,vx:e.facing*t.spS+e.vx*.3,vy:7,r:.4,life:2.2,friendly:!0,warn:0}),e.specialCd=t.spCd,this.emit("throw",e.x,e.y+1,0);break;case"spin":e.spinT=t.spT,e.vy=Math.max(e.vy,3.5),e.specialCd=t.spCd,this.emit("spin",e.x,e.y+1,0);break;case"quake":e.onGround?(this.radial(e.x,e.y+.4,t.spS,!0),this.shake=Math.max(this.shake,.9),this.emit("quake",e.x,e.y,0),this.breakBrittleNear(e.x,e.y,t.spS),e.specialCd=t.spCd):(e.pounding=!0,e.vy=-38,e.vx*=.2);break;case"leap":e.vy=t.spS,e.onGround=!1,e.standing=null,e.jumping=!0,e.specialCd=t.spCd,this.emit("special",e.x,e.y,0);break;case"blast":this.radial(e.x+e.facing*1.2,e.y+.9,t.spS,!0),this.shake=Math.max(this.shake,.5),this.emit("quake",e.x+e.facing*1.2,e.y,0),this.breakBrittleNear(e.x,e.y,t.spS),e.specialCd=t.spCd;break}}radial(e,t,n,s){for(let r of this.level.enemies)r.alive&&Math.hypot(r.x-e,r.y+r.h/2-t)<n+r.w/2&&this.killEnemy(r);if(s)for(let r of this.level.crates)!r.broken&&Math.hypot(r.x-e,r.y+r.h/2-t)<n+.6&&this.breakCrate(r);for(let r=this.projectiles.length-1;r>=0;r--){let a=this.projectiles[r];!a.friendly&&a.kind!=="icicle"&&Math.hypot(a.x-e,a.y-t)<n&&this.projectiles.splice(r,1)}this.boss&&this.boss.state==="stunned"&&Math.hypot(this.boss.x-e,this.boss.y+this.boss.h/2-t)<n+this.boss.w/2&&Qc(this,this.boss)}breakBrittleNear(e,t,n){for(let s of this.level.platforms)s.kind==="brittle"&&!s.broken&&s.t<=t+.3&&s.t>=t-1.2&&s.r>e-n&&s.l<e+n&&this.breakBrittle(s)}breakBrittle(e){e.broken=!0,this.secrets++,this.emit("break",(e.l+e.r)/2,e.t,0),this.emit("secret",(e.l+e.r)/2,e.t,0),this.toast("Secret room found!")}updatePlayer(e,t){let n=this.p,s=$t[n.hero],r=this.level,a=this.mods;if(n.invuln=Math.max(0,n.invuln-e),n.stun=Math.max(0,n.stun-e),n.rollCd=Math.max(0,n.rollCd-e),n.specialCd=Math.max(0,n.specialCd-e),n.swapCd=Math.max(0,n.swapCd-e),n.landSquash=Math.max(0,n.landSquash-e*4),n.dropT=Math.max(0,n.dropT-e),n.boostT=Math.max(0,n.boostT-e),n.rollT=Math.max(0,n.rollT-e),n.snowT=Math.max(0,n.snowT-e),n.dashT=Math.max(0,n.dashT-e),n.spinT=Math.max(0,n.spinT-e),n.mode==="dead"){n.deadT-=e,n.vy-=38*e,n.y+=n.vy*e,n.anim="dead",n.deadT<=0&&this.respawn();return}if(t.swapPressed&&n.swapCd<=0&&n.partner!==n.hero&&n.mode==="normal"){let p=n.hero;n.hero=n.partner,n.partner=p,this.mods=Cu(n.partner),n.swapCd=.6,n.invuln=Math.max(n.invuln,.6);let x=$t[n.hero];n.w=x.w*.75,n.h=x.h*.95,n.rollT=n.snowT=n.dashT=n.spinT=0,n.jumpsUsed=0,this.emit("swap",n.x,n.y+1,0),this.updatePlayer(1e-4,{...t,swapPressed:!1});return}if(n.mode==="cannon"){let p=n.cannon;n.cannonT+=e,p.t+=e,p.angle=p.a0+(p.a1-p.a0)*(.5+.5*Math.sin(p.t*2)),n.x=p.x,n.y=p.y+.3,n.vx=n.vy=0,n.anim="cannon",(t.jumpPressed||t.rollPressed||t.specialPressed||n.cannonT>3.4)&&(n.mode="flight",n.vx=Math.cos(p.angle)*p.speed,n.vy=Math.sin(p.angle)*p.speed,n.flightT=0,n.facing=1,p.occupied=!1,p.cooldown=1.2,this.emit("cannon",p.x,p.y+1,1));return}if(n.mode==="hook"){let p=n.hookTarget;n.hookT+=e,n.anim="hook";let x=p.x-n.x,h=p.y-(n.y+1),y=Math.hypot(x,h);y<.8||n.hookT>.9?(n.mode="normal",n.vx=n.facing*9,n.vy=13,n.jumpsUsed=0,n.hookTarget=null):(n.x+=x/y*26*e,n.y+=h/y*26*e,n.vx=x/y*8,n.vy=0,n.facing=x>=0?1:-1);return}let o=(t.right?1:0)-(t.left?1:0),l=r.autorun>0;l&&(o=1),n.stun>0&&(o=0),o!==0&&n.mode==="normal"&&n.rollT<=0&&n.dashT<=0&&(n.facing=o>0?1:-1);let c=s.speed*a.speed*(l?r.autorun/8*(t.left?.7:t.right?1.08:1):1),u=n.standing?.kind==="ice";if(n.mode==="flight")n.flightT+=e;else if(n.rollT>0)n.vx=n.facing*s.rollSpeed;else if(n.boostT>0&&!n.onGround)n.vx=eh(n.vx,o*c*1.15+(o===0?n.facing*c*.6:0),6*e);else if(n.dashT>0)n.vx=n.facing*n.dashSp;else if(n.snowT>0)o!==0&&(n.facing=o>0?1:-1),n.vx=eh(n.vx,n.facing*16,80*e);else if(n.stun<=0){let p=n.onGround?u?9:85:48;o!==0?n.vx=eh(n.vx,o*c,p*e):n.vx=eh(n.vx,0,n.onGround?u?2.4:75:7*e*60*e)}if(this.zoneEffects(e,c),n.onGround?(n.coyote=.12,n.jumpsUsed=0,n.airRolled=!1):n.coyote-=e,t.jumpPressed?n.jumpBuf=.16:n.jumpBuf-=e,t.down&&t.jumpPressed&&n.onGround&&n.standing?.kind==="oneway"&&n.mode==="normal"&&(n.dropT=.3,n.y-=.06,n.onGround=!1,n.standing=null,n.jumpBuf=0,this.emit("drop",n.x,n.y,0)),n.jumpBuf>0&&n.mode==="normal"&&n.stun<=0&&!n.pounding&&(n.onGround&&n.standing?.kind==="bounce"?(n.vy=27*this.mods.bounce,n.jumpBuf=0,n.jumping=!1,n.coyote=0,this.emit("bounce",n.x,n.y,1)):n.coyote>0?(n.vy=s.jumpV*a.jump,n.jumpBuf=0,n.coyote=0,n.jumping=!0,this.emit("jump",n.x,n.y,0),n.rollT>0&&(n.rollT=0,n.boostT=.45,n.vx=n.facing*s.rollSpeed*1.1,this.emit("rolljump",n.x,n.y,0))):s.doubleJump&&n.jumpsUsed<1&&!n.onGround&&(n.vy=s.jumpV*.92*a.jump,n.jumpsUsed++,n.jumpBuf=0,n.jumping=!0,this.emit("jump",n.x,n.y,1))),!t.jump&&n.jumping&&n.vy>0&&(n.vy*=.5,n.jumping=!1),n.vy<=0&&(n.jumping=!1),t.rollPressed&&n.rollCd<=0&&n.rollT<=0&&n.mode==="normal"&&!n.pounding&&n.stun<=0&&n.snowT<=0&&n.dashT<=0&&(n.onGround||!n.airRolled)&&(n.rollT=s.rollTime*a.roll,n.rollCd=n.rollT+.2,n.onGround||(n.airRolled=!0),this.emit("roll",n.x,n.y,0)),t.specialPressed&&n.specialCd<=0&&n.mode==="normal"&&!n.pounding&&n.stun<=0?this.special():t.specialPressed&&n.specialCd>0&&n.mode==="normal"&&this.blockedT<=0&&(this.blockedT=1.5,this.toast("Special is recharging\u2026")),t.downPressed&&!n.onGround&&!n.pounding&&n.mode==="normal"&&n.snowT<=0&&(n.pounding=!0,n.vy=-36,n.vx*=.2,n.rollT=0,this.emit("poundStart",n.x,n.y,0)),n.pounding)n.vy=-36,n.vx*=.9;else{let p=s.gravity;n.dashT>0&&(p*=.1),n.spinT>0&&(p*=.25),n.vy<0&&(p*=1.2),t.jump&&Math.abs(n.vy)<2.4&&!n.onGround&&n.mode==="normal"&&(p*=.62),n.vy-=p*e,s.glide&&t.jump&&n.vy<-2.6&&!n.onGround&&n.mode==="normal"&&n.stun<=0&&(n.vy=Math.max(n.vy,-2.6)),n.vy=Math.max(n.vy,s.floaty?-15:-32)}n.h=n.rollT>0||n.snowT>0?s.h*.6:s.h*.95;let m=Wu(n,r.platforms,e);if(n.standing?.kind==="belt"&&n.mode==="normal"&&(n.x+=n.standing.belt*e),m.wall!==0&&(m.wallPlat?.kind==="brittle"&&(n.rollT>0||n.snowT>0||n.dashT>0)?this.breakBrittle(m.wallPlat):(n.rollT>0&&(n.rollT=0,this.emit("bonk",n.x+m.wall*n.w/2,n.y+.8,0)),n.vx=0)),m.landed){if(m.wasAirborne){if(n.landSquash=1,this.emit("land",n.x,n.y,0),n.jumpsUsed=0,n.combo=0,n.pounding){n.pounding=!1;let p=$t[n.hero].poundRadius*a.poundMul;this.radial(n.x,n.y+.3,p,!0),this.shake=Math.max(this.shake,.55+p*.08),this.emit("pound",n.x,n.y,p),this.breakBrittleNear(n.x,n.y+.01,.2),m.landed.kind==="brittle"&&(n.vy=-6)}m.landed.kind==="bounce"&&(n.vy=21*a.bounce,this.emit("bounce",n.x,n.y,0),this.bounced++,n.onGround=!1,n.standing=null,n.jumping=!1)}m.landed.kind==="crumble"&&m.landed.crumbleT<0&&(m.landed.crumbleT=0)}if(n.mode==="flight"&&(n.onGround||n.flightT>3.2||m.wall!==0)&&(n.mode="normal",n.vx*=.5),r.arena?n.x=Math.max(r.arena.l+n.w/2,Math.min(r.arena.r-n.w/2,n.x)):n.x<.6&&(n.x=.6,n.vx<0&&(n.vx=0)),n.onGround&&n.standing&&n.mode==="normal"&&(n.standing.kind==="ground"||n.standing.kind==="ice"||n.standing.kind==="belt")&&n.x>n.standing.l+1&&n.x<n.standing.r-1&&n.standing.r-n.standing.l>=3?(n.safeT+=e,n.safeT>.35&&(n.lastSafe={x:n.x,y:n.y},n.safeT=0)):n.onGround||(n.safeT=0),n.y<r.deathY){if(n.lastSafe&&n.hp>1&&!r.arena&&!(r.chase&&n.lastSafe.x<r.chase.x+4)){n.hp-=1,n.x=n.lastSafe.x,n.y=n.lastSafe.y+.05,n.vx=n.vy=0,n.invuln=2,n.rollT=n.snowT=n.dashT=n.spinT=0,n.pounding=!1,n.mode="normal",n.combo=0,this.rescues++,this.emit("rescue",n.x,n.y,0),this.toast("Whoa! Rescued from the pit (-1 heart)");return}this.killPlayer("pit");return}for(let p of r.hazards)p.active&&bi(n.x,n.y,n.w*.8,n.h*.8,(p.l+p.r)/2,p.b,p.r-p.l,p.t-p.b)&&n.snowT<=0&&(this.hurtPlayer((p.l+p.r)/2,n.hero==="frosty"&&p.kind==="fire"?2:1),n.mode!=="dead"&&(n.vy=Math.max(n.vy,10)));for(let p of r.cannons)n.mode==="normal"&&!p.occupied&&p.cooldown<=0&&Math.abs(n.x-p.x)<1&&Math.abs(n.y+.8-(p.y+.7))<1.6&&(p.occupied=!0,n.cannon=p,n.mode="cannon",n.cannonT=0,n.rollT=0,n.pounding=!1,this.emit("cannonEnter",p.x,p.y,0));if(n.spinT>0&&this.radial(n.x,n.y+1,2.7,!0),n.rollT>0||n.snowT>0||n.dashT>0)for(let p of r.crates)!p.broken&&bi(n.x,n.y,n.w+.5,n.h,p.x,p.y,p.w,p.h)&&this.breakCrate(p);n.snowT>0&&Math.random()<e*20&&this.emit("snowtrail",n.x,n.y+.5,0),n.anim=n.pounding?"pound":n.snowT>0?"snow":n.rollT>0?"roll":n.spinT>0?"spin":n.dashT>0?"dash":n.mode==="flight"?"flight":n.stun>0?"hurt":n.onGround?Math.abs(n.vx)>.8?"run":"idle":n.vy>0?"jump":$t[n.hero].glide&&this.input.jump&&n.vy<-1?"glide":"fall",n.trail.push({x:n.x,y:n.y}),n.trail.length>40&&n.trail.shift()}killEnemy(e){e.alive&&(e.alive=!1,e.deadT=.6,this.kills++,this.hitstop=Math.max(this.hitstop,.03),this.emit("kill",e.x,e.y+e.h/2,e.kind==="nut"?1:0),this.addCandy(2))}addCandy(e){for(this.candy+=e;this.candy>=65;)this.candy-=65,this.lives++,this.emit("life",this.p.x,this.p.y+2,0),this.toast("65 candy! Extra life!")}breakCrate(e){e.broken||(e.broken=!0,this.emit("crate",e.x,e.y+.5,0),e.contents==="candy"&&(this.addCandy(5),this.emit("candy",e.x,e.y+1,5)),e.contents==="heart"&&this.level.pickups.push({id:this.level.nextId++,kind:"heart",x:e.x,y:e.y+.8,letter:0,taken:!1}),e.contents==="life"&&this.level.pickups.push({id:this.level.nextId++,kind:"life",x:e.x,y:e.y+.8,letter:0,taken:!1}))}updateEnemies(e){let t=this.p,n=this.level,s=this.input;for(let r of n.enemies){if(!r.alive){r.deadT-=e;continue}if(r.active=Math.abs(r.x-t.x)<40||!!this.boss,!r.active)continue;if(r.t+=e,r.kind==="drone"){let o=r.baseX+Math.sin(r.t*.9)*4;if(r.dir=Math.cos(r.t*.9)>0?1:-1,r.hopT-=e,r.swoop>0){r.swoop-=e;let l=r.swoop>.5?1-(r.swoop-.5)/.5:r.swoop/.5;r.x=r.sx+(r.tx-r.sx)*l,r.y=r.sy+(r.ty-r.sy)*l,r.dir=r.tx>r.sx?1:-1,r.swoop<=0&&(r.hopT=3)}else r.x=o,r.y=r.baseY+Math.sin(r.t*1.7)*.6,r.hopT<=0&&Math.abs(t.x-r.x)<5.5&&t.y<r.y-.6&&t.y>r.y-6&&t.mode==="normal"&&(r.swoop=1,r.sx=r.x,r.sy=r.y,r.tx=t.x,r.ty=t.y+.6,this.emit("swoop",r.x,r.y,0))}else{let o=(r.kind==="nut"?1.6:r.kind==="hog"?1.9:2.3)*(Jy[n.def.world]??1);r.kind==="gremlin"?(r.hopT-=e,r.onGround&&(r.vx=0,r.hopT<=0&&(r.hopT=1.2,r.dir=Math.abs(t.x-r.x)<14?t.x>r.x?1:-1:r.dir,Xu(n.platforms,r.x+r.dir*3.4,r.y,5)||(r.dir*=-1),r.vy=11.5,r.vx=r.dir*3.6))):r.onGround&&(r.vx=r.dir*o,Xu(n.platforms,r.x+r.dir*(r.w/2+.3),r.y,1.3)||(r.dir*=-1)),r.vy-=38*e,r.vy=Math.max(r.vy,-30);let l=Wu(r,n.platforms,e);l.wall!==0&&(r.dir=-l.wall),r.y<n.deathY&&(r.alive=!1,r.deadT=0),this.boss&&n.arena&&(r.x=Math.max(n.arena.l+1,Math.min(n.arena.r-1,r.x)))}if(t.mode==="dead"||t.mode==="cannon"||t.mode==="hook")continue;let a=this.isAttacking();bi(t.x,t.y,t.w+(a?.5:0),t.h,r.x,r.y,r.w*.9,r.h)&&(a?(this.killEnemy(r),t.pounding):t.vy<0&&t.y>r.y+r.h*.5&&t.mode==="normal"?r.spiky?this.hurtPlayer(r.x):r.armored?(t.vy=10,this.emit("clink",r.x,r.y+r.h,0)):(this.killEnemy(r),t.vy=(s.jump?17:12)*$t[t.hero].bounceMul*this.mods.bounce,t.jumpsUsed=0,t.jumping=!1,t.airRolled=!1,t.combo++,this.bestCombo=Math.max(this.bestCombo,t.combo),this.emit("stomp",r.x,r.y+r.h,t.combo),t.combo>=2&&(this.addCandy(Math.min(20,t.combo*3)),this.toast(`Stomp combo x${t.combo}!`))):this.hurtPlayer(r.x))}n.enemies.length>400&&(n.enemies=n.enemies.filter(r=>r.alive||r.deadT>0))}updateBossContact(){let e=this.boss,t=this.p;if(e.state==="dead"||e.state==="intro"||t.mode==="dead"||!bi(t.x,t.y,t.w+(this.isAttacking()?.4:0),t.h,e.x,e.y,e.w*.8,e.h*.9))return;let n=e.state==="stunned"&&e.invuln<=0,s=t.vy<0&&t.y>e.y+e.h*.6;n&&(s||this.isAttacking())?(Qc(this,e),s?(t.vy=16,t.jumpsUsed=0,t.pounding=!1):(t.vx=-Math.sign(e.x-t.x)*8,t.rollT=0,t.snowT=0,t.dashT=0,t.vy=7)):s&&t.mode==="normal"?(t.vy=14,t.pounding=!1,this.emit("clink",e.x,e.y+e.h,0)):this.isAttacking()&&!n?(t.vx=-Math.sign(e.x-t.x)*6,t.rollT=0,t.dashT=0,t.vy=Math.max(t.vy,5),this.emit("clink",e.x,t.y+1,0)):e.state!=="stunned"&&e.state!=="hurt"&&this.hurtPlayer(e.x)}updateProjectiles(e){let t=this.p,n=this.level;for(let s=this.projectiles.length-1;s>=0;s--){let r=this.projectiles[s];r.life-=e;let a=r.life<=0;if(r.warn>0)r.warn-=e,r.kind==="icicle"&&r.warn<=0&&(r.vy=-22);else if(r.kind==="gift"&&(r.vy-=30*e),r.kind==="icicle"&&r.vy===0&&(r.vy=-22),r.x+=r.vx*e,r.y+=r.vy*e,r.kind==="wave"&&(r.x<(n.arena?.l??0)||r.x>(n.arena?.r??1e9))&&(a=!0),(r.kind==="fire"||r.kind==="ice")&&(r.y<.2||n.arena&&(r.x<n.arena.l||r.x>n.arena.r))&&(a=!0,this.emit("poof",r.x,Math.max(r.y,0),r.kind==="fire"?1:2)),r.kind==="icicle"&&r.y<.1&&(a=!0,this.emit("shatter",r.x,0,0)),r.kind==="gift"){for(let o of n.platforms)$r(o)&&o.kind!=="oneway"&&r.x>o.l&&r.x<o.r&&r.y>o.b&&r.y<o.t&&(r.vy<0&&r.y>o.t-.7&&(r.bounces??0)<1?(r.bounces=(r.bounces??0)+1,r.vy=8,r.y=o.t+.4,this.emit("poof",r.x,r.y,3)):(a=!0,this.emit("poof",r.x,r.y,3)));for(let o of n.enemies)o.alive&&bi(r.x,r.y-r.r,r.r*2,r.r*2,o.x,o.y,o.w,o.h)&&(this.killEnemy(o),a=!0);for(let o of n.crates)!o.broken&&bi(r.x,r.y-r.r,r.r*2,r.r*2,o.x,o.y,o.w,o.h)&&(this.breakCrate(o),a=!0);this.boss&&bi(r.x,r.y-r.r,r.r*2,r.r*2,this.boss.x,this.boss.y,this.boss.w*.8,this.boss.h)&&(Qc(this,this.boss),a=!0,this.emit("poof",r.x,r.y,3))}else t.mode!=="dead"&&(r.kind==="wave"?bi(t.x,t.y,t.w,t.h,r.x,r.y-.4,1,.8):bi(t.x,t.y,t.w,t.h,r.x,r.y-r.r,r.r*2,r.r*2))&&r.warn<=0&&(t.snowT>0||t.spinT>0||this.hurtPlayer(r.x),r.kind!=="wave"&&(a=!0));a&&this.projectiles.splice(s,1)}}updatePickups(e){let t=this.p,n=this.level;if(t.mode==="dead")return;let s=this.mods.magnet;for(let r of n.pickups){if(r.taken)continue;let a=t.x-r.x,o=t.y+t.h/2-r.y,l=Math.hypot(a,o);r.kind==="candy"&&s>0&&l<s&&l>.01&&(r.x+=a/l*16*e,r.y+=o/l*16*e,l=Math.hypot(t.x-r.x,t.y+t.h/2-r.y)),(r.kind==="ornament"||r.kind==="letter")&&l<2.6&&l>.01&&(r.x+=a/l*9*e,r.y+=o/l*9*e,l=Math.hypot(t.x-r.x,t.y+t.h/2-r.y));let c=r.kind==="candy"?.95:r.kind==="ornament"||r.kind==="letter"?1.5:1.2;if(!(l>c))switch(r.taken=!0,r.kind){case"candy":this.addCandy(1),this.emit("candy",r.x,r.y,1);break;case"ornament":this.ornaments.add(r.id),this.emit("ornament",r.x,r.y,0),this.toast(`Golden Ornament ${this.ornaments.size}/${n.ornamentCount}`);break;case"letter":this.letters[r.letter]=!0,this.emit("letter",r.x,r.y,r.letter);break;case"heart":t.hp=Math.min(t.maxHp,t.hp+1),this.emit("heart",r.x,r.y,0);break;case"life":this.lives++,this.emit("life",r.x,r.y,0),this.toast("Extra life!");break;case"bell":this.complete();break}}for(let r of n.crates)r.broken||t.vy<-5&&t.mode==="normal"&&bi(t.x,t.y,t.w,t.h,r.x,r.y,r.w,r.h)&&t.y>r.y+r.h*.5&&(this.breakCrate(r),t.vy=9);for(let r of n.checkpoints)!r.active&&Math.abs(t.x-r.x)<1.3&&Math.abs(t.y-r.y)<2.5&&(r.active=!0,this.checkpoint={x:r.x,y:r.y},t.hp=t.maxHp,this.emit("check",r.x,r.y,0),this.toast("Checkpoint!"))}static HINTS=[{x:8,msg:"Hold \u2192 to run. Press Space to jump!"},{x:30,msg:"Jump on enemies to stomp them"},{x:58,msg:"Press Shift to roll: it breaks crates"},{x:95,msg:"Press \u2193 in the air to ground pound"},{x:140,msg:"Press Tab to swap heroes. Your partner gives a perk!"},{x:190,msg:"Press C for your hero special"},{x:240,msg:"Pound cracked floors to find secret rooms"}];get chaseGap(){return this.level.chase?this.p.x-this.level.chase.x:99}zoneEffects(e,t){let n=this.p;if(!(n.mode!=="normal"&&n.mode!=="flight"))for(let s of this.level.zones)n.x<s.l||n.x>s.r||n.y>s.t||n.y<s.b-1.5||(s.kind==="wind"?n.rollT<=0&&n.dashT<=0&&(n.x+=s.force*.3*e,n.onGround||(n.vx+=s.force*e)):s.kind==="honey"?n.onGround&&n.rollT<=0&&(n.vx=Math.max(-t*s.force,Math.min(t*s.force,n.vx))):(n.vy=Math.min(n.vy+s.force*e,10),n.onGround=!1,n.standing=null,n.jumping=!1))}tip(e,t){this.seenHints.has(e)||(this.seenHints.add(e),this.toast(t))}tipUpdate(e){let t=this.p,n=this.level;if(this.blockedT=Math.max(0,this.blockedT-e),t.mode!=="normal"||this.state!=="playing")return;n.def.id==="w1l1"&&i.HINTS.forEach((a,o)=>{t.x>a.x&&this.tip("t"+o,a.msg)});let s={ice:"Ice is slippery: start slowing down early.",crumble:"Crumbling floor! Keep moving and do not wait.",bounce:"Bouncy pad! Hold Space as you land to bounce higher.",belt:"Conveyor belt: it carries you along. Run against it to hold your place.",oneway:"Thin platforms: press down and jump to drop through.",moving:"Moving platform: wait for it, then hop on.",brittle:"Cracked floor: ground-pound it to find a secret room."},r=t.x+9;for(let a of n.platforms)if(a.r>t.x-2&&a.l<r){let o=s[a.kind];o&&this.tip("k:"+a.kind,o)}for(let a of n.zones)a.r>t.x-2&&a.l<r&&this.tip("k:"+a.kind,a.kind==="wind"?"Gusty wind! It pushes you along or against you. Lean into it.":a.kind==="honey"?"Sticky honey slows you down. Jump over the pools.":"Steam vent! Stand in it to float up to the high candy.");if(this.boss){let a=this.boss;a.state==="telegraph"&&this.tip("b:tele","The boss is winding up. Get ready to dodge!"),a.state==="attack"&&this.tip("b:"+a.attack,{charge:"It charges! Jump over it or stand on high ground.",slam:"It is jumping onto you. Keep moving, then run in when it lands.",shoot:"It is firing. Stay moving and jump the shots.",rain:"Look up! Things are falling. Find the gaps.",summon:"It called helpers. Stomp them or avoid them."}[a.attack]??"Dodge its attack!"),a.state==="stunned"&&this.tip("b:stun","It is dizzy! Stomp it or roll into it now. That is the only time it can be hurt.")}if(n.anchors.some(a=>a.x>t.x-2&&a.x<r)&&this.tip("k:hook","Hook anchors: heroes with a hook special (C) can swing from them."),n.checkpoints.some(a=>a.x>t.x-2&&a.x<r)&&this.tip("k:check","Checkpoints refill your hearts and are where you restart."),this.deathSpots.length>=3){let a=this.deathSpots[this.deathSpots.length-1],o=Math.round(a/10);this.deathSpots.filter(c=>Math.abs(c-a)<8).length>=3&&!this.stuckShown.has(o)&&(this.stuckShown.add(o),this.toast("Stuck? Try Shift to roll, Tab to swap heroes, or hold Space for a higher jump."))}}updateMisc(e){let t=this.p,n=this.level;this.tipUpdate(e),n.chase&&t.mode!=="dead"&&(this.chaseDelay>0?this.chaseDelay-=e:n.chase.x+=n.chase.speed*e,t.x-.4<n.chase.x&&this.killPlayer("chase")),!n.boss&&this.exitOpen&&t.mode!=="dead"&&Math.abs(t.x-n.exit.x)<1.8&&t.y>=n.exit.y-.5&&t.y<n.exit.y+4&&this.complete()}complete(){this.state==="playing"&&(this.state="complete",this.emit("win",this.p.x,this.p.y,0))}result(){let e=this.letters.filter(Boolean).length,t=!!this.level.boss,n=t?120:Math.round(this.level.width/6.5),s=0;t?s=(this.deaths===0?8:this.deaths<=1?5:this.deaths<=3?3:0)+(this.levelTime<n?5:this.levelTime<n*1.6?2:0)+(this.bestCombo>=2?1:0):s=this.ornaments.size*2+e+(this.deaths===0?2:0)+(this.levelTime<n?2:0)+(this.secrets>=this.level.secretCount&&this.level.secretCount>0?1:0);let r=s>=(t?13:14)?"S":s>=(t?9:11)?"A":s>=(t?5:7)?"B":"C";return{par:n,rank:r,rescues:this.rescues,bestCombo:this.bestCombo,time:this.levelTime,candy:this.candy,ornaments:this.ornaments.size,ornamentTotal:this.level.ornamentCount,letters:e,secrets:this.secrets,secretTotal:this.level.secretCount,deaths:this.deaths,lives:this.lives,kills:this.kills,perfect:this.ornaments.size>=this.level.ornamentCount&&e===5}}};var qu=class{save=rp();input=new qc;audio=new $c;renderer;ui;state="title";game=null;levelIdx=0;acc=0;last=performance.now();pending=Ks();endTimer=0;settingsBack=()=>this.toTitle();touchUI;isTouch=hp();hoverWorld=0;hintN=0;overTimer=0;fpsAcc=0;fpsN=0;fps=60;lastDraw=0;baseIntensity=.4;lowT=0;stepT=0;hbT=0;overlay=document.getElementById("overlay");muted=!1;toastT=0;constructor(){this.isTouch&&!this.save.settings.mobileInit&&(this.save.settings.quality="medium",this.save.settings.mobileInit=!0,hn(this.save)),document.body.classList.toggle("touch",this.isTouch);let e=document.getElementById("game");this.renderer=new Xc(e),this.renderer.setQuality(this.save.settings.quality),this.applySettings(),this.input.keys=this.save.settings.keys,this.audio.setVolumes(this.save.settings.music,this.save.settings.sfx),this.ui=new Jc({play:()=>this.toMap(),heroes:()=>this.toHeroes(),settings:()=>this.toSettings(),title:()=>this.toTitle(),map:()=>this.toMap(),startLevel:n=>this.startLevel(n),resume:()=>this.resume(),restart:()=>this.startLevel(this.levelIdx),quit:()=>this.toMap(),nextLevel:()=>this.startLevel(Math.min(on.length-1,this.levelIdx+1)),pickLead:n=>{ss(n,this.save.results)&&(this.save.lead=n,hn(this.save),this.renderer.setBackdropHero(n))},pickPartner:n=>{ss(n,this.save.results)&&(this.save.partner=n,hn(this.save))},previewHero:n=>this.renderer.setBackdropHero(n),hoverWorld:n=>{n!==this.hoverWorld&&this.state==="map"&&(this.hoverWorld=n,this.renderer.showBackdrop(er[n].theme,this.save.lead))},sfx:n=>{this.audio.init(),this.audio.sfx(n)},persist:()=>hn(this.save),setToggle:(n,s)=>{this.save.settings[n]=s,hn(this.save),this.applySettings()},setZoom:n=>{this.save.settings.zoom=n,hn(this.save),this.applySettings()},fullscreen:()=>this.toggleFullscreen(),setOpt:(n,s)=>{this.save.settings[n]=s,hn(this.save),this.applySettings()},exportSave:()=>ap(this.save),importSave:n=>{let s=op(n,this.save);return s?(this.save=s,this.ui.save=s,hn(s),this.applySettings(),this.renderer.setQuality(s.settings.quality),!0):!1},setTouch:n=>{this.save.settings.touch=n,hn(this.save)},setQuality:n=>{this.save.settings.quality=n,this.renderer.setQuality(n),hn(this.save)},setVolume:(n,s)=>{this.save.settings.music=n,this.save.settings.sfx=s,this.audio.setVolumes(n,s),hn(this.save)},rebind:(n,s)=>{this.input.rebinding=r=>{this.save.settings.keys[n]=[r,...this.save.settings.keys[n].filter(a=>a!==r).slice(0,1)],this.input.keys=this.save.settings.keys,hn(this.save),s()}},resetSave:()=>{this.save=Xr(),this.input.keys=this.save.settings.keys,this.ui.save=this.save,hn(this.save),this.audio.setVolumes(this.save.settings.music,this.save.settings.sfx),this.renderer.setQuality(this.save.settings.quality),this.applySettings()},resetKeys:()=>{this.save.settings.keys=JSON.parse(JSON.stringify(go)),this.input.keys=this.save.settings.keys,hn(this.save)}},this.save),this.touchUI=new jc(this.input,document.body);let t=()=>{this.audio.init()};window.addEventListener("blur",()=>{this.state==="play"&&this.pause()}),window.addEventListener("keydown",n=>this.hotkey(n)),window.addEventListener("pointerdown",t),window.addEventListener("touchend",t),window.addEventListener("keydown",t),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="play"&&this.pause()}),this.toTitle(),document.getElementById("loading")?.classList.add("done"),setTimeout(()=>document.getElementById("loading")?.remove(),900),requestAnimationFrame(n=>this.loop(n))}applySettings(){xo.all=!!this.save.settings.unlockAll;{let n=this.renderer.clay,s=!!this.save.settings.clay;this.renderer.setClay(s),n!==s&&this.game&&(this.state==="play"||this.state==="pause"||this.state==="settings")&&this.renderer.loadLevel(this.game.level,this.save.lead,this.save.partner)}let e=this.save.settings;this.renderer.reduceFlash=e.reduceFlash,this.renderer.shakeScale=e.shake?1:0,this.renderer.zoom=e.zoom;let t=String(e.textSize??1);for(let n of["ui","hud"]){let s=document.getElementById(n);s&&(s.style.zoom=t)}this.overlay&&(this.overlay.style.display=e.showFps||this.muted?"block":"none")}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.().catch(()=>{})}hotkey(e){this.input.rebinding||e.repeat||(e.code==="KeyM"?(this.audio.init(),this.muted=this.audio.toggleMute(),this.applySettings()):e.code==="KeyF"?this.toggleFullscreen():e.code==="KeyK"&&["title","map","pause","play"].includes(this.state)?(this.save.settings.clay=!this.save.settings.clay,hn(this.save),this.applySettings(),this.state==="title"?this.ui.title():this.state==="map"?this.ui.map(Math.min(this.save.unlocked,on.length-1)):this.state==="pause"?this.ui.pause():this.game?.toast(this.save.settings.clay?"Claymation on":"Claymation off")):e.code==="F3"?(e.preventDefault(),this.save.settings.showFps=!this.save.settings.showFps,hn(this.save),this.applySettings()):e.code==="KeyR"&&this.state==="pause"?this.startLevel(this.levelIdx):(e.code==="Enter"||e.code==="Space")&&this.state==="results"&&this.levelIdx<on.length-1&&(e.preventDefault(),this.startLevel(this.levelIdx+1)))}updateOverlay(){this.overlay&&(this.overlay.textContent=[this.save.settings.showFps?`${Math.round(this.fps)} FPS`:"",this.muted?"\u{1F507} muted (M)":""].filter(Boolean).join("  "))}toTitle(){this.state="title",this.game=null,this.ui.hideHud(),this.renderer.showBackdrop("forest",this.save.lead),this.renderer.heroFocus=!1,this.renderer.cycle=!0,this.ui.title(),this.audio.playTheme(0),this.audio.setIntensity(.1),this.audio.setAmbient(null)}toHeroes(){this.state="heroes",this.game=null,this.ui.hideHud(),this.renderer.showBackdrop("forest",this.save.lead),this.renderer.heroFocus=!0,this.ui.heroes()}toMap(){this.state="map",this.game=null,this.ui.hideHud(),this.hoverWorld=on[Math.min(this.save.unlocked,on.length-1)].world,this.renderer.showBackdrop(er[this.hoverWorld].theme,this.save.lead),this.ui.map(Math.min(this.save.unlocked,on.length-1)),this.audio.playTheme(er[this.hoverWorld].id%5),this.audio.setIntensity(.2),this.audio.setAmbient(null)}toSettings(){let e=this.state;this.state="settings";let t=e==="pause"?()=>this.pause():e==="map"?()=>this.toMap():()=>this.toTitle();this.ui.settings(t)}startLevel(e){ss(this.save.lead,this.save.results)||(this.save.lead="frosty"),ss(this.save.partner,this.save.results)||(this.save.partner=this.save.lead==="elf"?"frosty":"elf"),this.audio.init(),this.levelIdx=e;let t=on[e],n=this.save.settings.difficulty??"normal",s=n==="normal"&&Object.keys(this.save.results).length===0&&t.world<2,r=!!this.save.results[t.id],a=n!=="relaxed"&&!r&&(this.save.deathLog?.[t.id]?.length??0)>=6;this.game=new th(t,this.save.lead,this.save.partner,(n==="relaxed"?9:n==="hard"?3:5)+(s?2:0),{maxHp:(n==="relaxed"?5:n==="hard"?2:3)+(s?1:0)+(a?1:0),infinite:!!this.save.settings.practice}),this.game.seenHints=new Set(this.save.seenHints??[]),this.hintN=this.game.seenHints.size,a?this.game.toast("Assist: +1 heart on this level, since it has been tough."):s&&this.game.toast("Welcome! You get an extra heart in the first two worlds.");let o=this.save.stats??={};for(let l of[this.save.lead])(o[l]??={plays:0,clears:0}).plays++;this.renderer.loadLevel(this.game.level,this.save.lead,this.save.partner),this.state="play",this.acc=0,this.last=performance.now(),this.pending=Ks(),this.endTimer=0,this.ui.clear(),this.ui.buildHud(),this.ui.cache="",this.ui.banner(`World ${t.world+1} \xB7 ${er[t.world].name}`,t.name,t.mode==="boss"?"Dodge its attacks. Hit it when it is dizzy!":t.mode==="chase"?"Outrun it!":"Find 3 golden ornaments \xB7 spell MERRY"),this.audio.setAmbient(t.theme),this.audio.setDuck(!1),this.audio.sfx("start"),this.audio.playTheme(t.music),this.baseIntensity=t.mode==="boss"?1:t.mode==="normal"?.35+t.difficulty*.4:.8,this.audio.setIntensity(this.baseIntensity)}pause(){this.state!=="play"&&this.state!=="settings"||(this.state="pause",this.ui.pause(),this.audio.setIntensity(0),this.audio.setDuck(!0))}resume(){this.state="play",this.ui.clear(),this.audio.setDuck(!1),this.last=performance.now(),this.audio.setIntensity(this.game?.level.boss?1:.5)}finishLevel(){let e=this.game,t=e.result(),n=on[this.levelIdx],s=this.save.results[n.id],r=Qs(this.save.results),a={ornaments:t.ornaments,letters:t.letters,time:t.time,candy:t.candy,secrets:t.secrets,perfect:t.perfect,rank:t.rank},o=!!this.save.settings.practice,l=this.save.stats??={};(l[this.save.lead]??={plays:0,clears:0}).clears++;let c=!o&&(!s||a.ornaments+a.letters>s.ornaments+s.letters||a.ornaments+a.letters===s.ornaments+s.letters&&a.time<s.time);c&&(this.save.results[n.id]={...a,ornaments:Math.max(a.ornaments,s?.ornaments??0),letters:Math.max(a.letters,s?.letters??0),perfect:a.perfect||!!s?.perfect,rank:[a.rank,s?.rank].filter(Boolean).sort()[0]}),this.save.unlocked=Math.max(this.save.unlocked,Math.min(on.length-1,this.levelIdx+1)),hn(this.save);let u=this.levelIdx===on.length-1;if(u){this.state="ending",this.ui.hideHud(),this.ui.ending(),this.audio.setIntensity(.3);return}this.state="results",this.ui.hideHud();let m=Qs(this.save.results),p=Xn.filter(x=>{let h=qr(Xn.indexOf(x));return h>r&&h<=m}).map(x=>$t[x].name);this.ui.results(e,this.levelIdx,{newBest:c&&!!s},u,p),this.audio.setIntensity(.1)}mergeInput(e){let t=this.pending;t.left=e.left,t.right=e.right,t.up=e.up,t.down=e.down,t.jump=e.jump,t.jumpPressed||=e.jumpPressed,t.rollPressed||=e.rollPressed,t.specialPressed||=e.specialPressed,t.swapPressed||=e.swapPressed,t.downPressed||=e.downPressed}clearEdges(){let e=this.pending;e.jumpPressed=e.rollPressed=e.specialPressed=e.swapPressed=e.downPressed=!1}loop(e){requestAnimationFrame(o=>this.loop(o));let t=this.save.settings.fpsCap??0;if(t&&e-this.lastDraw<1e3/t-3)return;this.lastDraw=e;let n=(e-this.last)/1e3,s=Math.min(.05,n);if(this.last=e,this.fpsAcc+=n,this.fpsN++,this.fpsAcc>=.5){if(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0,this.updateOverlay(),this.state==="play"&&this.save.settings.autoQuality){let o=(this.save.settings.fpsCap||60)-8;this.fps<o?this.renderer.setResScale(this.renderer.resScale-.1):this.fps>o+6&&this.renderer.setResScale(this.renderer.resScale+.05)}if(this.state==="play"&&this.save.settings.autoQuality&&this.save.settings.quality!=="potato"&&(this.lowT=this.fps<32?this.lowT+.5:0,this.lowT>=4)){this.lowT=0;let o=Ou[Math.max(0,Ou.indexOf(this.save.settings.quality)-1)];this.save.settings.quality=o,this.renderer.setQuality(o),hn(this.save),this.ui.hud&&(this.ui.hud.toast.textContent=`Lowered graphics to ${o} for smoother play`,this.ui.hud.toast.classList.add("show"),setTimeout(()=>this.ui.hud?.toast.classList.remove("show"),2500))}}let r=this.save.settings.touch??"auto";this.touchUI.setVisible(this.state==="play"&&(r==="on"||r==="auto"&&this.isTouch));let a=this.input.frame();if(this.input.pausePressed&&(this.state==="play"?this.pause():this.state==="pause"&&this.resume()),this.state==="play"&&this.game){this.mergeInput(a),this.acc+=s;let o=this.game,l=0;for(;this.acc>=1/60&&l<5;)o.step(1/60,this.pending),this.clearEdges(),this.acc-=1/60,l++,this.consume(o);l===5&&(this.acc=0),o.seenHints.size!==this.hintN&&(this.hintN=o.seenHints.size,this.save.seenHints=[...o.seenHints],hn(this.save)),this.ui.updateHud(o),this.ambientLoops(o,s),o.state==="complete"?(this.endTimer+=s,(this.endTimer>1.1||this.endTimer>.4&&(this.pending.jumpPressed||this.pending.specialPressed))&&this.finishLevel()):o.state==="gameover"&&(this.endTimer+=s,this.endTimer>1.2&&(this.state="gameover",this.ui.hideHud(),this.ui.gameOver())),this.renderer.render(o,s)}else(this.state==="pause"||this.state==="settings")&&this.game?this.renderer.render(this.game,0):(this.state==="results"||this.state==="gameover"||this.state==="ending")&&this.game?this.renderer.render(this.game,s):this.renderer.render(null,s)}rumble(){for(let e of navigator.getGamepads?.()??[])e?.vibrationActuator?.playEffect?.("dual-rumble",{duration:160,strongMagnitude:.8,weakMagnitude:.4});navigator.vibrate?.(60)}ambientLoops(e,t){let n=e.p;n.mode!=="dead"&&n.onGround&&Math.abs(n.vx)>3&&(this.stepT-=t,this.stepT<=0&&(this.stepT=Math.max(.16,.36-Math.abs(n.vx)*.02),this.audio.sfx("step",0,this.pan(n.x)))),n.hp===1&&e.state==="playing"&&(this.hbT-=t,this.hbT<=0&&(this.hbT=.9,this.audio.sfx("beat"))),on[this.levelIdx].mode==="chase"&&e.chaseGap<8&&e.state==="playing"&&(this.toastT-=t,this.toastT<=0&&(this.toastT=.7,this.audio.sfx("rumble"))),e.boss?this.audio.setIntensity(.8+.08*e.boss.phase):this.audio.setIntensity(Math.min(1,this.baseIntensity+(n.hp===1?.2:0)+Math.min(.2,n.combo*.04)))}pan(e){return Math.max(-.8,Math.min(.8,(e-this.renderer.cam.x)/18))}consume(e){let t=e.drain();if(t.length){this.renderer.handleEvents(t,e);for(let n of t){if(n.t==="hurt"&&this.save.settings.haptics!==!1&&this.rumble(),n.t==="die"){let s=on[this.levelIdx].id,r=(this.save.deathLog??={})[s]??=[];r.push(Math.round(n.x)),r.length>40&&r.shift(),hn(this.save)}switch(n.t){case"jump":this.audio.sfx(n.n?"doublejump":"jump");break;case"toast":case"snowtrail":case"secret":case"bonk":case"respawn":n.t==="respawn"&&this.audio.sfx("respawn");break;case"gameover":this.audio.sfx("gameover");break;default:this.audio.sfx(n.t,n.n??0,this.pan(n.x))}}}}};function pp(i){if(document.getElementById("crash"))return;let e=document.createElement("div");e.id="crash",e.innerHTML='<div><h2>Something broke</h2><pre></pre><button id="cc">Copy details</button> <button id="cr">Reload</button></div>',e.querySelector("pre").textContent=i,document.body.appendChild(e),e.querySelector("#cc").addEventListener("click",()=>{navigator.clipboard?.writeText(i)}),e.querySelector("#cr").addEventListener("click",()=>location.reload())}window.addEventListener("error",i=>pp(`${i.message}
${i.filename}:${i.lineno}`));window.addEventListener("unhandledrejection",i=>pp(String(i.reason?.stack??i.reason)));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});var jy=new qu;window.__jjj={app:jy,HEROES:$t};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
