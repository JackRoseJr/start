(()=>{var Xu=0,Hc=1,qu=2;var fa=1,Yu=2,pr=3,Si=0,Cn=1,Nn=2,Ps=0,mr=1,Wc=2,Xc=3,qc=4,jo=5;var Is=100,Zu=101,Ju=102,Ku=103,$u=104,tl=200,da=201,Qu=202,ju=203,Yc=204,pa=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,go=0,xo=1,vo=2,ji=3,_o=4,yo=5,Mo=6,So=7,Zc=0,hf=1,uf=2,jn=0,Jc=1,Kc=2,$c=3,Qc=4,jc=5,th=6,eh=7;var nh=300,ki=301,as=302,ma=303,ga=304,ts=1e3,Zn=1001,bo=1002,Ue=1003,el=1004;var ih=1005;var Qe=1006,ff=1007;var bi=1008;var fn=1009,sh=1010,rh=1011,gr=1012,nl=1013,Vn=1014,Pn=1015,Hn=1016,il=1017,sl=1018,Ls=1020,ah=35902,oh=35899,lh=1021,ch=1022,Dn=1023,xi=1026,wi=1027,xr=1028,rl=1029,os=1030,al=1031;var ol=1033,xa=33776,va=33777,_a=33778,ya=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,Ma=37490,xl=37491,vl=37808,_l=37809,yl=37810,Ml=37811,Sl=37812,bl=37813,wl=37814,Tl=37815,Al=37816,El=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Nl=36494,Dl=36495,Ul=36283,Fl=36284,Sa=36285,Ol=36286;var kr=2300,wo=2301,fo=2302,Nc=2303,Dc=2400,Uc=2401,Fc=2402;var df=3200;var hh=0,pf=1,Wn="",An="srgb",Ss="srgb-linear",Gr="linear",Ce="srgb";var po=7680;var mf=519,gf=512,xf=513,vf=514,ba=515,_f=516,yf=517,uh=518,fh=519,dh=35044,wa=35048;var Ta="300 es",Jn=2e3,Vr=2001;function Hp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wp.Float16Array=Float16Array);function Xp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mf(){let n=ir("canvas");return n.style.display="block",n}var uu={},sr=null;function Hr(...n){let t="THREE."+n.shift();sr?sr("log",t,...n):console.log(t,...n)}function Sf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Sf(n);let t="THREE."+n.shift();if(sr)sr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=Sf(n);let t="THREE."+n.shift();if(sr)sr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gi(...n){let t=n.join(" ");t in uu||(uu[t]=!0,Yt(...n))}function bf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wf={[go]:go,[vo]:Mo,[_o]:_o,[ji]:yo,[xo]:xo,[Mo]:vo,[So]:So,[yo]:ji},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,To=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function qp(n,t){return(n%t+t)%t}function lc(n,t,e){return(1-e)*n+e*t}function Bl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Af(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var _h=class _h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var pt=_h,xn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==h||u!==m){let p=l*d+c*h+u*m+f*x;p<0&&(d=-d,h=-h,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let M=Math.acos(p),C=Math.sin(M);g=Math.sin(g*M)/C,o=Math.sin(o*M)/C,l=l*g+d*o,c=c*g+h*o,u=u*g+m*o,f=f*g+x*o}else{l=l*g+d*o,c=c*g+h*o,u=u*g+m*o,f=f*g+x*o;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],h=r[a+2],m=r[a+3];return t[e]=o*m+u*f+l*h-c*d,t[e+1]=l*m+u*d+c*f-o*h,t[e+2]=c*m+u*h+o*d-l*f,t[e+3]=u*m-o*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),h=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var W=yh,cc=new W,fu=new xn,Mh=class Mh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],m=i[8],x=s[0],p=s[3],g=s[6],M=s[1],C=s[4],w=s[7],T=s[2],E=s[5],v=s[8];return r[0]=a*x+o*M+l*T,r[3]=a*p+o*C+l*E,r[6]=a*g+o*w+l*v,r[1]=c*x+u*M+f*T,r[4]=c*p+u*C+f*E,r[7]=c*g+u*w+f*v,r[2]=d*x+h*M+m*T,r[5]=d*p+h*C+m*E,r[8]=d*g+h*w+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,d=o*l-u*r,h=c*r-a*l,m=e*f+i*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var Zt=Mh,hc=new Zt,du=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:t,whitePoint:i,transfer:Gr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var me=Yp();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gs===void 0&&(Gs=ir("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Jp=0,fc=new W,Rn=class n extends vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=Qe,a=bi,o=Dn,l=fn,c=n.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ls(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=nh;Rn.DEFAULT_ANISOTROPY=1;var Sh=class Sh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,w=(h+1)/2,T=(g+1)/2,E=(u+d)/4,v=(f+x)/4,b=(m+p)/4;return C>w&&C>T?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=E/i,r=v/i):w>T?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;var ge=Sh,Eo=class extends vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Eo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bs=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends Rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,i,s,r,a,o,l,c,u,f,d,h,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,f,d,h,m,x,p)}set(t,e,i,s,r,a,o,l,c,u,f,d,h,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,h=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+h*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d+x*o,e[4]=m*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=h*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,m=c*u,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+h*o,e[1]=h+m*o,e[5]=a*u,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,h=a*f,m=o*u,x=o*f;e[0]=l*u,e[4]=m*c-h,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=h*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,h=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-d*f,e[8]=m*f+h,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+m,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,h=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+x,e[5]=a*u,e[9]=h*f-m,e[2]=m*f-h,e[6]=o*u,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,$p)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(i,On),Ji.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(i,On)),Ji.normalize(),Ba.crossVectors(On,Ji),s[0]=Ji.x,s[4]=Ba.x,s[8]=On.x,s[1]=Ji.y,s[5]=Ba.y,s[9]=On.y,s[2]=Ji.z,s[6]=Ba.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],m=i[2],x=i[6],p=i[10],g=i[14],M=i[3],C=i[7],w=i[11],T=i[15],E=s[0],v=s[4],b=s[8],G=s[12],D=s[1],F=s[5],X=s[9],_=s[13],R=s[2],I=s[6],N=s[10],L=s[14],B=s[3],O=s[7],H=s[11],j=s[15];return r[0]=a*E+o*D+l*R+c*B,r[4]=a*v+o*F+l*I+c*O,r[8]=a*b+o*X+l*N+c*H,r[12]=a*G+o*_+l*L+c*j,r[1]=u*E+f*D+d*R+h*B,r[5]=u*v+f*F+d*I+h*O,r[9]=u*b+f*X+d*N+h*H,r[13]=u*G+f*_+d*L+h*j,r[2]=m*E+x*D+p*R+g*B,r[6]=m*v+x*F+p*I+g*O,r[10]=m*b+x*X+p*N+g*H,r[14]=m*G+x*_+p*L+g*j,r[3]=M*E+C*D+w*R+T*B,r[7]=M*v+C*F+w*I+T*O,r[11]=M*b+C*X+w*N+T*H,r[15]=M*G+C*_+w*L+T*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],m=t[3],x=t[7],p=t[11],g=t[15],M=l*h-c*d,C=o*h-c*f,w=o*d-l*f,T=a*h-c*u,E=a*d-l*u,v=a*f-o*u;return e*(x*M-p*C+g*w)-i*(m*M-p*T+g*E)+s*(m*C-x*T+g*v)-r*(m*w-x*E+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],m=t[12],x=t[13],p=t[14],g=t[15],M=e*o-i*a,C=e*l-s*a,w=e*c-r*a,T=i*l-s*o,E=i*c-r*o,v=s*c-r*l,b=u*x-f*m,G=u*p-d*m,D=u*g-h*m,F=f*p-d*x,X=f*g-h*x,_=d*g-h*p,R=M*_-C*X+w*F+T*D-E*G+v*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=(o*_-l*X+c*F)*I,t[1]=(s*X-i*_-r*F)*I,t[2]=(x*v-p*E+g*T)*I,t[3]=(d*E-f*v-h*T)*I,t[4]=(l*D-a*_-c*G)*I,t[5]=(e*_-s*D+r*G)*I,t[6]=(p*w-m*v-g*C)*I,t[7]=(u*v-d*w+h*C)*I,t[8]=(a*X-o*D+c*b)*I,t[9]=(i*D-e*X-r*b)*I,t[10]=(m*E-x*w+g*M)*I,t[11]=(f*w-u*E-h*M)*I,t[12]=(o*G-a*F-l*b)*I,t[13]=(e*F-i*G+s*b)*I,t[14]=(x*C-m*T-p*M)*I,t[15]=(u*T-f*C+d*M)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,d=r*c,h=r*u,m=r*f,x=a*u,p=a*f,g=o*f,M=l*c,C=l*u,w=l*f,T=i.x,E=i.y,v=i.z;return s[0]=(1-(x+g))*T,s[1]=(h+w)*T,s[2]=(m-C)*T,s[3]=0,s[4]=(h-w)*E,s[5]=(1-(d+g))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(m+C)*v,s[9]=(p-M)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,f=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,e.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Jn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),h=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Jn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Jn,l=!1){let c=this.elements,u=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),h=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Jn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Qo.prototype.isMatrix4=!0;var le=Qo,Vs=new W,ii=new le,Kp=new W(0,0,0),$p=new W(1,1,1),Ji=new W,Ba=new W,On=new W,mu=new le,gu=new xn,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,xu=new W,Hs=new xn,Ni=new le,za=new W,Ir=new W,jp=new W,tm=new xn,vu=new W(1,0,0),_u=new W(0,1,0),yu=new W(0,0,1),Mu={type:"added"},em={type:"removed"},Ws={type:"childadded",child:null},dc={type:"childremoved",child:null},pc=!0,mc=!0,_i=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Kn,i=new xn,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?za.copy(t):za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Ir,za,this.up):Ni.lookAt(za,Ir,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),h=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=t}};_i.DEFAULT_UP=new W(0,1,0);var zn=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},gs={h:0,s:0,l:0};function gc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=qp(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gc(a,r,t+1/3),this.g=gc(a,r,t),this.b=gc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=Ef[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return me.workingToColorSpace(gn.copy(this),t),Math.round(de(gn.r*255,0,255))*65536+Math.round(de(gn.g*255,0,255))*256+Math.round(de(gn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=An){me.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(gs),si.s===0&&(si.h=gs.h),gs.s===0&&(gs.h=si.h);let i=lc(si.h,gs.h,e),s=lc(si.s,gs.s,e),r=lc(si.l,gs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new he;he.NAMES=Ef;var es=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new W,Di=new W,xc=new W,Ui=new W,Xs=new W,qs=new W,Su=new W,vc=new W,_c=new W,yc=new W,Mc=new ge,Sc=new ge,bc=new ge,Xr=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Di.subVectors(i,e),xc.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Di),l=ri.dot(xc),c=Di.dot(Di),u=Di.dot(xc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-h-m,m,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,i),bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Di.subVectors(t,e),ri.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),qs.subVectors(r,i),vc.subVectors(t,i);let l=Xs.dot(vc),c=qs.dot(vc);if(l<=0&&c<=0)return e.copy(i);_c.subVectors(t,s);let u=Xs.dot(_c),f=qs.dot(_c);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Xs,a);yc.subVectors(t,r);let h=Xs.dot(yc),m=qs.dot(yc);if(m>=0&&h<=m)return e.copy(r);let x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(qs,o);let p=u*m-h*f;if(p<=0&&f-u>=0&&h-m>=0)return Su.subVectors(r,s),o=(f-u)/(f-u+(h-m)),e.copy(s).addScaledVector(Su,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),Ga.subVectors(this.max,Lr),Ys.subVectors(t.a,Lr),Zs.subVectors(t.b,Lr),Js.subVectors(t.c,Lr),!wc(im,Ys,Zs,Js,Ga)))return!1;Ki.subVectors(Zs,Ys),$i.subVectors(Js,Zs),xs.subVectors(Ys,Js);let e=[0,-Ki.z,Ki.y,0,-$i.z,$i.y,0,-xs.z,xs.y,Ki.z,0,-Ki.x,$i.z,0,-$i.x,xs.z,0,-xs.x,-Ki.y,Ki.x,0,-$i.y,$i.x,0,-xs.y,xs.x,0];return wc(e,Ys,Zs,Js,Ga)?(Va.crossVectors(Ki,$i),e=[Va.x,Va.y,Va.z],wc(e,Ys,Zs,Js,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new W,new W,new W,new W,new W,new W,new W,new W],ai=new W,ka=new yi,Ys=new W,Zs=new W,Js=new W,Ki=new W,$i=new W,xs=new W,Lr=new W,Ga=new W,Va=new W,vs=new W,im=[1,0,0,0,1,0,0,0,1];function wc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vs.fromArray(n,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),u=i.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $e=new W,Ha=new pt,sm=0,ze=class extends vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var qr=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Yr=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var hn=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},rm=new yi,Nr=new W,Tc=new W,Mi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Tc)),this.expandByPoint(Nr.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,Yn=new le,Ac=new _i,Ks=new W,Bn=new yi,Dr=new yi,pi=new W,Wa=new W,Xa=new W,vn=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hp(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,Bn.min),Xa.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wa.addVectors(Bn.min,Dr.min),Xa.addVectors(Bn.max,Dr.max),Bn.expandByPoint(Wa),Bn.expandByPoint(Xa)):(Bn.expandByPoint(Dr.min),Bn.expandByPoint(Dr.max))}Bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pi.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(t,c),pi.add(Ks)),s=Math.max(s,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let G=0;G<i.count;G++)o[G]=new W,l[G]=new W;let u=new W,f=new W,d=new W,h=new pt,m=new pt,x=new pt,p=new W,g=new W;function M(G,D,F){c[G]=c[D]=c[F]=1,u.fromBufferAttribute(i,G),f.fromBufferAttribute(i,D),d.fromBufferAttribute(i,F),h.fromBufferAttribute(r,G),m.fromBufferAttribute(r,D),x.fromBufferAttribute(r,F),f.sub(u),d.sub(u),m.sub(h),x.sub(h);let X=1/(m.x*x.y-x.x*m.y);isFinite(X)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(X),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(X),o[G].add(p),o[D].add(p),o[F].add(p),l[G].add(g),l[D].add(g),l[F].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let G=0,D=C.length;G<D;++G){let F=C[G],X=F.start,_=F.count;for(let R=X,I=Math.min(t.count,X+_);R<I;R+=3)M(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let w=new W,T=new W,E=new W,v=new W;function b(G){E.fromBufferAttribute(s,G),v.copy(E);let D=o[G];w.copy(D),w.sub(E.multiplyScalar(E.dot(D))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),T.crossVectors(v,D);let X=T.dot(l[G])<0?-1:1;a.setXYZW(G,w.x,w.y,w.z,X)}for(let G=0,D=i.count;G<D;++G)c[G]&&b(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let d=0,h=t.count;d<h;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),h=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let g=0;g<u;g++)d[m++]=c[h++]}return new ze(d,u,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Tn=new W,Jr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.data.array)}},Ec=new W,om=new W,lm=new Zt,oi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ec.subVectors(i,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cm=0,ws=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=mr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=pa,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new W,Rc=new W,qa=new W,Ya=new W,Co=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rc.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),l=-Ya.dot(qa),c=Ya.lengthSq(),u=Math.abs(1-a*a),f,d,h,m;if(u>0)if(f=a*l-o,d=a*o-l,m=r*u,f>=0)if(d>=-m)if(d<=m){let x=1/u;f*=x,d*=x,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Rc).addScaledVector(qa,d),h}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,d=t.y-a.y,h=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,M=i.y-a.y,C=i.z-a.z,w=Math.abs(l),T=Math.abs(c),E=Math.abs(u),v,b,G,D,F,X,_,R,I,N,L,B;if(w>=T&&w>=E?(G=l,X=f,I=m,B=g,l>=0?(v=c,b=u,D=d,F=h,_=x,R=p,N=M,L=C):(v=u,b=c,D=h,F=d,_=p,R=x,N=C,L=M)):T>=E?(G=c,X=d,I=x,B=M,c>=0?(v=u,b=l,D=h,F=f,_=p,R=m,N=C,L=g):(v=l,b=u,D=f,F=h,_=m,R=p,N=g,L=C)):(G=u,X=h,I=p,B=C,u>=0?(v=l,b=c,D=f,F=d,_=m,R=x,N=g,L=M):(v=c,b=l,D=d,F=f,_=x,R=m,N=M,L=g)),G===0)return null;let O=v/G,H=b/G,j=1/G,rt=D-O*X,xt=F-H*X,q=_-O*I,at=R-H*I,ft=N-O*B,mt=L-H*B,ut=ft*at-mt*q,Pt=rt*mt-xt*ft,we=q*xt-at*rt;if(s){if(ut<0||Pt<0||we<0)return null}else if((ut<0||Pt<0||we<0)&&(ut>0||Pt>0||we>0))return null;let Ft=ut+Pt+we;if(Ft===0)return null;let Kt=j*(ut*X+Pt*I+we*B);return(Ft>0?Kt<0:Kt>0)?null:this.at(Kt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Po=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new le,_s=new Co,Za=new Mi,Tu=new W,Ja=new W,Ka=new W,$a=new W,Au=new W,Eu=new W,Ru=new W,Qa=new pt,ja=new pt,to=new pt,Cc=new ge,eo=new ge,Cu=new W,no=new W,Me=class extends _i{constructor(t=new vn,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Cc.fromBufferAttribute(a[c],e),o?eo.addScaledVector(Cc,f):eo.addScaledVector(Cc.sub(i),f))}i.add(eo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Za.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Za,Tu)===null||_s.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),_s.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],M=Math.max(p.start,h.start),C=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let w=M,T=C;w<T;w+=3){let E=o.getX(w),v=o.getX(w+1),b=o.getX(w+2);s=io(this,g,t,i,c,u,f,E,v,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){let M=o.getX(p),C=o.getX(p+1),w=o.getX(p+2);s=io(this,a,t,i,c,u,f,M,C,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],M=Math.max(p.start,h.start),C=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let w=M,T=C;w<T;w+=3){let E=w,v=w+1,b=w+2;s=io(this,g,t,i,c,u,f,E,v,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){let M=p,C=p+1,w=p+2;s=io(this,a,t,i,c,u,f,M,C,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function hm(n,t,e,i,s,r,a,o){let l;if(t.side===Cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Si,o),l===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(no);return c<e.near||c>e.far?null:{distance:c,point:no.clone(),object:n}}function io(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ja),n.getVertexAttribute("position",l,Ka),n.getVertexAttribute("position",c,$a);let u=hm(n,t,e,i,Ja,Ka,$a,Cu);if(u){let f=new W;Xr.getBarycoord(Cu,Ja,Ka,$a,f),s&&(n.getVertexAttribute("uv",o,Qa),n.getVertexAttribute("uv",l,ja),n.getVertexAttribute("uv",c,to),u.uv=new pt().addScaledVector(Qa,f.x).addScaledVector(ja,f.y).addScaledVector(to,f.z)),r&&(n.getVertexAttribute("uv1",o,Qa),n.getVertexAttribute("uv1",l,ja),n.getVertexAttribute("uv1",c,to),u.uv1=new pt().addScaledVector(Qa,f.x).addScaledVector(ja,f.y).addScaledVector(to,f.z)),a&&(n.getVertexAttribute("normal",o,Au),n.getVertexAttribute("normal",l,Eu),n.getVertexAttribute("normal",c,Ru),u.normal=new W().addScaledVector(Au,f.x).addScaledVector(Eu,f.y).addScaledVector(Ru,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Xr.getNormal(Ja,Ka,$a,d.normal),u.face=d,u.barycoord=f}return u}var Kr=class extends Rn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ue,u=Ue,f,d){super(null,a,o,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new le,Pu=new le,so=[],Iu=new yi,um=new le,Ur=new Me,Fr=new Mi,ns=class extends Me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,um)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Iu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$s),Fr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Pu.multiplyMatrices(i,$s),Ur.matrixWorld=Pu,Ur.raycast(t,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,xr,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new Mi,fm=new pt(.5,.5),ro=new W,As=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],C=r[13],w=r[14],T=r[15];if(s[0].setComponents(c-a,h-u,g-m,T-M).normalize(),s[1].setComponents(c+a,h+u,g+m,T+M).normalize(),s[2].setComponents(c+o,h+f,g+x,T+C).normalize(),s[3].setComponents(c-o,h-f,g-x,T-C).normalize(),i)s[4].setComponents(l,d,p,w).normalize(),s[5].setComponents(c-l,h-d,g-p,T-w).normalize();else if(s[4].setComponents(c-l,h-d,g-p,T-w).normalize(),e===Jn)s[5].setComponents(c+l,h+d,g+p,T+w).normalize();else if(e===Vr)s[5].setComponents(l,d,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=fm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new le,Io=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new As),i[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $r=class extends Rn{constructor(t=[],e=ki,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var $n=class extends Rn{constructor(t,e,i=Vn,s,r,a,o=Ue,l=Ue,c,u=xi,f=1){if(u!==xi&&u!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends $n{constructor(t,e=Vn,i=ki,s,r,a=Ue,o=Ue,l,c=xi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},or=class n extends vn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],d=0,h=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(u,3)),this.setAttribute("uv",new hn(f,2));function m(x,p,g,M,C,w,T,E,v,b,G){let D=w/v,F=T/b,X=w/2,_=T/2,R=E/2,I=v+1,N=b+1,L=0,B=0,O=new W;for(let H=0;H<N;H++){let j=H*F-_;for(let rt=0;rt<I;rt++){let xt=rt*D-X;O[x]=xt*M,O[p]=j*C,O[g]=R,c.push(O.x,O.y,O.z),O[x]=0,O[p]=0,O[g]=E>0?1:-1,u.push(O.x,O.y,O.z),f.push(rt/v),f.push(1-H/b),L+=1}}for(let H=0;H<b;H++)for(let j=0;j<v;j++){let rt=d+j+I*H,xt=d+j+I*(H+1),q=d+(j+1)+I*(H+1),at=d+(j+1)+I*H;l.push(rt,xt,at),l.push(xt,q,at),B+=6}o.addGroup(h,B,G),h+=B,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ta=class n extends vn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new W,u=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let h=i+f/e*s;c.x=t*Math.cos(h),c.y=t*Math.sin(h),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new hn(a,3)),this.setAttribute("normal",new hn(o,3)),this.setAttribute("uv",new hn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,h=(a-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],a=[],o=new W,l=new le;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(de(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(de(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lo=class extends lr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;d*=u,h*=u,s(a,o,d,h)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Nu=new W,Du=new W,Pc=new ph,Ic=new ph,Lc=new ph,No=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Du.subVectors(s[0],s[1]).add(s[0]),c=Du);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Pc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,x,p),Ic.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,x,p),Lc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ic.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Lc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function dm(n,t){let e=1-n;return e*e*t}function pm(n,t){return 2*(1-n)*n*t}function mm(n,t){return n*n*t}function Br(n,t,e,i){return dm(n,t)+pm(n,e)+mm(n,i)}function gm(n,t){let e=1-n;return e*e*e*t}function xm(n,t){let e=1-n;return 3*e*e*n*t}function vm(n,t){return 3*(1-n)*n*n*t}function _m(n,t){return n*n*n*t}function zr(n,t,e,i,s){return gm(n,t)+xm(n,e)+vm(n,i)+_m(n,s)}var ea=class extends kn{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends kn{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y),zr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends kn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends kn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends kn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends kn{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y),Br(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Uu(o,l.x,c.x,u.x,f.x),Uu(o,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Oc=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:No,CubicBezierCurve:ea,CubicBezierCurve3:Do,EllipseCurve:lr,LineCurve:na,LineCurve3:Uo,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Fo,SplineCurve:sa}),Oo=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends Oo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new na(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ia(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new ea(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new sa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new lr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},cr=class extends ra{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function ym(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Rf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Tm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,f=l;for(let d=e;d<s;d+=e){let h=n[d],m=n[d+1];h<o&&(o=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return aa(r,a,e,o,l,c,0),a}function Rf(n,t,e,i,s){let r;if(s===Fm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Fu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Fu(a/i|0,n[a],n[a+1],r);return r&&hr(r,r.next)&&(la(r),r=r.next),r}function Es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(hr(e,e.next)||He(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function aa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Pm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Sm(n,i,s,r):Mm(n)){t.push(l.i,n.i,c.i),la(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=bm(Es(n),t),aa(n,t,e,i,s,r,2)):a===2&&wm(n,t,e,i,s,r):aa(Es(n),t,e,i,s,r,1);break}}}function Mm(n){let t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),h=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&Or(s,o,r,l,a,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,d=a.y,h=Math.min(o,l,c),m=Math.min(u,f,d),x=Math.max(o,l,c),p=Math.max(u,f,d),g=Bc(h,m,t,e,i),M=Bc(x,p,t,e,i),C=n.prevZ,w=n.nextZ;for(;C&&C.z>=g&&w&&w.z<=M;){if(C.x>=h&&C.x<=x&&C.y>=m&&C.y<=p&&C!==s&&C!==a&&Or(o,u,l,f,c,d,C.x,C.y)&&He(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=h&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Or(o,u,l,f,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=g;){if(C.x>=h&&C.x<=x&&C.y>=m&&C.y<=p&&C!==s&&C!==a&&Or(o,u,l,f,c,d,C.x,C.y)&&He(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=M;){if(w.x>=h&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Or(o,u,l,f,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function bm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!hr(i,s)&&Pf(i,e,e.next,s)&&oa(i,s)&&oa(s,i)&&(t.push(i.i,e.i,s.i),la(e),la(e.next),e=n=s),e=e.next}while(e!==n);return Es(e)}function wm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nm(a,o)){let l=If(a,o);a=Es(a,a.next),l=Es(l,l.next),aa(a,t,e,i,s,r,0),aa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Tm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Rf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Lm(c))}s.sort(Am);for(let r=0;r<s.length;r++)e=Em(s[r],e);return e}function Am(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Em(n,t){let e=Rm(n,t);if(!e)return t;let i=If(e,n);return Es(i,i.next),Es(e,e.next)}function Rm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(hr(n,e))return e;do{if(hr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Cf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);oa(e,n)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Cm(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Cm(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function Pm(n,t,e,i){let s=n;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Im(s)}function Im(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Lm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Cf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Or(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Cf(n,t,e,i,s,r,a,o)}function Nm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dm(n,t)&&(oa(n,t)&&oa(t,n)&&Um(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||hr(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function hr(n,t){return n.x===t.x&&n.y===t.y}function Pf(n,t,e,i){let s=oo(He(n,t,e)),r=oo(He(n,t,i)),a=oo(He(e,i,n)),o=oo(He(e,i,t));return!!(s!==r&&a!==o||s===0&&ao(n,e,t)||r===0&&ao(n,i,t)||a===0&&ao(e,n,i)||o===0&&ao(e,t,i))}function ao(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function oo(n){return n>0?1:n<0?-1:0}function Dm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function oa(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function Um(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function If(n,t){let e=zc(n.i,n.x,n.y),i=zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fu(n,t,e,i){let s=zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function la(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var kc=class{static triangulate(t,e,i=2){return ym(t,e,i)}},Ms=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ou(t),Bu(i,t);let a=t.length;e.forEach(Ou);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Bu(i,e[l]);let o=kc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ou(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ca=class n extends vn{constructor(t=new cr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new hn(s,3)),this.setAttribute("uv",new hn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Om,C,w=!1,T,E,v,b;if(g){C=g.getSpacedPoints(u),w=!0,d=!1;let st=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,st),E=new W,v=new W,b=new W}d||(p=0,h=0,m=0,x=0);let G=o.extractPoints(c),D=G.shape,F=G.holes;!Ms.isClockWise(D)&&(D=D.reverse());for(let st=0,vt=F.length;st<vt;st++){let gt=F[st];Ms.isClockWise(gt)&&(F[st]=gt.reverse())}function _(st){let gt=10000000000000001e-36,Lt=st[0];for(let dt=1;dt<=st.length;dt++){let Wt=dt%st.length,Nt=st[Wt],ne=Nt.x-Lt.x,jt=Nt.y-Lt.y,Qt=ne*ne+jt*jt,z=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Lt.x),Math.abs(Lt.y)),qe=gt*z*z;if(Qt<=qe){st.splice(Wt,1),dt--;continue}Lt=Nt}}_(D),F.forEach(_);let R=F.length,I=D;for(let st=0;st<R;st++){let vt=F[st];D=D.concat(vt)}function N(st,vt,gt){return vt||Xt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(vt,gt)}let L=D.length;function B(st,vt,gt){let Lt,dt,Wt,Nt=st.x-vt.x,ne=st.y-vt.y,jt=gt.x-st.x,Qt=gt.y-st.y,z=Nt*Nt+ne*ne,qe=Nt*Qt-ne*jt;if(Math.abs(qe)>Number.EPSILON){let oe=Math.sqrt(z),Pe=Math.sqrt(jt*jt+Qt*Qt),yt=vt.x-ne/oe,Ie=vt.y+Nt/oe,zt=gt.x-Qt/Pe,Et=gt.y+jt/Pe,P=((zt-yt)*Qt-(Et-Ie)*jt)/(Nt*Qt-ne*jt);Lt=yt+Nt*P-st.x,dt=Ie+ne*P-st.y;let y=Lt*Lt+dt*dt;if(y<=2)return new pt(Lt,dt);Wt=Math.sqrt(y/2)}else{let oe=!1;Nt>Number.EPSILON?jt>Number.EPSILON&&(oe=!0):Nt<-Number.EPSILON?jt<-Number.EPSILON&&(oe=!0):Math.sign(ne)===Math.sign(Qt)&&(oe=!0),oe?(Lt=-ne,dt=Nt,Wt=Math.sqrt(z)):(Lt=Nt,dt=ne,Wt=Math.sqrt(z/2))}return new pt(Lt/Wt,dt/Wt)}let O=[];for(let st=0,vt=I.length,gt=vt-1,Lt=st+1;st<vt;st++,gt++,Lt++)gt===vt&&(gt=0),Lt===vt&&(Lt=0),O[st]=B(I[st],I[gt],I[Lt]);let H=[],j,rt=O.concat();for(let st=0,vt=R;st<vt;st++){let gt=F[st];j=[];for(let Lt=0,dt=gt.length,Wt=dt-1,Nt=Lt+1;Lt<dt;Lt++,Wt++,Nt++)Wt===dt&&(Wt=0),Nt===dt&&(Nt=0),j[Lt]=B(gt[Lt],gt[Wt],gt[Nt]);H.push(j),rt=rt.concat(j)}let xt;if(p===0)xt=Ms.triangulateShape(I,F);else{let st=[],vt=[];for(let gt=0;gt<p;gt++){let Lt=gt/p,dt=h*Math.cos(Lt*Math.PI/2),Wt=m*Math.sin(Lt*Math.PI/2)+x;for(let Nt=0,ne=I.length;Nt<ne;Nt++){let jt=N(I[Nt],O[Nt],Wt);Pt(jt.x,jt.y,-dt),Lt===0&&st.push(jt)}for(let Nt=0,ne=R;Nt<ne;Nt++){let jt=F[Nt];j=H[Nt];let Qt=[];for(let z=0,qe=jt.length;z<qe;z++){let oe=N(jt[z],j[z],Wt);Pt(oe.x,oe.y,-dt),Lt===0&&Qt.push(oe)}Lt===0&&vt.push(Qt)}}xt=Ms.triangulateShape(st,vt)}let q=xt.length,at=m+x;for(let st=0;st<L;st++){let vt=d?N(D[st],rt[st],at):D[st];w?(v.copy(T.normals[0]).multiplyScalar(vt.x),E.copy(T.binormals[0]).multiplyScalar(vt.y),b.copy(C[0]).add(v).add(E),Pt(b.x,b.y,b.z)):Pt(vt.x,vt.y,0)}for(let st=1;st<=u;st++)for(let vt=0;vt<L;vt++){let gt=d?N(D[vt],rt[vt],at):D[vt];w?(v.copy(T.normals[st]).multiplyScalar(gt.x),E.copy(T.binormals[st]).multiplyScalar(gt.y),b.copy(C[st]).add(v).add(E),Pt(b.x,b.y,b.z)):Pt(gt.x,gt.y,f/u*st)}for(let st=p-1;st>=0;st--){let vt=st/p,gt=h*Math.cos(vt*Math.PI/2),Lt=m*Math.sin(vt*Math.PI/2)+x;for(let dt=0,Wt=I.length;dt<Wt;dt++){let Nt=N(I[dt],O[dt],Lt);Pt(Nt.x,Nt.y,f+gt)}for(let dt=0,Wt=F.length;dt<Wt;dt++){let Nt=F[dt];j=H[dt];for(let ne=0,jt=Nt.length;ne<jt;ne++){let Qt=N(Nt[ne],j[ne],Lt);w?Pt(Qt.x,Qt.y+C[u-1].y,C[u-1].x+gt):Pt(Qt.x,Qt.y,f+gt)}}}ft(),mt();function ft(){let st=s.length/3;if(d){let vt=0,gt=L*vt;for(let Lt=0;Lt<q;Lt++){let dt=xt[Lt];we(dt[2]+gt,dt[1]+gt,dt[0]+gt)}vt=u+p*2,gt=L*vt;for(let Lt=0;Lt<q;Lt++){let dt=xt[Lt];we(dt[0]+gt,dt[1]+gt,dt[2]+gt)}}else{for(let vt=0;vt<q;vt++){let gt=xt[vt];we(gt[2],gt[1],gt[0])}for(let vt=0;vt<q;vt++){let gt=xt[vt];we(gt[0]+L*u,gt[1]+L*u,gt[2]+L*u)}}i.addGroup(st,s.length/3-st,0)}function mt(){let st=s.length/3,vt=0;ut(I,vt),vt+=I.length;for(let gt=0,Lt=F.length;gt<Lt;gt++){let dt=F[gt];ut(dt,vt),vt+=dt.length}i.addGroup(st,s.length/3-st,1)}function ut(st,vt){let gt=st.length;for(;--gt>=0;){let Lt=gt,dt=gt-1;dt<0&&(dt=st.length-1);for(let Wt=0,Nt=u+p*2;Wt<Nt;Wt++){let ne=L*Wt,jt=L*(Wt+1),Qt=vt+Lt+ne,z=vt+dt+ne,qe=vt+dt+jt,oe=vt+Lt+jt;Ft(Qt,z,qe,oe)}}}function Pt(st,vt,gt){l.push(st),l.push(vt),l.push(gt)}function we(st,vt,gt){Kt(st),Kt(vt),Kt(gt);let Lt=s.length/3,dt=M.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);ae(dt[0]),ae(dt[1]),ae(dt[2])}function Ft(st,vt,gt,Lt){Kt(st),Kt(vt),Kt(Lt),Kt(vt),Kt(gt),Kt(Lt);let dt=s.length/3,Wt=M.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);ae(Wt[0]),ae(Wt[1]),ae(Wt[3]),ae(Wt[1]),ae(Wt[2]),ae(Wt[3])}function Kt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function ae(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oc[s.type]().fromJSON(s)),new n(i,t.options)}},Om={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[s*3],h=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-f),new pt(d,1-m),new pt(x,1-g)]:[new pt(o,1-l),new pt(u,1-f),new pt(h,1-m),new pt(p,1-g)]}};function Bm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zi=class n extends vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=t/o,d=e/l,h=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let M=g*d-a;for(let C=0;C<c;C++){let w=C*f-r;m.push(w,-M,0),x.push(0,0,1),p.push(C/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let C=M+c*g,w=M+c*(g+1),T=M+1+c*(g+1),E=M+1+c*g;h.push(C,w,E),h.push(w,T,E)}this.setIndex(h),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ns(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function _n(n){let t={};for(let e=0;e<n.length;e++){let i=Ns(n[e]);for(let s in i)t[s]=i[s]}return t}function zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Lf={clone:Ns,merge:_n},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zo=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ko=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function lo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,o=2*e-i;break;case Fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=t,l=2*i-e;break;case Fc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,M=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,C=(-1-h)*p+(1.5+h)*x+.5*m,w=h*p-h*x;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+M*a[c+T]+C*a[l+T]+w*a[f+T];return r}},Vo=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*u;return r}},Ho=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,h=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=h*d+m*2,M=f[g],C=f[g+1],w=t*d+m*2,T=u[w],E=u[w+1],v=Hm(i,e,M,T,s);r[m]=Nf(v,x,C,E,p)}return r}};function Nf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Vm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Hm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Nf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Vm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),lo(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;lo(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;lo(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,h=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[d+m]||x!==e[h+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let h=0;h!==i;++h)e[d+h]=e[f+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=wo;var ss=class extends Gn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=kr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Gn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=kr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}};Zo.prototype.ValueTypeName="vector";var mo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Vu(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Vu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Vu(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Jo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Jo,ur=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,Ko=class extends ur{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=mo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=js.get(a);f===void 0&&(f=[],js.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=ir("img");function l(){u(),e&&e(this);let f=js.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}js.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),mo.remove(`image:${t}`);let d=js.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onError&&m.onError(f)}js.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),mo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var fr=class extends ur{constructor(t){super(t)}load(t,e,i,s){let r=new Rn,a=new Ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var co=new W,ho=new xn,mi=new W,Rs=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(co,ho,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(co,ho,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(co,ho,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new W,Hu=new pt,Wu=new pt,En=class extends Rs{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Wu),e.subVectors(Wu,Hu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends Rs{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ua=class extends vn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tr=-90,er=1,dr=class extends _i{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new En(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new En(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new En(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new En(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new En(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$o=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",Wm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Xm="[^"+gh.replace("\\.","")+"]",qm=/((?:WC+[\/:])*)/.source.replace("WC",xh),Ym=/(WCOD+)?/.source.replace("WCOD",Xm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),Km=new RegExp("^"+qm+Ym+Zm+Jm+"$"),$m=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,i){let s=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(i)||uo.includes(e.objectIndex)||uo.includes(s)||uo.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Gc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I1=new Float32Array(1);var bh=class bh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Vc=bh;function vh(n,t,e,i){let s=Qm(i);switch(e){case lh:return n*t;case xr:return n*t/s.components*s.byteLength;case rl:return n*t/s.components*s.byteLength;case os:return n*t*2/s.components*s.byteLength;case al:return n*t*2/s.components*s.byteLength;case ch:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case ol:return n*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:case ul:return Math.max(n,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(n,8)*Math.max(t,8)/2;case fl:case dl:case ml:case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case pl:case Ma:case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Nl:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ul:case Fl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sa:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(n){switch(n){case fn:case sh:return{byteLength:1,components:1};case gr:case rh:case Hn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Vn:case nl:case Pn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function t0(n){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let m=1;m<d.length;m++){let x=d[h],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++h,d[h]=p)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w0=`#define PI 3.141592653589793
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,q0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,Q0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,lx=`#define DISTANCE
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
}`,cx=`#define DISTANCE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,bx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Rx=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Lx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:e0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:f0,bsdfs:d0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:_0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:b0,common:w0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:E0,emissivemap_fragment:R0,emissivemap_pars_fragment:C0,colorspace_fragment:P0,colorspace_pars_fragment:I0,envmap_fragment:L0,envmap_common_pars_fragment:N0,envmap_pars_fragment:D0,envmap_pars_vertex:U0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:k0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:V0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:K0,lights_physical_fragment:$0,lights_physical_pars_fragment:Q0,lights_fragment_begin:j0,lights_fragment_maps:tg,lights_fragment_end:eg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:ag,map_fragment:og,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Eg,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Ng,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:kg,skinning_pars_vertex:Gg,skinning_vertex:Vg,skinnormal_vertex:Hg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:Kg,uv_pars_vertex:$g,uv_vertex:Qg,worldpos_vertex:jg,background_vert:tx,background_frag:ex,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ax,depth_frag:ox,distance_vert:lx,distance_frag:cx,equirect_vert:hx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:xx,meshmatcap_vert:vx,meshmatcap_frag:_x,meshnormal_vert:yx,meshnormal_frag:Mx,meshphong_vert:Sx,meshphong_frag:bx,meshphysical_vert:wx,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Ex,points_vert:Rx,points_frag:Cx,shadow_vert:Px,shadow_frag:Ix,sprite_vert:Lx,sprite_frag:Nx},Ra=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ps});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Qe),new dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Me(new or(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ki||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(n,t,e){return new Ra(n,{minFilter:bi,generateMipmaps:t,type:Hn,colorSpace:Ss,depthBuffer:e})}function _r(n,t,e){return new Qn({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Cn,blending:Ps,depthTest:!1,depthWrite:!1})}function Uf(n){return _r(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(n){return _r(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,Of=256,Ux=512,Ah=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bl(6/r),16),Dx),o=Math.min(2*a,Of),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hl(a,!1,!1),i.texture.minFilter=Qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),Of),Ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fx(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ai={basic:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:_n([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:_n([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new he(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:_n([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:_n([Ct.points,Ct.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:_n([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:_n([Ct.common,Ct.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:_n([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:_n([Ct.sprite,Ct.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:_n([Ct.common,Ct.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:_n([Ct.lights,Ct.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ai.physical={uniforms:_n([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var kl={r:0,b:0,g:0},Ox=new le,id=new Zt;id.set(-1,0,0,0,1,0,0,0,1);function Bx(n,t,e,i,s,r){let a=new he(0),o=s===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,m=null;function x(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let v=E.mapping;(v===ki||v===as||v===ma||v===ga)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=t.get(E)}return E}function p(T){let E=T.background,v=h.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},h.set(T,v));let b=T.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==b){let G=E.image;if(!(G&&(E.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;m===null&&(m=new Ah(n)),v.renderTarget=m.fromTexture(E,b,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(T){let E=!1,v=x(T);v===null?C(a,o):v&&v.isColor&&(C(v,1),E=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,E){let v=x(E);v&&v.isCubeTexture?(c===void 0&&(c=new Me(new or(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ns(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,G,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=me.getTransfer(v.colorSpace)!==Ce,(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Me(new zi(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ns(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=me.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function C(T,E){T.getRGB(kl,mh(n)),e.buffers.color.setClear(kl.r,kl.g,kl.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,C(a,o)},render:g,addToRenderList:M,dispose:w}}function zx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,X,_,R,I){let N=!1,L=f(F,R,_,X);r!==L&&(r=L,c(r.object)),N=h(F,R,_,I),N&&m(F,R,_,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,w(F,X,_,R),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function f(F,X,_,R){let I=R.wireframe===!0,N=i[X.id];N===void 0&&(N={},i[X.id]=N);let L=F.isInstancedMesh===!0?F.id:0,B=N[L];B===void 0&&(B={},N[L]=B);let O=B[_.id];O===void 0&&(O={},B[_.id]=O);let H=O[I];return H===void 0&&(H=d(l()),O[I]=H),H}function d(F){let X=[],_=[],R=[];for(let I=0;I<e;I++)X[I]=0,_[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:_,attributeDivisors:R,object:F,attributes:{},index:null}}function h(F,X,_,R){let I=r.attributes,N=X.attributes,L=0,B=_.getAttributes();for(let O in B)if(B[O].location>=0){let j=I[O],rt=N[O];if(rt===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(rt=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(rt=F.instanceColor)),j===void 0||j.attribute!==rt||rt&&j.data!==rt.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function m(F,X,_,R){let I={},N=X.attributes,L=0,B=_.getAttributes();for(let O in B)if(B[O].location>=0){let j=N[O];j===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(j=F.instanceColor));let rt={};rt.attribute=j,j&&j.data&&(rt.data=j.data),I[O]=rt,L++}r.attributes=I,r.attributesNum=L,r.index=R}function x(){let F=r.newAttributes;for(let X=0,_=F.length;X<_;X++)F[X]=0}function p(F){g(F,0)}function g(F,X){let _=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;_[F]=1,R[F]===0&&(n.enableVertexAttribArray(F),R[F]=1),I[F]!==X&&(n.vertexAttribDivisor(F,X),I[F]=X)}function M(){let F=r.newAttributes,X=r.enabledAttributes;for(let _=0,R=X.length;_<R;_++)X[_]!==F[_]&&(n.disableVertexAttribArray(_),X[_]=0)}function C(F,X,_,R,I,N,L){L===!0?n.vertexAttribIPointer(F,X,_,I,N):n.vertexAttribPointer(F,X,_,R,I,N)}function w(F,X,_,R){x();let I=R.attributes,N=_.getAttributes(),L=X.defaultAttributeValues;for(let B in N){let O=N[B];if(O.location>=0){let H=I[B];if(H===void 0&&(B==="instanceMatrix"&&F.instanceMatrix&&(H=F.instanceMatrix),B==="instanceColor"&&F.instanceColor&&(H=F.instanceColor)),H!==void 0){let j=H.normalized,rt=H.itemSize,xt=t.get(H);if(xt===void 0)continue;let q=xt.buffer,at=xt.type,ft=xt.bytesPerElement,mt=at===n.INT||at===n.UNSIGNED_INT||H.gpuType===nl;if(H.isInterleavedBufferAttribute){let ut=H.data,Pt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,we=H.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ft=0;Ft<O.locationSize;Ft++)g(O.location+Ft,ut.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ft=0;Ft<O.locationSize;Ft++)p(O.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ft=0;Ft<O.locationSize;Ft++)C(O.location+Ft,rt/O.locationSize,at,j,Pt*ft,(we+rt/O.locationSize*Ft)*ft,mt)}else{if(H.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut,H.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ut=0;ut<O.locationSize;ut++)p(O.location+ut);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ut=0;ut<O.locationSize;ut++)C(O.location+ut,rt/O.locationSize,at,j,rt*ft,rt/O.locationSize*ut*ft,mt)}}else if(L!==void 0){let j=L[B];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(O.location,j);break;case 3:n.vertexAttrib3fv(O.location,j);break;case 4:n.vertexAttrib4fv(O.location,j);break;default:n.vertexAttrib1fv(O.location,j)}}}}M()}function T(){G();for(let F in i){let X=i[F];for(let _ in X){let R=X[_];for(let I in R){let N=R[I];for(let L in N)u(N[L].object),delete N[L];delete R[I]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let X=i[F.id];for(let _ in X){let R=X[_];for(let I in R){let N=R[I];for(let L in N)u(N[L].object),delete N[L];delete R[I]}}delete i[F.id]}function v(F){for(let X in i){let _=i[X];for(let R in _){let I=_[R];if(I[F.id]===void 0)continue;let N=I[F.id];for(let L in N)u(N[L].object),delete N[L];delete I[F.id]}}}function b(F){for(let X in i){let _=i[X],R=F.isInstancedMesh===!0?F.id:0,I=_[R];if(I!==void 0){for(let N in I){let L=I[N];for(let B in L)u(L[B].object),delete L[B];delete I[N]}delete _[R],Object.keys(_).length===0&&delete i[X]}}}function G(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function kx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Dn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==fn&&v!==Pn&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:w,maxSamples:T,samples:E}}function Vx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new oi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let M=r?0:i,C=M*4,w=g.clippingState||null;l.value=w,w=u(m,d,C,h);for(let T=0;T!==C;++T)w[T]=e[T];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=h+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let C=0,w=h;C!==x;++C,w+=4)a.copy(f[C]).applyMatrix4(M,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Bf=256,Hx=3,Wx=20,sd=256,rd=16,Xx=3,qx=new W,Yx=new he,Wl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=qx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Yx));let p=new dr(i,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,Bl(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===as?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),i=Math.log2(t)-Hx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Xx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Zx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function Jx(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function Kx(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function $x(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===ma||h===ga)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Ra(m.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,m=h===ma||h===ga,x=h===ki||h===as;if(m||x){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Wl(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return m&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new Wl(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,h){return h===ma?d.mapping=ki:h===ga&&(d.mapping=as),d}function l(d){let h=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){let h=d.target;h.removeEventListener("dispose",c);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Qx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gi("WebGLRenderer: "+i+" extension not supported."),s}}}function jx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,C=p.count>=65535?Yr:qr,w=new C(Math.ceil(M/3)*6,1),T=w.array;if(x!==null){let v=x.array;g=x.version;for(let b=0,G=0;b<M;b+=3){let D=v[b+0],F=v[b+1],X=v[b+2];T[G++]=D,T[G++]=F,T[G++]=F,T[G++]=X,T[G++]=X,T[G++]=D}}else{g=p.version;for(let v=0,b=0;v<M;v+=3){let G=v+0,D=v+1,F=v+2;T[b++]=G,T[b++]=D,T[b++]=D,T[b++]=F,T[b++]=F,T[b++]=G}}w.version=g;let E=r.get(m);E&&t.remove(E),r.set(m,w)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function h(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function tv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*a,h),e.update(d,i,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ev(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function nv(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let G=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",G)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;h===!0&&(C=1),m===!0&&(C=2),x===!0&&(C=3);let w=o.attributes.position.count*C,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*T*4*f),v=new bs(E,w,T,f);v.type=Pn,v.needsUpdate=!0;let b=C*4;for(let D=0;D<f;D++){let F=p[D],X=g[D],_=M[D],R=w*T*4*D;for(let I=0;I<F.count;I++){let N=I*b;h===!0&&(s.fromBufferAttribute(F,I),E[R+N+0]=s.x,E[R+N+1]=s.y,E[R+N+2]=s.z,E[R+N+3]=0),m===!0&&(s.fromBufferAttribute(X,I),E[R+N+4]=s.x,E[R+N+5]=s.y,E[R+N+6]=s.z,E[R+N+7]=0),x===!0&&(s.fromBufferAttribute(_,I),E[R+N+8]=s.x,E[R+N+9]=s.y,E[R+N+10]=s.z,E[R+N+11]=_.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new pt(w,T)},i.set(o,d),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function iv(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var sv={[Jc]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function rv(n,t,e,i,s,r){let a=new un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new vn;u.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new hn([0,2,0,0,2,0],2));let f=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Me(u,f),h=new Cs(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,M=null,C=[],w=!1,T=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let b=0;b<C.length;b++){let G=C[b];G.setSize&&G.setSize(E,v)}},this.setEffects=function(E){C=E,w=C.length>0&&C[0].isRenderPass===!0;let v=a.width,b=a.height;C.length>0&&o===null&&(o=new un(v,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new un(v,b,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&C.some(D=>D.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new $n(v,b),r===!0&&(c.format=wi,c.type=Ls)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let D=0;D<C.length;D++){let F=C[D];F.setSize&&F.setSize(v,b),G&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,v){if(p||E.toneMapping===jn&&C.length===0)return!1;if(M=v,v!==null){let b=v.width,G=v.height;(a.width!==b||a.height!==G)&&this.setSize(b,G)}return w===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=jn,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=g,p=!0;let v=performance.now(),b=(v-T)/1e3;T=v;let G=a,D=o;for(let F=0;F<C.length;F++){let X=C[F];X.enabled!==!1&&(X.render(E,D,G,b),X.needsSwap!==!1&&(G=D,D=D===o?l:o))}if(m!==E.outputColorSpace||x!==E.toneMapping){m=E.outputColorSpace,x=E.toneMapping,f.defines={},me.getTransfer(m)===Ce&&(f.defines.SRGB_TRANSFER="");let F=sv[x];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=G.texture,E.setRenderTarget(M),E.render(d,h),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ad=new Rn,od=new $n(1,1),ld=new Qr(1),cd=new bs,hd=new Ro,ud=new $r,zf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ql(n,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function av(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),sn(e,i)}}function uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Vf.set(i),n.uniformMatrix3fv(this.addr,!1,Vf),sn(e,i)}}function fv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Gf.set(i),n.uniformMatrix4fv(this.addr,!1,Gf),sn(e,i)}}function dv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function Yl(n){return n.version===0&&(n.compareFunction=fh,n.needsUpdate=!0),n}function Mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Yl(od):r=ad,e.setTexture2D(t||r,s)}function Sv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hd,s)}function bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yl(ld):r=ud,e.setTextureCube(t||r,s)}function wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cd,s)}function Tv(n){switch(n){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return wv}}function Av(n,t){n.uniform1fv(this.addr,t)}function Ev(n,t){let e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function Rv(n,t){let e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function Cv(n,t){let e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function Pv(n,t){let e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Iv(n,t){let e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Lv(n,t){let e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Nv(n,t){n.uniform1iv(this.addr,t)}function Dv(n,t){n.uniform2iv(this.addr,t)}function Uv(n,t){n.uniform3iv(this.addr,t)}function Fv(n,t){n.uniform4iv(this.addr,t)}function Ov(n,t){n.uniform1uiv(this.addr,t)}function Bv(n,t){n.uniform2uiv(this.addr,t)}function zv(n,t){n.uniform3uiv(this.addr,t)}function kv(n,t){n.uniform4uiv(this.addr,t)}function Gv(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Yl(od):a=ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vv(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hd,r[a])}function Hv(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Yl(ld):a=ud;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wv(n,t,e){let i=this.cache,s=t.length,r=ql(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cd,r[a])}function Xv(n){switch(n){case 5126:return Av;case 35664:return Ev;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Nv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Wv}}var Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tv(e.type)}},Rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xv(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Wf(n,t){n.seq.push(t),n.map[t.id]=t}function qv(n,t,e){let i=n.name,s=i.length;for(wh.lastIndex=0;;){let r=wh.exec(i),a=wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wf(e,c===void 0?new Eh(o,n,t):new Rh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Ch(o),Wf(e,f)),e=f}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);qv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Xf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yv=37297,Zv=0;function Jv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var qf=new Zt;function Kv(n){me._getMatrix(qf,me.workingColorSpace,n);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Gr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jv(n.getShaderSource(t),o)}else return r}function $v(n,t){let e=Kv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qv={[Jc]:"Linear",[Kc]:"Reinhard",[$c]:"Cineon",[Qc]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function jv(n,t){let e=Qv[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new W;function t_(){me.getLuminanceCoefficients(Gl);let n=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function n_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ea(n){return n!==""}function Zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(s_,r_)}function r_(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(n){return n.replace(a_,o_)}function o_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var l_={[fa]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function c_(n){return l_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[as]:"ENVMAP_MODE_REFRACTION"};function u_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function d_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f_[n.combine]||"ENVMAP_BLENDING_NONE"}function p_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=c_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u_(e),f=d_(e),d=e_(e),h=n_(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ea).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(x=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ce.tonemapping_pars_fragment:"",e.toneMapping!==jn?jv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Ph(a),a=Zf(a,e),a=Jf(a,e),o=Ph(o),o=Zf(o,e),o=Jf(o,e),a=Kf(a),o=Kf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+x+a,C=g+p+o,w=Xf(s,s.VERTEX_SHADER,M),T=Xf(s,s.FRAGMENT_SHADER,C);s.attachShader(m,w),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(D){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",X=s.getShaderInfoLog(w)||"",_=s.getShaderInfoLog(T)||"",R=F.trim(),I=X.trim(),N=_.trim(),L=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,T);else{let O=Yf(s,w,"vertex"),H=Yf(s,T,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+R+`
`+O+`
`+H)}else R!==""?Yt("WebGLProgram: Program Info Log:",R):(I===""||N==="")&&(B=!1);B&&(D.diagnostics={runnable:L,programLog:R,vertexShader:{log:I,prefix:x},fragmentShader:{log:N,prefix:p}})}s.deleteShader(w),s.deleteShader(T),v=new vr(s,m),b=i_(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(m,Yv)),G},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var m_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lh(t),e.set(t,i)),i}},Lh=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(n){return n===os||n===Ma||n===Sa}function x_(n,t,e,i,s,r){let a=new Wr,o=new Ih,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,G,D,F,X){let _=D.fog,R=F.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=t.get(v.envMap||I,N),B=d[v.type],O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let H=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=H!==void 0?H.length:0,rt=0;R.morphAttributes.position!==void 0&&(rt=1),R.morphAttributes.normal!==void 0&&(rt=2),R.morphAttributes.color!==void 0&&(rt=3);let xt,q,at,ft;if(B){let bt=Ai[B];xt=bt.vertexShader,q=bt.fragmentShader}else{xt=v.vertexShader,q=v.fragmentShader;let bt=o.getVertexShaderStage(v),kt=o.getFragmentShaderStage(v);o.update(v,bt,kt),at=bt.id,ft=kt.id}let mt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),Pt=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,Ft=!!v.map,Kt=!!v.matcap,ae=!!L,st=ae&&L.isPMREMTexture===!0,vt=!!v.aoMap,gt=!!v.lightMap,Lt=!!v.bumpMap&&v.wireframe===!1,dt=!!v.normalMap,Wt=!!v.displacementMap,Nt=!!v.emissiveMap,ne=!!v.metalnessMap,jt=!!v.roughnessMap,Qt=v.anisotropy>0,z=v.clearcoat>0,qe=v.diffuseRoughness>0,oe=v.dispersion>0,Pe=v.retroreflectivity>0,yt=v.iridescence>0,Ie=v.sheen>0,zt=v.transmission>0,Et=Qt&&!!v.anisotropyMap,P=z&&!!v.clearcoatMap,y=z&&!!v.clearcoatNormalMap,Y=z&&!!v.clearcoatRoughnessMap,ot=qe&&!!v.diffuseRoughnessMap,it=yt&&!!v.iridescenceMap,_t=yt&&!!v.iridescenceThicknessMap,Mt=Ie&&!!v.sheenColorMap,et=Ie&&!!v.sheenRoughnessMap,Q=!!v.specularMap,St=!!v.specularColorMap,U=!!v.specularIntensityMap,A=zt&&!!v.transmissionMap,V=zt&&!!v.thicknessMap,K=!!v.gradientMap,nt=!!v.alphaMap,lt=v.alphaTest>0,ct=!!v.alphaHash,ht=!!v.extensions,tt=jn;v.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(tt=n.toneMapping);let Gt=st?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,wt={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:xt,fragmentShader:q,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:ft,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&F.instanceColor!==null,instancingMorph:Pt&&F.morphTexture!==null,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ft,matcap:Kt,envMap:ae,envMapMode:ae&&L.mapping,envMapPMREM:st,envMapMaxLod:st?Gt.length-1:null,envMapSize:st?Gt[0].width:null,aoMap:vt,lightMap:gt,bumpMap:Lt,normalMap:dt,displacementMap:Wt,emissiveMap:Nt,normalMapObjectSpace:dt&&v.normalMapType===pf,normalMapTangentSpace:dt&&v.normalMapType===hh,packedNormalMap:dt&&v.normalMapType===hh&&g_(v.normalMap.format),metalnessMap:ne,roughnessMap:jt,anisotropy:Qt,anisotropyMap:Et,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:qe,diffuseRoughnessMap:ot,dispersion:oe,retroreflection:Pe,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:_t,sheen:Ie,sheenColorMap:Mt,sheenRoughnessMap:et,specularMap:Q,specularColorMap:St,specularIntensityMap:U,transmission:zt,transmissionMap:A,thicknessMap:V,gradientMap:K,opaque:v.transparent===!1&&v.blending===mr&&v.alphaToCoverage===!1,alphaMap:nt,alphaTest:lt,alphaHash:ct,combine:v.combine,mapUv:Ft&&h(v.map.channel),aoMapUv:vt&&h(v.aoMap.channel),lightMapUv:gt&&h(v.lightMap.channel),bumpMapUv:Lt&&h(v.bumpMap.channel),normalMapUv:dt&&h(v.normalMap.channel),displacementMapUv:Wt&&h(v.displacementMap.channel),emissiveMapUv:Nt&&h(v.emissiveMap.channel),metalnessMapUv:ne&&h(v.metalnessMap.channel),roughnessMapUv:jt&&h(v.roughnessMap.channel),anisotropyMapUv:Et&&h(v.anisotropyMap.channel),clearcoatMapUv:P&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&h(v.sheenRoughnessMap.channel),specularMapUv:Q&&h(v.specularMap.channel),specularColorMapUv:St&&h(v.specularColorMap.channel),specularIntensityMapUv:U&&h(v.specularIntensityMap.channel),transmissionMapUv:A&&h(v.transmissionMap.channel),thicknessMapUv:V&&h(v.thicknessMap.channel),alphaMapUv:nt&&h(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(dt||Qt),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(Ft||nt),fog:!!_,useFog:v.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:rt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ft&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ht&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&v.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let G in v.defines)b.push(G),b.push(v.defines[G]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let b=d[v.type],G;if(b){let D=Ai[b];G=Lf.clone(D.uniforms)}else G=v.uniforms;return G}function C(v,b){let G=u.get(b);return G!==void 0?++G.usedTimes:(G=new p_(n,b,v,s),c.push(G),u.set(b,G)),G}function w(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:E}}function v_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function jf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,x,p,g){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},n[t]=M):(M.id=d.id,M.object=d,M.geometry=h,M.material=m,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=p,M.group=g),t++,M}function l(d,h,m,x,p,g,M){M.reversedDepth===!0&&(p=-p);let C=o(d,h,m,x,p,g);m.transmission>0?i.push(C):m.transparent===!0?s.push(C):e.push(C)}function c(d,h,m,x,p,g){let M=o(d,h,m,x,p,g);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function u(d,h){e.length>1&&e.sort(d||__),i.length>1&&i.sort(h||Qf),s.length>1&&s.sort(h||Qf)}function f(){for(let d=t,h=n.length;d<h;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function y_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new jf,n.set(i,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function M_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new he};break;case"SpotLight":e={position:new W,direction:new W,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function S_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var b_=0;function w_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T_(n){let t=new M_,e=S_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new le,a=new le;function o(c){let u=0,f=0,d=0,h=0,m=0,x=0,p=0,g=0,M=0,C=0,w=0,T=0,E=0,v=0,b=0,G=0;c.sort(w_);for(let F=0,X=c.length;F<X;F++){let _=c[F],R=_.color,I=_.intensity,N=_.distance,L=null;if(_.shadow&&_.shadow.map&&(_.shadow.map.texture.format===os?L=_.shadow.map.texture:L=_.shadow.map.depthTexture||_.shadow.map.texture),_.isAmbientLight)u+=R.r*I,f+=R.g*I,d+=R.b*I;else if(_.isSunLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let O=_.shadow,H=e.get(_);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[m]=H,i.sunShadowMap[m]=L;let j=O.getViewportCount();for(let rt=0;rt<j;rt++)i.sunShadowMatrix[x+rt]=O.getMatrix(rt),i.sunShadowCascade[x+rt]=O._cascadeData[rt];x+=j,m++}i.sun[h]=B,h++}else if(_.isDirectionalLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let O=_.shadow,H=e.get(_);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=_.shadow.matrix,T++}i.directional[p]=B,p++}else if(_.isSpotLight){let B=t.get(_);B.position.setFromMatrixPosition(_.matrixWorld),B.color.copy(R).multiplyScalar(I),B.distance=N,B.coneCos=Math.cos(_.angle),B.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),B.decay=_.decay,i.spot[M]=B;let O=_.shadow;if(_.map&&(i.spotLightMap[b]=_.map,b++,O.updateMatrices(_),_.castShadow&&G++),i.spotLightMatrix[M]=O.matrix,_.castShadow){let H=e.get(_);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=L,v++}M++}else if(_.isRectAreaLight){let B=t.get(_);B.color.copy(R).multiplyScalar(I),B.halfWidth.set(_.width*.5,0,0),B.halfHeight.set(0,_.height*.5,0),i.rectArea[C]=B,C++}else if(_.isPointLight){let B=t.get(_);if(B.color.copy(_.color).multiplyScalar(_.intensity),B.distance=_.distance,B.decay=_.decay,_.castShadow){let O=_.shadow,H=e.get(_);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=_.shadow.matrix,E++}i.point[g]=B,g++}else if(_.isHemisphereLight){let B=t.get(_);B.skyColor.copy(_.color).multiplyScalar(I),B.groundColor.copy(_.groundColor).multiplyScalar(I),i.hemi[w]=B,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let D=i.hash;(D.sunLength!==h||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==C||D.hemiLength!==w||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==b)&&(i.sun.length=h,i.directional.length=p,i.spot.length=M,i.rectArea.length=C,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-G,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=G,D.sunLength=h,D.directionalLength=p,D.pointLength=g,D.spotLength=M,D.rectAreaLength=C,D.hemiLength=w,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=b,i.version=b_++)}function l(c,u){let f=0,d=0,h=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let w=c[M];if(w.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(w.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(g),h++}else if(w.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function td(n){let t=new T_(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new td(n),t.set(s,[o])):r>=a.length?(o=new td(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`,C_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],P_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ed=new le,Aa=new W,Th=new W;function I_(n,t,e){let i=new As,s=new pt,r=new pt,a=new ge,o=new zo,l=new ko,c={},u=e.maxTextureSize,f={[Si]:Cn,[Cn]:Si,[Nn]:Nn},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:E_,fragmentShader:R_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new vn;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(E,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Yu&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let G=n.getRenderTarget(),D=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Ps),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let _=g!==this.type;_&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=E.length;R<I;R++){let N=E[R],L=N.shadow;if(L===void 0){Yt("WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let B=L.getFrameExtents();s.multiply(B),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,L.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=O,L.map===null||_===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===pr){if(N.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new un(s.x,s.y,{format:os,type:Hn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),L.map.texture.name=N.name+".shadowMap",L.map.depthTexture=new $n(s.x,s.y,Pn),L.map.depthTexture.name=N.name+".shadowMapDepth",L.map.depthTexture.format=xi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ue,L.map.depthTexture.magFilter=Ue}else N.isPointLight?(L.map=new Ra(s.x),L.map.depthTexture=new Qr(s.x,Vn)):(L.map=new un(s.x,s.y),L.map.depthTexture=new $n(s.x,s.y,Vn)),L.map.depthTexture.name=N.name+".shadowMap",L.map.depthTexture.format=xi,this.type===fa?(L.map.depthTexture.compareFunction=O?uh:ba,L.map.depthTexture.minFilter=Qe,L.map.depthTexture.magFilter=Qe):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ue,L.map.depthTexture.magFilter=Ue);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let H=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();N.isPointLight!==!0&&L.updateMatrices(N,b);let j=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:b.layers;for(let rt=0;rt<H;rt++){let xt=L.getCamera(rt);if(N.isPointLight){let q=L.camera,at=L.matrix,ft=N.distance||q.far;ft!==q.far&&(q.far=ft,q.updateProjectionMatrix()),Aa.setFromMatrixPosition(N.matrixWorld),q.position.copy(Aa),Th.copy(q.position),Th.add(C_[rt]),q.up.copy(P_[rt]),q.lookAt(Th),q.updateMatrixWorld(),at.makeTranslation(-Aa.x,-Aa.y,-Aa.z),ed.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(ed,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,rt),n.clear();else{rt===0&&(n.setRenderTarget(L.map),n.clear());let q=L.getViewport(rt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),X.viewport(a)}i=L.getFrustum(rt),w(v,b,xt,N,j,this.type)}L.isPointLightShadow!==!0&&this.type===pr&&M(L,b),L.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(G,D,F)};function M(E,v){let b=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new un(s.x,s.y,{format:os,type:Hn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,b,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,b,h,x,null)}function C(E,v,b,G){let D=null,F=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)D=F;else if(D=b.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let X=D.uuid,_=v.uuid,R=c[X];R===void 0&&(R={},c[X]=R);let I=R[_];I===void 0&&(I=D.clone(),R[_]=I,v.addEventListener("dispose",T)),D=I}if(D.visible=v.visible,D.wireframe=v.wireframe,G===pr?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:f[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,b.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=n.properties.get(D);X.light=b}return D}function w(E,v,b,G,D,F){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===pr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let R=t.update(E),I=E.material;if(Array.isArray(I)){let N=R.groups;for(let L=0,B=N.length;L<B;L++){let O=N[L],H=I[O.materialIndex];if(H&&H.visible){let j=C(E,H,G,F);E.onBeforeShadow(n,E,v,b,R,j,O),n.renderBufferDirect(b,null,R,j,E,O),E.onAfterShadow(n,E,v,b,R,j,O)}}}else if(I.visible){let N=C(E,I,G,F);E.onBeforeShadow(n,E,v,b,R,N,null),n.renderBufferDirect(b,null,R,N,E,null),E.onAfterShadow(n,E,v,b,R,N,null)}}let _=E.children;for(let R=0,I=_.length;R<I;R++)w(_[R],v,b,G,D,F)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let G=c[b],D=E.target.uuid;D in G&&(G[D].dispose(),delete G[D])}}}function L_(n,t){function e(){let A=!1,V=new ge,K=null,nt=new ge(0,0,0,0);return{setMask:function(lt){K!==lt&&!A&&(n.colorMask(lt,lt,lt,lt),K=lt)},setLocked:function(lt){A=lt},setClear:function(lt,ct,ht,tt,Gt){Gt===!0&&(lt*=tt,ct*=tt,ht*=tt),V.set(lt,ct,ht,tt),nt.equals(V)===!1&&(n.clearColor(lt,ct,ht,tt),nt.copy(V))},reset:function(){A=!1,K=null,nt.set(-1,0,0,0)}}}function i(){let A=!1,V=!1,K=null,nt=null,lt=null;return{setReversed:function(ct){if(V!==ct){let ht=t.get("EXT_clip_control");ct?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),V=ct;let tt=lt;lt=null,this.setClear(tt)}},getReversed:function(){return V},setTest:function(ct){ct?ut(n.DEPTH_TEST):Pt(n.DEPTH_TEST)},setMask:function(ct){K!==ct&&!A&&(n.depthMask(ct),K=ct)},setFunc:function(ct){if(V&&(ct=wf[ct]),nt!==ct){switch(ct){case go:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case ji:n.depthFunc(n.LEQUAL);break;case _o:n.depthFunc(n.EQUAL);break;case yo:n.depthFunc(n.GEQUAL);break;case Mo:n.depthFunc(n.GREATER);break;case So:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=ct}},setLocked:function(ct){A=ct},setClear:function(ct){lt!==ct&&(lt=ct,V&&(ct=1-ct),n.clearDepth(ct))},reset:function(){A=!1,K=null,nt=null,lt=null,V=!1}}}function s(){let A=!1,V=null,K=null,nt=null,lt=null,ct=null,ht=null,tt=null,Gt=null;return{setTest:function(wt){A||(wt?ut(n.STENCIL_TEST):Pt(n.STENCIL_TEST))},setMask:function(wt){V!==wt&&!A&&(n.stencilMask(wt),V=wt)},setFunc:function(wt,bt,kt){(K!==wt||nt!==bt||lt!==kt)&&(n.stencilFunc(wt,bt,kt),K=wt,nt=bt,lt=kt)},setOp:function(wt,bt,kt){(ct!==wt||ht!==bt||tt!==kt)&&(n.stencilOp(wt,bt,kt),ct=wt,ht=bt,tt=kt)},setLocked:function(wt){A=wt},setClear:function(wt){Gt!==wt&&(n.clearStencil(wt),Gt=wt)},reset:function(){A=!1,V=null,K=null,nt=null,lt=null,ct=null,ht=null,tt=null,Gt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,m=[],x=null,p=!1,g=null,M=null,C=null,w=null,T=null,E=null,v=null,b=new he(0,0,0),G=0,D=!1,F=null,X=null,_=null,R=null,I=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,B=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=B>=2);let H=null,j={},rt=n.getParameter(n.SCISSOR_BOX),xt=n.getParameter(n.VIEWPORT),q=new ge().fromArray(rt),at=new ge().fromArray(xt);function ft(A,V,K,nt){let lt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(A,ct),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<K;ht++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(V+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ct}let mt={};mt[n.TEXTURE_2D]=ft(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(ji),dt(!1),Wt(Hc),ut(n.CULL_FACE),gt(Ps);function ut(A){u[A]!==!0&&(n.enable(A),u[A]=!0)}function Pt(A){u[A]!==!1&&(n.disable(A),u[A]=!1)}function we(A,V){return A===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===V&&d[n.READ_FRAMEBUFFER]===V?!1:(n.bindFramebuffer(n.FRAMEBUFFER,V),d[n.DRAW_FRAMEBUFFER]=V,d[n.READ_FRAMEBUFFER]=V,!0):d[A]===V?!1:(n.bindFramebuffer(A,V),d[A]=V,!0)}function Ft(A){return A===n.FRAMEBUFFER&&(A=n.DRAW_FRAMEBUFFER),d[A]||null}function Kt(A,V){let K=m,nt=!1;if(A){K=h.get(V),K===void 0&&(K=[],h.set(V,K));let lt=A.textures;if(K.length!==lt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,ht=lt.length;ct<ht;ct++)K[ct]=n.COLOR_ATTACHMENT0+ct;K.length=lt.length,nt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,nt=!0);nt&&n.drawBuffers(K)}function ae(A){return x!==A?(n.useProgram(A),x=A,!0):!1}let st={[Is]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};st[Ku]=n.MIN,st[$u]=n.MAX;let vt={[tl]:n.ZERO,[da]:n.ONE,[Qu]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[nf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ju]:n.ONE_MINUS_SRC_COLOR,[pa]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[ef]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[cf]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(A,V,K,nt,lt,ct,ht,tt,Gt,wt){if(A===Ps){p===!0&&(Pt(n.BLEND),p=!1);return}if(p===!1&&(ut(n.BLEND),p=!0),A!==jo){if(A!==g||wt!==D){if((M!==Is||T!==Is)&&(n.blendEquation(n.FUNC_ADD),M=Is,T=Is),wt)switch(A){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",A);break}else switch(A){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",A);break}C=null,w=null,E=null,v=null,b.set(0,0,0),G=0,g=A,D=wt}return}lt=lt||V,ct=ct||K,ht=ht||nt,(V!==M||lt!==T)&&(n.blendEquationSeparate(st[V],st[lt]),M=V,T=lt),(K!==C||nt!==w||ct!==E||ht!==v)&&(n.blendFuncSeparate(vt[K],vt[nt],vt[ct],vt[ht]),C=K,w=nt,E=ct,v=ht),(tt.equals(b)===!1||Gt!==G)&&(n.blendColor(tt.r,tt.g,tt.b,Gt),b.copy(tt),G=Gt),g=A,D=!1}function Lt(A,V){A.side===Nn?Pt(n.CULL_FACE):ut(n.CULL_FACE);let K=A.side===Cn;V&&(K=!K),dt(K),A.blending===mr&&A.transparent===!1?gt(Ps):gt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let nt=A.stencilWrite;o.setTest(nt),nt&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ne(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(A){F!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),F=A)}function Wt(A){A!==Xu?(ut(n.CULL_FACE),A!==X&&(A===Hc?n.cullFace(n.BACK):A===qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pt(n.CULL_FACE),X=A}function Nt(A){A!==_&&(L&&n.lineWidth(A),_=A)}function ne(A,V,K){A?(ut(n.POLYGON_OFFSET_FILL),(R!==V||I!==K)&&(R=V,I=K,a.getReversed()&&(V=-V,K=-K),n.polygonOffset(V,K))):Pt(n.POLYGON_OFFSET_FILL)}function jt(A){A?ut(n.SCISSOR_TEST):Pt(n.SCISSOR_TEST)}function Qt(A){A===void 0&&(A=n.TEXTURE0+N-1),H!==A&&(n.activeTexture(A),H=A)}function z(A,V,K){K===void 0&&(H===null?K=n.TEXTURE0+N-1:K=H);let nt=j[K];nt===void 0&&(nt={type:void 0,texture:void 0},j[K]=nt),(nt.type!==A||nt.texture!==V)&&(H!==K&&(n.activeTexture(K),H=K),n.bindTexture(A,V||mt[A]),nt.type=A,nt.texture=V)}function qe(){let A=j[H];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(A){Xt("WebGLState:",A)}}function Pe(){try{n.compressedTexImage3D(...arguments)}catch(A){Xt("WebGLState:",A)}}function yt(){try{n.texSubImage2D(...arguments)}catch(A){Xt("WebGLState:",A)}}function Ie(){try{n.texSubImage3D(...arguments)}catch(A){Xt("WebGLState:",A)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(A){Xt("WebGLState:",A)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(A){Xt("WebGLState:",A)}}function P(){try{n.texStorage2D(...arguments)}catch(A){Xt("WebGLState:",A)}}function y(){try{n.texStorage3D(...arguments)}catch(A){Xt("WebGLState:",A)}}function Y(){try{n.texImage2D(...arguments)}catch(A){Xt("WebGLState:",A)}}function ot(){try{n.texImage3D(...arguments)}catch(A){Xt("WebGLState:",A)}}function it(A){return f[A]!==void 0?f[A]:n.getParameter(A)}function _t(A,V){f[A]!==V&&(n.pixelStorei(A,V),f[A]=V)}function Mt(A){q.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),q.copy(A))}function et(A){at.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),at.copy(A))}function Q(A,V){let K=c.get(V);K===void 0&&(K=new WeakMap,c.set(V,K));let nt=K.get(A);nt===void 0&&(nt=n.getUniformBlockIndex(V,A.name),n.uniformBlockBinding(V,nt,nt),K.set(A,nt))}function St(A,V,K){let lt=c.get(V).get(A);l[lt]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,K),l[lt]=K)}function U(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},H=null,j={},d={},l={},h=new WeakMap,m=[],x=null,p=!1,g=null,M=null,C=null,w=null,T=null,E=null,v=null,b=new he(0,0,0),G=0,D=!1,F=null,X=null,_=null,R=null,I=null,q.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Pt,bindFramebuffer:we,getBoundFramebuffer:Ft,drawBuffers:Kt,useProgram:ae,setBlending:gt,setMaterial:Lt,setFlipSided:dt,setCullFace:Wt,setLineWidth:Nt,setPolygonOffset:ne,setScissorTest:jt,activeTexture:Qt,bindTexture:z,unbindTexture:qe,compressedTexImage2D:oe,compressedTexImage3D:Pe,texImage2D:Y,texImage3D:ot,pixelStorei:_t,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:St,texStorage2D:P,texStorage3D:y,texSubImage2D:yt,texSubImage3D:Ie,compressedTexSubImage2D:zt,compressedTexSubImage3D:Et,scissor:Mt,viewport:et,reset:U}}function N_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,f=new Set,d,h=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return p?new OffscreenCanvas(P,y):ir("canvas")}function M(P,y,Y){let ot=1,it=Et(P);if((it.width>Y||it.height>Y)&&(ot=Y/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _t=Math.floor(ot*it.width),Mt=Math.floor(ot*it.height);d===void 0&&(d=g(_t,Mt));let et=y?g(_t,Mt):d;return et.width=_t,et.height=Mt,et.getContext("2d").drawImage(P,0,0,_t,Mt),Yt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+Mt+")."),et}else return"data"in P&&Yt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function C(P){return P.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(P,y,Y,ot,it,_t=!1){if(P!==null){if(n[P]!==void 0)return n[P];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=y;if(y===n.RED&&(Y===n.FLOAT&&(et=n.R32F),Y===n.HALF_FLOAT&&(et=n.R16F),Y===n.UNSIGNED_BYTE&&(et=n.R8),Y===n.UNSIGNED_SHORT&&Mt&&(et=Mt.R16_EXT),Y===n.SHORT&&Mt&&(et=Mt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.R8UI),Y===n.UNSIGNED_SHORT&&(et=n.R16UI),Y===n.UNSIGNED_INT&&(et=n.R32UI),Y===n.BYTE&&(et=n.R8I),Y===n.SHORT&&(et=n.R16I),Y===n.INT&&(et=n.R32I)),y===n.RG&&(Y===n.FLOAT&&(et=n.RG32F),Y===n.HALF_FLOAT&&(et=n.RG16F),Y===n.UNSIGNED_BYTE&&(et=n.RG8),Y===n.UNSIGNED_SHORT&&Mt&&(et=Mt.RG16_EXT),Y===n.SHORT&&Mt&&(et=Mt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RG8UI),Y===n.UNSIGNED_SHORT&&(et=n.RG16UI),Y===n.UNSIGNED_INT&&(et=n.RG32UI),Y===n.BYTE&&(et=n.RG8I),Y===n.SHORT&&(et=n.RG16I),Y===n.INT&&(et=n.RG32I)),y===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(et=n.RGB16UI),Y===n.UNSIGNED_INT&&(et=n.RGB32UI),Y===n.BYTE&&(et=n.RGB8I),Y===n.SHORT&&(et=n.RGB16I),Y===n.INT&&(et=n.RGB32I)),y===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),Y===n.UNSIGNED_INT&&(et=n.RGBA32UI),Y===n.BYTE&&(et=n.RGBA8I),Y===n.SHORT&&(et=n.RGBA16I),Y===n.INT&&(et=n.RGBA32I)),y===n.RGB&&(Y===n.UNSIGNED_SHORT&&Mt&&(et=Mt.RGB16_EXT),Y===n.SHORT&&Mt&&(et=Mt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),y===n.RGBA){let Q=_t?Gr:me.getTransfer(it);Y===n.FLOAT&&(et=n.RGBA32F),Y===n.HALF_FLOAT&&(et=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(et=Q===Ce?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Mt&&(et=Mt.RGBA16_EXT),Y===n.SHORT&&Mt&&(et=Mt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(P,y){let Y;return P?y===null||y===Vn||y===Ls?Y=n.DEPTH24_STENCIL8:y===Pn?Y=n.DEPTH32F_STENCIL8:y===gr&&(Y=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Vn||y===Ls?Y=n.DEPTH_COMPONENT24:y===Pn?Y=n.DEPTH_COMPONENT32F:y===gr&&(Y=n.DEPTH_COMPONENT16),Y}function b(P,y){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ue&&P.minFilter!==Qe?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function G(P){let y=new WeakRef(P);i.get(P).__ref=y,m.add(y),x.register(P,y,y)}function D(P){let y=i.get(P).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function F(P){_(P.target)}function X(P){R(P.target)}function _(P){P.removeEventListener("dispose",F),D(P),N(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function R(P){P.removeEventListener("dispose",X),D(P),B(P)}function I(){for(let P of m){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):_(y))}m.clear(),f.clear()}function N(P){let y=i.get(P);if(y.__webglInit===void 0)return;let Y=P.source,ot=h.get(Y);if(ot){let it=ot[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&L(P),Object.keys(ot).length===0&&h.delete(Y)}i.remove(P)}function L(P){let y=i.get(P);n.deleteTexture(y.__webglTexture);let Y=P.source,ot=h.get(Y);delete ot[y.__cacheKey],a.memory.textures--}function B(P){let y=i.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&_(Y),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let _t=0;_t<y.__webglFramebuffer[it].length;_t++)n.deleteFramebuffer(y.__webglFramebuffer[it][_t]);else n.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)n.deleteFramebuffer(y.__webglFramebuffer[it]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ot=P.textures;for(let it=0,_t=ot.length;it<_t;it++){let Mt=i.get(ot[it]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(ot[it])}i.remove(P)}let O=0;function H(){O=0}function j(){return O}function rt(P){O=P}function xt(){let P=O;return P>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function q(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function at(P,y){let Y=i.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ot=P.image;if(ot===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Y,P,y);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+y)}function ft(P,y){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){gt(Y,P,y);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+y)}function mt(P,y){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){gt(Y,P,y);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+y)}function ut(P,y){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Lt(Y,P,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+y)}let Pt={[ts]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[bo]:n.MIRRORED_REPEAT},we={[Ue]:n.NEAREST,[el]:n.NEAREST_MIPMAP_NEAREST,[ih]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[ff]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},Ft={[gf]:n.NEVER,[fh]:n.ALWAYS,[xf]:n.LESS,[ba]:n.LEQUAL,[vf]:n.EQUAL,[uh]:n.GEQUAL,[_f]:n.GREATER,[yf]:n.NOTEQUAL};function Kt(P,y){let Y=y.magFilter,ot=y.minFilter;if(y.type===Pn&&y.format!==xi&&y.format!==wi&&t.has("OES_texture_float_linear")===!1&&((Y!==Ue||ot!==Ue&&ot!==el)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ue,ot=ot!==Ue&&ot!==Qe&&y.mipmaps.length>0?el:Ue),n.texParameteri(P,n.TEXTURE_WRAP_S,Pt[y.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Pt[y.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Pt[y.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,we[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,we[ot]),y.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ue||y.minFilter!==ih&&y.minFilter!==bi||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ae(P,y){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",F),G(y));let ot=y.source,it=h.get(ot);it===void 0&&(it={},h.set(ot,it));let _t=q(y);if(_t!==P.__cacheKey){it[_t]===void 0&&(it[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),it[_t].usedTimes++;let Mt=it[P.__cacheKey];Mt!==void 0&&(it[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&L(y)),P.__cacheKey=_t,P.__webglTexture=it[_t].texture}return Y}function st(P,y,Y){return Math.floor(Math.floor(P/Y)/y)}function vt(P,y,Y,ot){let _t=P.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,Y,ot,y.data);else{_t.sort((U,A)=>U.start-A.start);let Mt=0;for(let U=1;U<_t.length;U++){let A=_t[Mt],V=_t[U],K=A.start+A.count,nt=st(V.start,y.width,4),lt=st(A.start,y.width,4);V.start<=K+1&&nt===lt&&st(V.start+V.count-1,y.width,4)===nt?A.count=Math.max(A.count,V.start+V.count-A.start):(++Mt,_t[Mt]=V)}_t.length=Mt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),St=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let U=0,A=_t.length;U<A;U++){let V=_t[U],K=Math.floor(V.start/4),nt=Math.ceil(V.count/4),lt=K%y.width,ct=Math.floor(K/y.width),ht=nt,tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(n.TEXTURE_2D,0,lt,ct,ht,tt,Y,ot,y.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function gt(P,y,Y){let ot=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=n.TEXTURE_3D);let it=ae(P,y),_t=y.source;e.bindTexture(ot,P.__webglTexture,n.TEXTURE0+Y);let Mt=i.get(_t);if(_t.version!==Mt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let tt=me.getPrimaries(me.workingColorSpace),Gt=y.colorSpace===Wn?null:me.getPrimaries(y.colorSpace),wt=y.colorSpace===Wn||tt===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=M(y.image,!1,s.maxTextureSize);Q=zt(y,Q);let St=r.convert(y.format,y.colorSpace),U=r.convert(y.type),A=E(y.internalFormat,St,U,y.normalized,y.colorSpace,y.isVideoTexture);Kt(ot,y);let V,K=y.mipmaps,nt=y.isVideoTexture!==!0,lt=Mt.__version===void 0||it===!0,ct=_t.dataReady,ht=b(y,Q);if(y.isDepthTexture)A=v(y.format===wi,y.type),lt&&(nt?e.texStorage2D(n.TEXTURE_2D,1,A,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,A,Q.width,Q.height,0,St,U,null));else if(y.isDataTexture)if(K.length>0){nt&&lt&&e.texStorage2D(n.TEXTURE_2D,ht,A,K[0].width,K[0].height);for(let tt=0,Gt=K.length;tt<Gt;tt++)V=K[tt],nt?ct&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,V.width,V.height,St,U,V.data):e.texImage2D(n.TEXTURE_2D,tt,A,V.width,V.height,0,St,U,V.data);y.generateMipmaps=!1}else nt?(lt&&e.texStorage2D(n.TEXTURE_2D,ht,A,Q.width,Q.height),ct&&vt(y,Q,St,U)):e.texImage2D(n.TEXTURE_2D,0,A,Q.width,Q.height,0,St,U,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){nt&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,A,K[0].width,K[0].height,Q.depth);for(let tt=0,Gt=K.length;tt<Gt;tt++)if(V=K[tt],y.format!==Dn)if(St!==null)if(nt){if(ct)if(y.layerUpdates.size>0){let wt=vh(V.width,V.height,y.format,y.type);for(let bt of y.layerUpdates){let kt=V.data.subarray(bt*wt/V.data.BYTES_PER_ELEMENT,(bt+1)*wt/V.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,bt,V.width,V.height,1,St,kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,V.width,V.height,Q.depth,St,V.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,A,V.width,V.height,Q.depth,0,V.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,V.width,V.height,Q.depth,St,U,V.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,A,V.width,V.height,Q.depth,0,St,U,V.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{nt&&lt&&e.texStorage2D(n.TEXTURE_2D,ht,A,K[0].width,K[0].height);for(let tt=0,Gt=K.length;tt<Gt;tt++)V=K[tt],y.format!==Dn?St!==null?nt?ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,V.width,V.height,St,V.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,A,V.width,V.height,0,V.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ct&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,V.width,V.height,St,U,V.data):e.texImage2D(n.TEXTURE_2D,tt,A,V.width,V.height,0,St,U,V.data)}else if(y.isDataArrayTexture)if(nt){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ht,A,Q.width,Q.height,Q.depth),ct)if(y.layerUpdates.size>0){let tt=vh(Q.width,Q.height,y.format,y.type);for(let Gt of y.layerUpdates){let wt=Q.data.subarray(Gt*tt/Q.data.BYTES_PER_ELEMENT,(Gt+1)*tt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,Q.width,Q.height,1,St,U,wt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,St,U,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,A,Q.width,Q.height,Q.depth,0,St,U,Q.data);else if(y.isData3DTexture)nt?(lt&&e.texStorage3D(n.TEXTURE_3D,ht,A,Q.width,Q.height,Q.depth),ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,St,U,Q.data)):e.texImage3D(n.TEXTURE_3D,0,A,Q.width,Q.height,Q.depth,0,St,U,Q.data);else if(y.isFramebufferTexture){if(lt)if(nt)e.texStorage2D(n.TEXTURE_2D,ht,A,Q.width,Q.height);else{let tt=Q.width,Gt=Q.height;for(let wt=0;wt<ht;wt++)e.texImage2D(n.TEXTURE_2D,wt,A,tt,Gt,0,St,U,null),tt>>=1,Gt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let tt=n.canvas;if(tt.getAttribute("content")!=="drawable"&&tt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==tt){tt.appendChild(Q),f.add(y),tt.onpaint=kt=>{let te=kt.changedElements;for(let Te of f)te.includes(Te.image)&&(Te.needsUpdate=!0)},tt.requestPaint();return}let Gt;try{Gt=tt.getElementImageDefaultSize(Q)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;tt.requestPaint();return}let wt=Math.ceil(Gt.width),bt=Math.ceil(Gt.height);if(wt===0||bt===0)return;(lt||P.__width!==wt||P.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,wt,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=wt,P.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:wt,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(K.length>0){if(nt&&lt){let tt=Et(K[0]);e.texStorage2D(n.TEXTURE_2D,ht,A,tt.width,tt.height)}for(let tt=0,Gt=K.length;tt<Gt;tt++)V=K[tt],nt?ct&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,St,U,V):e.texImage2D(n.TEXTURE_2D,tt,A,St,U,V);y.generateMipmaps=!1}else if(nt){if(lt){let tt=Et(Q);e.texStorage2D(n.TEXTURE_2D,ht,A,tt.width,tt.height)}ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,U,Q)}else e.texImage2D(n.TEXTURE_2D,0,A,St,U,Q);C(y)&&y.mipmapsAutoUpdate===!0&&w(ot),Mt.__version=_t.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Lt(P,y,Y){if(y.image.length!==6)return;let ot=ae(P,y),it=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let _t=i.get(it);if(it.version!==_t.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);let Mt=me.getPrimaries(me.workingColorSpace),et=y.colorSpace===Wn?null:me.getPrimaries(y.colorSpace),Q=y.colorSpace===Wn||Mt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let St=y.isCompressedTexture||y.image[0].isCompressedTexture,U=y.image[0]&&y.image[0].isDataTexture,A=[];for(let bt=0;bt<6;bt++)!St&&!U?A[bt]=M(y.image[bt],!0,s.maxCubemapSize):A[bt]=U?y.image[bt].image:y.image[bt],A[bt]=zt(y,A[bt]);let V=A[0],K=r.convert(y.format,y.colorSpace),nt=r.convert(y.type),lt=E(y.internalFormat,K,nt,y.normalized,y.colorSpace),ct=y.isVideoTexture!==!0,ht=_t.__version===void 0||ot===!0,tt=it.dataReady,Gt=b(y,V);Kt(n.TEXTURE_CUBE_MAP,y);let wt;if(y.isDepthTexture){if(lt=v(y.format===wi,y.type),ht)if(ct)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,V.width,V.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,lt,V.width,V.height,0,K,nt,null)}else if(St){ct&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,lt,V.width,V.height);for(let bt=0;bt<6;bt++){wt=A[bt].mipmaps;for(let kt=0;kt<wt.length;kt++){let te=wt[kt];y.format!==Dn?K!==null?ct?tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,0,0,te.width,te.height,K,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,lt,te.width,te.height,0,te.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,0,0,te.width,te.height,K,nt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt,lt,te.width,te.height,0,K,nt,te.data)}}}else{if(wt=y.mipmaps,ct&&ht){wt.length>0&&Gt++;let bt=Et(A[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,lt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(U){ct?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,A[bt].width,A[bt].height,K,nt,A[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,lt,A[bt].width,A[bt].height,0,K,nt,A[bt].data);for(let kt=0;kt<wt.length;kt++){let Te=wt[kt].image[bt].image;ct?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,0,0,Te.width,Te.height,K,nt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,lt,Te.width,Te.height,0,K,nt,Te.data)}}else{ct?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,K,nt,A[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,lt,K,nt,A[bt]);for(let kt=0;kt<wt.length;kt++){let te=wt[kt];ct?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,0,0,K,nt,te.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt+1,lt,K,nt,te.image[bt])}}}C(y)&&y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),_t.__version=it.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function dt(P,y,Y,ot,it,_t){let Mt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),Q=E(Y.internalFormat,Mt,et,Y.normalized,Y.colorSpace),St=i.get(y),U=i.get(Y);if(U.__renderTarget=y,!St.__hasExternalTextures){let A=Math.max(1,y.width>>_t),V=Math.max(1,y.height>>_t);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,Q,A,V,y.depth,0,Mt,et,null):e.texImage2D(it,_t,Q,A,V,0,Mt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),yt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,it,U.__webglTexture,0,Pe(y)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,it,U.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(P,y,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),y.depthBuffer){let ot=y.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,_t=v(y.stencilBuffer,it),Mt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(y),_t,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(y),_t,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,_t,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,P)}else{let ot=y.textures;for(let it=0;it<ot.length;it++){let _t=ot[it],Mt=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),Q=E(_t.internalFormat,Mt,et,_t.normalized,_t.colorSpace);yt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(y),Q,y.width,y.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(P,y,Y){let ot=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(y.depthTexture);it.__renderTarget=y;let _t=ot?y.depthTexture.image[0]:y.depthTexture.image;(!it.__webglTexture||_t.width!==y.width||_t.height!==y.height)&&(_t.width=y.width,_t.height=y.height,y.depthTexture.needsUpdate=!0),ot?ut(y.depthTexture,0):at(y.depthTexture,0);let Mt=it.__webglTexture,et=Pe(y),Q=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,St=y.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===xi)yt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,Q,Mt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,St,Q,Mt,0);else if(y.depthTexture.format===wi)yt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,St,Q,Mt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,St,Q,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(P){let y=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ot){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=ot}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let ot=0;ot<6;ot++)Nt(y.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],P,0):Nt(y.__webglFramebuffer,P,0);else if(Y){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=n.createRenderbuffer(),Wt(y.__webglDepthbuffer[ot],P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,_t)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Wt(y.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(P,y,Y){let ot=i.get(P);y!==void 0&&dt(ot.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ne(P)}function Qt(P){let y=P.texture,Y=i.get(P),ot=i.get(y);P.addEventListener("dispose",X),G(P);let it=P.textures,_t=P.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=y.version,a.memory.textures++),_t){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(y.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let Q=0;Q<y.mipmaps.length;Q++)Y.__webglFramebuffer[et][Q]=n.createFramebuffer()}else Y.__webglFramebuffer[et]=n.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<y.mipmaps.length;et++)Y.__webglFramebuffer[et]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let et=0,Q=it.length;et<Q;et++){let St=i.get(it[et]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&yt(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let Q=it[et];Y.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let St=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),A=E(Q.internalFormat,St,U,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),V=Pe(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,A,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,y);for(let et=0;et<6;et++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)dt(Y.__webglFramebuffer[et][Q],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Q);else dt(Y.__webglFramebuffer[et],P,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);C(y)?w(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let et=0,Q=it.length;et<Q;et++){let St=it[et],U=i.get(St),A=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(A=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(A,U.__webglTexture),Kt(A,St),dt(Y.__webglFramebuffer,P,St,n.COLOR_ATTACHMENT0+et,A,0),C(St)&&w(A)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),Kt(et,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)dt(Y.__webglFramebuffer[Q],P,y,n.COLOR_ATTACHMENT0,et,Q);else dt(Y.__webglFramebuffer,P,y,n.COLOR_ATTACHMENT0,et,0);C(y)?w(et):y.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ne(P)}function z(P){let y=P.textures;for(let Y=0,ot=y.length;Y<ot;Y++){let it=y[Y];if(C(it)&&it.mipmapsAutoUpdate===!0){let _t=T(P),Mt=i.get(it).__webglTexture;e.bindTexture(_t,Mt),w(_t),e.unbindTexture()}}}let qe=[];function oe(P){if(P.samples>0){if(yt(P)===!1){let y=P.textures,Y=P.width,ot=P.height,it=n.COLOR_BUFFER_BIT,_t=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(P),et=y.length>1;if(et)for(let St=0;St<y.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let St=0;St<y.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[St]);let U=i.get(y[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,Y,ot,0,0,Y,ot,it,n.NEAREST),l===!0&&(qe.length=0,qe.push(n.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&qe.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let St=0;St<y.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[St]);let U=i.get(y[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Pe(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let y=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ie(P){let y=a.render.frame;u.get(P)!==y&&(u.set(P,y),P.update())}function zt(P,y){let Y=P.colorSpace,ot=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Ss&&Y!==Wn&&(me.getTransfer(Y)===Ce?(ot!==Dn||it!==fn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",Y)),y}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=rt,this.setTexture2D=at,this.setTexture2DArray=ft,this.setTexture3D=mt,this.setTextureCube=ut,this.rebindTextures=jt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=yt,this.dispose=I}function D_(n,t){function e(i,s=Wn){let r,a=me.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===nl)return n.INT;if(i===Vn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===Dn)return n.RGBA;if(i===xi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===xr)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===os)return n.RG;if(i===al)return n.RG_INTEGER;if(i===ol)return n.RGBA_INTEGER;if(i===xa||i===va||i===_a||i===ya)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===dl||i===pl||i===ml||i===gl||i===Ma||i===xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fl||i===dl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return r.COMPRESSED_R11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vl||i===_l||i===yl||i===Ml||i===Sl||i===bl||i===wl||i===Tl||i===Al||i===El||i===Rl||i===Cl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Nl||i===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Fl||i===Sa||i===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends vi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null,x=typeof XRWebGLBinding<"u",p=new Nh,g={},M=e.getContextAttributes(),C=null,w=null,T=[],E=[],v=new pt,b=null,G=null,D=new En;D.viewport=new ge;let F=new En;F.viewport=new ge;let X=[D,F],_=new $o,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=T[q];return at===void 0&&(at=new ar,T[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=T[q];return at===void 0&&(at=new ar,T[q]=at),at.getGripSpace()},this.getHand=function(q){let at=T[q];return at===void 0&&(at=new ar,T[q]=at),at.getHandSpace()};function N(q){let at=E.indexOf(q.inputSource);if(at===-1)return;let ft=T[at];ft!==void 0&&(ft.update(q.inputSource,q.frame,c||a),ft.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",B);for(let q=0;q<T.length;q++){let at=E[q];at!==null&&(E[q]=null,T[q].disconnect(at))}R=null,I=null,p.reset();for(let q in g)delete g[q];if(t.setRenderTarget(C),h=null,d=null,f=null,s=null,w=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),G!==null){let q=G.camera;q.fov=G.fov,q.zoom=G.zoom,q.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",L),s.addEventListener("inputsourceschange",B),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,mt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?wi:xi,mt=M.stencil?Ls:Vn);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new un(d.textureWidth,d.textureHeight,{format:Dn,type:fn,depthTexture:new $n(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new un(h.framebufferWidth,h.framebufferHeight,{format:Dn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(q){for(let at=0;at<q.removed.length;at++){let ft=q.removed[at],mt=E.indexOf(ft);mt>=0&&(E[mt]=null,T[mt].disconnect(ft))}for(let at=0;at<q.added.length;at++){let ft=q.added[at],mt=E.indexOf(ft);if(mt===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=E.length){E.push(ft),mt=Pt;break}else if(E[Pt]===null){E[Pt]=ft,mt=Pt;break}if(mt===-1)break}let ut=T[mt];ut&&ut.connect(ft)}}function O(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,ft=q.far;p.texture!==null&&(p.depthNear>0&&(at=p.depthNear),p.depthFar>0&&(ft=p.depthFar)),_.near=F.near=D.near=at,_.far=F.far=D.far=ft,(R!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,I=_.far),_.layers.mask=q.layers.mask|6,D.layers.mask=_.layers.mask&-5,F.layers.mask=_.layers.mask&-3;let mt=q.parent,ut=_.cameras;O(_,mt);for(let Pt=0;Pt<ut.length;Pt++)O(ut[Pt],mt);_.projectionMatrix.copy(D.projectionMatrix),_.projectionMatrixInverse.copy(D.projectionMatrixInverse),G===null&&q.isPerspectiveCamera&&(G={camera:q,fov:q.fov,zoom:q.zoom}),H(q,_,mt)};function H(q,at,ft){ft===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(ft.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=To*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(_)},this.getCameraTexture=function(q){return g[q]};let j=null;function rt(q,at){if(u=at.getViewerPose(c||a),m=at,u!==null){let ft=u.views;h!==null&&(t.setRenderTargetFramebuffer(w,h.framebuffer),t.setRenderTarget(w));let mt=!1;ft.length!==_.cameras.length&&(_.cameras.length=0,mt=!0);for(let Ft=0;Ft<ft.length;Ft++){let Kt=ft[Ft],ae=null;if(h!==null)ae=h.getViewport(Kt);else{let vt=f.getViewSubImage(d,Kt);ae=vt.viewport,Ft===0&&(t.setRenderTargetTextures(w,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(w))}let st=X[Ft];st===void 0&&(st=new En,st.layers.enable(Ft),st.viewport=new ge,X[Ft]=st),st.matrix.fromArray(Kt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Kt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ae.x,ae.y,ae.width,ae.height),Ft===0&&(_.matrix.copy(st.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),mt===!0&&_.cameras.push(st)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Ft=f.getDepthInformation(ft[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Ft=0;Ft<ft.length;Ft++){let Kt=ft[Ft].camera;if(Kt){let ae=g[Kt];ae||(ae=new jr,g[Kt]=ae);let st=f.getCameraImage(Kt);ae.sourceTexture=st}}}}for(let ft=0;ft<T.length;ft++){let mt=E[ft],ut=T[ft];mt!==null&&ut!==void 0&&ut.update(mt,at,c||a)}j&&j(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}let xt=new nd;xt.setAnimationLoop(rt),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}},O_=new le,fd=new Zt;fd.set(-1,0,0,0,1,0,0,0,1);function B_(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,mh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,C,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&h(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,M,C):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),C=M.envMap,w=M.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,C){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=C*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z_(n,t,e,i){let s={},r={};function a(M,C){let w=C.program;i.uniformBlockBinding(M,w,s[M.id])}function o(M,C){let w=s[M.id];w===void 0&&(m(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",p));let T=C.program;i.updateUBOMapping(M,T);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let C=n.createBuffer(),w=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],w=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,v=w.length;E<v;E++){let b=w[E];if(Array.isArray(b))for(let G=0,D=b.length;G<D;G++)u(b[G],E,G,T);else u(b,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,C,w,T){if(d(M,C,w,T)===!0){let E=M.__offset,v=M.value;if(Array.isArray(v)){let b=0;for(let G=0;G<v.length;G++){let D=v[G],F=x(D,!0);f(D,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function f(M,C,w){typeof M=="number"||typeof M=="boolean"?C[w]=M:M.isMatrix3?(C[w]=M.elements[0],C[w+1]=M.elements[1],C[w+2]=M.elements[2],C[w+3]=0,C[w+4]=M.elements[3],C[w+5]=M.elements[4],C[w+6]=M.elements[5],C[w+7]=0,C[w+8]=M.elements[6],C[w+9]=M.elements[7],C[w+10]=M.elements[8],C[w+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-w),w):M.toArray(C,w)}function d(M,C,w,T){let E=M.value,v=C+"_"+w;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let b=T[v],G=!1;for(let D=0;D<E.length;D++)h(E[D],b,D)===!0&&(G=!0);return G}return h(E,T,v)}function h(M,C,w){if(C[w]===void 0)return typeof M=="number"||typeof M=="boolean"?C[w]=M:ArrayBuffer.isView(M)?C[w]=M.slice():C[w]=M.clone(),!0;{let T=C[w];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return C[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let C=M.uniforms,w=0,T=16;for(let v=0,b=C.length;v<b;v++){let G=Array.isArray(C[v])?C[v]:[C[v]];for(let D=0,F=G.length;D<F;D++){let X=G[D],_=Array.isArray(X.value)?X.value:[X.value],R=Array.isArray(C[v])||Array.isArray(X.value),I=w;for(let L=0,B=_.length;L<B;L++){let O=_[L],H=x(O,R),j=w%T,rt=j%H.boundary,xt=j+rt;w+=rt,xt!==0&&T-xt<H.storage&&(w+=T-xt),L===0&&(I=w),w+=H.storage}let N=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new N((w-I)/Float32Array.BYTES_PER_ELEMENT),X.__offset=I}}let E=w%T;return E>0&&(w+=T-E),M.__size=w,M.__cache={},this}function x(M,C){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(M){let C=M.target;C.removeEventListener("dispose",p),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function G_(){return Ti===null&&(Ti=new Kr(k_,16,16,os,Hn),Ti.name="DFG_LUT",Ti.minFilter=Qe,Ti.magFilter=Qe,Ti.wrapS=Zn,Ti.wrapT=Zn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Xl=class{constructor(t={}){let{canvas:e=Mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=fn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=h,p=new Set([ol,al,rl]),g=new Set([fn,Vn,gr,Ls,il,sl]),M=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,v=[],b=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,X=null,_=null,R=null,I=null;this._outputColorSpace=An;let N=0,L=0,B=null,O=-1,H=null,j=new ge,rt=new ge,xt=null,q=new he(0),at=0,ft=e.width,mt=e.height,ut=1,Pt=null,we=null,Ft=new ge(0,0,ft,mt),Kt=new ge(0,0,ft,mt),ae=!1,st=new As,vt=new Io,gt=!1,Lt=!1,dt=new le,Wt=new W,Nt=new ge,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Qt(){return B===null?ut:1}let z=i;function qe(S,k){return e.getContext(S,k)}let oe,Pe,yt,Ie,zt,Et,P,y,Y,ot,it,_t,Mt,et,Q,St,U,A,V,K,nt,lt,ct;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),z===null){let k="webgl2";if(z=qe(k,S),z===null)throw qe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(S){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Xt("WebGLRenderer: "+S.message),S}function ht(){oe=new Qx(z),oe.init(),nt=new D_(z,oe),Pe=new Gx(z,oe,t,nt),yt=new L_(z,oe),Pe.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),_=z.createFramebuffer(),R=z.createFramebuffer(),I=z.createFramebuffer(),Ie=new ev(z),zt=new v_,Et=new N_(z,oe,yt,zt,Pe,nt,Ie),P=new $x(D),y=new t0(z),lt=new zx(z,y),Y=new jx(z,y,Ie,lt),ot=new iv(z,Y,y,lt,Ie),A=new nv(z,Pe,Et),Q=new Vx(zt),it=new x_(D,P,oe,Pe,lt,Q),_t=new B_(D,zt),Mt=new y_,et=new A_(oe),U=new Bx(D,P,yt,ot,m,l),St=new I_(D,ot,Pe),ct=new z_(z,Ie,Pe,yt),V=new kx(z,oe,Ie),K=new tv(z,oe,Ie),Ie.programs=it.programs,D.capabilities=Pe,D.extensions=oe,D.properties=zt,D.renderLists=Mt,D.shadowMap=St,D.state=yt,D.info=Ie}x!==fn&&(G=new rv(x,e.width,e.height,o,s,r));let tt=new Dh(D,z);this.xr=tt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(S){S===void 0||S===ut||(ut=S,this.setSize(ft,mt,!1))},this.getSize=function(S){return S.set(ft,mt)},this.setSize=function(S,k,$=!0){if(tt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=S,mt=k,e.width=Math.floor(S*ut),e.height=Math.floor(k*ut),$===!0&&(e.style.width=S+"px",e.style.height=k+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(ft*ut,mt*ut).floor()},this.setDrawingBufferSize=function(S,k,$){ft=S,mt=k,ut=$,e.width=Math.floor(S*$),e.height=Math.floor(k*$),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(x===fn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(j)},this.getViewport=function(S){return S.copy(Ft)},this.setViewport=function(S,k,$,Z){S.isVector4?Ft.set(S.x,S.y,S.z,S.w):Ft.set(S,k,$,Z),yt.viewport(j.copy(Ft).multiplyScalar(Qt()).round())},this.getScissor=function(S){return S.copy(Kt)},this.setScissor=function(S,k,$,Z){S.isVector4?Kt.set(S.x,S.y,S.z,S.w):Kt.set(S,k,$,Z),yt.scissor(rt.copy(Kt).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){yt.setScissorTest(ae=S)},this.setOpaqueSort=function(S){Pt=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,$=!0){let Z=0;if(S){let J=!1;if(B!==null){let Tt=B.texture.format;J=p.has(Tt)}if(J){let Tt=B.texture.type,Dt=g.has(Tt),At=U.getClearColor(),It=U.getClearAlpha(),Vt=At.r,Jt=At.g,pe=At.b;Dt?(M[0]=Vt,M[1]=Jt,M[2]=pe,M[3]=It,z.clearBufferuiv(z.COLOR,0,M)):(C[0]=Vt,C[1]=Jt,C[2]=pe,C[3]=It,z.clearBufferiv(z.COLOR,0,C))}else Z|=z.COLOR_BUFFER_BIT}k&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),G!==null&&G.dispose(),U.dispose(),Mt.dispose(),et.dispose(),Et.dispose(),zt.dispose(),P.dispose(),ot.dispose(),Y.dispose(),lt.dispose(),ct.dispose(),it.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",tn),tt.removeEventListener("sessionend",fs),Ln.stop()};function Gt(S){S.preventDefault(),Hr("WebGLRenderer: Context Lost."),F=!0}function wt(){Hr("WebGLRenderer: Context Restored."),F=!1;let S=Ie.autoReset,k=St.enabled,$=St.autoUpdate,Z=St.needsUpdate,J=St.type;ht(),Ie.autoReset=S,St.enabled=k,St.autoUpdate=$,St.needsUpdate=Z,St.type=J}function bt(S){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){let k=S.target;k.removeEventListener("dispose",kt),te(k)}function te(S){Te(S),zt.remove(S)}function Te(S){let k=zt.get(S).programs;k!==void 0&&(k.forEach(function($){it.releaseProgram($)}),(S.isShaderMaterial||S.isNodeMaterial)&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,$,Z,J,Tt){k===null&&(k=ne);let Dt=J.isMesh&&J.matrixWorld.determinantAffine()<0,At=kp(S,k,$,Z,J);yt.setMaterial(Z,Dt);let It=$.index,Vt=1;if(Z.wireframe===!0){if(It=Y.getWireframeAttribute($),It===void 0)return;Vt=2}let Jt=$.drawRange,pe=$.attributes.position,Bt=Jt.start*Vt,fe=(Jt.start+Jt.count)*Vt;Tt!==null&&(Bt=Math.max(Bt,Tt.start*Vt),fe=Math.min(fe,(Tt.start+Tt.count)*Vt)),It!==null?(Bt=Math.max(Bt,0),fe=Math.min(fe,It.count)):pe!=null&&(Bt=Math.max(Bt,0),fe=Math.min(fe,pe.count));let Ye=fe-Bt;if(Ye<0||Ye===1/0)return;lt.setup(J,Z,At,$,It);let Be,De=V;if(It!==null&&(Be=y.get(It),De=K,De.setIndex(Be)),J.isMesh)Z.wireframe===!0?(yt.setLineWidth(Z.wireframeLinewidth*Qt()),De.setMode(z.LINES)):De.setMode(z.TRIANGLES);else if(J.isLine){let dn=Z.linewidth;dn===void 0&&(dn=1),yt.setLineWidth(dn*Qt()),J.isLineSegments?De.setMode(z.LINES):J.isLineLoop?De.setMode(z.LINE_LOOP):De.setMode(z.LINE_STRIP)}else J.isPoints?De.setMode(z.POINTS):J.isSprite&&De.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))De.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let dn=J._multiDrawStarts,Ut=J._multiDrawCounts,wn=J._multiDrawCount,Ee=It?y.get(It).bytesPerElement:1,ps=zt.get(Z).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)ps.setValue(z,"_gl_DrawID",pn),De.render(dn[pn]/Ee,Ut[pn])}else if(J.isInstancedMesh)De.renderInstances(Bt,Ye,J.count);else if($.isInstancedBufferGeometry){let dn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,dn);De.renderInstances(Bt,Ye,Ut)}else De.render(Bt,Ye)};function se(S,k,$,Z){X!==null&&S.isNodeMaterial&&X.setObject(Z,S),gt===!0&&Q.setState(S,$,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=Cn,S.needsUpdate=!0,Pr(S,k,Z),S.side=Si,S.needsUpdate=!0,Pr(S,k,Z),S.side=Nn):Pr(S,k,Z)}this.compile=function(S,k,$=null){$===null&&($=S),X!==null&&X.renderStart(S,k,$),E=et.get($),E.init(k),b.push(E),$.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),S!==$&&S.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Lt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,Lt),gt===!0&&Q.setGlobalState(this.clippingPlanes,k),X!==null&&St.render(E.state.shadowsArray,$,k);let Z=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){let At=Tt[Dt];se(At,$,k,J),Z.add(At)}else se(Tt,$,k,J),Z.add(Tt)}),E=b.pop(),X!==null&&X.renderEnd(),Z},this.compileAsync=function(S,k,$=null){let Z=this.compile(S,k,$);return new Promise(J=>{function Tt(){if(Z.forEach(function(Dt){let It=zt.get(Dt).currentProgram;(It===void 0||It.isReady())&&Z.delete(Dt)}),Z.size===0){J(S);return}setTimeout(Tt,10)}oe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ae=null;function cn(S){Ae&&Ae(S)}function tn(){Ln.stop()}function fs(){Ln.start()}let Ln=new nd;Ln.setAnimationLoop(cn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(S){Ae=S,tt.setAnimationLoop(S),S===null?Ln.stop():Ln.start()},tt.addEventListener("sessionstart",tn),tt.addEventListener("sessionend",fs),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(S,k);let $=tt.enabled===!0&&tt.isPresenting===!0,Z=G!==null&&(B===null||$)&&G.begin(D,B);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(k),k=tt.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,k,B),E=et.get(S,b.length),E.init(k),E.state.textureUnits=Et.getTextureUnits(),b.push(E),dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?vt.setFromArrayCamera(k):st.setFromProjectionMatrix(dt,Jn,k.reversedDepth),Lt=this.localClippingEnabled,gt=Q.init(this.clippingPlanes,Lt),T=Mt.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let Dt=D.xr.getDepthSensingMesh();Dt!==null&&fi(Dt,k,-1/0,D.sortObjects)}fi(S,k,0,D.sortObjects),T.finish(),X!==null&&X.updateLights(E.state.lightsArray),D.sortObjects===!0&&T.sort(Pt,we),jt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,jt&&U.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),gt===!0&&Q.beginShadows();let J=E.state.shadowsArray;if(St.render(J,S,k),gt===!0&&Q.endShadows(),(Z&&G.hasRenderPass())===!1){let Dt=T.opaque,At=T.transmissive;if(E.setupLights(),k.isArrayCamera){let It=k.cameras;if(At.length>0)for(let Vt=0,Jt=It.length;Vt<Jt;Vt++){let pe=It[Vt];Rr(Dt,At,S,pe)}jt&&U.render(S);for(let Vt=0,Jt=It.length;Vt<Jt;Vt++){let pe=It[Vt];Yi(T,S,pe,pe.viewport)}}else At.length>0&&Rr(Dt,At,S,k),jt&&U.render(S),Yi(T,S,k)}B!==null&&L===0&&(Et.updateMultisampleRenderTarget(B),Et.updateRenderTargetMipmap(B)),Z&&G.end(D),S.isScene===!0&&S.onAfterRender(D,S,k),lt.resetDefaultState(),O=-1,H=null,b.pop(),b.length>0?(E=b[b.length-1],Et.setTextureUnits(E.state.textureUnits),gt===!0&&Q.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,X!==null&&X.renderEnd()};function fi(S,k,$,Z){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)$=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Dt=k.isArrayCamera?vt:st;if(!S.frustumCulled||S.intersectsFrustum(Dt)){Z&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(dt);let At=ot.update(S),It=S.material;It.visible&&T.push(S,At,It,$,Nt.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Dt=k.isArrayCamera?vt:st;if(!S.frustumCulled||S.intersectsFrustum(Dt)){let At=ot.update(S),It=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(dt)),Array.isArray(It)){let Vt=At.groups;for(let Jt=0,pe=Vt.length;Jt<pe;Jt++){let Bt=Vt[Jt],fe=It[Bt.materialIndex];fe&&fe.visible&&T.push(S,At,fe,$,Nt.z,Bt,k)}}else It.visible&&T.push(S,At,It,$,Nt.z,null,k)}}}let Tt=S.children;for(let Dt=0,At=Tt.length;Dt<At;Dt++)fi(Tt[Dt],k,$,Z)}function Yi(S,k,$,Z){let{opaque:J,transmissive:Tt,transparent:Dt}=S;E.setupLightsView($),gt===!0&&Q.setGlobalState(D.clippingPlanes,$),Z&&yt.viewport(j.copy(Z)),J.length>0&&ds(J,k,$),Tt.length>0&&ds(Tt,k,$),Dt.length>0&&ds(Dt,k,$),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Rr(S,k,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){let Bt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:Bt?Hn:fn,minFilter:bi,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Tt=E.state.transmissionRenderTarget[Z.id],Dt=Z.viewport||j;Tt.setSize(Dt.z*D.transmissionResolutionScale,Dt.w*D.transmissionResolutionScale);let At=D.getRenderTarget(),It=D.getActiveCubeFace(),Vt=D.getActiveMipmapLevel();D.setRenderTarget(Tt),D.getClearColor(q),at=D.getClearAlpha(),at<1&&D.setClearColor(16777215,.5),D.clear(),jt&&U.render($);let Jt=D.toneMapping;D.toneMapping=jn;let pe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),gt===!0&&Q.setGlobalState(D.clippingPlanes,Z),ds(S,$,Z),Et.updateMultisampleRenderTarget(Tt),Et.updateRenderTargetMipmap(Tt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let fe=0,Ye=k.length;fe<Ye;fe++){let Be=k[fe],{object:De,geometry:dn,material:Ut,group:wn}=Be;if(Ut.side===Nn&&De.layers.test(Z.layers)){let Ee=Ut.side;Ut.side=Cn,Ut.needsUpdate=!0,Cr(De,$,Z,dn,Ut,wn),Ut.side=Ee,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(Et.updateMultisampleRenderTarget(Tt),Et.updateRenderTargetMipmap(Tt))}D.setRenderTarget(At,It,Vt),D.setClearColor(q,at),pe!==void 0&&(Z.viewport=pe),D.toneMapping=Jt}function ds(S,k,$){let Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Tt=S.length;J<Tt;J++){let Dt=S[J],{object:At,geometry:It,group:Vt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&Z!==null&&(Jt=Z),At.layers.test($.layers)&&Cr(At,k,$,It,Jt,Vt)}}function Cr(S,k,$,Z,J,Tt){X!==null&&J.isNodeMaterial&&X.setObject(S,J),S.onBeforeRender(D,k,$,Z,J,Tt),S.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(D,k,$,Z,S,Tt),J.transparent===!0&&J.side===Nn&&J.forceSinglePass===!1?(J.side=Cn,J.needsUpdate=!0,D.renderBufferDirect($,k,Z,J,S,Tt),J.side=Si,J.needsUpdate=!0,D.renderBufferDirect($,k,Z,J,S,Tt),J.side=Nn):D.renderBufferDirect($,k,Z,J,S,Tt),S.onAfterRender(D,k,$,Z,J,Tt)}function au(S){let k=0;for(let $ of S)$.texture!==null&&k++;return k}function Pr(S,k,$){k.isScene!==!0&&(k=ne);let Z=zt.get(S),J=E.state.lights,Tt=E.state.shadowsArray,Dt=J.state.version,At=it.getParameters(S,J.state,Tt,k,$,E.state.lightProbeGridArray),It=it.getProgramCacheKey(At),Vt=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let Jt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=P.get(S.envMap||Z.environment,Jt),Z.envMapRotation=Z.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Vt===void 0&&(S.addEventListener("dispose",kt),Vt=new Map,Z.programs=Vt,Z.programVariants=new Map);let pe=Vt.get(It);if(pe!==void 0){if(Z.currentProgram===pe&&Z.lightsStateVersion===Dt)return lu(S,At),pe}else At.uniforms=it.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,$,At),S.onBeforeCompile(At,D),pe=it.acquireProgram(At,It),Vt.set(It,pe),Z.uniforms=At.uniforms;let Bt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),lu(S,At),Z.needsLights=Vp(S),Z.lightsStateVersion=Dt,Z.needsLights&&(Bt.ambientLightColor.value=J.state.ambient,Bt.sunLights.value=J.state.sun,Bt.sunLightShadows.value=J.state.sunShadow,Bt.directionalLights.value=J.state.directional,Bt.directionalLightShadows.value=J.state.directionalShadow,Bt.spotLights.value=J.state.spot,Bt.spotLightShadows.value=J.state.spotShadow,Bt.rectAreaLights.value=J.state.rectArea,Bt.ltc_1.value=J.state.rectAreaLTC1,Bt.ltc_2.value=J.state.rectAreaLTC2,Bt.pointLights.value=J.state.point,Bt.pointLightShadows.value=J.state.pointShadow,Bt.hemisphereLights.value=J.state.hemi,Bt.sunShadowMatrix.value=J.state.sunShadowMatrix,Bt.sunShadowCascade.value=J.state.sunShadowCascade,Bt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Bt.spotLightMatrix.value=J.state.spotLightMatrix,Bt.spotLightMap.value=J.state.spotLightMap,Bt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=au(E.state.lightProbeGridArray),Z.currentProgram=pe,Z.uniformsList=null,pe}function zp(S,k,$,Z,J){let Tt=zt.get(S),Dt=Tt.currentProgram.id+","+Z+","+J,At=Tt.programVariants.get(Dt);return At===void 0?(At=Pr(S,k,$),Tt.programVariants.set(Dt,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=Z,Tt.toneMapping=J),At}function ou(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=vr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function lu(S,k){let $=zt.get(S);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function kp(S,k,$,Z,J){k.isScene!==!0&&(k=ne),Et.resetTextureUnits();let Tt=k.fog,Dt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,At=B===null?D.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:me.workingColorSpace,It=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Vt=P.get(Z.envMap||Dt,It),Jt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Bt=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,Ye=!!$.morphAttributes.color,Be=jn;Z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Be=D.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dn=De!==void 0?De.length:0,Ut=zt.get(Z),wn=E.state.lights;if(gt===!0&&(Lt===!0||S!==H)){let ke=S===H&&Z.id===O;Q.setState(Z,S,ke)}let Ee=!1,ps=!1;Z.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==wn.state.version||J.isBatchedMesh&&Ut.batching===!1||!J.isBatchedMesh&&Ut.batching===!0||J.isBatchedMesh&&Ut.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ut.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ut.instancing===!1||!J.isInstancedMesh&&Ut.instancing===!0||J.isSkinnedMesh&&Ut.skinning===!1||!J.isSkinnedMesh&&Ut.skinning===!0||J.isInstancedMesh&&Ut.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ut.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ut.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ut.instancingMorph===!1&&J.morphTexture!==null||Ut.envMap!==Vt||Z.fog===!0&&Ut.fog!==Tt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==pe||Ut.morphTargets!==Bt||Ut.morphNormals!==fe||Ut.morphColors!==Ye||Ut.morphTargetsCount!==dn||Ut.numLightProbeGrids!==au(E.state.lightProbeGridArray)?Ee=!0:(Ut.outputColorSpace!==At||Ut.toneMapping!==Be)&&(ps=!0):(Ee=!0,Ut.__version=Z.version);let pn=Ut.currentProgram;(Ee===!0||ps===!0)&&(pn=ps===!0?zp(Z,k,J,At,Be):Pr(Z,k,J),X&&Z.isNodeMaterial&&X.onUpdateProgram(Z,pn,Ut));let Oa=!1,Zi=!1,ms=!1,Se=pn.getUniforms(),on=Ut.uniforms;if(yt.useProgram(pn.program)&&(Oa=!0,Zi=!0,ms=!0),Z.id!==O&&(O=Z.id,Zi=!0),Oa||H!==S){yt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(z,"projectionMatrix",S.projectionMatrix),Se.setValue(z,"viewMatrix",S.matrixWorldInverse);let en=Se.map.cameraPosition;en!==void 0&&en.setValue(z,Wt.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&Se.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Se.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),H!==S&&(H=S,Zi=!0,ms=!0)}if(Ut.needsLights&&(wn.state.sunShadowMap.length>0&&Se.setValue(z,"sunShadowMap",wn.state.sunShadowMap,Et),wn.state.directionalShadowMap.length>0&&Se.setValue(z,"directionalShadowMap",wn.state.directionalShadowMap,Et),wn.state.spotShadowMap.length>0&&Se.setValue(z,"spotShadowMap",wn.state.spotShadowMap,Et),wn.state.pointShadowMap.length>0&&Se.setValue(z,"pointShadowMap",wn.state.pointShadowMap,Et)),J.isSkinnedMesh){Se.setOptional(z,J,"bindMatrix"),Se.setOptional(z,J,"bindMatrixInverse");let ke=J.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Se.setValue(z,"boneTexture",ke.boneTexture,Et))}J.isBatchedMesh&&(Se.setOptional(z,J,"batchingTexture"),Se.setValue(z,"batchingTexture",J._matricesTexture,Et),Se.setOptional(z,J,"batchingIdTexture"),Se.setValue(z,"batchingIdTexture",J._indirectTexture,Et),Se.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Se.setValue(z,"batchingColorTexture",J._colorsTexture,Et));let ni=$.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&A.update(J,$,pn),(Zi||Ut.receiveShadow!==J.receiveShadow)&&(Ut.receiveShadow=J.receiveShadow,Se.setValue(z,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=G_()),Zi){if(Se.setValue(z,"toneMappingExposure",D.toneMappingExposure),Ut.needsLights&&Gp(on,ms),Tt&&Z.fog===!0&&_t.refreshFogUniforms(on,Tt),_t.refreshMaterialUniforms(on,Z,ut,mt,E.state.transmissionRenderTarget[S.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ke=w,en=0;for(let di of E.state.lightProbeGridArray)di.texture!==null&&(ke.textures[en]=di.texture,ke.min[en]=di.boundingBox.min,ke.max[en]=di.boundingBox.max,ke.resolution[en]=di.resolution,ke.intensity[en]=di.intensity,en++);for(let di in ke)ke[di].length=en;on.probesSH.value=ke.textures,on.probesMin.value=ke.min,on.probesMax.value=ke.max,on.probesResolution.value=ke.resolution,on.probesIntensity.value=ke.intensity}vr.upload(z,ou(Ut),on,Et)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(vr.upload(z,ou(Ut),on,Et),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Se.setValue(z,"center",J.center),Se.setValue(z,"modelViewMatrix",J.modelViewMatrix),Se.setValue(z,"normalMatrix",J.normalMatrix),Se.setValue(z,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let ke=Z.uniformsGroups;for(let en=0,di=ke.length;en<di;en++){let hu=ke[en];ct.update(hu,pn),ct.bind(hu,pn)}}return pn}function Gp(S,k){S.ambientLightColor.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Vp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(S,k,$){let Z=zt.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),zt.get(S.texture).__webglTexture=k,zt.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let $=zt.get(S);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,$=0){B=S,N=k,L=$;let Z=null,J=!1,Tt=!1;if(S){let At=zt.get(S);if(At.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,At.__webglFramebuffer),j.copy(S.viewport),rt.copy(S.scissor),xt=S.scissorTest,yt.viewport(j),yt.scissor(rt),yt.setScissorTest(xt),O=-1;return}else if(At.__webglFramebuffer===void 0)Et.setupRenderTarget(S);else if(At.__hasExternalTextures)Et.rebindTextures(S,zt.get(S.texture).__webglTexture,zt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Jt=S.depthTexture;if(At.__boundDepthTexture!==Jt){if(Jt!==null&&zt.has(Jt)&&(S.width!==Jt.image.width||S.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(S)}}let It=S.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let Vt=zt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?Z=Vt[k][$]:Z=Vt[k],J=!0):S.samples>0&&Et.useMultisampledRTT(S)===!1?Z=zt.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?Z=Vt[$]:Z=Vt,j.copy(S.viewport),rt.copy(S.scissor),xt=S.scissorTest}else j.copy(Ft).multiplyScalar(ut).round(),rt.copy(Kt).multiplyScalar(ut).round(),xt=ae;if($!==0&&(Z=_),yt.bindFramebuffer(z.FRAMEBUFFER,Z)&&yt.drawBuffers(S,Z),yt.viewport(j),yt.scissor(rt),yt.setScissorTest(xt),J){let At=zt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,$)}else if(Tt){let At=k;for(let It=0;It<S.textures.length;It++){let Vt=zt.get(S.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,Vt.__webglTexture,$,At)}}else if(S!==null&&$!==0){let At=zt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,$)}O=-1};function cu(S){let k=zt.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=Pe.textureFormatReadable(S.format),k.__typeReadable=Pe.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,$,Z,J,Tt,Dt,At=0){if(!(S&&S.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It){let Vt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,It);try{let Jt=S.textures[At],pe=Jt.format,Bt=Jt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let fe=cu(Jt);if(fe.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Z&&$>=0&&$<=S.height-J&&z.readPixels(k,$,Z,J,nt.convert(pe),nt.convert(Bt),Tt)}finally{yt.bindFramebuffer(z.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(S,k,$,Z,J,Tt,Dt,At=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=zt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It)if(k>=0&&k<=S.width-Z&&$>=0&&$<=S.height-J){let Vt=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,It);let Jt=S.textures[At],pe=Jt.format,Bt=Jt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let fe=cu(Jt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels(k,$,Z,J,nt.convert(pe),nt.convert(Bt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(z.READ_FRAMEBUFFER,Vt);let Be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bf(z,Be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ye),z.deleteSync(Be),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,$=0){let Z=Math.pow(2,-$),J=Math.floor(S.image.width*Z),Tt=Math.floor(S.image.height*Z),Dt=k!==null?k.x:0,At=k!==null?k.y:0;Et.setTexture2D(S,0),yt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Dt,At,J,Tt),yt.unbindTexture()},this.copyTextureToTexture=function(S,k,$=null,Z=null,J=0,Tt=0){let Dt,At,It,Vt,Jt,pe,Bt,fe,Ye,Be=S.isCompressedTexture?S.mipmaps[Tt]:S.image;if($!==null)Dt=$.max.x-$.min.x,At=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,Jt=$.min.y,pe=$.isBox3?$.min.z:0;else{let Se=Math.pow(2,-J);Dt=Math.floor(S.width*Se),At=Math.floor(S.height*Se),S.isDataArrayTexture?It=Be.depth:S.isData3DTexture?It=Math.floor(Be.depth*Se):It=1,Vt=0,Jt=0,pe=0}Z!==null?(Bt=Z.x,fe=Z.y,Ye=Z.z):(Bt=0,fe=0,Ye=0);let De=nt.convert(k.format),dn=nt.convert(k.type),Ut;k.isData3DTexture?(Et.setTexture3D(k,0),Ut=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Et.setTexture2DArray(k,0),Ut=z.TEXTURE_2D_ARRAY):(Et.setTexture2D(k,0),Ut=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let wn=yt.getParameter(z.UNPACK_ROW_LENGTH),Ee=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),ps=yt.getParameter(z.UNPACK_SKIP_PIXELS),pn=yt.getParameter(z.UNPACK_SKIP_ROWS),Oa=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),yt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,pe);let Zi=S.isDataArrayTexture||S.isData3DTexture,ms=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Se=zt.get(S),on=zt.get(k),ni=zt.get(Se.__renderTarget),ke=zt.get(on.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,ni.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let en=0;en<It;en++)Zi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(S).__webglTexture,J,pe+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(k).__webglTexture,Tt,Ye+en)),z.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+At,Bt,fe,Bt+Dt,fe+At,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||zt.has(S)){let Se=zt.get(S),on=zt.get(k);yt.bindFramebuffer(z.READ_FRAMEBUFFER,R),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,I);for(let ni=0;ni<It;ni++)Zi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Se.__webglTexture,J,pe+ni):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Se.__webglTexture,J),ms?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,Tt,Ye+ni):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,Tt),J!==0?z.blitFramebuffer(Vt,Jt,Vt+Dt,Jt+At,Bt,fe,Bt+Dt,fe+At,z.COLOR_BUFFER_BIT,z.NEAREST):ms?z.copyTexSubImage3D(Ut,Tt,Bt,fe,Ye+ni,Vt,Jt,Dt,At):z.copyTexSubImage2D(Ut,Tt,Bt,fe,Vt,Jt,Dt,At);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ms?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Ut,Tt,Bt,fe,Ye,Dt,At,It,De,dn,Be.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ut,Tt,Bt,fe,Ye,Be.width,Be.height,It,De,Be.data):z.texSubImage3D(Ut,Tt,Bt,fe,Ye,Dt,At,It,De,dn,Be):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Tt,Bt,fe,Dt,At,De,dn,Be.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Tt,Bt,fe,Be.width,Be.height,De,Be.data):z.texSubImage2D(z.TEXTURE_2D,Tt,Bt,fe,Dt,At,De,dn,Be);yt.pixelStorei(z.UNPACK_ROW_LENGTH,wn),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,ps),yt.pixelStorei(z.UNPACK_SKIP_ROWS,pn),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,Oa),Tt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ut),yt.unbindTexture()},this.initRenderTarget=function(S){zt.get(S).__webglFramebuffer===void 0&&Et.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Et.setTextureCube(S,0):S.isData3DTexture?Et.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Et.setTexture2DArray(S,0):Et.setTexture2D(S,0),yt.unbindTexture()},this.resetState=function(){N=0,L=0,B=null,yt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var yn=`
#define PI 3.14159265
struct Hour { vec3 sunDir; vec3 sunCol; vec3 backDir; vec3 backCol; vec3 up; vec3 hor; vec3 gnd; vec3 top; vec3 bot; vec3 fog; vec4 fogP; float night; float block; float dawn; float dusk; vec2 sunP; vec2 moonP; float flash; };
uniform Hour H[2];
uniform vec4 uWave;      // centre xy (pixels / height), radius, mode 0 none 1 circle 2 line
uniform vec2 uLine; uniform vec2 uRes; uniform float uTime;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
float waveD(){ if(uWave.w<.5) return -1e3; vec2 q=gl_FragCoord.xy/uRes.y-uWave.xy;
  if(uWave.w>1.5) return dot(q,uLine)+(fbm(gl_FragCoord.xy/uRes.y*9.+uTime*.25)-.47)*.035;
  float a=atan(q.y,q.x); return length(q)-uWave.z+(vn(vec2(a*14.,uTime*3.))+vn(vec2(a*41.,uTime*5.))*.5-.75)*.022; }
`,Gi=`
uniform highp sampler2DShadow sN0, sF0, sN1, sF1; uniform mat4 uSN[2]; uniform mat4 uSF[2]; uniform vec2 uSP;
uniform vec4 LP[14]; uniform vec3 LC[14]; uniform int LN; uniform vec3 uEye; uniform float uFocus;
float tap9(highp sampler2DShadow s, vec3 p, float px){ float r=0.; float a=h21(gl_FragCoord.xy)*6.283; mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a))*px;
  r+=texture(s,vec3(p.xy+m*vec2(.0,.25),p.z));r+=texture(s,vec3(p.xy+m*vec2(-.75,.3),p.z));r+=texture(s,vec3(p.xy+m*vec2(.6,-.55),p.z));r+=texture(s,vec3(p.xy+m*vec2(-.35,-.8),p.z));
  r+=texture(s,vec3(p.xy+m*vec2(.85,.45),p.z));r+=texture(s,vec3(p.xy+m*vec2(-.15,1.1),p.z));r+=texture(s,vec3(p.xy+m*vec2(1.25,-.1),p.z));r+=texture(s,vec3(p.xy+m*vec2(-1.2,-.45),p.z)); return r/8.; }
float shadowAt(vec3 wp, vec3 n, int h){
  vec3 q=wp+n*.075; vec4 c=(h==0?uSN[0]:uSN[1])*vec4(q,1.); vec3 p=c.xyz*.5+.5; vec2 e=min(p.xy,1.-p.xy); float k=smoothstep(0.,.05,min(e.x,e.y)); float s=1.;
  if(k>0.&&p.z<1.){ p.z-=.0014; s=h==0?tap9(sN0,p,uSP.x):tap9(sN1,p,uSP.x); }
  if(k<1.){ vec4 c2=(h==0?uSF[0]:uSF[1])*vec4(wp+n*.55,1.); vec3 f=c2.xyz*.5+.5; vec2 e2=min(f.xy,1.-f.xy); float k2=smoothstep(0.,.04,min(e2.x,e2.y)); float t=1.; if(k2>0.&&f.z<1.){f.z-=.0028;t=h==0?tap9(sF0,f,uSP.y):tap9(sF1,f,uSP.y);} s=mix(mix(1.,t,k2),s,k); }
  return s; }
vec3 skyDir(vec3 d, int h){ float y=d.y; vec3 c=mix(H[h].hor,H[h].up,smoothstep(-.05,.75,y)); c=mix(c,H[h].gnd,smoothstep(.04,-.45,y)); return c; }
vec3 ambient(vec3 n, int h){ vec3 c=mix(H[h].gnd,H[h].hor,smoothstep(-1.,.25,n.y)); c=mix(c,H[h].up,smoothstep(-.1,1.,n.y)*.75); return c*(.82+.18*n.z); }
float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(PI*d*d);}
vec3 shade(vec3 wp, vec3 N, vec3 Ng, vec3 V, vec3 alb, float rough, float metal, float ao, float trans, int h){
  float a=max(.035,rough*rough); vec3 F0=mix(vec3(.04),alb,metal); vec3 dif=alb*(1.-metal); float nv=clamp(dot(N,V),1e-3,1.);
  vec3 L=H[h].sunDir; float nl=dot(N,L); float sh=(nl>-.2||trans>0.)&&dot(H[h].sunCol,vec3(1))>.01?shadowAt(wp,Ng,h):1.;
  vec3 col=vec3(0.); float w=trans*.45; float dl=max(0.,(nl+w)/((1.+w)*(1.+w)));
  { vec3 hv=normalize(L+V); float nh=max(dot(N,hv),0.),vh=max(dot(V,hv),0.); vec3 F=F0+(1.-F0)*pow(max(0.,1.-vh),5.); float g=.25/mix(nv*max(nl,0.)*4.+.02,1.,a); float sp=min(ggx(nh,a)*g,40.);
    col+=H[h].sunCol*sh*(dif*dl+F*sp*max(nl,0.)); }
  { vec3 B=H[h].backDir; float nb=dot(N,B); col+=H[h].backCol*(dif*(max(nb,0.)*.9+trans*.8*max(0.,-nb*.5+.5)*pow(max(0.,dot(-V,B)),3.))*mix(.55,1.,sh)+F0*4.*pow(max(0.,1.-nv),4.)*max(nb*.5+.5,0.)*(1.-rough*.7)); }
  vec3 am=ambient(N,h)*ao; col+=dif*am*mix(1.,mix(.72,1.,sh),.7);
  vec3 R=reflect(-V,N); vec3 Fe=F0+(max(vec3(1.-rough),F0)-F0)*pow(max(0.,1.-nv),5.); vec3 env=mix(skyDir(R,h),ambient(N,h),rough*rough); col+=env*Fe*mix(ao,1.,.2)*(1.-rough*.35)*mix(1.,.12,trans);
  for(int i=0;i<LN;i++){ vec3 d=LP[i].xyz-wp; float r2=dot(d,d),R0=LP[i].w; if(r2>R0*R0) continue; float at=1.-r2/(R0*R0); at*=at; at/=(r2*.55+.35); vec3 l=d*inversesqrt(r2+1e-4); float n1=dot(N,l); float nn=max(0.,(n1+w+.12)/(1.12+w)); vec3 hv=normalize(l+V);
    float sp=min(ggx(max(dot(N,hv),0.),max(a,.09)),12.)*.25; float k=1.-.8*(1.-H[h].night)*step(LC[i].x+LC[i].y+LC[i].z,1e3); col+=LC[i]*k*at*(dif*nn+F0*sp*max(n1,0.)); }
  return col; }
vec3 fogged(vec3 c, vec3 wp, int h){ vec3 r=wp-uEye; float d=max(0.,length(r)-uFocus-3.); vec3 dir=normalize(r); float y=wp.y-H[h].fogP.z; float b=H[h].fogP.y;
  float den=H[h].fogP.x*(1.+H[h].fogP.w*exp(-max(y,0.)*b)); float f=1.-exp(-d*den); vec3 fc=H[h].fog; float s=pow(max(0.,dot(dir,H[h].backDir)),6.); fc+=H[h].backCol*s*.22; return mix(c,fc,clamp(f,0.,1.)); }
`,Uh=`
in vec4 aCol; in vec4 aMat; out vec3 vW; out vec3 vP; out vec3 vN; out vec2 vUv; out vec4 vC; flat out vec4 vM; out vec3 vPN;
uniform float uTime; uniform float uWind;
void main(){ vec4 p=vec4(position,1.); vec3 n=normal; vP=position; vPN=normal; vC=aCol; vM=aMat; vUv=uv; int m=int(aMat.y+.5);
#ifdef USE_INSTANCING
  float sc=length(instanceMatrix[0].xyz); vP=position*sc+vec3(instanceMatrix[3].x*.37,0.,0.); p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
  vC.rgb*=instanceColor*2.;
#endif
  vec4 w=modelMatrix*p; n=mat3(modelMatrix)*n;
  if((m&1)==1&&aMat.w>0.){ float s=aMat.w/255.; float g=sin(uTime*.7+w.x*.11)*.5+.6; vec2 f=vec2(sin(uTime*1.9+w.x*.9+w.z*.7)+.5*sin(uTime*4.3+w.x*2.3+w.y),cos(uTime*1.6+w.x*1.1+w.z)); w.x+=(f.x*.10+.05)*s*uWind*g; w.z+=f.y*.06*s*uWind*g; w.y-=abs(f.x)*.02*s*uWind; }
  vW=w.xyz; vN=n; gl_Position=projectionMatrix*viewMatrix*w; }`,pd=yn+Gi+`
in vec3 vW; in vec3 vP; in vec3 vN; in vec2 vUv; in vec4 vC; flat in vec4 vM; in vec3 vPN; out vec4 o;
uniform highp sampler2DArray tC, tN; uniform float uSnow; uniform float uWet; uniform float uBake; uniform vec3 uSnowCol;
void tri(vec3 p, vec3 n, float L, inout vec4 c, inout vec3 dn, inout float r, float k){ vec3 w=pow(abs(n),vec3(7.)); w/=w.x+w.y+w.z; vec3 dx=dFdx(p),dy=dFdy(p); vec4 q; vec3 t;
  if(w.z>.03){vec2 u=vec2(p.x,-p.y),gx=vec2(dx.x,-dx.y),gy=vec2(dy.x,-dy.y);q=textureGrad(tC,vec3(u,L),gx,gy);t=textureGrad(tN,vec3(u,L),gx,gy).xyz; float mk=smoothstep(.40,.60,vn(p.xy*1.35+L*3.)+(q.a-.5)*.25); if(mk>.01){ vec2 u2=u*vec2(.83,.83)+vec2(.37,.61); vec4 q2=textureGrad(tC,vec3(u2,L),gx*.83,gy*.83); vec3 t2=textureGrad(tN,vec3(u2,L),gx*.83,gy*.83).xyz; q=mix(q,q2,mk); t=mix(t,t2,mk);} c+=q*w.z*k;vec2 e=t.xy*2.-1.;dn+=vec3(e.x,e.y,0.)*w.z*k;r+=t.z*w.z*k;}
  if(w.y>.03){vec2 u=p.xz;q=textureGrad(tC,vec3(u,L),dx.xz,dy.xz);t=textureGrad(tN,vec3(u,L),dx.xz,dy.xz).xyz;c+=q*w.y*k;vec2 e=t.xy*2.-1.;dn+=vec3(e.x,0.,-e.y)*w.y*k;r+=t.z*w.y*k;}
  if(w.x>.03){vec2 u=vec2(p.z,-p.y);q=textureGrad(tC,vec3(u,L),vec2(dx.z,-dx.y),vec2(dy.z,-dy.y));t=textureGrad(tN,vec3(u,L),vec2(dx.z,-dx.y),vec2(dy.z,-dy.y)).xyz;c+=q*w.x*k;vec2 e=t.xy*2.-1.;dn+=vec3(0.,e.y,e.x)*w.x*k;r+=t.z*w.x*k;} }
void main(){ int m=int(vM.y+.5); int h=waveD()<0.?0:1; float bn=H[h].block;
  if(uBake<.5&&(((m&32)!=0&&bn>.5)||((m&64)!=0&&bn<.5))) discard;
  vec3 Ng=normalize(vN); vec3 V=normalize(uEye-vW); vec3 N=Ng; vec4 c=vec4(1.); float r=vM.z/255.; float L=vM.x; float al=1.; float ao=1.;
  if(L<250.){ if((m&1)==1){ c=texture(tC,vec3(vUv,L)); vec3 t=texture(tN,vec3(vUv,L)).xyz; vec2 e=t.xy*2.-1.; vec3 q1=dFdx(vW),q2=dFdy(vW); vec2 s1=dFdx(vUv),s2=dFdy(vUv); vec3 T=normalize(q1*s2.y-q2*s1.y+1e-6),B=-normalize(q2*s1.x-q1*s2.x+1e-6); float dt=s1.x*s2.y-s2.x*s1.y; if(dt<0.){T=-T;B=-B;} N=normalize(N+T*e.x-B*(-e.y)); r*=t.z*1.25; if((m&4)!=0){ vec2 tx=vUv*float(textureSize(tC,0).x); float ml=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))))); al=c.a*(1.+ml*.38); } }
    else { vec3 p=vP*vUv.x; vec4 cc=vec4(0.); vec3 dn=vec3(0.); float rr=0.; float b=vUv.y; vec3 pn=normalize(vPN); float mac=texture(tC,vec3(p.xz*.13+p.y*.11,L)).a;
      if(b<.985) tri(p,pn,L,cc,dn,rr,1.); if(b>.015){ vec4 c2=vec4(0.); vec3 d2=vec3(0.); float r2=0.; tri(p,pn,vM.w,c2,d2,r2,1.); if(b<.985){ float k=clamp((c2.a*.5+b*2.-1.)-(cc.a*.5+(1.-b)*2.-1.),-.18,.18)/.36+.5; cc=mix(cc,c2,k); dn=mix(dn,d2,k); rr=mix(rr,r2,k);} else {cc=c2;dn=d2;rr=r2;} }
      c=cc; c.rgb*=.72+.56*mac; ao=.62+.38*smoothstep(0.,.55,cc.a); N=normalize(N+mat3(1.)*dn*1.15); r*=rr*1.25; } }
  if((m&4)!=0){ if(al<.1) discard; al=clamp((al-.42)/max(fwidth(al),.02)+.5,0.,1.); if(al<.02) discard; }
  vec3 alb=c.rgb*vC.rgb*2.;
  if(uBake>.5){ if(uBake<1.5) o=vec4(pow(clamp(alb,0.,1.),vec3(1./2.2)),al>.5?1.:0.); else o=vec4(N.xy*.5+.5,.8,1.); return; }
  if(uSnow>0.&&(m&(2|32|64|128))==0){ float s=smoothstep(.45,.8,N.y+(vn(vW.xz*3.)-.5)*.3+((m&4)!=0?.12:0.))*uSnow; alb=mix(alb,uSnowCol,s); r=mix(r,.75,s); }
  if(uWet>0.){ float s=uWet*smoothstep(.2,.9,Ng.y); alb*=1.-.35*uWet; r=mix(r,.18+.3*vn(vW.xz*2.),s*.85); }
  float metal=(m&2)!=0?1.:0.; if(metal>.5) alb=mix(alb,sqrt(max(alb,0.)),.55); float tr=(m&8)!=0?1.:0.;
  vec3 col=shade(vW,N,Ng,V,clamp(alb,0.,1.),clamp(r,.04,1.),metal,ao,tr,h);
  if((m&128)!=0){ float nv=clamp(dot(N,V),0.,1.); vec3 tc=vC.rgb*2.; vec3 rf=refract(-V,N,.7); float gl=fbm(rf.xy*2.6+vW.xy*.55+vPN.xz*1.7)*1.25; col=col*.35+tc*(skyDir(-rf,h)*.9+H[h].sunCol*.10*gl)+skyDir(reflect(-V,N),h)*pow(1.-nv,3.)*1.2+tc*vC.a*(.25+gl*.5+pow(1.-nv,2.))*mix(.8,2.2,H[h].night); }
  else { float em=vC.a*((m&16)!=0?H[h].night:1.); col+=vC.rgb*2.*em*em*6.*(L<250.?c.rgb*1.6:vec3(1.)); }
  col=fogged(col,vW,h); if(!(col.x+col.y+col.z<1e4)) col=vec3(0.); o=vec4(max(col,0.),al); }`,md=`in vec2 vUv; flat in vec4 vM; in vec3 vW; in vec3 vP; in vec3 vN; in vec4 vC; in vec3 vPN; uniform highp sampler2DArray tC; uniform float uBlock; out vec4 o;
void main(){ int m=int(vM.y+.5); if(((m&32)!=0&&uBlock>.5)||((m&64)!=0&&uBlock<.5)) discard; if((m&4)!=0){ vec2 tx=vUv*float(textureSize(tC,0).x); float ml=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))))); if(texture(tC,vec3(vUv,vM.x)).a*(1.+ml*.38)<.45) discard; } o=vec4(1.); }`,Ds="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",gd=yn+`
in vec2 vUv; out vec4 o; uniform sampler2D tMoon, tCloudA, tCloudB; uniform vec4 uCl; uniform float uHorizon, uAspect, uPar, uAurora, uStorm, uShafts; uniform vec4 uShoot; uniform vec3 uCloudT;
vec3 aur(vec2 p){ vec3 s=vec3(0.); for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(p.x*(1.1+f*.35)+f*3.1+uPar*.3,p.y); float w=sin(q.x*2.1+uTime*.11+f*1.9)*.10+sin(q.x*5.3-uTime*.17)*.035+(fbm(vec2(q.x*2.+uTime*.05,f))-.5)*.16; float b=.14+f*.085+w; float d=p.y-b; float ray=.35+.65*pow(vn(vec2(q.x*38.+sin(d*9.)*.6,uTime*.35+f)),1.6); float g=d>0.?exp(-d*(5.5-f)):exp(d*70.); float br=.45+.55*vn(vec2(q.x*1.7+uTime*.07,f*7.)); s+=mix(vec3(.12,1.,.48),vec3(.55,.2,.95),clamp(d*3.4,0.,1.))*g*ray*br*(1.-f*.22);} return s; }
vec4 cl(sampler2D t, vec2 p, float sc, float off, int h){ vec2 u=vec2(p.x*.5*sc+off,1.-clamp(p.y*sc*2.+.02,0.,.995)); vec4 c=texture(t,vec2(u.x,u.y)); float k=smoothstep(-.6,.6,(H[h].night>.5?H[h].moonP.x:H[h].sunP.x)/1.4); float lit=mix(c.r,c.g,k); vec3 sun=H[h].sunCol, am=mix(H[h].hor,H[h].up,.45); vec2 lp=H[h].night>.5?H[h].moonP:H[h].sunP; float g=exp(-length(p-lp)*3.2); vec3 col=sun*(pow(lit,1.5)*.78*uCloudT.x)+am*(c.b*.42+.10)*uCloudT.y+H[h].backCol*g*(1.-c.a)*(.9+lit)*1.3; col=mix(col,H[h].bot,exp(-max(p.y,0.)*11.)*.7); float a=smoothstep(.12,.95,c.a)*smoothstep(.0,.07,p.y); return vec4(col,a); }
vec3 sky(vec2 p,int h){ float y=max(p.y,0.); float t=1.-exp(-y*3.1); vec3 c=mix(H[h].bot,H[h].top,clamp(t*1.12,0.,1.)); float n=H[h].night;
  vec2 sd=p-H[h].sunP; float d=length(sd); float vis=smoothstep(-.12,.02,H[h].sunP.y)*(1.-n);
  float low=1.-smoothstep(.05,.42,H[h].sunP.y); vec3 sc=mix(vec3(1.,.93,.78),vec3(1.,.42,.14),low); c+=sc*vis*(exp(-d*2.6)*.38+exp(-d*7.5)*.55+exp(-d*24.)*1.3)*(1.-uStorm*.85); c+=sc*vis*smoothstep(.036,.031,d)*26.*(1.-uStorm*.97);
  c+=vec3(1.,.40,.13)*(H[h].dusk+H[h].dawn*.6)*exp(-y*5.)*exp(-abs(sd.x)*.8)*.95*(1.-n*.7);
  if(n>.02){ vec2 q=p*vec2(1.)+vec2(uPar*.12,0.); vec3 st=vec3(0.); for(int i=0;i<3;i++){ float s=34.+float(i)*46.; vec2 g=q*s; vec2 id=floor(g); vec2 r=h22(id+float(i)*71.); vec2 f=fract(g)-.15-r*.7; float b=h21(id+9.1); b=b<.93?0.:pow((b-.93)*14.3,3.2-float(i)*.6)+.05; float tw=.75+.25*sin(uTime*(2.+r.x*4.)+r.y*40.); float px=uRes.y/s; float w=max(1.1/px,.018*b); vec3 tint=mix(vec3(.7,.82,1.),vec3(1.,.84,.66),h21(id+3.7)); st+=tint*b*tw*smoothstep(w*1.5,0.,length(f))*(5.-float(i)); }
    float mw=fbm(vec2(q.x*1.6+q.y*2.2,q.y*3.-q.x*1.3)); float band=exp(-pow((q.y-.42+q.x*.32)*3.4,2.)); st+=vec3(.42,.47,.68)*band*pow(mw,2.4)*.62*(1.-uStorm); st+=vec3(.9,.92,1.)*band*pow(h21(floor(q*420.)),60.)*.8;
    float ex=smoothstep(0.,.2,p.y); c+=st*n*n*ex*(1.-uStorm*.8);
    vec2 md=(p-H[h].moonP); float R=.062; float mv=n; vec4 mo=texture(tMoon,vec2(md.x,-md.y)/R*.5+.5); float in_=step(max(abs(md.x),abs(md.y)),R)*mo.a; vec3 mc=mo.rgb*mo.rgb*vec3(2.3,2.25,2.1); c=mix(c,mc,in_*mv*(1.-uStorm*.7)); float ml=length(md); c+=vec3(.5,.62,1.)*mv*(exp(-ml*5.)*.10+exp(-ml*16.)*.22)*(1.-in_*.8);
    if(uAurora>.5) c+=aur(p)*n*.55;
    if(uShoot.w>0.){ vec2 a=uShoot.xy; vec2 dd=vec2(-.93,-.36); float k=dot(p-a,dd); vec2 cr=p-a-dd*k; float hd=uShoot.z; float tl=clamp((k-(hd-.22))/.22,0.,1.)*step(k,hd); c+=vec3(.9,.95,1.)*exp(-dot(cr,cr)*9e5)*tl*tl*uShoot.w*3.; } }
  vec4 b=cl(tCloudB,p,uCl.y,uCl.w,h); c=mix(c,b.rgb,b.a*uCl.z*mix(1.,.8,n)); vec4 a=cl(tCloudA,p,uCl.x,uCl.w*1.6+.37,h); c=mix(c,a.rgb,a.a*mix(1.,.9,n)); c+=vec3(.75,.8,1.)*H[h].flash*(.35+a.a*1.4);
  return c; }
void main(){ int h=waveD()<0.?0:1; vec2 p=vec2((vUv.x-.5)*uAspect,vUv.y-uHorizon); vec3 c=sky(p,h); if(p.y<0.) c=mix(c,H[h].fog,smoothstep(0.,-.02,p.y)); o=vec4(max(c,0.),1.); }`;var V_=`out vec3 vW; out vec3 vN; out vec2 vUv; out vec3 vP; uniform float uTime; void main(){ vec4 p=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
 vP=position; vec4 w=modelMatrix*p; vW=w.xyz; vN=normalize(mat3(modelMatrix)*n); vUv=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,cs=`uniform highp sampler2D tDepth; uniform sampler2D tScene; uniform vec2 uNF; float ld(float d){ float z=d*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
float gap(){ float s=ld(texture(tDepth,gl_FragCoord.xy/uRes).r); return s-ld(gl_FragCoord.z); }`,xd={TV:V_,SOFT:cs},Fh=yn+Gi+cs+`in vec3 vW; in vec3 vN; in vec3 vP; out vec4 o; uniform float uNight;
void main(){ int h=waveD()<0.?0:1; if((uNight>.5)==(H[h].block>.5)) discard; float g=gap(); if(g<0.) discard; vec3 c=uNight>.5?vec3(.55,.36,1.5):vec3(1.5,.86,.24); vec3 q=abs(vec3(vP.x,vP.y,(vP.z+.325)*.53))*2.; vec3 s=vec3(max(q.y,q.z),max(q.x,q.z),max(q.x,q.y)); vec3 n=abs(vN); float e=n.x>.5?s.x:n.y>.5?s.y:s.z; float edge=smoothstep(.90,.975,e); float dash=smoothstep(.25,.4,abs(fract((vP.x+vP.y+vP.z)*5.+uTime*.12)-.5)*2.); vec3 V=normalize(uEye-vW); float fr=pow(max(0.,1.-abs(dot(V,vN))),2.); float a=edge*(.28+.42*dash)+fr*.10+.035; a*=mix(.8,.75,H[h].night); if(vN.z<-.5) a*=.4; o=vec4(c*a*.9,a*.32); }`,vd=yn+cs+"in vec3 vP; in vec3 vW; out vec4 o; void main(){ float g=gap(); if(g<0.) discard; int h=waveD()<0.?0:1; vec2 p=vP.xy/.86; float r=length(p),a=atan(p.y,p.x); if(r>1.) discard; vec3 c1=mix(vec3(1.5,.82,.22),vec3(.52,.36,1.6),H[h].block),c2=mix(vec3(1.6,1.35,.85),vec3(1.0,.95,1.8),H[h].block); float t=uTime; float s=0.; for(int i=0;i<3;i++){ float f=float(i); vec2 q=vec2(a*(1.+f)/PI*1.5+log(r+.03)*(1.7+f*.5)-t*(.5+f*.22),log(r+.03)*1.2+t*(.35+f*.1)); vec2 z=vec2(cos(q.x*PI),sin(q.x*PI)); s+=pow(vn(z*1.6+q.y*2.+f*7.),2.)/(1.+f*.6);} float core=exp(-r*r*7.); vec3 c=c1*s*1.5+c2*(core*1.9+pow(s,2.)*.8); float rim=smoothstep(.75,1.,r); c+=c2*rim*.8*(.6+.4*sin(a*9.-t*4.)); float al=clamp(.45+s*.6+core,0.,1.)*smoothstep(1.,.95,r); o=vec4(c*al*1.2,al*.85); }",_d=yn+cs+"in vec2 vUv; in vec3 vW; out vec4 o; uniform vec4 uF; void main(){ float g=gap(); if(g<-.25) discard; vec2 p=vUv; p.x=p.x*2.-1.; float t=uTime*1.5+uF.x; float y=p.y; float n=fbm(vec2(p.x*1.9+uF.x*3.,y*2.3-t*1.9)); float n2=fbm(vec2(p.x*4.2+9.,y*4.6-t*3.3)); float w=mix(.62,.10,pow(y,.8))*(.75+.5*n); float d=abs(p.x+(n2-.45)*.6*y)/w; float body=clamp(1.15-d,0.,1.)*smoothstep(1.02,.25,y+(n-.5)*.75)*smoothstep(0.,.09,y); float k=body*uF.y; vec3 c=mix(vec3(1.4,.16,.02),vec3(2.,.75,.12),smoothstep(.12,.5,k)); c=mix(c,vec3(2.2,1.75,.85),smoothstep(.5,.95,k)); float a=smoothstep(.03,.3,k); o=vec4(c*a*mix(1.15,2.,H[waveD()<0.?0:1].night),a*.6); }",yd=yn+Gi+cs+"in vec3 vW; in vec3 vN; in vec3 vP; out vec4 o; uniform vec2 uG; void main(){ float g=gap(); if(g<0.) discard; int h=waveD()<0.?0:1; vec3 V=normalize(uEye-vW); float nv=max(dot(vN,V),0.); float n=fbm(vP.xy*4.+vec2(0.,-uTime*.55)+vP.z*3.); float n2=fbm(vP.xy*9.+vec2(uTime*.3,-uTime*1.1)); float a=smoothstep(.0,.55,nv+n*.55-.22)*smoothstep(-.02,.12,vP.y+n2*.13-.05); a=mix(a*.35,a*.97,uG.x); if(uG.y>0.) a*=smoothstep(uG.y,uG.y+.2,n); vec3 c=vec3(.012,.008,.03)+vec3(.09,.05,.2)*n*n; c+=vec3(.22,.32,.75)*pow(max(0.,1.-nv),3.)*(.25+.5*n)*uG.x; c+=ambient(vN,h)*.05; c=fogged(c,vW,h); o=vec4(c*a,a); }",Md=yn+cs+"in vec3 vW; in vec3 vN; out vec4 o; uniform vec3 uC; uniform vec3 uEye; uniform float uA; void main(){ float g=gap(); if(g<0.) discard; vec3 V=normalize(uEye-vW); float f=pow(clamp(1.-dot(vN,V),0.,1.),1.8); float a=(.08+f*.8)*uA*(.85+.15*sin(vW.y*30.-uTime*4.)); o=vec4(uC*a,a*.25); }",Sd=yn+Gi+cs+`in vec3 vW; out vec4 o; uniform mat4 uVP; uniform vec4 uWa; uniform vec3 uDeep; uniform float uNight2;
vec3 wn(vec2 p,float d){ float k=uWa.x; vec2 e=vec2(.06,0.); float t=uTime; float a=1./(1.+d*.02);
#define HH(q) (vn((q)*vec2(.55,1.5)+vec2(t*.35,t*.22))*.55+vn((q)*vec2(1.7,3.9)+vec2(-t*.5,t*.6))*.25+vn((q)*vec2(4.7,9.)+vec2(t*.9,-t*.7))*.11)
 float h0=HH(p),h1=HH(p+e.xy),h2=HH(p+e.yx); return normalize(vec3(-(h1-h0)/.06*.13*k*a,1.,-(h2-h0)/.06*.13*k*a)); }
void main(){ float g=gap(); if(g<0.) discard; int h=waveD()<0.?0:1; vec3 V=normalize(uEye-vW); float dist=length(uEye-vW); vec3 n=wn(vW.xz,dist); if(uWa.y>.5){ float cr=smoothstep(.03,.0,abs(vn(vW.xz*.7)-.5))+.6*smoothstep(.02,.0,abs(vn(vW.xz*1.9+4.)-.5)); n=normalize(vec3((vn(vW.xz*6.)-.5)*.03,1.,(vn(vW.xz*6.+9.)-.5)*.03)); vec3 ice=vec3(.32,.47,.58)*(.55+.6*fbm(vW.xz*.6))+cr*.22; float nv=max(dot(n,V),0.); float F=.05+.95*pow(max(0.,1.-nv),5.); vec3 R=reflect(-V,n); vec3 c=ice*(ambient(n,h)+H[h].sunCol*max(n.y*H[h].sunDir.y,0.)*.3*shadowAt(vW,n,h)); c=mix(c,skyDir(vec3(R.x,abs(R.y),R.z),h)*1.1,F*.75); float sn=smoothstep(.5,.62,fbm(vW.xz*.22+3.)); c=mix(c,vec3(.8,.85,.95)*(ambient(n,h)+H[h].sunCol*.25),sn*.85); o=vec4(fogged(c,vW,h),1.); return; }
 vec3 R=reflect(-V,n); R.y=abs(R.y); vec3 sk=mix(H[h].bot,H[h].top,1.-exp(-max(R.y,0.)*3.)); vec3 ref=sk; float hit=0.; vec3 p=vW; float st=.35+dist*.012; vec3 Rq=normalize(vec3(R.x*.35,R.y,R.z)); for(int i=0;i<22;i++){ p+=Rq*st; st*=1.24; vec4 c=uVP*vec4(p,1.); if(c.w<=0.) break; vec2 u=c.xy/c.w*.5+.5; if(u.x<0.||u.x>1.||u.y>1.||u.y<0.) break; float sd=ld(texture(tDepth,u).r); float df=c.w-sd; if(df>0.&&df<st*2.4+1.){ vec2 b=smoothstep(vec2(0.),vec2(.08),u)*smoothstep(vec2(0.),vec2(.08),1.-u); hit=b.x*b.y; ref=mix(sk,texture(tScene,u).rgb,hit); break; } }
 float nv=max(dot(n,V),0.); float F=.025+.975*pow(max(0.,1.-nv),5.); float dep=clamp(g*.35,0.,1.); vec2 ru=gl_FragCoord.xy/uRes+n.xz*.03*min(g,1.); vec3 under=texture(tScene,ru).rgb; vec3 deep=uDeep*(ambient(vec3(0,1,0),h)*1.1+H[h].sunCol*.16); vec3 c=mix(under*mix(vec3(1.),uDeep*2.2,dep),deep,1.-exp(-g*.85)); c=mix(c,ref,F*.96); vec3 hv=normalize(H[h].backDir*vec3(1.,.8,1.)+V); float sp=pow(max(dot(n,hv),0.),420.)*5.+pow(max(dot(n,hv),0.),60.)*.18; c+=H[h].backCol*sp*1.4; float fm=smoothstep(.34,.0,g)*(.35+.65*vn(vW.xz*5.+uTime*.5)); if(uWa.z>.5) fm=max(fm,smoothstep(.62,.78,vn(vW.xz*vec2(.3,.8)+vec2(uTime*.5,uTime*.35))*.7+vn(vW.xz*2.4+uTime*.4)*.35)*.8); c=mix(c,(ambient(vec3(0,1,0),h)+H[h].sunCol*.35)*.85,fm*.6); c=fogged(c,vW,h); o=vec4(c,1.); }`,bd="in vec4 iP; in vec4 iR; in vec4 iC; out vec2 vQ; out vec4 vC; out float vT; out vec3 vW; void main(){ vec2 q=position.xy; vQ=q*2.; vC=iC; vT=iR.w; float c=cos(iR.x),s=sin(iR.x); vec2 z=vec2(q.x*iR.y,q.y*iR.z); z=vec2(z.x*c-z.y*s,z.x*s+z.y*c)*iP.w; vW=iP.xyz+vec3(z,0.); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",wd=yn+Gi+cs+`in vec2 vQ; in vec4 vC; in float vT; in vec3 vW; out vec4 o; void main(){ float g=gap(); int t=int(vT+.5); if(g<(t==7||t==10||t==0?-.6:0.)) discard; int h=waveD()<0.?0:1; float r=length(vQ); vec3 c=vC.rgb; float a=0.,add=1.;
 if(t==0){ a=exp(-r*r*3.6)*(1.-smoothstep(.8,1.,r)); a*=clamp(g*.8+.6,0.,1.); }
 else if(t==12){ a=smoothstep(1.,.2,r); }
 else if(t<=4){ vec2 q=vQ; float d=1.; if(t==1){ d=length(vec2(q.x*(1.35+.5*q.y),q.y))-.86+.25*exp(-abs(q.x)*14.)*step(0.,q.y); } else if(t==2){ float an=atan(q.x,q.y); d=r-(.38+.5*pow(abs(cos(an*2.5)),.8)*(.75+.25*cos(an))); } else if(t==3){ d=abs(q.x)-(.48*(1.-q.y*q.y)); } else { d=r-.8+.12*vn(q*4.+vC.a*9.); } a=smoothstep(.08,-.08,d); add=0.; vec3 n=normalize(vec3(q*.5,1.)); c*=(ambient(n,h)+H[h].sunCol*.42+H[h].backCol*.5)*(t==4?.95:.85+.3*q.y); for(int i=0;i<LN;i++){ vec3 l=LP[i].xyz-vW; float r2=dot(l,l); float at=max(0.,1.-r2/(LP[i].w*LP[i].w)); c+=vC.rgb*LC[i]*at*at/(r2+.6)*.5*(.2+.8*H[h].night); } c=fogged(c,vW,h); }
 else if(t==5){ a=smoothstep(1.,0.,abs(vQ.x))*smoothstep(1.,.3,abs(vQ.y)); add=.35; c*=ambient(vec3(0,0,1),h)*1.5+H[h].sunCol*.15; }
 else if(t==6){ float k=max(0.,1.-abs(vQ.x)*14.)*max(0.,1.-abs(vQ.y))+max(0.,1.-abs(vQ.y)*14.)*max(0.,1.-abs(vQ.x)); a=k+exp(-r*r*22.); }
 else if(t==8){ a=exp(-pow((r-.8)*14.,2.)); }
 else if(t==7||t==10){ float n=fbm(vQ*1.5+vC.a*31.+vW.xy*.25+vec2(uTime*.05,-uTime*(t==10?.25:.03))); float d=1.-r+(n-.5)*.9; a=smoothstep(.12,.62,d); vec3 nn=normalize(vec3(vQ+(vec2(vn(vQ*3.+vC.a*17.),vn(vQ*3.+vC.a*17.+5.))-.5)*1.1,sqrt(max(.05,1.-r*r)))); float nl=dot(nn,H[h].sunDir)*.5+.5; c*=ambient(nn,h)*.95+H[h].sunCol*nl*nl*.42+H[h].backCol*pow(clamp(1.-nn.z,0.,1.),2.)*.5; for(int i=0;i<LN;i++){ vec3 l=LP[i].xyz-vW; float r2=dot(l,l); float at=max(0.,1.-r2/(LP[i].w*LP[i].w)); c+=vC.rgb*LC[i]*at*at/(r2+.8)*(.5+.5*dot(nn,normalize(l)))*.55*(.2+.8*H[h].night); } a*=clamp(g*1.4+.7,0.,1.); add=0.; c=fogged(c,vW,h); if(t==7) a*=1.; }
 else if(t==9){ vec2 q=vQ; float w=sin(uTime*9.+vC.a*40.)*.5; float y=abs(q.x)*w-.15*q.x*q.x; a=smoothstep(.13*(1.-abs(q.x))+.03,.0,abs(q.y-y))*step(abs(q.x),1.); add=0.; c*=ambient(vec3(0,0,1),h)*.35; c=fogged(c,vW,h); }
 else if(t==11){ vec2 q=vQ; q.x=abs(q.x)/max(.15,abs(sin(uTime*13.+vC.a*50.))); float d=min(length((q-vec2(.42,.32))*vec2(1.2,1.4))-.42,length((q-vec2(.34,-.36))*vec2(1.5,1.4))-.36); a=smoothstep(.05,-.05,d); add=0.; c*=mix(1.,.25,smoothstep(-.16,-.02,d)); c*=ambient(vec3(0,0,1),h)+H[h].sunCol*.4; }
 float al=(t==7||t==10||t==9||t==11||t==4)?(t==10?vC.a:1.):vC.a; if(t==7) al=fract(vC.a*8.)>-1.?1.:1.; a*=al; if(a<.002) discard; o=vec4(c*a,a*(1.-add)); }`,Td=yn+"in vec3 vW; out vec4 o; uniform vec3 uEye; uniform float uX, uCalm; void main(){ float t=uTime*mix(1.,.15,uCalm); vec2 p=vW.xy; float n=fbm(vec2(p.y*.35,t*.55))*3.6+fbm(vec2(p.y*1.4+3.,p.x*.6-t*1.6))*2.1; float d=uX+1.9-n-p.x; float ins=smoothstep(0.,.8,d); float sm=fbm(vec2(p.x*.26+t*.7,p.y*.38-t*.2)); float s2=fbm(p*.9+vec2(-t*.5,t*.3)+sm*2.); vec3 c=mix(vec3(.004,.002,.012),vec3(.12,.045,.26),sm*sm*exp(-d*.12)+s2*s2*.22*exp(-d*.3)); float seam=exp(-abs(d-.2)*2.9); c+=vec3(2.4,1.0,.24)*seam*(.7+.8*s2)+vec3(.6,.22,1.2)*exp(-abs(d-.9)*1.1)*.5; float a=max(ins*.99,seam*.8); o=vec4(c*a,a); }",Ad=yn+Gi+`in vec2 vUv; out vec4 o; uniform highp sampler2D tDepth; uniform vec2 uNF; uniform vec4 uFr; uniform float uHorizon,uAspect,uAO,uShaft; uniform sampler2D tScene; uniform vec2 uPx;
float ld(float d){ float z=d*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
vec3 wp(vec2 u,float z){ return uEye+vec3(mix(uFr.x,uFr.y,u.x)*z,mix(uFr.z,uFr.w,u.y)*z,-z); }
void main(){ float d0=texture(tDepth,vUv).r; float z=ld(d0); vec3 P0=wp(vUv,z); float ao=1.;
 if(uAO>0.&&z<130.){ vec3 a=wp(vUv+vec2(uPx.x,0.),ld(texture(tDepth,vUv+vec2(uPx.x,0.)).r))-P0,b=P0-wp(vUv-vec2(uPx.x,0.),ld(texture(tDepth,vUv-vec2(uPx.x,0.)).r)); vec3 e=wp(vUv+vec2(0.,uPx.y),ld(texture(tDepth,vUv+vec2(0.,uPx.y)).r))-P0,f=P0-wp(vUv-vec2(0.,uPx.y),ld(texture(tDepth,vUv-vec2(0.,uPx.y)).r)); vec3 dx=abs(a.z)<abs(b.z)?a:b, dy=abs(e.z)<abs(f.z)?e:f; vec3 n=normalize(cross(dx,dy)); float R=.95+z*.006; float rp=R/(z*(uFr.w-uFr.z)); float an=h21(gl_FragCoord.xy)*6.283; float s=0.; for(int i=0;i<11;i++){ float k=(float(i)+.6)/11.; float r=k*rp; an+=2.399; vec2 u=vUv+vec2(cos(an)/uAspect,sin(an))*r; vec3 v=wp(u,ld(texture(tDepth,u).r))-P0; float l2=dot(v,v); s+=max(0.,dot(v,n)-.02*z*.05)/(l2+.05)*step(l2,R*R*2.2)*.5; } ao=clamp(1.-s*uAO*2./11.*1.6,0.,1.); ao=mix(ao,1.,smoothstep(60.,130.,z)); }
 int h=waveD()<0.?0:1; vec3 c=vec3(0.); vec3 rd=P0-uEye; float T=length(rd); rd/=T; for(int i=0;i<LN;i++){ vec3 q=LP[i].xyz-uEye; float b=dot(q,rd); float d2=max(dot(q,q)-b*b,.02); float R=LP[i].w; if(d2>R*R) continue; float dd=sqrt(d2+.03); float s=(atan((T-b)/dd)+atan(b/dd))/dd; float fade=1.-sqrt(d2)/R; c+=LC[i]*s*fade*fade*.0095; } c*=mix(.10,1.,H[h].night);
 if(uShaft>0.){ vec2 sp=vec2(H[h].sunP.x/uAspect+.5,H[h].sunP.y+uHorizon); float day=1.-H[h].night; if(H[h].night>.5) sp=vec2(H[h].moonP.x/uAspect+.5,H[h].moonP.y+uHorizon); vec2 dl=(sp-vUv)/20.; vec2 u=vUv+dl*h21(gl_FragCoord.xy); float s=0.,w=1.; for(int i=0;i<20;i++){ if(u.x>0.&&u.x<1.&&u.y<1.&&u.y>0.){ float k=step(.99995,texture(tDepth,u).r); s+=k*w*min(1.,dot(texture(tScene,u).rgb,vec3(.33))*.55);} w*=.955; u+=dl; } s/=20.; float fall=exp(-length((vUv-sp)*vec2(uAspect,1.))*1.5); c+=H[h].backCol*s*fall*mix(.42,.30,H[h].night)*uShaft; }
 o=vec4(c,ao); }`,Ed=yn+"in vec2 vUv; out vec4 o; uniform sampler2D tScene,tHalo; uniform vec2 uPx; void main(){ vec3 c=texture(tScene,vUv).rgb; vec4 s=vec4(0.); for(int i=-1;i<2;i++)for(int j=-1;j<2;j++) s+=texture(tHalo,vUv+vec2(i,j)*uPx*1.2); s/=9.; o=vec4(min(c,60.)*mix(1.,s.a,.92)+s.rgb,1.); }",Rd="in vec2 vUv; out vec4 o; uniform sampler2D tScene; uniform vec2 uPx; uniform float uFirst; vec3 s(vec2 u){ vec3 c=texture(tScene,u).rgb; return uFirst>.5?c/(1.+max(c.r,max(c.g,c.b))*.35):c; } void main(){ vec2 p=uPx; vec3 c=s(vUv)*.125+(s(vUv+p*vec2(-1,-1))+s(vUv+p*vec2(1,-1))+s(vUv+p*vec2(-1,1))+s(vUv+p))*.125+(s(vUv+p*vec2(-2,0))+s(vUv+p*vec2(2,0))+s(vUv+p*vec2(0,2))+s(vUv+p*vec2(0,-2)))*.0625+(s(vUv+p*vec2(-2,-2))+s(vUv+p*vec2(2,-2))+s(vUv+p*vec2(-2,2))+s(vUv+p*2.))*.03125; o=vec4(max(c,0.),1.); }",Cd="in vec2 vUv; out vec4 o; uniform sampler2D tScene,tLow; uniform vec2 uPx; uniform float uK; void main(){ vec2 p=uPx; vec3 c=texture(tLow,vUv).rgb*4.+(texture(tLow,vUv+vec2(p.x,0)).rgb+texture(tLow,vUv-vec2(p.x,0)).rgb+texture(tLow,vUv+vec2(0,p.y)).rgb+texture(tLow,vUv-vec2(0,p.y)).rgb)*2.+texture(tLow,vUv+p).rgb+texture(tLow,vUv-p).rgb+texture(tLow,vUv+vec2(p.x,-p.y)).rgb+texture(tLow,vUv+vec2(-p.x,p.y)).rgb; o=vec4(mix(texture(tScene,vUv).rgb,c/16.,uK),1.); }",Pd=yn+`in vec2 vUv; out vec4 o; uniform sampler2D tScene,tBloom,tSmall; uniform highp sampler2D tDepth; uniform vec2 uNF,uPx; uniform vec4 uGr; uniform vec3 uEdge; uniform float uRew,uFocus,uVig,uBloom,uShk,uSharp;
float ld(float d){ float z=d*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); }
vec3 aces(vec3 c){ c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081; c=a/b; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
void main(){ vec2 u=vUv; float w=waveD(); vec2 q=gl_FragCoord.xy/uRes.y-uWave.xy; float ring=0.;
 if(uWave.w>.5){ vec2 dir=uWave.w>1.5?uLine:normalize(q+1e-5); ring=exp(-abs(w)*(uWave.w>1.5?60.:26.)); u-=dir*ring*.016*uShk*sign(w)*vec2(uRes.y/uRes.x,1.); }
 if(uRew>0.){ float t=floor(uTime*18.); u.x+=(vn(vec2(vUv.y*36.,t))-.5)*.006*uRew*step(.72,vn(vec2(vUv.y*7.,t*.7))); }
 vec3 c=texture(tScene,u).rgb; vec3 n=(texture(tScene,u+vec2(uPx.x,0.)).rgb+texture(tScene,u-vec2(uPx.x,0.)).rgb+texture(tScene,u+vec2(0.,uPx.y)).rgb+texture(tScene,u-vec2(0.,uPx.y)).rgb)*.25; vec3 lo=min(c,n)*.6,hi=max(c,n)*1.4+.02; float z=ld(texture(tDepth,u).r); float coc=smoothstep(uFocus+14.,uFocus+130.,z)*.85; vec3 sh=clamp(c+(c-n)*uSharp,lo,hi);
 vec3 sm=texture(tSmall,u).rgb; sm=sm/(1.-min(max(sm.r,max(sm.g,sm.b))*.35,.92)); c=mix(sh,mix(n,sm,.55),coc*.62);
 vec3 bl=texture(tBloom,u).rgb; c+=bl*uBloom;
 if(uWave.w>.5){ float line=exp(-abs(w)*(uWave.w>1.5?330.:130.)),gl=exp(-abs(w)*(uWave.w>1.5?34.:17.))*(uWave.w>1.5?.6:1.); float fl=.55+.75*vn(vec2(atan(q.y,q.x)*24.,uTime*6.))*1.; c+=uEdge*(line*2.6+gl*.42*fl)*uShk; }
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uGr.x); c*=uGr.y;
 if(uRew>0.){ c=mix(c,vec3(l)*vec3(.62,.82,1.25)*uGr.y*1.1,uRew*.62); }
 c=aces(c*1.05); c=pow(c,vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.32); vec2 v=vUv-.5; c*=1.-uVig*smoothstep(.25,.95,length(v*vec2(1.15,1.)));
 c+=(h21(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.018; o=vec4(c,1.); }`;var Vi=n=>{let t=n*2654435761>>>0||1;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},be=(n,t,e=0)=>{let i=Math.imul(n|0,73856093)^Math.imul(t|0,19349663)^Math.imul(e|0,83492791)^1540483477;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Id=n=>n*n*(3-2*n),Zl=(n,t)=>(n%t+t)%t,qt=(n,t,e)=>n+(t-n)*e,ve=(n,t=0,e=1)=>n<t?t:n>e?e:n,re=(n,t,e)=>{let i=ve((e-n)/(t-n));return i*i*(3-2*i)};function Hi(n,t,e=0,i=0){let s=Math.floor(n),r=Math.floor(t),a=Id(n-s),o=Id(t-r),l=e?Zl(s,e):s,c=e?Zl(s+1,e):s+1;return qt(qt(be(l,r,i),be(c,r,i),a),qt(be(l,r+1,i),be(c,r+1,i),a),o)}function Fe(n,t,e=4,i=0,s=0){let r=.5,a=0,o=0;for(let l=0;l<e;l++)a+=r*Hi(n,t,i,s+l*17),o+=r,r*=.5,n*=2,t*=2,i*=2;return a/o}var Bh=n=>{let t=new he(n);return[t.r,t.g,t.b]},Re=(n,t)=>Array.isArray(t)?[n[0]*t[0],n[1]*t[1],n[2]*t[2]]:[n[0]*t,n[1]*t,n[2]*t],Ze=1,_e=2,Xn=4,Ke=8,Mn=16,Jl=32,Kl=64,hs=128,Nd=255,ln={names:[],id(n){if(n==null)return Nd;let t=this.names.indexOf(n);return t<0&&(t=this.names.length,this.names.push(n)),t},reset(){this.names=[]}},Oh={};async function Dd(n){let[t,e]=await Promise.all([fetch(n+"kit.json").then(i=>i.json()),fetch(n+"kit.bin").then(i=>i.arrayBuffer())]);for(let i of t)Oh[i.name]={cell:i.cell,parts:i.parts.map(s=>({m:s.m,n:s.n,s:s.s/32767,us:s.u/32767,pos:new Int16Array(e,s.o[0],s.n*3),nor:new Int8Array(e,s.o[1],s.n*4),uv:new Int16Array(e,s.o[2],s.n*2),idx:s.i32?new Uint32Array(e,s.o[3],s.ni):new Uint16Array(e,s.o[3],s.ni)}))}}var Ld=()=>new le,Ei=new W,$S=new Zt,W_=new xn,X_=new Kn,$t=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[],this.k=0,this.M=Ld(),this.st=[],this.N=new Zt,this.mat()}mat(t={}){return this.l=t.l===void 0?Nd:typeof t.l=="string"?ln.id(t.l):t.l,this.t=t.t||[1,1,1],this.r=t.r===void 0?.8:t.r,this.f=t.f||0,this.s=t.s||.5,this.b=t.b||0,this.l2=t.l2?ln.id(t.l2):0,this.e=t.e||0,this.sw=t.sw||0,this}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.M.clone());let l=Array.isArray(r)?Ei.set(...r):Ei.set(r,r,r);return this.M.multiply(Ld().compose(new W(t,e,i),W_.setFromEuler(X_.set(a,s,o,"YXZ")),l.clone())),this.N.getNormalMatrix(this.M),this}pop(){return this.M=this.st.pop(),this.N.getNormalMatrix(this.M),this}v(t,e,i,s,r,a,o=0,l=0,c,u){Ei.set(t,e,i).applyMatrix4(this.M),this.p.push(Ei.x,Ei.y,Ei.z),Ei.set(s,r,a).applyMatrix3(this.N).normalize(),this.n.push(Ei.x,Ei.y,Ei.z),this.f&Ze?this.u.push(o,l):this.u.push(this.s,u===void 0?this.b:u);let f=c||this.t;return this.c.push(ve(f[0]*.5),ve(f[1]*.5),ve(f[2]*.5),this.e),this.m.push(this.l,this.f,this.r*255,this.f&Ze?this.sw*255*(typeof this.swf=="function"?this.swf(e):1):this.l2),this.k++}tri(t,e,i){this.i.push(t,e,i)}quad(t,e,i,s){this.i.push(t,e,i,t,i,s)}box(t,e,i,s=.04,r=0){s=Math.min(s,t*.45,e*.45,i*.45);let a=t/2,o=e/2,l=i/2,c=r+o,u=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],f=[a,o,l],d={};for(let h of u){let m=h.findIndex(C=>C),x=(m+1)%3,p=(m+2)%3,g=h[m],M=[];for(let[C,w]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let T=[0,0,0];T[m]=g*f[m],T[x]=C*(f[x]-s),T[p]=w*(f[p]-s),M.push(this.v(T[0],T[1]+c,T[2],...h)),d[m+""+g+C+w]=M[M.length-1]}g>0?this.quad(...M):this.quad(M[0],M[3],M[2],M[1])}if(s>0){let h=(m,x,p)=>{let g=(m+1)%3,M=(m+2)%3;return d[m+""+x+p[g]+p[M]]};for(let m=0;m<3;m++){let x=(m+1)%3,p=(m+2)%3;for(let g of[-1,1])for(let M of[-1,1]){let C=[0,0,0],w=[0,0,0];C[x]=w[x]=g,C[p]=w[p]=M,C[m]=-1,w[m]=1;let T=h(x,g,C),E=h(x,g,w),v=h(p,M,w),b=h(p,M,C);g*M>0?this.quad(T,b,v,E):this.quad(T,E,v,b),this.fix(6)}}for(let m of[-1,1])for(let x of[-1,1])for(let p of[-1,1]){let g=[m,x,p];this.tri(h(0,m,g),h(1,x,g),h(2,p,g)),this.fix(3)}}return this}fix(t){for(let e=this.i.length-t;e<this.i.length;e+=3){let[i,s,r]=[this.i[e],this.i[e+1],this.i[e+2]],a=this.p,o=a[s*3]-a[i*3],l=a[s*3+1]-a[i*3+1],c=a[s*3+2]-a[i*3+2],u=a[r*3]-a[i*3],f=a[r*3+1]-a[i*3+1],d=a[r*3+2]-a[i*3+2],h=this.n,m=h[i*3]+h[s*3]+h[r*3],x=h[i*3+1]+h[s*3+1]+h[r*3+1],p=h[i*3+2]+h[s*3+2]+h[r*3+2];(l*d-c*f)*m+(c*u-o*d)*x+(o*f-l*u)*p<0&&(this.i[e+1]=r,this.i[e+2]=s)}}lathe(t,e=16,i,s=[1,1],r=Math.PI*2,a){let o=[],l=t.length,c=0,u=[0];for(let d=1;d<l;d++)c+=Math.hypot(t[d][0]-t[d-1][0],t[d][1]-t[d-1][1]),u.push(c);let f=(d,h)=>{let m=d/e*r,x=t[h][0]*(i?i(m,t[h][1],h):1);return[Math.sin(m)*x,t[h][1],Math.cos(m)*x]};for(let d=0;d<l;d++){let h=[];for(let m=0;m<=e;m++){let x=f(m,d),p=m/e*r,g=Math.max(0,d-1),M=Math.min(l-1,d+1),C=t[M][0]-t[g][0],T=t[M][1]-t[g][1],E=-C,v=Math.hypot(T,E)||1,b=[Math.sin(p)*T/v,E/v,Math.cos(p)*T/v];if(i){let G=f(m+.35,d),D=f(m-.35,d),F=G[0]-D[0],X=G[2]-D[2],_=f(m,M),R=f(m,g),I=_[0]-R[0],N=_[1]-R[1],L=_[2]-R[2],B=0*L-X*N,O=X*I-F*L,H=F*N,j=Math.hypot(B,O,H);if(j>1e-6){let rt=B*b[0]+O*b[1]+H*b[2]<0?-1:1;b=[rt*B/j,rt*O/j,rt*H/j]}}h.push(this.v(x[0],x[1],x[2],...b,m/e*s[0],c?u[d]/c*s[1]:0,a&&a(t[d][1],p)))}o.push(h)}for(let d=0;d<l-1;d++)for(let h=0;h<e;h++)this.quad(o[d][h],o[d][h+1],o[d+1][h+1],o[d+1][h]),this.fix(6);return this}cyl(t,e,i,s=12,r=0,a=1){let o=[];return a&&o.push([0,r],[t*.96,r]),o.push([t,r+Math.min(.02,i*.1)],[e,r+i-Math.min(.02,i*.1)]),a&&o.push([e*.96,r+i],[0,r+i]),this.lathe(o,s)}ball(t,e=14,i=0,s=1,r){let a=[],o=Math.max(5,e>>1);for(let l=0;l<=o;l++){let c=-Math.PI/2+l/o*Math.PI;a.push([Math.cos(c)*t,i+Math.sin(c)*t*s])}return this.lathe(a,e,r)}tube(t,e,i=6,s=1){let r=typeof e=="function"?e:()=>e,a=t.length,o=[],l=[0,0,1],c=0;for(let u=0;u<a;u++){let f=t[Math.max(0,u-1)],d=t[Math.min(a-1,u+1)],h=[d[0]-f[0],d[1]-f[1],d[2]-f[2]],m=Math.hypot(...h)||1;h=h.map(w=>w/m),u&&(c+=Math.hypot(t[u][0]-t[u-1][0],t[u][1]-t[u-1][1],t[u][2]-t[u-1][2])),Math.abs(h[0]*l[0]+h[1]*l[1]+h[2]*l[2])>.95&&(l=[1,0,0]);let x=[h[1]*l[2]-h[2]*l[1],h[2]*l[0]-h[0]*l[2],h[0]*l[1]-h[1]*l[0]],p=Math.hypot(...x)||1;x=x.map(w=>w/p);let g=[x[1]*h[2]-x[2]*h[1],x[2]*h[0]-x[0]*h[2],x[0]*h[1]-x[1]*h[0]];l=g;let M=r(u/(a-1)),C=[];for(let w=0;w<=i;w++){let T=w/i*Math.PI*2,E=Math.cos(T),v=Math.sin(T),b=[x[0]*E+g[0]*v,x[1]*E+g[1]*v,x[2]*E+g[2]*v];C.push(this.v(t[u][0]+b[0]*M,t[u][1]+b[1]*M,t[u][2]+b[2]*M,...b,w/i,c*s))}o.push(C)}for(let u=0;u<a-1;u++)for(let f=0;f<i;f++)this.quad(o[u][f],o[u][f+1],o[u+1][f+1],o[u+1][f]),this.fix(6);return this}torus(t,e,i=28,s=8,r=Math.PI*2,a=0){let o=[];for(let l=0;l<=i;l++){let c=a+l/i*r;o.push([Math.cos(c)*t,Math.sin(c)*t,0])}return this.tube(o,e,s)}card(t,e,i=0,s=.35,r=.94,a=0,o=0,l=1,c=1,u=0,f=1){let d;for(let h=0;h<=f;h++){let m=h/f,x=u*m*m,p=e*m,g=this.v(-t/2,p,x,i,s,r,a,qt(c,o,m)),M=this.v(t/2,p,x,i,s,r,l,qt(c,o,m));d&&this.quad(d[0],d[1],M,g),d=[g,M]}return this}slab(t,e,i=0){let s=new cr(t.map(a=>new pt(a[0],a[1]))),r=new ca(s,{depth:e,bevelEnabled:i>0,bevelSize:i,bevelThickness:i,bevelSegments:1,curveSegments:6});return r.translate(0,0,-e/2),this.geom(r)}geom(t){let e=t.index?t.toNonIndexed():t,i=e.attributes.position.array,s=e.attributes.normal.array;for(let r=0;r<i.length;r+=9){let a=[];for(let o=0;o<9;o+=3)a.push(this.v(i[r+o],i[r+o+1],i[r+o+2],s[r+o],s[r+o+1],s[r+o+2]));this.tri(...a)}return this}shard(t,e,i=.35,s=6){let r=(u,f)=>[...Array(s)].map((d,h)=>{let m=h/s*6.2832;return[Math.cos(m)*t*f,u,Math.sin(m)*t*f]}),a=r(0,.8),o=r(e*(1-i),1),l=[t*.15,e,t*.1],c=(...u)=>{let f=u[1].map((p,g)=>p-u[0][g]),d=u[2].map((p,g)=>p-u[0][g]),h=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]],m=u[0];h[0]*m[0]+h[2]*m[2]<0&&(h=h.map(p=>-p));let x=u.map(p=>this.v(...p,...h));x.length===4?(this.quad(...x),this.fix(6)):(this.tri(...x),this.fix(3))};for(let u=0;u<s;u++){let f=(u+1)%s;c(a[u],a[f],o[f],o[u]),c(o[u],o[f],l)}return this}scan(t,e=-1,i={}){let s=Oh[t];if(!s)return this;let r=i.s||1,[a,o,l]=s.cell,c=[this.l,this.f,this.sw];this.l=ln.id(a),this.f=Ze|(i.f||0),this.sw=i.sw||0;let u=i.h||1;return this.swf=this.sw?f=>ve(f/u):null,s.parts.forEach((f,d)=>{if(e>=0&&d!==e)return;let h=this.k;for(let m=0;m<f.n;m++)this.v(f.pos[m*3]*f.s*r,f.pos[m*3+1]*f.s*r,f.pos[m*3+2]*f.s*r,f.nor[m*4],f.nor[m*4+1],f.nor[m*4+2],(o+ve(Zl(f.uv[m*2]*f.us,1.0001),.002,.998))*.5,(l+ve(1-Zl(f.uv[m*2+1]*f.us,1.0001),.002,.998))*.5);for(let m of f.idx)this.i.push(m+h)}),[this.l,this.f,this.sw]=c,this.swf=null,this}tree(t,e={}){let i=Oh[t],s=e.s||1,r=[this.l,this.f,this.sw,this.t,this.r];return i.parts.forEach(a=>{let o=a.m==="leaf";if(o&&!e.leaf)return;this.l=ln.id(o?e.leaf:e.bark||"bark_oak"),this.f=Ze|(o?Xn|Ke:0),this.t=o?e.t||[1,1,1]:e.bt||[1,1,1],this.r=o?.75:.95;let l=e.H||9;this.sw=e.sw===void 0?.8:e.sw,this.swf=f=>ve(f/l)**1.5;let c=this.k,u=this.t;for(let f=0;f<a.n;f++){let d=a.pos[f*3]*a.s,h=a.pos[f*3+1]*a.s,m=a.pos[f*3+2]*a.s,x=a.nor[f*4],p=a.nor[f*4+1],g=a.nor[f*4+2],M;if(o){let C=l*.62,w=Math.hypot(d,(h-C)*.8,m)||1;x=x/127*.35+d/w,p=p/127*.3+(h-C)*.8/w+.25,g=g/127*.35+m/w;let T=.5+.62*ve(w/(l*.42))*(.8+.2*ve(h/l));M=[u[0]*T,u[1]*T,u[2]*T]}this.v(d*s,h*s,m*s,x,p,g,a.uv[f*2]*a.us,1-a.uv[f*2+1]*a.us,M)}for(let f of a.idx)this.i.push(f+c)}),[this.l,this.f,this.sw,this.t,this.r]=r,this.swf=null,this}rough(t,e,i,s,r=0){let a=this.p,o=new Map,l=[];for(let c=t;c<this.k;c++){let u=a[c*3],f=a[c*3+1],d=a[c*3+2],h=Math.round(u*50)+","+Math.round(f*50)+","+Math.round(d*50),m=o.get(h);if(!m){let x=g=>Fe(u*s+50+g+r,f*s+50+d*s*.73,4)-.5,p=g=>Fe(d*s+70+g,f*s*.9+u*s*.4+30,4)-.5;m={x:u+(x(0)+p(3))*i,y:f+(x(9)+p(6))*i*.6,z:d+(x(17)+p(12))*i,n:[0,0,0]},o.set(h,m)}l.push(m),a[c*3]=m.x,a[c*3+1]=m.y,a[c*3+2]=m.z}for(let c=e;c<this.i.length;c+=3){let[u,f,d]=[l[this.i[c]-t],l[this.i[c+1]-t],l[this.i[c+2]-t]];if(!u||!f||!d)continue;let h=f.x-u.x,m=f.y-u.y,x=f.z-u.z,p=d.x-u.x,g=d.y-u.y,M=d.z-u.z,C=m*M-x*g,w=x*p-h*M,T=h*g-m*p,E=this.i[c];C*this.n[E*3]+w*this.n[E*3+1]+T*this.n[E*3+2]<0&&(C=-C,w=-w,T=-T);for(let v of[u,f,d])v.n[0]+=C,v.n[1]+=w,v.n[2]+=T}for(let c=t;c<this.k;c++){let u=l[c-t].n,f=Math.hypot(...u)||1;this.n[c*3]=u[0]/f,this.n[c*3+1]=u[1]/f,this.n[c*3+2]=u[2]/f}return this}geo(){let t=new vn;t.setAttribute("position",new ze(new Float32Array(this.p),3));let e=new Int8Array(this.k*4);for(let s=0;s<this.k;s++)e[s*4]=this.n[s*3]*127,e[s*4+1]=this.n[s*3+1]*127,e[s*4+2]=this.n[s*3+2]*127;let i=new Zr(e,4);return t.setAttribute("normal",new Jr(i,3,0,!0)),t.setAttribute("uv",new ze(new Float32Array(this.u),2)),t.setAttribute("aCol",new ze(new Uint8Array(this.c.map(s=>s*255)),4,!0)),t.setAttribute("aMat",new ze(new Uint8Array(this.m),4,!1)),t.setIndex(new ze(this.k<65536?new Uint16Array(this.i):new Uint32Array(this.i),1)),t.computeBoundingSphere(),t}};var Sn=Math.PI,bn=Sn*2,Ql={l:"concrete",s:.55,r:.95,t:[.8,.8,.78]};var Mr={l:"wood",s:.6,r:.9,t:[.8,.75,.7]},zh={l:"steel",s:.8,r:.6,f:_e,t:[.5,.5,.52]},Us={l:"gold",s:.7,r:.42,f:_e,t:[1.2,1.1,.9]};var Ud=(n,t,e,i,s,r,a=.5)=>{n.mat({t:s,r:.7,f:Ke});for(let o=0;o<t;o++){n.push(0,r,0,o/t*bn,1,a);let l=n.k;n.v(0,0,0,0,1,0),n.v(-i,.02,e*.55,0,1,.2,0,0,Re(s,1.15)),n.v(i,.02,e*.55,0,1,.2,0,0,Re(s,1.15)),n.v(0,.05,e,0,1,.3,0,0,Re(s,1.3)),n.quad(l,l+1,l+3,l+2),n.pop()}},kh=(n,t,e,i,s={})=>{let o=s.up||.25;n.mat({l:s.l||"rooftile",s:s.s||.5,t:s.t||[.5,.55,.55],r:.8});let l=(c,u,f,d)=>{let h=Math.abs(d*2/8-1),m=1-Math.pow(1-f,1.7),x=qt(t/2,t*(s.ridge||.22)/2,f),p=qt(e/2,s.gable?.04:e*.05,f);return[x,p,i*(f*.55+.45*f*f)+o*Math.pow(h,3)*(1-f)**2]};for(let[c,u]of[[0,1],[0,-1],[1,1],[1,-1]]){let f;for(let d=0;d<=5;d++){let h=d/5,m=[];for(let x=0;x<=8;x++){let[p,g,M]=l(0,0,h,x),C=x*2/8-1,w=c?[u*p,M,C*g]:[C*p,M,u*g],T=[c?u*.55:0,.8,c?0:u*.55];m.push(n.v(...w,...T))}if(f)for(let x=0;x<8;x++)n.quad(f[x],f[x+1],m[x+1],m[x]);f=m}}return n.mat({l:"wood",s:.6,t:s.under||[.5,.2,.14],r:.9}),n.box(t*.97,.06*i+.03,e*.97,.01,-.05*i),n.mat({l:s.l||"rooftile",s:.8,t:Re(s.t||[.5,.55,.55],.7),r:.7}),n.push(0,i,0,0,1,0,Sn/2),n.cyl(i*.07,i*.07,t*(s.ridge||.22)*1.12,8,-t*(s.ridge||.22)*.56),n.pop(),n},Gh=(n,t=3,e=3.2,i=[1.15,.2,.1])=>{let s={l:"plaster",s:.4,t:i,r:.55},r=t*.045;n.mat(s);for(let o of[-1,1])n.push(o*t*.36,0,0,0,1,0,o*.03),n.mat(s),n.cyl(r*1.1,r*.92,e*.95,14),n.mat({l:"concrete",t:[.12,.12,.13],s:1}),n.cyl(r*1.4,r*1.3,e*.07,14),n.pop();n.mat(s),n.box(t*.86,e*.055,r*1.3,.02,e*.72),n.box(r*1.3,e*.13,r*1.1,.01,e*.775);let a=14;for(let o=0;o<2;o++){n.mat(o?{l:"rooftile",t:[.13,.13,.15],s:.6,r:.5}:s);for(let l=0;l<a;l++){let c=l/a*2-1,u=(l+1)/a*2-1,f=t*(o?.62:.56),d=h=>e*(o?.965:.9)+Math.pow(Math.abs(h),2.4)*e*.075;n.push((c+u)/2*f,d((c+u)/2)+0,0,0,1,0,Math.atan2(d(u)-d(c),(u-c)*f)),n.box((u-c)*f*1.03,e*(o?.035:.07),r*(o?3.2:2.1),.005),n.pop()}}return n},Sr=(n,t=6,e=5,i={})=>{let s=0,r=i.wall||{l:"plaster",s:.3,t:[1.1,.95,.8],r:.9},a=i.post||{l:"wood",s:.5,t:[.85,.22,.12],r:.7};n.mat({...Ql,s:.3}),n.box(t*1.25,t*.14,t*1.25,.05,0),s=t*.14;for(let o=0;o<e;o++){let l=1-o/e*.5,c=t*.78*l,u=t*.36*(1-o*.05);n.mat(r),n.box(c,u,c,.02,s),n.mat(a);for(let f=-2;f<=2;f++)for(let d of[-1,1])n.push(f*c/4,s,d*c/2),n.box(c*.05,u,c*.05,.01),n.pop(),n.push(d*c/2,s,f*c/4),n.box(c*.05,u,c*.05,.01),n.pop();n.box(c*1.08,u*.09,c*1.08,.01,s+u*.82),n.box(c*1.16,u*.06,c*1.16,.01,s+u*.24),n.mat({t:[1.5,.82,.32],e:.55,f:Mn,r:.8});for(let f of[-1,0,1])n.push(f*c/4+0+c/8*(f===0?1:f>0?0:2),s+u*.36,c/2+.012*t),n.box(c*.15,u*.42,.02,0),n.pop();n.push(0,s+u,0),kh(n,c*1.72,c*1.72,u*.55,{up:u*.22,ridge:o===e-1?.06:.55,t:i.roof,under:i.under,s:.35}),n.pop(),s+=u*1.22}n.mat(Us),n.push(0,s+t*.05,0),n.cyl(t*.02,t*.008,t*.55,8);for(let o=0;o<6;o++)n.push(0,t*(.08+o*.06),0,0,1,Sn/2)&&n.torus(t*(.055-o*.006),t*.008,14,5)&&n.pop();return n.pop(),n},q_=(n,t=1)=>{n.push(0,0,0,0,t),n.mat(zh),n.lathe([[0,0],[.17,0],[.17,.06],[.1,.1],[.075,.22],[.05,.3],[.042,1.2],[.06,1.24],[.04,1.28],[.05,1.34],[0,1.34]],12);for(let e of[0,1,2,3])n.push(0,1.36,0,e*Sn/2+Sn/4),n.push(0,0,.1,0,1,.12),n.box(.016,.3,.016,.003),n.pop(),n.pop();return n.box(.2,.025,.2,.008,1.34),n.lathe([[.2,1.64],[.21,1.665],[.12,1.75],[.03,1.8],[.035,1.83],[0,1.88]],4,null,[1,1]),n.mat({t:[1.6,1.05,.5],e:.8,f:Mn,r:.3}),n.box(.15,.24,.15,.02,1.37),n.pop(),n},Vh=(n,t=Ql)=>{n.mat(t),n.lathe([[0,0],[.24,0],[.24,.08],[.16,.13],[.1,.18],[.09,.52],[.14,.58],[.23,.63],[.23,.68],[0,.68]],6),n.mat({t:[1.6,.95,.42],e:.75,f:Mn,r:.7}),n.box(.2,.19,.2,.01,.7),n.mat(t);for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(e*.12,.68,i*.12),n.box(.06,.23,.06,.01),n.pop();return n.lathe([[.1,.89],[.33,.88],[.35,.92],[.2,1.02],[.07,1.1],[.06,1.14],[.09,1.19],[.05,1.27],[0,1.3]],6),n},Ca=(n,t,e=Math.random,i)=>{let s=e()*6|0;n.push(0,-.06*t,0,e()*bn,[t,t*(.7+e()*.4),t]),i||s>3?n.scan(s%2?"rock_07":"namaqualand_boulder_05",-1,{s:s%2?4.2:.85}):n.scan("rock_moss_set_01",s,{s:.32}),n.pop()};var Pa=(n,t,e,i=7,s=1,r=.35)=>{n.mat({t:e,r:.12,f:hs,e:r});for(let a=0;a<i;a++){let o=a/i*bn+t()*.8,l=a?.35+t()*.5:1,c=a?.1+t()*.16:0;n.push(Math.cos(o)*c*s,-.05,Math.sin(o)*c*s,t()*6,1,a?Math.sin(o)*.55:.05,a?-Math.cos(o)*.55:.05),n.shard(.085*s*(.6+l*.5),s*l,.25+t()*.15),n.pop()}return n},$l=(n,t,e,i,s,r,a=[1.2,1.05,.85])=>{let o=(t()-.5)*.25;n.mat({l:"plaster",s:1/e,t:[1.25,1.12,.92],r:.8,e:r?.22:0,f:r?Mn:0});let l=[];for(let f=0;f<=7;f++){let d=f/7;l.push([o*e*d*d,e*.86*d,0])}n.tube(l,f=>e*.075*(1.35-1.1*f+f*f*.7),10),n.push(o*e,e*.82,0,t()*6,1,0,-o*.7),n.mat({t:a,r:.85,e:r?.5:0,f:r?Mn:0});let c=n.k,u=40;n.v(0,.02*e,0,0,-1,0);for(let f=0;f<=u;f++){let d=f/u*bn;n.v(Math.sin(d)*i*.97,-.02*e,Math.cos(d)*i*.97,0,-1,0,0,0,Re(a,f%2?.55:1.1)),f&&n.tri(c,c+f,c+f+1)}n.mat({l:"plaster",s:.9/Math.max(i,.3),t:Re(s,.82),r:.5,e:r?.13:0,f:r?Mn:0}),n.lathe([[i*.96,-.03*e],[i*1.02,0],[i*.98,i*.17],[i*.8,i*.42],[i*.5,i*.62],[i*.22,i*.7],[0,i*.72]],28,(f,d)=>1+.025*Math.sin(f*5+d*9)),n.mat({t:r?Re(s,1.8):[1.6,1.5,1.3],r:.9,e:r?.6:0,f:r?Mn:0});for(let f=0;f<15;f++){let d=t()*bn,h=.15+t()*.75,m=i*(.72-.62*h*h-.02),x=i*h*.97;n.push(Math.sin(d)*x,m,Math.cos(d)*x,d,1,h*1.05),n.ball(i*(.05+t()*.06),7,0,.35),n.pop()}return n.pop(),n},Hh=(n,t,e=2)=>{let i={l:"moss",s:.8,t:[.62,.85,.55],r:.8},s=(l,c)=>{n.mat(i);let u=l.length;n.tube(l,f=>c*Math.min(1,Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(f-.8)/.2),2)))+.02)*(.9+.1*Math.sin(f*9)),18),n.mat({t:[1.5,1.4,1.1],r:.9});for(let f=1;f<u-1;f++)for(let d=0;d<9;d++){let h=d/9*bn;n.push(l[f][0]+Math.cos(h)*c*.98,l[f][1],l[f][2]+Math.sin(h)*c*.98,-h,1,0,-1.2),n.box(.006,.07,.006,0),n.pop()}},r=e,a=[...Array(12)].map((l,c)=>[Math.sin(c*.4)*.02,c/11*r,0]);s(a,r*.1);let o=(l,c,u)=>{let f=[];for(let d=0;d<=9;d++){let h=d/9;f.push([l*r*(.08+.2*Math.min(1,h*2.4)),c+(h<.4?r*.03*h:u*(h-.36)),0])}s(f,r*.062)};return o(1,r*.42,r*.42),t()<.8&&o(-1,r*.56,r*.32),n},Wh=(n,t,e=5,i=13)=>{let s=(t()-.4)*e*.25,r=[];for(let a=0;a<=10;a++){let o=a/10;r.push([s*o*o,e*o,0])}n.mat({l:"bark_pine",f:Ze,t:[1,.9,.75],r:.95}),n.tube(r,a=>e*(.034-.014*a)*(1+.08*Math.sin(a*90)),9,.5);for(let a=0;a<i;a++){let o=a/i*bn+t()*.3,l=e*(.42+t()*.12),c=.25+t()*.9;n.mat({l:"leaf_palm",f:Ze|Xn|Ke,sw:.9,r:.6,t:[1.05,1,.8]}),n.push(s,e*.985,0,o);let u=6;for(let f of[-1,1]){let d;for(let h=0;h<=u;h++){let m=h/u,x=l*m*(1-.18*m*c),p=l*(.38*m-(.55+c*.45)*m*m),g=l*.17,M=n.v(0,p,x,f*.3,.9,.3,.5,1-m),C=n.v(f*g,p-g*.55,x,f*.6,.75,.2,f>0?.78:.22,1-m);d&&n.quad(d[0],d[1],C,M),d=[M,C]}}n.pop()}return n},Xh=(n,t,e=2.6,i=6,s=.35)=>{for(let r=0;r<i;r++){let a=(t()-.5)*s*2,o=(t()-.5)*s,l=e*(.65+t()*.5),c=.028+t()*.02,u=(t()-.5)*.3,f=[.55+t()*.35,.85,.32];n.mat({t:Re(f,.55),r:.35});let d=[],h=Math.ceil(l/.1);for(let m=0;m<=h;m++){let x=m/h;d.push([a+u*x*x*l*.3,l*x,o])}n.tube(d,m=>c*(1-m*.55)*(Math.round(m*h)%4?1:1.28),8);for(let m=0;m<8;m++){let x=.35+t()*.65;n.mat({l:"leaf_ash",f:Ze|Xn|Ke,sw:.9,t:[.85,1.15,.55]}),n.push(a+u*x*x*l*.3,l*x,o,t()*bn,.35+t()*.35,.5+t()),n.card(1,1.2),n.pop()}}return n},Fd=(n,t,e,i)=>{n.mat({l:"leaf_willow",f:Ze|Xn|Ke,sw:1,t:[1.05,1.15,.8]});for(let s=0;s<46;s++){let r=t()*bn,a=i*(.25+.75*Math.sqrt(t())),o=e*(.98-.3*(a/i)**2),l=Math.min(o-.3,e*(.42+t()*.35));n.push(Math.cos(r)*a,o-l,Math.sin(r)*a,t()*.9-.45),n.card(i*.55,l,Math.cos(r)*.6,.3,.8,t()<.5?0:.3,0,t()<.5?.6:1,1),n.pop()}return n},qh=(n,t,e=.2,i=16,s=Us,r=0)=>{n.mat(s);let a=[];for(let d=0;d<i;d++)for(let[h,m]of[[0,.88],[.18,.88],[.28,1],[.68,1],[.78,.88]]){let x=(d+h)/i*bn+r;a.push([Math.cos(x)*t*m,Math.sin(x)*t*m])}let o=a,l=n.k,c=o.length,u=t*.7,f=(d,h)=>{let m=n.k;for(let x=0;x<c;x++){let[p,g]=o[x],M=Math.hypot(p,g);n.v(p,g,d,0,0,h),n.v(p/M*u,g/M*u,d,0,0,h)}for(let x=0;x<c;x++){let p=(x+1)%c;n.quad(m+x*2,m+p*2,m+p*2+1,m+x*2+1)}};f(e/2,1),f(-e/2,-1);for(let d=0;d<c;d++){let[h,m]=o[d],[x,p]=o[(d+1)%c],g=p-m,M=h-x,C=[n.v(h,m,e/2,g,M,0),n.v(x,p,e/2,g,M,0),n.v(x,p,-e/2,g,M,0),n.v(h,m,-e/2,g,M,0)];n.quad(...C);let w=Math.hypot(h,m),T=Math.hypot(x,p),E=[n.v(h/w*u,m/w*u,e/2,-h,-m,0),n.v(x/T*u,p/T*u,e/2,-x,-p,0),n.v(x/T*u,p/T*u,-e/2,-x,-p,0),n.v(h/w*u,m/w*u,-e/2,-h,-m,0)];n.quad(...E)}for(let d=0;d<5;d++)n.push(0,0,0,0,1,0,d/5*bn+r),n.push(0,t*.12,0),n.box(t*.13,t*.62,e*.6,.01),n.pop(),n.pop();return n.push(0,0,0,0,1,Sn/2),n.cyl(t*.2,t*.2,e*1.5,18,-e*.75),n.mat(zh),n.cyl(t*.09,t*.09,e*2,12,-e),n.pop(),n},Y_=(n,t,e)=>{n.mat(Mr),n.cyl(.035,.03,1.75,8),n.push(0,1.6,0),n.box(.62,.04,.04,.01),n.pop(),n.mat({l:"cloth",s:1.2,t,r:.95,f:Ke});let i;for(let s=0;s<=9;s++){let r=s/9,a=1.58-r*1.05,o=.05+Math.sin(r*5)*.05*r,l=[];for(let c=0;c<=4;c++){let u=(c/4-.5)*.52,f=s===9?a-.12*Math.abs(c/2-1)+.06:a;l.push(n.v(u,f,o+Math.sin(c*1.7+s*.6)*.025,Math.sin(c*2+s*.6)*.35,.1,1))}if(i)for(let c=0;c<4;c++)n.quad(i[c],i[c+1],l[c+1],l[c]);i=l}n.mat({...Us}),n.push(0,1.2,.13),n.torus(.11,.012,20,5),n.pop()},Yh=(n,t,e=1)=>{n.push(0,0,0,(t()-.5)*.5,e),n.mat({...Ql}),n.box(.75,.12,.75,.02),n.push(0,.12,0,0,.72),n.mat({t:[1.15,1.12,1.05],r:.95}),n.scan("gothic_statue"),n.pop(),n.pop()},Z_=n=>{n.mat(Mr);for(let t of[-1,1])n.push(t*.38,0,0),n.box(.08,1.15,.1,.01),n.pop();n.box(1,.09,.12,.01,1.1),n.box(1.12,.05,.2,.01,1.2),n.mat({l:"copper",s:.8,r:.5,f:_e,t:[.9,.85,.7]}),n.push(0,.32,0),n.lathe([[0,.02],[.24,.02],[.25,0],[.27,.03],[.24,.1],[.2,.32],[.17,.5],[.1,.6],[.03,.63],[.03,.74],[0,.75]],22),n.pop()},J_=n=>{n.mat({...Ql,l:"marble"}),n.lathe([[0,0],[.32,0],[.32,.1],[.24,.14],[.13,.2],[.11,.55],[.2,.66],[.36,.7],[.36,.77],[0,.77]],24),n.mat(Us),n.push(0,.775,0,0,1,-Sn/2+Sn/2),n.lathe([[.29,0],[.31,.015],[.27,.015]],32),n.pop(),n.slab([[-.2,.78],[.14,.78],[.14,1.08]],.025,.004)},K_=(n,t)=>{n.push(0,0,0,(t()-.5)*.8),n.mat(Mr),n.box(.6,.6,.6,.012);for(let e of[0,.52])for(let i=0;i<4;i++)n.push(0,e,0,i*Sn/2),n.push(0,0,.305),n.box(.64,.08,.03,.008),n.pop(),n.push(.28,.08-e,.305),e||n.box(.08,.46,.03,.008),n.pop(),n.pop();n.pop()},$_=(n,t)=>{t()<.5?(n.push(0,0,0,0,3.6),n.scan("brass_vase_03"),n.pop()):(n.mat({l:"boulder",s:.7,t:[1,.62,.42],r:.8}),n.lathe([[0,0],[.13,0],[.15,.05],[.26,.28],[.27,.4],[.16,.58],[.12,.62],[.17,.68],[.16,.7],[.1,.64],[0,.5]],22))},Q_=(n,t,e,i)=>{let s=3+(t()*3|0);for(let r=0;r<s;r++){let a=(t()-.5)*.45,o=(t()-.5)*.3,l=.28+t()*.32,c=e[t()*e.length|0],u=(t()-.5)*.16;n.mat({t:[.16,.32,.08],r:.7,f:Ke}),n.tube([[a,0,o],[a+u*.3,l*.5,o],[a+u,l,o]],.009,5);for(let h=0;h<3;h++){n.push(a+u*.2,l*(.15+h*.2),o,t()*bn,1,.7);let m=n.k;n.v(0,0,0,0,1,0),n.v(-.025,0,.09,0,1,0),n.v(.025,0,.09,0,1,0),n.v(0,.03,.2,0,1,0),n.quad(m,m+1,m+3,m+2),n.pop()}n.push(a+u,l,o,t()*6,1,.35+t()*.3);let f=6+(t()*8|0),d=.075+t()*.035;Ud(n,f,d,d*.24,c,0,-.15),Ud(n,f,d*.8,d*.2,Re(c,.85),.008,-.4),n.mat({t:[1.3,.8,.12],r:.9}),n.ball(d*.26,8,.006,.6),n.pop()}n.scan("grass_medium_01",t()*8|0,{s:2.6,f:Xn|Ke,sw:.4,h:.4})},jl=(n,t,e=2,i={l:"marble",s:.5,t:[1,.95,1]})=>{n.mat(i),n.lathe([[0,0],[e*.13,0],[e*.13,e*.06],[e*.1,e*.09],[e*.085,e*.5],[e*.105,e*.53],[e*.105,e*.57],[e*.07,e*.6],[e*.015,e*.97],[0,e]],8);for(let s=0;s<4;s++)n.push(0,0,0,s*Sn/2+Sn/4),n.push(0,e*.52,e*.1),n.lathe([[e*.02,0],[e*.02,e*.06],[0,e*.17]],6),n.pop(),n.pop();n.mat({t:[1.5,.9,.45],e:.42,f:Mn});for(let s=0;s<12;s++)n.push(0,e*(.16+(s>>2)*.13),0,s*Sn/2),n.push(0,0,e*.0885),n.box(e*.016,e*.05,e*.012,.002),n.pop(),n.pop();n.mat(Us),n.push(0,e,0),n.ball(e*.02,8,0),n.pop()},j_=n=>{let t={l:"snow",s:.6,t:[1.05,1.05,1.08],r:1};n.mat(t);let e=(i,s)=>1+.03*Math.sin(i*3+s*8)+.02*Math.sin(i*7);n.ball(.32,20,.27,.95,e),n.ball(.23,18,.73,.95,e),n.ball(.16,16,1.06,1,e),n.mat({t:[.04,.04,.045],r:.9});for(let[i,s,r]of[[-.055,1.1,.145],[.055,1.1,.145],[0,.8,.225],[0,.68,.228]])n.push(i,s,r),n.ball(.02,7),n.pop();n.mat({t:[1.3,.42,.06],r:.7}),n.push(0,1.05,.14,0,1,Sn/2),n.cyl(.024,.003,.2,8,0,0),n.pop(),n.mat({l:"cloth",s:2,t:[.9,.12,.1]}),n.push(0,.92,0,0,1,Sn/2),n.torus(.15,.035,20,7),n.pop(),n.push(.1,.62,.15,0,1,0,.1),n.box(.07,.28,.03,.01),n.pop(),n.mat({l:"bark_oak",f:Ze,r:1});for(let i of[-1,1])n.tube([[i*.2,.78,0],[i*.42,.92,.02],[i*.56,1.05,0]],.013,5)},Zh=(n,t,e=1,i=6)=>{n.mat({l:"ice",s:.5,t:[.75,.98,1.2],r:.1,f:hs,e:.12});for(let s=0;s<i;s++){let r=s/i*bn+t(),a=s?.4+t()*.5:1;n.push(Math.cos(r)*.16*e*(s?1:0),-.06,Math.sin(r)*.1*e,t()*6,1,Math.sin(r)*.35,-Math.cos(r)*.35),n.shard(.1*e*(.5+a*.5),e*a,.55,5),n.pop()}},t1=(n,t)=>{n.mat(Mr),n.cyl(.03,.026,1.5,7),n.push(.16,1.44,0),n.box(.42,.035,.035,.008),n.pop(),n.push(.31,.85,0),n.mat({t:[1.5,.42,.16],e:.62,f:Mn,r:.85}),n.lathe([...Array(17)].map((e,i)=>{let s=i/16;return[(.06+.12*Math.sin(s*Sn)**.6)*(1+i%2*.035),s*.42]}),18),n.mat({t:[.07,.05,.04],r:.5}),n.cyl(.075,.075,.03,12,-.02),n.cyl(.075,.075,.03,12,.41),n.cyl(.005,.005,.15,4,.44),n.mat({t:[1.1,.2,.1],f:Ke}),n.cyl(.012,.02,.14,6,-.16),n.pop()},e1=(n,t,e)=>n.tree("sap",{s:.5+e()*.12,H:3.2,leaf:t.leaf||"leaf_ash",t:t.leafT||[1,1,1],bark:"bark_oak"}),n1=(n,t,e=1,i="pine",s)=>n.tree(i,{s:e,H:i==="pine"?10:14,leaf:"leaf_pine",bark:"bark_pine",t:s||(t?[.75,.95,.95]:[.62,.8,.62]),sw:.35}),li={tuft:(n,t,e)=>{for(let i=0;i<3;i++)n.mat({t:e.grass||[1.2,1.25,.9],r:.8}),n.push((t()-.5)*.4,-.02,(t()-.5)*.3,t()*6),n.scan("grass_medium_01",t()*8|0,{s:3.4+t(),f:Xn|Ke,sw:.5,h:.5}),n.pop()},fern:(n,t,e)=>{n.mat({l:"a_plants",f:Ze|Xn|Ke,t:e.fern||[1.3,1.35,1.1],sw:.5,r:.7});let i=9;for(let s=0;s<i;s++){let r=.5+t()*.2;n.push(0,0,0,s/i*bn+t()*.4);let a;for(let o=0;o<=5;o++){let l=o/5,c=r*l*.95,u=r*(.95*l-.78*l*l),f=.17,d=n.v(-f,u,c,0,.9,.35,.505,1-(.5+l*.48)-0,null),h=n.v(f,u,c,0,.9,.35,.985,1-(.5+l*.48));a&&n.quad(a[0],a[1],h,d),a=[d,h]}n.pop()}},flower:(n,t,e)=>Q_(n,t,e.flowers||[[1.5,.35,.55],[1.5,1.05,.18],[.35,.5,1.5],[1.6,1.5,1.4]]),bush:(n,t,e)=>n.tree(t()<.5?"bush":"bushb",{s:.5,H:1.5,leaf:e.bush||e.leaf||"leaf_ash",t:e.bushT||e.leafT||[.8,.95,.7],sw:.3}),rock:(n,t,e)=>{n.mat({t:e.rockT||[1,1,1],r:.95}),Ca(n,.85,t,e.dry),n.push(.35,0,.12),Ca(n,.35,t,e.dry),n.pop()},log:(n,t)=>{n.mat({t:[1.1,1.05,1],r:.95}),n.push(0,.02,0,(t()-.5)*.5,.42),n.scan("dead_tree_trunk"),n.pop()},driftwood:(n,t)=>{n.mat({t:[1.7,1.55,1.35],r:.95}),n.push(0,0,0,(t()-.5)*.7,.4),n.scan("dead_tree_trunk"),n.pop(),n.push(.1,.06,.1,1.2,.8),n.scan("dry_branches_medium_01",t()*3|0),n.pop()},fence:(n,t)=>{n.mat(Mr);for(let e of[-.42,0,.42])n.push(e,0,0,0,1,0,(t()-.5)*.08),n.box(.09,.62+t()*.06,.08,.012),n.pop();for(let e of[.2,.43])n.push(0,e,.055,0,1,0,(t()-.5)*.05),n.box(1.08,.075,.035,.008),n.pop()},sign:(n,t)=>{n.mat(Mr),n.box(.08,.8,.08,.01),n.push(.02,.5,.06,0,1,0,-.04),n.slab([[-.3,0],[.24,0],[.38,.12],[.24,.24],[-.3,.24]],.04,.006),n.pop()},mushroom:(n,t,e)=>{for(let i=0;i<4;i++){n.push((t()-.5)*.45,0,(t()-.5)*.3);let s=.18+t()*.25;$l(n,t,s,s*.5,e.glow?e.shroom||[.2,1.2,1.1]:[1.2,.16,.07],e.glow),n.pop()}},mushroom_big:(n,t,e)=>$l(n,t,1.7,.72,t()<.5?[1.1,.2,.12]:[.75,.32,1.05],!0),spore_pod:(n,t)=>{for(let e=0;e<4;e++){n.push((t()-.5)*.5,0,(t()-.5)*.3);let i=.15+t()*.3;n.mat({t:[.3,.55,.2],r:.6,f:Ke}),n.tube([[0,0,0],[.02,i*.6,0],[.05,i,0]],.012,6),n.mat({t:[.6,1.4,.35],e:.75,f:Mn,r:.3}),n.push(.05,i,0),n.ball(.06+t()*.04,12,.03,1.2),n.pop(),n.pop()}},lamp_post:n=>q_(n),stone_lantern:(n,t,e)=>Vh(n,e.stone),paper_lantern:t1,mini_torii:n=>Gh(n,1.25,1.3),bell:Z_,sundial:J_,statue:(n,t)=>Yh(n,t,.8),crate:K_,urn:$_,spire:(n,t)=>jl(n,t,1.7),dead_tree:(n,t)=>n.tree("bare",{s:.42,H:4.5,bark:"bark_oak",bt:[.75,.7,.68],sw:.15}),sapling:(n,t,e)=>e1(n,e,t),bonsai:(n,t)=>{n.mat({l:"copper",s:1,t:[.35,.4,.5],r:.5}),n.box(.5,.14,.32,.03),n.mat({l:"moss",s:1}),n.box(.44,.03,.26,.01,.125),n.push(0,.14,0),n.tree("maple",{s:.085,H:8,leaf:"leaf_ash",t:[.55,.85,.45],sw:.1}),n.pop()},crystal:(n,t,e)=>Pa(n,t,(e.crystals||[[.32,.5,1.5],[1.15,.35,1.3],[.25,1.25,1.05]])[t()*3|0],7,.95),geode:(n,t)=>{n.mat({t:[.6,.55,.65]}),Ca(n,.8,t,1),n.push(0,.22,.12,0,1,.4),Pa(n,t,[1.1,.4,1.4],9,.32,.5),n.pop()},obsidian:(n,t)=>{n.mat({t:[.035,.03,.045],r:.06});for(let e=0;e<5;e++)n.push((t()-.5)*.4,-.05,(t()-.5)*.25,t()*6,1,(t()-.5)*.7,(t()-.5)*.7),n.shard(.09+t()*.05,.35+t()*.45,.4,5),n.pop()},lava_rock:(n,t)=>{n.mat({t:[.42,.36,.34]}),Ca(n,.95,t,1),n.mat({t:[1.6,.42,.06],e:.8,r:1});for(let e=0;e<6;e++){let i=t()*bn;n.push(Math.cos(i)*.22,.03+t()*.2,.14+t()*.14,i,1,t(),t()*3),n.box(.02,.16,.02,0),n.pop()}},vent:n=>{n.mat({l:"rust",s:.8,r:.8,f:_e}),n.lathe([[0,0],[.3,0],[.3,.05],[.17,.1],[.15,.4],[.21,.43],[.21,.48],[.14,.48],[.12,.3]],18),n.mat({t:[1.6,.5,.08],e:.7}),n.cyl(.12,.12,.02,14,.36)},rod:n=>{n.mat(zh),n.lathe([[0,0],[.14,0],[.14,.05],[.035,.1],[.02,1.7],[.06,1.72],[.06,1.78],[.012,1.82],[0,2]],12),n.mat({l:"copper",s:1,f:_e,r:.4});for(let t of[.5,.8,1.1])n.push(0,t,0,0,1,Sn/2),n.torus(.07,.014,18,6),n.pop()},gear:(n,t)=>{n.push(0,.42,0,.15,1,0,0),qh(n,.46,.12,14,t()<.5?Us:{l:"rust",s:.6,f:_e,r:.75}),n.pop()},pipe:(n,t)=>{n.mat({l:"copper",s:.7,f:_e,r:.5}),n.tube([[-.4,0,0],[-.4,.4,0],[-.36,.52,0],[-.25,.56,0],[.15,.56,0],[.27,.52,0],[.31,.4,0],[.31,0,0]],.07,12),n.mat(Us);for(let[e,i,s]of[[-.4,.1,0],[-.4,.36,0],[.31,.36,0],[.31,.1,0]])n.push(e,i,s),n.cyl(.095,.095,.05,14),n.pop();n.push(-.05,.66,0),n.torus(.1,.014,20,6),n.pop()},cactus:(n,t)=>Hh(n,t,1.55),skull:(n,t,e)=>li.rock(n,t,{...e,dry:1}),snowy_pine:(n,t)=>{n1(n,1,.2)},ice_shard:(n,t)=>Zh(n,t,.85),snow_rock:(n,t)=>{n.mat({t:[.9,.95,1]}),Ca(n,.9,t)},snowman:j_,coral:(n,t,e)=>{let i=[[1.5,.35,.3],[1.5,.7,.25],[1.2,.35,1]][t()*3|0],s=(r,a,o,l,c,u,f)=>{let d=r+Math.sin(l)*c,h=a+Math.cos(l)*c,m=o+(t()-.5)*c*.7;if(n.tube([[r,a,o],[(r+d)/2,(a+h)/2+c*.06,(o+m)/2],[d,h,m]],x=>u*(1-.35*x),7),f)for(let x=0;x<2+(t()<.5?1:0);x++)s(d,h,m,l+(t()-.5)*1.5,c*.72,u*.68,f-1);else n.push(d,h,m),n.ball(u*.72,7),n.pop()};n.mat({l:"sandstone",s:1.5,t:i,r:.7,e:e.glow?.22:0,f:e.glow?Mn:0});for(let r=0;r<3;r++)s((r-1)*.06,0,0,(r-1)*.5,.22,.045,3)},shell:(n,t)=>{n.mat({t:[1.5,1.2,1.05],r:.35}),n.push(0,.1,0,t()*6,1,1.1,.5),n.lathe([...Array(22)].map((e,i)=>{let s=i/21;return[.13*(1-s)*(1+.12*Math.sin(s*40)),s*.32]}),16),n.pop()},starfish:(n,t)=>{n.mat({l:"sandstone",s:2,t:[1.5,.55,.22],r:.85}),n.push(0,.05,.1,t()*6);for(let e=0;e<5;e++)n.push(0,0,0,e/5*bn),n.tube([[0,.02,0],[0,.025,.1],[0,0,.22]],i=>.05*(1-i*.8),7),n.pop();n.pop()},palm_sapling:(n,t)=>{n.push(0,0,0,t()*6),Wh(n,t,1.35,9),n.pop()},bamboo:(n,t)=>Xh(n,t,1.9,5,.3),banner:(n,t,e)=>Y_(n,e.banner||[.75,.1,.14]),puddle:n=>{n.mat({t:[.03,.04,.05],r:.03}),n.push(0,.012,0,0,[1,.05,.6]),n.ball(.55,20,0,1,t=>1+.15*Math.sin(t*3)+.1*Math.sin(t*5)),n.pop()}},tc={lamp_post:1.9,bamboo:2,dead_tree:1.9,spire:1.7,banner:1.7,sapling:1.7,palm_sapling:1.6,paper_lantern:1.5,stone_lantern:1.3,statue:1.5,rod:2,snowy_pine:2,mushroom_big:2,cactus:1.55,mini_torii:1.3,bell:1.2,snowman:1.2};var je=1024,ci=Math.PI,i1={h:.3,t:[.62,.95,.32],tip:[1.15,1.45,.55]},Un=(n,t,e)=>({h:n,t,tip:e}),Bd=[1.55,.5,.16],s1=[1.6,1.05,.3],us={1:{rock:"rockface",cap:"grass",grass:i1,hills:"hills",t:["oak","ash"],f:["oak","pine","ash"],leaf:"leaf_oak",haze:1,l:["fence","barn"],sky:["fair","fleece",.8,.9,.3]},2:{rock:"rockface",rt:[.95,.85,.78],cap:"grass",grass:Un(.32,[.62,.7,.26],[1.3,1.2,.5]),hills:"hills",t:["oak","pine"],f:["oak","pine","aspen"],leaf:"leaf_oak",leafT:[1.15,.85,.45],bg2:"litter",haze:1.35,l:["barn"],sky:["fleece","fair",.8,.7,.3]},3:{rock:"slate",cap:"grass",grass:Un(.34,[.35,.62,.42],[.7,1.05,.75]),hills:"alps",t:["pine","pineb"],f:["pine","pineb"],haze:1.25,l:["ruin"],sky:["fleece","fair",.7,.8,.2]},4:{rock:"boulder",cap:"litter",capT:[.85,.7,.6],grass:Un(.26,[.7,.5,.2],[1.45,1,.4]),hills:"mesa",t:["maple","bare"],f:["maple","oakb"],leaf:"leaf_oak",leafT:[1.5,.6,.2],haze:1.3,l:["ruin"],sky:["heavy","fleece",.8,.7,.5]},5:{rock:"slate",cap:"snow",lip:.13,hills:"fjord",water:1,snow:.95,t:["pine","pineb"],f:["pine","pineb"],snowT:1,haze:1.1,l:["berg"],sky:["fleece","fair",.7,.8,.4],aurora:1},6:{rock:"rockface",cap:"grass",grass:Un(.36,[.6,.95,.35],[1.3,1.5,.6]),hills:"hills",t:["cherry","oak"],f:["cherry","oak","ash"],leaf:"leaf_ash",leafs:{cherry:["leaf_blossom",[1.2,.95,1.05]]},meadow:1,haze:1,l:["stones"],sky:["fair","fleece",.7,.9,.35]},7:{rock:"wall",cap:"moss",grass:Un(.16,[.45,.75,.25],[.9,1.2,.45]),hills:"alps",t:["maple","cherry"],f:["pine","maple","cherry"],leaf:"leaf_oak",leafT:Bd,leafs:{cherry:["leaf_blossom",[1.2,.9,1]]},haze:1.5,l:["toriiRow","pagoda"],sky:["fleece","fair",.8,.7,.3]},8:{garden:1,rock:"mossrock",cap:"grass",grass:Un(.24,[.45,.95,.38],[.95,1.45,.62]),hills:"hills",water:1,t:["maple","cherry"],f:["cherry","ash","pine"],leaf:"leaf_oak",leafT:[.75,1.15,.5],leafs:{cherry:["leaf_blossom",[1.2,.95,1.05]]},haze:1.2,l:["bamboo","bridge","steps"],sky:["fair","fleece",.7,.8,.3]},9:{rock:"mossrock",cap:"grass",grass:Un(.28,[.5,.85,.32],[1.05,1.4,.55]),hills:"karst",t:["pine","maple"],f:["pine","ash"],leaf:"leaf_ash",leafT:[.8,1,.6],haze:2,l:["bamboo","pagoda"],sky:["fleece","fair",.8,.8,.3]},10:{rock:"blocks",cap:"tiles",capT:[1.25,1.05,.7],lip:.06,hills:"hills",t:["maple","pine"],f:["maple","oakb","pine"],leaf:"leaf_oak",leafT:s1,haze:1.5,l:["goldPagoda","steps"],sky:["fair","fleece",.7,.8,.3]},11:{garden:1,rock:"mossrock",cap:"moss",grass:Un(.24,[.4,.8,.3],[.85,1.3,.5]),hills:"hills",water:1,t:["willow","willow","ash"],f:["oak","ash"],leaf:"leaf_ash",leafT:[.75,1,.55],haze:1.15,l:["bridge","bamboo","steps"],sky:["fleece","fair",.8,.8,.3]},12:{rock:"marble",cap:"grass",grass:Un(.24,[.5,.85,.4],[1.05,1.4,.7]),hills:"clouds",t:[],f:[],haze:1.2,l:["islands"],sky:["fair","fleece",.5,.9,.3]},13:{rock:"marble",rt:[.85,.92,1.02],cap:"snow",lip:.15,hills:"alps",snow:1,t:["pine","bare"],f:["pine","pineb"],snowT:1,haze:1.9,l:["reeds"],water:1,ice:1,sky:["heavy","fleece",.8,.7,.3]},14:{rock:"rockface",cap:"litter",grass:Un(.22,[.75,.5,.2],[1.5,.95,.35]),hills:"alps",t:["maple","aspen","maple"],f:["maple","aspen","oak"],leaf:"leaf_oak",leafT:Bd,leafs:{aspen:["leaf_aspen",[1.05,.95,.8]]},haze:1.4,l:["toriiRow"],sky:["fair","fleece",.8,.8,.3]},15:{rock:"sandstone",cap:"sand",lip:.08,hills:"dunes",t:[],f:[],haze:1.1,l:["cactus","pyramid","mesaArch"],sky:["fleece","fleece",.6,.9,.15]},16:{rock:"boulder",rt:[1.05,1,.92],cap:"sand",capT:[1.15,1.1,1],lip:.08,hills:"isles",water:1,t:[],f:[],haze:.8,l:["palms","lighthouse"],sky:["fair","fleece",.7,.9,.25]},17:{rock:"volcanic",rt:[.55,.5,.5],cap:"ash",capT:[.75,.68,.66],lip:.05,hills:"volcano",t:["bare","bare"],f:[],haze:1.9,l:["lava"],sky:["heavy","fleece",.8,.7,.4]},18:{rock:"bluestone",cap:"gravel",capT:[.5,.56,.95],lip:.04,hills:"cavern",t:[],f:[],haze:1.6,l:["crystals","arches"],sky:["fleece","fair",.8,.7,.3]},19:{rock:"mossrock",cap:"moss",capT:[1.05,1.15,.8],grass:Un(.18,[.5,.85,.28],[.95,1.35,.45]),hills:"hills",t:["oakb"],f:["oakb","oak"],leaf:"leaf_oak",leafT:[.7,.9,.45],haze:2,l:["shrooms"],sky:["fleece","fair",.8,.8,.3]},20:{rock:"slate",rt:[.75,.8,.85],cap:"grass",capT:[.7,.8,.7],grass:Un(.3,[.35,.55,.28],[.75,1,.5]),hills:"isles",water:1,rough:1,wet:1,t:[],f:[],haze:1.8,l:["palms","lighthouse"],sky:["heavy","heavy",.7,.5,.9]},21:{rock:"rust",cap:"steel",capT:[.95,.85,.7],lip:.04,metal:1,hills:"mesa",t:[],f:[],haze:1.6,l:["gears","chimneys"],sky:["fleece","heavy",.8,.6,.4]},22:{rock:"ice",cap:"snow",lip:.12,hills:"fjord",water:1,snow:1,t:["pine"],f:["pine"],snowT:1,haze:1,l:["berg","berg2"],sky:["fleece","fair",.7,.8,.3],aurora:1},23:{rock:"marble",rt:[.95,.85,.98],cap:"grass",grass:Un(.28,[.6,.6,.5],[1.35,1.05,1.15]),hills:"alps",t:["cherry","pine"],f:["pine","cherry"],leaf:"leaf_ash",leafs:{cherry:["leaf_blossom",[1.05,.8,1.25]]},haze:1.5,l:["spires"],sky:["fair","fleece",.7,.8,.4]},24:{rock:"marble",cap:"grass",grass:Un(.26,[.6,.85,.45],[1.3,1.35,.8]),hills:"clouds",t:[],f:[],haze:1.2,l:["islands","toriiFar","greatDial"],sky:["fair","fleece",.5,.9,.35]}},Ri=(n,t,e,i=4,s=0)=>Fe(n*e,t*e,i,Math.round(je*e),s)-.5,Ia=(n,t,e,i,s)=>{let r=.5,a=0,o=0,l=Math.round(je*e);for(let c=0;c<i;c++){let u=1-Math.abs(Hi(n*e,t*e,l,s+c*9)*2-1);a+=r*u*u,o+=r,r*=.5,e*=2,l*=2}return a/o};function r1(n,t,e,i){let s=re(3,26,e),r=-.75+Ri(t,e,1/16,3)*2.2*s+Ri(t,e,1/64,3,3)*9*re(12,70,e);if(i.water&&(r=-1.5-re(6,14,e)*.6+Math.max(0,Ri(t,e,1/64,4,3)*16-1.6+e*.012)*re(14,60,e)*(e<260,1)),i.garden&&(r=-1.5-re(3,6,e)*.7+Math.max(0,Ri(t,e,1/32,3,3)*11+.55+e*.012)*re(4,12,e)),n==="hills"&&(r+=re(30,260,e)*9+Fe(t/128,e/128,4,8,7)*34*re(60,330,e)+Ia(t,e,1/256,5,4)*52*re(260,470,e)),(n==="alps"||n==="fjord")&&(r+=re(26,200,e)*6+Fe(t/64,e/64,4,16,7)*16*re(40,160,e)+Math.pow(Ia(t,e,1/128,6,4),1.35)*150*re(130,380,e)-(n==="fjord"?10*re(20,60,e)*(1-re(150,260,e)):0)),n==="karst"){r+=re(40,200,e)*5;let a=1/32;for(let o=-1;o<2;o++)for(let l=-1;l<2;l++){let c=Math.floor(t*a)+o,u=Math.floor(e*a)+l,f=be((c%32+32)%32,u,5);if(f<.5||u<1)continue;let d=(c+.5+(be((c%32+32)%32,u,6)-.5)*.5)/a,h=(u+.5)/a,m=7+f*9,x=Math.hypot(t-d,e-h)/m+Ri(t,e,1/8,3,8)*.5,p=(22+60*(f-.5)+e*.1)*(.8+.4*be((c%32+32)%32,u,9));r=Math.max(r,p*(1-re(.55,1.05,x))*(1-.22*x*x))}}if(n==="dunes"){let o=((t+Ri(t,e,.015625,2,5)*60+e*.35)/64%1+1)%1,l=o<.72?o/.72:(1-o)/.28;r+=Math.pow(l,1.25)*(2+15*re(14,160,e))*(.45+Fe(t/128,e/96,3,8,2))+re(100,400,e)*14+Ri(t,e,1/8,2,11)*.25}if(n==="mesa"||n==="cavern"){let a=Fe(t/64,e/64,4,16,7)+(e-60)*9e-4,o=re(.5,.54,a),l=re(.58,.62,a),c=re(.66,.69,a);r+=(o*11+l*13+c*18*re(100,200,e))*re(22,80,e)*(n==="cavern"?2.1:1)+Ri(t,e,1/16,4,6)*3*s}if(n==="volcano"){r+=Ia(t,e,1/64,5,4)*16*re(24,160,e)+Ia(t,e,1/128,5,5)*60*re(200,420,e);for(let[a,o,l,c]of kd){let u=(t-a+je*1.5)%je-je/2,f=Math.hypot(u,e-o)/l;if(f<1){let d=Math.pow(1-f,1.9)*c;r=Math.max(r,f<.07?c*.84-(.07-f)*c*1.5:d*(1+Ri(t,e,1/32,4,2)*.25))}}}if(n==="isles"&&(r=Math.max(-3,i.water?-2.4+Math.max(0,Fe(t/64,e/48,4,16,13)-.515)*60*re(16,60,e)+Ia(t,e,1/128,5,4)*Math.max(0,Fe(t/256,e/256,2,4,3)-.42)*210*re(200,420,e):r)),n==="isles"&&(r=Math.max(r,-1.9+Math.max(0,Ri(t,e,1/32,3,9)*15+.9)*re(3,7,e)*(1-re(22,46,e)))),n==="clouds"){let o=.5,l=0;for(let c=0,u=.03125,f=32;c<4;c++)l+=o*Math.pow(1-Math.abs(Hi(t*u,e*u*1.4,f,60+c)*2-1),.8),o*=.5,u*=2,f*=2;r=-15+l*9+re(120,400,e)*10+Math.max(0,Fe(t/128,e/128,3,8,3)-.5)*60*re(120,380,e)}return r}var kd=[[210,330,190,135],[40,260,120,84],[700,250,130,88]];function Gd(n,t,e,i="",s=!1){let r=s?0:-60,a=s?je:400,o=_=>((r+_*a)%je+je)%je,l=_=>s||_<=7?_:Math.ceil(_*.62),c={cells:[],anim:[],lights:[],smoke:[],water:!!t.water,jobs:[]},u=_=>c.jobs.push(_),f=(_,R)=>{for(let I=0;I<_;I++)u(()=>R(I))},d=t.hills,h=Vi(n*77+5),m=(_,R)=>r1(d,_,R,t),x=t.rt||[1,1,1],p=t.capT||[1,1,1],g=d==="isles",M=t.cap==="tiles"?"grass":t.cap==="steel"?"gravel":t.cap,C=t.rock==="blocks"||t.rock==="wall"?"rockface":t.rock==="rust"?"boulder":t.rock,w=t.grass?Re(t.grass.t,1.35):p;for(let[_,R,I,N,L,B]of[[2.1,62,e>1?42:30,1.6,.2,1.7],[60,540,e>1?84:50,4,.045,1.5]])for(let H=0;H<je;H+=256)u(()=>{let j=new $t,rt=Math.round(256/N);j.mat(d==="clouds"?{t:[1.02,1.03,1.08],r:1,f:256}:{l:M,l2:C,s:L,r:.95});let xt=[...Array(I+1)].map((ft,mt)=>qt(_,R,Math.pow(mt/I,B)));_<9&&(xt[0]=2);let q=[];for(let ft=0;ft<=I;ft++)for(let mt=0;mt<=rt;mt++){let ut=H+mt*256/rt,Pt=xt[ft],we=m(ut,Pt)-(ft||_>9?0:6),Ft=N*.5,Kt=m(ut-Ft,Pt)-m(ut+Ft,Pt),ae=m(ut,Pt+Ft)-m(ut,Pt-Ft),st=Math.hypot(Kt,2*Ft,ae),vt=2*Ft/st,gt=1-vt,Lt=0,dt=d==="clouds"?0:ve((gt-(t.snow?.3:.17))*(_>9?9:5)+(Fe(ut*.3,Pt*.3,2)-.5)*.5),Wt=.75+.5*Fe(ut/32,Pt/32,3,32,2);j.v(ut,we,-Pt,Kt/st,vt,ae/st,0,0,d==="clouds"?[1.02,1.03,1.08]:dt>.5?Re(x,Wt):Re(w,Wt),dt)}let at=rt+1;for(let ft=0;ft<I;ft++)for(let mt=0;mt<rt;mt++)j.quad(ft*at+mt,ft*at+mt+1,(ft+1)*at+mt+1,(ft+1)*at+mt);c.cells.push({g:j.geo(),x:H,far:_>50,cast:_<50||d==="karst"})});let T=[...new Set([...t.t,...t.f])],E=_=>{let R=(t.leafs||{})[_];return _.startsWith("pine")?["leaf_pine",t.snowT?[.7,.85,.85]:[.6,.78,.6]]:R||[t.leaf||"leaf_ash",t.leafT||[.8,.95,.7]]},v=_=>{let R=new $t;if(_==="willow")R.tree("oak",{leaf:"leaf_ash",t:[.6,.85,.4],H:9,s:.8}),Fd(R,Vi(9),7.2,3.4);else{let[I,N]=E(_);R.tree(_,{leaf:I,t:N,H:{oak:9,oakb:11,ash:9,aspen:9.5,pine:10,pineb:14,cherry:7.5,maple:8,bare:4.5}[_],bark:_.startsWith("pine")?"bark_pine":_==="aspen"?"bark_birch":"bark_oak",bt:_==="cherry"?[.6,.5,.48]:[1,1,1],sw:_.startsWith("pine")?.35:.7})}return R.geo()};c.treeGeo={};for(let _ of T)u(()=>{c.treeGeo[_]=v(_)});let b=t.water?-.35:-99,G={},D=(_,R,I,N)=>{let L=m(R,I);if(L<b+.15||Math.abs(m(R+1,I)-m(R-1,I))/2>1.1)return!1;let O=_+"|"+Math.floor(R/128);return(G[O]||=[]).push([R,L-.15,-I,N,h()*6.28,.8+h()*.4]),!0};if(t.t.length&&u(()=>{for(let _=0;_<l(e>1?210:130)*(t.garden?2.4:1);_++){let R=o(h()),I=t.garden?7+h()*26:t.water?10+Math.pow(h(),.8)*45:9+Math.pow(h(),1.3)*26;Fe(R/32,I/32,2,32,21)<.42||D(t.t[h()*t.t.length|0],R,I,.62+h()*.5)}}),c.inst=G,t.f.length){let _={},R=e>1?5200:e?3e3:1400,I={oak:[8.6,9.4],oakb:[11.5,11.4],ash:[9,9.4],aspen:[6.5,9.9],pine:[7,10.4],pineb:[9,14.4],cherry:[7.5,7.9],maple:[8,8.4],bare:[4,4.7]};c.imp={},t.f.forEach((N,L)=>{c.imp[N]={i:L,size:I[N]}}),f(8,()=>{for(let N=0;N<R/8;N++){let L=h()*je,B=30+Math.pow(h(),1.5)*330;if(Fe(L/64,B/64,3,16,31)<.43)continue;let O=m(L,B);if(O<b+.3||O>58||Math.abs(m(L+1.5,B)-m(L-1.5,B))/3>1.3)continue;let H=t.f[(Fe(L/32,B/32,2,32,41)*1.7+h()*.5)*t.f.length%t.f.length|0],j=c.imp[H],rt=.75+h()*.6;(_[Math.floor(L/128)]||=[]).push([L,O,B,rt,j,h()<.5,.72+h()*.5])}}),u(()=>{for(let N in _){let L=new $t;_[N].sort((B,O)=>B[2]-O[2]);for(let[B,O,H,j,rt,xt,q]of _[N]){L.mat({l:rt.i<4?"imp"+i+"0":"imp"+i+"1",f:Ze|Xn|Ke,t:[q,q,q],r:.85,sw:.12});let[at,ft]=rt.size,mt=rt.i%2*.5,ut=.5-(rt.i%4>>1)*.5;L.push(B,O-.35*j,-H,0,j),L.card(at,ft,0,.3,.9,mt+(xt?.499:.001),ut+.001,mt+(xt?.001:.499),ut+.499),L.pop()}c.cells.push({g:L.geo(),x:+N*128,far:!0,cast:!1})}})}c.sea=d==="clouds",d!=="clouds"&&!g&&u(()=>{let _={};for(let R=0;R<l(e>1?900:380);R++){let I=o(h()),N=3+Math.pow(h(),1.6)*20,L=m(I,N);if(L<b)continue;let B=_[Math.floor(I/64)]||=new $t;B.push(I,L-.04,-N,h()*6,1+h()*.5);let O=h(),H={...t,grass:t.grass&&[1.1,1.2,.8],leafT:t.leafT};O<.22?(B.mat({t:x}),li.rock(B,h,{dry:!t.grass,rockT:x})):t.grass?O<.5?li.fern(B,h,{}):O<.62?li.bush(B,h,{leaf:t.leaf,leafT:t.leafT}):t.meadow||O>.93?li.flower(B,h,{}):li.tuft(B,h,{}):t.snow&&O<.4&&li.rock(B,h,{rockT:x}),B.pop()}for(let R in _)_[R].k&&c.cells.push({g:_[R].geo(),x:+R*64,cast:!0,near:!0})}),t.grass&&d!=="clouds"&&u(()=>{c.blades={};for(let _=0;_<(e>1?9e3:e?4e3:0);_++){let R=o(h()),I=2.7+Math.pow(h(),1.5)*17,N=m(R,I),L=Fe(R/8,I/8,2,128,9);N<b+.1||L<.4||(c.blades[Math.floor(R/64)]||=[]).push([R,N-.03,-I,h()*6.28,t.grass.h*(1+h()*.9)*(.6+L),0,t.grass,.7+h()*.4])}});let F=(_,R,I,N,L=b+.4)=>f(l(_),B=>{let O=l(_),H,j,rt,xt=0;do H=o((B+.2+h()*.6)/O),j=qt(R,I,h()),rt=m(H,j);while(rt<L&&xt++<24);if(rt<L&&L>-90)return;let q=new $t;q.push(H,rt-.1,-j,(h()-.5)*.5),N(q,H,j,rt,B),q.pop(),q.k&&c.cells.push({g:q.geo(),x:Math.floor(H),cast:j<90,far:j>60})}),X={fence:()=>F(16,7,12,_=>{for(let R=0;R<9;R++)_.push(R*.98,0,0,0,1.15),li.fence(_,h),_.pop()}),barn:()=>F(5,48,90,_=>{_.mat({l:"plaster",s:.3,t:[1.05,.95,.8]}),_.box(9,4,6,.03),_.mat({l:"wood",s:.3,t:[.5,.4,.32]});for(let R=-2;R<=2;R++)_.push(R*2.2,0,3.02),_.box(.25,4,.12,.01),_.pop();_.mat({t:[1.6,1,.5],e:.7,f:Mn});for(let R of[-3,-1,1,3])_.push(R,1.6,3.03),_.box(.9,1.1,.06,0),_.pop();_.push(0,4,0),kh(_,10.5,7.6,3.4,{gable:1,ridge:.98,up:0,t:[.85,.55,.42],s:.3}),_.pop(),_.mat({l:"brick",s:.5}),_.push(2.6,5,0),_.box(.9,3.6,.9,.02),_.pop()}),ruin:()=>F(9,18,60,(_,R,I,N,L)=>{let B={l:"blocks",s:.3,t:x,r:.95};_.push(0,0,0,0,1.6+I*.02),_.mat(B);for(let O=0;O<6;O++){let H=1.2+h()*3.4;_.push(O*1.25-3,0,0),_.lathe([[0,0],[.42,0],[.42,.25],[.3,.35],[.27,H],[.38,H+.12],[.38,H+.3],[0,H+.3]],14),_.pop()}_.push(-1.7,4.4,0,0,1,0,.05),_.pop(),_.push(3,0,1.4,1.1,1,1.45),_.cyl(.3,.27,2.4,14),_.pop(),_.pop()}),stones:()=>F(7,16,34,_=>{_.mat({l:"concrete",s:.3,t:[.8,.8,.76]});for(let R=0;R<9;R++){let I=R/9*ci*2;_.push(Math.cos(I)*4,0,Math.sin(I)*3,-I+ci/2,1,(h()-.5)*.14,(h()-.5)*.12),_.box(.95,2.4+h()*.8,.5,.12),_.pop()}}),toriiRow:()=>F(6,9,13,_=>{for(let R=0;R<9;R++)_.push(R*2.1,0,-R*1.3,.55),Gh(_,2.7,2.9),_.pop()}),toriiFar:()=>0,pagoda:()=>{F(3,60,110,_=>{_.push(0,-.6,0,.4),Sr(_,9,5,{roof:[.4,.5,.5]}),_.pop()}),F(2,24,34,_=>{_.push(0,-.2,0,.5),Sr(_,3.8,3,{roof:[.42,.5,.5]}),_.pop()})},goldPagoda:()=>{let _={wall:{l:"gold",s:.4,r:.5,f:_e,t:[1.25,1.1,.85]},post:{l:"gold",s:.8,r:.4,f:_e,t:[1.1,.9,.6]},roof:[.42,.36,.3],under:[.9,.5,.2]};F(4,40,70,R=>{R.push(0,-.4,0,.45),Sr(R,10,3,_),R.pop()}),F(3,100,150,R=>Sr(R,16,5,_))},steps:()=>F(10,8,12,_=>{Vh(_,t.garden?void 0:{l:"marble",s:.5,t:[1,.95,.85]}),!t.garden&&(_.push(1.6,0,0,0,1.4),Yh(_,h,1),_.pop())}),bamboo:()=>F(34,6.5,16,_=>{_.push(0,0,0,0,1),Xh(_,h,7,11,1.4),_.pop()},b-1.2),bridge:()=>F(4,15,24,_=>{_.push(0,1.6,0,.3);let R=18,I=N=>1.9*Math.sin(N*ci);_.mat({l:"plaster",s:.5,t:[1.05,.2,.1],r:.6});for(let N=0;N<R;N++){let L=(N+.5)/R;_.push((L-.5)*9,I(L)-.4,0,0,1,0,Math.cos(L*ci)*.58),_.box(.56,.1,1.6,.02);for(let B of[-.75,.75])_.push(0,.1,B),N%3===1&&_.box(.12,.85,.12,.02),_.box(.56,.08,.08,.01,.68),_.pop();_.pop()}_.pop()},-9),lily:()=>F(60,5,20,_=>{_.push(0,-.33-m(0,0)*0,0),_.pop()},99),reeds:()=>F(60,4,14,_=>{_.mat({l:"leaf_reed",f:Ze|Xn|Ke,sw:.6,t:[1.2,1.1,1]});for(let R=0;R<5;R++)_.push((h()-.5)*2,0,h()-.5,h()*3),_.card(1.6,1.7),_.pop()},-2),islands:()=>{f(l(30),_=>{let R=o((_+h()*.7)/l(30)),I=26+Math.pow(h(),1.2)*150,N=3+h()*5+I*.045,L=-6+h()*14+I*.03,B=new $t;B.push(R,L,-I,h()*6,N);let O=(xt,q)=>1+(Fe(Math.cos(xt)*1.3+9+_*3,Math.sin(xt)*1.3+9,3)-.5)*1.1;B.mat({l:t.rock,s:.13,t:x});let H=B.k,j=B.i.length;B.lathe([[0,-1.55],[.07,-1.42],[.13,-1.2],[.27,-1.02],[.33,-.8],[.5,-.66],[.56,-.46],[.76,-.33],[.82,-.18],[.97,-.09],[1,0]],26,O),B.rough(H,j,N*.42,2.6/N,_*7),B.mat({l:"grass",s:.3,t:w}),B.lathe([[1,-.05],[1.03,.02],[.93,.07],[.6,.12],[0,.16]],26,O),B.pop();let rt=1/1;if(_%3===0)B.push(R,L+N*.12,-I,.5),Sr(B,N*.62,_%2?3:5,{roof:[.4,.42,.6]}),B.pop();else for(let xt=0;xt<5;xt++){let q=h()*6,at=h()*.6;B.push(R+Math.cos(q)*at*N,L+N*.1,-I+Math.sin(q)*at*N*.6,h()*6,N*(.05+h()*.03)),B.tree(xt%2?"cherry":"pine",{H:9,leaf:xt%2?"leaf_blossom":"leaf_pine",t:xt%2?[1.15,.9,1.1]:[.6,.8,.65],sw:.3}),B.pop()}c.cells.push({g:B.geo(),x:Math.floor(R),cast:!1,bob:h()*6,far:I>60})})},greatDial:()=>{for(let _ of s?[130,640]:[130]){let R=new $t;R.push(_,26,-190,0,46,.35),R.mat({l:"marble",s:7,t:[1.1,1,.92]}),R.push(0,0,0,0,1,ci/2),R.lathe([[0,-.05],[.98,-.05],[1,-.03],[1,.03],[.97,.05],[.8,.05],[.79,.035],[0,.035]],72),R.pop(),R.mat({l:"gold",s:6,f:_e,r:.4}),R.torus(.985,.02,72,6),R.push(0,0,.04),R.torus(.79,.008,72,5),R.pop();for(let I=0;I<24;I++)R.push(0,0,.055,0,1,0,I/24*ci*2),R.push(0,.82,0),R.box(I%6?.012:.03,.12,.01,.002),R.pop(),R.pop();R.slab([[-.02,0],[.02,0],[.012,.6],[0,.62]],.3,0),R.pop(),c.cells.push({g:R.geo(),x:_,far:!0,bob:1})}},cactus:()=>F(60,6,60,(_,R,I)=>Hh(_,h,2.6+h()*2.6+I*.02)),pyramid:()=>F(4,190,260,_=>{_.push(0,-6,0,.7,1),_.mat({l:"blocks",s:.07,t:[1.15,.95,.7]});for(let R=0;R<22;R++){let I=74*(1-R/22);_.box(I,2.3,I,.2,R*2.2)}_.pop()},-9),mesaArch:()=>F(6,60,130,(_,R,I)=>zd(_,26+h()*14,{l:"sandstone",s:.09,t:[1.05,.72,.5]},h),-9),arches:()=>F(14,14,70,(_,R,I)=>zd(_,12+I*.35+h()*6,{l:"bluestone",s:.12,t:[.75,.75,1]},h),-9),palms:()=>F(110,5,60,(_,R,I)=>{_.push(0,0,0,h()*6),Wh(_,h,6+h()*3.5,15),_.pop()},.1),lighthouse:()=>F(3,48,66,(_,R,I,N)=>{let B=Math.max(0,2-N);_.push(0,B,0,0,1.5),_.mat({l:"boulder",s:.2,t:Re(x,.8)}),_.push(0,-5,0),_.lathe([[7,0],[5.6,2],[4.4,4],[3.6,4.9],[0,5.1]],20,(O,H)=>.8+.45*Fe(Math.cos(O)*2+5,Math.sin(O)*2+H+5,3)),_.pop();for(let O=0;O<6;O++){_.mat({l:"plaster",s:.25,t:O%2?[1,.14,.1]:[1.3,1.28,1.2],r:.7});let H=j=>1.75-j*.13;_.push(0,O*1.75,0),_.cyl(H(O),H(O+1),1.76,28,0,0),_.pop()}_.mat({t:[.08,.09,.1],r:.5,f:_e}),_.cyl(1.5,1.5,.18,28,10.5),_.push(0,11.1,0,0,1,ci/2),_.torus(1.42,.035,30,5),_.pop();for(let O=0;O<14;O++){let H=O/14*ci*2;_.push(Math.cos(H)*1.42,10.6,Math.sin(H)*1.42),_.cyl(.025,.025,.5,5),_.pop()}_.mat({t:[1.7,1.45,.95],e:1,f:Mn,r:.1}),_.cyl(.72,.72,1.3,16,10.68),_.mat({t:[.7,.1,.08],r:.5}),_.lathe([[1.05,12],[.95,12.2],[.4,12.75],[.08,12.95],[.05,13.5],[0,13.5]],22),_.pop(),c.lights.push([R,N+B+11.4*1.5-.1,-I])},-1.6),lava:()=>{f(l(26),_=>{let R=o((_+h())/l(26)),I=5+h()*22,N=new $t,L=R,B=I,O=[];for(let H=0;H<14;H++)O.push([L,m(L,B)-.05,-B]),L+=.7+h()*.5,B+=(h()-.5)*1.4;N.mat({t:[1.6,.34,.03],e:.6,r:1}),N.tube(O,H=>(.2+.08*Math.sin(H*23))*Math.sin(H*ci)+.015,7),c.cells.push({g:N.geo(),x:Math.floor(R),near:!0})});for(let[_,R,I,N]of kd){let L=new $t;L.mat({t:[1.6,.3,.025],e:.62,r:1});for(let B=0;B<5;B++){let O=-ci/2+(B-2)*.5+h()*.2,H=[];for(let j=0;j<22;j++){let rt=.068+j/22*(.3+h()*.02+B%2*.18);O+=(h()-.5)*.14;let xt=_+Math.cos(O)*rt*I,q=R+Math.sin(O)*rt*I;H.push([xt,m((xt+je)%je,q)-.6,-q])}L.tube(H,j=>3.2*(1-j)**.7*(.75+.25*Math.sin(j*40))+.5,7)}c.cells.push({g:L.geo(),x:_,far:!0}),c.smoke.push([_,N*.84,-R,I*.1])}},crystals:()=>{let _=[[.35,.5,1.5],[1.2,.38,1.35],[.25,1.2,1.15]];F(56,6,46,(R,I,N)=>Pa(R,h,_[h()*3|0],9,2+h()*3+N*.12,.28)),F(12,70,150,(R,I,N)=>Pa(R,h,_[h()*3|0],11,24+h()*20,.3))},shrooms:()=>{F(52,6,44,(_,R,I)=>{let N=2.5+h()*4+I*.13;$l(_,h,N,N*(.36+h()*.12),[[1,.2,.12],[.8,.34,1],[.95,.62,.2],[.3,.62,.8]][h()*4|0],!0)})},gears:()=>{f(l(34),_=>{let R=o((_+h()*.6)/l(34)),I=5.5+h()*26,N=2+h()*3+I*.16,L=new $t;qh(L,N,N*.16,Math.round(N*5)+8,h()<.55?{l:"gold",s:.3,f:_e,r:.5,t:[1.05,.95,.75]}:h()<.5?{l:"rust",s:.25,f:_e,r:.8}:{l:"copper",s:.25,f:_e,r:.6}),c.anim.push({g:L.geo(),x:R,y:m(R,I)+N*(.35+h()*.9),z:-I,w:(h()<.5?-1:1)*.9/N,cast:I<22})})},chimneys:()=>F(16,40,110,(_,R,I)=>{let N=16+h()*18;_.mat({l:"brick",s:.16,t:[.85,.7,.62]}),_.lathe([[2.4,0],[2.2,1],[1.5,N],[1.8,N+.2],[1.8,N+1],[1.35,N+1],[1.2,N-2]],20),_.mat({l:"rust",s:.25,f:_e}),_.push(6,0,0),_.box(9,6+h()*5,7,.1),_.pop(),_.mat({t:[1.6,.95,.45],e:.7,f:Mn});for(let L=0;L<5;L++)_.push(2.6+L*1.7,2.6,3.55),_.box(.9,1.5,.1,0),_.pop();c.smoke.push([R,m(R,I)+N+1,-I,1.6])},-9),berg:()=>{f(l(24),_=>{let R=o((_+h())/l(24)),I=26+h()*130,N=4+h()*6+I*.05,L=new $t;L.push(R,-.9,-I,h()*6,[N,N*(.7+h()*.5),N*.8]),L.mat({l:"ice",s:.5,t:[.95,1.06,1.12],r:.35,l2:"snow",b:.55});let B=L.k,O=L.i.length;L.lathe([[1.1,0],[1.08,.1],[.9,.3],[.84,.52],[.62,.7],[.55,.92],[.26,1.1],[0,1.2]],20,(H,j)=>.55+.95*Hi(Math.cos(H)*1.8+_*3+9,Math.sin(H)*1.8+9)),L.rough(B,O,N*.55,2.4/N,_*5),L.pop(),c.cells.push({g:L.geo(),x:Math.floor(R),cast:I<70,far:I>60})})},berg2:()=>F(26,5,18,_=>Zh(_,h,2.4+h()*2.4,8),-2),spires:()=>{F(16,18,60,(_,R,I)=>{jl(_,h,9+h()*7+I*.25,{l:"marble",s:.18,t:[.95,.85,1],r:.9})}),F(9,90,170,(_,R,I)=>{for(let N=0;N<4;N++)_.push((h()-.5)*26,0,(h()-.5)*20),_.push(0,-9,0),jl(_,h,50+h()*38,{l:"marble",s:.07,t:[.95,.85,1],r:.9}),_.pop(),_.pop()})}};for(let _ of t.l)X[_]&&X[_]();return c}function zd(n,t,e,i){n.mat(e);let s=18,r=[];for(let c=0;c<=s;c++){let u=c/s,f=u*ci;r.push([Math.cos(f)*t*.5*(1+.1*Math.sin(c*1.7)),Math.sin(f)*t*.62-t*.06,Math.sin(c*2.1)*t*.03])}let a=i()*90,o=n.k,l=n.i.length;n.tube(r,c=>t*(.075+.07*Math.pow(Math.abs(c*2-1),2.2)),18),n.rough(o,l,t*.15,7/t,a)}var Jh=.62,ec=-2.5,La=24,Fs=Math.PI;function Hd(n={}){let t={},e,i=Vi(4);e=new $t,e.mat({t:[1,1,1],f:Ze|Ke,r:.62,sw:.85}),e.l=255;for(let a=0;a<13;a++){let o=(i()-.5)*.62,l=(i()-.5)*.5,c=.5+i()*.6,u=i()*Fs*2,f=.011+i()*.012,d=Math.sin(u)*c*(.2+i()*.3),h=Math.cos(u)*c*(.2+i()*.3),m=.8+i()*.4,x;e.swf=p=>ve(p);for(let p=0;p<=3;p++){let g=p/3,M=o+d*g*g,C=c*(g-.12*g*g),w=l+h*g*g,T=f*(1-g*.92),E=[qt(.28,1.25,g)*m,qt(.32,1.2,g)*m,qt(.3,1.1,g)*m],v=Math.cos(u*1.7)*.5,b=e.v(M-T,C,w,v-.35,.85,.5,0,0,E),G=e.v(M+T,C,w,v+.35,.85,.5,0,0,E);x&&e.quad(x[0],x[1],G,b),x=[b,G]}}t.blade=e.geo();let s=a=>{e=new $t;let o=a?Kl:Jl,l=a?{l:"bluestone",s:.55,t:[.62,.46,1.35],r:.45,f:o}:{l:"sandstone",s:.55,t:[1.35,1,.5],r:.7,f:o},c=a?{l:"steel",s:.9,t:[.72,.6,1.25],r:.35,f:o|_e}:{l:"gold",s:.8,t:[1.3,1.12,.8],r:.36,f:o|_e},u=a?{t:[.72,.42,1.6],e:.62,f:o}:{t:[1.6,.98,.3],e:.42,f:o},f=-1.25,d=.6,h=d-f;e.push(0,-.5,(f+d)/2),e.mat(l),e.box(.9,.9,h-.04,.03,.05),e.mat(c);for(let m of[-1,1])for(let x of[-1,1])e.push(m*.445,0,x*(h/2-.045)),e.box(.105,.996,.105,.022,.002),e.pop();for(let m of[.002,.893]){for(let x of[-1,1])e.push(0,m,x*(h/2-.045)),e.box(.8,.105,.105,.022),e.pop();for(let x of[-1,1])e.push(x*.445,m,0),e.box(.105,.105,h-.16,.022),e.pop()}if(e.pop(),e.push(0,0,d-.012),e.mat(c),e.torus(.262,.022,30,7),e.mat(u),a){let m=[];for(let x=0;x<=16;x++){let p=-1.9+x/16*3.8+Fs;m.push([Math.cos(p)*.17,Math.sin(p)*.17])}for(let x=16;x>=0;x--){let p=-1.35+x/16*2.7+Fs;m.push([Math.cos(p)*.145+.075,Math.sin(p)*.145])}e.slab(m,.03,0)}else{e.push(0,0,0,0,1,Fs/2),e.cyl(.1,.1,.035,22,-.017),e.pop();for(let m=0;m<10;m++)e.push(0,0,0,0,1,0,m/10*Fs*2),e.slab([[-.027,.132],[.027,.132],[0,.215]],.03,0),e.pop()}return e.pop(),e.geo()};t.day=s(0),t.night=s(1),e=new $t,e.mat({t:[1,1,1]}),e.push(0,-.5,-.325),e.box(.98,.98,1.84,.03,.01),e.pop(),t.ghost=e.geo();let r=(a,o,l)=>{let c=Vi(l);e=new $t;let u=o?a?Kl:Jl:a?Jl:Kl,f=o?1:.34;for(let d=0;d<(o?9:4);d++){let h=(c()-.5)*.9,m=-.75+c()*1.2,x=c()<.5?-1:1,p=(.22+c()*c()*.62)*f,g=(.45+c()*.75)*x*(o?1:.5),M=c()*6,C=.05+c()*.1,w=.7+c()*1.1,T=[];for(let v=0;v<=11;v++){let b=v/11;T.push([h+g*(b-.4)+Math.sin(b*7+M)*C,-.07+p*Math.sin(Math.pow(b,w)*Fs)**.85+Math.sin(b*13+M)*.025*f,m+Math.sin(b*5+M*2)*(.1+C)])}if(o&&!a)for(let v=0;v<3;v++){let b=T[2+(c()*8|0)];e.mat({l:"a_plants",f:Ze|Xn|Ke|u,t:[.9,.75,.5],r:.7}),e.push(b[0],b[1],b[2],c()*6,.13+c()*.08,c()*2),e.card(1,1,0,.5,.8,.09,.82,.29,.97),e.pop()}let E=a?[.42,.26,.72]:[.62,.34,.16];e.mat({l:"bark_oak",f:Ze|u,t:Re(E,o?1.3:2.1),r:.8,e:o?0:.06}),e.tube(T,v=>.031*(1-Math.abs(v*2-1)*.55)*(o?1:.8),6,2);for(let v=1;v<11;v++)for(let b=0;b<(o?2:1);b++){let G=T[v];e.mat({t:a?[.85,.5,1.6]:[1.6,.62,.16],r:.35,e:o?.34:0,f:u}),e.push(...G,c()*6,1,c()*2.4-1.2,c()*2.4-1.2),e.lathe([[.02,0],[.012,.05],[0,.14*(o?1:.6)]],5),e.pop()}}return e.geo()};t.thornD=[r(0,1,3),r(0,1,8)],t.thornN=[r(1,1,5),r(1,1,12)],t.budD=r(0,0,3),t.budN=r(1,0,5),e=new $t,e.mat({l:n.rock||"rockface",s:.3,r:.9,t:Re(n.rt||[1,1,1],.8)}),e.push(0,0,-.4),e.box(1,1.6,1.96,0,-1.5),e.pop(),e.mat({l:"rust",s:.5,r:.75,f:_e,t:[.75,.7,.68]}),e.push(0,.08,-.4),e.box(1,.08,2,.012),e.pop();for(let a=0;a<4;a++)for(let o=0;o<4;o++){let l=.74+be(a,o)*.16;e.push((a+.5)/4-.5+(o%2-.5)*.06,.14,.38-o*.5,be(o,a)*3,1,(be(a,o,2)-.5)*.1,(be(a,o,3)-.5)*.1),e.mat({l:"steel",s:.7,r:.42,f:_e,t:[1.7,1.68,1.66]}),e.lathe([[.115,0],[.11,.05],[.055,l*.5],[0,l]],9),e.mat({l:"rust",s:1,r:.7,f:_e,t:[.7,.6,.55]}),e.cyl(.125,.115,.06,9),e.pop()}t.spike=e.geo(),e=new $t;for(let[a,o]of[[.32,.46],[-.18,.5],[-.7,.48]])e.mat({l:"wood",s:.62,t:Re([.98,.9,.82],.85+be(a*9,2)*.3),r:.9}),e.push(0,-.115,a),e.box(.985,.115,o,.014),e.pop();e.mat({l:"bark_oak",f:Ze,t:[.9,.8,.7]}),e.push(-.5,-.18,.4),e.tube([[0,0,.1],[0,0,-1.4]],.065,8),e.pop(),e.mat({l:"steel",s:1,f:_e,r:.6,t:[.5,.5,.52]});for(let a of[-.42,.42])for(let o of[.44,.2,-.06,-.34])e.push(a,0,o),e.cyl(.017,.012,.012,6),e.pop();t.plank=e.geo(),e=new $t,e.mat({l:"steel",s:.8,f:_e,r:.45,t:[.8,.8,.85]}),e.push(0,-.98,-.2),e.box(.96,.3,1.5,.03),e.pop(),e.mat({l:"gold",s:.8,f:_e,r:.4});for(let a of[-.24,.24])for(let o of[.18,-.55]){let l=[];for(let c=0;c<=44;c++){let u=c/44*Fs*8;l.push([a+Math.cos(u)*.13,-.68+c/44*.46,o+Math.sin(u)*.13])}e.tube(l,.022,6)}return e.mat({t:[1.15,.1,.07],r:.38}),e.push(0,-.24,-.2),e.box(.96,.2,1.5,.085),e.pop(),e.mat({l:"gold",s:.8,f:_e,r:.35}),e.push(0,-.25,-.2),e.box(.985,.07,1.53,.02),e.pop(),t.spring=e.geo(),e=new $t,t}var a1=n=>(t,e)=>t<0||t>=n.w?"#":e<0||e>=n.h?".":n.rows[e][t],Vd=(n,t)=>n.cw?n.cw[ve(t,0,n.cw.length-1)]:n.world;function Wd(n,t,e,i){let s=a1(n),r=(x,p)=>{let g=s(x,p);return g==="#"||g==="B"},a=x=>n.h-x,o=new $t,l=new $t,c={blade:[],day:[],night:[],ghostD:[],ghostN:[],spike:[],plank:[],spring:[],rocks:[]};for(let x of["thornD0","thornD1","thornN0","thornN1","budD","budN"])c[x]=[];let u=[],f=(x,p)=>!r(x,p),d=.24,h=(x,p)=>{let g=Jh-.1+(Fe(x*.9+40,p*.9+40,4)-.5)*.5+(Hi(x*.33,p*.33)-.5)*.22,M=9,C=Math.floor(x),w=Math.floor(n.h-p);for(let T=-1;T<2;T++)for(let E=-1;E<2;E++){let v=C+T,b=w+E;if(b>=n.h||!f(v,b))continue;let G=Math.max(v-x,0,x-v-1),D=Math.max(n.h-b-1-p,0,p-(n.h-b));M=Math.min(M,Math.hypot(G,D))}if(M<d){let T=1-M/d;g-=d*(1-Math.sqrt(Math.max(0,1-T*T)))}return[g,M]},m=i>1?5:i?4:3;for(let x=t;x<e;x++){let p=us[Vd(n,x)],g=p.rt||[1,1,1],M=p.capT||[1,1,1],C=p.grass?Re(p.grass.t,1.5):M,w={l:p.rock,l2:p.cap,s:.28,r:.95,f:p.metal?_e:0};for(let T=0;T<n.h;T++){let E=s(x,T),v=a(T);if(E==="#"){let b=0;for(;b<7&&r(x,T-b-1);)b++;o.mat(w);let G=[];for(let _=0;_<=m;_++)for(let R=0;R<=m;R++){let I=x+R/m,N=v-_/m,[L,B]=h(I,N),O=.1,H=h(I+O,N)[0]-h(I-O,N)[0],j=h(I,N+O)[0]-h(I,N-O)[0],rt=Math.hypot(H/.2,j/.2,1),xt=9;for(let mt=0;mt<2;mt++)if(f(x,T-1-mt)){xt=mt+_/m;break}let q=(Fe(I*2.2+9,N*2+9,3)-.5)*.5,at=ve(1.05-(xt-.02-q*.35)/(p.grass?.3:p.snow?.24:.16)),ft=(1-.055*Math.min(6,b+_/m))*(.8+.4*Hi(I*.5,N*.5));G.push(o.v(I+(B<.01?0:(Hi(I*7,N*7)-.5)*.03),N,L,-H/.2/rt,-j/.2/rt,1/rt,0,0,at>.5?Re(C,.8):Re(g,ft),at))}let D=m+1;for(let _=0;_<m;_++)for(let R=0;R<m;R++)o.quad(G[_*D+R],G[_*D+R+1],G[(_+1)*D+R+1],G[(_+1)*D+R]);let F=(_,R)=>h(_,R)[0],X=(_,R,I,N,L,B,O,H)=>{let j=[];for(let rt=0;rt<=H;rt++)for(let xt=0;xt<=O;xt++){let q=_(xt/O,rt/H);j.push(o.v(...q,R,I,N,0,0,B(rt/H),L))}for(let rt=0;rt<H;rt++)for(let xt=0;xt<O;xt++){let q=O+1;o.quad(j[rt*q+xt],j[rt*q+xt+1],j[(rt+1)*q+xt+1],j[(rt+1)*q+xt])}};if(f(x,T-1)&&s(x,T-1)!=="B"&&(X((_,R)=>{let I=x+_,N=qt(F(I,v),ec,R);return[I,v+(R>.05?(Fe(I*1.3,N*1.3+50,3)-.5)*.1*re(0,.3,R)-.012:0)-(R>.92?.2:0),N]},0,1,.06,1,_=>Re(p.grass?Re(p.grass.t,1.35):M,1-.18*_),3,5),p.lip)){let _=p.lip,R=f(x-1,T)?1:0,I=f(x+1,T)?1:0;o.mat({l:p.cap,s:p.cap==="tiles"?.5:.33,t:M,r:.95,f:p.metal?_e:0});let N=6,L=[];for(let B=0;B<=N;B++){let O=x+B/N,H=Math.min(R?B/N:9,I?1-B/N:9),j=Math.min(1,Math.sqrt(ve(H/.16))+.08),rt=p.snow?.6+.9*Fe(O*1.7,v+3,3):.95,xt=_*rt*j,q=F(O,v)+d*.82,at=[[q-.3,.035*j],[q-.1,.03*j],[q+xt*.28,-0],[q+xt*.42,-xt*.55],[q+xt*.18,-xt*1.25],[q-.22,-xt*1.5]],ft=[[0,1,0],[0,1,.15],[0,.7,.7],[0,.05,1],[0,-.6,.8],[0,-.9,.4]];L.push(at.map((mt,ut)=>o.v(O,v+mt[1],mt[0],...ft[ut],0,0,ut>3?Re(M,.85):M)))}for(let B=0;B<N;B++)for(let O=0;O<5;O++)o.quad(L[B][O],L[B+1][O],L[B+1][O+1],L[B][O+1]);o.mat(w)}for(let _ of[-1,1])if(f(x+_,T)&&x+_>=0&&x+_<n.w){let R=x+(_>0?1:0);X((I,N)=>{let L=v-I,B=qt(F(R,L),ec,N),O=Math.min(f(x,T-1)?I:9,9);return[R+_*((Fe(B*1.1+30,L*1.1+30,3)-.5)*.16*re(0,.25,N)*re(0,.3,O)),L,B]},_,.05,.12,0,I=>Re(g,(.85-.35*I)*(1-.05*b)),3,4)}if(f(x,T+1)&&T+1<n.h){if(X((_,R)=>{let I=x+_,N=qt(F(I,v-1),ec,R);return[I,v-1-(Fe(I*1.6,N*1.6+70,3)-.3)*.55*re(0,.2,R)*re(1,.6,R),N]},0,-1,.2,0,_=>Re(g,.5),4,5),o.mat({l:"bark_oak",f:Ze,t:[.55,.45,.38],r:1}),!p.metal&&!p.snow&&p.cap!=="sand")for(let _=0;_<4;_++){let R=be(x,T,_),I=x+be(x,T,_+9),N=-.2-R*.9,L=.25+R*.55;o.tube([[I,v-.95,N],[I+.03,v-1-L*.5,N+.05],[I+(R-.5)*.2,v-1-L,N]],B=>.022*(1-B*.85),5)}o.mat(w)}if(b>0&&/rockface|boulder|volcanic/.test(p.rock)){let _=be(x,T,77);_<.16&&!f(x-1,T)&&!f(x+1,T)&&c.rocks.push([x+.3+_*2,v-.5,Jh-.22,_*40,.28+_*1.6,g])}if(f(x,T-1)&&p.grass&&s(x,T-1)!=="B"){let _=i>1?15:i?9:4;for(let R=0;R<_;R++){let I=be(x*31+R,T,3),N=be(x*17+R,T,4),L=R/_,B=R<_*.3?F(x+I,v)+.02+N*.07:qt(F(x+I,v)-.1,ec+.3,N),O=ve(1-Math.abs(B+.02)/.5)*.55,H=B>Jh-.42,j=x+I,rt=.6+.8*Fe(j*.7,B*.7+9,2);c.blade.push([j,v-.02,B,I*6.28,p.grass.h*(H?.62:1-O)*(.75+.5*N)*rt*1.25,H?.28+N*.4:0,p.grass,.8+.4*N,1])}}}else if(E==="^")c.spike.push([x+.5,v-1,0]);else if(E==="=")c.plank.push([x+.5,v,0]);else if(E==="B")c.spring.push([x+.5,v,0]);else if(E==="D")c.day.push([x+.5,v-.5,0]),c.ghostD.push([x+.5,v-.5,0]);else if(E==="N")c.night.push([x+.5,v-.5,0]),c.ghostN.push([x+.5,v-.5,0]);else if(E==="d"||E==="n"){let b=E==="d"?"D":"N",G=be(x,T);c["thorn"+b+(G<.5?0:1)].push([x+.5,v-1,0]),c["bud"+b].push([x+.5,v-1,0])}if(E==="#"&&s(x,T-1)==="."&&!n.bare){let b=Kh[Vd(n,x)];if(be(x,T,1)<.6*n.density){let D=b[be(x+13,T*7,2)*b.length|0],F=D.endsWith("*"),X=D.replace("*",""),_=(tc[X]||.8)>.9;if(!(_&&s(x,T-2)!==".")&&s(x-1,T-1)!=="E"&&!(_&&be(x-1,T,5)<.2)){let R=li[X];if(R){let I=Vi(x*91+T*7),N=-.95-I()*1.05;l.push(x+.5+(I()-.5)*.3,v-.015,N,(I()-.5)*.5),l.mat(),R(l,I,{...o1(p),glow:F}),l.pop(),F&&u.push([x+.5,v+(tc[X]?tc[X]*.75:.35),N+.1,X])}}}}}}return{ground:o,dec:l,I:c,lights:u}}var o1=n=>({grass:n.grass?[1.15,1.25,.85]:[1.3,1.05,.7],leaf:n.leaf,leafT:n.leafT||[.85,1,.7],rockT:n.rt,dry:!n.grass,stone:n.rock==="marble"?{l:"marble",s:.5,t:[1,1,1]}:void 0,flowers:n.flowers,banner:n.banner}),Kh={};var Wi=Math.PI,$h=Wi*2,l1=[[0,.05],[.24,.045],[.335,.08],[.368,.17],[.372,.3],[.362,.44],[.342,.58],[.3,.72],[.232,.84],[.14,.915],[.05,.94],[0,.942]];function Xd(){let n=new $t;n.mat({t:[1,1,1],f:Ze}),n.l=255,n.lathe(l1.flatMap((e,i,s)=>i<s.length-1?[e,[(e[0]+s[i+1][0])/2*1.006,(e[1]+s[i+1][1])/2]]:[e]),40,(e,i)=>1+(i<.3?.035*Math.sin(e*9+1)*(1-i/.3):0),[6,5]);let t=e=>{n.push(e*.215,.77,0,0,1,0,-e*.3),n.lathe([[.118,0],[.108,.08],[.07,.18],[.026,.27],[0,.3]],14,i=>.72+.28*Math.abs(Math.sin(i)),[2,1]),n.pop()};return t(-1),t(1),n.geo()}function qd(){let n=new $t;return n.mat({t:[.055,.038,.07],r:.95}),n.push(0,.625,.178),n.ball(.262,32,0,.78),n.pop(),n.geo()}function Yd(){let n=new $t;return n.mat({t:[1.45,1.42,1.36],r:.08}),n.ball(.083,22,0,1.14),n.geo()}function Zd(){let n=new $t;return n.mat({t:[.03,.04,.1],r:.03}),n.ball(.05,16,0,1.1),n.mat({t:[2,2,2],e:.8}),n.push(-.018,.024,.043),n.ball(.013,8),n.pop(),n.geo()}function Jd(){let n=new $t;return n.mat({t:[1,1,1],r:.8}),n.push(0,.04,.035,0,[.115,.062,.15]),n.ball(1,16),n.pop(),n.geo()}function Kd(){let n=new $t;return n.mat({t:[1,1,1],r:.9}),n.ball(.058,14),n.geo()}function $d(){let n=new $t;return n.mat({l:"gold",s:2,f:_e,r:.45}),n.push(0,.125,0,0,1,Wi/2),n.torus(.376,.012,44,6),n.pop(),n.geo()}function Qd(){let n=new $t;n.mat({l:"cloth",s:2.2,t:[1,1,1],r:.92,f:Ke});let t=[];for(let e=0;e<=44;e++){let i=e/44*$h;t.push([Math.sin(i)*.38,.385+.022*Math.cos(i)+.012*Math.sin(i*5),Math.cos(i)*.38])}return n.tube(t,e=>.062+.009*Math.sin(e*60),9),n.push(-.2,.39,.335),n.ball(.08,12,0,.9),n.pop(),n.geo()}function jd(){let n=new $t;return n.mat({t:[1.15,1.05,.9]}),n.push(0,-.4,0,0,1.36),n.scan("Lantern_01",0),n.pop(),n.mat({t:[2,1.35,.6],e:1,r:.4}),n.push(0,-.272,0),n.lathe([[0,-.042],[.027,-.026],[.032,0],[.019,.042],[0,.075]],10),n.pop(),n.geo()}function tp(){let n=new $t;n.mat({l:"marble",s:.6,t:[.85,.82,.78],r:.9}),n.lathe([[0,0],[.32,0],[.32,.07],[.24,.1],[.24,.16],[.15,.2],[0,.2]],8),n.mat({l:"wood",s:.7,t:[.72,.55,.42],r:.85}),n.push(0,.18,0),n.box(.13,1.02,.13,.02),n.pop(),n.push(0,1.12,0),n.box(.5,.06,.3,.015),n.pop(),n.mat({l:"gold",s:1,f:_e,r:.4});for(let t of[.24,1.02])n.push(0,t,0),n.box(.155,.05,.155,.008),n.pop();return n.mat({t:[1.2,1.1,.95]}),n.push(0,1.175,.02,0,2.35),n.scan("Lantern_01",0),n.pop(),n.geo()}function ep(n=1){let t=new $t;return t.mat({t:[2,1.3,.55],e:1,r:1}),t.lathe([[0,-.03*n],[.04*n,0],[.05*n,.05*n],[.03*n,.11*n],[0,.19*n]],10),t.geo()}function np(){let n=[],t=new $t;t.mat({t:[.5,1.3,1.6],r:.04,f:hs,e:.3}),t.lathe([...Array(15)].map((i,s)=>{let r=s/14;return[.3*Math.sin(Math.min(1,r*1.02)*Wi)**.9*(1-r*.62)+0,-.32+r*.82]}),24),n.push(t.geo());let e=(i,s)=>{t=new $t,t.mat({t:i,r:.08,f:hs,e:.3}),t.lathe([[0,-.17],[.12,-.12],[.18,0],[.12,.12],[0,.17]],8),t.mat({l:"gold",s:1.5,f:_e,r:.28,t:[1.3,1.15,.9]}),t.torus(.2,.025,28,7);for(let r=0;r<s;r++)t.push(0,0,0,0,1,0,r/s*$h),t.mat({t:i,r:.1,f:hs,e:.3}),t.push(0,.24,0),t.shard(.045,.2+r%2*.06,.8,4),t.pop(),t.pop();return t.geo()};return n.push(e([1.7,1.1,.28],10)),n.push(e([1.7,.5,.24],8)),t=new $t,t.mat({t:[.75,.85,1.7],r:.05,f:hs,e:.3}),t.push(0,0,0),t.shard(.13,.46,.62,6),t.pop(),t.push(0,0,0,0,1,Wi),t.shard(.13,.46,.62,6),t.pop(),t.mat({l:"steel",s:1.5,f:_e,r:.25,t:[1.3,1.3,1.5]}),t.push(0,0,0,0,1,Wi/2),t.torus(.135,.017,24,6),t.pop(),n.push(t.geo()),n}function ip(){let n=new $t,t=13;for(let e=0;e<t;e++){let i=-Wi*.19+(e+.5)/t*Wi*1.38,s=.98;n.push(Math.cos(i)*s,.98+Math.sin(i)*s,0,0,1,0,i),n.mat({l:"marble",s:.7,t:e===6?[1.25,1.1,.8]:[.95,.92,.9],r:.8}),n.box(.29,.31,.42,.035,-.155),n.mat({t:[1.7,1.3,.7],e:.5}),n.push(-.146,0,0),n.box(.012,.12,.16,.003,-.06),n.pop(),n.pop()}n.mat({l:"gold",s:1,f:_e,r:.35,t:[1.2,1.05,.8]}),n.push(0,.98,0);for(let e of[-.2,.2])n.push(0,0,e),n.torus(.86,.022,50,7,Wi*1.38,-Wi*.19),n.pop();return n.pop(),n.mat({l:"marble",s:.6,t:[.85,.82,.8]}),n.box(2.5,.1,1.1,.03),n.push(0,.1,0),n.box(2.05,.09,.85,.025),n.pop(),n.geo()}function sp(){let n=new $t;return n.mat({t:[.1,.06,.2],r:.5}),n.lathe([[0,.02],[.2,0],[.36,.03],[.44,.12],[.45,.26],[.4,.45],[.29,.6],[.14,.69],[0,.71]],32),n.geo()}function rp(){let n=new $t;return n.mat({t:[.75,1.7,1.9],e:1,r:.2}),n.ball(.075,14,0,1.25),n.geo()}function ap(){let n=new $t,t=Vi(6);for(let e=0;e<8;e++){let i=e/8*$h;n.push(Math.cos(i)*.2,.05+t()*.05,Math.sin(i)*.16,t()*6,[.15,.12,.14]),n.mat({l:"volcanic",s:1.4,t:[.3,.22,.2],r:1}),n.ball(1,9,0,1,(s,r)=>1+.25*Math.sin(s*3+e+r)),n.pop(),n.push(Math.cos(i+.4)*.13,.1,Math.sin(i+.4)*.11,0,.09),n.mat({t:[2,.6,.08],e:.9}),n.ball(1,8),n.pop()}return n.push(0,.16,0,0,[.2,.17,.18]),n.mat({l:"volcanic",s:1.4,t:[.32,.22,.18]}),n.ball(1,12,0,1,(e,i)=>1+.14*Math.sin(e*4+i*5)),n.pop(),n.geo()}var op="out vec3 vW; out vec3 vN; out vec2 vUv; out float vK; uniform float uTime; uniform vec2 uMove; void main(){ float k=float(gl_InstanceID)/13.; vK=k; vUv=uv; vec3 p=position; vec3 n=normal; vec4 w=modelMatrix*vec4(p,1.); vec3 N=normalize(mat3(modelMatrix)*n); w.xyz+=N*k*.075+vec3(-uMove.x*.03+sin(uTime*2.+p.y*7.)*.004,-.026-uMove.y*.02,0.)*k*k; vW=w.xyz; vN=N; gl_Position=projectionMatrix*viewMatrix*w; }",lp=`in vec3 vW; in vec3 vN; in vec2 vUv; in float vK; out vec4 o; uniform vec3 uCol; uniform float uFlash;
void main(){ int h=waveD()<0.?0:1; vec2 g=vUv*vec2(17.,17.); float ld=smoothstep(.22,.75,max(fwidth(g.x),fwidth(g.y))); vec2 id=floor(g); vec2 f=fract(g)-.5-(h22(id)-.5)*.6; float len=mix(.45+.55*h21(id+3.),.62,ld); float R=(1.-vK/len)*mix(.46,1.2,ld); if(vK>0.&&(vK>len||length(f)>R)) discard; vec3 c=uCol*(.26+.85*vK+.3*(h21(id+9.)-.5)*(1.-ld)); c=mix(c,vec3(1.,.08,.05),uFlash*.7); vec3 N=normalize(vN+vec3(f*.5,0.)*vK), V=normalize(uEye-vW); vec3 col=shade(vW,N,normalize(vN),V,c,.85,0.,.35+.65*vK,.5,h); float nv=max(dot(vN,V),0.); col+=c*pow(clamp(1.-nv,0.,1.),2.5)*(H[h].backCol*.5+ambient(N,h))*.9; o=vec4(col,1.); }`;var ye=(n=0,t=0,e=0)=>new W(n,t,e),Ii=Math.PI,_p=20,cp=1.3,Os=.5,yp=900,Mp=1500,Fa=document.currentScript?new URL(".",document.currentScript.src).href+"assets/":"assets/",ie,Le,Qh,rn=2,Er=!1,zs=!1,Bs=null,ks=null,an,ui,ti,Ot,Ve,Sp,ue={},Rt={},Ht={},Ne={},Oe=null,ei=null,Je=0,wr=null,ee={};var Tr=[],Li=null,hi=1,bp=3840*2160;var hp=()=>({sunDir:ye(0,1,0),sunCol:ye(),backDir:ye(0,0,-1),backCol:ye(),up:ye(),hor:ye(),gnd:ye(),top:ye(),bot:ye(),fog:ye(),fogP:new ge(.003,.2,0,0),night:0,block:0,dawn:0,dusk:0,sunP:new pt,moonP:new pt,flash:0});function Na(n,t,e={}){return new un(n,t,{type:Hn,format:Dn,minFilter:Qe,magFilter:Qe,depthBuffer:!1,generateMipmaps:!1,...e})}function nc(n){let t=new un(n,n,{depthBuffer:!0,format:xr,type:fn,minFilter:Ue,magFilter:Ue});return t.depthTexture=new $n(n,n,Vn),t.depthTexture.compareFunction=ba,t.depthTexture.minFilter=t.depthTexture.magFilter=Qe,t}var wp=new vn;wp.setAttribute("position",new ze(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var eu=new Me(wp),Tp=new es,h1=new Rs;eu.frustumCulled=!1;Tp.add(eu);var Ci=(n,t,e,i={})=>new Qn({glslVersion:Ta,vertexShader:n,fragmentShader:t,uniforms:e,...i});function br(n,t){eu.material=n,ie.setRenderTarget(t),ie.render(Tp,h1)}function u1(n){Qh=n,ie=new Xl({canvas:Qh,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!window.ND_TEST}),Le=ie.getContext(),ie.autoClear=!1,ie.outputColorSpace=Ss,ie.toneMapping=jn,ie.info.autoReset=!1,ie.debug.checkShaderErrors=!!window.ND_TEST,an=new es,ui=new es,an.matrixAutoUpdate=!1,ti=new En,ti.matrixAutoUpdate=!0,ti.layers.enableAll();let t=rn>2?3072:rn>1?2048:1024;Rt.sN=[nc(t),nc(t)],Rt.sF=[nc(rn>1?2048:1024),nc(rn>1?2048:1024)];for(let o of[...Rt.sN,...Rt.sF])ie.initRenderTarget(o),ie.setRenderTarget(o),ie.clear(!0,!0,!1);ie.setRenderTarget(null);let e=o=>({value:o});Ot={H:e([hp(),hp()]),uWave:e(new ge(0,0,1e6,0)),uLine:e(new pt(1,0)),uRes:e(new pt(1,1)),uTime:e(0),uWind:e(1),sN0:e(null),sN1:e(null),sF0:e(null),sF1:e(null),uSN:e([new le,new le]),uSF:e([new le,new le]),uSP:e(new pt(1.7/t,1.6/2048)),LP:e([...Array(14)].map(()=>new ge(0,0,0,1))),LC:e([...Array(14)].map(()=>ye())),LN:e(0),uEye:e(ye()),uFocus:e(_p),tC:e(null),tN:e(null),uSnow:e(0),uSnowCol:e(ye(.6,.65,.73)),uWet:e(0),uBake:e(0),tDepth:e(null),tScene:e(null),uNF:e(new pt(Os,yp)),uHorizon:e(.6),uAspect:e(1.7),uBlock:e(0)},Ve=Ci(Uh,pd,Ot,{side:Nn,alphaToCoverage:!0}),Sp=Ci(Uh,md,Ot,{side:Nn,colorWrite:!1}),Ot.sN0.value=Rt.sN[0].depthTexture,Ot.sN1.value=Rt.sN[1].depthTexture,Ot.sF0.value=Rt.sF[0].depthTexture,Ot.sF1.value=Rt.sF[1].depthTexture;let i={depthTest:!1,depthWrite:!1},s=o=>{let l=new fr().load(Fa+o);return l.colorSpace=Wn,l.wrapS=ts,l.anisotropy=4,l};Ht.sky=Ci(Ds.replace("0.,1.)",".99999,1.)"),gd,{...Ot,tMoon:e(s("sky/moon.webp")),tCloudA:e(null),tCloudB:e(null),uCl:e(new ge(.8,.9,.3,0)),uPar:e(0),uAurora:e(0),uStorm:e(0),uShafts:e(0),uShoot:e(new ge),uCloudT:e(ye(1,1,1))},{depthTest:!0,depthWrite:!1,depthFunc:ji}),Ht.halo=Ci(Ds,Ad,{...Ot,uFr:e(new ge),uAO:e(1),uShaft:e(1),uPx:e(new pt)},i),Ht.merge=Ci(Ds,Ed,{...Ot,tHalo:e(null),uPx:e(new pt)},i),Ht.down=Ci(Ds,Rd,{tScene:e(null),uPx:e(new pt),uFirst:e(0)},i),Ht.up=Ci(Ds,Cd,{tScene:e(null),tLow:e(null),uPx:e(new pt),uK:e(.7)},i),Ht.fin=Ci(Ds,Pd,{...Ot,tBloom:e(null),tSmall:e(null),uPx:e(new pt),uGr:e(new ge(1.04,1,0,0)),uEdge:e(ye()),uRew:e(0),uVig:e(.4),uBloom:e(.09),uShk:e(1),uSharp:e(.55)},i);let r=(o,l={},c={},u=xd.TV)=>Ci(u,o,{...Ot,...l},{transparent:!0,depthTest:!1,depthWrite:!1,blending:jo,blendSrc:da,blendDst:pa,blendSrcAlpha:tl,blendDstAlpha:da,side:Nn,...c});Ht.tm=r,Ht.ghostD=r(Fh,{uNight:e(0)}),Ht.ghostN=r(Fh,{uNight:e(1)}),Ht.portal=r(vd),Ht.water=r(Sd,{uVP:e(new le),uWa:e(new ge(1,0,0,0)),uDeep:e(ye(.05,.16,.17))},{transparent:!1}),Ht.wall=r(Td,{uX:e(0),uCalm:e(0)}),Ht.furV=e(ye(1,.4,.3)),Ht.fur=Ci(op,yn+Gi+lp,{...Ot,uCol:Ht.furV,uFlash:e(0),uMove:e(new pt)},{side:Si});let a=new ua;a.setAttribute("position",new ze(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),a.setIndex([0,1,2,0,2,3]),ue.sa={};for(let o of["iP","iR","iC"]){let l=ue.sa[o]=new Ts(new Float32Array(Mp*4),4);l.setUsage(wa),a.setAttribute(o,l)}a.boundingSphere=new Mi(ye(),1e9),ue.spr=new Me(a,r(wd,{},{},bd)),ue.spr.frustumCulled=!1,ue.spr.renderOrder=50,ui.add(ue.spr),addEventListener("resize",()=>{clearTimeout(vp),vp=setTimeout(()=>{tu&&performance.now()-Up>60&&Fp(tu.replace(/^[^,]*/,"0"))},90)}),Qh.addEventListener("webglcontextlost",()=>{zs=!0,window.ND_FLAT&&ND_FLAT()})}function nu(){let n=window.ND_DPR?window.ND_DPR():devicePixelRatio||1,t=innerWidth,e=innerHeight,i=Math.min(n,Math.sqrt(bp/Math.max(1,t*e)))*1,s=Math.max(320,Math.round(t*i)),r=Math.max(200,Math.round(e*i)),a=Math.round(s*hi),o=Math.round(r*hi);if(Rt.w===a&&Rt.h===o&&Rt.ow===s&&Rt.oh===r)return;Rt.w=a,Rt.h=o,Rt.ow=s,Rt.oh=r,ie.setPixelRatio(1),ie.setSize(s,r,!1);for(let u of["a","b","halo"])Rt[u]?.dispose();Rt.chain?.forEach(u=>u.dispose()),Rt.up?.forEach(u=>u.dispose()),Rt.a=Na(a,o,{depthBuffer:!0,samples:rn>0&&a*o<5e6?4:2}),Rt.a.depthTexture=new $n(a,o,Pn),Rt.a.depthTexture.minFilter=Rt.a.depthTexture.magFilter=Ue,Rt.b=Na(a,o),Rt.halo=Na(a>>1,o>>1),Rt.chain=[],Rt.up=[];let l=a,c=o;for(let u=0;u<6;u++)l=Math.max(2,l>>1),c=Math.max(2,c>>1),Rt.chain.push(Na(l,c)),Rt.up.push(Na(l,c))}var up={},f1=n=>up[n]||=fetch(Fa+"tex/"+n).then(t=>{if(!t.ok)throw Error(n);return t.blob()}).catch(t=>{throw delete up[n],t});function d1(n,t){for(let i of["c","n"])Ne[i]?.dispose();let e=i=>{let s=new bs(null,t,t,Math.max(1,n.length));return s.format=Dn,s.type=fn,s.colorSpace=i?An:Wn,s.wrapS=s.wrapT=ts,s.minFilter=bi,s.magFilter=Qe,s.generateMipmaps=!0,s.anisotropy=rn>1?8:4,s.source.dataReady=!1,s.needsUpdate=!0,ie.initTexture(s),s};Ne.c=e(1),Ne.n=e(0),Ne.names=n.slice(),Ne.px=t,Ne.done={},Ot.tC.value=Ne.c,Ot.tN.value=Ne.n}function Ap(n,t,e){let i=ie.properties.get(n).__webglTexture;Le.activeTexture(Le.TEXTURE0),Le.bindTexture(Le.TEXTURE_2D_ARRAY,i),Le.pixelStorei(Le.UNPACK_FLIP_Y_WEBGL,!1),Le.pixelStorei(Le.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),Le.pixelStorei(Le.UNPACK_ALIGNMENT,4),Le.pixelStorei(Le.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le.NONE),e instanceof Uint8Array,Le.texSubImage3D(Le.TEXTURE_2D_ARRAY,0,0,0,t,Ne.px,Ne.px,1,Le.RGBA,Le.UNSIGNED_BYTE,e)}function iu(){for(let n of[Ne.c,Ne.n])Le.activeTexture(Le.TEXTURE0),Le.bindTexture(Le.TEXTURE_2D_ARRAY,ie.properties.get(n).__webglTexture),Le.generateMipmap(Le.TEXTURE_2D_ARRAY);ie.resetState()}async function p1(n,t){let e=Ne.px,i=Ne.c,s=0,r={premultiplyAlpha:"none",colorSpaceConversion:"none",resizeWidth:e,resizeHeight:e,resizeQuality:"high"},a=n.map(async(o,l)=>{if(!o.startsWith("imp")){for(let[c,u]of[["c","_c.webp"],["n","_n.webp"]]){let f=await f1(o+u),d=await createImageBitmap(f,r);if(Ne.c!==i)return d.close();Ap(Ne[c],l,d),d.close()}s++,t&&t(s/n.length)}});await Promise.all(a),Ne.c===i&&iu()}var m1={};function fp(n){return m1[n]||=new Promise(t=>new fr().load(Fa+"sky/"+n+".webp",e=>{e.colorSpace=Wn,e.wrapS=ts,e.wrapT=Zn,e.minFilter=bi,e.generateMipmaps=!0,e.anisotropy=4,t(e)},void 0,()=>t(null)))}function Ep(n,t){let e=Ne.px,i=e>>1,s=new un(e,e,{depthBuffer:!0,type:fn}),r=new es,a=new Cs(-1,1,1,0,-40,40),o=Object.entries(n.imp||{});if(!o.length)return;let l=[Ot.uWind.value,Ot.uWave.value.w];Ot.uWind.value=0;for(let c=0;c<2;c++){let u=o.filter(([,d])=>d.i>>2===c);if(!u.length)continue;let f=ln.names.indexOf("imp"+t+c);if(!(f<0))for(let d of[1,2]){Ot.uBake.value=d,ie.setRenderTarget(s),ie.setClearColor(d===1?3820066:8421580,d===1?0:1),ie.clear();for(let[p,g]of u){let M=new Me(n.treeGeo[p],Ve);M.frustumCulled=!1,r.clear(),r.add(M);let[C,w]=g.size;a.left=-C/2,a.right=C/2,a.top=w,a.bottom=0,a.position.set(0,0,20),a.updateProjectionMatrix(),s.viewport.set(g.i%2*i,(g.i%4>>1)*i,i,i),s.scissor.copy(s.viewport),s.scissorTest=!0,ie.setRenderTarget(s),ie.render(r,a)}s.scissorTest=!1,s.viewport.set(0,0,e,e);let h=new Uint8Array(e*e*4);ie.readRenderTargetPixels(s,0,0,e,e,h),d===1&&g1(h,e);let m=new Uint8Array(h.length),x=e*4;for(let p=0;p<e;p++)m.set(h.subarray((e-1-p)*x,(e-p)*x),p*x);Ap(d===1?Ne.c:Ne.n,f,m)}}Ot.uBake.value=0,Ot.uWind.value=l[0],s.dispose(),ie.setRenderTarget(null),ie.resetState()}function g1(n,t){let e=t*4;for(let i=0;i<6;i++)for(let[s,r]of i%2?[[1,4],[1,e]]:[[-1,-4],[-1,-e]])for(let a=s>0?0:n.length-4;a>=0&&a<n.length;a+=4*s){if(n[a+3]>8||n[a+3]===1)continue;let o=a-r;o>=0&&o<n.length&&n[o+3]>0&&(n[a]=n[o],n[a+1]=n[o+1],n[a+2]=n[o+2],n[a+3]=1)}for(let i=3;i<n.length;i+=4)n[i]<9&&(n[i]=0)}function Rp(n){let t=n.group=new zn;n.meshes=[];let e=(i,s)=>{i.frustumCulled=!0,i.matrixAutoUpdate=!1,i.layers.set(0),s.cast&&i.layers.enable(2),s.near&&i.layers.enable(1),i.userData.cx=i.boundingSphere?i.boundingSphere.center.x:i.geometry.boundingSphere.center.x,i.userData.bob=s.bob,t.add(i),n.meshes.push(i)};for(let i of n.cells)e(new Me(i.g,Ve),i);for(let i in n.inst){let[s]=i.split("|"),r=n.inst[i],a=new ns(n.treeGeo[s],Ve,r.length),o=new le,l=new xn,c=new he;r.forEach((u,f)=>{o.compose(ye(u[0],u[1],u[2]),l.setFromAxisAngle(ye(0,1,0),u[4]),ye(u[3],u[3],u[3])),a.setMatrixAt(f,o),a.setColorAt(f,c.setRGB(u[5]*.5,u[5]*.5,u[5]*.5))}),a.computeBoundingSphere(),e(a,{cast:!0,near:!1})}for(let i in n.blades||{}){let s=n.blades[i],r=new ns(ue.k.blade,Ve,s.length),a=new le,o=new xn,l=new he;s.forEach((c,u)=>{let f=1+-c[2]*.05;a.compose(ye(c[0],c[1],c[2]),o.setFromAxisAngle(ye(0,1,0),c[3]),ye(f,c[4],f)),r.setMatrixAt(u,a);let d=c[6],h=c[7]*.135;r.setColorAt(u,l.setRGB(qt(d.t[0],d.tip[0],.6)*h,qt(d.t[1],d.tip[1],.6)*h,qt(d.t[2],d.tip[2],.6)*h))}),r.computeBoundingSphere(),r.userData.shared=1,e(r,{cast:!1})}for(let i of n.anim){let s=new Me(i.g,Ve);s.userData.a=i,s.matrixAutoUpdate=!0,s.layers.set(0),i.cast&&s.layers.enable(2),s.userData.cx=i.x,t.add(s),n.meshes.push(s)}t.visible=!1,an.add(t)}function Cp(n){if(!n?.group)return;an.remove(n.group);let t=new Set;n.group.traverse(e=>{e.geometry&&!e.userData.shared&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose()),e.isInstancedMesh&&e.dispose()})}async function Pp(n,t,e){let i=Gd(n,us[n],rn,t,!!t);i.id=n,i.slot=t;let s=performance.now();for(let r of i.jobs)r(),performance.now()-s>(e?6:60)&&(await new Promise(a=>e?requestAnimationFrame(a):setTimeout(a,0)),s=performance.now());return i.jobs=null,i}async function Ip(n){let t=us[n],e=Bs?.worlds?.[n]||{},[i,s]=await Promise.all([fp(t.sky[0]),fp(t.sky[1])]);Ht.sky.uniforms.tCloudA.value=i,Ht.sky.uniforms.tCloudB.value=s,Ht.sky.uniforms.uCl.value.set(t.sky[2],t.sky[3],t.sky[4],0),Ht.sky.uniforms.uAurora.value=e.aurora||t.aurora?1:0,Ht.sky.uniforms.uStorm.value=e.storm?1:0,Ot.uSnow.value=t.snow?t.cap==="snow"?1:.8:0,Ot.uWet.value=t.wet?1:0,Ot.uWind.value=e.storm?2.6:1,Li={id:n,c:t,i:e};let r=Ht.water.uniforms;r.uWa.value.set(t.rough?2.6:t.hills==="isles"?1.5:.55,t.ice?1:0,t.hills==="isles"?1:0,0),r.uDeep.value.set(...t.hills==="isles"?t.rough?[.05,.1,.12]:[.03,.3,.33]:t.hills==="fjord"?[.03,.13,.2]:[.05,.13,.09])}var qi=0,Da=1;async function x1(n){let t=++qi;Er=!1,Da=0,Bs=n,Bp(0);try{if(dp||=Dd(Fa),await dp,t!==qi)return;b1();let e=n.mode==="endless",i=Oe&&!e&&!pp&&Oe.id===n.world&&Ne.names&&ln.names===Ne.reg;pp=e;let s=null;if(!i){Cp(Oe),Oe=null,ln.reset();for(let a of["gold","steel","sandstone","bluestone","bark_oak","wood","rust","marble","concrete","a_rocks","a_plants","a_things","volcanic","cloth"])ln.id(a);Ne.reg=ln.names,ue.k&&M1(),S1(n.world)}if(e){for(let a in us){let o=us[a];for(let l of[o.rock,o.cap,"bark_pine","bark_birch","leaf_ash","leaf_pine","leaf_palm","leaf_blossom","leaf_oak","leaf_aspen","leaf_willow","leaf_reed","a_misc","rooftile","plaster","grass","moss","gravel","boulder","rockface","copper","brick","cloth","ice","snow","blocks","impA0","impA1","impB0","impB1"])ln.id(l)}ln.reset=()=>0}if(!Oe){let a=await Pp(n.world,e?"A":"");if(t!==qi)return;Oe=a}ks={...n,cw:n.cw,bare:(n.mode==="title",0),chunks:[],density:n.density??1},n.rows&&Lp(0,e?n.upto||0:n.w),Np(n);let r=ln.names;if(Da=.3,!i||Ne.names.length!==r.length){if(d1(r,e?512:rn>1?1024:512),await p1(Ne.names,a=>{t===qi&&(Da=.3+a*.65)}),t!==qi)return;Ep(Oe,Oe.slot),iu()}if(Oe.group||Rp(Oe),Oe.group.visible=!0,await Ip(n.world),t!==qi)return;Ua=[null,null],Da=1,Er=!0,y1(),n.next&&su(n.next)}catch(e){console.error("Night and Day 4K:",e),t===qi&&(zs=!0,window.ND_FLAT&&ND_FLAT())}}var dp=null,pp=!1,Ua=[null,null],v1=ln.reset,_1=n=>(ln.reset=v1,x1(n));function y1(){wr=wr||null,nu()}function M1(){for(let n in ue.k){let t=ue.k[n];(Array.isArray(t)?t:[t]).forEach(e=>e.dispose&&e.dispose())}ue.k=null;for(let n in ee.m||{})an.remove(ee.m[n])}function S1(n){let t=ue.k={...Hd(us[n])};t.gems=np(),t.post=tp(),t.gate=ip(),t.flame=ep(1.25),t.ember=ap(),t.gloom=sp(),t.geye=rp(),t.body=Xd(),t.face=qd(),t.eye=Yd(),t.pupil=Zd(),t.foot=Jd(),t.hand=Kd(),t.lant=jd(),t.hem=$d(),t.neck=Qd();let e=new $t;e.mat({t:[1,1,1]}),e.scan("namaqualand_boulder_05",-1,{s:1.5}),t.rockA=e.geo(),e=new $t,e.mat(),e.scan("rock_07",-1,{s:6}),t.rockB=e.geo(),ln.id("wood")}function b1(){ac=[],ru=0,ei=null;for(let n of ee.meshes||[])n.parent&&n.parent.remove(n),n.userData.own&&n.geometry.dispose(),n.isInstancedMesh&&n.dispose();ee={meshes:[],lights:[],shards:[],posts:[],gates:[],glooms:[],crumbles:[],ghosts:[]},Tr=[],ee.lumi=null}var qn=(n,t=an,e=1)=>(n.layers.set(0),e&&n.layers.enable(1),t.add(n),ee.meshes.push(n),n);function Fn(n,t,e,i=an,s=Ve,r=1){if(!t.length)return;let a=new ns(n,s,t.length),o=new le,l=new xn,c=new Kn,u=ye(),f=ye(),d=new he;return t.forEach((h,m)=>{let x=e(h);u.set(x[0],x[1],x[2]),l.setFromEuler(c.set(x[4]||0,x[3]||0,x[5]||0,"YXZ"));let p=x[6]||1;Array.isArray(p)?f.set(...p):f.set(p,p,p),a.setMatrixAt(m,o.compose(u,l,f)),x[7]&&a.setColorAt(m,d.setRGB(...x[7].map(g=>ve(g*.5,0,1))))}),a.computeBoundingSphere(),qn(a,i,r)}function Lp(n,t){for(let e=n;e<t;e+=La){let i=Math.min(t,e+La),s=Wd(ks,e,i,rn),r=s.I,a=ue.k;for(let l of[s.ground,s.dec])if(l.k){let c=new Me(l.geo(),Ve);c.userData.own=1,qn(c)}let o=l=>c=>[c[0],c[1],c[2],l?(be(c[0]*2,c[1])*4|0)*Ii/2*0:0];Fn(a.blade,r.blade,l=>{let c=l[6],u=l[7]*.27;return[l[0],l[1],l[2],l[3],l[5],0,[1,l[4],1],[qt(c.t[0],c.tip[0],.75)*u,qt(c.t[1],c.tip[1],.75)*u,qt(c.t[2],c.tip[2],.75)*u]]},an,Ve,0),Fn(a.rockA,r.rocks.filter((l,c)=>c%2),l=>[l[0],l[1],l[2],l[3],0,l[3]*.3,l[4],l[5]]),Fn(a.rockB,r.rocks.filter((l,c)=>!(c%2)),l=>[l[0],l[1],l[2],l[3],0,l[3]*.3,l[4],l[5]]),Fn(a.day,r.day,o()),Fn(a.night,r.night,o()),Fn(a.ghost,r.ghostD,o(),ui,Ht.ghostD,0),Fn(a.ghost,r.ghostN,o(),ui,Ht.ghostN,0),Fn(a.spike,r.spike,l=>[l[0],l[1],l[2],(be(l[0],1)<.5,0),0,0,1]),Fn(a.plank,r.plank,o()),Fn(a.spring,r.spring,o());for(let l=0;l<2;l++)Fn(a.thornD[l],r["thornD"+l],o()),Fn(a.thornN[l],r["thornN"+l],o());Fn(a.budD,r.budD,o()),Fn(a.budN,r.budN,o());for(let l of s.lights)ee.lights.push(l);ee.lights.length>4e3&&ee.lights.splice(0,1e3)}}function Np(n){let t=ue.k,e=ks.h,i=r=>r[0]/32,s=r=>e-r[1]/32;for(let r of n.shards||[]){let a=new zn;a.position.set(i(r),s(r),0);let o=t.gems.map(l=>{let c=new Me(l,Ve);return c.layers.enable(1),c.visible=!1,a.add(c),c});an.add(a),ee.meshes.push(a),ee.shards.push({g:a,ms:o,t:Math.random()*9})}for(let r of n.lanterns||[]){let a=qn(new Me(t.post,Ve));a.position.set(i(r),s(r),-.55);let o=qn(new Me(t.flame,Ve),an,0);o.position.set(i(r),s(r)+1.38,-.53),ee.posts.push({m:a,f:o,x:i(r),y:s(r),on:0})}for(let r of n.exits||[]){qn(new Me(t.gate,Ve)).position.set(i(r),s(r),-.75);let o=qn(new Me(new ta(.86,48),Ht.portal),ui,0);o.userData.own=1,o.position.set(i(r),s(r)+.98,-.76),ee.gates.push({x:i(r),y:s(r)})}for(let r of n.glooms||[]){let a={night:r[2],x0:i(r),y:s(r),yaw:0,s:Math.random()*40};if(r[2]){let o={uG:{value:new pt(1,0)}};a.b=qn(new Me(t.gloom,Ht.tm(yd,o)),ui,0),a.b.renderOrder=6,a.u=o,a.e=[0,1].map(()=>qn(new Me(t.geye,Ve),an,0))}else{a.b=qn(new Me(t.ember,Ve));let o={uF:{value:new ge(a.s,1,0,0)}},l=new zi(1.25,1.55);l.translate(0,.74,0),a.f=[0,1].map(c=>{let u=qn(new Me(l,Ht.tm(_d,{uF:{value:new ge(a.s+c*7,1,0,0)}})),ui,0);return u.renderOrder=7+c,u}),a.e=[0,1].map(()=>qn(new Me(t.pupil,Ve),an,0))}ee.glooms.push(a)}for(let r of n.crumbles||[])ee.crumbles.push({x:i(r)+.5,y:s(r)-.5,s:Math.random()*9});!ee.lumi&&n.lumi&&w1()}function w1(){let n=ue.k,t=new zn,e=ee.lumi={g:t,trail:[],yaw:.6},i=(h,m=Ve,x=t)=>{let p=new Me(h,m);return p.layers.enable(1),p.frustumCulled=!1,x.add(p),p};e.in=new zn,t.add(e.in);let s=new ns(n.body,Ht.fur,14),r=new le;for(let h=0;h<14;h++)s.setMatrixAt(h,r);s.frustumCulled=!1,e.in.add(s),e.fur=s,s.layers.set(0),e.core=i(n.body,Ve,e.in),e.core.layers.set(1),i(n.hem,Ve,e.in),e.neck=i(n.neck,Ve,e.in),i(n.face,Ve,e.in),e.eyes=[-1,1].map(h=>{let m=new zn;m.position.set(h*.106,.645,.408),i(n.eye,Ve,m).scale.z=.55;let x=i(n.pupil,Ve,m);return x.position.z=.036,e.in.add(m),{e:m,p:x}});let a=n.foot;e.feet=[-1,1].map(h=>{let m=i(a);return m.position.x=h*.16,m}),e.hand=i(n.hand),e.lant=i(n.lant),an.add(t),ee.meshes.push(t);let o=14,l=new vn;l.setAttribute("position",new ze(new Float32Array(o*2*3),3).setUsage(wa)),l.setAttribute("normal",new ze(new Float32Array(o*2*3),3).setUsage(wa));let c=new Float32Array(o*4),u=new Uint8Array(o*8),f=new Uint8Array(o*8),d=[];for(let h=0;h<o*2;h++)c[h*2]=h%2*.4,c[h*2+1]=(h>>1)*.22,f.set([ln.id("cloth"),9,215,0],h*4);for(let h=0;h<o-1;h++){let m=h*2;d.push(m,m+1,m+3,m,m+3,m+2)}l.setAttribute("uv",new ze(c,2)),l.setAttribute("aCol",new ze(u,4,!0)),l.setAttribute("aMat",new ze(f,4)),l.setIndex(d),e.scarf=qn(new Me(l,Ve)),e.scarf.userData.own=1,e.scarf.frustumCulled=!1,e.pts=[...Array(o)].map(()=>ye()),e.fresh=1,e.ghost=qn(new Me(n.body,Ht.tm(Md,{uC:{value:ye(1.3,1.1,.7)},uA:{value:1}})),ui,0),e.ghost.visible=!1}var T1=n=>n>=7&&n<=17?0:n>17&&n<19.2?re(17,19.2,n):n>4.8&&n<7?1-re(4.8,7,n):1,Pi=ye(),U2=ye(),mp=(n,t,e,i)=>n.set(qt(t[0],e[0],i),qt(t[1],e[1],i),qt(t[2],e[2],i));function gp(n,t,e){let i=Li.i,s=Li.c,r=T1(t),a=ve(1-Math.abs(t-6.3)/1.8),o=ve(1-Math.abs(t-17.8)/1.6),l=Math.max(a*.8,o);n.night=r,n.block=e?1:0,n.dawn=a,n.dusk=o;let c=i.sky||{},u=c.day||{},f=c.night||{},d=(L,B,O)=>[Bh(u[L]||B),Bh(f[L]||O)],[h,m]=d("sky_top","#4fa8ff","#070b24"),[x,p]=d("sky_bottom","#d4efff","#2b2f6e"),g=i.storm,M=h[0]>h[2]?.72:.3,C=Re(h,[.42,.6,.92]).map((L,B)=>qt(L,[.1,.25,.6][B],M)),w=Re(x,g?.5:[.7,.76,.84]),T=[m[0]*.5+.0022,m[1]*.5+.004,m[2]*.6+.011],E=[p[0]*.55+.01,p[1]*.55+.016,p[2]*.55+.032];mp(n.top,g?Re(C,.55):C,T,r),mp(n.bot,w,E,r);let v=l*(1-Math.abs(r-.5)*.5);n.top.lerp(Pi.set(.1,.1,.3),v*.5),n.bot.lerp(Pi.set(a>o?.95:1,a>o?.57:.46,a>o?.44:.22),Math.min(1,v*.82));let b=(t-5.5)/13,G=((t-17.5)%24+24)%24/13,D=Math.min(1.9,Ot.uAspect.value);n.sunP.set(qt(-.42,.42,b)*D,-.03+Math.sin(ve(b,-.15,1.15)*Ii)*.355),n.moonP.set(qt(-.4,.4,G)*D,-.04+Math.sin(ve(G,-.2,1.2)*Ii)*.335);let F=r>.5?n.moonP:n.sunP,X=ve(F.y/.32),_=r>.5?ve((r-.5)*2):ve((.5-r)*2+0);if(n.sunDir.set(F.x*1.15,.5+X*.62,.62).normalize(),n.backDir.set(F.x*1.2,F.y*1.1+.12,-1).normalize(),r>.5)n.sunCol.set(.34,.47,.86).multiplyScalar(.62*_*(g?.4:1)),n.backCol.set(.36,.48,.9).multiplyScalar(.62*_*(g?.35:1));else{let L=ve(1-X*1.25);n.sunCol.set(1,qt(.93,.52,L),qt(.82,.24,L)).multiplyScalar(qt(3.05,2.15,L)*_*(g?.22:1)),n.backCol.set(1,qt(.9,.5,L),qt(.72,.2,L)).multiplyScalar(qt(1,1.75,L)*_*(g?.2:1))}let R=L=>L.x*.3+L.y*.59+L.z*.11;if(n.up.copy(n.top).multiplyScalar(r>.5?5.2:1).lerp(Pi.setScalar(R(n.top)*(r>.5?5.2:1)),.28).add(Pi.set(.03,.038,.07).multiplyScalar(r)),n.up.multiplyScalar(g&&r<.5?1.5:1.35),n.hor.copy(n.bot).multiplyScalar(qt(.72,2,r)).add(Pi.set(.012,.018,.04).multiplyScalar(r)),r<.5){let L=Math.max(.34/Math.max(.05,R(n.up)),1);n.up.multiplyScalar(Math.min(L,2.2))}let I=s.snow?[.55,.6,.7]:s.cap==="sand"?[.42,.32,.2]:s.cap==="ash"?[.1,.06,.05]:[.2,.19,.12];n.gnd.set(...I).multiply(Pi.copy(n.hor).addScaledVector(n.sunCol,.24)).add(Pi.set(.006,.008,.016).multiplyScalar(r)),s.hills==="volcano"&&n.gnd.add(Pi.set(.1,.022,.004)),n.fog.copy(n.bot).lerp(n.top,.12).lerp(Pi.set(.56,.43,.44).multiplyScalar(qt(1,.42,r)),l*(s.snow?.75:.34));let N=s.haze||1;n.fogP.set(.00135*N*qt(1,1.25,r)*(1+l*.5),s.hills==="clouds"?.1:.13,s.hills==="clouds"?-10:-1,s.hills==="clouds"?3.5:qt(1.6,3.2,Math.max(a,r*.8)))}var Xi={t:0,next:5},Ar=0;function xe(n,t,e,i,s,r,a,o,l,c=0,u=1,f=1){if(Ar>=Mp)return;let d=Ar++*4,{iP:h,iR:m,iC:x}=ue.sa;h.array[d]=t,h.array[d+1]=e,h.array[d+2]=i,h.array[d+3]=s,m.array[d]=c,m.array[d+1]=u,m.array[d+2]=f,m.array[d+3]=n,x.array[d]=r,x.array[d+1]=a,x.array[d+2]=o,x.array[d+3]=l}var In=(n,t,e)=>t+((n-t)%e+e)%e;function A1(n,t,e,i,s,r){let a=Bs.weather||Li.i.weather,o=Bs.particles??1;if(Bs.noweather)return;let l=(p,g)=>{for(let M=0;M<p*o;M++)g(M,be(M,3),be(M,7),be(M,11))},c=e*1.5,u=i*1.35,f=n-c/2,d=t-u/2,h=Je,m=(p,g,M,C,w,T)=>l(p,(E,v,b,G)=>{let D=-9+G*13,F=C*(.6+b*.8),X=In(v*u-h*F,d,u),_=In(b*c*3+Math.sin(h*.8+E)*w-h*F*.4*Ot.uWind.value,f,c),R=M*(.65+v*.7)*1;xe(g,_,X,D,R,...T[E%T.length],1,h*(1+b*2)+E,g===4?1:Math.max(.22,Math.abs(Math.sin(h*2+E))),1)});if(a==="petals")m(70,1,.17,1.1,.9,[[1,.72,.8],[1,.82,.88],[1,.62,.74]]);else if(a==="maple")m(56,2,.27,1.35,1.1,[[.85,.16,.04],[.95,.36,.05],[.75,.1,.04]]);else if(a==="leaves")m(46,3,.24,1.3,1.3,[[.72,.42,.07],[.55,.45,.1],[.8,.3,.06]]);else if(a==="snow")m(300,4,.055,1.25,.6,[[1,1,1]]);else if(a==="rain"){let p=Li.i.storm;l(p?420:280,(g,M,C,w)=>{let T=-10+w*15,E=25+C*8,v=In(M*u-h*E,d,u),b=In(C*c*3-h*E*.22,f,c);xe(5,b,v,T,1.15,.75,.85,1,.34,-.22,.028,1)})}else if(a==="sand")l(130,(p,g,M,C)=>{let w=In(g*c*2+h*(7+M*7),f,c),T=d+C*u*.85+Math.sin(h*1.5+p)*.4;xe(5,w,T,-6+M*9,1.1,1.3,.95,.6,.2,Ii/2+.06,.03,1)});else if(a==="spray")l(70,(p,g,M,C)=>{xe(12,In(g*c*2+h*(2.4+M*2),f,c),d+C*u+Math.sin(h+p)*.3,-5+M*8,.05+g*.04,.8,.9,1,.4)});else if(a==="embers")l(110,(p,g,M,C)=>{let w=In(g*u+h*(1.3+M*1.6),d,u),T=In(M*c*2+Math.sin(h*.9+p)*1.2,f,c),E=.5+.5*Math.sin(h*7+p*3);xe(12,T,w,-7+C*10,.035+g*.05,3.4,.95+E*.5,.16,.95)});else if(a==="spores"||a==="fireflies"||a==="pollen"){let p=a==="spores"?[.7,1.4,.5]:a==="fireflies"?[1.2,1.5,.35]:[1.4,1.15,.6];l(a==="spores"?90:60,(g,M,C,w)=>{let T=In(M*u+h*(.12+C*.5)+Math.sin(h*.6+g)*.5,d,u),E=In(C*c*2+Math.sin(h*.5+g*1.3)*1.3,f,c),v=-8+w*11,b=a==="pollen"?.5:Math.max(0,Math.sin(h*2+g*1.7))**2,G=a==="pollen"?qt(.55,.25,s):qt(a==="spores"?.4:.05,1,s);xe(12,E,T,v,.045,p[0]*1.6,p[1]*1.6,p[2]*1.6,b*G),a!=="pollen"&&xe(0,E,T,v,.55,...p,b*G*.28)})}else a==="sparkles"&&l(50,(p,g,M,C)=>{let w=Math.max(0,Math.sin(h*(1.5+g)+p*2.3))**3,T=In(g*c*2,f,c),E=d+M*u+Math.sin(h*.4+p)*.4;xe(6,T,E,-7+C*9,.34,1.4,1.25,.9,w*.75)});if(Oe?.sea&&l(130/o,(p,g,M,C)=>{let w=-7-C*C*62,T=150,E=In(g*T+h*.25*(1-C*.6),n-T/2,T),v=-9.5+M*5.5-C*1.5,b=9+M*11+C*12;xe(7,E,v,w,b,.98,.98,1,.02+g*.95,0,1.5,.8)}),Bs.ambient===!1)return;let x=Li.c;if(s<.6){for(let p=0;p<9;p++){let g=In(h*2.6+p*1.6+p%3*1.3+70,n-75,150),M=t+13+Math.abs(p-4)*.9+Math.sin(h*1.1+p)*.4;xe(9,g,M,-70,1.7,.2,.22,.28,p/9)}if(x.grass)for(let p=0;p<7;p++){let g=be(p,5),M=In(p*5.3+Math.sin(h*.5+p*2)*1.6+h*.35*(p%2?1:-1),n-17,34),C=t-3.2+Math.sin(h*1.3+p)*.8+Math.sin(h*5+p)*.1;xe(11,M,C,-1.6-g*2.6,.24,...[[1.2,.45,.08],[.25,.5,1.2],[1.2,1.1,.3],[1.1,1.1,1.1]][p%4],g,Math.sin(h+p)*.5)}}else for(let p=0;p<5;p++){let g=In(h*(3+p*.5)+p*13,n-30,60);xe(9,g,t+6+p*.7+Math.sin(h*3+p*2)*.8,-16,.9,.03,.03,.05,p/5+.3)}}var E1=(n,t,e,i,s,r,a,o,l)=>{for(let c=0;c<r&&Tr.length<500;c++){let u=Math.random()*6.283,f=a*(.35+Math.random()*.65);Tr.push({x:n,y:t,z:-.1+Math.random()*.5,vx:Math.cos(u)*f,vy:Math.sin(u)*f,vz:(Math.random()-.3)*f*.5,r:e,g:i,b:s,t:0,l:l*(.6+Math.random()*.5),s:.05+Math.random()*.08,add:o})}},ic=new le,F2=new le,We=new Cs;var Xe={n:0,t:0,l:0,low:0,good:0,hold:0},Dp=60;function sc(n,t,e,i,s,r){let a=Ot.H.value[n],o=Rt[t][n],l=t==="sN",c=l?s*.5+5:74,u=a.sunDir,f=(l?c*2:160)/o.width;if(!l){let T=Ua[n];if(T&&T.d.distanceTo(u)<.035&&Math.abs(T.x-e)<14)return;Ua[n]={d:u.clone(),x:e}}let d=l?ye(e,i,-1):ye(e,4,-40);We.left=-c,We.right=c;let h=l?Math.max(r*.75+3,9):66;We.top=h,We.bottom=-h,We.near=0,We.far=l?70:220,We.position.copy(d).addScaledVector(u,l?34:110),We.up.set(0,1,0),We.lookAt(d),We.updateMatrixWorld();let m=ye().setFromMatrixPosition(We.matrixWorldInverse.copy(We.matrixWorld).invert());We.updateProjectionMatrix(),ic.multiplyMatrices(We.projectionMatrix,We.matrixWorldInverse);let x=ye(0,0,0).applyMatrix4(ic),p=o.width/2,g=Math.round(x.x*p)/p-x.x,M=Math.round(x.y*p)/p-x.y;We.projectionMatrix.elements[12]+=g,We.projectionMatrix.elements[13]+=M,We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),ic.multiplyMatrices(We.projectionMatrix,We.matrixWorldInverse),Ot[l?"uSN":"uSF"].value[n].copy(ic),We.layers.set(l?1:2),Ot.uBlock.value=a.block;let C=["sN0","sN1","sF0","sF1"],w=C.map(T=>Ot[T].value);C.forEach(T=>{Ot[T].value=null}),an.overrideMaterial=Sp,ie.setRenderTarget(o),ie.clearDepth(),ie.render(an,We),an.overrideMaterial=null,C.forEach((T,E)=>{Ot[T].value=w[E]})}function R1(){for(let e of["sN","sF"])Rt[e].reverse(),Ot["uS"+e[1]].value.reverse();Ua.reverse();let[n,t]=Ot.H.value;Ot.H.value=[t,n],Ot.sN0.value=Rt.sN[0].depthTexture,Ot.sN1.value=Rt.sN[1].depthTexture,Ot.sF0.value=Rt.sF[0].depthTexture,Ot.sF1.value=Rt.sF[1].depthTexture}var ac=[],C1=0,xp=0,tu="",Up=0,vp=0;function Fp(n){if(!Er||zs)return;tu=n,Up=performance.now(),ac.length&&++C1%3===0&&Lp(...ac.shift());let t=n.split("|"),e=t[0].split(",").map(Number),[i,s,r,a,o,l,c,u,f,d,h,m,x,p,g,M,C,w,T,E,v,b,G,D,F,X,_,R,I,N,L,B,O,H,j,rt,xt]=e;wr=e,nu();let q=ks.h||14;Je+=I>.5?i*0+i*.25:i,Ot.uTime.value=Je%3600;let at=s/32,ft=q-r/32,mt=a/32,ut=Rt.w/Rt.h,Pt=mt*ut,we=Ot.uEye.value.set(at,ft+cp*mt/13,_p*mt/13),Ft=we.z;Ot.uFocus.value=Ft,ti.position.copy(we);let Kt=Os/Ft,ae=-Pt/2*Kt,st=Pt/2*Kt,vt=(ft+mt/2-we.y)*Kt,gt=(ft-mt/2-we.y)*Kt;ti.projectionMatrix.makePerspective(ae,st,vt,gt,Os,yp),ti.projectionMatrixInverse.copy(ti.projectionMatrix).invert(),ti.updateMatrixWorld(),Ot.uAspect.value=ut,Ot.uHorizon.value=.5+cp/13,Ot.uRes.value.set(Rt.w,Rt.h),Ht.halo.uniforms.uFr.value.set(ae/Os,st/Os,gt/Os,vt/Os);let Lt=Ot.uWave.value;f===1&&xp!==1&&R1(),xp=f,Lt.set((d/32-at)/mt+ut/2,(q-h/32-ft)/mt+.5,m/32/mt,f),Ot.uLine.value.set(x,-p),f===2&&Ot.uLine.value.set(x,-p).normalize();let[dt,Wt]=Ot.H.value;gp(dt,o,c>.5),f&&f===2&&gp(Wt,l,u>.5),Li.i.storm?(Xi.next-=i,Xi.next<0&&(Xi.next=4+Math.random()*7,Xi.t=1),Xi.t=Math.max(0,Xi.t-i*2.6),dt.flash=Xi.t*Xi.t*(Math.sin(Xi.t*40)>-.4?1:.3),dt.up.addScaledVector(Pi.set(.7,.8,1),dt.flash*1.1)):dt.flash=0;let Nt=dt.night;if(Oe?.group)for(let U of Oe.meshes){let A=U.userData,V=Math.round((at-A.cx)/je)*je;if(A.a)U.position.set(A.a.x+V,A.a.y,A.a.z),U.rotation.z=Je*A.a.w;else{let K=A.bob?Math.sin(Je*.35+A.bob)*.35:0;(U.matrix.elements[12]!==V||A.bob)&&(U.matrix.makeTranslation(V,K,0),U.matrixWorldNeedsUpdate=!0)}}Ar=0;let ne=[],jt=(U,A,V,K,nt,lt,ct,ht=0)=>{let tt=Math.hypot(U-at,(A-ft)*1.4)-ht;tt<Pt*.5+K&&ne.push([tt,U,A,V,K,nt,lt,ct])},Qt=.92+.08*Math.sin(Je*11)+.05*Math.sin(Je*17.3),z=Math.max(Nt,f?Wt.night:0),qe=t[1]||"",oe=t[2]||"",Pe=(t[3]||"").split(";"),yt=(t[4]||"").split(";"),Ie=U=>Math.abs(U-at)<Pt*.5+4,zt=[[.45,1.2,1.5],[1.6,1,.3],[1.6,.55,.3],[.6,.72,1.6]][L];ee.shards.forEach((U,A)=>{let V=qe[A]!=="1"&&Ie(U.g.position.x);if(U.g.visible=V,!V)return;U.t+=i,U.ms.forEach((ht,tt)=>{ht.visible=tt===L});let K=U.y0??=U.g.position.y;U.g.position.y=K+Math.sin(U.t*3)*.09;let nt=U.ms[L];nt.scale.setScalar(L===0?1+.05*Math.sin(U.t*5):1.05),L===0?nt.rotation.set(0,U.t*.8,0):L===3?nt.rotation.set(.12,U.t*1.4,.1):nt.rotation.set(0,Math.sin(U.t*1.1)*.65,U.t*.7);let lt=U.g.position.x,ct=U.g.position.y;xe(0,lt,ct,-.3,2.4,...zt,.3+.07*Math.sin(U.t*4));for(let ht=0;ht<3;ht++){let tt=(U.t*.7+ht/3)%1;xe(6,lt+Math.cos(ht*2.4+U.t*.3)*.46,ct+Math.sin(ht*1.9+U.t*.2)*.36+.1,.25,.42*Math.sin(tt*Ii),2,1.8,1.4,Math.sin(tt*Ii)*.8)}jt(lt,ct,.5,4.2,zt[0]*1.5,zt[1]*1.5,zt[2]*1.5,0)}),ee.posts.forEach((U,A)=>{let V=oe[A]==="1";if(U.f.visible=V,V){if(U.f.scale.set(1,.9+.25*Math.sin(Je*13+A)*.5+.1,1),Ie(U.x)){xe(0,U.x,U.y+1.5,-.3,2.6,1.6,.82,.3,.24*Qt*qt(.5,1,z));for(let K=0;K<4;K++){let nt=(Je*.45+K*.25+A)%1;xe(12,U.x+Math.sin(Je*1.6+K*2)*.16,U.y+1.8+nt*1.1,-.4,.035,3,1.3,.3,(1-nt)*.9)}}jt(U.x,U.y+1.5,.55,9.5,5.4*Qt,2.9*Qt,1*Qt,3)}}),ee.gates.forEach(U=>{if(!Ie(U.x))return;let A=dt.block>.5?[.85,.6,2.2]:[2.2,1.35,.45];xe(0,U.x,U.y+.98,-.9,4.6,...A,.3);for(let V=0;V<16;V++){let K=(Je*.4+V/16)%1,nt=V*2.4+K*5,lt=1.25*(1-K);xe(12,U.x+Math.cos(nt)*lt,U.y+.98+Math.sin(nt)*lt,-.55,.05,A[0]*1.6,A[1]*1.6,A[2]*1.6,K)}jt(U.x,U.y+1,.5,7.5,A[0]*1.7,A[1]*1.7,A[2]*1.7,2)}),ee.glooms.forEach((U,A)=>{let V=(Pe[A]||"").split(",").map(Number);if(V.length<5)return;let[K,nt,lt,ct,ht]=V,tt=K/32,Gt=Ie(tt)&&ct<.5;if(U.b.visible=Gt,U.e.forEach(kt=>{kt.visible=Gt&&ct<=0}),U.f&&U.f.forEach(kt=>{kt.visible=Gt}),!Gt)return;let wt=ct>0?ct/.5:0,bt=Je*6+U.s;if(U.night){let kt=1+.05*Math.sin(bt)*ht;U.b.position.set(tt,U.y,0),U.b.scale.set(1/kt*(1+wt*1.2),kt*(ht>.5?1:.55+.45*ht)*(1-wt*.6),1/kt),U.u.uG.value.set(ht,wt),U.e.forEach((te,Te)=>{te.position.set(tt+nt*.11+(Te?1:-1)*.15,U.y+.4*(ht>.5?1:.6),.36),te.scale.set(1,ht>.4?ht:.12,.6)}),ht>.3&&(xe(0,tt+nt*.1,U.y+.4,.5,1.3,.3,1.1,1.3,.26*ht),jt(tt+nt*.4,U.y+.45,.9,3,.25*ht,.95*ht,1.1*ht,-2));for(let te=0;te<4;te++){let Te=(Je*.5+te*.25+U.s)%1;xe(10,tt+Math.sin(Je*1.4+te*2.1+U.s)*.3,U.y+.5+Te*.75,-.1,.5+Te*.4,.02,.015,.05,(1-Te)*.5*(.3+.7*ht))}}else{U.b.position.set(tt,U.y,0),U.b.rotation.z=-tt*1.2,U.b.rotation.set(0,0,0),U.b.scale.setScalar(1-wt);let kt=(.45+.55*ht)*(1-wt);if(U.f.forEach((te,Te)=>{te.position.set(tt+(Te?.03:-.03)*nt,U.y+.02,Te?.22:-.12);let se=.66+.16*ht;te.scale.set(se*(Te?.82:1.05),se*(Te?.8:1.02),1),te.material.uniforms.uF.value.y=kt*1.25}),U.e.forEach((te,Te)=>{te.position.set(tt+nt*.09+(Te?1:-1)*.13,U.y+.34,.33),te.scale.set(1.2,ht>.5?1.35:.22,1)}),ht>.2){xe(0,tt,U.y+.4,-.3,3.1,1.9,.66,.14,.3*ht*Qt),jt(tt,U.y+.5,.7,6,4.2*ht*Qt,1.6*ht*Qt,.35*ht*Qt,0);for(let te=0;te<6;te++){let Te=(Je*.8+te/6+U.s)%1;xe(12,tt+Math.sin(Je*3+te*1.9)*.26,U.y+.6+Te*1.1,.1,.04,3.4,1.3,.25,(1-Te)*ht)}}else xe(10,tt,U.y+.7,0,.8,.12,.1,.1,.3)}}),ee.crumbles.forEach((U,A)=>{if(!Ie(U.x))return;let V=(yt[A]||"0,0").split(",").map(Number),K=1,nt=U.x,lt=U.y,ct=1;if(V[0]===1)nt+=Math.sin(Je*70)*.05,lt+=Math.cos(Je*55)*.03,K=.6+.4*V[1]/.5;else if(V[0]===2){ct=1-V[1]/2.6,K=.4*ct;for(let ht=0;ht<6;ht++){let tt=ht+Je;xe(12,nt+Math.cos(tt)*.4,lt+Math.sin(tt)*.25,0,.05,.9,.9,1,.4)}}if(!(ct<.05))for(let ht=0;ht<11;ht++){let tt=be(A,ht,3),Gt=be(A,ht,4),wt=be(A,ht,5),bt=(ht/10-.5)*.78,kt=ht%3===0?.26:-.02;xe(7,nt+bt*ct,lt+(kt+(Gt-.5)*.16)*ct-.02,-.75+wt*1.2,(.62+tt*.34)*ct,.97,.98,1,tt*.97+.01,0,1.12*(K<1?K:1),K<1?.8:.92)}});for(let U of ee.lights)if(z>.05&&Ie(U[0])){let A=/crystal|geode/.test(U[3])?[.6,.7,1.8]:/mush|spore/.test(U[3])?[.5,1.5,.9]:/ice/.test(U[3])?[.4,.9,1.5]:/lava|vent/.test(U[3])?[2.2,.7,.15]:[2.3,1.3,.5];xe(0,U[0],U[1],U[2]+.15,1.7,...A,.2*z*Qt),jt(U[0],U[1],U[2]+.7,4.8,A[0]*1.15*z,A[1]*1.15*z,A[2]*1.15*z,-3)}if(Oe){for(let U of Oe.lights){let A=U[0]+Math.round((at-U[0])/je)*je;if(z>.05){let V=Je*.5,K=Math.cos(V),nt=Math.sin(V);xe(0,A,U[1],U[2],13,1.5,1.25,.8,.7*z*(.55+.45*Math.max(0,nt)));for(let lt=0;lt<12;lt++){let ct=(lt+.5)*4;xe(0,A+K*ct,U[1]-ct*.02,U[2]+Math.max(0,nt)*ct*.2,6+lt*1.3,1.1,1,.75,.085*z*(1-lt/12),0,1.6,.55)}}}for(let U of Oe.smoke){let A=U[0]+Math.round((at-U[0])/je)*je;for(let V=0;V<16;V++){let K=(Je*.03+V/16)%1,nt=U[3],lt=U[3]>4;xe(10,A+K*K*nt*5+Math.sin(V*9)*nt*.3*K,U[1]+K*nt*6.5,U[2]+1,nt*(1+K*4),lt?.3:.55,lt?.26:.54,lt?.25:.55,Math.sin(Math.min(1,K*4)*Ii/2)*(1-K)*.75,V)}U[3]>4&&xe(0,A,U[1],U[2]+2,U[3]*5,1.6,.4,.06,.5)}}t[5]&&t[5].split(";").forEach((U,A)=>{let V=U.split(",").map(Number),K=1-A/46,nt=V[2]?[.75,.62,1.7]:[1.7,1.15,.45];xe(12,V[0]/32,q-V[1]/32,.3,.13*K+.04,...nt,.9*K),A%5===0&&xe(0,V[0]/32,q-V[1]/32,.2,1.2,...nt,.3*K)});let Et=ee.lumi;if(Et){let U=t[6]?.split(",").map(Number);Et.ghost.visible=!!U&&U.length>1,Et.ghost.visible&&(Et.ghost.position.set(U[0]/32,q-U[1]/32,-.1),Et.ghost.rotation.y=.6*U[2],Et.ghost.material.uniforms.uC.value.set(...dt.block?[.75,.65,1.6]:[1.5,1.2,.6]));let A=g/32,V=q-M/32;Et.g.visible=Et.scarf.visible=v>.5;let K=E>.5&&Math.abs(C)>20,nt=X*16;Et.yaw+=(T*.62-Et.yaw)*Math.min(1,i*12),Et.g.position.set(A,V,0),Et.g.rotation.set(0,0,-D),Et.g.scale.set(b,G,b),Et.in.rotation.y=Et.yaw;let lt=Math.sin(X*(K?16:3))*(K?.028:.013);Et.in.position.y=.02+lt,Et.feet.forEach((se,Ae)=>{let cn=Ae?-1:1,tn=nt+(Ae?Ii:0);se.position.set((Ae?1:-1)*.15+(K?Math.sin(tn)*.13*T:0),(K?Math.max(0,Math.cos(tn))*.1:0)+(E>.5?0:w<0?.07:-.05),.05),se.rotation.set(0,Et.yaw,K?Math.cos(tn)*.4*T*-1:0)}),Et.eyes.forEach(({e:se,p:Ae})=>{se.scale.y=F>0?.1:1,Ae.position.x=.012+T*.02,Ae.position.y=ve(-w/9e3,-.03,.03)});let ct=T*.375,ht=.44+lt,tt=Math.sin(X*4)*.18-ve(C/1500,-.35,.35);Et.hand.position.set(ct,ht,.28),Et.lant.position.set(ct+T*.04,ht+.01,.33),Et.lant.rotation.z=tt,Ht.furV.value.set(B,O,H),Ht.fur.uniforms.uFlash.value=_,Ht.fur.uniforms.uMove.value.set(C/230,ve(-w/600,-1,1));let Gt=(se,Ae)=>{if(se._c!==Ae.join()){se._c=Ae.join();let cn=se.geometry.attributes.aCol.array;for(let tn=0;tn<cn.length;tn+=4)cn[tn]=ve(Ae[0]*.5)*255,cn[tn+1]=ve(Ae[1]*.5)*255,cn[tn+2]=ve(Ae[2]*.5)*255;se.geometry.attributes.aCol.needsUpdate=!0}};Gt(Et.feet[0],[B*.34,O*.3,H*.32]),Gt(Et.hand,[B,O,H]),Gt(Et.core,[B*.5,O*.5,H*.5]),Gt(Et.scarf,[j*1.7,rt*1.7,xt*1.7]),Gt(Et.neck,[j*1.7,rt*1.7,xt*1.7]);let wt=Et.pts,bt=A-T*.2,kt=V+(.41+lt)*G;(Et.fresh||wt[0].distanceTo(ye(bt,kt,.1))>4)&&(wt.forEach((se,Ae)=>se.set(bt-T*Ae*.07,kt-Ae*.01,-.05)),Et.fresh=0),wt[0].set(bt,kt,.08);for(let se=1;se<wt.length;se++){let Ae=wt[se],cn=wt[se-1],tn=cn.x-T*.06-C*22e-5,fs=cn.y-.028+Math.sin(X*9-se*.75)*.026*(.4+Math.min(1,Math.abs(C)/200))+w*8e-5,Ln=cn.z-.012+Math.sin(X*5-se*.6)*.02,fi=Math.min(1,i*26);Ae.x+=(tn-Ae.x)*fi,Ae.y+=(fs-Ae.y)*fi,Ae.z+=(Ln-Ae.z)*fi;let Yi=Ae.distanceTo(cn);Yi>.1&&Ae.sub(cn).multiplyScalar(.1/Yi).add(cn)}let te=Et.scarf.geometry.attributes.position,Te=Et.scarf.geometry.attributes.normal;for(let se=0;se<wt.length;se++){let Ae=wt[Math.max(0,se-1)],cn=wt[Math.min(wt.length-1,se+1)],tn=cn.x-Ae.x,fs=cn.y-Ae.y,Ln=Math.hypot(tn,fs)||1,fi=qt(.085,.06,se/13)*(se===0?.7:1),Yi=-fs/Ln*fi,Rr=tn/Ln*fi,ds=wt[se].z;te.setXYZ(se*2,wt[se].x+Yi,wt[se].y+Rr,ds+.02),te.setXYZ(se*2+1,wt[se].x-Yi,wt[se].y-Rr,ds-.02);let Cr=Math.cos(X*9-se*.75)*.6;Te.setXYZ(se*2,tn/Ln*Cr,.35,.85),Te.setXYZ(se*2+1,tn/Ln*Cr,-.1,.95)}te.needsUpdate=Te.needsUpdate=!0,v>.5&&(xe(0,A+ct+T*.1,V+ht*G-.25,.4,1.5,1.7,.95,.4,qt(.2,.42,z)*Qt),jt(A+ct+T*.15,V+.42,1,9.5,5*Qt,2.95*Qt,1.25*Qt,100))}for(let U=Tr.length-1;U>=0;U--){let A=Tr[U];if(A.t+=i,A.t>A.l){Tr.splice(U,1);continue}A.vy-=9.5*i,A.x+=A.vx*i,A.y+=A.vy*i,A.z+=A.vz*i;let V=1-A.t/A.l;A.add?(xe(12,A.x,A.y,A.z,A.s*V+.02,A.r*3,A.g*3,A.b*3,V),xe(0,A.x,A.y,A.z,A.s*6,A.r,A.g,A.b,V*.25)):xe(10,A.x,A.y,A.z,A.s*(3+A.t*5),A.r,A.g,A.b,V*.6,U)}A1(at,ft,Pt,mt,Nt,dt);for(let U in ue.sa)ue.sa[U].needsUpdate=!0,ue.sa[U].clearUpdateRanges?.(),ue.sa[U].addUpdateRange?.(0,Ar*4);ue.spr.geometry.instanceCount=Ar,ne.sort((U,A)=>U[0]-A[0]);let P=Math.min(ne.length,rn>1?14:7);for(let U=0;U<P;U++){let A=ne[U];Ot.LP.value[U].set(A[1],A[2],A[3],A[4]),Ot.LC.value[U].set(A[5],A[6],A[7])}Ot.LN.value=P,ue.wall||(ue.wall=new Me(new zi(1,1),Ht.wall),ue.wall.frustumCulled=!1,ue.wall.renderOrder=60,ui.add(ue.wall),ue.water=new Me(new zi(1,1).rotateX(-Ii/2),Ht.water),ue.water.frustumCulled=!1,ue.water.renderOrder=-10,ui.add(ue.water)),ue.wall.visible=N>-1e8&&N/32>at-Pt*.5-12,ue.wall.visible&&(ue.wall.position.set(at,ft,1.2),ue.wall.scale.set(Pt*1.2,mt*1.2,1),Ht.wall.uniforms.uX.value=N/32,Ht.wall.uniforms.uCalm.value=I),ue.water.visible=!!Li.c.water,ue.water.visible&&(ue.water.position.set(at,-.35,-301.2),ue.water.scale.set(1400,1,597));let y=Ht.sky.uniforms;if(Nt>.5&&(ee.star=(ee.star??3)-i,ee.star<0&&(ee.star=4+Math.random()*7,ee.sx=[(.5-Math.random()*.8)*ut,.15+Math.random()*.2,0])),ee.sx){ee.sx[2]+=i;let U=ee.sx[2]/.8;U>1?ee.sx=null:y.uShoot.value.set(ee.sx[0],ee.sx[1],U*.75,Math.sin(U*Ii))}ee.sx||(y.uShoot.value.w=0),y.uPar.value=at*.006,y.uCl.value.w=at*7e-4+Je*(Li.i.storm?.004:.0011),ie.info.reset(),an.updateMatrixWorld(),sc(0,"sN",at,ft,Pt,mt),sc(0,"sF",at,ft,Pt,mt),f===2&&(sc(1,"sN",at,ft,Pt,mt),sc(1,"sF",at,ft,Pt,mt)),Ot.tDepth.value=null,Ot.tScene.value=null,ie.setRenderTarget(Rt.a);let Y=window.ND_BARE;ie.setClearColor(Y===1?16777215:0,1),ie.clear(),ie.render(an,ti),Y===void 0&&br(Ht.sky,Rt.a),Ot.tDepth.value=Rt.a.depthTexture,Ot.tScene.value=Rt.a.texture;let ot=Bs.fx||{};Ht.halo.uniforms.uAO.value=rn>0?1:0,Ht.halo.uniforms.uShaft.value=ot.shafts===!1?0:1,Ht.halo.uniforms.uPx.value.set(1/Rt.w,1/Rt.h),br(Ht.halo,Rt.halo),Ht.merge.uniforms.tHalo.value=Rt.halo.texture,Ht.merge.uniforms.uPx.value.set(2/Rt.w,2/Rt.h),br(Ht.merge,Rt.b),Ht.water.uniforms.uVP.value.multiplyMatrices(ti.projectionMatrix,ti.matrixWorldInverse),ie.setRenderTarget(Rt.b),Y===void 0&&ie.render(ui,ti);let it=Rt.b.texture,_t=Ht.down.uniforms;Rt.chain.forEach((U,A)=>{_t.tScene.value=it,_t.uFirst.value=A?0:1,_t.uPx.value.set(1/(A?Rt.chain[A-1].width:Rt.w),1/(A?Rt.chain[A-1].height:Rt.h)),br(Ht.down,U),it=U.texture});let Mt=Rt.chain[5].texture,et=Ht.up.uniforms;for(let U=4;U>=0;U--)et.tLow.value=Mt,et.tScene.value=Rt.chain[U].texture,et.uPx.value.set(1/Rt.chain[U+1].width,1/Rt.chain[U+1].height),br(Ht.up,Rt.up[U]),Mt=Rt.up[U].texture;let Q=Ht.fin.uniforms;Ot.tScene.value=Rt.b.texture,Q.tBloom.value=Mt,Q.tSmall.value=Rt.chain[1].texture,Ot.uRes.value.set(Rt.ow,Rt.oh),Q.uPx.value.set(1/Rt.w,1/Rt.h),Q.uRew.value=R,Q.uBloom.value=ot.glow===!1||Y!==void 0?0:qt(.085,.22,Nt),Q.uVig.value=ot.vig===!1?0:qt(.3,.5,Nt),Q.uShk.value=ot.shock===!1?.25:1,Q.uGr.value.set(1.06,qt(Li.c.snow?.86:1,1.32,Nt),0,0);let St=c>.5?[.75,.5,1.7]:[1.8,1.15,.4];if(f===2?Q.uEdge.value.set(1.5,1.05,.8):Q.uEdge.value.set(...St),Ot.uRes.value.set(Rt.ow,Rt.oh),br(Ht.fin,null),Ot.uRes.value.set(Rt.w,Rt.h),ie.setRenderTarget(null),!window.ND_TEST&&!window.ND_FIXED){let U=performance.now(),A=U-Xe.l;if(Xe.l=U,Xe.slow=A>400&&A<5e3?(Xe.slow||0)+1:0,!Xe.t||A>400&&Xe.slow<4?(Xe.t=U,Xe.n=0,Xe.low=0):Xe.n++,U-Xe.t>2500){let V=Xe.n*1e3/(U-Xe.t),K=Dp;if(Xe.t=U,Xe.n=0,P1.fps=V,V<K*.8){if(Xe.good=0,Xe.hold=U+25e3,hi>.5)hi=Math.max(.45,hi-(V<K*.47?.22:.1));else if(rn>0&&++Xe.low>1){rn--,Xe.low=0,hi=Math.min(1,hi+.12);try{localStorage.setItem("nd4k-cap",rn)}catch{}}}else V>K*.95&&hi<1&&U>Xe.hold&&++Xe.good>4&&(hi=Math.min(1,hi+.08),Xe.good=0,Xe.hold=U+12e3)}}}async function su(n){if(!ks||!Er||ei?.id===n&&ei.ok)return;let t=qi,e=Oe.slot==="A"?"B":"A",i={id:n};ei=i;let s=await Pp(n,e,!0);t!==qi||ei!==i||(s.ok=!0,ei=s,ru===n&&Op(n))}var ru=0;function Op(n){if(ru=n,!(!Oe||!Er)&&Oe.id!==n)if(ei?.id===n&&ei.ok){let t=Oe;Oe=ei,ei=null,Ep(Oe,Oe.slot),iu(),Rp(Oe),Oe.group.visible=!0,Ua=[null,null],Cp(t),Ip(n)}else(ei?.id!==n||ei.ok)&&su(n)}var rc=0;function Bp(n){let t=document.getElementById("still");if(!t)return;if(!n){t.className="";return}let e=Fa+"stills/"+String(n).padStart(2,"0")+".webp";if(t.className="on",t.children[rc]?.dataset.id===String(n))return;rc^=1;let s=t.children[rc],r=t.children[rc^1];s.dataset.id=String(n),s.onload=()=>{s.style.opacity=1,r.style.opacity=0},s.style.opacity=0,s.src=e,s.complete&&s.naturalWidth&&s.onload()}var P1=window.ND3D={still:Bp,ok:()=>!zs&&!!ie,ready:()=>Er||zs,failed:()=>zs,progress:()=>Da,begin:n=>{_1(JSON.parse(n))},frame:Fp,leg:n=>{let t=JSON.parse(n);if(!ks)return;for(let i=t.a;i<t.b;i+=La)ac.push([i,Math.min(t.b,i+La)]);Np(t);let e=wr?wr[1]/32:0;ee.meshes=ee.meshes.filter(i=>(i.boundingSphere?.center.x??(i.userData.own?i.geometry.boundingSphere?.center.x:i.position.x))<e-280&&!(i===ee.lumi?.g||i===ee.lumi?.scarf||i===ee.lumi?.ghost)&&!ee.shards.some(r=>r.g===i)?(i.parent?.remove(i),i.userData.own&&i.geometry.dispose(),i.isInstancedMesh&&i.dispose(),!1):!0),t.next&&su(t.next)},world:Op,burst:(n,t,e,i,s,r,a,o,l)=>E1(n/32,(ks?.h||14)-t/32,e,i,s,r,a/32,o,l),quality:(n,t,e)=>{bp=[1280*720,1920*1080,2560*1440,3840*2160][t];try{localStorage.getItem("nd4k-q")!==null&&+localStorage.getItem("nd4k-q")!==n&&localStorage.removeItem("nd4k-cap"),n<4&&localStorage.setItem("nd4k-q",n)}catch{}Dp=e>0?Math.min(60,e):60,wr&&nu()},dec:n=>Object.assign(Kh,JSON.parse(n)),stats:()=>({calls:ie.info.render.calls,tris:ie.info.render.triangles,w:Rt.w,h:Rt.h,ow:Rt.ow,resK:hi,layers:ln.names.length,names:Ne.names.join(),sprites:Ar}),_:()=>({R:ie,U:Ot,RT:Rt,FS:Ht,scene:an,act:ee,bg:Oe,G:ue})};try{rn=ve(+(localStorage.getItem("nd4k-q")??2),0,+(localStorage.getItem("nd4k-cap")??3))}catch{rn=2}window.ND_Q!==void 0&&(rn=window.ND_Q);rn>=2&&navigator.maxTouchPoints>1&&innerWidth<1100&&(rn=1);try{u1(document.getElementById("view"))}catch(n){console.error(n),zs=!0,window.ND_FLAT&&ND_FLAT()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
